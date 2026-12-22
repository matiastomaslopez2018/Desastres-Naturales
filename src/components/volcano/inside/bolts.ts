import * as THREE from 'three';

/*
 * Rayos dentro de la columna de ceniza: líneas quebradas con ramas y un resplandor suave alrededor. El lugar y la forma son al azar.
 * Sale uno cada segundo o dos y se apaga de a poco, sin parpadeo y sin iluminar todo el cuadro, para no molestar a quien es sensible a los destellos.
 */
const MAX = 150;
const vert = `attribute vec3 aB; attribute vec3 aQ; varying vec3 vQ; varying float vL;
void main(){ vec4 a=modelViewMatrix*vec4(position,1.), b=modelViewMatrix*vec4(aB,1.); vec2 d=b.xy-a.xy; float l=max(length(d),1e-5); d/=l; vec2 n=vec2(-d.y,d.x);
  float w=aQ.z; vec4 p=mix(a,b,aQ.x); p.xy+=n*aQ.y*w+d*(aQ.x*2.-1.)*w; vQ=aQ; vL=l/w; gl_Position=projectionMatrix*p; }`;
const frag = `uniform float uOn,uGlowW; varying vec3 vQ; varying float vL;
void main(){ float s=vQ.x*(vL+2.)-1., e=max(0.,max(-s,s-vL)), d=length(vec2(e,vQ.y)); if(d>1.) discard; float soft=1.-d; bool halo=vQ.z>uGlowW;
  vec3 c=halo?vec3(.50,.46,.95)*.34*soft*soft*soft:mix(vec3(.55,.45,1.),vec3(1.),smoothstep(.45,.85,soft))*(.25*soft+1.9*smoothstep(.5,.8,soft)); gl_FragColor=vec4(c*uOn,1.); }`;

export function makeBolts(scene: THREE.Scene, keep: <T extends { dispose(): void }>(x: T) => T) {
  const g = keep(new THREE.BufferGeometry()), A = new Float32Array(MAX * 12), B = new Float32Array(MAX * 12), Q = new Float32Array(MAX * 12), idx: number[] = [];
  for (let i = 0; i < MAX; i++) idx.push(4 * i, 4 * i + 1, 4 * i + 2, 4 * i + 2, 4 * i + 1, 4 * i + 3);
  g.setIndex(idx); g.setAttribute('position', new THREE.BufferAttribute(A, 3)); g.setAttribute('aB', new THREE.BufferAttribute(B, 3)); g.setAttribute('aQ', new THREE.BufferAttribute(Q, 3)); g.setDrawRange(0, 0);
  const uni = { uOn: { value: 0 }, uGlowW: { value: 1 } }, mat = keep(new THREE.ShaderMaterial({ uniforms: uni, vertexShader: vert, fragmentShader: frag, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending }));
  const mesh = new THREE.Mesh(g, mat); mesh.frustumCulled = false; mesh.renderOrder = 8; mesh.visible = false; scene.add(mesh);
  let n = 0, next = 0.6, born = -9;
  const seg = (a: THREE.Vector3, b: THREE.Vector3, w: number) => { if (n >= MAX) return; for (let c = 0; c < 4; c++) { const o = 12 * n + 3 * c; a.toArray(A, o); b.toArray(B, o); Q[o] = c >> 1; Q[o + 1] = c & 1 ? 1 : -1; Q[o + 2] = w; } n++; };
  const rnd = () => Math.random() - 0.5;
  const path = (a: THREE.Vector3, b: THREE.Vector3, steps: number) => {
    let p = [a, b];
    for (let s = 0; s < steps; s++) p = p.flatMap((q, i) => { if (i === p.length - 1) return [q]; const l = q.distanceTo(p[i + 1]) * 0.42; return [q, q.clone().lerp(p[i + 1], 0.5 + 0.2 * rnd()).add(new THREE.Vector3(rnd() * l, rnd() * l, rnd() * l))]; });
    return p;
  };
  /** `top` = alto de la columna (km); `eye` = cámara; `from` = boca. */
  function strike(from: THREE.Vector3, top: number, eye: THREE.Vector3, wind: [number, number]) {
    n = 0; const h = (0.1 + 0.55 * Math.random() ** 1.3) * top, out = eye.clone().sub(from).setY(0).normalize(), side = new THREE.Vector3(-out.z, 0, out.x), r = 0.1 * top * (0.15 + h / top);
    const a = from.clone().add(new THREE.Vector3(wind[0] * 0.1 * h, h, wind[1] * 0.1 * h)).addScaledVector(out, 1.4 * r).addScaledVector(side, 1.5 * r * rnd()), len = top * (0.09 + 0.13 * Math.random());
    const b = a.clone().addScaledVector(side, len * 1.1 * rnd()).add(new THREE.Vector3(0, -len, 0)); b.y = Math.max(b.y, from.y + 0.05);
    const w = top * 0.005, main = path(a, b, 5); uni.uGlowW.value = w * 4; seg(a, b, len * 0.75);
    for (let i = 0; i < main.length - 1; i++) seg(main[i], main[i + 1], w * (1 - (0.5 * i) / main.length));
    for (let k = 0; k < 4; k++) { const s = main[4 + Math.floor(Math.random() * 20)], e = s.clone().addScaledVector(side, len * 0.7 * rnd()).add(new THREE.Vector3(0, -len * (0.1 + 0.3 * Math.random()), 0)), q = path(s, e, 3); for (let i = 0; i < q.length - 1; i++) seg(q[i], q[i + 1], w * 0.5); }
    for (const at of ['position', 'aB', 'aQ']) g.getAttribute(at).needsUpdate = true; g.setDrawRange(0, 6 * n);
  }
  /** `on` = la etapa tiene rayos; `still` = la persona pidió menos movimiento: queda uno quieto. */
  return (on: boolean, clock: number, still: boolean, from: THREE.Vector3, top: number, eye: THREE.Vector3, wind: [number, number]) => {
    if (!on) { mesh.visible = false; return; }
    if (still ? born < 0 : clock > next) { strike(from, top, eye, wind); born = clock; next = clock + 1 + 1.3 * Math.random(); }
    const age = clock - born; uni.uOn.value = still ? 0.8 : Math.min(1, age / 0.04) * Math.exp(-Math.max(0, age - 0.12) * 5.5); mesh.visible = uni.uOn.value > 0.01;
  };
}
