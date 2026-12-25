import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Hunga (Tonga), volcán submarino. El bloque está girado: x va hacia el sur y z hacia el oeste (ver scripts/hunga-relief.ts), así el corte va de sur a norte.
 * Dos zonas de magma en el corte: una debajo de la caldera y del lado sur, entre 2 y 6 km, y otra debajo del lado norte, entre 3 y 10 km (Le Mével y otros, 2023).
 * La tercera, al noroeste, queda detrás del corte. Relleno de la caldera de unos 150 m (Ribó y otros, 2026). Formas, capas y colores: esquemáticos.
 */
export const HUNGA_MODEL: InsideModel = {
  top: 0.45, bottom: -11,
  bodies: [
    { c: [0.35, -2.85, 0], hot: 1, s: [2.0, 0.46, 1.7], swell: true }, { c: [1.0, -3.9, 0], hot: 0.85, s: [2.1, 0.34, 1.7], tilt: -3 }, { c: [0.6, -5.1, 0], hot: 0.75, s: [1.8, 0.3, 1.5], tilt: 3 },
    { c: [-3.5, -4.3, 0], hot: 0.8, s: [1.7, 0.34, 1.5], tilt: 4 }, { c: [-3.7, -5.9, 0], hot: 0.9, s: [2.4, 0.5, 1.9], swell: true }, { c: [-3.3, -7.6, 0], hot: 0.75, s: [2.5, 0.42, 1.9], tilt: -3 }, { c: [-3.6, -9.1, 0], hot: 0.65, s: [2.2, 0.32, 1.8], tilt: 2 },
  ],
  dikes: [
    { y0: -3.9, y1: -2.9, dx0: 0.9, dx1: 0.55, r: 0.07 }, { y0: -5.1, y1: -3.9, dx0: 0.4, dx1: 0.8, r: 0.07 }, { y0: -4.1, y1: -3.0, dx0: -2.5, dx1: -0.9, r: 0.06 }, { y0: -5.8, y1: -4.3, dx0: -3.4, dx1: -3.2, r: 0.08 },
    { y0: -7.6, y1: -5.9, dx0: -3.2, dx1: -3.6, r: 0.09 }, { y0: -9.1, y1: -7.6, dx0: -3.4, dx1: -3.1, r: 0.09 }, { y0: -11, y1: -9.1, dx0: -3.0, dx1: -3.5, r: 0.1 }, { y0: -11, y1: -5.1, dx0: 0.9, dx1: 0.6, r: 0.07 },
  ],
  // Sube hasta el cono de 2015, sobre el borde norte.
  pathX: { glsl: 'return -.80*smoothstep(-2.7,-.35,y)+.05*sin(y*3.1);', js: (y) => -0.8 * smooth(-2.7, -0.35, y) + 0.05 * Math.sin(y * 3.1) },
  wind: [0.35, 0.75],
  frames: { run: 0, grow: 0, photo: true, deep: 1.7, photo2: 4.6, photo2First: true },
  conduit: { bottom: -2.8, wide: [-2.8, -1.4] },
  snow: [5, 6], photo: 1.9,
  bubbles: { from: -9.0, rise: 6.2, conduit: -2.7 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.72,1.25,length((p-vec3(.6,-3.9,0.))/vec3(3.0,2.2,2.6))+.55*(n1-.5)), b=1.-smoothstep(.72,1.25,length((p-vec3(-3.5,-6.7,0.))/vec3(3.4,3.6,2.8))+.55*(n2-.5));
    return max(a,b); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz), e=uEpoch; vec4 q=rel4(p.xz);
    vec3 lava=vec3(.098,.094,.098), sco=vec3(.160,.108,.086), tef=vec3(.255,.225,.180);
    float yb=-1.62+.06*(n1-.5)-.0032*r*r, yc=-3.3+.4*(n1-.5)+.1*sin(p.x*.8), fell=smoothstep(.6,1.,e), wall=1.-smoothstep(1.95,2.15,r+.12*(n2-.5));
    if(p.y>yb){
      // El volcán: capas de ceniza y lava que bajan hacia afuera desde el borde de la caldera.
      float sl=.40*abs(r-2.35)-.018*(r-2.35)*(r-2.35), L=p.y+sl+.05*(n1-.5); col=layers(L,.050,lava,sco,tef,p,px,bump);
      float b2; vec3 c2=layers(L*1.02+.4,.12,vec3(.135,.130,.126),vec3(.185,.150,.118),vec3(.300,.268,.215),p,px,b2); float inn=smoothstep(-.03,.03,-.62-L); col=mix(col,c2,inn); bump=mix(bump,b2,inn);
      // Adentro de la caldera vieja: material suelto y casi horizontal.
      float pre=wall*(1.-fell)*smoothstep(-1.02,-.96,p.y+.05*(n1-.5)); float b3; vec3 c3=layers(p.y+.03*n1,.034,vec3(.150,.140,.126),vec3(.225,.196,.155),vec3(.315,.280,.225),p,px,b3); col=mix(col,c3,pre); bump=mix(bump,b3,pre);
    } else if(p.y>yc){
      float y=p.y+.06*sin(p.x*.5+.6)+.12*n1, bd=vn(vec3(p.x*.4,y*8.,1.)), b2=mix(.5,vn(vec3(p.x*1.2,y*34.,4.)),clamp(1.4-px*10.,0.,1.)); col=mix(vec3(.140,.136,.130),vec3(.270,.248,.210),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g); col=mix(col,vec3(.115,.128,.130)*(.55+.8*g),smoothstep(.60,.72,vn(vec3(3.,y*4.1,p.x*.2)))*.8); bump=(b2-.5)*.45;
    } else {
      // Corteza del arco: roca oscura con intrusiones más claras.
      float sp=vn(p*vec3(52.)), sp2=vn(p*vec3(21.)+4.); vec3 gr=mix(vec3(.150,.148,.150),vec3(.235,.225,.215),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*2.1-p.x*.35+1.1*n1+.3*n2, b1=vn(vec3(w*3.2,1.,2.)), b2=mix(.5,vn(vec3(w*14.,4.,2.)),clamp(1.4-px*12.,0.,1.)); vec3 mt=mix(vec3(.072,.074,.080),vec3(.190,.184,.176),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.45,.49,fbm(p*vec3(.12,.18,.12)+17.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi); float jo=joint(p,vec3(.93,.30,.12),.6,.016); col*=1.-.4*min(1.,jo);
    }
    // Lo que se hundió: relleno nuevo arriba y las fallas por donde bajó el bloque.
    float inside=1.-smoothstep(1.55,1.8,r), dep=q.g-p.y; float b4; vec3 c4=layers(p.y+.015*n1,.020,vec3(.175,.160,.140),vec3(.245,.215,.175),vec3(.340,.305,.250),p,px,b4); col=mix(col,c4,inside*fell*step(0.,dep)*(1.-smoothstep(.14,.16,dep))); 
    float fx=min(abs(p.x-1.98-.10*(p.y+.9)),abs(p.x+1.72+.10*(p.y+.9)))+.02*(n2-.5), fa=(1.-smoothstep(.0,.020+px,fx))*smoothstep(-2.5,-2.2,p.y)*step(p.y,-.02); col=mix(col,vec3(.055,.050,.050),fa*.85*mix(.45,1.,fell));
    return col; }`,
};
