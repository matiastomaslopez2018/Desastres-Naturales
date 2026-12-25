import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Chaitén: domo de riolita dentro de una caldera chica, sin cono. El reservorio es una lámina inclinada que baja hacia el este, y de su
 * extremo alto sale un dique casi vertical (Wicks y otros, 2011). Las profundidades son de los trabajos; las formas, esquemáticas.
 */
export const CHAITEN_MODEL: InsideModel = {
  top: 1.6, bottom: -12,
  bodies: [
    { c: [-2.6, -5.9, 0], hot: 0.8, s: [2.7, 0.24, 1.5], tilt: 45, swell: true },
    { c: [-5.75, -9.05, 0], hot: 0.5, s: [1.8, 0.14, 1.1], tilt: 45 }, { c: [-3.7, -7.75, -0.1], hot: 0.4, s: [1.2, 0.11, 0.9], tilt: 45 },
  ],
  dikes: [],
  // Debajo de -4 sigue la lámina inclinada; arriba, el dique hasta el centro de la caldera.
  pathX: {
    glsl: 'return y<-4.? -.69+(y+4.) : -.69*(1.-smoothstep(-4.8,-.6,y))/(1.-smoothstep(-4.8,-.6,-4.))+.035*sin(y*2.7)*smoothstep(-4.,-3.,y)*(1.-smoothstep(-.8,.3,y));',
    js: (y) => (y < -4 ? -0.69 + (y + 4) : (-0.69 * (1 - smooth(-4.8, -0.6, y))) / (1 - smooth(-4.8, -0.6, -4)) + 0.035 * Math.sin(y * 2.7) * smooth(-4, -3, y) * (1 - smooth(-0.8, 0.3, y))),
  },
  dome: { r: 1.7, spine: { r: 0.1, h: 0.16 }, bare: [0.072, 0.098, 0.046] },
  conduit: { bottom: -4, wide: [-1, 0.4] },
  snow: [1.45, 1.6],
  bubbles: { from: -7.6, rise: 3.6, conduit: -3.8 },
  strata: `
  // Bloques angulosos sueltos: id del bloque (0 a 1) y distancia al borde.
  vec3 clasts(vec3 p,float sc,float g,out vec2 o){
    vec2 q=p.xy*vec2(sc,sc*1.25)+.35*vec2(vn(p*sc*1.7),vn(p*sc*1.7+8.)), c=floor(q); float a=9.,b=9.,id=0.;
    for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 k=c+vec2(float(i),float(j)); float s=floor(p.z*sc); vec2 d=abs(q-k-vec2(h31(vec3(k,1.+s)),h31(vec3(k,2.+s)))); float m=max(d.x+.35*d.y,d.y+.25*d.x); if(m<a){ b=a; a=m; id=h31(vec3(k,7.+s)); } else if(m<b) b=m; }
    o=vec2(id,b-a); vec3 k=id<.5?vec3(.215,.180,.152):id<.68?vec3(.120,.110,.106):id<.9?vec3(.180,.168,.155):vec3(.145,.148,.128);
    return mix(vec3(.150,.126,.106)*(.5+.7*g),k*(.55+.85*g)*(.8+.4*fract(id*37.)),smoothstep(.02,.16,b-a)); }
  float melt(vec3 p,float n1,float n2){ float s=(p.y+4.-(p.x+.69))*.707, l=(p.x+p.y+4.69)*.707; return smoothstep(-2.6,-1.5,s-1.1*(n1-.5))*(1.-smoothstep(-.25,.25,s-.8*(n2-.5)))*(1.-smoothstep(-.9,.3,l+1.2*(n2-.5)))*(1.-smoothstep(1.4,2.7,abs(p.z)+.9*(n2-.5))); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), r=length(p.xz-vec2(.12,-.05)), bf=before(p.xz), d=bf-p.y;
    // Falla en anillo de la caldera, apenas inclinada hacia afuera en profundidad.
    float rf=1.20+.10*(.55-p.y)*.35+.05*(n2-.5), inC=1.-smoothstep(rf-.012,rf+.012,r);
    // Basamento: granodiorita moteada con bloques de esquisto verde.
    float g1=dn(p*2.6,px), g2=dn(p*3.4+9.,px), g3=vn(p*3.3+2.);
    vec3 gr=mix(vec3(.165,.158,.150),vec3(.215,.180,.155),smoothstep(.42,.66,n1))*(.65+.7*g3); gr*=(.42+1.15*g1)*mix(.42,1.10,smoothstep(.26,.40,g2))*(.88+.24*dn(p*.5,px));
    float w=p.x*2.2+p.y*1.1+4.*n1+1.4*n2, band=vn(vec3(w*3.4,1.,2.))*.6+vn(vec3(w*11.,4.,2.))*.4;
    vec3 gs=mix(vec3(.040,.058,.046),vec3(.120,.150,.112),smoothstep(.3,.72,band))*(.7+.6*n2);
    float sc=smoothstep(.53,.565,fbm(p*vec3(.42,.30,.42)+31.)+.04*(n2-.5)); col=mix(gr,gs,sc); bump=mix((g1-.5)*.8,band-.5,sc);
    float jo=joint(p,vec3(.96,.22,.1),.62,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.9,.014)+.6*joint(p+7.,vec3(.55,.83,.1),.37,.022); col*=1.-.55*min(1.,jo); bump-=.35*jo;
    // La falla que guía al magma: baja hacia el este, en la misma dirección que la lámina.
    float fs=abs((p.y+3.2-(p.x+.9))*.707+.10*(n2-.5)); col*=1.-.55*(1.-smoothstep(0.,.035+px,fs))*(1.-smoothstep(-.4,.4,p.y));
    // Afuera de la caldera: riolitas y depósitos de erupciones viejas apoyados sobre el cerro.
    float th=.19*exp(-max(0.,r-1.2)*1.5)+.022+.05*(n1-.5)*exp(-max(0.,r-1.2));
    if(inC<.5&&d<th){ col=layers(-d,.032,vec3(.215,.180,.155),vec3(.300,.250,.200),vec3(.360,.330,.290),p,px,bump); }
    if(inC>.5){
      // Relleno del colapso: bloques sueltos abajo y ceniza y pómez en capas arriba.
      float fl=.555+.05*(n2-.5), bt=-.52+.25*(n1-.5)+.12*(n2-.5);
      if(p.y>bt){
        vec2 bs; vec3 br=clasts(p,7.5,g,bs); { vec2 b3; vec3 f3=clasts(p+3.,21.,g,b3); br=mix(f3,br,smoothstep(.05,.12,bs.y)*step(.35,bs.x)); }
        vec3 ig=layers(p.y,.045,vec3(.265,.215,.175),vec3(.330,.275,.215),vec3(.400,.360,.310),p,px,bump); col=mix(br,ig,smoothstep(.02,.10,p.y-.12+.12*(n2-.5)));
        // Domo anterior a 2008: riolita vieja con bandas de flujo y su raíz.
        float q=length((p.xz-vec2(-.05,-.25))*vec2(1.,.9)), root=1.-smoothstep(.10,.15,q+.05*(n2-.5)+.10*(p.y-.3));
        float dm=max(smoothstep(fl-.012,fl+.012,p.y)*(1.-smoothstep(1.02,1.06,q+.05*n2)),root);
        float ql=length(vec2(q,(p.y-.42)*1.5))+.16*(n1-.5)+.09*(n2-.5)+.02*vn(p*17.), bd=.62*vn(vec3(ql*30.,atan(p.y-.4,q+.02)*2.,2.))+.38*vn(vec3(ql*95.,4.*q,5.)); vec3 od=mix(vec3(.085,.080,.082),vec3(.300,.265,.235),smoothstep(.32,.7,bd))*(.6+.7*g);
        od=mix(od,vec3(.29,.23,.19)*(.4+.9*dn(p*.4,px)),1.-smoothstep(.01,.045,d)); col=mix(col,od,dm); bump=mix(bump,(bd-.5)*.6,dm);
      }
    }
    col*=1.-.6*(1.-smoothstep(0.,.022+px,abs(r-rf)))*smoothstep(-2.2,-.6,p.y);
    return col;
  }`,
};
