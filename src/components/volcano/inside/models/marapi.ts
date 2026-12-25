import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Marapi (Sumatra). x al oeste, z al norte: se mira desde el norte, con el este a la izquierda. El depósito principal está entre 15 y 26 km de profundidad,
 * con la zona más lenta a unos 18,5 km (Nurfiani et al., 2021): por eso el bloque baja hasta 20 km bajo el mar, sin exagerar. El depósito chico a unos 5 km es discutido.
 * El pozo del cráter Verbeek está dibujado en block.png: el relieve satelital es anterior a que creciera. Formas, capas y colores: esquemáticos.
 */
export const MARAPI_MODEL: InsideModel = {
  top: 2.92, bottom: -20,
  bodies: [
    { c: [0.2, -15.2, 0], hot: 1, s: [3.0, 0.5, 2.2], tilt: 2, swell: true }, { c: [-0.9, -13.4, 0], hot: 0.75, s: [2.0, 0.26, 1.5], tilt: -4 }, { c: [1.0, -17.0, 0], hot: 0.85, s: [2.5, 0.34, 1.8], tilt: 4 }, { c: [-1.2, -16.3, 0], hot: 0.6, s: [1.6, 0.18, 1.2] },
    { c: [0.1, -2.4, 0], hot: 0.65, s: [0.75, 0.13, 0.6], tilt: -5 },
  ],
  dikes: [
    { y0: -20, y1: -17.1, dx0: 1.6, dx1: 1.1, r: 0.15 }, { y0: -20, y1: -16.4, dx0: -1.9, dx1: -1.3, r: 0.09 }, { y0: -17, y1: -15.4, dx0: 0.6, dx1: 0.3, r: 0.1 }, { y0: -15.1, y1: -13.5, dx0: -0.4, dx1: -0.7, r: 0.1 }, { y0: -16.2, y1: -13.5, dx0: -1.5, dx1: -1.5, r: 0.06 },
    { y0: -14.8, y1: -2.5, dx0: 0.35, dx1: 0.1, r: 0.075 }, { y0: -13.3, y1: -7.4, dx0: -0.5, dx1: 0.1, r: 0.05 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-1.5,2.3,y); return k*(.06*sin(y*1.7+.4));', js: (y) => (1 - smooth(-1.5, 2.3, y)) * 0.06 * Math.sin(y * 1.7 + 0.4) },
  wind: [-0.8, -0.35],
  conduit: { bottom: -2.35, wide: [-2.35, 1.6] },
  snow: [5, 6], photo: 1.8,
  bubbles: { from: -14.6, rise: 12, conduit: -2.2 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.75,1.3,length((p-vec3(0.,-15.4,0.))/vec3(4.2,3.0,2.8))+.6*(n1-.5)), b=1.-smoothstep(.7,1.4,length((p-vec3(.1,-2.4,0.))/vec3(1.2,.55,.9))+.6*(n2-.5));
    return max(a,b*.5); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz-vec2(-.4,.1));
    vec3 lava=vec3(.124,.114,.112), sco=vec3(.185,.105,.078), tef=vec3(.300,.262,.212);
    float yb=.62+.16*exp(-r*r*.06)+.12*(n1-.5)+.04*sin(p.x*.8), ym=-7.8+.7*(n1-.5)+.3*sin(p.x*.5);
    if(p.y>yb){
      // Coladas de andesita, escoria y ceniza que caen hacia los dos lados; adentro, el volcán más viejo de la caldera Bancah, corrido al este.
      float L=p.y+.44*r-.030*r*r+.05*(n1-.5); col=layers(L,.058,lava,sco,tef,p,px,bump); float on=smoothstep(.60,.65,vn(vec3(L*10.+.4*n1,2.,5.))); col=mix(col,vec3(.152,.142,.140)*(.55+.8*g)*(1.-.4*joint(p,vec3(.96,.2,.1),.05,.03)),on*.8);
      float b2; vec3 c2=layers(p.y+.36*length(p.xz-vec2(-1.3,.7))-.02*r*r+.07*(n1-.5),.080,vec3(.168,.152,.140),vec3(.215,.152,.110),vec3(.360,.318,.258),p,px,b2); float inn=smoothstep(-.03,.03,2.20-p.y-.30*length(p.xz-vec2(-1.3,.7))+.10*(n2-.5)); col=mix(col,c2,inn); bump=mix(bump,b2,inn);
    } else if(p.y>ym){
      // Corteza de arriba: rocas sedimentarias y volcánicas viejas plegadas, con granito.
      float sp=vn(p*vec3(34.)), sp2=vn(p*vec3(14.)+4.); vec3 gr=mix(vec3(.205,.190,.182),vec3(.345,.312,.286),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*16.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*1.5+p.x*.55+2.4*n1+n2, b1=vn(vec3(w*2.2,1.,2.)), b2=mix(.5,vn(vec3(w*10.,4.,2.)),clamp(1.4-px*9.,0.,1.)); vec3 mt=mix(vec3(.092,.088,.086),vec3(.262,.238,.206),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.47,.51,fbm(p*vec3(.10,.15,.10)+7.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
    } else {
      // Corteza de abajo: gneis oscuro, estirado casi en horizontal.
      float w=p.y*1.7+.5*sin(p.x*.45+n1*3.)+1.5*n1, b1=vn(vec3(p.x*.10,w*2.0,3.)), b2=mix(.5,vn(vec3(p.x*.35,w*8.,6.)),clamp(1.4-px*7.,0.,1.)); col=mix(vec3(.082,.080,.084),vec3(.228,.206,.192),smoothstep(.28,.72,b1*.55+b2*.45))*(.55+.75*g); bump=(b2-.5)*.6;
      col=mix(col,vec3(.30,.255,.235)*(.6+.7*g2),smoothstep(.66,.72,vn(vec3(p.x*.4,w*1.1,9.)))*.6);
    }
    if(p.y<=yb){ float jo=joint(p,vec3(.93,.30,.12),1.1,.02); col*=1.-.35*min(1.,jo); }
    // Gran Falla de Sumatra, unos 5 km al oeste de la cima; el mapa la muestra vertical y así se dibuja.
    float fx=abs(p.x-5.0+.05*sin(p.y*1.1)+.10*(n2-.5)); col=mix(col,vec3(.040,.036,.036),(1.-smoothstep(.012,.03+px,fx))*.85*smoothstep(-13.,-9.,p.y)); col=mix(col,col*.72,(1.-smoothstep(.05,.30,fx))*smoothstep(-13.,-9.,p.y));
    float al=(1.-smoothstep(.05,.34,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.40,.62,fbm(p*vec3(6.,4.,6.)+2.))*smoothstep(.9,2.1,p.y); col=mix(col,mix(vec3(.50,.40,.25),vec3(.42,.22,.11),n2)*(.45+.8*g),al*.65);
    // Tapón de lava vieja en lo alto del conducto: roca gris maciza, con grietas, y el borde teñido por minerales del gas.
    float pw=.050+.012*sin(p.y*23.)+.008*(n2-.5), pd=abs(p.x-pathX(p.y)); float pl=(1.-smoothstep(pw-.004,pw+.004+px,pd))*smoothstep(1.90,1.94,p.y); vec3 pc=vec3(.215,.205,.210)*(.5+.95*g)*(1.-.75*joint(p,vec3(.75,.62,.2),.05,.05));
    col=mix(col,vec3(.62,.52,.26)*(.5+.8*g),(1.-smoothstep(.0,.030,abs(pd-pw)))*smoothstep(1.90,1.98,p.y)*.8); col=mix(col,pc,pl);
    return col; }`,
};
