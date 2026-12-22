import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Calbuco: cono de andesita sobre granito, con un glaciar en la cima que la erupción de 2015 rompió. Depósito principal alargado hacia arriba, entre 8 y
 * 11 km de profundidad (Delgado y otros, 2017; Namur y otros, 2020), en su mayoría cristales, y una zona menos honda de lugar incierto.
 * El cráter de 2015 está tallado en block.png (scripts/calbuco-relief.ts): `grow` va del relieve de antes (0) al de hoy (1). Formas esquemáticas.
 */
export const CALBUCO_MODEL: InsideModel = {
  top: 2.05, bottom: -12,
  bodies: [
    { c: [0.1, -7.1, 0], hot: 0.95, s: [1.15, 0.5, 1.0], swell: true }, { c: [-0.35, -8.15, 0], hot: 0.75, s: [1.45, 0.42, 1.2], swell: true }, { c: [0.35, -9.2, 0], hot: 0.8, s: [1.6, 0.4, 1.3] },
    { c: [-0.1, -10.5, 0], hot: 1, s: [2.1, 0.22, 1.6] }, { c: [0.05, -3.4, 0], hot: 0.8, s: [0.62, 0.2, 0.55], swell: true }, { c: [-0.45, -4.1, 0], hot: 0.6, s: [0.42, 0.12, 0.4], tilt: 5 },
  ],
  dikes: [
    { y0: -7.0, y1: -3.5, dx0: 0.15, dx1: 0.05, r: 0.06 }, { y0: -6.8, y1: -4.1, dx0: -0.3, dx1: -0.45, r: 0.045 }, { y0: -10.4, y1: -9.2, dx0: 0.5, dx1: 0.6, r: 0.07 },
    { y0: -10.4, y1: -8.2, dx0: -0.9, dx1: -0.8, r: 0.055 }, { y0: -9.1, y1: -7.2, dx0: 0.3, dx1: 0.2, r: 0.07 }, { y0: -12, y1: -10.5, dx0: -0.5, dx1: -0.2, r: 0.09 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-1.2,1.3,y); return k*(.05+.06*sin(y*1.9+.5));', js: (y) => (1 - smooth(-1.2, 1.3, y)) * (0.05 + 0.06 * Math.sin(y * 1.9 + 0.5)) },
  wind: [-0.8, 0.6], ashWind: true,
  dome: { r: 0.5, bare: [0.13, 0.115, 0.105] },
  ice: { from: 1.66, top: 2.1, hole: 0 },
  conduit: { bottom: -3.35, wide: [-3.35, -0.6] },
  snow: [1.55, 1.75], photo: 1.75,
  bubbles: { from: -10.4, rise: 6.6, conduit: -3.3 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.72,1.15,length((p-vec3(0.,-8.6,0.))/vec3(2.9,2.5,2.4))+.45*(n1-.5)), b=1.-smoothstep(.8,1.6,length((p-vec3(-.1,-3.7,0.))/vec3(1.,.75,.9))+.7*(n2-.5));
    return max(a,b*.6); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz);
    vec3 lava=vec3(.132,.127,.128), sco=vec3(.175,.108,.080), tef=vec3(.290,.255,.212);
    // Contactos: piso de roca vieja, volcán viejo y cono actual, que tapa la herradura de los derrumbes.
    float yg=-.55+.35*(n1-.5)-.05*p.x+.06*sin(p.x*1.1), yb=.20+.16*(n1-.5)-.045*p.x+.05*(n2-.5), sc=1.36-.43*max(0.,r-.55)+.10*(n1-.5)+.05*(n2-.5);
    if(p.y>yb){
      vec2 pl=r>.55?p.xz:p.xz/max(r,.001)*.55; float dl=before(pl)+(.55-min(r,.55))*.35-p.y;
      if(p.y>sc){
        // Cono de los últimos milenios: coladas de andesita, escoria y ceniza, casi paralelas a la ladera.
        col=layers(-dl,.034,lava,sco,tef*.82,p,px,bump);
        // Domos y tapones de erupciones pasadas cerca del centro.
        float pd=length((p-vec3(.30,1.52,0.))/vec3(.26,.30,.3))+.35*(n2-.5), pe=length((p-vec3(-.42,1.42,0.))/vec3(.20,.22,.3))+.35*(n1-.5), dm=1.-smoothstep(.94,1.,min(pd,pe));
        vec3 dc=mix(vec3(.205,.190,.180),vec3(.300,.268,.240),smoothstep(.25,.75,.65*vn(p*vec3(15.,6.,15.)+n1*3.)+.35*g2))*(.5+.8*g); col=mix(col,dc,dm); bump=mix(bump,g-.5,dm);
      } else if(p.y>sc-.07-.10*n2){
        // Escombros de los derrumbes: bloques sueltos.
        float v1=vn(p*vec3(13.,17.,13.)); col=mix(vec3(.160,.130,.110),vec3(.370,.315,.255),smoothstep(.34,.66,v1*.6+.4*n2))*mix(.65,1.1,smoothstep(.25,.6,vn(p*34.+3.)))*(.5+.8*g); bump=v1-.5;
      } else {
        // Volcán viejo: coladas más gruesas entre brechas.
        float L=p.y+.13*r+.05*n1; col=layers(L,.075,vec3(.155,.142,.135),vec3(.150,.115,.092),tef*.62,p,px,bump);
      }
    } else if(p.y>yg){
      // Volcanes todavía más viejos: coladas y tobas verdosas.
      float L=p.y+.06*sin(p.x*.7)+.12*n1; col=layers(L,.085,vec3(.120,.128,.118),vec3(.165,.140,.105),vec3(.235,.245,.200),p,px,bump);
    } else {
      // Granito con vetas claras; en algunos sectores, roca metamórfica con bandas.
      float sp=vn(p*vec3(58.)), sp2=vn(p*vec3(23.)+4.); vec3 gr=mix(vec3(.205,.192,.184),vec3(.300,.275,.255),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.)))*(.68+.5*g2)*(.86+.28*n1);
      gr=mix(gr,vec3(.075,.075,.080)*(.6+.8*g),smoothstep(.66,.74,vn(p*vec3(9.,9.,9.)+n1*3.))*.6);
      float w=p.y*2.6+p.x*.9+2.6*n1+n2, b1=vn(vec3(w*3.6,1.,2.)), b2=mix(.5,vn(vec3(w*15.,4.,2.)),clamp(1.4-px*12.,0.,1.)); vec3 mt=mix(vec3(.070,.068,.072),vec3(.205,.190,.172),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.52,.56,fbm(p*vec3(.13,.17,.13)+17.)+.05*(n2-.5)+.03*smoothstep(2.,7.,abs(p.x))); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
      float jo=joint(p,vec3(.95,.25,.12),.55,.016)+.6*joint(p+3.,vec3(-.35,.92,.1),.8,.013); col*=1.-.4*min(1.,jo);
      // Una veta clara cada tanto.
      float vt=abs(p.x*.5-p.y*.86+.35*n1+1.8*floor((p.x*.5-p.y*.86)/-1.8)); col=mix(col,vec3(.46,.42,.38)*(.6+.6*g),(1.-smoothstep(.006,.014+px,vt))*.5*(1.-mi));
    }
    // Roca cocida por vapor y gases cerca del conducto, sobre todo en la cima.
    float al=(1.-smoothstep(.10,.55,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.42,.66,fbm(p*vec3(5.,4.,5.)+8.))*smoothstep(-.6,1.1,p.y); col=mix(col,mix(vec3(.43,.36,.25),vec3(.40,.24,.10),n2)*(.45+.8*g),al*.6);
    return col; }`,
};
