import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Lanín: cono grande con la cima tapada por un domo. Depósito con muchos cristales a 6,5-15 km de hondo (Morgan y otros, 2024), en el que se mete basalto que viene de más abajo.
 * Con `ventX` el conducto se desvía hacia el flanco oeste, donde salieron los basaltos a unos 3.000 m de altura (Lara y otros, 2004).
 * El hombro a 2.600 m sería el borde de un hundimiento viejo de la cima. La forma de cada cuerpo, los contactos y las capas son un dibujo.
 */
export const LANIN_MODEL: InsideModel = {
  top: 3.75, bottom: -14,
  bodies: [
    { c: [0.1, -6.0, 0], hot: 0.6, s: [1.9, 0.5, 1.5], swell: true }, { c: [-0.7, -7.6, 0], hot: 0.75, s: [1.9, 0.3, 1.5], tilt: 4 }, { c: [0.8, -8.9, 0], hot: 0.8, s: [2.2, 0.32, 1.6], tilt: -4 },
    { c: [-0.2, -10.6, 0], hot: 0.9, s: [2.5, 0.42, 1.8], swell: true }, { c: [0.5, -12.4, 0], hot: 1, s: [2.1, 0.36, 1.6], tilt: 3 },
  ],
  dikes: [
    { y0: -7.6, y1: -6.1, dx0: -0.5, dx1: -0.2, r: 0.06 }, { y0: -8.9, y1: -6.3, dx0: 1.0, dx1: 0.6, r: 0.06 }, { y0: -10.6, y1: -7.7, dx0: -1.1, dx1: -1.0, r: 0.06 },
    { y0: -10.5, y1: -9.0, dx0: 0.6, dx1: 0.8, r: 0.07 }, { y0: -12.4, y1: -10.7, dx0: 0.1, dx1: -0.2, r: 0.08 }, { y0: -14, y1: -12.5, dx0: 0.9, dx1: 0.6, r: 0.1 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(1.2,2.6,y); return k*(.09*sin(y*.9+.4)+.03*sin(y*2.5));',
    js: (y) => (1 - smooth(1.2, 2.6, y)) * (0.09 * Math.sin(y * 0.9 + 0.4) + 0.03 * Math.sin(y * 2.5)),
  },
  shift: [0.2, 2.75],
  wind: [-0.9, -0.3],
  conduit: { bottom: -5.6, wide: [-5.6, -2.5] },
  snow: [9, 9.1], photo: 1.3,
  bubbles: { from: -12, rise: 9, conduit: -5 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.7,1.2,length((p-vec3(.05,-9.2,0.))/vec3(3.5,4.4,2.8))+.5*(n1-.5));
    return a*(.45+.55*smoothstep(.36,.6,vn(vec3(p.x*2.1+n1,p.y*4.5,p.z*2.))+.2*(n2-.5))); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px), g2=dn(p*3.1+7.,px), d=hgt(p.xz)-p.y;
    vec3 lava=vec3(.074,.068,.068), sco=vec3(.150,.072,.050), tef=vec3(.205,.178,.145), dac=vec3(.255,.225,.200);
    // Contactos: roca vieja (sube en el borde este), volcán viejo, base del cono, cono y relleno del hundimiento de la cima.
    float yb=1.02+.20*(n1-.5)+.05*sin(p.x*.9)+1.6*smoothstep(-5.0,-6.1,p.x);
    float y1=yb+.30*smoothstep(.3,1.1,p.x)*smoothstep(5.4,4.2,p.x)+.02*(n2-.5), y2=1.52-.07*r+.08*(n1-.5)+.02*(n2-.5);
    float yc=mix(2.05,2.62,smoothstep(.55,1.78,r))+.05*(n1-.5);
    if(p.y>yb){
      if(p.y<y1){
        // Dacita del volcán viejo, partida en columnas.
        float c=vn(vec3(p.x*26.,p.y*2.2,p.z*26.)); col=dac*(.62+.6*g)*mix(1.,.55+.8*smoothstep(.30,.42,c),clamp(1.3-px*18.,0.,1.)); bump=c-.5;
      } else if(p.y<y2){
        // Base del cono: capas casi planas de lava, ceniza y barro.
        col=layers(p.y+.05*r+.04*(n1-.5),.055,vec3(.098,.090,.086),tef,dac*.8,p+5.,px,bump);
        float bl=smoothstep(.60,.70,vn(p*vec3(26.,30.,26.))); col=mix(col,vec3(.085,.078,.075)*(.6+.7*g),bl*.45*step(.5,vn(vec3(p.y*9.,1.,2.))));
      } else if(r<1.80&&p.y>yc){
        // Lava posterior al hundimiento de la cima.
        col=layers(-d,.036,lava*.9,sco*.9,dac*.75,p+2.,px,bump);
      } else {
        col=layers(-d*1.0+.03*(n1-.5),.050,lava*1.15,sco,tef,p,px,bump);
        float w1=abs(p.x+.75-.28*(p.y-1.6)+.03*vn(p*9.)), w2=abs(p.x-.62+.10*(p.y-1.6)+.03*vn(p*8.+4.)); float dk=1.-smoothstep(0.,.002+px,min(w1-.007,w2-.006)); col=mix(col,vec3(.100,.096,.100)*(.6+.8*g),dk);
      }
      if(r<1.95&&p.y>1.9){ float e=1.-smoothstep(.008,.022+px,abs(p.y-yc)); col=mix(col,vec3(.30,.235,.175)*(.5+.8*g),e*step(r,1.80)*.85); }
    } else {
      // Fondo: granito y roca bandeada muy vieja (gneis). Dibujo.
      float lod=clamp(1.-px*14.,0.,1.), s1=vn(p*vec3(27.)), s2=vn(p*vec3(62.)+9.), g3=vn(p*3.3+2.);
      vec3 gr=mix(vec3(.225,.210,.198),vec3(.285,.235,.205),smoothstep(.42,.66,n1))*(.65+.6*g3)*mix(1.,(.5+.95*s1)*(s2<.33?.5:1.08),lod);
      float w=p.y*2.0-p.x*.6+3.0*n1+n2, b1=vn(vec3(w*2.8,1.,2.)), b2=mix(.5,vn(vec3(w*11.,4.,2.)),clamp(1.4-px*12.,0.,1.)); vec3 mt=mix(vec3(.090,.086,.086),vec3(.245,.220,.195),smoothstep(.3,.7,b1*.6+b2*.4))*(.6+.7*g);
      float mi=smoothstep(.49,.52,fbm(p*vec3(.17,.20,.17)+31.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((s1-.5)*.7,b2-.5,mi);
      float od=min(abs(p.x*.96+p.y*.16+.4*(n1-.5)+3.9)-.04,abs(p.x*.97-p.y*.12+.4*(n1-.5)-4.3)-.05); col=mix(col,vec3(.066,.062,.064)*(.7+.6*g),1.-smoothstep(0.,.012+px,od));
      float jo=joint(p,vec3(.95,.25,.12),.7,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),1.,.014); col*=1.-.48*min(1.,jo); bump-=.3*jo;
    }
    // Domo de la cima y su tapón: lava espesa ya fría.
    float pr=.10+.16*smoothstep(3.35,3.66,p.y)+.02*(n2-.5); float pl=(1.-smoothstep(pr-.012,pr+.012+px,length(vec2(p.x-pathX(p.y)*step(9.,p.y),p.z))))*smoothstep(1.5,1.9,p.y);
    float fr=vn(p*vec3(38.,16.,38.)); col=mix(col,vec3(.330,.290,.262)*(.55+.55*g+.35*fr),pl*.95);
    return col; }`,
};
