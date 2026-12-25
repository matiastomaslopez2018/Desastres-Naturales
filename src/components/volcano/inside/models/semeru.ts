import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Semeru: un cono joven (Seloko, donde está el cráter) apoyado sobre uno viejo (Mahameru, la cumbre), según Thouret y otros (2007). La presión que mueve
 * la cima está en el conducto, apenas por debajo del cráter (Nishi y otros, 2007). No hay un depósito de magma ubicado en los trabajos citados: los
 * cuerpos hondos son un dibujo. Domo chato en el cráter, abierto hacia el sudeste.
 */
export const SEMERU_MODEL: InsideModel = {
  top: 3.68, bottom: -5,
  bodies: [
    { c: [0.02, 2.35, 0], hot: 1, s: [0.2, 0.42, 0.2], swell: true },
    { c: [0.2, -3.1, 0], hot: 0.9, s: [1.7, 0.36, 1.3] }, { c: [-0.9, -4.1, 0], hot: 0.65, s: [1.6, 0.24, 1.2] }, { c: [0.7, -1.7, 0], hot: 0.6, s: [0.7, 0.13, 0.6] },
  ],
  dikes: [
    { y0: -3.0, y1: 2.2, dx0: 0.1, dx1: 0.02, r: 0.07 }, { y0: -1.7, y1: 0.3, dx0: 0.6, dx1: 0.06, r: 0.04 }, { y0: -4.1, y1: -3.1, dx0: -0.8, dx1: -0.3, r: 0.06 }, { y0: -5, y1: -4.1, dx0: -1.1, dx1: -0.9, r: 0.08 }, { y0: -5, y1: -3.2, dx0: 0.8, dx1: 0.5, r: 0.07 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(1.6,3.2,y); return k*(.07*sin(y*1.2+.4)+.035*sin(y*2.8));',
    js: (y) => (1 - smooth(1.6, 3.2, y)) * (0.07 * Math.sin(y * 1.2 + 0.4) + 0.035 * Math.sin(y * 2.8)),
  },
  crater: { r: 0.165, r0: 0.085, r1: 0.15, floor: 3.445, rim: 3.55 }, crust: true, paleWall: true,
  wind: [-0.95, 0.15], ashWind: true,
  conduit: { bottom: 2.2, wide: [2.3, 3.2] },
  snow: [9, 9.1], photo: 1.25,
  bubbles: { from: -3, rise: 5.6, conduit: 2.2 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.8,1.6,length((p-vec3(0.,-3.4,0.))/vec3(2.3,1.2,1.6))+.8*(n1-.5)), b=(1.-smoothstep(.10,.42,abs(p.x-.04+.22*(n1-.5))+.3*abs(p.z)))*smoothstep(-3.,-2.,p.y)*(1.-smoothstep(1.6,2.8,p.y));
    return max(a,b*.45*smoothstep(.40,.62,n2)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float rc=length(p.xz), g=dn(p,px), g2=dn(p*3.1+7.,px);
    vec3 lava=vec3(.152,.135,.124), blk=vec3(.210,.176,.150), ash=vec3(.330,.295,.255);
    // Contactos: base de volcanes viejos, cono Mahameru y cono Seloko, apoyado del lado del cráter.
    float ax=sqrt(p.x*p.x+.03), yb=-.25+.5*(n1-.5)+.06*(n2-.5), yc=.75+.55*exp(-p.x*p.x*.10)+.22*(n1-.5);
    vec2 pl=rc>.42?p.xz:p.xz/max(rc,.001)*.42; float dl=hgt(pl)+(max(rc,.42)-rc)*.55-p.y, yng=.20+.62*exp(-ax*ax*.30)+.35*exp(-ax*ax*2.6)+.09*(n1-.5)+.05*(n2-.5);
    if(p.y>yc){
      vec3 yo=layers(-dl,.034,lava,blk,ash,p,px,bump); float b1=bump, w=vn(vec3(dl*8.+.6*n1,2.,7.)), on=smoothstep(.68,.72,w)*smoothstep(.02,.08,dl);
      vec3 baf=mix(ash*.75,blk,smoothstep(.4,.6,vn(p*vec3(38.,44.,38.))))*(.5+.8*g2); yo=mix(yo,baf,on*.8);
      vec3 ol=layers(p.y+.42*sqrt((p.x-.35)*(p.x-.35)+.05),.062,vec3(.182,.150,.130),vec3(.160,.112,.088),ash*.62,p+5.,px,bump);
      float old=smoothstep(-.012-px,.012+px,dl-yng); col=mix(yo,ol,old); bump=mix(b1,bump,old); col*=1.-.4*(1.-smoothstep(.010,.018+px,abs(dl-yng)));
    } else if(p.y>yb){
      col=layers(p.y+.05*p.x+.06*sin(p.x*.7),.105,lava*.9,vec3(.155,.115,.092),ash*.55,p+11.,px,bump);
    } else {
      // Fondo: capas viejas plegadas con vetas de roca enfriada. Dibujo.
      float g3=vn(p*3.3+2.), w=p.y*2.7+p.x*.35+2.2*n1+.6*n2, b1=vn(vec3(w*2.6,1.,2.)), b2=mix(.5,vn(vec3(w*10.,4.,2.)),clamp(1.4-px*12.,0.,1.));
      vec3 sed=mix(vec3(.100,.088,.080),vec3(.250,.215,.180),smoothstep(.3,.7,b1*.6+b2*.4))*(.6+.6*g), gr=mix(vec3(.190,.172,.158),vec3(.235,.200,.175),n1)*(.75+.35*g3)*(.78+.25*g)*(.70+.6*mix(vn(p*31.),vn(p*63.),.4));
      float gi=smoothstep(.50,.52,fbm(p*vec3(.32,.24,.32)+31.)+.05*(n2-.5)-.03*(p.y+2.5)); col=mix(sed,gr,gi); bump=mix(b2-.5,(g-.5)*.8,gi);
      float jo=joint(p,vec3(.96,.22,.1),.62,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.9,.014); col*=1.-.5*min(1.,jo); bump-=.35*jo;
    }
    col.b=min(col.b,col.r*.88); col.g=min(col.g,col.r*.97);
    // Roca cocida y rota alrededor del conducto.
    float hz=(1.-smoothstep(.06,.20,rc+.10*(n2-.5)))*smoothstep(1.4,2.2,p.y); col=mix(col,mix(vec3(.36,.27,.19),vec3(.27,.15,.09),smoothstep(.45,.66,n2))*(.45+.75*g),hz*.7);
    return col;
  }`,
};
