import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Stromboli. El bloque está girado: x va hacia el noroeste y z hacia el noreste (ver scripts/stromboli-relief.ts), así el corte sigue la Sciara del
 * Fuoco. Depósito de poca profundidad a 1-3 km y otro a 10-12 km (Petrone y otros, 2022). Formas, capas y colores: esquemáticos.
 */
export const STROMBOLI_MODEL: InsideModel = {
  top: 1.0, bottom: -12,
  bodies: [
    { c: [0.05, -1.35, 0], hot: 0.95, s: [0.75, 0.26, 0.6], swell: true }, { c: [-0.4, -2.0, 0], hot: 0.65, s: [0.8, 0.15, 0.65], tilt: 4 }, { c: [0.5, -2.5, 0], hot: 0.7, s: [0.85, 0.14, 0.7], tilt: -4 },
    { c: [0.1, -9.9, 0], hot: 1, s: [2.0, 0.42, 1.6], swell: true }, { c: [-1.3, -10.8, 0], hot: 0.7, s: [1.8, 0.22, 1.4], tilt: 3 }, { c: [1.4, -11.1, 0], hot: 0.75, s: [1.8, 0.2, 1.4], tilt: -3 },
  ],
  dikes: [
    { y0: -2.0, y1: -1.3, dx0: -0.35, dx1: -0.15, r: 0.045 }, { y0: -2.5, y1: -1.35, dx0: 0.4, dx1: 0.2, r: 0.045 }, { y0: -9.8, y1: -2.4, dx0: 0.15, dx1: 0.3, r: 0.07 }, { y0: -9.8, y1: -2.0, dx0: -0.2, dx1: -0.45, r: 0.05 },
    { y0: -10.8, y1: -9.9, dx0: -0.9, dx1: -0.4, r: 0.06 }, { y0: -11.1, y1: -9.9, dx0: 1.0, dx1: 0.5, r: 0.06 }, { y0: -12, y1: -10.8, dx0: -0.9, dx1: -1.1, r: 0.08 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-1.3,.55,y); return k*(-.07+.035*sin(y*3.1));', js: (y) => (1 - smooth(-1.3, 0.55, y)) * (-0.07 + 0.035 * Math.sin(y * 3.1)) },
  wind: [-0.5, -0.35],
  frames: { run: 3.6, grow: 0.4, photo: true, deep: 2.5 },
  conduit: { bottom: -1.3, wide: [-1.3, 0.1] },
  snow: [5, 6], photo: 1.5,
  bubbles: { from: -9.7, rise: 7.6, conduit: -1.25 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.7,1.25,length((p-vec3(.1,-10.4,0.))/vec3(3.6,1.5,3.))+.5*(n1-.5)), b=1.-smoothstep(.75,1.5,length((p-vec3(0.,-1.85,0.))/vec3(1.35,1.05,1.15))+.7*(n2-.5));
    return max(a,b*.7); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz), e=uEpoch; vec4 q=rel4(p.xz);
    vec3 lava=vec3(.100,.094,.096), sco=vec3(.170,.088,.062), tef=vec3(.245,.205,.160);
    // Base del volcán: donde apoya sobre el fondo del mar. Abajo, la corteza.
    float yb=-1.98-.035*p.x+.10*(n1-.5)-.0035*p.x*p.x, yc=-3.6+.4*(n1-.5)+.1*sin(p.x*.8);
    if(p.y>yb){
      if(p.y>q.g+.004&&e>=.98){
        // Relleno de la Sciara: coladas finas y escombro suelto, paralelos a la ladera.
        float dl=q.b-p.y+.02*(n1-.5), v1=vn(p*vec3(19.,24.,19.)); col=layers(-dl,.030,lava,sco,tef*.8,p,px,bump); col=mix(col,mix(vec3(.105,.088,.080),vec3(.270,.205,.160),smoothstep(.34,.66,v1*.6+.4*n2))*(.5+.8*g),smoothstep(.44,.56,vn(vec3(dl*16.,p.x*.7,3.)))*.8);
      } else {
        // El edificio: coladas y tobas que caen hacia los dos lados, con un volcán más viejo adentro.
        float sl=.62*r-.030*r*r, L=p.y+sl+.05*(n1-.5), inn=smoothstep(-.02,.02,.42-L+.10*(n2-.5)); col=layers(L,.052,lava,sco,tef,p,px,bump);
        float L2=p.y+.42*r+.07*(n1-.5); float b2; vec3 c2=layers(L2,.085,vec3(.140,.130,.122),vec3(.185,.130,.090),vec3(.300,.262,.205),p,px,b2); col=mix(col,c2,inn); bump=mix(bump,b2,inn);
        float wet=smoothstep(.05,-.35,p.y); col=mix(col,col*vec3(.86,.94,.96),wet);
      }
    } else if(p.y>yc){
      // Sedimentos y coladas viejas del fondo del mar.
      float y=p.y+.08*sin(p.x*.5+.6)+.12*n1, bd=vn(vec3(p.x*.4,y*8.,1.)), b2=mix(.5,vn(vec3(p.x*1.2,y*34.,4.)),clamp(1.4-px*10.,0.,1.)); col=mix(vec3(.160,.148,.128),vec3(.335,.298,.235),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g); col=mix(col,vec3(.115,.128,.130)*(.55+.8*g),smoothstep(.60,.72,vn(vec3(3.,y*4.1,p.x*.2)))*.8); bump=(b2-.5)*.45;
    } else {
      // Corteza: rocas viejas plegadas e intrusiones claras.
      float sp=vn(p*vec3(52.)), sp2=vn(p*vec3(21.)+4.); vec3 gr=mix(vec3(.180,.170,.166),vec3(.280,.255,.236),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*2.1-p.x*.8+2.8*n1+n2, b1=vn(vec3(w*3.2,1.,2.)), b2=mix(.5,vn(vec3(w*14.,4.,2.)),clamp(1.4-px*12.,0.,1.)); vec3 mt=mix(vec3(.080,.080,.084),vec3(.225,.210,.190),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.47,.51,fbm(p*vec3(.12,.18,.12)+17.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
      float jo=joint(p,vec3(.93,.30,.12),.6,.016); col*=1.-.4*min(1.,jo);
    }
    // Borde de la cicatriz vieja y superficie por la que se deslizó la ladera en 2002.
    float old=step(1.,e)*smoothstep(.02,.06,q.b-q.g)*(1.-smoothstep(.003,.007+px,abs(p.y-q.g))); col=mix(col,vec3(.40,.24,.12),old*.7);
    float on=smoothstep(1.85,2.,e)*(1.-smoothstep(3.4,3.9,e)), mis=smoothstep(.003,.012,q.b-q.a); col=mix(col,vec3(.66,.20,.05),(1.-smoothstep(.0022,.0055+px,abs(p.y-q.a)))*on*mis*step(e,2.02)*.9);
    float al=(1.-smoothstep(.04,.30,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.42,.64,fbm(p*vec3(7.,5.,7.)+2.))*smoothstep(-.9,.4,p.y); col=mix(col,mix(vec3(.44,.34,.20),vec3(.40,.19,.09),n2)*(.45+.8*g),al*.5);
    return col; }`,
};
