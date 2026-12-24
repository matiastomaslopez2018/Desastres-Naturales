import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/**
 * Etna: x hacia oeste, y cota s.n.m., z hacia norte. Origen cerca del CNE.
 * Lentes y diques conceptuales, no una inversión de volúmenes o una tomografía.
 * Profundidades con datum explícito: Corsaro et al. (2024); roca intrusiva de alta
 * Vp bajo la cima, más ancho arriba y más angosto abajo: Chiarabba et al. (2000).
 * Relieve e imagen originales del repositorio. Ver docs/estudios/etna.md.
 */
export const ETNA_MODEL: InsideModel = {
  top: 3.322, bottom: -24,
  bodies: [
    // SEC: varias lentes someras, centro de presión no tamaño de cámara.
    { c: [0.26, 0.45, 0], s: [0.67, 0.32, 0.55], hot: 0.9, swell: true, tilt: -12 },
    { c: [0.68, -0.63, 0], s: [0.86, 0.25, 0.7], hot: 0.65, swell: true },
    // Corredor intermedio y profundo; las lentes no delimitan una cámara real.
    { c: [1.25, -5.6, 0], s: [1.05, 0.35, 0.85], hot: 0.85, tilt: 12 },
    { c: [1.9, -6.5, 0], s: [1.15, 0.35, 0.85], hot: 0.7, tilt: 14 },
    { c: [2.4, -10.6, 0], s: [1.65, 0.34, 1.2], hot: 0.85, tilt: 10 },
    { c: [1.5, -11.45, 0], s: [1.3, 0.32, 1.0], hot: 0.7, tilt: 8 },
    { c: [2.9, -16.3, 0], s: [1.75, 0.40, 1.25], hot: 0.6, tilt: 12 },
    { c: [2.5, -21.2, 0], s: [2.0, 0.46, 1.5], hot: 0.7, tilt: 10 },
  ],
  pathX: {
    glsl: 'return 2.4*(1.-smoothstep(-12.,2.8,y))+.12*sin(y*.65)*(1.-smoothstep(.0,2.8,y));',
    js: (y) => 2.4 * (1 - smooth(-12, 2.8, y)) + 0.12 * Math.sin(y * 0.65) * (1 - smooth(0, 2.8, y)),
  },
  dikes: [
    { y0: -24, y1: -21.2, dx0: 0.3, dx1: 0.1, r: 0.08 },
    { y0: -21.2, y1: -16.3, dx0: 0.1, dx1: 0.5, r: 0.07 },
    { y0: -16.3, y1: -10.6, dx0: 0.5, dx1: 0.1, r: 0.08 },
    { y0: -11.45, y1: -6.5, dx0: -0.6, dx1: 0.3, r: 0.055 },
    { y0: -10.6, y1: -5.6, dx0: 0.1, dx1: -0.1, r: 0.065 },
    { y0: -6.5, y1: -0.63, dx0: 0.3, dx1: 0.25, r: 0.06 },
    { y0: -5.6, y1: 0.45, dx0: -0.1, dx1: 0, r: 0.07 },
    // Rama de flanco hacia el este. Ensanchada; no reproduce el dique de 2018.
    { y0: 0.1, y1: 2.5, dx0: -0.2, dx1: -0.62, r: 0.045, tip: true },
  ],
  // Los partes de noviembre de 2026 hablan de gas y ceniza débil: cráteres sin lava a la vista (`cold`).
  // Sin "crater" central: no se inventa un lago persistente. Las tallas son
  // aproximaciones sobre GLO-30, no topografía actual de las bocas.
  craters: [
    { at: [0, 0], r: 0.13, r0: 0.035, r1: 0.105, floor: 3.15, rim: 3.31, cold: true },
    { at: [0.15, -0.27], r: 0.14, r0: 0.035, r1: 0.105, floor: 3.14, rim: 3.24, cold: true },
    { at: [0.31, -0.47], r: 0.19, r0: 0.065, r1: 0.155, floor: 3.08, rim: 3.23, cold: true },
    { at: [-0.18, -0.72], r: 0.15, r0: 0.035, r1: 0.12, floor: 3.12, rim: 3.27, cold: true },
    { at: [-0.45, -0.92], r: 0.105, r0: 0.025, r1: 0.08, floor: 3.04, rim: 3.12, cold: true },
  ],
  wind: [-0.55, -0.25], ashWind: true,
  conduit: { bottom: -0.8, wide: [-0.8, 1.4] },
  snow: [4, 5], photo: 1.25,
  bubbles: { from: -21, rise: 20.25, conduit: -0.75 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    // Solo corredores y halos parciales; el gran cuerpo Vp alto no se ilumina.
    float a=1.-smoothstep(.65,1.35,length((p-vec3(2.2,-11.,0.))/vec3(2.3,1.55,1.9))+.35*(n1-.5));
    float b=1.-smoothstep(.65,1.35,length((p-vec3(1.5,-6.,0.))/vec3(1.5,1.2,1.25))+.35*(n2-.5));
    float c=1.-smoothstep(.65,1.35,length((p-vec3(.5,.2,0.))/vec3(1.2,1.05,.95))+.3*(n1-.5));
    return max(a*.65,max(b*.6,c*.7));
  }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    float r=length(p.xz), rOld=length(p.xz-vec2(-1.7,-.65));
    float g=dn(p,px), g2=dn(p*2.7+6.,px); bump=0.;
    vec3 lava=vec3(.085,.085,.092), sco=vec3(.22,.105,.067), tef=vec3(.245,.211,.165);
    // Basamento de sedimentos: tope irregular más bajo al este.
    float base=.62+.07*p.x-.009*p.x*p.x+.13*(n1-.5);
    float old=1.35-.13*rOld+.14*(n2-.5);
    float younger=2.35-.25*r+.12*(n1-.5);
    vec3 col;
    if(p.y>base){
      float layer=p.y+.25*r+.055*(n1-.5);
      if(p.y>younger){
        col=layers(layer,.064,lava,sco,tef,p,px,bump);
      }else if(p.y>old){
        col=layers(p.y+.18*rOld+.065*n1,.095,lava*1.35,sco*.85,tef*.95,p,px,bump);
      }else{
        col=layers(p.y+.065*rOld+.08*n2,.105,vec3(.125,.12,.13),vec3(.19,.12,.09),vec3(.29,.25,.19),p,px,bump);
      }
      // Diques antiguos aflorantes en el edificio, particularmente en el Valle del Bove.
      float v=min(abs(p.x+1.35-.24*(p.y-1.6)+.025*n1),abs(p.x+2.35+.32*(p.y-1.8)+.035*n2));
      float dk=1.-smoothstep(.009,.027+px,v);
      col=mix(col,vec3(.065,.065,.074)*(.65+.75*g),dk*.85);
    }else{
      // Arcillas, margas y rocas sedimentarias plegadas. No se dibuja un Moho ad hoc.
      float w=p.y+.12*p.x+.18*sin(p.x*.8)+.28*(n1-.5);
      float b=vn(vec3(p.x*.45,w*7.,2.)), fine=vn(vec3(p.x*1.2,w*23.,4.));
      col=mix(vec3(.135,.145,.153),vec3(.285,.247,.184),smoothstep(.30,.70,b*.65+fine*.35))*(.62+.72*g);
      bump=(fine-.5)*.4;
      // Complejo máfico de alta Vp: roca cristalizada, oscura y moteada (no fundido).
      // Profundidad ilustrativa desde la cima: 12 km de ancho a 3–9 km,
      // 6 km a 9–18 km. El extracto no fija un datum: no es una superficie invertida.
      float dep=3.322-p.y;
      float ed=fbm(vec3(p.x*.22,p.y*.30,3.))-.5, radius=mix(5.6,2.9,smoothstep(7.4,10.8,dep+3.*ed))*(1.+.75*ed+.16*(n1-.5));
      float taper=smoothstep(3.3,4.0,dep+1.1*(n1-.5)+.05*p.x*p.x+.5*ed)*(1.-smoothstep(18.,20.,dep));
      float h=length((p.xz-vec2(0.,-.25))/vec2(radius,max(.1,radius*.82)));
      float pluton=(1.-smoothstep(.93,1.03,h+.10*(n2-.5)))*taper;
      // Grano mineral fino en dos escalas; se promedia al alejar la cámara.
      float f1=mix(.5,vn(p*31.),clamp(1.4-px*42.,0.,1.));
      float f2=mix(.5,vn(p*63.+17.),clamp(1.4-px*86.,0.,1.));
      float grain=mix(f1,f2,.42);
      vec3 mafic=mix(vec3(.085,.096,.105),vec3(.225,.232,.232),grain)*(.70+.50*g2);
      // Intrusiones que se enfriaron en distintos momentos: manchas más oscuras y vetas claras.
      float it=fbm(vec3(p.x*.55,p.y*.38,5.)); mafic=mix(mafic,vec3(.070,.074,.080)*(.6+.9*g),smoothstep(.52,.57,it)*.75);
      mafic=mix(mafic,vec3(.33,.32,.30)*(.6+.7*g),(1.-smoothstep(.004,.018+px,abs(fbm(vec3(p.x*.8+p.y*.5,p.y*.7,9.))-.46)))*.18);
      col=mix(col,mafic,pluton*.96);
      bump=mix(bump,(grain-.5)*.65,pluton);
      float j=joint(p,vec3(.94,.24,.1),.7,.018);
      col*=1.-.28*min(1.,j);
    }
    // Plano suave hacia el E (x negativo), localizado y exagerado; no deslizamiento animado.
    float plane=.45+.075*p.x+.10*(n2-.5);
    float shear=(1.-smoothstep(.05,.13+px,abs(p.y-plane)+.05*(n2-.5)))*(1.-smoothstep(-.8,.2,p.x));
    col=mix(col,mix(vec3(.30,.165,.075),vec3(.60,.36,.15),vn(vec3(p.x*2.2,(p.y-plane)*70.,2.)))*(.60+.70*g),shear*.92);
    return col;
  }`,
};
