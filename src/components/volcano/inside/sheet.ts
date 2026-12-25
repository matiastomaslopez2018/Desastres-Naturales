/*
 * Lámina de magma que corre bajo tierra (un dique), vista como si el suelo fuera transparente. Sale del cráter y avanza por una o más ramas.
 * El borde de arriba sigue el relieve a `top` km de profundidad y hacia abajo se pierde. La etapa la muestra con `sheet`.
 */
import * as THREE from 'three';

export type Sheet = { /** Ramas: puntos (x, z) desde el cráter hacia afuera. */ paths: [number, number][][]; /** Profundidad del borde de arriba y alto de la lámina, en km. */ top: number; tall: number; /** Recorrido que se muestra, en km. */ reach: number; /** Cuántos km más hondo va al salir y al llegar, para magma que sube en diagonal. */ dive?: [number, number] };

const vert = 'attribute vec2 a; attribute float e; varying float vE; varying vec2 v; varying float vY; void main(){ v=a; vE=e; vY=position.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }';
const frag = `varying vec2 v; varying float vY,vE; uniform float uTime,uFront,uShow,uTop,uTall;
  float h(vec2 p){ return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5); }
  float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y); }
  float fb(vec2 p){ float a=.5,t=0.; for(int i=0;i<4;i++){ t+=a*n(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.7; a*=.5; } return t/.94; }
  void main(){
    // v.x = recorrido (km), v.y = profundidad (km). Arriba del magma se oscurece la roca, para que se note que está bajo tierra.
    float s=v.x, d=v.y, t=(d-uTop)/uTall, front=uFront+.30*(n(vec2(d*4.,3.))-.5)-.8*abs(t-.4)*uTall, on=smoothstep(0.,.30,front-s)*smoothstep(0.,.7,s+.25*(n(vec2(d*3.,9.))-.5))*smoothstep(0.,.45,vE+.5*(n(vec2(d*3.,5.))-.5)-.5*abs(t-.3)*uTall); if(on*uShow<.01) discard;
    vec2 q=vec2(s*1.5-uTime*.30,d*1.7); q+=.8*vec2(fb(q*1.2+uTime*.05),fb(q*1.2+7.)); float w=fb(q*1.7), ck=1.-smoothstep(0.,.07,abs(fb(q*1.3+11.)-.49)), head=exp(-max(0.,front-s)*2.2);
    float in0=smoothstep(-.02,.05,t+.03*(w-.5)), edge=in0*(1.-smoothstep(.18,1.,t+.16*(w-.5))), rim=in0*(1.-smoothstep(.03,.11,t));
    vec3 c=mix(vec3(.34,.022,.003),vec3(1.30,.27,.028),clamp(smoothstep(.42,.72,w)*.45+ck*.30+head*.45+rim*.60,0.,1.2)); float m=clamp(edge*(.34+.16*smoothstep(.42,.72,w)+.12*ck+.20*head+.42*rim),0.,.80), k=(1.-in0)*.36*smoothstep(0.,.06,d);
    gl_FragColor=vec4(mix(vec3(.012,.010,.010),c,m/max(.001,m+k*(1.-m))),(m+k*(1.-m))*on*uShow);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export function makeSheet(s: Sheet, ground: (x: number, z: number) => number, uTime: { value: number }, keep: <T extends { dispose(): void }>(x: T) => T) {
  const uniforms = { uTime, uFront: { value: 0 }, uShow: { value: 0 }, uTop: { value: s.top }, uTall: { value: s.tall } };
  const mat = keep(new THREE.ShaderMaterial({ uniforms, vertexShader: vert, fragmentShader: frag, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide }));
  const group = new THREE.Group(), N = 90, M = 6;
  for (const path of s.paths) {
    const curve = new THREE.CatmullRomCurve3(path.map(([x, z]) => new THREE.Vector3(x, 0, z))), len = curve.getLength(), pos: number[] = [], a: number[] = [], e: number[] = [], ix: number[] = [];
    // El borde de arriba se suaviza para que no copie cada cono del terreno.
    const gy = Array.from({ length: N + 1 }, (_, i) => { const p = curve.getPointAt(i / N); return ground(p.x, p.z); }), top = gy.map((_, i) => { const q = gy.slice(Math.max(0, i - 7), i + 8); return q.reduce((t, y) => t + y, 0) / q.length; }), deep = s.top + s.tall, [d0, d1] = s.dive ?? [0, 0];
    for (let i = 0; i <= N; i++) { const p = curve.getPointAt(i / N); for (let j = 0; j <= M; j++) { pos.push(p.x, top[i] - deep * (j / M) - d0 - (d1 - d0) * (i / N), p.z); a.push((i / N) * len, deep * (j / M)); e.push((1 - i / N) * len); if (i < N && j < M) { const k = i * (M + 1) + j; ix.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1); } } }
    const g = keep(new THREE.BufferGeometry()); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('a', new THREE.Float32BufferAttribute(a, 2)); g.setAttribute('e', new THREE.Float32BufferAttribute(e, 1)); g.setIndex(ix);
    const m = new THREE.Mesh(g, mat); m.renderOrder = 4; m.frustumCulled = false; group.add(m);
  }
  group.visible = false;
  /** `show` = 0 o 1, `x` = avance de 0 a 1. */
  return { group, tick(show: number, x: number, k: number) { uniforms.uShow.value += (show - uniforms.uShow.value) * k; group.visible = uniforms.uShow.value > 0.02; uniforms.uFront.value = x * (s.reach + 1); } };
}
