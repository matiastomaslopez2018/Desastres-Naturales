import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Cordón Caulle: fosa con fisuras, sin cono. Riolita casi sin cristales a unos 4,5 km bajo el suelo, encima de una masa de cristales con algo de
 * líquido (Winslow y otros, 2022). La intrusión de 2011 usa el levantamiento medido: su espesor en cada punto es lo que subió el terreno.
 * Formas y espesores de capas, esquemáticos.
 */
export const CORDON_CAULLE_MODEL: InsideModel = {
  top: 2.4, bottom: -12,
  bodies: [
    { c: [0.2, -3.2, 0], hot: 1, s: [3.3, 0.3, 2.6], swell: true }, { c: [-2.4, -3.62, 0], hot: 0.55, s: [2.0, 0.12, 1.6], tilt: 3 },
    { c: [1.5, -7.3, 0], hot: 0.55, s: [2.1, 0.16, 1.6], tilt: 3 }, { c: [-1.7, -8.6, 0], hot: 0.65, s: [2.4, 0.19, 1.8], tilt: -4 }, { c: [0.4, -10.3, 0], hot: 0.8, s: [3.0, 0.24, 2.2] },
  ],
  dikes: [
    { y0: -10.2, y1: -3.3, dx0: 0, dx1: 0, r: 0.05 }, { y0: -10.2, y1: -8.7, dx0: -0.5, dx1: -1.3, r: 0.06 }, { y0: -10.2, y1: -7.4, dx0: 0.8, dx1: 1.4, r: 0.055 },
    { y0: -7.2, y1: -4.6, dx0: 1.6, dx1: 1.1, r: 0.04 }, { y0: -12, y1: -10.4, dx0: 0.7, dx1: 0.3, r: 0.08 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-2.8,1.1,y); return k*(.16+.06*sin(y*2.3));', js: (y) => (1 - smooth(-2.8, 1.1, y)) * (0.16 + 0.06 * Math.sin(y * 2.3)) },
  wind: [-1.75, -0.55],
  epochs: { lava: { r: 3.05, ground: [-3.4, 0] } },
  conduit: { bottom: -3.1, wide: [-3.1, -1.4] },
  snow: [5, 6], photo: 1.35, ember: true,
  bubbles: { from: -9.8, rise: 6.0, conduit: -2.9 },
  strata: `
  // Masa de cristales con algo de líquido, ancha y chata, debajo de la riolita.
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.72,1.12,length((p-vec3(.1,-5.6,0.))/vec3(5.4,2.35,4.2))+.55*(n1-.5)); return a*(.55+.45*smoothstep(-7.5,-4.,p.y))*(.72+.56*n2); }
  // Lo que subió el suelo en 2011 en este punto (x) y a qué altura quedó la base de la intrusión (y).
  vec2 sill(vec2 p){ vec3 q=relief(p); float u=max(0.,q.b-q.g-.014)*min(uEpoch,1.); return vec2(u,1.235+min(0.,p.x)*.115); }
  // Brillo propio: la intrusión de 2011 y el centro de la colada mientras avanza.
  vec3 ember(vec3 p,float n1,float n2){
    vec2 s=sill(p.xz); vec3 q=relief(p.xz); float e=0.;
    if(p.y>s.y&&p.y<s.y+s.x){ float b=min(p.y-s.y,s.y+s.x-p.y); e=smoothstep(.004,.034,b+.012*(n2-.5))*(uEpoch>1.?mix(1.,.62,uEpoch-1.):1.); }
    else if(uEpoch>1.&&p.y>q.b){ float b=min(p.y-q.b,hgt(p.xz)-p.y); e=smoothstep(.006,.018,b+.006*(n2-.5))*.9*(1.-smoothstep(1.9,2.,uEpoch)); }
    float f=fbm(vec3((p.x+uTime*.010)*9.,p.y*34.+1.5*n1,p.z*9.));
    return e*mix(vec3(.16,.010,.001),vec3(1.9,.38,.038),smoothstep(.30,.76,f+.12*e))*(.25+.85*uPulse); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px);
    vec3 q=relief(p.xz); vec2 sl=sill(p.xz); float h=hgt(p.xz), d=h-p.y;
    vec3 lava=vec3(.128,.124,.126), sco=vec3(.150,.108,.090), pum=vec3(.375,.335,.280);
    if(uEpoch>1.&&p.y>q.b+.0015){
      // Colada de 2011: obsidiana con bandas de flujo, bloques sueltos arriba, abajo y en los bordes.
      float bd=vn(vec3(p.x*7.,(p.y-q.b+.012*n2)*210.,p.z*7.)), bd2=vn(vec3(p.x*24.,(p.y-q.b+.012*n2)*640.,2.));
      vec3 ob=mix(vec3(.030,.030,.034),vec3(.165,.150,.145),smoothstep(.35,.72,bd*.7+bd2*.3))*(.6+.8*g), blk=mix(vec3(.070,.062,.060),vec3(.170,.115,.090),smoothstep(.4,.7,vn(p*60.)))*(.35+1.1*g)*mix(.5,1.,smoothstep(.2,.45,vn(p*170.)));
      float sk=max(1.-smoothstep(.004,.012,d+.006*(vn(p*90.)-.5)),1.-smoothstep(.002,.007,p.y-q.b)); col=mix(ob,blk,sk); bump=mix((bd2-.5)*.5,g-.5,sk);
    } else if(p.y>sl.y&&p.y<sl.y+sl.x){
      // Intrusión de 2011: riolita vidriosa, con el borde enfriado contra la roca.
      float t=(p.y-sl.y)/max(sl.x,.001), bd=vn(vec3(p.x*5.,(p.y+.03*n2)*120.,p.z*5.)); col=mix(vec3(.085,.074,.074),vec3(.235,.200,.180),smoothstep(.3,.7,bd))*(.6+.7*g); bump=(bd-.5)*.4;
    } else {
    // Lo que está encima de la intrusión subió con ella; las capas se cuentan desde su lugar original.
    float y=p.y-sl.x*step(sl.y,p.y);
    // Fosa: dos fallas que bajan el bloque del medio.
    float y0=y, fw=3.35-.40*(1.2-y), fe=-(2.95-.42*(1.2-y)), dF=min(fw-p.x,p.x-fe)+.03*(vn(p*5.)-.5), in1=smoothstep(-.008,.008,dF)*smoothstep(-3.0,-1.6,p.y); y+=.30*in1;
    float yb=-.35+.34*(n1-.5)+.12*sin(p.x*.8+1.)+.04*(n2-.5);
    if(y>yb){
      float L=y+.10*sin(p.x*.6+.4)+.09*(n1-.5), up=smoothstep(.55,1.25,y);
      col=layers(L,.075,mix(vec3(.082,.080,.080),vec3(.098,.092,.090),up),sco,mix(vec3(.215,.185,.150),pum*.8,up),p,px,bump);
      // Pómez de erupciones viejas, clara, intercalada cerca de la superficie.
      float dg=q.g-y0, e1=1.-smoothstep(.006,.010+px,abs(dg-.052-.02*n2)), e2=1.-smoothstep(.009,.013+px,abs(dg-.135-.03*n1)), top=1.-smoothstep(.012,.020+px,dg+.008*(n2-.5));
      float pz=max(max(e1*.85,e2*.7),top); col=mix(col,pum*(.55+.75*dn(p*2.,px))*(.82+.3*vn(vec3(p.x*5.,dg*260.,1.))),pz); bump=mix(bump,(g-.5)*.5,pz);
    } else {
      // Roca vieja debajo del volcán: granito y rocas volcánicas antiguas con diaclasas.
      float sp=mix(smoothstep(.45,.62,vn(p*vec3(52.))),.5,clamp(px*70.-.15,0.,1.)), pt=smoothstep(.42,.60,fbm(vec3(p.x*.45+2.,p.y*.38+.3*n1,p.z*.4)));
      vec3 gr=mix(vec3(.155,.146,.140),vec3(.250,.226,.208),sp)*(.55+.75*g2), od=mix(vec3(.112,.118,.112),vec3(.168,.156,.138),vn(vec3(p.x*.7,(p.y+.3*n1)*7.,1.)))*(.55+.8*g);
      col=mix(od,gr,pt); float jo=joint(p,vec3(.93,.3,.15),.40,.016); col*=1.-.35*jo; bump=(sp-.5)*.3-.3*jo;
      col=mix(col,vec3(.120,.112,.118)*(.55+.8*g),smoothstep(-6.8,-9.6,p.y+1.2*(n1-.5))*.8);
    }
    // Las dos fallas y la roca aclarada por el vapor, alrededor de la boca y sobre la intrusión.
    float fl=(1.-smoothstep(.004,.012+px,abs(dF)))*smoothstep(-3.0,-1.6,p.y); col=mix(col,vec3(.045,.040,.040),fl*.8);
    float rv=abs(p.x-pathX(p.y)), al=smoothstep(.50,.72,fbm(p*vec3(6.,4.,6.)+6.)+.22*exp(-rv*3.5))*smoothstep(-1.4,.3,p.y)*exp(-rv*1.1); col=mix(col,mix(vec3(.40,.32,.18),vec3(.37,.34,.29),n2)*(.5+.8*g),al*.6);
    }
    return col;
  }`,
};
