import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Karangetang (isla de Siau). Bloque girado: se mira desde el oeste, con el norte a la izquierda. El corte pasa por el cráter norte (x = z = 0); el principal queda
 * unos 500 m al sur (`ventX` 0,48). No encontramos medidas publicadas de la profundidad de su magma: depósitos y conductos son un dibujo.
 */
export const KARANGETANG_MODEL: InsideModel = {
  top: 1.9, bottom: -6.4,
  bodies: [
    { c: [0.15, -2.9, 0], hot: 1, s: [1.3, 0.42, 1.1], tilt: 3, swell: true }, { c: [-0.35, -4.9, 0], hot: 0.85, s: [1.7, 0.26, 1.3], tilt: -4 },
  ],
  dikes: [
    { y0: -6.4, y1: -5.0, dx0: 0.4, dx1: -0.1, r: 0.1 }, { y0: -4.7, y1: -3.1, dx0: -0.3, dx1: 0.1, r: 0.085 }, { y0: 0.55, y1: 1.72, dx0: 0.03, dx1: 0.47, r: 0.04 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-1.,1.4,y); return k*(.06*sin(y*2.1+.4));', js: (y) => (1 - smooth(-1, 1.4, y)) * 0.06 * Math.sin(y * 2.1 + 0.4) },
  shift: [0.5, 1.7],
  wind: [0.7, 0.35],
  frames: { run: 0, grow: 0, photo: true, deep: 0.9 },
  conduit: { bottom: -2.6, wide: [-2.6, 0.6] },
  snow: [5, 6], photo: 1.35,
  bubbles: { from: -2.7, rise: 4.0, conduit: -2.5 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.7,1.35,length((p-vec3(.1,-3.0,0.))/vec3(1.75,.85,1.5))+.6*(n1-.5)), b=1.-smoothstep(.7,1.35,length((p-vec3(-.35,-4.95,0.))/vec3(2.2,.65,1.7))+.6*(n2-.5));
    return max(a,b*.8); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), rn=length(p.xz), rs=length(p.xz-vec2(.48,.17));
    vec3 lava=vec3(.092,.084,.084), sco=vec3(.180,.092,.064), tef=vec3(.235,.200,.158);
    float yb=-1.15-.09*abs(p.x)+.16*(n1-.5)+.05*sin(p.x*.8), yc=-3.6+.5*(n1-.5)+.2*sin(p.x*.5);
    if(p.y>yb){
      // Dos cráteres sobre una misma montaña: cada punto es del que tiene la ladera más alta. Más adentro, un cono viejo y más claro.
      float sn=sqrt(rn*rn+.03)-.12, ss=sqrt(rs*rs+.03)-.12, hn=1.82-.60*sn+.055*sn*sn+.05*(n1-.5), hs=1.83-.60*ss+.055*ss*ss+.05*(n2-.5), dn2=hs-hn+.03*(n2-.5), in1=smoothstep(-.012,.012,dn2);
      float b1,b2; vec3 cn=layers(p.y-hn+.03*(n1-.5),.050,lava,sco,tef,p,px,b1), cs=layers(p.y-hs+.03*(n1-.5),.058,lava*1.18,sco*1.1,tef*1.08,p+3.,px,b2); col=mix(cn,cs,in1); bump=mix(b1,b2,in1);
      float D=p.y-mix(hn,hs,in1), on=smoothstep(.60,.65,vn(vec3(D*11.+.4*n1,2.,5.))); col=mix(col,vec3(.118,.108,.108)*(.5+.85*g)*(1.-.45*joint(p,vec3(.96,.2,.1),.05,.03)),on*.85);
      col=mix(col,vec3(.05,.045,.045),(1.-smoothstep(0.,.018,abs(dn2)))*smoothstep(.6,1.1,p.y)*.4);
      float ho=.88-.30*sqrt(p.x*p.x+p.z*p.z+.2)+.06*(n1-.5), b3; vec3 co=layers(p.y-ho+.05*(n1-.5),.072,vec3(.140,.126,.116),vec3(.205,.140,.096),vec3(.300,.258,.202),p+7.,px,b3); float ino=step(p.y,ho); col=mix(col,co,ino); bump=mix(bump,b3,ino); col=mix(col,vec3(.055,.048,.045),(1.-smoothstep(0.,.03,abs(p.y-ho)))*.4);
      col=mix(col,col*vec3(.86,.94,.96),smoothstep(.03,-.2,p.y));
    } else if(p.y>yc){
      // Lomo submarino: sedimentos, cenizas y coladas viejas.
      float y=p.y+.07*sin(p.x*.6+.6)+.12*n1, bd=vn(vec3(p.x*.35,y*6.,1.)), b2=mix(.5,vn(vec3(p.x*1.1,y*26.,4.)),clamp(1.4-px*10.,0.,1.)); col=mix(vec3(.130,.116,.096),vec3(.290,.254,.200),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g); col=mix(col,vec3(.120,.126,.126)*(.55+.8*g),smoothstep(.60,.70,vn(vec3(3.,y*3.2,p.x*.2)))*.85); bump=(b2-.5)*.45;
    } else {
      float sp=vn(p*vec3(40.)), sp2=vn(p*vec3(17.)+4.); vec3 gr=mix(vec3(.190,.180,.176),vec3(.315,.290,.268),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*18.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*1.8-p.x*.4+2.4*n1+n2, b1=vn(vec3(w*2.6,1.,2.)), b2=mix(.5,vn(vec3(w*12.,4.,2.)),clamp(1.4-px*10.,0.,1.)); vec3 mt=mix(vec3(.082,.082,.082),vec3(.232,.216,.194),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.46,.50,fbm(p*vec3(.13,.20,.13)+11.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
    }
    if(p.y<=yb){ float jo=joint(p,vec3(.93,.30,.12),.8,.017); col*=1.-.38*min(1.,jo); }
    float al=(1.-smoothstep(.04,.30,abs(p.x-pathX(p.y)-.2*smoothstep(.5,1.7,p.y))+.3*(n2-.5)))*smoothstep(.40,.62,fbm(p*vec3(6.,4.,6.)+2.))*smoothstep(-.2,.9,p.y); col=mix(col,mix(vec3(.52,.42,.25),vec3(.42,.22,.11),n2)*(.45+.8*g),al*.6);
    return col; }`,
};
