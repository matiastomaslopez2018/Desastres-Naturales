import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Whakaari (isla White): la punta de un volcán apoyado en el fondo del mar. El bloque está girado 30° para que el corte pase a lo largo del cráter, del lago al mar.
 * Dos conductos: el del lago, con un tapón de minerales de unos 100 m, y el de la fumarola 0, al sudeste, sin tapón. Magma somero entre 1 y 2 km y otro más hondo, de 4 a 9 km.
 * uEpoch se usa como presión bajo el tapón: 4 = sin presión, 3 = al límite (los cinco relieves son iguales). Formas, capas y colores: esquemáticos.
 */
export const WHAKAARI_MODEL: InsideModel = {
  top: 0.42, bottom: -10,
  bodies: [
    { c: [0.05, -1.45, 0], hot: 1, s: [0.62, 0.3, 0.5], swell: true },
    { c: [0.35, -5.1, 0], hot: 0.85, s: [1.35, 0.42, 1.1], swell: true, tilt: 6 }, { c: [-0.55, -6.6, 0], hot: 0.7, s: [1.6, 0.34, 1.2], tilt: -5 }, { c: [0.5, -8.3, 0], hot: 0.6, s: [1.9, 0.4, 1.4], tilt: 4 },
  ],
  dikes: [
    { y0: -4.8, y1: -1.6, dx0: 0.3, dx1: 0.05, r: 0.06 }, { y0: -6.4, y1: -5.2, dx0: -0.4, dx1: 0.2, r: 0.055 }, { y0: -8.1, y1: -6.7, dx0: 0.4, dx1: -0.4, r: 0.06 }, { y0: -10, y1: -8.4, dx0: 1.0, dx1: 0.6, r: 0.08 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-1.1,-.1,y); return k*(.03+.03*sin(y*3.1));', js: (y) => (1 - smooth(-1.1, -0.1, y)) * (0.03 + 0.03 * Math.sin(y * 3.1)) },
  // Los mismos números están en scripts/whakaari-relief.ts (RIM): con `frames` el pozo viene tallado en el relieve.
  crater: { r: 0.175, r0: 0.1, r1: 0.17, floor: 0.006, rim: 0.024 }, acid: true, paleWall: true,
  wind: [-0.75, 0.45],
  frames: { run: 0, grow: 0, photo: true, deep: 1.35 },
  conduit: { bottom: -1.25, wide: [-1.25, -0.1] },
  snow: [5, 6], photo: 0.92, fume: 0.24,
  bubbles: { from: -4.7, rise: 3.6, conduit: -1.2 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.8,1.5,length((p-vec3(.05,-1.5,0.))/vec3(.85,.5,.7))+.7*(n2-.5)), b=1.-smoothstep(.75,1.35,length((p-vec3(0.,-6.6,0.))/vec3(2.4,2.5,2.0))+.6*(n1-.5));
    return max(a,b*.9); }
  // Borde de un conducto de gas: distancia al eje de la chimenea del lago (0) o de la fumarola (1).
  float f0x(float y){ return -.23+.23*smoothstep(-.30,-.95,y)+.012*sin(y*19.); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px), g2=dn(p*3.1+7.,px), pr=clamp(4.-uEpoch,0.,1.);
    vec3 lava=vec3(.112,.102,.097), sco=vec3(.165,.095,.066), tef=vec3(.245,.205,.155);
    float yb=-.55+.055*p.x+.10*(n1-.5)-.006*p.x*p.x, yc=-2.3+.35*(n1-.5)+.1*sin(p.x*.8);
    if(p.y>yb){
      // Dos conos encimados: coladas de andesita, brechas y tobas que caen hacia afuera.
      float sl=.40*r-.022*r*r, L=p.y+sl+.05*(n1-.5); col=layers(L,.042,lava,sco,tef,p,px,bump);
      float b2; vec3 c2=layers(p.y+.33*length(p.xz-vec2(.75,.1))+.06*(n1-.5),.060,vec3(.128,.115,.104),vec3(.170,.118,.084),vec3(.270,.232,.180),p,px,b2); float inn=smoothstep(-.02,.02,p.x-.34-.35*p.y+.10*(n2-.5)); col=mix(col,c2,inn); bump=mix(bump,b2,inn);
      // Relleno del cráter: escombro suelto, por encima de unos 60 m bajo el mar.
      float fil=smoothstep(.0,.03,p.y+.055+.02*(n2-.5))*(1.-smoothstep(.0,.05,p.y-.035))*smoothstep(-1.15,-1.0,p.x)*(1.-smoothstep(.22,.32,p.x)); col=mix(col,mix(vec3(.225,.192,.150),vec3(.120,.106,.094),smoothstep(.40,.62,.5*vn(p*vec3(150.,190.,150.))+.5*vn(p*vec3(330.,390.,330.))))*(.5+.85*g),fil);
      col=mix(col,col*vec3(.84,.92,.95),smoothstep(.02,-.25,p.y)*.8);
    } else if(p.y>yc){
      // Sedimentos del fondo del mar, con ceniza.
      float y=p.y+.08*sin(p.x*.5+.6)+.12*n1, bd=vn(vec3(p.x*.4,y*8.,1.)), b2=mix(.5,vn(vec3(p.x*1.2,y*34.,4.)),clamp(1.4-px*10.,0.,1.)); col=mix(vec3(.165,.150,.128),vec3(.345,.305,.240),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g); bump=(b2-.5)*.45;
    } else {
      // Basamento: areniscas y arcillas viejas y duras, plegadas.
      float w=p.y*2.1+p.x*.8+2.8*n1+n2, b1=vn(vec3(w*3.2,1.,2.)), b2=mix(.5,vn(vec3(w*14.,4.,2.)),clamp(1.4-px*12.,0.,1.)); col=mix(vec3(.092,.092,.096),vec3(.255,.240,.215),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g); bump=b1-.5;
      float jo=joint(p,vec3(.93,.30,.12),.6,.016); col*=1.-.4*min(1.,jo);
    }
    // Fallas que separan bloques, propias de una zona que se estira.
    for(int i=0;i<3;i++){ float k=float(i), fx=abs(p.x-(-5.2+5.6*k)-(k<1.5?-.30:.34)*(p.y+1.)+.08*(n2-.5)); col=mix(col,vec3(.045,.040,.040),(1.-smoothstep(.006,.015+px,fx))*.7*step(p.y,-.35)); }
    // Roca cocinada por agua ácida y gas: clara, blanda, con grietas por las que circula agua caliente.
    float yy=(p.y+.52)/.62, hz=1.-smoothstep(.50,1.05,length(vec2((p.x+.05)/(.42+.22*smoothstep(.4,-1.,yy)),yy))+.55*(n2-.5));
    vec3 al=mix(vec3(.40,.355,.265),vec3(.37,.265,.125),smoothstep(.45,.66,n2))*(.45+.75*g); col=mix(col,al,hz*.80); bump*=1.-.5*hz;
    float cr=1.-smoothstep(0.,.045,abs(fbm(vec3(p.x*8.,p.y*4.,p.z*8.)+7.)-.47)), mv=smoothstep(.40,.70,vn(vec3(p.x*18.,(p.y-uTime*.04)*18.,3.)));
    col=mix(col,mix(vec3(.05,.17,.19),vec3(.30,.66,.62),mv),hz*cr*.75*(1.-smoothstep(-.02,.0,p.y)));
    // Conducto de la fumarola: gas que sale sin tapón.
    float df=abs(p.x-f0x(p.y))+.012*(n2-.5), inF=step(-1.0,p.y)*step(abs(p.z),.05), gasF=(.5*vn(vec3(p.x*90.,(p.y-uTime*.09)*40.,5.))+.5*vn(vec3(p.x*190.,(p.y-uTime*.11)*85.,1.))), pa=1.-smoothstep(.016,.022+px,df);
    col=mix(col,mix(vec3(.34,.30,.24),vec3(.95,.90,.74),smoothstep(.40,.75,gasF)),pa*inF*.9);
    // Paredes selladas del conducto del lago, y tapón de arriba (unos 100 m).
    float dc=abs(p.x-pathX(p.y))+.014*(n2-.5), side=smoothstep(.040,.048,dc)*(1.-smoothstep(.070,.082,dc))*step(-.95,p.y)*step(p.y,-.07);
    float cap=(1.-smoothstep(.13,.16,dc))*smoothstep(-.112,-.100,p.y+.014*(vn(p*30.)-.5))*(1.-smoothstep(-.004,.004,p.y));
    vec3 seal=mix(vec3(.60,.57,.50),vec3(.46,.38,.22),smoothstep(.45,.65,.55*vn(p*vec3(70.,110.,70.))+.45*vn(p*vec3(190.,260.,190.))))*(.62+.55*g);
    // Vapor atrapado debajo del tapón: se junta y se aclara a medida que sube la presión.
    float gz=(1.-smoothstep(.040,.050,dc))*step(-1.0,p.y)*step(p.y,-.10), gv=(.5*vn(vec3(p.x*110.,(p.y-uTime*.06)*48.,2.))+.5*vn(vec3(p.x*230.,(p.y-uTime*.08)*105.,6.))), up=smoothstep(-.10-.85*max(pr,.12),-.10,p.y);
    col=mix(col,mix(vec3(.30,.27,.22),mix(vec3(.80,.78,.70),vec3(1.5,.78,.30),pr*.75),smoothstep(.55-.45*pr*up,.80,gv+.25*up*pr)),gz*(.55+.45*up));
    float leak=smoothstep(.05,.30,pr)*(1.-smoothstep(.10,.22,dc))*(1.-smoothstep(0.,.035,abs(fbm(p*vec3(26.,16.,26.)+3.)-.47)));
    col=mix(col,seal,max(cap,side*.9)*.95); col=mix(col,vec3(1.3,.62,.22),cap*leak*smoothstep(-.02-.10*pr,-.11,p.y)*smoothstep(.45,1.,pr));
    return col; }`,
};
