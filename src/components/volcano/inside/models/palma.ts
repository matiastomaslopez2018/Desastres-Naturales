import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * La Palma, Cumbre Vieja. Depósito de magma a 9-13 km (del Fresno y otros, 2023), con una parada chica a 6-8 km y una grieta que se tuerce hacia el oeste
 * cerca de la superficie (Przeor y otros, 2024). Los depósitos grandes están más abajo de este bloque. Formas, capas y colores: esquemáticos.
 */
export const PALMA_MODEL: InsideModel = {
  top: 1.95, bottom: -15,
  bodies: [
    { c: [1.4, -7.1, 0], hot: 0.85, s: [0.95, 0.24, 0.8], swell: true }, { c: [0.6, -10.2, 0], hot: 0.95, s: [2.3, 0.42, 1.8], swell: true }, { c: [-0.9, -11.3, 0], hot: 0.75, s: [2.0, 0.3, 1.5], tilt: 3 }, { c: [1.7, -12.4, 0], hot: 0.8, s: [2.1, 0.32, 1.6], tilt: -3 },
  ],
  dikes: [
    { y0: -10.1, y1: -7.1, dx0: -0.5, dx1: 0, r: 0.07 }, { y0: -7.0, y1: -2.4, dx0: 0, dx1: 0, r: 0.07 }, { y0: -7.0, y1: -3.9, dx0: 0.35, dx1: 0.95, r: 0.045 },
    { y0: -11.3, y1: -10.2, dx0: -2.0, dx1: -1.3, r: 0.06 }, { y0: -12.4, y1: -10.3, dx0: 0.3, dx1: -0.1, r: 0.06 }, { y0: -15, y1: -11.3, dx0: -2.1, dx1: -2.2, r: 0.09 }, { y0: -15, y1: -12.4, dx0: 0.6, dx1: 0.4, r: 0.08 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-2.6,1.05,y); return k*(1.4+.05*sin(y*2.3));', js: (y) => (1 - smooth(-2.6, 1.05, y)) * (1.4 + 0.05 * Math.sin(y * 2.3)) },
  wind: [0.45, -0.4],
  frames: { run: 0, grow: 0, photo: true, deep: 1.6, photo2: 40, photo2First: true },
  conduit: { bottom: -2.6, wide: [-2.6, 0.6] },
  snow: [5, 6], photo: 1.3,
  bubbles: { from: -10, rise: 7.2, conduit: -2.5 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.7,1.25,length((p-vec3(.5,-11.3,0.))/vec3(4.2,2.,3.4))+.5*(n1-.5)), b=1.-smoothstep(.75,1.5,length((p-vec3(1.4,-7.1,0.))/vec3(1.6,.8,1.3))+.7*(n2-.5));
    return max(a,b*.7); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), e=uEpoch; vec4 q=rel4(p.xz);
    vec3 lava=vec3(.112,.104,.102), sco=vec3(.150,.092,.070), tef=vec3(.205,.176,.140);
    // Base de la isla sobre el fondo del mar, y base de la corteza (los estudios la ponen entre 10 y 14 km).
    float yb=-3.7+.05*p.x+.12*(n1-.5), yc=-5.0+.3*(n1-.5), ym=-12.9+.35*sin(p.x*.45+1.)+.4*(n1-.5);
    if(p.y>q.r+.003&&e>.02&&q.a-q.r>.003){
      // Lo que se sumó en 2021: capas de escoria en el cono, coladas negras afuera.
      float con=1.-smoothstep(.42,.60,abs(p.x)); col=layers(p.y-.30*abs(p.x)+.01*(n1-.5),.024,vec3(.062,.056,.058),vec3(.165,.080,.056),vec3(.105,.090,.080),p,px,bump); col=mix(vec3(.052,.048,.052)*(.6+.8*g),col*.5,con);
    } else if(p.y>yb){
      // Coladas y ceniza de Cumbre Vieja, que caen hacia los dos lados; adentro, un edificio más viejo.
      float ax=p.x+2.2, sl=.20*sqrt(ax*ax+.5)+.010*ax*ax, L=p.y+sl+.06*(n1-.5); col=layers(L,.060,lava,sco,tef,p,px,bump);
      float b2; vec3 c2=layers(p.y+.10*ax+.10*(n1-.5),.110,vec3(.150,.138,.126),vec3(.190,.135,.095),vec3(.300,.262,.205),p,px,b2); float inn=smoothstep(-.03,.03,-.55-.05*ax*ax*.4-p.y+.14*(n2-.5)); col=mix(col,c2,inn); bump=mix(bump,b2,inn);
      col=mix(col,vec3(.21,.19,.165)*(.5+.8*g),smoothstep(.62,.70,vn(vec3(p.x*2.6+p.y*.25,p.y*.12,3.)))*smoothstep(-.4,-2.2,p.y)*.6);
      // Franja de ladera alterada por agua caliente, al oeste de la grieta.
      float hy=(1.-smoothstep(.5,1.3,abs(p.x-pathX(p.y)-.7)))*smoothstep(-3.2,-1.6,p.y)*(1.-smoothstep(-.2,.6,p.y))*smoothstep(.40,.60,fbm(p*vec3(1.6,1.1,1.6)+2.)); col=mix(col,vec3(.40,.31,.19)*(.45+.8*g),hy*.55);
    } else if(p.y>yc){
      float y=p.y+.08*sin(p.x*.5+.6)+.12*n1, bd=vn(vec3(p.x*.4,y*8.,1.)), b2=mix(.5,vn(vec3(p.x*1.2,y*34.,4.)),clamp(1.4-px*10.,0.,1.)); col=mix(vec3(.160,.148,.128),vec3(.335,.298,.235),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g); bump=(b2-.5)*.45;
    } else {
      // Corteza del océano: basaltos en almohadas arriba, diques verticales y rocas de grano grueso abajo. Después, el manto.
      float sp=vn(p*vec3(52.)), sp2=vn(p*vec3(21.)+4.), k=mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.));
      vec3 bas=mix(vec3(.098,.102,.104),vec3(.170,.168,.160),smoothstep(.35,.65,vn(p*vec3(5.,8.,5.))))*(.5+.9*g), dk=mix(vec3(.120,.120,.122),vec3(.205,.196,.186),smoothstep(.35,.65,vn(vec3(p.x*7.+.6*n1,p.y*.35,2.))))*(.5+.9*g), gab=mix(vec3(.150,.148,.146),vec3(.270,.258,.240),k)*(.64+.52*g2);
      col=mix(bas,dk,smoothstep(-6.1,-6.6,p.y+.5*(n1-.5))); col=mix(col,gab,smoothstep(-8.0,-8.8,p.y+.7*(n2-.5))); vec3 man=mix(vec3(.130,.150,.085),vec3(.245,.260,.150),k)*(.6+.6*g2)*(.85+.3*n1); float im=smoothstep(.05,-.05,p.y-ym); col=mix(col,man,im); bump=(g2-.5)*.7;
      float jo=joint(p,vec3(.93,.30,.12),.6,.016); col*=1.-.35*min(1.,jo);
    }
    // El suelo de antes de 2021.
    col=mix(col,vec3(.80,.62,.38),(1.-smoothstep(.0016,.0035+px,abs(p.y-q.r)))*step(.02,e)*smoothstep(.004,.02,q.a-q.r)*.85);
    return col; }`,
};
