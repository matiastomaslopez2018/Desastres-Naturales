import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Villarrica: cono dentro de una caldera. Profundidades según los trabajos citados en `study/villarrica.ts`; formas esquemáticas. */
export const VILLARRICA_MODEL: InsideModel = {
  top: 2.91, bottom: -18,
  // Los dos primeros son el reservorio somero (3 a 3,5 km); el tercero, la fuente del levantamiento de 2015 (4,2 km bajo el mar, acercada al corte); el resto, lentes de la zona profunda.
  bodies: [
    { c: [0.02, -0.3, 0], hot: 1, s: [1.05, 0.26, 0.85], swell: true }, { c: [-0.5, -0.78, -0.05], hot: 0.7, s: [0.7, 0.15, 0.6], swell: true },
    { c: [-3.5, -4.2, 0], hot: 0.6, s: [0.8, 0.34, 0.8], swell: true },
    { c: [0.35, -7.1, 0], hot: 0.7, s: [1.35, 0.26, 1.0] }, { c: [-0.75, -8.15, 0], hot: 0.6, s: [1.1, 0.2, 0.9] },
    { c: [0.55, -9.2, 0], hot: 0.8, s: [1.75, 0.36, 1.2] }, { c: [-0.7, -10.35, 0], hot: 0.7, s: [1.55, 0.28, 1.1] },
    { c: [0.75, -11.3, 0], hot: 0.6, s: [1.2, 0.22, 0.95] }, { c: [-0.15, -12.4, 0], hot: 0.9, s: [2.0, 0.42, 1.3] },
    { c: [1.45, -13.3, 0], hot: 0.5, s: [0.8, 0.15, 0.7] }, { c: [-1.6, -11.5, 0], hot: 0.45, s: [0.7, 0.13, 0.6] },
  ],
  dikes: [
    { y0: -7.1, y1: -0.45, dx0: 0.25, dx1: 0, r: 0.075 }, { y0: -8.1, y1: -0.8, dx0: -0.7, dx1: -0.45, r: 0.04 },
    { y0: -9.2, y1: -7.1, dx0: 0.5, dx1: 0.25, r: 0.08 }, { y0: -10.35, y1: -8.1, dx0: -0.6, dx1: -0.7, r: 0.06 },
    { y0: -12.4, y1: -9.2, dx0: -0.1, dx1: 0.5, r: 0.085 }, { y0: -12.3, y1: -10.4, dx0: -0.9, dx1: -0.7, r: 0.055 },
    { y0: -13.3, y1: -11.3, dx0: 1.3, dx1: 0.8, r: 0.05 }, { y0: -18, y1: -12.4, dx0: 0.5, dx1: -0.1, r: 0.11 }, { y0: -18, y1: -13.3, dx0: 1.9, dx1: 1.35, r: 0.055 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(-1.,2.2,y); return k*(.16*sin(y*.62+.4)+.07*sin(y*1.9));',
    js: (y) => (1 - smooth(-1, 2.2, y)) * (0.16 * Math.sin(y * 0.62 + 0.4) + 0.07 * Math.sin(y * 1.9)),
  },
  crater: { r: 0.125, r0: 0.03, r1: 0.088, floor: 2.6, rim: 2.875 },
  conduit: { bottom: -0.5, wide: [-1, 1.5] },
  snow: [1.35, 1.6],
  bubbles: { from: -13, rise: 12.7, conduit: -0.05 },
  strata: `
  float melt(vec3 p,float n1,float n2){ return (1.-smoothstep(-7.6,-6.,p.y+1.2*(n1-.5)))*smoothstep(-15.4,-13.4,p.y-1.2*(n1-.5))*(1.-smoothstep(1.7,3.5,length(p.xz*vec2(1.,.8))+1.6*(n2-.5))); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    vec3 lava=vec3(.066,.064,.068), sco=vec3(.118,.062,.046), tef=vec3(.152,.128,.098), col; float r=length(p.xz); bump=0.;
    // Superficies que separan las unidades: caldera (7 × 4 km), un escalón de unos 2 km (caldera propuesta, sin pruebas firmes) y cono actual.
    vec2 q=(p.xz-vec2(-1.7,-1.1))*mat2(.82,-.57,.57,.82)/vec2(3.4,2.05); float e=length(q)+.05*(n2-.5);
    float inC=1.-smoothstep(.95,1.04,e), rv=length(p.xz-vec2(-.8,-.5));
    float base=.72+.45*(n1-.5)-.12*inC;
    float s1=1.72-.165*rv+.12*(n1-.5)-.5*inC;
    float s2=2.42-.27*r+.08*(n2-.5); s2=mix(min(s2,1.86+.05*n2),s2,smoothstep(1.0,1.16,r+.05*n2));
    // Para las capas se usa la ladera sin el cráter: el cráter las corta, no las dobla.
    float rl=max(r,.17); vec2 pl=r>.17?p.xz:p.xz/max(r,.001)*.17; float dl=hgt(pl)+(rl-r)*.62-p.y;
    if(p.y>base){
      if(p.y>s2){
        col=layers(-dl,.026,lava,sco,tef,p,px,bump);
        // Diques que alimentaron erupciones viejas y cortan las capas.
        float g=dn(p,px), w1=abs(p.x-.31-.16*(p.y-2.)+.03*vn(p*9.)), w2=abs(p.x+.47+.22*(p.y-1.9)+.03*vn(p*8.+4.)), w3=abs(p.x-.93-.10*(p.y-1.4)+.04*vn(p*7.+8.)); float w=min(w1-.0035,min(w2-.005,w3-.006));
        float dk=1.-smoothstep(0.,.0012+px,w); col=mix(col*mix(.75,1.,smoothstep(0.,.012+px,w)),vec3(.058,.060,.068)*(.6+.8*g),dk); bump=mix(bump,.35*(g-.5),dk);
      }
      else if(p.y>s2-.045){ col=vec3(.215,.145,.092)*(.45+.7*dn(p,px)+.4*vn(p*17.)); bump=n2-.5; }
      else if(p.y>s1){ col=layers(p.y+.2*r,.038,lava*1.25,sco*.75,tef*.8,p,px,bump); }
      else if(p.y>s1-.075){ col=vec3(.25,.19,.13)*(.45+.7*dn(p,px)+.4*vn(p*14.)); bump=n2-.5; }
      else { col=layers(p.y+.13*rv,.058,lava*1.7,vec3(.125,.088,.070),tef*.7,p,px,bump); }
    } else {
      // Basamento: granitoides moteados con diques, y rocas más bandeadas hacia abajo.
      float deep=1.-smoothstep(-13.,-5.,p.y+1.6*(n1-.5));
      float g=vn(p*vec3(26.)), g2=vn(p*vec3(61.)+9.), g3=vn(p*vec3(3.3)+2.), lod=clamp(1.-px*14.,0.,1.);
      vec3 gr=mix(vec3(.150,.140,.134),vec3(.205,.155,.130),smoothstep(.42,.66,n1))*(.65+.7*g3);
      gr*=mix(1.,(.45+1.05*g)*(g2<.33?.45:1.08),lod);
      float w=p.y*2.6+p.x*.55+4.5*n1+1.6*n2; float band=vn(vec3(w*3.1,1.,2.))*.6+vn(vec3(w*9.3,4.,2.))*.4;
      vec3 gn=mix(vec3(.052,.050,.056),vec3(.150,.135,.125),smoothstep(.3,.72,band))*(.7+.6*n2)*(.8+.4*g3);
      col=mix(gr,gn,deep); bump=mix((g-.5)*.8,band-.5,deep);
      float jo=joint(p,vec3(.96,.22,.1),.62,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.9,.014)+.6*joint(p+7.,vec3(.55,.83,.1),.37,.022); col*=1.-.55*min(1.,jo); bump-=.35*jo;
      // Diques viejos, ya solidificados.
      float od=abs(p.x*.94+p.y*.23+.35*(n1-.5)+3.1)-.035, od2=abs(p.x*.97-p.y*.12+.4*(n1-.5)-3.7)-.05; col=mix(col,vec3(.045,.043,.047)*(.7+.6*g),1.-smoothstep(0.,.012+px,min(od,od2)));
    }
    // Fallas del borde de la caldera antigua: una zona de roca triturada.
    if(p.y<s1+.05&&p.y>-3.5) col*=1.-.55*(1.-smoothstep(0.,.03,abs(e-1.)))*smoothstep(-3.5,-1.,p.y);
    return col;
  }`,
};
