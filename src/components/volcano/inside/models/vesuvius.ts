import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Vesubio: cono joven dentro de la caldera del monte Somma. Magma en capas anchas a unos 8 km, zona intermedia a 3 o 4 km deducida de las lavas y
 * piso de calizas a unos 2 km. Las épocas 0 y 1 (montaña vieja y caldera) son un dibujo: ver scripts/vesuvius-relief.ts. Formas esquemáticas.
 */
export const VESUVIUS_MODEL: InsideModel = {
  top: 1.95, bottom: -12,
  bodies: [
    { c: [0.15, -3.1, 0], hot: 0.8, s: [0.95, 0.24, 0.8], swell: true }, { c: [-0.55, -3.85, 0], hot: 0.6, s: [0.8, 0.17, 0.7] },
    { c: [0.3, -7.75, 0], hot: 1, s: [3.0, 0.5, 2.2], swell: true }, { c: [-3.6, -8.5, 0], hot: 0.65, s: [3.4, 0.2, 2.6], tilt: 2 },
    { c: [3.7, -8.75, 0], hot: 0.65, s: [3.4, 0.2, 2.6], tilt: -2 }, { c: [0.1, -9.6, 0], hot: 0.75, s: [3.8, 0.22, 2.6] },
  ],
  dikes: [
    { y0: -3.8, y1: -3.1, dx0: -0.4, dx1: -0.1, r: 0.05 }, { y0: -7.7, y1: -3.8, dx0: 0.35, dx1: -0.3, r: 0.07 }, { y0: -7.6, y1: -3.1, dx0: 0.8, dx1: 0.4, r: 0.05 },
    { y0: -9.6, y1: -7.8, dx0: 0.5, dx1: 0.3, r: 0.08 }, { y0: -9.6, y1: -8.4, dx0: -1.6, dx1: -2.4, r: 0.055 }, { y0: -9.6, y1: -8.6, dx0: 1.9, dx1: 2.7, r: 0.055 }, { y0: -12, y1: -9.6, dx0: 0.7, dx1: 0.2, r: 0.09 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-2.4,.6,y); return k*(.12+.05*sin(y*2.1));', js: (y) => (1 - smooth(-2.4, 0.6, y)) * (0.12 + 0.05 * Math.sin(y * 2.1)) },
  wind: [-0.55, -0.85],
  epochs: { cone: true },
  conduit: { bottom: -3.0, wide: [-3.0, -0.8] },
  snow: [5, 6], photo: 1.7,
  bubbles: { from: -9.4, rise: 6.0, conduit: -2.8 },
  strata: `
  // Roca con cristales y algo de líquido alrededor de las capas de magma profundas; arriba, una zona mucho más tenue.
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.62,1.12,length((p-vec3(0.,-8.6,0.))/vec3(9.5,1.75,7.))+.5*(n1-.5)), b=1.-smoothstep(.8,1.7,length((p-vec3(-.1,-3.4,0.))/vec3(1.5,.75,1.3))+.8*(n2-.5));
    return max(a,b*.6); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz);
    vec3 q=relief(p.xz), lava=vec3(.122,.116,.118), sco=vec3(.180,.108,.078), tef=vec3(.262,.226,.182);
    float yb=-1.98+.22*(n1-.5)+.10*sin(p.x*.9+1.)-.05*abs(p.x)*.6+.05*(n2-.5), ys=-.30+.16*(n1-.5)-.03*abs(p.x);
    // Fallas en anillo: lo de adentro bajó mientras la caldera se hundía.
    float sk=uEpoch<1.?uEpoch:1., fx=p.x>0.?1.92-.13*p.y:-(1.42-.13*p.y), dF=(p.x>0.?fx-p.x:p.x-fx)+.03*(vn(p*5.)-.5), in1=smoothstep(-.01,.01,dF)*smoothstep(-4.2,-3.2,p.y), dr=.55*sk*in1;
    float y=p.y+dr*smoothstep(-3.6,-1.,p.y);
    if(p.y>q.b+.004&&uEpoch>1.){
      // Cono actual: escoria y coladas que caen hacia afuera desde el cráter, con diques finos y el conducto tapado por lava sólida.
      float rr=max(r,.16), L=p.y+.66*rr-.05*rr*rr+.03*(n1-.5); col=layers(L,.040,lava,sco,tef*.72,p,px,bump);
      float w=min(abs(p.x-.30-.10*(p.y-.7)+.02*vn(p*9.))-.004,abs(p.x+.42+.14*(p.y-.7)+.02*vn(p*8.+4.))-.005); col=mix(col,vec3(.075,.072,.078)*(.6+.8*g),1.-smoothstep(0.,.0015+px,w));
    } else if(y>yb){
      vec2 pl=p.xz-vec2(0.,.5); float rs=length(pl), sl=q.g-.02;
      if(y>ys){
        // Monte Somma: coladas y capas de ceniza paralelas a la ladera vieja. Cuatro bandas claras, una por cada erupción grande.
        float dl=(1.62-.50*rs+.045*rs*rs)*step(rs,5.5)+(.23)*step(5.5,rs)-y; dl=max(dl,-.4);
        col=layers(-dl*1.0,.060,lava*1.08,sco*.92,tef*.86,p,px,bump);
        for(int i=0;i<4;i++){ float k=float(i), e=(q.g-y)-(.035+.05*k+.02*(n2-.5)), wd=.010-.001*k; float b=(1.-smoothstep(wd*.7,wd+px,abs(e)))*smoothstep(1.2,2.4,rs); col=mix(col,vec3(.50,.45,.385)*(.5+.75*dn(p*2.+k,px)),b*.8); bump=mix(bump,(g-.5)*.6,b); }
        // Relleno de la caldera: bloques sueltos de la montaña caída.
        float dp=q.b-p.y, br=in1*sk*(1.-smoothstep(.30,.62,dp+.25*(n1-.5))); if(br>.01){ float v1=vn(p*vec3(11.,14.,11.)), v2=vn(p*33.+4.); vec3 bc=mix(vec3(.150,.122,.105),vec3(.345,.295,.245),smoothstep(.38,.62,v1))*mix(.4,1.15,smoothstep(.25,.48,v2))*(.5+.8*g); col=mix(col,bc,br); bump=mix(bump,v2-.5,br); }
      } else {
        // Tobas, arcillas y arenas marinas entre las lavas y la caliza.
        float bd=vn(vec3(p.x*.7,(y+.06*n1)*17.,1.)), b2=mix(.5,vn(vec3(p.x*1.6,(y+.05*n1)*62.,4.)),clamp(1.4-px*14.,0.,1.)); col=mix(vec3(.215,.190,.150),vec3(.360,.315,.240),smoothstep(.3,.7,bd*.65+b2*.35))*(.5+.8*g); col=mix(col,vec3(.170,.185,.180)*(.5+.8*g),smoothstep(.62,.74,bd)*.8); bump=(bd-.5)*.5; }
    } else {
      // Calizas y dolomías en bancos gruesos, blanqueadas y convertidas en mármol y skarn cerca del magma. Más abajo, roca vieja y oscura.
      float g3=vn(p*3.3+2.), w=y*2.1+.55*sin(p.x*.42+.5)+.8*n1+.25*n2, b1=vn(vec3(w*3.4,1.,2.)), b2=mix(.5,vn(vec3(w*14.,4.,2.)),clamp(1.4-px*12.,0.,1.)), band=b1*.55+b2*.45;
      vec3 lim=mix(vec3(.245,.238,.222),vec3(.475,.458,.415),smoothstep(.28,.68,band))*(.55+.60*g); lim*=mix(1.,.60,smoothstep(.72,.78,b1));
      float au=max(1.-smoothstep(1.2,2.4,length((p-vec3(0.,-3.3,0.))/vec3(1.,.72,1.))+.9*(n2-.5)),1.-smoothstep(1.,1.5,abs(p.y+8.3)/1.9+.5*(n2-.5)));
      lim=mix(lim,mix(vec3(.52,.51,.48),vec3(.225,.255,.165),smoothstep(.45,.62,vn(p*2.7+7.)))*(.45+.7*g),au*.7);
      vec3 gn=mix(vec3(.060,.058,.064),vec3(.175,.155,.142),smoothstep(.3,.72,band))*(.6+.7*g2); float deep=1.-smoothstep(-10.6,-9.2,p.y+1.2*(n1-.5));
      col=mix(lim,gn,deep); bump=band-.5; float jo=joint(p,vec3(.96,.22,.1),.62,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.9,.014); col*=1.-.5*min(1.,jo); bump-=.35*jo;
    }
    // Aguas calientes alrededor del conducto: la roca se ablanda, se aclara y se tiñe.
    float al=smoothstep(.62,.92,fbm(p*vec3(2.6,1.7,2.6)+11.)+.46*exp(-r*r*1.0))*(1.-smoothstep(1.1,1.9,r))*smoothstep(-4.2,-2.6,p.y)*(1.-smoothstep(.1,.9,p.y)); col=mix(col,mix(vec3(.46,.37,.20),vec3(.38,.20,.10),smoothstep(.42,.66,n2))*(.4+.8*g),al*.72);
    // Falla: franja angosta de roca molida.
    float fz=(1.-smoothstep(.008,.02+px,abs(dF)))*smoothstep(-3.6,-2.6,p.y)*(1.-smoothstep(q.b-.02,q.b,p.y))*smoothstep(.02,.3,sk); col=mix(col,vec3(.060,.052,.048)*(.5+g),fz*.85);
    // Tapón: la lava que quedó en el conducto y se enfrió por encima del nivel del magma.
    float ax=abs(p.x-pathX(p.y)), pk=(1.-smoothstep(.040,.046+px,ax+.012*(vn(p*14.)-.5)))*smoothstep(-2.9,-2.8,p.y)*step(uLake,p.y)*step(1.5,uEpoch)*step(p.y,1.03); col=mix(col,vec3(.150,.145,.152)*(.55+.9*g2),pk*.92);
    return col;
  }`,
};
