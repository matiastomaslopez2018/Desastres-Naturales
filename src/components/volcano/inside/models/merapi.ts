import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Merapi: cono de lava y bloques sobre calizas y margas. Zona con agua y gas en los primeros 4 km y depósito principal de magma entre 10 y 20 km bajo
 * el mar (Widiyantoro y otros, 2018); acá se ve solo su techo, de donde habría salido lo de 2010. Formas esquemáticas. La cumbre sale de merapi-relief.ts.
 */
export const MERAPI_MODEL: InsideModel = {
  top: 3.0, bottom: -13,
  bodies: [
    { c: [0.2, -11.3, 0], hot: 0.95, s: [3.6, 0.55, 2.4], swell: true }, { c: [-1.1, -12.3, 0], hot: 0.75, s: [4.2, 0.4, 2.6], tilt: 3 }, { c: [1.6, -10.45, 0], hot: 0.7, s: [1.7, 0.2, 1.3], tilt: -4 },
    { c: [-0.5, -7.2, 0], hot: 0.5, s: [0.9, 0.13, 0.7], tilt: 8 }, { c: [0.45, -4.6, 0], hot: 0.45, s: [0.7, 0.1, 0.55], tilt: -7 },
  ],
  dikes: [
    { y0: -11.0, y1: -5.6, dx0: 0.25, dx1: -0.1, r: 0.085 }, { y0: -5.7, y1: -1.0, dx0: -0.12, dx1: 0.06, r: 0.075 },
    { y0: -10.4, y1: -7.2, dx0: 1.3, dx1: -0.2, r: 0.045 }, { y0: -7.2, y1: -4.6, dx0: -0.3, dx1: 0.35, r: 0.04 }, { y0: -12.4, y1: -11.4, dx0: -0.9, dx1: -0.3, r: 0.07 }, { y0: -13, y1: -12.4, dx0: -1.6, dx1: -1.4, r: 0.09 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(.4,2.3,y); return k*(.07*sin(y*1.2+.5)+.04*sin(y*2.9));',
    js: (y) => (1 - smooth(0.4, 2.3, y)) * (0.07 * Math.sin(y * 1.2 + 0.5) + 0.04 * Math.sin(y * 2.9)),
  },
  epochs: { cone: true, block: true },
  conduit: { bottom: -1.1, wide: [-1.1, 0.2] },
  snow: [9, 9.1], photo: 1.5,
  wind: [1, -0.15],
  bubbles: { from: -10.5, rise: 9.6, conduit: -0.9 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.75,1.45,length((p-vec3(0.,-11.7,0.))/vec3(4.6,1.5,2.9))+.6*(n1-.5)), b=(1.-smoothstep(.10,.55,abs(p.x-.05+.30*(n1-.5))+.3*abs(p.z)))*smoothstep(-11.,-9.,p.y)*(1.-smoothstep(-2.4,.2,p.y));
    return max(a,b*.42*smoothstep(.40,.62,n2)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px), g2=dn(p*3.1+7.,px), h=hgt(p.xz), d=h-p.y;
    vec3 lava=vec3(.150,.138,.132), blk=vec3(.215,.180,.155), ash=vec3(.330,.285,.235);
    // Superficies que separan: basamento, calizas y margas, primer volcán y cono actual.
    float y3=-8.3+1.3*(n1-.5)+.25*sin(p.x*.5), y2=-.35+.65*(n1-.5)+.05*(n2-.5)-.25*exp(-r*r*.05), y1=.72+.85*exp(-r*r*.11)+.22*(n1-.5)-.02*r;
    if(p.y>y1){
      // Cono actual: lenguas de lava y mantos de bloques que siguen la ladera. Se usa la ladera sin el cráter, que las corta.
      float rr=max(r,.45); vec2 pl=r>.45?p.xz:p.xz/max(r,.001)*.45; float dl=hgt(pl)+(rr-r)*.62-p.y;
      col=layers(-dl,.040,lava,blk,ash,p,px,bump);
      float w=vn(vec3(dl*8.+.6*n1,2.,7.)), on=smoothstep(.70,.74,w)*smoothstep(.02,.08,dl); vec3 baf=mix(ash*.8,blk,smoothstep(.4,.6,vn(p*vec3(38.,44.,38.))))*(.5+.8*g2);
      col=mix(col,baf,on*.85); bump=mix(bump,vn(p*vec3(38.,44.,38.))-.5,on);
    } else if(p.y>y2){
      col=layers(p.y+.10*r,.075,lava*.88,blk*.75,ash*.68,p,px,bump);
    } else if(p.y>y3){
      // Calizas y margas del fondo de un mar viejo, en capas parejas, un poco combadas y con fallas chicas.
      float ft=p.x+.22*p.y+.35*(n1-.5), of=.30*step(3.1,ft)-.24*step(ft,-3.6)+.18*step(5.6,ft), y=p.y+of+.42*n1+.16*sin(p.x*.55+.7), th=vn(vec3(3.,y*1.6,2.)), b=vn(vec3(p.x*.10,y*5.5,5.)), b2=mix(.5,vn(vec3(p.x*.4,y*23.,8.)),clamp(1.4-px*9.,0.,1.));
      vec3 cal=mix(vec3(.430,.395,.330),vec3(.580,.545,.470),b2), mar=mix(vec3(.170,.160,.148),vec3(.285,.265,.230),b2);
      col=mix(mar,cal,smoothstep(.40,.54,b*.55+th*.45))*(.34+.52*g); bump=(b2-.5)*.6;
      float jo=joint(p,vec3(.98,.12,.1),.42,.014)*smoothstep(.42,.55,b)+smoothstep(.93,.985,1.-abs(fract(y*2.75)-.5)*2.)*.5; col*=1.-.35*min(1.,jo); bump-=.25*jo;
      float f1=min(min(abs(ft-3.1),abs(ft+3.6)),abs(ft-5.6)); col*=1.-.6*(1.-smoothstep(.0,.03+px,f1));
      // Caliza cocida al lado del magma: blanca y verdosa.
      float sk=(1.-smoothstep(.10,.55,abs(p.x-.04+.35*(n2-.5))+.4*abs(p.z))); col=mix(col,mix(vec3(.62,.60,.55),vec3(.33,.40,.28),smoothstep(.45,.6,n2))*(.55+.7*g),sk*.8);
    } else {
      // Raíz del arco: rocas oscuras que cristalizaron abajo.
      float gn=mix(.5,smoothstep(.3,.7,vn(p*36.)*.6+.4*vn(p*15.+4.)),clamp(1.25-px*16.,.35,1.)); vec3 gab=mix(vec3(.080,.080,.084),vec3(.200,.196,.186),gn)*(.65+.6*g2), dio=mix(vec3(.185,.176,.168),vec3(.330,.312,.286),gn)*(.65+.6*g2);
      float gi=smoothstep(.50,.53,fbm(p*vec3(.24,.30,.24)+17.)+.05*(n2-.5)); col=mix(gab,dio,gi); bump=(gn-.5)*.6;
      float jo=joint(p,vec3(.94,.28,.1),1.1,.02)+.6*joint(p+5.,vec3(-.35,.92,.1),1.5,.016); col*=1.-.4*min(1.,jo); bump-=.3*jo;
    }
    // Primeros kilómetros: roca rota y blanda por donde suben agua y gas (blanca, amarilla y ocre).
    float al=smoothstep(.42,.74,fbm(p*vec3(2.1,1.5,2.1)+9.)+.12*(g-.5)+.32*exp(-r*r*1.2)-.14)*(1.-smoothstep(.5,1.9,r+.15*(2.8-p.y)))*smoothstep(-1.3,.4,p.y);
    vec3 ac=mix(vec3(.50,.45,.34),vec3(.50,.31,.11),smoothstep(.42,.64,n2))*(.42+.75*g); col=mix(col,ac,al*.7); bump*=1.-.4*al;
    return col; }`,
};
