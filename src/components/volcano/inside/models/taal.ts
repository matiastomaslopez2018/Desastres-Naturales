import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Taal: isla en el lago de una caldera. Altura 0 = nivel del lago. Reservorio de agua caliente entre 1 y 4 km, con tapa de arcilla entre 0,5 y 1 km
 * (Alanis y otros, 2013), y magma a unos 5 km (Bato y otros, 2021). Formas, capas y colores: esquemáticos.
 */
export const TAAL_MODEL: InsideModel = {
  top: 0.75, bottom: -8,
  bodies: [
    { c: [0.1, -5.25, 0], hot: 1, s: [2.1, 0.42, 1.6], swell: true }, { c: [-1.2, -6.0, 0], hot: 0.7, s: [1.9, 0.2, 1.4], tilt: 3 }, { c: [1.5, -6.35, 0], hot: 0.75, s: [1.9, 0.2, 1.4], tilt: -4 },
  ],
  dikes: [
    { y0: -6.0, y1: -5.2, dx0: -0.8, dx1: -0.3, r: 0.06 }, { y0: -6.35, y1: -5.2, dx0: 1.0, dx1: 0.5, r: 0.06 }, { y0: -8, y1: -6.0, dx0: -0.6, dx1: -1.0, r: 0.08 }, { y0: -8, y1: -6.3, dx0: 1.8, dx1: 1.4, r: 0.07 },
    { y0: -5.0, y1: -3.7, dx0: 0.65, dx1: 0.95, r: 0.035 }, { y0: -5.0, y1: -4.0, dx0: -0.7, dx1: -0.9, r: 0.03 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-2.6,-.2,y); return -.10+k*(.14+.05*sin(y*2.6));', js: (y) => -0.1 + (1 - smooth(-2.6, -0.2, y)) * (0.14 + 0.05 * Math.sin(y * 2.6)) },
  wind: [0.45, 0.6],
  frames: { run: 0, grow: 0, photo: true, deep: 0.3, pond: { r: 0.98, drop: 0.35 }, photo2: 6.4 },
  sheet: { paths: [[[0.1, -0.1], [1.3, -1.5], [2.7, -3.1], [4.3, -4.9], [6.2, -6.9], [7.2, -7.9]]], top: 1.3, tall: 2.7, reach: 10.6 },
  conduit: { bottom: -4.9, wide: [-4.9, -3.6] },
  snow: [5, 6], photo: 1.9,
  bubbles: { from: -4.9, rise: 4.3, conduit: -4.6 },
  strata: `
  float melt(vec3 p,float n1,float n2){ return (1.-smoothstep(.72,1.3,length((p-vec3(.1,-5.8,0.))/vec3(3.4,1.15,2.6))+.6*(n1-.5)))*smoothstep(-4.3,-4.9,p.y); }
  // Agua caliente en las grietas del reservorio: 0 a 1. Se vacía cuando la erupción lo rompe.
  float wetr(vec3 p,float n1){ float a=length((p-vec3(-.15,-2.45,0.))/vec3(1.75,1.55,1.7)); vec3 q=abs((p-vec3(-.15,-2.5,0.))/vec3(1.7,1.42,1.7)); a=pow(pow(q.x,3.)+pow(q.y,3.)+pow(q.z,3.),1./3.); return 1.-smoothstep(.86,1.0,a+.55*(n1-.5)+.12*(vn(p*3.1+2.)-.5)); }
  vec3 ember(vec3 p,float n1,float n2){
    float w=wetr(p,n1); if(w<.01) return vec3(0.);
    float c1=abs(vn(p*vec3(4.2,3.,4.2)+2.*n2)-.5), c2=abs(vn(p*vec3(9.,6.5,9.)+7.)-.5), cr=max(1.-smoothstep(.0,.050,c1),.7*(1.-smoothstep(.0,.055,c2))), up=.6+.4*sin(p.y*7.-uTime*.9+6.*n1);
    return mix(vec3(.10,.34,.36),vec3(.42,.36,.24),smoothstep(-2.4,-4.1,p.y))*cr*w*(.35+.65*up)*.75; }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz), top=hgt(p.xz);
    vec3 ash=vec3(.255,.225,.180), sco=vec3(.150,.110,.088), bas=vec3(.112,.106,.108);
    float yb=-.30-.05*(n1-.5)-.10*smoothstep(1.,4.5,r), yc=-1.35+.35*(n1-.5)-.05*p.x*step(0.,p.x);
    if(p.y>yb){
      // La isla: cenizas y barros de muchas erupciones, en capas que bajan desde el cráter.
      float sl=.10*r-.012*r*r, L=p.y+sl+.025*(n1-.5), isl=1.-smoothstep(3.0,3.8,abs(p.x-.2)+.4*(n1-.5)); vec3 a=layers(L,.026,ash,sco,vec3(.330,.300,.245),p,px,bump);
      float b2; vec3 b=layers(p.y+.01*n2,.030,vec3(.125,.120,.105),vec3(.170,.158,.130),vec3(.215,.200,.165),p,px,b2); col=mix(b,a,isl); bump=mix(b2,bump,isl);
    } else if(p.y>yc){
      // Relleno de la caldera: tobas gruesas de las grandes erupciones viejas y coladas.
      col=layers(p.y+.10*n1+.02*p.x,.15,vec3(.215,.190,.160),vec3(.285,.250,.205),bas*1.2,p,px,bump); float fr=smoothstep(.62,.68,vn(p*vec3(15.,17.,15.))*.7+.3*g2); col=mix(col,vec3(.33,.30,.26)*(.6+.7*g),fr*.6);
    } else {
      // Rocas volcánicas viejas, con diques.
      float fo=p.y+.10*p.x+.30*(n1-.5); col=layers(fo,.30,vec3(.120,.122,.120),vec3(.160,.150,.140),vec3(.095,.100,.104),p,px,bump); float dk=smoothstep(.70,.74,vn(vec3((p.x+.1*n2)*7.,p.y*.3,5.))*.75+.25*g); col=mix(col,vec3(.085,.085,.092)*(.6+.8*g),dk*.7);
      float jo=joint(p,vec3(.94,.28,.1),.8,.018); col*=1.-.35*jo;
    }
    // Borde de la caldera: fallas por donde el centro se hundió.
    float f1=abs(p.x-6.0-.16*p.y+.05*(n2-.5)), f2=abs(p.x+7.0+.16*p.y+.05*(n2-.5)), fa=1.-smoothstep(.0,.022+px,min(f1,f2)); col*=1.-.75*fa*step(p.y,-.05);
    // Tapa de arcilla: roca blanda, cocida por el agua caliente. Encierra el reservorio por arriba y por los costados.
    vec3 cq=abs((p-vec3(-.15,-2.5,0.))/vec3(2.15,2.0,2.15)); float cap=pow(pow(cq.x,3.)+pow(cq.y,3.)+pow(cq.z,3.),1./3.)+.42*(n1-.5)+.10*(vn(p*3.1+2.)-.5), cl=(1.-smoothstep(.93,1.0,cap))*(1.-wetr(p,n1))*smoothstep(-3.3,-2.0,p.y)*smoothstep(-.40,-.52,p.y+.1*(n2-.5));
    vec3 cc=mix(vec3(.300,.235,.150),vec3(.420,.345,.235),smoothstep(.35,.65,fbm(p*vec3(3.,5.,3.))))*(.55+.75*g); cc=mix(cc,vec3(.44,.25,.14)*(.6+.7*g),smoothstep(.60,.72,fbm(p*vec3(4.,3.,4.)+9.))*.7); col=mix(col,cc,cl*.9); bump=mix(bump,(g-.5)*.3,cl);
    // Reservorio: roca dura muy quebrada.
    float w=wetr(p,n1), jr=min(1.,joint(p,vec3(.7,.7,.1),.22,.012)+joint(p+3.,vec3(-.6,.8,.1),.26,.012)); col=mix(col,mix(vec3(.118,.140,.146),vec3(.185,.205,.205),g)*(1.-.45*jr),w*.85);
    return col; }`,
  ember: true,
};
