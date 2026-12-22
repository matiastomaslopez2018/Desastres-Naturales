import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Láscar: dos conos pegados sobre mantos claros de ignimbrita, con una fila de cráteres. En el activo, un pozo interior de unos 300 m de ancho con un
 * domo chato que sube y se hunde. Conducto casi vertical hasta 5 km bajo la cima, que se abre a 3 km (Gaete y otros, 2019); zona conductora a 6 km
 * (Díaz y otros, 2012) y reservorio entre 10 y 17 km (González y otros, 2015). Formas esquemáticas.
 */
export const LASCAR_MODEL: InsideModel = {
  top: 5.95, bottom: -12,
  bodies: [
    { c: [0.08, 2.55, 0], hot: 1, s: [0.42, 0.16, 0.36], swell: true }, { c: [-0.42, 2.0, 0], hot: 0.65, s: [0.34, 0.1, 0.3] },
    { c: [0.15, -0.45, 0], hot: 0.9, s: [1.1, 0.34, 0.9], swell: true }, { c: [-0.7, -1.3, 0], hot: 0.6, s: [0.9, 0.18, 0.7] },
    { c: [0.3, -5.4, 0], hot: 0.9, s: [1.9, 0.42, 1.4] }, { c: [-0.8, -6.8, 0], hot: 0.65, s: [1.6, 0.26, 1.2] }, { c: [0.6, -8.3, 0], hot: 0.85, s: [2.2, 0.42, 1.5] }, { c: [-0.4, -10.2, 0], hot: 0.65, s: [1.8, 0.28, 1.3] },
  ],
  dikes: [
    { y0: 2.0, y1: 2.6, dx0: -0.4, dx1: -0.05, r: 0.045 }, { y0: -0.3, y1: 2.5, dx0: 0.1, dx1: 0.08, r: 0.075 }, { y0: -1.3, y1: 2.0, dx0: -0.7, dx1: -0.45, r: 0.05 },
    { y0: -5.4, y1: -0.5, dx0: 0.35, dx1: 0.15, r: 0.085 }, { y0: -6.8, y1: -1.3, dx0: -0.9, dx1: -0.7, r: 0.055 },
    { y0: -8.3, y1: -5.4, dx0: 0.6, dx1: 0.4, r: 0.09 }, { y0: -10.2, y1: -6.8, dx0: -0.5, dx1: -0.8, r: 0.06 }, { y0: -12, y1: -8.3, dx0: 0.9, dx1: 0.7, r: 0.1 }, { y0: -12, y1: -10.2, dx0: -0.7, dx1: -0.5, r: 0.07 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(3.2,4.9,y); return k*(.09*sin(y*1.1+.4)+.04*sin(y*2.6))+.008*sin(y*11.)*(1.-smoothstep(4.8,5.1,y));',
    js: (y) => (1 - smooth(3.2, 4.9, y)) * (0.09 * Math.sin(y * 1.1 + 0.4) + 0.04 * Math.sin(y * 2.6)) + 0.008 * Math.sin(y * 11) * (1 - smooth(4.8, 5.1, y)),
  },
  crater: { r: 0.178, r0: 0.092, r1: 0.165, floor: 5.135, rim: 5.29 }, crust: true, paleWall: true,
  wind: [-0.9, -0.42], ashWind: true,
  conduit: { bottom: 2.5, wide: [2.6, 4.6] },
  snow: [6.3, 6.5], photo: 1.05,
  bubbles: { from: -8, rise: 9.8, conduit: 2.6 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(1.0,1.9,length((p-vec3(-.1,2.2,0.))/vec3(.75,.6,.6))+.8*(n2-.5)), b=1.-smoothstep(1.0,1.9,length((p-vec3(0.,-.8,0.))/vec3(1.4,1.,1.1))+.8*(n2-.5)), c=1.-smoothstep(1.0,1.8,length((p-vec3(0.,-7.8,0.))/vec3(2.4,3.0,1.7))+.8*(n1-.5));
    return max(max(a,b),c); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz-vec2(.25,-.1)), rc=length(p.xz), g=dn(p,px);
    // Contactos: basamento, mantos de ignimbrita y el volcán. El cono oeste es más viejo y el este se le apoya encima.
    float yb=2.55+.55*(n1-.5)+.06*(n2-.5)+.035*p.x, yv=4.42-.075*max(0.,r-1.)+.09*(n1-.5), old=smoothstep(.45,1.05,p.x+.45*(p.y-4.9)+.12*(n1-.5));
    vec3 lava=vec3(.138,.126,.124), sco=vec3(.180,.112,.088), tef=vec3(.245,.212,.178);
    if(p.y>yv){
      // Para las capas se usa la ladera sin el cráter: el cráter las corta, no las dobla.
      vec2 pl=rc>.42?p.xz:p.xz/max(rc,.001)*.42; float dl=hgt(pl)+(max(rc,.42)-rc)*.22-p.y;
      vec3 yo=layers(-dl,.034,lava,sco,tef,p,px,bump); float b1=bump; vec3 ol=layers(p.y+.17*abs(p.x-1.),.060,vec3(.205,.180,.168),vec3(.165,.120,.096),tef*.8,p+5.,px,bump);
      col=mix(yo,ol,old); bump=mix(b1,bump,old);
      // Manto de pómez clara: la erupción grande de hace unos 26.500 años, tapada por el cono actual.
      float e=p.y-(yv+.12+.03*(n2-.5)), so=1.-smoothstep(.030,.036+px,abs(e)); col=mix(col,vec3(.50,.43,.35)*(.5+.75*dn(p*2.,px)),so*.9);
    } else if(p.y>yb){
      // Ignimbritas: mantos claros y gruesos de ceniza soldada, con un piso más oscuro y vidrioso y grietas verticales.
      float L=(p.y-yb)/max(.2,yv-yb)*3.+.10*(n2-.5), k=floor(L), f1=fract(L); vec3 a=k<.5?vec3(.360,.255,.200):k<1.5?vec3(.430,.345,.275):vec3(.400,.290,.225);
      col=a*(.62+.5*smoothstep(.0,.35,f1))*(.55+.7*dn(p*vec3(1.4,3.,1.4)+k*3.,px)); col=mix(col,vec3(.105,.090,.085),(1.-smoothstep(.04,.09,f1))*.75);
      float jo=joint(p,vec3(.99,.05,.1),.21,.012)*smoothstep(.1,.3,f1); col*=1.-.38*jo; bump=(g-.5)*.8-.3*jo;
    } else {
      // Basamento viejo: sedimentos y lavas plegados, cortados por granitos.
      float g1=dn(p*2.6,px), g2=dn(p*3.4+9.,px), g3=vn(p*3.3+2.), w=p.y*2.7+p.x*.5+2.4*n1+.6*n2, b1=vn(vec3(w*2.6,1.,2.)), b2=mix(.5,vn(vec3(w*10.,4.,2.)),clamp(1.4-px*12.,0.,1.));
      vec3 sed=mix(vec3(.095,.072,.066),vec3(.245,.185,.150),smoothstep(.3,.7,b1*.6+b2*.4))*(.6+.6*g1);
      vec3 gr=mix(vec3(.215,.195,.182),vec3(.270,.205,.178),smoothstep(.42,.66,n1))*(.65+.7*g3)*(.42+1.15*g1)*mix(.68,1.06,smoothstep(.26,.4,g2));
      float gi=smoothstep(.49,.51,fbm(p*vec3(.28,.20,.28)+53.)+.05*(n2-.5)-.02*(p.y+2.)); col=mix(sed,gr,gi); bump=mix(b2-.5,(g1-.5)*.8,gi);
      float jo=joint(p,vec3(.96,.22,.1),.62,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.9,.014); col*=1.-.5*min(1.,jo); bump-=.35*jo;
    }
    // Roca con agua caliente alrededor del conducto, cerca de 1 km bajo la cima: blanda y amarillenta.
    float hz=1.-smoothstep(.55,1.05,length(vec2(rc/.62,(p.y-4.62)/.62))+.6*(n2-.5)); vec3 al=mix(vec3(.50,.43,.31),vec3(.47,.31,.14),smoothstep(.45,.66,n2))*(.45+.75*g); col=mix(col,al,hz*.72);
    float cr=1.-smoothstep(0.,.040,abs(fbm(vec3(p.x*6.5,p.y*3.2,p.z*6.5)+7.)-.47)), mv=smoothstep(.40,.70,vn(vec3(p.x*16.,(p.y-uTime*.05)*16.,3.))); col=mix(col,mix(vec3(.05,.15,.18),vec3(.30,.58,.60),mv),hz*cr*.7);
    // Grietas en anillo por las que baja el piso del cráter.
    float ri=rc-(.150+.10*(5.2-p.y)), rg=(1.-smoothstep(.004,.007+px,abs(ri+.012*(n2-.5))))*smoothstep(4.75,4.9,p.y); col*=1.-.65*rg;
    return col;
  }`,
};
