import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Santa María y Santiaguito. El bloque está girado 41,7 grados para que el corte pase a la vez por la cima (x = -2,68) y por el domo Caliente (x = 0):
 * acá x va hacia el sudoeste y z hacia el noroeste. Depósito chico a la profundidad que corresponde a la presión de la dacita de 1902 (Andrews, 2014, unos
 * 150 MPa, cerca de 6 km); el grande, entre 12 y 25 km (Scott, 2012), queda por debajo del bloque. Formas, contactos y colores: esquemáticos.
 */
export const SANTA_MARIA_MODEL: InsideModel = {
  top: 4.1, bottom: -5.4,
  bodies: [
    { c: [0.35, -3.75, 0], hot: 0.85, s: [1.5, 0.30, 1.1], tilt: 5 }, { c: [-0.7, -4.35, 0], hot: 0.7, s: [1.0, 0.13, 0.8], tilt: -5 }, { c: [0.95, -3.1, 0], hot: 0.6, s: [0.55, 0.09, 0.5], tilt: 9 },
  ],
  dikes: [{ y0: -5.4, y1: -4.0, dx0: -0.55, dx1: 0.05, r: 0.08 }, { y0: -5.4, y1: -4.35, dx0: 1.1, dx1: 0.45, r: 0.05 }, { y0: -3.7, y1: -3.1, dx0: 0.5, dx1: 0.9, r: 0.04 }],
  pathX: { glsl: 'float k=1.-smoothstep(.6,2.1,y); return k*(.12+.10*sin(y*1.05+.4)+.04*sin(y*2.6));', js: (y) => (1 - smooth(0.6, 2.1, y)) * (0.12 + 0.1 * Math.sin(y * 1.05 + 0.4) + 0.04 * Math.sin(y * 2.6)) },
  epochs: { cone: true, block: true, forest: 3.0 },
  wind: [0.95, 0.3],
  conduit: { bottom: -3.6, wide: [-3.4, -0.6] },
  snow: [9, 9.1], photo: 2.1,
  bubbles: { from: -3.6, rise: 4.4, conduit: 0.6 },
  strata: `
  float melt(vec3 p,float n1,float n2){ return 1.-smoothstep(.80,1.45,length((p-vec3(.15,-3.95,0.))/vec3(2.1,.85,1.6))+.6*(n1-.5)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), R=length(p.xz-vec2(-2.68,-.10)); vec3 q=relief(p.xz);
    float now=hgt(p.xz), yb=1.62-.150*p.x+.16*(n1-.5)+.05*(n2-.5), yg=-1.55+.8*(n1-.5)+.22*sin(p.x*.6), rx=abs(p.x-pathX(p.y));
    if(p.y>q.b+.012*(n2-.5)&&uEpoch>1.&&length(p.xz)<3.4){
      // Domos y coladas crecidos desde 1922: dacita gris maciza, rota en bloques, con el corazón todavía tibio y derrubios en la orilla.
      float gr=min(1.,uEpoch-1.), d=now-p.y, core=smoothstep(.05,.16,d)*(1.-smoothstep(.55,1.0,length(vec2(p.x*1.15,p.z))+.25*(n1-.5)));
      float bl=vn(p*vec3(46.,50.,46.)), fan=joint(vec3(p.x,p.y,p.z),normalize(vec3(p.x+.02,.35*(p.y-2.1),.1)).yxz,.085,.030)+.7*joint(p+3.,vec3(.93,.30,.1),.11,.028);
      vec3 rub=mix(vec3(.205,.190,.178),vec3(.400,.365,.330),smoothstep(.35,.66,bl))*(.45+.8*g2), mas=mix(vec3(.265,.252,.246),vec3(.360,.338,.322),smoothstep(.3,.7,vn(vec3(p.x*3.,p.y*22.+3.*n1,2.))))*(.66+.55*g);
      mas*=1.-.45*min(1.,fan); col=mix(rub,mas,core); col=mix(col,vec3(.40,.215,.13)*(.55+.7*g),.45*smoothstep(.50,.70,fbm(p*vec3(5.,7.,5.)+3.))*(1.-core)); bump=mix(bl-.5,-.3*min(1.,fan),core)*.8;
    } else if(p.y>yb){
      // Santa María: coladas y ceniza que bajan desde la cima, y la garganta vieja, tapada, debajo de ella.
      float L=p.y-(3.75-.66*R+.052*R*R)+.05*n1; vec3 a=vec3(.115,.104,.102), b=vec3(.215,.115,.075), c=vec3(.285,.240,.200);
      col=layers(L,.052,a,b,c,p,px,bump); float w=vn(vec3(L*7.+.5*n1,3.,5.)), on=smoothstep(.66,.70,w); vec3 thick=vec3(.150,.140,.138)*(.55+.8*g)*(1.-.4*joint(p,vec3(.97,.15,.1),.075,.03)); col=mix(col,thick,on*.85);
      float neck=1.-smoothstep(.11,.14,abs(p.x+2.68+.05*sin(p.y*3.))+.03*(n2-.5)+.4*abs(p.z)); col=mix(col,vec3(.215,.165,.150)*(.55+.8*g)*(1.-.35*joint(p,vec3(.2,.97,.1),.09,.03)),neck);
    } else if(p.y>yg){
      // Volcanes más viejos: lavas, tobas y sedimentos en capas gruesas, corridas por fallas.
      float ft=p.x+.25*p.y+.3*(n1-.5), of=.22*step(2.9,ft)-.26*step(ft,-3.9)+.16*step(6.1,ft), y=p.y+of+.30*n1+.10*p.x*.6, b=vn(vec3(p.x*.12,y*4.6,5.)), b2=mix(.5,vn(vec3(p.x*.5,y*21.,8.)),clamp(1.4-px*9.,0.,1.));
      vec3 lv=mix(vec3(.120,.112,.112),vec3(.190,.165,.150),b2), tb=mix(vec3(.300,.245,.185),vec3(.420,.365,.290),b2); col=mix(lv,tb,smoothstep(.42,.58,b*.7+n2*.3))*(.46+.7*g); bump=(b2-.5)*.7;
      float f1=min(min(abs(ft-2.9),abs(ft+3.9)),abs(ft-6.1)); col*=1.-.6*(1.-smoothstep(.0,.03+px,f1)); col*=1.-.32*joint(p,vec3(.98,.12,.1),.34,.016);
    } else {
      float sp=vn(p*vec3(48.)), sp2=vn(p*vec3(19.)+4.); vec3 gr=mix(vec3(.180,.172,.172),vec3(.330,.305,.288),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*20.,.35,1.)))*(.64+.5*g2)*(.84+.3*n1);
      float jo=joint(p,vec3(.93,.30,.12),.75,.018)+.6*joint(p+3.,vec3(-.4,.9,.1),1.05,.015); col=gr*(1.-.4*min(1.,jo)); bump=(g2-.5)*.7;
    }
    // Entre 200 y 600 m debajo de la boca, la roca se parte y se suelda: vetas rojizas al lado del conducto.
    float rz=(1.-smoothstep(.10,.34,rx+.2*(n2-.5)+.6*abs(p.z)))*smoothstep(1.78,1.95,p.y)*(1.-smoothstep(2.28,2.42,p.y))*smoothstep(1.4,2.,uEpoch), cr=joint(p+vec3(.04*n1),vec3(.96,.27,.1),.055,.09)+joint(p+2.,vec3(.93,-.36,.1),.07,.08);
    col=mix(col,vec3(.78,.27,.08)*(.7+.6*g),min(1.,1.4*cr)*rz);
    return col; }`,
};
