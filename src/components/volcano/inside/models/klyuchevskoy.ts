import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Kliuchevskoi. Bloque girado: se mira desde el este-noreste, con el lado sudeste a la izquierda y el noroeste a la derecha; el corte pasa por el cráter y por la boca de 2021.
 * `grow`: 0 = cráter casi lleno (marzo de 2023); 1 = cráter hundido (octubre de 2024).
 * Depósito a 25 a 30 km con un conducto casi vertical (Koulakov y otros, 2017). La forma del depósito y de los caminos es un dibujo.
 */
export const KLYUCHEVSKOY_MODEL: InsideModel = {
  top: 4.95, bottom: -31,
  bodies: [
    { c: [0.2, -26.6, 0], hot: 1, s: [3.9, 1.0, 2.8], swell: true, tilt: 3 }, { c: [-0.7, -28.9, 0], hot: 0.85, s: [4.8, 0.95, 3.0], tilt: -3 },
  ],
  dikes: [
    { y0: -28.4, y1: -27.2, dx0: 0.6, dx1: 0.8, r: 0.16 }, { y0: -31, y1: -29.5, dx0: -1.4, dx1: -1.0, r: 0.16 }, { y0: -25.9, y1: -5, dx0: 0.1, dx1: 0, r: 0.15 },
    { y0: -1.6, y1: 2.84, dx0: 0.02, dx1: 3.6, r: 0.05 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-1.,3.,y); return k*(.14*sin(y*.55+.5)+.05*sin(y*1.7));', js: (y) => (1 - smooth(-1, 3, y)) * (0.14 * Math.sin(y * 0.55 + 0.5) + 0.05 * Math.sin(y * 1.7)) },
  wind: [-0.9, 0.3],
  dome: { r: 0.62, bare: [0.150, 0.132, 0.122], load: true },
  conduit: { bottom: -5.2, wide: [-5.2, 1] },
  snow: [5.2, 6.2], photo: 1.35, fume: 0.3,
  bubbles: { from: -25.6, rise: 21, conduit: -4.8 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.75,1.3,length((p-vec3(-.2,-27.8,0.))/vec3(6.2,2.9,3.6))+.6*(n2-.5)), b=(1.-smoothstep(.25,.9,abs(p.x-pathX(p.y))+.5*(n1-.5)))*smoothstep(-4.,-9.,p.y)*.45;
    return max(a*.9,b); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz);
    vec3 lava=vec3(.098,.092,.092), sco=vec3(.215,.112,.078), tef=vec3(.215,.190,.168);
    float yb=1.15+.075*p.x+.16*(n1-.5)+.07*sin(p.x*.7), ym=-6.2+.8*(n1-.5)+.3*sin(p.x*.4), yo=-29.6+.3*sin(p.x*.5)+.5*(n1-.5);
    if(p.y>yb){
      // Cono: coladas oscuras, escoria roja y ceniza, inclinadas como la ladera.
      col=layers(p.y+.80*sqrt(r*r+.05)-.050*r*r+.05*(n1-.5),.075,lava,sco,tef,p,px,bump);
      // Relleno del cráter: escombros y lava que se hunden y se vuelven a llenar.
      float w=.10+.17*smoothstep(4.0,4.8,p.y)+.03*(n2-.5), pl=(1.-smoothstep(w-.015,w+.015,r))*smoothstep(3.0,3.5,p.y+.3*(n1-.5)); vec3 q=vec3(.8*p.x-.6*p.y,.6*p.x+.8*p.y,p.z)+.02*vec3(n1,n2,0.); float bk=.5*vn(q*31.)+.3*vn(q.yxz*67.+3.)+.2*vn(q*139.+9.), bk2=vn(q.yxz*48.+5.);
      vec3 rb=mix(vec3(.105,.092,.088),mix(vec3(.300,.170,.115),vec3(.340,.300,.262),bk2),smoothstep(.40,.62,bk))*(.6+.7*g); col=mix(col,rb,pl); bump=mix(bump,(bk-.5)*1.1,pl);
      col=mix(col,vec3(.05,.042,.04),(1.-smoothstep(0.,.012,abs(r-w)))*smoothstep(3.0,3.5,p.y)*.6);
    } else if(p.y>ym){
      // Volcanes más viejos y sedimentos, en capas suaves.
      float y=p.y+.20*sin(p.x*.42+.6)+.20*n1, bd=vn(vec3(p.x*.18,y*2.2,1.)), b2=mix(.5,vn(vec3(p.x*.6,y*10.,4.)),clamp(1.4-px*6.,0.,1.)); col=mix(vec3(.128,.118,.108),vec3(.300,.262,.215),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g);
      col=mix(col,vec3(.105,.104,.108)*(.55+.8*g),smoothstep(.55,.66,vn(vec3(3.,y*1.2,p.x*.12)))*.9); bump=(b2-.5)*.5;
    } else if(p.y>yo){
      float sp=vn(p*vec3(20.)), sp2=vn(p*vec3(8.)+4.); vec3 gr=mix(vec3(.185,.174,.170),vec3(.310,.284,.262),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*12.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*.8+p.x*.2+2.6*n1+n2, b1=vn(vec3(w*1.3,1.,2.)), b2=mix(.5,vn(vec3(w*5.,4.,2.)),clamp(1.4-px*6.,0.,1.)); vec3 mt=mix(vec3(.072,.074,.074),vec3(.215,.200,.182),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float dp=smoothstep(-12.,-20.,p.y+2.*(n1-.5)), mi=max(smoothstep(.46,.50,fbm(p*vec3(.08,.11,.08)+5.)+.05*(n2-.5)),dp*.85); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
    } else {
      // Manto: roca verdosa y densa.
      float sp=vn(p*vec3(14.)); col=mix(vec3(.105,.125,.070),vec3(.200,.215,.125),smoothstep(.3,.7,sp))*(.6+.7*g); bump=(sp-.5)*.5;
    }
    if(p.y<=yb){ float jo=joint(p,vec3(.93,.30,.12),1.7,.02); col*=1.-.32*min(1.,jo); }
    return col; }`,
};
