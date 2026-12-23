import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Volcán de Colima. El bloque está girado: -x es el norte (el Nevado de Colima) y x el sur, hacia donde se derrumbó el Paleofuego.
 * Depósito cercano a entre 1 y 4 km (sismos e inclusiones de vidrio); el profundo, a 12-18 km, queda debajo del bloque (Hughes y otros, 2021).
 * El piso de la herradura, la montaña vieja, los contactos y los colores son un dibujo.
 */
export const COLIMA_MODEL: InsideModel = {
  top: 4.4, bottom: -3.2,
  bodies: [
    { c: [-0.10, 0.25, 0], hot: 1, s: [0.85, 0.30, 0.7], tilt: 6 }, { c: [0.62, -0.42, 0], hot: 0.7, s: [0.55, 0.10, 0.45], tilt: -8 },
    { c: [-0.62, -0.95, 0], hot: 0.75, s: [0.6, 0.12, 0.45], tilt: 5 }, { c: [0.05, 1.75, 0], hot: 0.9, s: [0.26, 0.10, 0.24], tilt: 7 },
  ],
  dikes: [{ y0: -3.2, y1: 0.05, dx0: 0.55, dx1: -0.1, r: 0.08 }, { y0: -3.2, y1: -0.95, dx0: -1.0, dx1: -0.45, r: 0.05 }, { y0: -0.45, y1: 0.2, dx0: 0.7, dx1: 0.35, r: 0.04 }],
  pathX: { glsl: 'float k=1.-smoothstep(2.,3.1,y); return k*(-.05+.09*sin(y*1.7+.6)+.03*sin(y*4.));', js: (y) => (1 - smooth(2, 3.1, y)) * (-0.05 + 0.09 * Math.sin(y * 1.7 + 0.6) + 0.03 * Math.sin(y * 4)) },
  epochs: { cone: true, block: true, forest: 3.55 },
  wind: [-0.75, -0.65],
  conduit: { bottom: 0.2, wide: [0.3, 1.9] },
  snow: [9, 9.1], photo: 2.3,
  bubbles: { from: 0.2, rise: 3.4, conduit: 2.2 },
  strata: `
  float melt(vec3 p,float n1,float n2){ return 1.-smoothstep(.80,1.45,length((p-vec3(-.05,-.2,0.))/vec3(1.35,1.0,1.1))+.6*(n1-.5)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px); vec3 q=relief(p.xz);
    float R0=length(p.xz), R1=length(p.xz-vec2(-6.1,-.9)), yb=1.85-.085*p.x+.16*(n1-.5)+.05*(n2-.5), yg=.05+.7*(n1-.5)+.2*sin(p.x*.7);
    vec3 a=vec3(.105,.098,.098), b=vec3(.270,.150,.105), c=vec3(.215,.198,.188);
    if(p.y>q.b+.010*(n2-.5)&&uEpoch>1.&&R0<3.3){
      // Cono de Fuego: coladas de andesita gris y bloques sueltos, con el tapón del domo en la punta.
      float L=p.y-(3.90-.70*R0+.085*R0*R0)+.03*n1, bl=vn(p*vec3(52.)); col=layers(L,.042,a,b,c,p,px,bump);
      float on=smoothstep(.55,.60,vn(vec3(L*9.+.4*n1,1.,5.))); col=mix(col,vec3(.165,.158,.160)*(.55+.8*g)*(1.-.4*joint(p,vec3(.96,.2,.1),.055,.03)),on*.85); col*=.80+.45*bl;
      float dm=(1.-smoothstep(.125,.15,length(vec2(p.x,p.z))+.03*(n2-.5)))*smoothstep(3.62,3.70,p.y); col=mix(col,vec3(.270,.262,.262)*(.55+.8*g)*(1.-.4*joint(p,vec3(.3,.95,.1),.035,.04)),dm);
    } else if(p.y>yb){
      // Paleofuego y Nevado de Colima: dos volcanes viejos, el primero apoyado sobre la falda del segundo.
      float h0=4.08-.62*R0+.055*R0*R0, h1=4.25-.40*R1+.018*R1*R1, L=p.y-max(h0,h1)+.05*n1, k=smoothstep(-.05,.05,h1-h0); vec3 a1=mix(vec3(.140,.124,.118),vec3(.185,.165,.150),k), c1=mix(vec3(.300,.250,.205),vec3(.345,.305,.255),k);
      col=layers(L,.062,a1,mix(b,vec3(.260,.175,.120),k),c1,p,px,bump); float on=smoothstep(.62,.67,vn(vec3(L*6.+.5*n1+k*3.,3.,5.))); col=mix(col,mix(vec3(.170,.158,.158),vec3(.215,.195,.180),k)*(.55+.8*g)*(1.-.4*joint(p,vec3(.97,.15,.1),.08,.03)),on*.85);
      float neck=1.-smoothstep(.13,.17,abs(p.x+6.1+.06*sin(p.y*3.))+.04*(n2-.5)+.25*abs(p.z)); col=mix(col,vec3(.265,.230,.210)*(.55+.8*g)*(1.-.35*joint(p,vec3(.2,.97,.1),.09,.03)),neck*k);
    } else if(p.y>yg){
      // Rocas anteriores a los volcanes, cortadas por las fallas del graben de Colima.
      float ft=p.x+.20*p.y+.3*(n1-.5), of=.22*step(3.4,ft)-.24*step(ft,-3.0)-.20*step(ft,-5.4), y=p.y+of+.30*n1, v1=vn(vec3(p.x*.12,y*4.2,5.)), v2=mix(.5,vn(vec3(p.x*.5,y*20.,8.)),clamp(1.4-px*9.,0.,1.));
      vec3 tb=mix(vec3(.330,.300,.260),vec3(.440,.405,.350),v2), lv=mix(vec3(.175,.150,.135),vec3(.260,.215,.180),v2); col=mix(tb,lv,smoothstep(.46,.58,v1*.75+n2*.25))*(.48+.68*g); bump=(v2-.5)*.7;
      float f1=min(min(abs(ft-3.4),abs(ft+3.0)),abs(ft+5.4)); col*=1.-.6*(1.-smoothstep(.0,.03+px,f1)); col*=1.-.30*joint(p,vec3(.98,.12,.1),.34,.016);
    } else {
      float sp=vn(p*vec3(48.)), sp2=vn(p*vec3(19.)+4.); vec3 gr=mix(vec3(.190,.172,.165),vec3(.350,.312,.290),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*20.,.35,1.)))*(.64+.5*g2)*(.84+.3*n1);
      float jo=joint(p,vec3(.93,.30,.12),.75,.018)+.6*joint(p+3.,vec3(-.4,.9,.1),1.05,.015); col=gr*(1.-.4*min(1.,jo)); bump=(g2-.5)*.7;
    }
    return col; }`,
};
