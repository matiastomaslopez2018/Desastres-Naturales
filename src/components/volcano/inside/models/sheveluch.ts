import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Sheveluch. Bloque girado: se mira desde el sudeste, con el Viejo Sheveluch a la derecha y el domo nuevo del flanco a la izquierda; el corte pasa por las dos bocas.
 * `grow`: 0 = con el domo de 1980 a 2022 (relieve de noviembre de 2022); 1 = después de la explosión de abril de 2023 (mayo de 2023).
 * Depósitos a 4,5 a 6 km y a 16 a 25 km (Shakirova y otros, 2026). La forma de los cuerpos y de los caminos es un dibujo.
 */
export const SHEVELUCH_MODEL: InsideModel = {
  top: 3.35, bottom: -21,
  bodies: [
    { c: [0.15, -3.7, 0], hot: 1, s: [1.75, 0.62, 1.4], swell: true, tilt: 4 }, { c: [-0.6, -15.4, 0], hot: 1, s: [2.6, 0.75, 2.0], swell: true, tilt: -4 }, { c: [0.5, -18.2, 0], hot: 0.85, s: [3.1, 0.85, 2.2], tilt: 3 },
  ],
  dikes: [
    { y0: -14.9, y1: -4.1, dx0: 0.3, dx1: 0.1, r: 0.13 }, { y0: -17.6, y1: -15.8, dx0: 0.2, dx1: -0.4, r: 0.13 }, { y0: -21, y1: -18.7, dx0: 1.1, dx1: 0.7, r: 0.14 },
    { y0: -14.9, y1: -6.0, dx0: -1.6, dx1: -4.4, r: 0.1 }, { y0: -6.05, y1: 1.5, dx0: -4.4, dx1: -5.3, r: 0.085 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-1.,1.6,y); return k*(.06*sin(y*1.3+.5));', js: (y) => (1 - smooth(-1, 1.6, y)) * 0.06 * Math.sin(y * 1.3 + 0.5) },
  wind: [-0.75, 0.35],
  dome: { r: 2.4, bare: [0.17, 0.15, 0.138], load: true },
  conduit: { bottom: -3.3, wide: [-3.3, 0.2] },
  snow: [5, 6], photo: 1.12,
  bubbles: { from: -14.5, rise: 13, conduit: -3.2 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.75,1.3,length((p-vec3(.1,-4.0,0.))/vec3(2.4,1.25,1.9))+.6*(n1-.5)), b=1.-smoothstep(.75,1.3,length((p-vec3(0.,-16.8,0.))/vec3(4.0,2.9,2.8))+.6*(n2-.5));
    return max(a,b*.9); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz), ro=length(p.xz-vec2(3.75,-.9)), rk=length(p.xz-vec2(-5.3,0.));
    vec3 lava=vec3(.112,.104,.100), sco=vec3(.190,.118,.085), tef=vec3(.275,.240,.198);
    float yb=.62-.03*abs(p.x)+.16*(n1-.5)+.05*sin(p.x*.8), ym=-6.4+.7*(n1-.5)+.3*sin(p.x*.4);
    if(p.y>yb){
      // Viejo Sheveluch: coladas oscuras que bajan desde la cima de la derecha. Lo que se derrumbó hace unos 30.000 años falta del lado izquierdo.
      float bo, by; vec3 co=layers(p.y+.44*ro-.022*ro*ro+.05*(n1-.5),.085,vec3(.090,.086,.088),vec3(.160,.100,.078),vec3(.205,.178,.152),p+5.,px,bo);
      // Joven Sheveluch: domos, escombros y ceniza clara que llenan la cicatriz.
      vec3 cy=layers(p.y+.30*max(r-.9,0.)-.010*r*r+.07*(n1-.5),.070,lava*1.35,sco*1.05,tef*1.15,p,px,by);
      float blk=smoothstep(.52,.60,vn(vec3(p.x*2.2,p.y*3.2,p.z*2.2)+2.)); cy=mix(cy,mix(vec3(.165,.150,.140),vec3(.255,.225,.200),vn(p*vec3(9.,7.,9.)))*(.55+.8*g),blk*.7);
      float scar=2.0+.62*(p.y-1.2)+.22*(p.y-1.2)*(p.y-1.2)+.24*(n1-.5)+.07*(n2-.5), io=smoothstep(-.02,.02,p.x-scar), iw=1.-smoothstep(-.02,.02,p.x+3.15+.35*(p.y-1.4)+.16*(n1-.5));
      col=mix(cy,co,max(io,iw)); bump=mix(by,bo,max(io,iw)); col=mix(col,vec3(.055,.048,.045),(1.-smoothstep(0.,.03,abs(p.x-scar)))*.55);
      // Domo del cráter: lava maciza con bandas curvas, dentro del pozo.
      float fl=1.86+.33*r*r+.05*(n1-.5), in1=smoothstep(-.012,.012,p.y-fl)*(1.-smoothstep(1.35,1.5,r)); float bd=vn(vec3((length(vec2(r,(p.y-1.6)*1.25))+.06*n2)*24.,2.,1.)), jo=joint(p,vec3(.92,.25,.2),.10,.03);
      vec3 dm=mix(vec3(.225,.172,.150),vec3(.470,.375,.325),smoothstep(.3,.7,bd))*(.6+.75*g)*(1.-.4*jo); col=mix(col,dm,in1); bump=mix(bump,(bd-.5)*.6,in1); col=mix(col,vec3(.05,.042,.04),(1.-smoothstep(0.,.022,abs(p.y-fl)))*(1.-smoothstep(1.35,1.5,r))*.55);
      // Domo nuevo del flanco.
      float ik=1.-smoothstep(.36,.42,length(vec2(rk,(p.y-1.55)*2.2))+.05*(n2-.5)); col=mix(col,vec3(.150,.132,.126)*(.55+.85*g),ik);
    } else if(p.y>ym){
      // Sedimentos y rocas volcánicas viejas de la depresión de Kamchatka, en capas suaves.
      float y=p.y+.20*sin(p.x*.42+.6)+.20*n1, bd=vn(vec3(p.x*.18,y*2.4,1.)), b2=mix(.5,vn(vec3(p.x*.6,y*11.,4.)),clamp(1.4-px*6.,0.,1.)); col=mix(vec3(.140,.128,.112),vec3(.315,.282,.232),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g); col=mix(col,vec3(.110,.118,.120)*(.55+.8*g),smoothstep(.58,.68,vn(vec3(3.,y*1.3,p.x*.12)))*.85); bump=(b2-.5)*.5;
    } else {
      float sp=vn(p*vec3(24.)), sp2=vn(p*vec3(10.)+4.); vec3 gr=mix(vec3(.180,.172,.170),vec3(.305,.282,.262),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*12.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*1.1+p.x*.25+2.4*n1+n2, b1=vn(vec3(w*1.6,1.,2.)), b2=mix(.5,vn(vec3(w*7.,4.,2.)),clamp(1.4-px*6.,0.,1.)); vec3 mt=mix(vec3(.080,.082,.080),vec3(.225,.212,.190),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float dp=smoothstep(-9.,-14.,p.y+1.6*(n1-.5)), mi=max(smoothstep(.46,.50,fbm(p*vec3(.09,.13,.09)+5.)+.05*(n2-.5)),dp*.75); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
    }
    if(p.y<=yb){ float jo=joint(p,vec3(.93,.30,.12),1.5,.02); col*=1.-.34*min(1.,jo); }
    float al=(1.-smoothstep(.10,.55,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.40,.62,fbm(p*vec3(5.,3.,5.)+2.))*smoothstep(-1.2,.8,p.y); col=mix(col,mix(vec3(.54,.45,.28),vec3(.42,.22,.11),n2)*(.45+.8*g),al*.55);
    return col; }`,
};
