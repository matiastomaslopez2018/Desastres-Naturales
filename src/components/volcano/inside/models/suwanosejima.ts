import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Suwanosejima. El bloque está girado: x es el este (hacia donde se derrumbó Sakuchi) y z el sur; se mira desde el sur. El magma llega desde el oeste
 * (evaluación nacional de 2025). Ningún informe leído da la profundidad del depósito: se dibuja entre 4 y 5 km bajo el mar por los sismos, que van de 0 a 5 km y a veces de 6 a 9.
 * Formas, capas y colores: esquemáticos.
 */
export const SUWANOSEJIMA_MODEL: InsideModel = {
  top: 0.85, bottom: -7,
  bodies: [
    { c: [-3.1, -4.3, 0], hot: 1, s: [1.15, 0.34, 0.9], tilt: -7, swell: true }, { c: [-4.0, -5.3, 0], hot: 0.75, s: [1.2, 0.18, 0.9], tilt: 5 }, { c: [-1.35, -2.75, 0], hot: 0.8, s: [0.55, 0.11, 0.45], tilt: -16 },
    { c: [-0.08, -1.25, 0], hot: 0.95, s: [0.3, 0.12, 0.28], tilt: -6 },
  ],
  dikes: [
    { y0: -4.25, y1: -2.75, dx0: -2.5, dx1: -1.5, r: 0.07 }, { y0: -2.75, y1: -1.25, dx0: -1.1, dx1: -0.1, r: 0.06 }, { y0: -5.3, y1: -4.35, dx0: -3.7, dx1: -3.2, r: 0.06 }, { y0: -7, y1: -5.3, dx0: -4.7, dx1: -4.1, r: 0.09 },
    { y0: -4.2, y1: -1.35, dx0: -2.2, dx1: 0.05, r: 0.035 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-1.,.3,y); return k*(-.03+.05*sin(y*2.6));', js: (y) => (1 - smooth(-1, 0.3, y)) * (-0.03 + 0.05 * Math.sin(y * 2.6)) },
  wind: [0.8, -0.3],
  frames: { run: 2.6, grow: 0.09, photo: true, deep: 0.7 },
  conduit: { bottom: -1.2, wide: [-1.2, 0.1] },
  snow: [5, 6], photo: 1.7,
  bubbles: { from: -1.35, rise: 0.3, conduit: -1.15 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.7,1.3,length((p-vec3(-3.3,-4.6,0.))/vec3(2.0,1.2,1.6))+.6*(n1-.5)), b=1.-smoothstep(.7,1.4,length((p-vec3(-.1,-1.4,0.))/vec3(.75,.7,.7))+.6*(n2-.5));
    return max(a,b*.8); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), e=uEpoch; vec4 q=rel4(p.xz);
    vec3 lava=vec3(.122,.112,.110), sco=vec3(.190,.105,.075), tef=vec3(.300,.262,.210);
    float yb=-.50-.012*p.x+.08*(n1-.5)+.03*sin(p.x*.9), yc=-2.4+.35*(n1-.5)+.12*sin(p.x*.7), r=length(p.xz-vec2(-.1,.1));
    if(e>=1.98&&e<2.999&&p.y>q.g+.003){
      // Escoria de 1813, soldada por su propio calor.
      col=mix(vec3(.150,.070,.050),vec3(.300,.150,.095),smoothstep(.35,.68,vn(vec3(p.x*6.,(p.y-q.g)*70.,p.z*6.))))*(.55+.85*g); bump=(g2-.5)*.8;
    } else if(e>3.02&&p.y>q.a+.003){
      // Lava de 1884 y lo que se juntó después en el cráter.
      col=mix(vec3(.062,.056,.056),vec3(.135,.108,.094),smoothstep(.40,.66,fbm(p*vec3(9.,18.,9.))))*(.55+.9*g); bump=(g2-.5)*.8;
    } else if(p.y>yb){
      // Coladas de andesita, escoria y ceniza que caen hacia los dos lados; adentro, un volcán más viejo.
      float L=p.y+.40*r-.040*r*r+.045*(n1-.5); col=layers(L,.040,lava,sco,tef,p,px,bump); float on=smoothstep(.60,.65,vn(vec3(L*13.+.4*n1,2.,5.))); col=mix(col,vec3(.150,.140,.140)*(.55+.8*g)*(1.-.4*joint(p,vec3(.96,.2,.1),.05,.03)),on*.8);
      float b2; vec3 c2=layers(p.y+.22*length(p.xz-vec2(-.9,.3))+.06*(n1-.5),.060,vec3(.165,.150,.138),vec3(.205,.150,.112),vec3(.350,.312,.255),p,px,b2); float inn=smoothstep(-.02,.02,.10-L+.08*(n2-.5)); col=mix(col,c2,inn); bump=mix(bump,b2,inn);
      col=mix(col,col*vec3(.86,.94,.96),smoothstep(.03,-.2,p.y));
    } else if(p.y>yc){
      // Lomo submarino: sedimentos, cenizas y coladas viejas.
      float y=p.y+.07*sin(p.x*.6+.6)+.12*n1, bd=vn(vec3(p.x*.35,y*7.,1.)), b2=mix(.5,vn(vec3(p.x*1.1,y*30.,4.)),clamp(1.4-px*10.,0.,1.)); col=mix(vec3(.190,.172,.142),vec3(.385,.342,.272),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g); col=mix(col,vec3(.120,.126,.126)*(.55+.8*g),smoothstep(.60,.70,vn(vec3(3.,y*3.6,p.x*.2)))*.85); bump=(b2-.5)*.45;
    } else {
      float sp=vn(p*vec3(52.)), sp2=vn(p*vec3(21.)+4.); vec3 gr=mix(vec3(.190,.178,.172),vec3(.315,.286,.264),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*2.0-p.x*.7+2.6*n1+n2, b1=vn(vec3(w*3.0,1.,2.)), b2=mix(.5,vn(vec3(w*14.,4.,2.)),clamp(1.4-px*12.,0.,1.)); vec3 mt=mix(vec3(.082,.080,.082),vec3(.230,.214,.192),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.47,.51,fbm(p*vec3(.14,.20,.14)+23.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
      float jo=joint(p,vec3(.93,.30,.12),.6,.016); col*=1.-.4*min(1.,jo);
    }
    float al=(1.-smoothstep(.04,.26,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.42,.64,fbm(p*vec3(7.,5.,7.)+2.))*smoothstep(-1.,.1,p.y); col=mix(col,mix(vec3(.46,.36,.22),vec3(.40,.20,.10),n2)*(.45+.8*g),al*.55);
    return col; }`,
};
