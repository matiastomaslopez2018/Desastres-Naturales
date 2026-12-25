import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Krakatau y Anak Krakatau. El bloque está girado: x va hacia el suroeste y z hacia el noroeste (ver scripts/krakatau-relief.ts), y se ve desde el
 * noroeste. Magma en bolsas chicas entre 3 y 7 km y entre 7 y 12 km (Dahren y otros, 2012); la zona de 23 a 28 km queda debajo del bloque.
 * Capas del subsuelo: sedimentos hasta unos 4 km, granito hasta unos 9 y roca más densa debajo. Formas esquemáticas.
 */
export const KRAKATAU_MODEL: InsideModel = {
  top: 1.0, bottom: -13,
  bodies: [
    { c: [0.15, -4.1, 0], hot: 0.95, s: [0.85, 0.2, 0.7], swell: true }, { c: [-0.75, -5.2, 0], hot: 0.65, s: [0.8, 0.15, 0.7], tilt: 3 }, { c: [0.7, -6.1, 0], hot: 0.7, s: [1.0, 0.17, 0.8], tilt: -4 },
    { c: [0.2, -8.3, 0], hot: 1, s: [2.1, 0.36, 1.7], swell: true }, { c: [-2.3, -9.3, 0], hot: 0.6, s: [2.0, 0.18, 1.6], tilt: 3 }, { c: [2.6, -9.6, 0], hot: 0.65, s: [2.2, 0.2, 1.7], tilt: -3 }, { c: [0.1, -10.9, 0], hot: 0.75, s: [2.8, 0.24, 2.0] },
  ],
  dikes: [
    { y0: -5.2, y1: -4.1, dx0: -0.7, dx1: -0.1, r: 0.045 }, { y0: -6.1, y1: -4.1, dx0: 0.55, dx1: 0.25, r: 0.05 }, { y0: -8.2, y1: -6.1, dx0: 0.35, dx1: 0.6, r: 0.06 }, { y0: -8.3, y1: -5.2, dx0: -0.5, dx1: -0.8, r: 0.05 },
    { y0: -10.8, y1: -8.4, dx0: 0.3, dx1: 0.2, r: 0.075 }, { y0: -10.8, y1: -9.4, dx0: -1.1, dx1: -1.9, r: 0.05 }, { y0: -10.8, y1: -9.7, dx0: 1.2, dx1: 2.0, r: 0.05 }, { y0: -13, y1: -10.9, dx0: 0.6, dx1: 0.1, r: 0.09 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-2.2,-.1,y); return .04+k*(.10+.05*sin(y*2.3));', js: (y) => 0.04 + (1 - smooth(-2.2, -0.1, y)) * (0.1 + 0.05 * Math.sin(y * 2.3)) },
  wind: [0.75, 0.55],
  frames: { run: 3.1, grow: 0.62 },
  conduit: { bottom: -4.05, wide: [-4.05, -1.2] },
  snow: [5, 6], photo: 1.55,
  bubbles: { from: -10.7, rise: 6.4, conduit: -4.0 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.62,1.12,length((p-vec3(.1,-9.5,0.))/vec3(6.2,2.5,4.8))+.5*(n1-.5)), b=1.-smoothstep(.7,1.5,length((p-vec3(0.,-5.1,0.))/vec3(1.9,1.7,1.5))+.8*(n2-.5));
    return max(a,b*.6); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz), e=uEpoch; vec4 q=rel4(p.xz);
    vec3 lava=vec3(.105,.100,.103), sco=vec3(.165,.090,.062), tef=vec3(.235,.205,.168);
    float ctr=1.-smoothstep(1.7,2.0,r), y1=q.g;
    if(p.y>y1+.003&&e>1.&&ctr>.5){
      if(e>=3.&&p.y>q.a+.003&&p.x>-.55){
        // Lo que volvió a armar la isla: ceniza fina y bloques de las explosiones con agua de mar.
        float L=p.y+.42*abs(r-.10)+.02*(n1-.5), b1=vn(vec3(L*90.,p.x*2.,1.)), b2=mix(.5,vn(vec3(L*330.,p.x*4.,4.)),clamp(1.5-px*160.,0.,1.)); col=mix(vec3(.150,.135,.125),vec3(.330,.295,.255),smoothstep(.3,.7,b1*.6+b2*.4))*(.5+.85*g); bump=(b2-.5)*.4;
      } else {
        // Anak Krakatau: toba de los primeros años abajo y, encima, escoria y coladas que caen hacia afuera.
        float rr=max(r,.05), L=p.y+.58*rr+.02*(n1-.5), tuf=.135-.30*abs(rr-.48)+.03*(n2-.5); col=layers(L,.026,lava,sco,tef*.62,p,px,bump);
        float b1=vn(vec3((p.y+.30*abs(rr-.48))*70.+2.*n2,p.x*2.,3.)); vec3 tu=mix(vec3(.235,.190,.110),vec3(.350,.300,.205),smoothstep(.3,.7,b1))*(.5+.8*g); col=mix(col,tu,smoothstep(-.006,.006,tuf-p.y)); 
        // Roca ablandada por el agua caliente alrededor del conducto.
        float al=(1.-smoothstep(.05,.42,abs(p.x-.03)+.35*(n2-.5)))*smoothstep(.40,.62,fbm(p*vec3(9.,6.,9.)+2.)); col=mix(col,mix(vec3(.42,.27,.10),vec3(.36,.33,.27),n2)*(.5+.8*g),al*.55);
      }
    } else if(p.y>-.95+.16*(n1-.5)*2.+.05*sin(p.x*1.3)){
      // Islas viejas: coladas de andesita y tobas claras en capas casi horizontales.
      float sl=e<1.?mix(q.r,q.g,e)-q.g:0., L=p.y+.03*sin(p.x*.8+1.)+.10*n1+max(0.,sl)*.25; col=layers(L,.058,lava*1.18,sco*.85,tef*1.05,p,px,bump);
      float wb=vn(vec3(L*11.,2.,7.)); col=mix(col,vec3(.43,.385,.32)*(.5+.75*dn(p*2.,px)),smoothstep(.66,.74,wb)*.75);
    } else {
      float yg=-3.95+.35*(n1-.5)+.12*sin(p.x*.7), yd=-8.9+.6*(n1-.5);
      if(p.y>yg){
        // Arenas, arcillas y tobas del fondo del mar.
        float y=p.y+.10*sin(p.x*.5+.6)+.12*n1, bd=vn(vec3(p.x*.4,y*9.,1.)), b2=mix(.5,vn(vec3(p.x*1.2,y*38.,4.)),clamp(1.4-px*10.,0.,1.)); col=mix(vec3(.165,.150,.125),vec3(.345,.300,.230),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g); col=mix(col,vec3(.120,.135,.135)*(.55+.8*g),smoothstep(.60,.72,vn(vec3(3.,y*4.3,p.x*.2)))*.8); bump=(b2-.5)*.45;
        // Fallas normales: la corteza del estrecho se estira.
        for(int i=0;i<4;i++){ float k=float(i), fx=abs(p.x-(-5.6+3.6*k)-.42*(p.y+1.)*(i<2?-1.:1.)+.05*(n2-.5)); col=mix(col,vec3(.05,.045,.045),(1.-smoothstep(.004,.010+px,fx))*.7); }
      } else {
        // Granito y, más abajo, diorita y gabro.
        float sp=vn(p*vec3(60.)), sp2=vn(p*vec3(24.)+4.); vec3 gr=mix(vec3(.175,.160,.155),vec3(.340,.300,.270),smoothstep(.35,.65,sp*.6+sp2*.4))*(.55+.75*g2), gb=mix(vec3(.050,.052,.056),vec3(.165,.160,.150),smoothstep(.35,.7,sp*.5+.5*vn(vec3(p.x*.7,p.y*6.+2.*n1,p.z))))*(.6+.7*g2);
        col=mix(gb,gr,smoothstep(yd-.25,yd+.25,p.y+.5*(n2-.5))); float jo=joint(p,vec3(.93,.3,.15),.5,.018); col*=1.-.35*jo; }
    }
    // Embudo de la caldera: bloques y pómez que cayeron adentro en 1883.
    vec2 cf=p.xz-vec2(1.55,.25); float rc=length(cf), dp=q.g-p.y, fun=1.95*(1.-smoothstep(.15,2.75,rc))+.12, fill=smoothstep(-.03,.03,fun-dp+.14*(n2-.5))*step(p.y,q.g+.003)*(1.-smoothstep(2.5,2.9,rc))*smoothstep(.35,1.,e);
    if(fill>.01){ float v1=vn(p*vec3(7.,9.,7.)), v2=vn(p*24.+4.), lay=vn(vec3((dp+.10*n1)*16.,p.x*.6,2.)); vec3 bc=mix(vec3(.170,.145,.125),vec3(.440,.395,.335),smoothstep(.30,.70,v1*.35+lay*.40+.25*n2))*mix(.72,1.10,smoothstep(.22,.62,fbm(p*vec3(13.,19.,13.)+5.)))*mix(.80,1.05,smoothstep(.30,.42,v2))*(.5+.8*g); col=mix(col,bc,fill); bump=mix(bump,v2-.5,fill); }
    // Superficie por la que se deslizó la ladera en 2018.
    float on=smoothstep(1.85,2.,e)*(1.-smoothstep(3.6,4.,e)), mis=smoothstep(.004,.02,q.b-q.a); col=mix(col,vec3(.62,.20,.05),(1.-smoothstep(.0022,.0055+px,abs(p.y-q.a)))*on*mis*step(e,2.02)*.9);
    return col; }`,
};
