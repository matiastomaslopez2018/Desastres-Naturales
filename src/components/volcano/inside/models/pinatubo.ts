import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Pinatubo: montaña de domos y depósitos de erupciones viejas, sobre un arco volcánico más antiguo. Reservorio grande de dacita entre 6 y 14 km, dentro de
 * una masa de cristales que empieza a unos 5 km, y basalto que entra por abajo. La montaña de antes de 1991 y el fondo del lago son un dibujo: ver
 * scripts/pinatubo-relief.ts. Formas esquemáticas.
 */
export const PINATUBO_MODEL: InsideModel = {
  top: 2.1, bottom: -14.5,
  bodies: [
    { c: [0.1, -8.0, 0], hot: 1, s: [3.9, 1.45, 3.0], swell: true }, { c: [-2.9, -9.6, 0], hot: 0.6, s: [2.2, 0.42, 1.7], tilt: 5 }, { c: [3.0, -9.9, 0], hot: 0.6, s: [2.1, 0.38, 1.6], tilt: -5 },
    { c: [0.3, -11.6, 0], hot: 0.75, s: [3.3, 0.30, 2.4] }, { c: [-0.2, -13.2, 0], hot: 0.95, s: [2.7, 0.26, 2.0] },
  ],
  dikes: [
    { y0: -13.2, y1: -11.6, dx0: 0.5, dx1: 0.3, r: 0.09 }, { y0: -11.6, y1: -9.2, dx0: -0.5, dx1: -0.2, r: 0.09 }, { y0: -11.6, y1: -9.3, dx0: 1.2, dx1: 0.9, r: 0.07 },
    { y0: -13.2, y1: -9.8, dx0: -1.9, dx1: -2.7, r: 0.06 }, { y0: -13.2, y1: -10.1, dx0: 1.8, dx1: 2.9, r: 0.06 }, { y0: -14.5, y1: -13.2, dx0: 0.3, dx1: 0.1, r: 0.11 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-5.5,.9,y); return k*(.10+.07*sin(y*1.7));', js: (y) => (1 - smooth(-5.5, 0.9, y)) * (0.1 + 0.07 * Math.sin(y * 1.7)) },
  wind: [0.75, -0.55],
  epochs: { cone: true, lake: true, fill: [0.79, 0.922] },
  conduit: { bottom: -6.9, wide: [-6.9, -2.4] },
  snow: [5, 6], photo: 1.4,
  bubbles: { from: -13, rise: 6.5, conduit: -6.6 },
  strata: `
  // Masa de cristales con algo de líquido alrededor del reservorio.
  float melt(vec3 p,float n1,float n2){ return 1.-smoothstep(.70,1.14,length((p-vec3(0.,-9.2,0.))/vec3(6.6,4.4,5.2))+.5*(n1-.5)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz); vec3 q=relief(p.xz);
    if(p.y>q.b+.002&&uEpoch>1.){
      // Agua del lago: más oscura hacia el fondo.
      float h=hgt(p.xz), d=h-p.y; col=mix(vec3(.030,.120,.125),vec3(.006,.034,.048),smoothstep(0.,.11,d))*(.92+.16*fbm(vec3(p.x*6.,p.y*30.+uTime*.06,p.z*6.))); return col; }
    float sk=min(uEpoch,1.), fx=p.x>0.?1.18-.10*p.y:-(1.12-.10*p.y), dF=(p.x>0.?fx-p.x:p.x-fx)+.03*(vn(p*5.)-.5), in1=smoothstep(-.01,.01,dF)*smoothstep(-6.6,-5.6,p.y);
    float y=p.y+.62*sk*in1*smoothstep(-6.,-1.5,p.y), yb=-.62+.26*(n1-.5)+.14*sin(p.x*.7+1.)+.05*(n2-.5);
    if(y>yb){
      float dc=q.g-y, ap=smoothstep(1.0,2.0,r+.35*(n1-.5)+.45*max(0.,.6-y)), L=-dc*.8+.35*y+.12*(n1-.5);
      // Faldas: ceniza y pómez de erupciones viejas, con capas de barro volcánico (lahares) llenas de bloques.
      vec3 ap1=layers(L,.072,vec3(.205,.180,.155),vec3(.150,.118,.096),vec3(.385,.345,.285),p,px,bump);
      float bl=smoothstep(.60,.66,vn(p*vec3(26.,30.,26.)))*smoothstep(.45,.6,vn(vec3(p.x*.8,L*9.,3.)))*clamp(1.3-px*30.,0.,1.); ap1=mix(ap1,vec3(.150,.140,.135)*(.6+.8*g),bl*.8);
      // Núcleo: domos de lava encimados, macizos y con grietas.
      float dv=vn(vec3(p.x*1.5+3.,y*1.7,p.z*1.5)), ed=1.-smoothstep(0.,.045,abs(dv-.5)), fo=vn(vec3((p.x+.5*dv)*9.,(y+1.2*dv)*13.,2.)); vec3 dm=mix(vec3(.180,.166,.160),vec3(.290,.262,.240),smoothstep(.3,.7,dv*.6+fo*.4))*(.55+.8*g);
      dm=mix(dm,vec3(.155,.105,.080)*(.5+.9*g2),ed*.75); dm*=1.-.35*joint(p,vec3(.9,.35,.2),.17,.012);
      col=mix(dm,ap1,ap); bump=mix((fo-.5)*.4,bump,ap);
      // Relleno del pozo: bloques sueltos de la montaña caída.
      float dp=q.b-p.y, br=in1*sk*(1.-smoothstep(.34,.66,dp+.25*(n1-.5))); if(br>.01){ vec3 pw=p+.05*vec3(vn(p*15.),vn(p*15.+9.),0.)+.016*vec3(vn(p*48.),vn(p*48.+5.),0.); float v1=fbm(pw*vec3(9.,11.,9.)), v2=fbm(pw*26.+4.); vec3 bc=mix(vec3(.150,.130,.118),vec3(.350,.315,.275),smoothstep(.38,.62,v1))*mix(.4,1.15,smoothstep(.25,.48,v2))*(.5+.8*g); col=mix(col,bc,br); bump=mix(bump,v2-.5,br); }
    } else {
      // Roca vieja: volcánicas y gabros del arco y del fondo oceánico levantado, oscuros y fracturados.
      float w=y*1.5+.6*sin(p.x*.4+.5)+.9*n1, bd=vn(vec3(p.x*.35,w*2.4,1.)), sp=mix(smoothstep(.45,.62,vn(p*46.)),.5,clamp(px*70.-.15,0.,1.)), pt=smoothstep(.40,.62,fbm(vec3(p.x*.4+4.,p.y*.36,p.z*.4)));
      vec3 vo=mix(vec3(.098,.108,.100),vec3(.165,.158,.140),smoothstep(.3,.7,bd))*(.55+.8*g), ga=mix(vec3(.088,.090,.094),vec3(.225,.218,.210),sp)*(.55+.75*g2); col=mix(vo,ga,pt);
      float jo=joint(p,vec3(.94,.28,.15),.55,.016)+.7*joint(p+3.,vec3(-.5,.85,.1),.8,.013); col*=1.-.42*min(1.,jo); bump=(bd-.5)*.4-.3*jo;
      col=mix(col,vec3(.175,.120,.098)*(.55+.8*g),(1.-smoothstep(1.02,1.35,length((p-vec3(0.,-9.2,0.))/vec3(6.6,4.4,5.2))+.3*(n2-.5)))*.45);
    }
    // Agua caliente alrededor del conducto: roca blanqueada y teñida.
    float al=smoothstep(.62,.92,fbm(p*vec3(3.4,2.1,3.4)+11.)+.36*exp(-r*r*1.1))*(1.-smoothstep(1.4,2.3,r))*smoothstep(-3.6,-1.8,p.y)*(1.-smoothstep(.7,1.4,p.y)); col=mix(col,mix(vec3(.37,.32,.22),vec3(.29,.185,.12),smoothstep(.42,.66,n2))*(.4+.8*g),al*.6);
    float fz=(1.-smoothstep(.004,.012+px,abs(dF)))*smoothstep(-6.,-4.6,p.y)*(1.-smoothstep(q.b-.02,q.b,p.y))*smoothstep(.02,.3,sk); col=mix(col,vec3(.055,.048,.045)*(.5+g),fz*.85);
    return col;
  }`,
};
