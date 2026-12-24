import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Bezimianni. Bloque girado: el corte se mira desde el norte-noreste, con el lado este-sudeste (hacia donde se derrumbó en 1956) a la izquierda.
 * Épocas: 0 = cono de antes de 1956 (dibujado), 1 = anfiteatro recién abierto (dibujado sobre las paredes medidas en 1967), 2 = abril de 2023. En el medio van
 * los relieves medidos de 1967, 1994 y 2017, ubicados en proporción al tiempo que pasó.
 * Magma al sudeste y gas al noroeste, a 2 o 3 km bajo la superficie (Koulakov y otros, 2021); depósitos a unos 8 y 18 km (Mania y otros, 2021). Formas esquemáticas.
 */
export const BEZYMIANNY_MODEL: InsideModel = {
  top: 4.9, bottom: -19.5,
  bodies: [
    { c: [-0.95, -0.15, 0], hot: 1, s: [0.66, 0.42, 0.55], swell: true }, { c: [-0.5, -6.6, 0], hot: 0.9, s: [1.9, 0.6, 1.6], tilt: 4 }, { c: [0.1, -8.3, 0], hot: 0.7, s: [1.5, 0.45, 1.3], tilt: -5 },
    { c: [0.4, -17.2, 0], hot: 0.85, s: [2.6, 0.75, 2.0], tilt: -3 },
  ],
  dikes: [
    { y0: -6.2, y1: -0.45, dx0: 0.15, dx1: -0.02, r: 0.07 }, { y0: -8.0, y1: -7.0, dx0: 0.75, dx1: 0.4, r: 0.08 }, { y0: -16.7, y1: -8.6, dx0: 1.2, dx1: 1.0, r: 0.08 }, { y0: -19.5, y1: -17.7, dx0: 1.6, dx1: 1.3, r: 0.1 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(.1,2.1,y); return -.95*k+.05*k*sin(y*2.1);', js: (y) => { const k = 1 - smooth(0.1, 2.1, y); return -0.95 * k + 0.05 * k * Math.sin(y * 2.1); } },
  shift: [1.2, 2.4], wind: [-1, 0.25],
  epochs: { slide: {
    planes: [[-0.3, 2.78], [0.36, 3.06]], slope: 1.3, region: [2.1, 0.85, 0.82], toe: 1.9, mid: [1.17, 1.575, 1.917], bare: true,
    bulge: { x: -0.6, r: 0.72, h: 0.1, graben: 0.2 }, crypto: { c: [-0.12, 2.42, 0], s: [0.36, 0.31, 0.35] },
  } },
  conduit: { bottom: -0.1, wide: [-0.1, 1.4] },
  snow: [3.0, 3.6], snowLum: [0.42, 0.62], photo: 1.35,
  bubbles: { from: -16.5, rise: 15.5, conduit: 0.1 },
  strata: `
  // Roca con algo de magma entre los depósitos hondos.
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.72,1.25,length((p-vec3(-.3,-7.5,0.))/vec3(2.7,2.1,2.2))+.6*(n1-.5)), b=1.-smoothstep(.72,1.25,length((p-vec3(.4,-17.4,0.))/vec3(3.6,1.6,2.6))+.6*(n1-.5)), c=1.-smoothstep(.75,1.25,length((p-vec3(-.95,-.2,0.))/vec3(.95,.72,.8))+.5*(n2-.5));
    return max(max(a,b),c*.9); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px); vec3 q=relief(p.xz); float r=length(p.xz-vec2(.27,0.));
    float yb=1.55+.07*p.x+.12*(n1-.5)+.05*sin(p.x*.9), ym=-3.4+.6*(n1-.5)+.25*sin(p.x*.4);
    if(uEpoch>=1.&&p.y>q.b+.003&&max(q.r,hgt(p.xz))-q.b>.012&&abs(p.x+.4)<1.9&&abs(p.z)<1.1){
      // Lo que creció desde 1956: domos macizos en el centro y, hacia afuera, coladas y escombros inclinados.
      float rv=length(p.xz), h0=p.y-q.b, bd=vn(vec3((rv+.35*h0+.04*n2)*34.,h0*3.,1.)), co=1.-smoothstep(.16,.36,rv+.08*(n2-.5)-.12*h0); float bl=.6*vn(p*34.)+.4*vn(p.yxz*71.);
      vec3 dome=mix(vec3(.205,.185,.178),vec3(.345,.305,.285),smoothstep(.3,.7,bd))*(.6+.75*g), lay=layers(p.y+.62*rv+.03*n1,.036,vec3(.150,.138,.134),vec3(.245,.170,.135),vec3(.300,.268,.240),p,px,bump); lay=mix(lay,mix(vec3(.12,.105,.10),vec3(.35,.31,.28),smoothstep(.4,.62,bl))*(.6+.7*g),.35);
      col=mix(lay,dome,co); bump=mix(bump,(bd-.5)*.6,co); col=mix(col,vec3(.40,.19,.10)*(.5+.8*g2),(1.-smoothstep(0.,.02,h0))*.7);
    } else if(p.y>yb){
      // Cono viejo: coladas de andesita y capas de escombros que bajan hacia afuera, con un domo en el medio.
      col=layers(p.y+.60*r-.045*r*r+.05*n1,.06,vec3(.120,.112,.110),vec3(.185,.125,.098),vec3(.225,.198,.172),p,px,bump);
      float sd=smoothstep(.0,.05,.15+.16*max(0.,p.y-2.2)-r+.12*(n2-.5))*smoothstep(1.7,2.0,p.y); col=mix(col,mix(vec3(.205,.182,.168),vec3(.290,.255,.232),vn(vec3(r*30.,p.y*7.,1.)))*(.55+.85*g),sd);
    } else if(p.y>ym){
      // Coladas y sedimentos más viejos, en capas suaves.
      float y=p.y+.16*sin(p.x*.5+.6)+.18*n1, bd=vn(vec3(p.x*.2,y*2.6,1.)), b2=mix(.5,vn(vec3(p.x*.7,y*11.,4.)),clamp(1.4-px*8.,0.,1.)); col=mix(vec3(.118,.112,.106),vec3(.285,.250,.208),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g);
      col=mix(col,vec3(.100,.100,.106)*(.55+.8*g),smoothstep(.55,.66,vn(vec3(3.,y*1.4,p.x*.14)))*.9); bump=(b2-.5)*.5;
    } else {
      float sp=vn(p*vec3(22.)), sp2=vn(p*vec3(9.)+4.); vec3 gr=mix(vec3(.185,.174,.170),vec3(.310,.284,.262),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*14.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      float w=p.y*.9+p.x*.2+2.2*n1+n2, b1=vn(vec3(w*1.6,1.,2.)), b2=mix(.5,vn(vec3(w*6.,4.,2.)),clamp(1.4-px*8.,0.,1.)); vec3 mt=mix(vec3(.074,.076,.078),vec3(.215,.202,.186),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float dp=smoothstep(-8.,-14.,p.y+2.*(n1-.5)), mi=max(smoothstep(.46,.50,fbm(p*vec3(.11,.15,.11)+5.)+.05*(n2-.5)),dp*.85); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
    }
    // Zona porosa con gas, al noroeste: roca más clara, llena de poros.
    float ga=1.-smoothstep(.70,1.12,length((p-vec3(1.15,.0,0.))/vec3(.72,.62,.7))+.40*(n1-.5)), gp=1.-smoothstep(.10,.55,abs(p.x-mix(1.0,.15,smoothstep(.2,2.2,p.y)))+.35*(n2-.5)); ga=max(ga,gp*.55*smoothstep(.2,.6,p.y)*(1.-smoothstep(1.7,2.3,p.y))); ga=max(ga,(1.-smoothstep(.15,.5,abs(p.x-1.05)+.35*(n1-.5)))*.5*step(p.y,0.)*smoothstep(-6.4,-5.4,p.y)); ga*=smoothstep(1.45,1.9,uEpoch);
    float po=vn(p*vec3(34.))*.6+vn(p*vec3(79.)+3.)*.4; vec3 gc=mix(vec3(.10,.13,.145),vec3(.46,.52,.52),smoothstep(.34,.60,po))*(.7+.5*g); float up=smoothstep(.60,.80,vn(vec3(p.x*13.,(p.y-uTime*.10)*7.,p.z*13.))); col=mix(col,gc+vec3(.10,.16,.17)*up,ga*.82); bump=mix(bump,(po-.5)*1.2,ga);
    // Planos por los que se deslizó la ladera.
    float on=uBulge*(1.-smoothstep(.75,1.,uEpoch)), f1=abs(p.y-planeY(0,p.xz)), f2=abs(p.y-planeY(1,p.xz)), fa=max(1.-smoothstep(.008,.018+px,f1),1.-smoothstep(.008,.018+px,f2))*step(q.b,p.y); col=mix(col,vec3(.05,.035,.03),fa*on*.8);
    if(p.y<=yb){ float jo=joint(p,vec3(.93,.30,.12),1.1,.018); col*=1.-.30*min(1.,jo)*(1.-ga); }
    return col; }`,
};
