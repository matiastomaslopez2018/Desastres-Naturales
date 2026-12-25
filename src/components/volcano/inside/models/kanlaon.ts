import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Kanlaon. Bloque girado: se mira desde el oeste, con el norte a la izquierda. El corte sigue la cresta de cráteres viejos, que va de norte a sur (Neri y otros, 2013).
 * Sismos medidos: de 6 a 10 km bajo el lado noroeste (2020) y de 23 a 36 km, debajo del bloque (2017 y 2018). Depósitos y conductos son un dibujo.
 */
export const KANLAON_MODEL: InsideModel = {
  top: 2.55, bottom: -10,
  bodies: [
    { c: [-0.5, -6.3, 0], hot: 1, s: [2.0, 0.6, 1.5], tilt: 4 }, { c: [0.25, -1.75, 0], hot: 1, s: [0.62, 0.34, 0.5], tilt: -6 },
    { c: [0.12, 0.2, 0], hot: 1, s: [0.22, 0.85, 0.2], swell: true, only: true },
  ],
  dikes: [{ y0: -10, y1: -6.7, dx0: -1.3, dx1: -0.5, r: 0.13 }, { y0: -5.9, y1: -2.0, dx0: -0.4, dx1: 0.15, r: 0.1 }],
  pathX: { glsl: 'float k=1.-smoothstep(-.6,1.6,y); return .05+k*(.07*sin(y*1.7+.6));', js: (y) => 0.05 + (1 - smooth(-0.6, 1.6, y)) * 0.07 * Math.sin(y * 1.7 + 0.6) },
  wind: [0.35, 0.8],
  conduit: { bottom: -1.6, wide: [-1.6, 0.8] },
  snow: [5, 6], photo: 1.25, fume: 0.24,
  bubbles: { from: -5.9, rise: 7.2, conduit: -1.5 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.7,1.35,length((p-vec3(-.5,-6.5,0.))/vec3(2.9,1.35,2.2))+.6*(n1-.5)), b=1.-smoothstep(.7,1.35,length((p-vec3(.25,-1.8,0.))/vec3(.95,.62,.8))+.6*(n2-.5));
    return max(a,b*.75); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r1=length(p.xz-vec2(.05)), r2=length(p.xz-vec2(-2.6,.1)), r3=length(p.xz-vec2(-4.7,.1));
    vec3 lava=vec3(.098,.090,.088), sco=vec3(.185,.098,.070), tef=vec3(.250,.215,.172);
    float yb=.16-.05*p.x+.18*(n1-.5)+.06*sin(p.x*.7), ym=-4.6+.6*(n1-.5)+.25*sin(p.x*.45);
    if(p.y>yb){
      // Tres centros en fila sobre la cresta, cada vez más jóvenes hacia el sur: cada punto es del que tiene la ladera más alta ahí. Debajo, el volcán viejo.
      float s1=sqrt(r1*r1+.03)-.12, s2=sqrt(r2*r2+.08)-.2, s3=sqrt(r3*r3+.08)-.2, h1=2.46-.60*s1+.045*s1*s1+.05*(n1-.5), h2=1.98-.34*s2+.022*s2*s2+.05*(n2-.5), h3=1.86-.27*s3+.012*s3*s3+.05*(n1-.5);
      float i1=smoothstep(-.015,.015,h1-max(h2,h3)+.16*(n2-.5)+.10*(n1-.5)), i2=smoothstep(-.015,.015,h2-h3+.05*(n1-.5)), b1,b2,b3;
      vec3 c1=layers(p.y-h1+.03*(n1-.5),.055,lava,sco,tef,p,px,b1), c2=layers(p.y-h2+.04*(n1-.5),.070,lava*1.25,sco*1.05,tef*1.12,p+3.,px,b2), c3=layers(p.y-h3+.04*(n1-.5),.080,lava*1.45,vec3(.215,.150,.105),tef*1.22,p+7.,px,b3);
      vec3 co=mix(c3,c2,i2); col=mix(co,c1,i1); bump=mix(mix(b3,b2,i2),b1,i1); float D=p.y-mix(mix(h3,h2,i2),h1,i1);
      float on=smoothstep(.60,.65,vn(vec3(D*9.+.4*n1,2.,5.))); col=mix(col,vec3(.128,.118,.116)*(.5+.85*g)*(1.-.45*joint(p,vec3(.96,.2,.1),.06,.03)),on*.85);
      col=mix(col,vec3(.05,.045,.045),(1.-smoothstep(0.,.025,abs(h1-max(h2,h3)+.16*(n2-.5)+.10*(n1-.5))))*.4);
      // El volcán viejo: su lado sur falta, porque se derrumbó; ahí las capas jóvenes llenan el hueco.
      float ho=1.02+.03*p.x-.012*p.x*p.x-.62*smoothstep(-.4,2.6,p.x)+.08*(n1-.5), b4; vec3 cv=layers(p.y-ho*.6+.07*p.x+.07*(n1-.5),.095,vec3(.152,.140,.126),vec3(.220,.160,.112),vec3(.330,.288,.226),p+11.,px,b4); float io=smoothstep(-.01,.01,ho-p.y); col=mix(col,cv,io); bump=mix(bump,b4,io); col=mix(col,vec3(.055,.048,.045),(1.-smoothstep(0.,.035,abs(p.y-ho)))*.5);
    } else if(p.y>ym){
      // Corteza de arriba: sedimentos y rocas volcánicas viejas, plegados con suavidad.
      float y=p.y+.16*sin(p.x*.5+.6)+.16*n1, bd=vn(vec3(p.x*.22,y*3.6,1.)), b2=mix(.5,vn(vec3(p.x*.8,y*17.,4.)),clamp(1.4-px*8.,0.,1.)); col=mix(vec3(.150,.134,.112),vec3(.330,.292,.232),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g); col=mix(col,vec3(.115,.120,.118)*(.55+.8*g),smoothstep(.58,.68,vn(vec3(3.,y*1.9,p.x*.14)))*.85); bump=(b2-.5)*.5;
    } else {
      float sp=vn(p*vec3(30.)), sp2=vn(p*vec3(13.)+4.); vec3 gr=mix(vec3(.180,.172,.170),vec3(.305,.282,.262),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*14.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*1.5+p.x*.3+2.2*n1+n2, b1=vn(vec3(w*2.2,1.,2.)), b2=mix(.5,vn(vec3(w*10.,4.,2.)),clamp(1.4-px*8.,0.,1.)); vec3 mt=mix(vec3(.080,.082,.080),vec3(.225,.212,.190),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.46,.50,fbm(p*vec3(.10,.17,.10)+5.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
    }
    if(p.y<=yb){ float jo=joint(p,vec3(.93,.30,.12),1.1,.02); col*=1.-.36*min(1.,jo); }
    float al=(1.-smoothstep(.05,.36,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.40,.62,fbm(p*vec3(6.,4.,6.)+2.))*smoothstep(-.4,1.,p.y); col=mix(col,mix(vec3(.54,.45,.28),vec3(.42,.22,.11),n2)*(.45+.8*g),al*.65);
    // Tapón: roca rota y pegada en la boca del conducto.
    float pl=(1.-smoothstep(.055,.075,abs(p.x-pathX(p.y))+.02*(n2-.5)))*smoothstep(1.86,1.92,p.y+.05*(n1-.5)), br=vn(p*vec3(34.,30.,34.)); col=mix(col,mix(vec3(.060,.055,.053),vec3(.215,.190,.165),smoothstep(.42,.60,br))*(.55+.8*g),pl); bump=mix(bump,(br-.5)*1.2,pl);
    return col; }`,
};
