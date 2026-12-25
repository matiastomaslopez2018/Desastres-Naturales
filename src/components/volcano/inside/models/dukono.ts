import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Dukono (Halmahera). Bloque girado 135°: el corte sigue la fila de cráteres, de sudeste (izquierda) a noroeste (derecha), y se mira desde el nordeste.
 * No hay medidas publicadas de la profundidad de su magma: depósito y conductos son un dibujo. Al lado del conducto por donde sube el magma con gas
 * se dibuja otro por donde vuelve a bajar sin él (convección que proponen Bani y otros, 2022, para explicar tanto gas).
 */
export const DUKONO_MODEL: InsideModel = {
  top: 1.35, bottom: -6.2,
  bodies: [{ c: [0.1, -3.5, 0], hot: 1, s: [1.75, 0.5, 1.4], tilt: -4, swell: true }, { c: [-0.35, -5.35, 0], hot: 0.85, s: [1.3, 0.24, 1.0], tilt: 5 }],
  dikes: [
    { y0: -6.2, y1: -5.45, dx0: -0.7, dx1: -0.4, r: 0.1 }, { y0: -5.2, y1: -3.7, dx0: -0.3, dx1: 0.0, r: 0.08 },
    { y0: -3.3, y1: -1.2, dx0: 0.8, dx1: 0.42, r: 0.045 }, { y0: -1.25, y1: 0.45, dx0: 0.42, dx1: 0.02, r: 0.035 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-.2,.7,y); return k*(.06*sin(y*2.1+.5));', js: (y) => (1 - smooth(-0.2, 0.7, y)) * 0.06 * Math.sin(y * 2.1 + 0.5) },
  wind: [0.55, 0.6],
  conduit: { bottom: -3.3, wide: [-0.5, 0.8] },
  snow: [5, 6], photo: 1.2,
  bubbles: { from: -3.3, rise: 4.0, conduit: -3.2 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    return 1.-smoothstep(.75,1.35,length((p-vec3(.1,-3.5,0.))/vec3(2.1,.85,1.6))+.5*(n2-.5)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz);
    vec3 lava=vec3(.128,.118,.116), sco=vec3(.200,.112,.080), tef=vec3(.300,.262,.212);
    // Base del montón de volcanes de la herradura, y contacto entre las rocas volcánicas viejas y el fondo marino levantado.
    float yb=.34+.18*exp(-r*r*.05)+.14*(n1-.5)+.05*sin(p.x*.9)-.035*p.x, ym=-2.2+.6*(n1-.5)+.25*sin(p.x*.5);
    if(p.y>yb){
      // Cada tramo del corte es del cono cuya ladera pasa más alto por ahí: Dukono en el centro, sus vecinos apagados a los lados.
      float d0=sqrt(p.x*p.x+.10)-.14, d1=sqrt((p.x+3.25)*(p.x+3.25)+.12)-.14, d2=sqrt((p.x+5.6)*(p.x+5.6)+.12)-.14, d3=sqrt((p.x-2.9)*(p.x-2.9)+.10)-.14;
      float h0=1.26-.24*d0+.012*d0*d0, h1=1.17-.30*d1, h2=1.05-.24*d2, h3=.90-.24*d3; float w=.09*(n2-.5);
      float top=h0, id=0.; if(h1+w>top){ top=h1+w; id=1.; } if(h2+w>top){ top=h2+w; id=2.; } if(h3+w>top){ top=h3+w; id=3.; }
      float se=99.; se=min(se,id==0.?99.:abs(top-h0)); se=min(se,id==1.?99.:abs(top-h1-w)); se=min(se,id==2.?99.:abs(top-h2-w)); se=min(se,id==3.?99.:abs(top-h3-w));
      float b1; float old=id==0.?0.:1.; vec3 c1=layers(p.y-top+.05*(n1-.5),id==0.?.048:.062,mix(lava,vec3(.165,.152,.142),old),mix(sco,vec3(.215,.160,.118),old),mix(tef,vec3(.355,.318,.262),old),p+id*3.,px,b1);
      float on=smoothstep(.60,.66,vn(vec3((p.y-top)*10.+.5*n1,2.+id*3.,5.))); c1=mix(c1,mix(vec3(.150,.140,.138),vec3(.190,.176,.166),old)*(.55+.8*g)*(1.-.4*joint(p,vec3(.96,.2,.1),.05,.03)),on*.85);
      col=c1; bump=b1; col=mix(col,vec3(.055,.048,.045),(1.-smoothstep(.0,.03,se))*.5);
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
