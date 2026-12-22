import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Nevados de Chillán: el cráter Nicanor, entre los conos Nuevo y Arrau. El depósito es un cigarro acostado a 5,4 km bajo el suelo, de 1 km de medio alto y
 * 5,9 km de medio largo, orientado de noroeste a sudeste (Symmes-Lopetegui y otros, 2026). El corte va de este a oeste: el cuerpo se dibuja girado y
 * acortado para que se vea a lo largo. Más abajo, dibujo: la petrología y un trabajo ponen magma hasta unos 15 km, fuera del bloque.
 */
export const CHILLAN_MODEL: InsideModel = {
  top: 3.24, bottom: -5,
  bodies: [
    { c: [0.35, -2.3, 0], hot: 1, s: [3.6, 0.72, 1.3], swell: true, tilt: 4 },
    { c: [-1.3, -4.35, 0], hot: 0.6, s: [1.5, 0.22, 1.1] },
  ],
  dikes: [
    { y0: -4.3, y1: -2.7, dx0: -1.1, dx1: -0.5, r: 0.08 }, { y0: -5, y1: -4.3, dx0: -1.7, dx1: -1.3, r: 0.08 }, { y0: -1.8, y1: 0.7, dx0: 1.2, dx1: 0.5, r: 0.045 }, { y0: -1.9, y1: -0.2, dx0: -1.3, dx1: -0.9, r: 0.04 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(1.4,2.8,y); return k*(.09*sin(y*1.1+.6)+.04*sin(y*2.6));',
    js: (y) => (1 - smooth(1.4, 2.8, y)) * (0.09 * Math.sin(y * 1.1 + 0.6) + 0.04 * Math.sin(y * 2.6)),
  },
  crater: { r: 0.135, r0: 0.05, r1: 0.11, floor: 3.05, rim: 3.135 }, crust: true, paleWall: true,
  wind: [-0.9, -0.3], ashWind: true,
  conduit: { bottom: -1.7, wide: [1.4, 2.8] },
  snow: [9, 9.1], photo: 1.35,
  bubbles: { from: -2.6, rise: 5.2, conduit: -1.6 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.8,1.6,length((p-vec3(.35,-2.4,0.))/vec3(4.2,1.15,1.8))+.8*(n1-.5)), b=(1.-smoothstep(.10,.42,abs(p.x-.04+.22*(n1-.5))+.3*abs(p.z)))*smoothstep(-2.4,-1.6,p.y)*(1.-smoothstep(1.2,2.4,p.y));
    return max(a,b*.45*smoothstep(.40,.62,n2)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float rc=length(p.xz), g=dn(p,px), g2=dn(p*3.1+7.,px);
    vec3 lava=vec3(.152,.135,.124), blk=vec3(.210,.176,.150), ash=vec3(.330,.295,.255);
    // Contactos: rocas viejas y granito abajo, coladas del volcán antiguo y, encima, los conos jóvenes.
    float ax=sqrt(p.x*p.x+.03), yb=.55+.5*(n1-.5)+.06*(n2-.5), yc=1.35+.55*exp(-p.x*p.x*.10)+.22*(n1-.5);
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
    col*=mix(vec3(.74,.70,.66),vec3(.86,.76,.66),smoothstep(yc-.1,yc+.3,p.y));
    // Roca cocida y rota alrededor del conducto.
    float hz=(1.-smoothstep(.06,.20,rc+.10*(n2-.5)))*smoothstep(.6,1.6,p.y); col=mix(col,mix(vec3(.36,.27,.19),vec3(.27,.15,.09),smoothstep(.45,.66,n2))*(.45+.75*g),hz*.7);
    return col;
  }`,
};
