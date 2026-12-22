import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Sakurajima. Se corta de este a oeste por el cráter Minamidake y se mira desde el norte: el este queda a la izquierda. Magma a unos 4 y 5 km de profundidad
 * (Araya y otros, 2019; Hotta y otros, 2016) y un conducto ancho entre 0,9 y 3,2 km. El depósito grande, a unos 13 km bajo el nordeste de la caldera
 * (Hickey y otros, 2016), queda afuera del bloque: solo se dibuja el camino que viene de ahí. Formas, capas y colores: esquemáticos.
 */
export const SAKURAJIMA_MODEL: InsideModel = {
  top: 1.12, bottom: -11,
  bodies: [
    { c: [-0.1, -3.35, 0], hot: 1, s: [0.85, 0.3, 0.7], swell: true }, { c: [0.35, -4.5, 0], hot: 0.8, s: [1.25, 0.26, 1.0], tilt: 3, swell: true }, { c: [-1.0, -5.5, 0], hot: 0.65, s: [1.0, 0.16, 0.8], tilt: -4 },
    { c: [-5.9, -9.6, 0], hot: 0.85, s: [1.9, 0.3, 1.4], tilt: 5 },
  ],
  dikes: [
    { y0: -4.4, y1: -3.4, dx0: 0.35, dx1: 0.15, r: 0.08 }, { y0: -5.5, y1: -4.5, dx0: -0.75, dx1: 0.05, r: 0.06 }, { y0: -9.5, y1: -5.5, dx0: -5.0, dx1: -1.2, r: 0.09 }, { y0: -9.5, y1: -4.6, dx0: -4.4, dx1: -0.1, r: 0.055 }, { y0: -11, y1: -9.7, dx0: -7.2, dx1: -6.3, r: 0.1 },
    { y0: -3.3, y1: -1.1, dx0: -0.35, dx1: -0.6, r: 0.035 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-2.4,.3,y); return -.09+k*(.07+.06*sin(y*2.1));', js: (y) => -0.09 + (1 - smooth(-2.4, 0.3, y)) * (0.07 + 0.06 * Math.sin(y * 2.1)) },
  wind: [-0.7, -0.25],
  frames: { run: 0, grow: 0, photo: true, deep: 0.2 },
  conduit: { bottom: -3.2, wide: [-3.2, -0.2] },
  snow: [5, 6], photo: 1.5,
  bubbles: { from: -4.6, rise: 4.2, conduit: -3.1 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.7,1.3,length((p-vec3(0.,-4.3,0.))/vec3(2.0,1.7,1.7))+.6*(n1-.5)), b=1.-smoothstep(.7,1.35,length((p-vec3(-5.9,-9.7,0.))/vec3(2.7,1.2,2.2))+.6*(n2-.5));
    return max(a,b*.85); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), e=uEpoch; vec4 q=rel4(p.xz);
    vec3 lava=vec3(.128,.118,.114), sco=vec3(.185,.112,.082), tef=vec3(.330,.292,.232);
    // Base del volcán, piso de la caldera tapado por las cenizas de la gran erupción, y basamento.
    float yb=-.34-.012*p.x+.09*(n1-.5), yc=-2.15+.25*(n1-.5)+.10*sin(p.x*.8);
    if(p.y>q.r+.003&&e>.02&&q.a-q.r>.003){
      // Lava de 1914.
      col=mix(vec3(.060,.054,.054),vec3(.125,.095,.080),smoothstep(.40,.66,fbm(p*vec3(9.,16.,9.))))*(.55+.9*g); bump=(g2-.5)*.8;
    } else if(p.y>yb){
      // Coladas de andesita, pómez y ceniza que caen hacia los dos lados; adentro, el cono más viejo.
      float r=length(p.xz), sl=.50*r-.036*r*r, L=p.y+sl+.05*(n1-.5); col=layers(L,.046,lava,sco,tef,p,px,bump);
      float b2; vec3 c2=layers(p.y+.33*length(p.xz-vec2(.1,1.0))+.07*(n1-.5),.075,vec3(.165,.150,.138),vec3(.210,.150,.108),vec3(.380,.340,.275),p,px,b2); float inn=smoothstep(-.02,.02,.52-L+.10*(n2-.5)); col=mix(col,c2,inn); bump=mix(bump,b2,inn);
    } else if(p.y>yc){
      // Relleno de la caldera: ceniza y pómez claras, con bloques de la pared.
      float y=p.y+.05*sin(p.x*.6+.6)+.10*n1, bd=vn(vec3(p.x*.4,y*9.,1.)), b2=mix(.5,vn(vec3(p.x*1.2,y*36.,4.)),clamp(1.4-px*10.,0.,1.)); col=mix(vec3(.225,.190,.150),vec3(.445,.395,.315),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g);
      col=mix(col,vec3(.150,.140,.132)*(.5+.9*g),smoothstep(.66,.72,vn(p*vec3(5.,8.,5.)+2.))*.75); bump=(b2-.5)*.45;
    } else {
      // Basamento: areniscas y arcillas viejas plegadas, con granito.
      float sp=vn(p*vec3(52.)), sp2=vn(p*vec3(21.)+4.); vec3 gr=mix(vec3(.200,.186,.178),vec3(.330,.300,.276),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*1.9+p.x*.9+2.6*n1+n2, b1=vn(vec3(w*3.2,1.,2.)), b2=mix(.5,vn(vec3(w*14.,4.,2.)),clamp(1.4-px*12.,0.,1.)); vec3 mt=mix(vec3(.085,.082,.082),vec3(.240,.222,.198),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.47,.51,fbm(p*vec3(.13,.17,.13)+11.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
      float jo=joint(p,vec3(.93,.30,.12),.6,.016); col*=1.-.4*min(1.,jo);
      // Borde de la caldera: falla casi vertical, al este y al oeste del volcán (posición aproximada).
      for(int i=0;i<2;i++){ float s=i==0?-1.:1., fx=abs(p.x-s*(6.3+.10*(p.y+2.))+.10*(n2-.5)); col=mix(col,vec3(.045,.040,.040),(1.-smoothstep(.006,.016+px,fx))*.75); }
    }
    float al=(1.-smoothstep(.05,.36,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.42,.64,fbm(p*vec3(7.,5.,7.)+2.))*smoothstep(-1.4,.2,p.y); col=mix(col,mix(vec3(.46,.36,.22),vec3(.40,.20,.10),n2)*(.45+.8*g),al*.55);
    col=mix(col,vec3(.80,.62,.38),(1.-smoothstep(.0020,.0045+px,abs(p.y-q.r)))*step(.02,e)*smoothstep(.006,.02,q.a-q.r)*.85);
    return col; }`,
};
