import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Copahue: cono apoyado sobre el relleno de la caldera de Caviahue, con un lago de agua ácida en el cráter. Debajo del lago, un tapón de minerales
 * y azufre líquido, y roca empapada de agua caliente. Dos fuentes de magma: una casi vertical a 2,5 km bajo la cima y otra acostada a 7 km. Formas esquemáticas.
 */
export const COPAHUE_MODEL: InsideModel = {
  top: 3.0, bottom: -7,
  bodies: [
    { c: [0.02, 0.35, 0], hot: 1, s: [0.36, 0.72, 0.36], swell: true },
    { c: [-1.55, -3.9, 0], hot: 0.9, s: [2.6, 0.42, 1.3], swell: true, tilt: 13 }, { c: [-2.6, -5.1, -0.1], hot: 0.6, s: [1.7, 0.22, 1.0], tilt: 9 },
  ],
  dikes: [
    { y0: -3.7, y1: 0, dx0: -0.35, dx1: 0, r: 0.08 }, { y0: -4.9, y1: -3.8, dx0: -2.1, dx1: -1.5, r: 0.06 }, { y0: -7, y1: -5, dx0: -3.1, dx1: -2.6, r: 0.09 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(1.4,2.5,y); return k*(.05*sin(y*1.7+.5)+.03*sin(y*3.4))+.006*sin(y*17.)*(1.-smoothstep(2.4,2.6,y));',
    js: (y) => (1 - smooth(1.4, 2.5, y)) * (0.05 * Math.sin(y * 1.7 + 0.5) + 0.03 * Math.sin(y * 3.4)) + 0.006 * Math.sin(y * 17) * (1 - smooth(2.4, 2.6, y)),
  },
  crater: { r: 0.185, r0: 0.108, r1: 0.178, floor: 2.65, rim: 2.82 }, acid: true,
  ice: { from: 1.7, top: 3.1, hole: 0.13 },
  wind: [-1, 0.15],
  conduit: { bottom: 0.3, wide: [0.6, 2.2] },
  snow: [3.2, 3.4], photo: 1.12,
  bubbles: { from: -3.9, rise: 4.0, conduit: 0.6 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(1.0,1.9,length((p-vec3(0.,.3,0.))/vec3(.62,1.0,.62))+.9*(n2-.5)), b=1.-smoothstep(1.0,1.8,length((p-vec3(-1.9,-4.3,0.))/vec3(2.9,1.1,1.5))+.9*(n1-.5));
    return max(a,b); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px);
    // Superficies que separan las unidades: basamento, relleno viejo de la caldera (Las Mellizas) y el Copahue.
    float yb=.62+.10*p.x*step(0.,p.x)+.45*(n1-.5)+.05*(n2-.5), s1=1.86-.012*p.x+.20*(n1-.5)+.03*(n2-.5);
    vec3 lava=vec3(.135,.124,.120), sco=vec3(.165,.100,.072), tef=vec3(.285,.245,.200);
    if(p.y>s1){
      // Para las capas se usa la ladera sin el cráter: el cráter las corta, no las dobla.
      vec2 pl=r>.42?p.xz:p.xz/max(r,.001)*.42; float dl=hgt(pl)+(max(r,.42)-r)*.12-p.y;
      col=layers(-dl,.034,lava,sco,tef,p,px,bump);
    } else if(p.y>s1-.045){ col=vec3(.255,.180,.125)*(.45+.7*dn(p*2.,px)); bump=n2-.5; }
    else if(p.y>yb){
      // Relleno de la caldera: coladas gruesas y dos bancos claros de ceniza soldada.
      col=layers(p.y+.018*p.x,.085,vec3(.148,.134,.128),vec3(.128,.100,.084),tef*.66,p,px,bump);
      for(int i=0;i<2;i++){ float k=float(i), e=p.y-(.98+.46*k+.014*p.x+.10*(n1-.5)), w=.055-.015*k, b=1.-smoothstep(w*.85,w+px,abs(e)); col=mix(col,mix(vec3(.36,.29,.225),vec3(.25,.185,.140),smoothstep(-w,w,-e))*(.55+.7*dn(p*2.+k,px)),b*.85); }
    } else {
      // Basamento: sedimentos y lavas viejas plegados, cortados por granitos.
      float g1=dn(p*2.6,px), g2=dn(p*3.4+9.,px), g3=vn(p*3.3+2.), w=p.y*3.2+p.x*.5+2.6*n1+.6*n2, b1=vn(vec3(w*2.6,1.,2.)), b2=vn(vec3(w*10.,4.,2.));
      vec3 sed=mix(vec3(.080,.074,.072),vec3(.215,.190,.160),smoothstep(.3,.7,b1*.6+b2*.4))*(.6+.6*g1);
      vec3 gr=mix(vec3(.200,.185,.172),vec3(.255,.200,.172),smoothstep(.42,.66,n1))*(.65+.7*g3)*(.42+1.15*g1)*mix(.42,1.1,smoothstep(.26,.4,g2));
      float gi=smoothstep(.49,.51,fbm(p*vec3(.30,.22,.30)+31.)+.05*(n2-.5)-.045*(p.y+2.)); col=mix(sed,gr,gi); bump=mix(b2-.5,(g1-.5)*.8,gi);
      float jo=joint(p,vec3(.96,.22,.1),.62,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.9,.014)+.6*joint(p+7.,vec3(.55,.83,.1),.37,.022); col*=1.-.5*min(1.,jo); bump-=.35*jo;
    }
    // Roca empapada de agua ácida y caliente: clara y blanda, con grietas por las que el agua sube y baja.
    float yy=(p.y-1.95)/.95, hz=(1.-smoothstep(.55,1.05,length(vec2(r/(.48+.40*smoothstep(1.,-1.,yy)),yy))+.55*(n2-.5)));
    vec3 al=mix(vec3(.50,.45,.35),vec3(.46,.33,.17),smoothstep(.45,.66,n2))*(.45+.75*g)*(.8+.4*dn(p*3.4+9.,px)); col=mix(col,al,hz*.82); bump*=1.-.5*hz;
    float cr=1.-smoothstep(0.,.045,abs(fbm(vec3(p.x*6.5,p.y*3.2,p.z*6.5)+7.)-.47)), dirw=p.x>.10?-1.:1., mv=smoothstep(.40,.70,vn(vec3(p.x*16.,(p.y-dirw*uTime*.05)*16.,3.)));
    col=mix(col,mix(vec3(.05,.17,.19),vec3(.30,.66,.62),mv),hz*cr*.85);
    // Tapón bajo el lago: minerales blancos que cierran las grietas y, encima, un charco de azufre líquido. Más grueso de lo real.
    float sd=2.652-p.y, tp=(1.-smoothstep(.12,.15,r+.03*(n2-.5)))*(1.-smoothstep(.10,.13,sd+.03*(vn(p*30.)-.5))); col=mix(col,vec3(.62,.60,.54)*(.6+.6*g),tp*.9);
    float su=(1.-smoothstep(.085,.10,r+.02*(vn(p*40.)-.5)))*(1.-smoothstep(.030,.038,sd+.012*(vn(p*50.+3.)-.5))); col=mix(col,mix(vec3(.55,.36,.03),vec3(.90,.70,.10),vn(vec3(p.x*40.,(p.y-uTime*.006)*60.,2.))),su);
    // Límite donde la roca deja de quebrarse y se vuelve plástica, a unos 4 km bajo la cima.
    float bd=p.y+1.05+.14*p.x*step(p.x,0.)+.10*(n1-.5); col=mix(col,col*.45+vec3(.10,.035,.02),(1.-smoothstep(.018,.03+px,abs(bd)))*.75*smoothstep(4.5,3.,abs(p.x+.6)));
    return col;
  }`,
};
