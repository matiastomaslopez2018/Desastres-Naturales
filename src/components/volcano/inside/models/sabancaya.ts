import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Sabancaya: el depósito grande no está debajo del cráter sino unos 5 a 7 km al norte, bajo el Hualca Hualca, a 11-18 km de hondo. Desde ahí el magma
 * pasa en diagonal a una cámara más chica, a 3-8 km, bajo el Sabancaya (Torres y otros, 2026). El corte en z = 6 muestra el primero y el corte en z = 0, la segunda.
 * La forma de cada cuerpo, el recorrido que los une y las capas son un dibujo.
 */
export const SABANCAYA_MODEL: InsideModel = {
  top: 6.4, bottom: -13.5,
  bodies: [
    { c: [0.1, 0.9, 0], hot: 0.95, s: [1.5, 0.42, 1.2], swell: true }, { c: [-0.7, -0.1, 0], hot: 0.7, s: [1.3, 0.24, 1.0], tilt: 3 }, { c: [0.6, -1.1, 0], hot: 0.75, s: [1.4, 0.28, 1.1], tilt: -4 },
    { c: [0.7, -7.2, 6], hot: 1, s: [2.9, 0.62, 1.7], swell: true }, { c: [-0.6, -8.7, 6], hot: 0.75, s: [2.4, 0.34, 1.5], tilt: 3 }, { c: [1.3, -10.0, 6], hot: 0.85, s: [2.6, 0.42, 1.5], tilt: -3 }, { c: [0.1, -11.5, 6], hot: 0.8, s: [2.0, 0.32, 1.3] },
  ],
  dikes: [
    { y0: -0.1, y1: 0.9, dx0: -0.6, dx1: -0.3, r: 0.06 }, { y0: -1.1, y1: 0.7, dx0: 0.8, dx1: 0.5, r: 0.06 }, { y0: -1.1, y1: -0.2, dx0: 0.0, dx1: -0.2, r: 0.05 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(2.6,5.0,y); return k*(.12*sin(y*1.1+.5)+.04*sin(y*2.7));',
    js: (y) => (1 - smooth(2.6, 5.0, y)) * (0.12 * Math.sin(y * 1.1 + 0.5) + 0.04 * Math.sin(y * 2.7)),
  },
  crater: { r: 0.19, r0: 0.1, r1: 0.172, floor: 5.79, rim: 5.93 }, crust: true,
  sheet: { paths: [[[0.7, 6.0], [0.95, 4.4], [0.55, 2.6], [0.2, 1.0], [0.1, 0]]], top: 0, tall: 1.5, reach: 6.2, dive: [12.2, 4.3] },
  wind: [0.45, 0.85],
  conduit: { bottom: 0.9, wide: [1.2, 4.6] },
  snow: [9, 9.1], photo: 1.5,
  bubbles: { from: -1.2, rise: 2.4, conduit: 1.2 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.75,1.25,length((p-vec3(.05,-.1,0.))/vec3(2.2,1.9,1.9))+.5*(n1-.5)), b=1.-smoothstep(.75,1.2,length((p-vec3(.5,-9.2,6.))/vec3(3.9,3.5,2.6))+.5*(n1-.5));
    return max(a,b)*(.4+.6*smoothstep(.36,.6,vn(vec3(p.x*2.1+n1,p.y*4.5,p.z*2.))+.2*(n2-.5))); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px), d=hgt(p.xz)-p.y;
    vec3 lava=vec3(.128,.112,.106), sco=vec3(.165,.092,.066), tef=vec3(.245,.205,.168);
    // Contactos: piso de los volcanes, volcanes viejos (Hualca Hualca al norte) y lavas del Sabancaya.
    float hq=smoothstep(2.2,3.6,p.z), yb=4.32+.16*(n1-.5)+.05*sin(p.x*.8+1.)-.04*abs(p.x), yi=yb-.42+.14*(n1-.5), y1=mix(5.44-.105*r+.10*(n1-.5)+.03*(n2-.5),9.,hq);
    if(p.y>yb){
      if(p.y>y1){
        // Coladas gruesas del Sabancaya: de 40 a 80 m cada una.
        // Para las capas se usa la ladera sin el cráter: el cráter las corta, no las dobla.
        vec2 pl2=r>.30?p.xz:p.xz/max(r,.001)*.30; float dl=hgt(pl2)+(max(r,.30)-r)*.30-p.y;
        col=layers(-dl*.75+p.y*.25+.05*(n1-.5),.066,lava,sco,tef,p,px,bump);
        float al=smoothstep(.52,.80,fbm(p*vec3(2.8,2.2,2.8)+11.)+.32*exp(-r*2.8)+.08*(g-.5))*(1.-smoothstep(.4,1.3,r)); col=mix(col,mix(vec3(.42,.34,.20),vec3(.36,.18,.09),smoothstep(.42,.66,n2))*(.4+.8*g),al*.55);
      } else {
        // Volcanes viejos, con capas gastadas y roca aclarada por el agua caliente.
        float q=mix(p.y+.10*r,-d*.6+p.y*.4,hq); col=layers(q+.06*(n1-.5),.052,vec3(.150,.138,.134),vec3(.150,.105,.080),tef*.85,p+3.,px,bump);
        float al=smoothstep(.50,.72,fbm(p*vec3(.9,1.6,.9)+23.)+.10*(n2-.5)); col=mix(col,mix(vec3(.46,.38,.25),vec3(.42,.23,.12),smoothstep(.40,.64,n2))*(.45+.75*g),al*mix(.18,.62,hq));
        col*=mix(.80,1.,smoothstep(0.,.03+px,y1-p.y));
      }
      float w1=abs(p.x-.62-.14*(p.y-5.)+.03*vn(p*9.)), w2=abs(p.x+.95+.18*(p.y-5.)+.03*vn(p*8.+4.)); float dk=1.-smoothstep(0.,.002+px,min(w1-.008,w2-.007)); col=mix(col,vec3(.090,.084,.086)*(.6+.8*g),dk);
    } else if(p.y>yi){
      // Ignimbrita: ceniza soldada de erupciones mucho más viejas.
      float c=vn(vec3(p.x*20.,p.y*2.,p.z*20.)); col=mix(vec3(.330,.225,.175),vec3(.375,.300,.240),smoothstep(.3,.7,vn(vec3(p.y*9.+n1,1.,3.))))*(.60+.6*g)*mix(1.,.6+.7*smoothstep(.28,.42,c),clamp(1.3-px*16.,0.,1.)); bump=c-.5;
    } else {
      // Fondo: capas marinas plegadas, granito y, más abajo, roca bandeada muy vieja.
      float g1=dn(p*2.6,px), s1=vn(p*vec3(27.)), g3=vn(p*3.3+2.), lod=clamp(1.-px*14.,0.,1.);
      float w=p.y*2.6+.8*sin(p.x*.7+.6)+.30*sin(p.x*1.9+p.y)+1.4*n1+.4*n2, b1=vn(vec3(w*3.2,1.,2.)), b2=mix(.5,vn(vec3(w*13.,4.,2.)),clamp(1.4-px*12.,0.,1.)), band=b1*.6+b2*.4;
      float wg=p.y*1.3-p.x*.55+3.4*n1+1.2*n2, b3=vn(vec3(wg*3.,5.,2.))*.55+mix(.5,vn(vec3(wg*12.,7.,2.)),clamp(1.4-px*12.,0.,1.))*.45;
      vec3 sed=mix(vec3(.180,.158,.142),vec3(.300,.250,.200),smoothstep(.30,.72,band))*(.55+.65*g1), gr=mix(vec3(.235,.215,.200),vec3(.290,.235,.205),smoothstep(.42,.66,n1))*(.65+.6*g3)*mix(1.,.55+.85*s1,lod), gn=mix(vec3(.112,.102,.102),vec3(.205,.180,.164),smoothstep(.3,.72,b3))*(.6+.7*g1);
      float deep=1.-smoothstep(-3.4,.4,p.y+1.6*(n1-.5)), gi=smoothstep(.50,.53,fbm(p*vec3(.24,.20,.24)+17.)+.05*(n2-.5));
      col=mix(mix(sed,gn,deep),gr,gi); bump=mix(band-.5,(s1-.5)*.7,gi);
      float jo=joint(p,vec3(.95,.25,.12),.7,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),1.,.014); col*=1.-.48*min(1.,jo); bump-=.3*jo;
    }
    // Tapón viejo, enterrado al lado del conducto actual. En la realidad está al sur; se lo dibuja al costado para que se vea en el corte.
    float pr=.075+.02*(n2-.5)+.03*smoothstep(5.4,5.75,p.y), pl=(1.-smoothstep(pr-.01,pr+.01+px,length(vec2(p.x-.215+.05*(5.8-p.y),p.z))))*smoothstep(4.3,4.7,p.y);
    float fr=vn(p*vec3(38.,16.,38.)); col=mix(col,vec3(.330,.275,.240)*(.55+.55*g+.35*fr),pl*.95);
    return col; }`,
};
