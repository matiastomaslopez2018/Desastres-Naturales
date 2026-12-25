import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Ibu (Halmahera). Bloque girado 180°: se mira desde el este, con el norte a la derecha; el corte va de sur a norte y pasa por la boca y por la abertura del cráter.
 * `dome` va del cráter vacío de antes de 1998 a la lava de hoy (ver scripts/ibu-relief.ts). No encontramos medidas publicadas de la profundidad de su magma:
 * depósitos y conducto son un dibujo.
 */
export const IBU_MODEL: InsideModel = {
  top: 1.4, bottom: -6.2,
  bodies: [{ c: [0.05, -2.9, 0], hot: 1, s: [1.35, 0.46, 1.15], tilt: 3, swell: true }, { c: [-0.3, -5.1, 0], hot: 0.85, s: [1.5, 0.28, 1.2], tilt: -4 }],
  dikes: [{ y0: -6.2, y1: -5.2, dx0: 0.5, dx1: 0.0, r: 0.1 }, { y0: -4.9, y1: -3.2, dx0: -0.3, dx1: 0.05, r: 0.085 }],
  pathX: { glsl: 'float k=1.-smoothstep(-.2,.7,y); return k*(.06*sin(y*2.1+.5));', js: (y) => (1 - smooth(-0.2, 0.7, y)) * 0.06 * Math.sin(y * 2.1 + 0.5) },
  wind: [0.3, 0.7],
  dome: { r: 2.25, bare: [0.1, 0.12, 0.06], ground: [0.3, -4.1] },
  conduit: { bottom: -2.7, wide: [-0.5, 0.8] },
  snow: [5, 6], photo: 1.05,
  bubbles: { from: -2.8, rise: 3.6, conduit: -2.6 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    return 1.-smoothstep(.75,1.35,length((p-vec3(.05,-2.9,0.))/vec3(1.75,.85,1.45))+.5*(n2-.5)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz);
    vec3 lava=vec3(.128,.118,.116), sco=vec3(.200,.112,.080), tef=vec3(.300,.262,.212);
    // Base del montón de volcanes de la herradura, y contacto entre las rocas volcánicas viejas y el fondo marino levantado.
    float yb=.02+.10*exp(-r*r*.05)+.14*(n1-.5)+.05*sin(p.x*.9), ym=-2.4+.6*(n1-.5)+.25*sin(p.x*.5);
    if(p.y>yb){
      // Un solo cono: capas de lava y ceniza que caen desde el cráter, con dos etapas de crecimiento (la de adentro, más vieja y clara).
      float d0=sqrt(p.x*p.x+p.z*p.z+.16)-.4, h0=1.42-.36*d0+.026*d0*d0, h1=1.02-.30*d0+.02*d0*d0+.08*(n2-.5), in1=step(p.y,h1); float b1;
      vec3 c1=layers(p.y-mix(h0,h1,in1)+.05*(n1-.5),mix(.052,.070,in1),mix(lava,vec3(.170,.156,.146),in1),mix(sco,vec3(.220,.165,.122),in1),mix(tef,vec3(.365,.326,.268),in1),p+in1*4.,px,b1);
      float on=smoothstep(.60,.66,vn(vec3((p.y-mix(h0,h1,in1))*10.+.5*n1,2.+in1*3.,5.))); c1=mix(c1,mix(vec3(.150,.140,.138),vec3(.195,.180,.168),in1)*(.55+.8*g)*(1.-.4*joint(p,vec3(.96,.2,.1),.05,.03)),on*.85);
      col=c1; bump=b1; col=mix(col,vec3(.055,.048,.045),(1.-smoothstep(.0,.03,abs(p.y-h1)))*.45);
    } else if(p.y>ym){
      // Rocas volcánicas viejas de Halmahera.
      float w=p.y*2.6+p.x*.16+1.5*n1+.6*n2, b1=vn(vec3(w*2.2,1.,2.)), b2=mix(.5,vn(vec3(w*10.,4.,2.)),clamp(1.4-px*9.,0.,1.)); col=mix(vec3(.112,.108,.098),vec3(.292,.262,.214),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g); bump=b1-.5;
    } else {
      // Corteza de abajo: roca verdosa oscura, de origen marino.
      float w=p.y*1.5+p.x*.28+2.2*n1+n2, b1=vn(vec3(w*1.8,1.,2.)), b2=mix(.5,vn(vec3(w*8.,4.,2.)),clamp(1.4-px*8.,0.,1.)); col=mix(vec3(.066,.078,.072),vec3(.196,.205,.180),smoothstep(.28,.72,b1*.55+b2*.45))*(.55+.75*g); bump=(b2-.5)*.6;
    }
    if(p.y<=yb){ float jo=joint(p,vec3(.93,.30,.12),1.1,.02); col*=1.-.35*min(1.,jo); }
    float al=(1.-smoothstep(.04,.34,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.40,.62,fbm(p*vec3(6.,4.,6.)+2.))*smoothstep(.1,.8,p.y); col=mix(col,mix(vec3(.52,.42,.25),vec3(.42,.22,.11),n2)*(.45+.8*g),al*.6);
    return col; }`,
};
