import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Puracé: cono chico sobre los restos de otros dos (Pre-Puracé y Chagartón), dentro de la caldera de Paletará (Ponce y otros, 2024). La zona de alimentación de magma,
 * al sudoeste del cráter y hasta unos 6 km de profundidad, sale de Alpala y otros (2018); más abajo no se conoce la profundidad y el dique sigue hasta el borde.
 * Las grietas con gas están a 0,3-0,9 km del cráter. Formas, contactos, capas y colores: esquemáticos.
 */
export const PURACE_MODEL: InsideModel = {
  top: 5.1, bottom: -4.6,
  bodies: [
    { c: [0.55, -1.05, 0], hot: 1, s: [1.15, 0.34, 0.9], tilt: 6 }, { c: [0.1, -0.2, 0], hot: 0.8, s: [0.6, 0.12, 0.5], tilt: -8 }, { c: [0.7, 0.75, 0], hot: 0.7, s: [0.42, 0.09, 0.4], tilt: 10 },
  ],
  dikes: [{ y0: -4.6, y1: -1.2, dx0: 0.9, dx1: 0.55, r: 0.06 }, { y0: -0.9, y1: -0.2, dx0: 0.4, dx1: 0.1, r: 0.045 }, { y0: -0.15, y1: 0.75, dx0: 0.3, dx1: 0.55, r: 0.04 }],
  pathX: { glsl: 'float k=1.-smoothstep(2.4,4.1,y); return k*(.22+.09*sin(y*1.1+.6)+.04*sin(y*2.7));', js: (y) => (1 - smooth(2.4, 4.1, y)) * (0.22 + 0.09 * Math.sin(y * 1.1 + 0.6) + 0.04 * Math.sin(y * 2.7)) },
  wind: [0.8, 0.6], ashWind: true,
  conduit: { bottom: -0.9, wide: [-0.7, 1.6] },
  snow: [5.6, 5.9], photo: 1.9,
  bubbles: { from: -1, rise: 2.6, conduit: 0.2 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.85,1.45,length((p-vec3(.45,-.75,0.))/vec3(1.6,1.0,1.3))+.6*(n1-.5)), b=.55*(1.-smoothstep(.6,1.4,length((p-vec3(-.75,-.55,0.))/vec3(.55,.95,.6))+.6*(n2-.5)));
    return max(a,b); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz);
    vec3 lava=vec3(.118,.112,.114), sco=vec3(.165,.095,.070), tef=vec3(.255,.240,.225);
    // Contactos: cono de hoy, Pre-Puracé, Chagartón (con su pozo relleno al oeste), ignimbritas de Paletará y rocas metamórficas de la cordillera.
    float w0=.10*(n1-.5)+.04*(n2-.5);
    float ya=4.02-.07*r+w0-1.5*exp(-r*r/.035);
    float yb=3.42+.05*p.x+w0-1.1*exp(-pow((p.x+.5)/.55,2.)), inB=smoothstep(-3.7,-3.3,p.x+n1*.3)*(1.-smoothstep(1.35,1.75,p.x+.45*(p.y-3.8)+.1*n1));
    float yc=2.42+w0*1.4, yd=1.62+.22*(n1-.5)+.05*sin(p.x*.8), yg=-2.5+.9*(n1-.5)+.25*sin(p.x*.6);
    if(r<1.75&&p.y>ya){
      vec2 pl=r>.27?p.xz:p.xz/max(r,.001)*.27; float dl=hgt(pl)+(max(r,.27)-r)*.6-p.y; col=layers(-dl,.034,lava*.95,sco,tef,p,px,bump);
    } else if(p.y>yb&&inB>.5){
      // Pre-Puracé: coladas y ceniza endurecida, más pardas y gastadas.
      float L=p.y+.17*abs(p.x+.6)+.05*n1; col=layers(L,.07,vec3(.165,.140,.122),vec3(.205,.135,.090),vec3(.275,.225,.170),p,px,bump);
    } else if(p.y>yc){
      float pit=smoothstep(1.3,1.6,p.x+.35*(p.y-3.4))*(1.-smoothstep(3.55,3.85,p.x-.4*(p.y-3.4)+.1*n1))*smoothstep(3.0,3.12,p.y+w0);
      // Relleno del pozo de Chagartón, y sus lavas macizas con columnas.
      vec3 fil=layers(p.y+.03*n1,.045,vec3(.215,.195,.170),vec3(.245,.190,.135),vec3(.320,.290,.240),p,px,bump); float b0=bump;
      float L=p.y+.07*abs(p.x-2.6)+.05*n1; vec3 cha=layers(L,.075,vec3(.130,.136,.146),vec3(.150,.140,.138),vec3(.205,.200,.196),p,px,bump); cha*=1.-.38*joint(p,vec3(.99,.10,.1),.13,.012);
      col=mix(cha,fil,step(.5,pit)); bump=mix(bump,b0,step(.5,pit));
    } else if(p.y>yd){
      // Ignimbritas de la gran caldera: ceniza soldada, clara, con lentes de piedra pómez.
      float le=vn(p*vec3(9.,42.,9.)); col=mix(vec3(.330,.270,.215),vec3(.440,.385,.320),smoothstep(.30,.70,n2*.5+.5*vn(vec3(1.,p.y*9.+n1,2.))))*(.62+.6*g); col=mix(col,vec3(.60,.56,.50),smoothstep(.70,.80,le)*.45); bump=le-.5;
    } else if(p.y>yg){
      float w=p.y*1.5+p.x*1.0+2.0*n1+.6*n2+.5*sin(p.x*1.3+p.y*.8), b1=vn(vec3(w*4.2,1.,2.)), b2=mix(.5,vn(vec3(w*17.,4.,2.)),clamp(1.4-px*12.,0.,1.));
      col=mix(vec3(.080,.094,.088),vec3(.235,.240,.212),smoothstep(.28,.72,b1*.55+b2*.45))*(.55+.75*g); float qz=smoothstep(.80,.86,vn(vec3(w*7.,p.z*2.,9.))); col=mix(col,vec3(.46,.43,.38)*(.6+.5*g2),qz*.7); bump=b1-.5;
      col*=1.-.35*joint(p,vec3(.93,.30,.12),.7,.014);
    } else {
      float sp=vn(p*vec3(52.)), sp2=vn(p*vec3(21.)+4.); vec3 gr=mix(vec3(.178,.170,.168),vec3(.275,.255,.240),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.)))*(.68+.5*g2)*(.86+.28*n1);
      float jo=joint(p,vec3(.93,.30,.12),.6,.016)+.6*joint(p+3.,vec3(-.4,.9,.1),.85,.013); col=gr*(1.-.4*min(1.,jo)); bump=(g2-.5)*.7;
    }
    // Agua caliente y gases bajo el cráter: roca blanqueada, con azufre en las grietas.
    float hz=(1.-smoothstep(.10,.62,abs(p.x-pathX(p.y))+.4*(n2-.5)))*smoothstep(3.2,3.7,p.y+.4*(n1-.5)), al=hz*smoothstep(.36,.62,fbm(p*vec3(5.,4.,5.)+8.));
    col=mix(col,mix(vec3(.50,.45,.36),vec3(.44,.27,.13),n2)*(.45+.8*g),al*.65);
    float cr=joint(p+vec3(.05*n1),vec3(.97,.22,.1),.12,.045)+joint(p+2.+.06*n2,vec3(.90,-.42,.1),.15,.04)+joint(p+5.,vec3(.35,.93,.1),.17,.035); col=mix(col,vec3(.78,.62,.07)*(.7+.6*g),clamp(cr,0.,1.)*hz*smoothstep(3.5,3.65,p.y)*.95);
    return col; }`,
};
