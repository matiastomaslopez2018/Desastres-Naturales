import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Ubinas: una caldera chica en la cima, con el cráter activo hundido 200 m más. Debajo, roca empapada de agua caliente hasta unos 2 km sobre el mar y, más abajo,
 * la zona donde se junta el magma: 8-15 km bajo la cima según los cristales (Samaniego y otros, 2020), 6-14 km bajo el mar según el IGP (2026). Se dibuja entre las dos.
 * La forma de cada cuerpo, las capas y los bordes de la zona de agua son un dibujo.
 */
export const UBINAS_MODEL: InsideModel = {
  top: 5.9, bottom: -14.5,
  bodies: [
    { c: [0.2, -3.7, 0], hot: 0.75, s: [1.3, 0.26, 1.0], tilt: 3 }, { c: [0.5, -5.2, 0], hot: 0.8, s: [1.9, 0.34, 1.3], tilt: -3 }, { c: [-0.6, -7.0, 0], hot: 1, s: [2.8, 0.62, 1.8], swell: true },
    { c: [-1.4, -8.7, 0], hot: 0.8, s: [2.4, 0.38, 1.5], tilt: 4 }, { c: [-0.1, -10.3, 0], hot: 0.85, s: [2.3, 0.4, 1.5], tilt: -3 }, { c: [-1.1, -12.1, 0], hot: 0.8, s: [1.9, 0.32, 1.3] },
  ],
  dikes: [
    { y0: -5.2, y1: -3.7, dx0: 0.5, dx1: 0.3, r: 0.07 }, { y0: -7.0, y1: -5.2, dx0: -0.2, dx1: 0.1, r: 0.08 }, { y0: -7.0, y1: -3.8, dx0: -0.9, dx1: -0.3, r: 0.05 },
    { y0: -8.7, y1: -7.0, dx0: -1.3, dx1: -1.0, r: 0.07 }, { y0: -10.3, y1: -7.1, dx0: 0.6, dx1: 0.5, r: 0.07 }, { y0: -12.1, y1: -8.7, dx0: -1.4, dx1: -1.7, r: 0.07 }, { y0: -14.5, y1: -12.1, dx0: -0.8, dx1: -1.0, r: 0.08 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(3.2,4.9,y); return k*(.13*sin(y*.9+.4)+.04*sin(y*2.4));',
    js: (y) => (1 - smooth(3.2, 4.9, y)) * (0.13 * Math.sin(y * 0.9 + 0.4) + 0.04 * Math.sin(y * 2.4)),
  },
  crater: { r: 0.16, r0: 0.055, r1: 0.12, floor: 5.165, rim: 5.25 }, crust: true, paleWall: true,
  wind: [-0.85, -0.5], ashWind: true,
  conduit: { bottom: -3.6, wide: [-1.5, 3.4] },
  snow: [9, 9.1], photo: 1.1,
  bubbles: { from: -6.5, rise: 3.0, conduit: -2.0 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.75,1.2,length((p-vec3(-.5,-7.9,0.))/vec3(3.7,5.4,2.6))+.5*(n1-.5));
    return a*(.4+.6*smoothstep(.36,.6,vn(vec3(p.x*2.1+n1,p.y*4.5,p.z*2.))+.2*(n2-.5))); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px), d=hgt(p.xz)-p.y;
    vec3 lava=vec3(.128,.112,.106), sco=vec3(.165,.092,.066), tef=vec3(.245,.205,.168);
    // Contactos: piso del volcán, Ubinas I (viejo) y Ubinas II (el cono de hoy).
    float yb=4.12+.12*(n1-.5)+.04*sin(p.x*.8+1.)+.03*p.x, yi=yb-.34+.12*(n1-.5), y1=4.93-.10*r+.10*(n1-.5)+.03*(n2-.5);
    if(p.y>yb){
      if(p.y>y1){
        // Ubinas II: lavas y ceniza en capas inclinadas.
        // Para las capas se usa la ladera sin el cráter: el cráter las corta, no las dobla.
        vec2 pl2=r>.85?p.xz:p.xz/max(r,.001)*.85; float dl=hgt(pl2)+(max(r,.85)-r)*.34-p.y;
        col=layers(-dl*.75+p.y*.25+.05*(n1-.5),.050,lava,sco,tef,p,px,bump);
        float al=smoothstep(.52,.80,fbm(p*vec3(2.8,2.2,2.8)+11.)+.32*exp(-r*1.8)+.08*(g-.5))*(1.-smoothstep(.7,2.0,r)); col=mix(col,mix(vec3(.42,.34,.20),vec3(.36,.18,.09),smoothstep(.42,.66,n2))*(.4+.8*g),al*.55);
      } else {
        // Ubinas I: coladas anchas y casi planas.
        float q=p.y+.10*r; col=layers(q+.06*(n1-.5),.052,vec3(.150,.138,.134),vec3(.150,.105,.080),tef*.85,p+3.,px,bump);
        float al=smoothstep(.50,.72,fbm(p*vec3(.9,1.6,.9)+23.)+.10*(n2-.5)); col=mix(col,mix(vec3(.46,.38,.25),vec3(.42,.23,.12),smoothstep(.40,.64,n2))*(.45+.75*g),al*.18);
        col*=mix(.80,1.,smoothstep(0.,.03+px,y1-p.y));
      }
      float w1=abs(p.x-1.05-.16*(p.y-5.)+.03*vn(p*9.)), w2=abs(p.x+1.2+.18*(p.y-5.)+.03*vn(p*8.+4.)); float dk=1.-smoothstep(0.,.002+px,min(w1-.010,w2-.009)); col=mix(col,vec3(.090,.084,.086)*(.6+.8*g),dk);
    } else if(p.y>yi){
      // Ignimbrita: ceniza soldada de erupciones mucho más viejas.
      float c=vn(vec3(p.x*20.,p.y*2.,p.z*20.)); col=mix(vec3(.330,.225,.175),vec3(.375,.300,.240),smoothstep(.3,.7,vn(vec3(p.y*9.+n1,1.,3.))))*(.60+.6*g)*mix(1.,.6+.7*smoothstep(.28,.42,c),clamp(1.3-px*16.,0.,1.)); bump=c-.5;
    } else {
      // Fondo: capas marinas plegadas, granito y, más abajo, roca bandeada muy vieja.
      float g1=dn(p*2.6,px), s1=vn(p*vec3(27.)), g3=vn(p*3.3+2.), lod=clamp(1.-px*14.,0.,1.);
      float w=p.y*2.6+.8*sin(p.x*.7+.6)+.30*sin(p.x*1.9+p.y)+1.4*n1+.4*n2, b1=vn(vec3(w*3.2,1.,2.)), b2=mix(.5,vn(vec3(w*13.,4.,2.)),clamp(1.4-px*12.,0.,1.)), band=b1*.6+b2*.4;
      float wg=p.y*1.3-p.x*.55+3.4*n1+1.2*n2, b3=vn(vec3(wg*3.,5.,2.))*.55+mix(.5,vn(vec3(wg*12.,7.,2.)),clamp(1.4-px*12.,0.,1.))*.45;
      vec3 sed=mix(vec3(.180,.158,.142),vec3(.300,.250,.200),smoothstep(.30,.72,band))*(.55+.65*g1), gr=mix(vec3(.235,.215,.200),vec3(.290,.235,.205),smoothstep(.42,.66,n1))*(.65+.6*g3)*mix(1.,.55+.85*s1,lod), gn=mix(vec3(.112,.102,.102),vec3(.205,.180,.164),smoothstep(.3,.72,b3))*(.6+.7*g1);
      float deep=1.-smoothstep(-4.6,-1.2,p.y+1.6*(n1-.5)), gi=smoothstep(.50,.53,fbm(p*vec3(.24,.20,.24)+17.)+.05*(n2-.5));
      col=mix(mix(sed,gn,deep),gr,gi); bump=mix(band-.5,(s1-.5)*.7,gi);
      float jo=joint(p,vec3(.95,.25,.12),.7,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),1.,.014); col*=1.-.48*min(1.,jo); bump-=.3*jo;
    }
    // Roca empapada por agua caliente: arcilla clara arriba y grietas con minerales, sobre todo hacia el oeste y el noroeste.
    float hz=1.-smoothstep(.72,1.08,length((p-vec3(.5,3.55,0.))/vec3(3.9,1.55,3.6))+.42*(n1-.5)+.12*(n2-.5));
    float vq=fbm(p*vec3(2.6,2.6,2.6)+7.), vw=1.-smoothstep(.010,.034+px,abs(vq-.5)), cy=smoothstep(3.5,4.5,p.y+.5*(n2-.5));
    vec3 hc=mix(vec3(.150,.235,.240),vec3(.470,.410,.265),cy)*(.55+.65*g); hc=mix(hc,vec3(.40,.60,.62),vw*(.55-.35*cy));
    col=mix(col,hc,hz*(.52+.22*smoothstep(.35,.65,n2)));
    return col; }`,
};
