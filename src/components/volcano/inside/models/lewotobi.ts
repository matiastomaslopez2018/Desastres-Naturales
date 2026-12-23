import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Lewotobi (Flores). Bloque girado 137°: el corte pasa por los dos cráteres, con Perempuan a la izquierda (sudeste) y Laki-laki en el centro; se mira desde el nordeste.
 * Magma repartido en una columna alta: el oscuro entre 1,2 y 14 km de profundidad y el claro, casi todo cristales, entre 3,7 y 15,6 km (Bunga Naen et al., 2026).
 * El cráter de 2024 y su rajadura están tallados en block.png (ver scripts/lewotobi-relief.ts). El depósito bajo Perempuan es una de las dos lecturas del satélite. Formas, capas y colores: esquemáticos.
 */
export const LEWOTOBI_MODEL: InsideModel = {
  top: 1.75, bottom: -14.3,
  bodies: [
    { c: [0.05, -0.6, 0], hot: 1, s: [0.55, 0.17, 0.5], tilt: 4, swell: true }, { c: [-0.35, -2.6, 0], hot: 0.9, s: [0.95, 0.2, 0.8], tilt: -5 }, { c: [0.45, -4.7, 0], hot: 0.95, s: [1.35, 0.26, 1.1], tilt: 4, swell: true },
    { c: [-0.5, -7.0, 0], hot: 0.85, s: [1.55, 0.24, 1.2], tilt: -3 }, { c: [0.4, -9.3, 0], hot: 0.95, s: [1.9, 0.33, 1.4], tilt: 3 }, { c: [-0.4, -11.7, 0], hot: 0.9, s: [2.1, 0.34, 1.6], tilt: -2 },
    { c: [-2.15, -0.9, 0], hot: 0.45, s: [0.5, 0.1, 0.4], tilt: 5 },
  ],
  dikes: [
    { y0: -14.3, y1: -11.8, dx0: 0.7, dx1: 0.1, r: 0.12 }, { y0: -14.3, y1: -11.8, dx0: -1.9, dx1: -1.2, r: 0.07 }, { y0: -11.5, y1: -9.4, dx0: -0.2, dx1: 0.2, r: 0.09 }, { y0: -9.1, y1: -7.1, dx0: 0.1, dx1: -0.2, r: 0.085 }, { y0: -9.2, y1: -4.8, dx0: 1.2, dx1: 0.9, r: 0.05 },
    { y0: -6.8, y1: -4.8, dx0: -0.2, dx1: 0.15, r: 0.08 }, { y0: -4.5, y1: -2.7, dx0: 0.15, dx1: -0.1, r: 0.075 }, { y0: -2.5, y1: -0.7, dx0: -0.1, dx1: 0.02, r: 0.07 }, { y0: -2.6, y1: -0.95, dx0: -1.0, dx1: -1.95, r: 0.035 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-.4,1.2,y); return k*(.05*sin(y*2.3+.4));', js: (y) => (1 - smooth(-0.4, 1.2, y)) * 0.05 * Math.sin(y * 2.3 + 0.4) },
  wind: [0.75, -0.55],
  frames: { run: 0, grow: 0, photo: true, deep: 0.55 },
  conduit: { bottom: -0.6, wide: [-0.6, 0.9] },
  snow: [5, 6], photo: 1.25,
  bubbles: { from: -11.4, rise: 10.6, conduit: -0.5 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float w=1.7+.10*(-p.y); float a=(1.-smoothstep(.62,1.1,abs(p.x+.05)/w+.55*(n1-.5)+.25*(n2-.5)))*(1.-smoothstep(.55,1.2,abs(p.z)/1.7))*smoothstep(-14.2,-13.2,p.y)*(1.-smoothstep(-3.0,-2.1,p.y+.5*(n1-.5)));
    float b=1.-smoothstep(.7,1.4,length((p-vec3(.05,-.6,0.))/vec3(.8,.4,.6))+.6*(n2-.5)); return max(a,b*.5); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), rl=length(p.xz), rp=length(p.xz-vec2(-2.15,0.));
    vec3 lava=vec3(.128,.118,.116), sco=vec3(.195,.110,.080), tef=vec3(.310,.270,.218);
    float yb=.10+.10*exp(-rl*rl*.05)+.14*(n1-.5)+.05*sin(p.x*.9), ym=-7.4+.7*(n1-.5)+.3*sin(p.x*.5);
    if(p.y>yb){
      // Dos conos pegados: cada punto es del que tiene la ladera más alta ahí. Las capas de cada uno caen desde su propio cráter.
      float sl=sqrt(rl*rl+.05)-.10, sp0=sqrt(rp*rp+.09)-.12, hl=1.56-.52*sl+.050*sl*sl+.05*(n1-.5), hp=1.70-.46*sp0+.038*sp0*sp0+.06*(n1-.5); float in1=smoothstep(-.03,.03,hl-hp+.10*(n2-.5));
      float b1; vec3 cl=layers(p.y-hl+.04*(n1-.5),.050,lava,sco,tef,p,px,b1); float on=smoothstep(.62,.67,vn(vec3((p.y-hl)*11.+.4*n1,2.,5.))); cl=mix(cl,vec3(.158,.146,.144)*(.55+.8*g)*(1.-.4*joint(p,vec3(.96,.2,.1),.05,.03)),on*.8);
      float b2; vec3 cp=layers(p.y-hp+.05*(n1-.5),.068,vec3(.170,.156,.146),vec3(.225,.165,.118),vec3(.375,.335,.275),p,px,b2);
      col=mix(cp,cl,in1); bump=mix(b2,b1,in1);
      col=mix(col,vec3(.05,.045,.045),(1.-smoothstep(.0,.05,abs(hl-hp+.10*(n2-.5))))*.45);
    } else if(p.y>ym){
      // Corteza de arriba: rocas volcánicas y sedimentos viejos, con cuerpos de granito.
      float sp=vn(p*vec3(34.)), sp2=vn(p*vec3(14.)+4.); vec3 gr=mix(vec3(.198,.190,.186),vec3(.335,.308,.286),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*16.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*1.6+p.x*.30+2.2*n1+n2, b1=vn(vec3(w*2.2,1.,2.)), b2=mix(.5,vn(vec3(w*10.,4.,2.)),clamp(1.4-px*9.,0.,1.)); vec3 mt=mix(vec3(.100,.102,.094),vec3(.275,.256,.214),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.45,.49,fbm(p*vec3(.10,.16,.10)+3.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
    } else {
      // Corteza de abajo: roca oscura, estirada casi en horizontal.
      float w=p.y*1.7+.5*sin(p.x*.45+n1*3.)+1.5*n1, b1=vn(vec3(p.x*.10,w*2.0,3.)), b2=mix(.5,vn(vec3(p.x*.35,w*8.,6.)),clamp(1.4-px*7.,0.,1.)); col=mix(vec3(.078,.080,.080),vec3(.212,.202,.188),smoothstep(.28,.72,b1*.55+b2*.45))*(.55+.75*g); bump=(b2-.5)*.6;
    }
    if(p.y<=yb){ float jo=joint(p,vec3(.93,.30,.12),1.1,.02); col*=1.-.35*min(1.,jo); }
    float al=max((1.-smoothstep(.04,.26,abs(p.x-pathX(p.y))+.3*(n2-.5))),(1.-smoothstep(.04,.24,abs(p.x+2.15)+.3*(n2-.5))))*smoothstep(.40,.62,fbm(p*vec3(6.,4.,6.)+2.))*smoothstep(.3,1.1,p.y); col=mix(col,mix(vec3(.52,.42,.25),vec3(.42,.22,.11),n2)*(.45+.8*g),al*.65);
    // Grieta por la que reventó el costado noroeste.
    float cx=.10+(1.36-p.y)*.9+.02*(n2-.5); float ck=(1.-smoothstep(.006,.020+px,abs(p.x-cx)))*smoothstep(1.02,1.10,p.y)*step(.05,p.x); col=mix(col,vec3(.045,.035,.032),ck*.9);
    return col; }`,
};
