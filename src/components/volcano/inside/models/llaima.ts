import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Llaima: en vez de un depósito grande y redondo, muchos cuerpos finos y parados, llenos de cristales, sobre todo entre 2 y 4 km bajo la cima
 * (Ruth y otros, 2018; Bouvet de Maisonneuve y otros, 2012). Más abajo, una zona con magma a 8-13 km (Bishop y otros, 2018) o 10-18 km (Casas y otros, 2026).
 * El cráter mide unos 350 m de ancho; su profundidad, las capas y la forma de cada cuerpo son un dibujo.
 */
export const LLAIMA_MODEL: InsideModel = {
  top: 3.13, bottom: -13,
  bodies: [
    { c: [0.02, 0.15, 0], hot: 1, s: [0.22, 0.98, 0.5], swell: true, tilt: 4 }, { c: [-0.62, -0.15, 0], hot: 0.75, s: [0.15, 0.85, 0.4], tilt: -7 }, { c: [0.68, -0.35, 0], hot: 0.8, s: [0.17, 0.95, 0.42], tilt: 8 },
    { c: [-1.12, -0.75, 0], hot: 0.55, s: [0.1, 0.6, 0.3], tilt: -10 }, { c: [1.2, -0.95, 0], hot: 0.55, s: [0.1, 0.65, 0.3], tilt: 11 },
    { c: [0.1, -8.6, 0], hot: 1, s: [2.3, 0.62, 1.8], swell: true }, { c: [-1.0, -10.0, 0], hot: 0.75, s: [2.0, 0.38, 1.5], tilt: 4 }, { c: [1.1, -11.3, 0], hot: 0.85, s: [2.4, 0.42, 1.7], tilt: -3 },
  ],
  dikes: [
    { y0: -8.3, y1: -0.6, dx0: 0.2, dx1: 0, r: 0.07 }, { y0: -8.4, y1: -0.9, dx0: -0.9, dx1: -0.6, r: 0.045 }, { y0: -8.4, y1: -1.2, dx0: 1.0, dx1: 0.6, r: 0.05 },
    { y0: -4.6, y1: -1.3, dx0: -0.8, dx1: -1.0, r: 0.03 }, { y0: -4.4, y1: -1.5, dx0: 0.85, dx1: 1.1, r: 0.03 }, { y0: -0.4, y1: 0.35, dx0: 0.6, dx1: 0.15, r: 0.035 }, { y0: -0.3, y1: 0.4, dx0: -0.55, dx1: -0.12, r: 0.03 },
    { y0: -10.0, y1: -8.7, dx0: -0.8, dx1: -0.4, r: 0.07 }, { y0: -11.3, y1: -8.8, dx0: 1.0, dx1: 0.7, r: 0.07 }, { y0: -13, y1: -11.2, dx0: 0.7, dx1: 1.0, r: 0.09 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(1.4,2.8,y); return k*(.08*sin(y*1.0+.5)+.03*sin(y*2.7));',
    js: (y) => (1 - smooth(1.4, 2.8, y)) * (0.08 * Math.sin(y * 1.0 + 0.5) + 0.03 * Math.sin(y * 2.7)),
  },
  crater: { r: 0.175, r0: 0.04, r1: 0.13, floor: 2.93, rim: 3.085 },
  wind: [-0.9, -0.35], ashWind: true,
  conduit: { bottom: 0.7, wide: [1.0, 2.6] },
  snow: [9, 9.1], photo: 1.35,
  bubbles: { from: -8.4, rise: 11.2, conduit: 0.8 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.75,1.25,length((p-vec3(0.,-10.,0.))/vec3(3.7,2.6,3.))+.5*(n1-.5)), b=1.-smoothstep(.7,1.35,length((p-vec3(0.,-.3,0.))/vec3(1.65,1.5,1.2))+.7*(n2-.5));
    return max(a,b*.7*smoothstep(.34,.6,vn(vec3(p.x*7.+1.2*n1,p.y*1.1,p.z*5.)))); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px), g2=dn(p*3.1+7.,px);
    vec3 lava=vec3(.058,.053,.054), sco=vec3(.118,.054,.038), tef=vec3(.128,.108,.088);
    // Contactos: rocas viejas, volcán ancestral en forma de escudo, manto de la ignimbrita de hace 12.600 años y cono actual.
    float yb=.42+.30*(n1-.5)+.05*p.x+.05*sin(p.x*1.2), ya=1.42-.105*r+.13*(n1-.5)+.03*(n2-.5), th=.10+.05*n1;
    vec2 pl=r>.24?p.xz:p.xz/max(r,.001)*.24; float dl=hgt(pl)+(.24-min(r,.24))*.6-p.y;
    if(p.y>ya){
      col=layers(-dl,.030,lava,sco,tef,p,px,bump);
      // Diques que alimentaron erupciones viejas.
      float w1=abs(p.x-.40-.15*(p.y-2.)+.03*vn(p*9.)), w2=abs(p.x+.52+.20*(p.y-1.9)+.03*vn(p*8.+4.)); float dk=1.-smoothstep(0.,.0015+px,min(w1-.005,w2-.006)); col=mix(col,vec3(.070,.068,.074)*(.6+.8*g),dk);
    } else if(p.y>ya-th){
      col=mix(vec3(.270,.220,.165),vec3(.150,.120,.098),smoothstep(.52,.70,vn(p*vec3(34.,38.,34.))))*(.55+.8*g); bump=n2-.5;
    } else if(p.y>yb){
      col=layers(p.y+.10*r+.04*(n1-.5),.062,vec3(.088,.082,.078),vec3(.104,.070,.054),tef*.8,p+5.,px,bump);
    } else {
      // Fondo: granito moteado con partes de roca bandeada, y diques fríos. Dibujo.
      float lod=clamp(1.-px*14.,0.,1.), s1=vn(p*vec3(27.)), s2=vn(p*vec3(62.)+9.), g3=vn(p*3.3+2.);
      vec3 gr=mix(vec3(.205,.190,.178),vec3(.265,.215,.185),smoothstep(.42,.66,n1))*(.65+.6*g3)*mix(1.,(.5+.95*s1)*(s2<.33?.5:1.08),lod);
      float w=p.y*2.3+p.x*.5+3.2*n1+n2, b1=vn(vec3(w*2.8,1.,2.)), b2=mix(.5,vn(vec3(w*11.,4.,2.)),clamp(1.4-px*12.,0.,1.)); vec3 mt=mix(vec3(.085,.080,.080),vec3(.225,.200,.175),smoothstep(.3,.7,b1*.6+b2*.4))*(.6+.7*g);
      float mi=smoothstep(.49,.52,fbm(p*vec3(.16,.20,.16)+23.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((s1-.5)*.7,b2-.5,mi);
      float od=min(abs(p.x*.95+p.y*.20+.4*(n1-.5)+3.4)-.04,abs(p.x*.97-p.y*.14+.4*(n1-.5)-3.9)-.05); col=mix(col,vec3(.062,.058,.060)*(.7+.6*g),1.-smoothstep(0.,.012+px,od));
      float jo=joint(p,vec3(.95,.25,.12),.66,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.95,.014); col*=1.-.5*min(1.,jo); bump-=.3*jo;
    }
    // Roca cocida cerca del conducto.
    float hz=(1.-smoothstep(.05,.20,abs(p.x-pathX(p.y))+.10*(n2-.5)))*smoothstep(1.,2.,p.y); col=mix(col,mix(vec3(.34,.24,.17),vec3(.30,.13,.08),smoothstep(.45,.66,n2))*(.45+.75*g),hz*.6);
    return col; }`,
};
