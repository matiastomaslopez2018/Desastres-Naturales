import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Monte Santa Helena, mirado desde el oeste para que el corte pase de sur a norte por el derrumbe de 1980: acá x va hacia el SUR y z hacia el OESTE.
 * Reservorio de roca a medio fundir entre unos 3 y 12 km bajo el mar, corrido hacia el sur, con la parte más líquida arriba. Formas esquemáticas.
 */
export const ST_HELENS_MODEL: InsideModel = {
  top: 3.0, bottom: -13,
  bodies: [
    { c: [0.35, -3.2, 0], hot: 0.95, s: [1.35, 0.5, 1.2], swell: true }, { c: [0.75, -4.9, 0], hot: 0.8, s: [2.0, 0.5, 1.6], tilt: 4 },
    { c: [0.6, -6.9, 0], hot: 0.65, s: [2.3, 0.42, 1.8], tilt: -4 }, { c: [1.1, -8.8, 0], hot: 0.55, s: [1.9, 0.36, 1.6], tilt: 5 }, { c: [0.9, -10.5, 0], hot: 0.45, s: [1.4, 0.3, 1.2], tilt: -3 },
  ],
  dikes: [
    { y0: -4.7, y1: -3.4, dx0: 0.45, dx1: 0.2, r: 0.06 }, { y0: -6.7, y1: -5.0, dx0: 0.3, dx1: 0.5, r: 0.055 }, { y0: -8.7, y1: -7.0, dx0: 0.75, dx1: 0.4, r: 0.05 },
    { y0: -10.4, y1: -8.9, dx0: 0.6, dx1: 0.9, r: 0.045 }, { y0: -13, y1: -10.6, dx0: 1.5, dx1: 0.8, r: 0.05 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-2.6,1.4,y); return k*(.32+.05*sin(y*5.));', js: (y) => (1 - smooth(-2.6, 1.4, y)) * (0.32 + 0.05 * Math.sin(y * 5)) },
  shift: [0.7, 1.85], wind: [-0.25, -1],
  epochs: { slide: {
    planes: [[-0.12, 2.86], [0.38, 2.8]], slope: 1.35, region: [4.0, 1.3, 1.9], toe: 3.3,
    bulge: { x: -0.85, r: 0.9, h: 0.15, graben: 0.02 }, crypto: { c: [-0.46, 2.02, 0], s: [0.34, 0.28, 0.32] },
  } },
  conduit: { bottom: -2.9, wide: [-2.9, -1.2] },
  snow: [1.75, 2.0], snowLum: [0.5, 0.75], photo: 1.0,
  bubbles: { from: -11.5, rise: 8.2, conduit: -2.6 },
  strata: `
  // Roca con cristales y algo de líquido: la envoltura del reservorio.
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.75,1.25,length((p-vec3(.7,-6.4,0.))/vec3(2.9,4.3,2.4))+.7*(n1-.5)); return a*(.75+.5*smoothstep(-8.,-3.5,p.y)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz-vec2(.1,0.));
    vec3 q=relief(p.xz);
    // Base de roca vieja, el racimo de domos y, encima, el cono de los últimos 2.500 años.
    float base=.98+.10*(n1-.5)*2.+.05*sin(p.x*1.7)-.02*abs(p.x), old=max(base,1.86-.16*r*r-.10*r+.62*(vn(vec3(p.x*1.7+.4,3.,p.z*1.7))-.5)+.16*(vn(vec3(p.x*6.,5.,p.z*6.))-.5)+.05*(n2-.5));
    if(uEpoch>=1.&&p.y>q.b+.003&&q.r-q.b>.02&&r<1.3){
      // Domos nuevos, de 1980 a 2008: dacita maciza con bandas y costra de bloques.
      float rv=length(p.xz-vec2(p.x>.33?.62:.02,0.)), bd=vn(vec3((length(vec2(rv,(p.y-q.b)*1.6))+.05*n2)*36.,2.,1.)), sk=1.-smoothstep(.010,.05,hgt(p.xz)-p.y);
      col=mix(vec3(.225,.205,.195),vec3(.36,.325,.30),smoothstep(.3,.7,bd))*(.6+.75*g); col=mix(col,vec3(.31,.245,.21)*(.4+.95*g2),sk*.8); bump=(bd-.5)*.5;
    } else if(p.y>old){
      // Cono: coladas de andesita y basalto que bajan hacia afuera, con escombros de por medio.
      col=layers(p.y+.52*r+.05*n1,.052,vec3(.120,.114,.112),vec3(.165,.118,.092),vec3(.170,.150,.130),p,px,bump);
      float fan=smoothstep(1.7,2.7,r); vec3 fc=mix(vec3(.25,.225,.195),vec3(.185,.165,.145),smoothstep(.3,.7,vn(vec3(p.x*.8,(p.y+.16*r)*42.,p.z*.8))))*(.55+.9*g); col=mix(col,fc,fan*.85);
      // Domo de la cima, de los años 1620 a 1720.
      float sd=smoothstep(.0,.04,.13+.62*max(0.,p.y-2.36)-r+.16*(n2-.5))*smoothstep(1.9,2.0,p.y); col=mix(col,mix(vec3(.215,.195,.18),vec3(.29,.262,.24),vn(vec3(r*30.,p.y*9.,1.)))*(.55+.85*g),sd);
    } else if(p.y>base){
      // Domos viejos de dacita, pegados unos con otros, con roca alterada por agua caliente.
      vec2 cp=p.xy*vec2(1.5,1.9)+vec2(.9*vn(p*1.3),0.); vec2 ci=floor(cp); float d1=9.,id=0.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=ci+vec2(float(i),float(j)); float d=length(cp-o-vec2(h31(vec3(o,1.)),h31(vec3(o,2.)))); if(d<d1){ d1=d; id=h31(vec3(o,5.)); } }
      float bd=vn(vec3(d1*24.+n2*2.,id*9.,1.)); col=mix(vec3(.175,.162,.155),vec3(.235,.208,.188),id)*(.62+.45*bd)*(.6+.75*g); bump=(bd-.5)*.5;
      float al=smoothstep(.50,.68,fbm(p*vec3(2.4,1.6,2.4)+6.)); col=mix(col,mix(vec3(.33,.25,.145),vec3(.31,.285,.24),n2)*(.55+.8*g),al*.75);
      float jo=joint(p,vec3(.9,.35,.2),.045,.05)*clamp(1.-px*90.,0.,1.); col*=1.-.35*jo;
    } else {
      // Rocas volcánicas de decenas de millones de años, plegadas suave, con intrusiones de granito.
      float y=p.y+.22*sin(p.x*.55+1.)+.10*n1, bd=.5*vn(vec3(p.x*.35,y*5.5,p.z*.35))+.5*vn(vec3(p.x*.9,y*21.,p.z*.9+3.));
      col=layers(y,.17,vec3(.094,.102,.096),vec3(.112,.104,.088),vec3(.142,.136,.116),p*.8,px*.8,bump)*mix(.75,1.2,bd);
      float pl=smoothstep(.0,.10,fbm(vec3(p.x*.42+3.+.5*n2,p.y*.30+.45*n1+p.x*.10,p.z*.3))-.51+.16*(n2-.5))*smoothstep(.2,-1.0,p.y); vec3 gr=mix(vec3(.205,.195,.188),vec3(.300,.272,.255),smoothstep(.4,.6,vn(p*vec3(55.))))*(.55+.75*g2); col=mix(col,gr,pl*.9);
      // Más abajo, gneis y rocas transformadas.
      float dp=smoothstep(-6.2,-9.,p.y+1.2*(n1-.5)), gb=vn(vec3(p.x*.7+n1*3.,(p.y+.35*sin(p.x*.9)+.3*n1)*9.,p.z)); col=mix(col,mix(vec3(.095,.100,.108),vec3(.215,.205,.195),smoothstep(.35,.65,gb))*(.55+.8*g),dp*.85);
      float jo=joint(p,vec3(.93,.3,.15),.42,.018); col*=1.-.35*jo;
    }
    // Superficies por las que se deslizaron los dos primeros bloques.
    float on=uBulge*(1.-smoothstep(.75,1.,uEpoch)), f1=abs(p.y-planeY(0,p.xz)), f2=abs(p.y-planeY(1,p.xz)), fa=max(1.-smoothstep(.010,.022+px,f1),1.-smoothstep(.010,.022+px,f2))*step(q.b,p.y); col=mix(col,vec3(.05,.035,.03),fa*on*.8);
    return col;
  }`,
};
