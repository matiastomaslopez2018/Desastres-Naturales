import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Nevado del Ruiz: volcán ancho con meseta de hielo, sobre esquistos. Tres cámaras a 2–4, 6 y 10 km bajo la cima y una fuente profunda
 * bajo el Santa Isabel, unos 9 km al sudoeste, que acá se corre hasta el plano de corte. Formas esquemáticas.
 */
export const RUIZ_MODEL: InsideModel = {
  top: 5.36, bottom: -12,
  bodies: [
    { c: [0.05, 2.45, 0], hot: 1, s: [1.0, 0.42, 0.85], swell: true }, { c: [-0.4, 1.65, -0.05], hot: 0.75, s: [0.75, 0.2, 0.65], swell: true },
    { c: [0.25, -0.7, 0], hot: 0.75, s: [1.35, 0.32, 1.05] }, { c: [-0.55, -1.35, 0], hot: 0.55, s: [0.9, 0.17, 0.75] },
    { c: [0.4, -4.7, 0], hot: 0.85, s: [2.1, 0.45, 1.4] }, { c: [-0.7, -5.65, 0], hot: 0.6, s: [1.5, 0.24, 1.1] },
    { c: [5.4, -8.1, 0], hot: 0.85, s: [1.9, 0.5, 1.3] }, { c: [4.5, -9.35, 0], hot: 0.55, s: [1.4, 0.22, 1.0] },
  ],
  dikes: [
    { y0: -0.7, y1: 2.3, dx0: 0.2, dx1: 0, r: 0.07 }, { y0: -1.35, y1: 1.6, dx0: -0.5, dx1: -0.35, r: 0.04 },
    { y0: -4.7, y1: -0.7, dx0: 0.45, dx1: 0.25, r: 0.08 }, { y0: -5.6, y1: -1.3, dx0: -0.8, dx1: -0.55, r: 0.05 },
    { y0: -8.0, y1: -4.9, dx0: 4.6, dx1: 1.5, r: 0.06 }, { y0: -12, y1: -8.1, dx0: 5.9, dx1: 5.5, r: 0.09 }, { y0: -12, y1: -5.6, dx0: -0.2, dx1: -0.6, r: 0.05 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(2.6,4.6,y); return k*(.09*sin(y*.8+.4)+.05*sin(y*2.1))+.012*sin(y*9.)*(1.-smoothstep(4.6,4.95,y));',
    js: (y) => (1 - smooth(2.6, 4.6, y)) * (0.09 * Math.sin(y * 0.8 + 0.4) + 0.05 * Math.sin(y * 2.1)) + 0.012 * Math.sin(y * 9) * (1 - smooth(4.6, 4.95, y)),
  },
  dome: { r: 0.1, drawn: true, bare: [0.17, 0.15, 0.13] },
  ice: { from: 4.7, top: 5.4, hole: 0.42 },
  conduit: { bottom: 2.5, wide: [2.8, 4.7] },
  snow: [4.86, 4.98], snowLum: [0.62, 0.86], photo: 1.5,
  bubbles: { from: -4.6, rise: 6.8, conduit: 2.8 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=(1.-smoothstep(1.0,2.1,length((p-vec3(0.,2.05,0.))/vec3(1.0,.75,.9))+.9*(n2-.5))), b=(1.-smoothstep(1.0,2.0,length((p-vec3(-.1,-1.,0.))/vec3(1.35,.75,1.1))+.9*(n2-.5)));
    float c=(1.-smoothstep(1.0,1.9,length((p-vec3(-.1,-5.1,0.))/vec3(2.1,1.0,1.4))+.9*(n1-.5))), e=(1.-smoothstep(1.0,1.8,length((p-vec3(5.,-8.6,0.))/vec3(2.0,1.2,1.4))+.9*(n1-.5)));
    return max(max(a,b),max(c,e)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px), h=hgt(p.xz), d=h-p.y;
    // Superficies que separan las unidades: basamento, volcán ancestral, edificio viejo y edificio reciente.
    float yb=3.42+.42*exp(-r*r*.05)+.42*(n1-.5)+.05*(n2-.5), s1=4.42-.105*r+.30*(n1-.5), s2=4.86-.22*max(r-.9,0.)+.10*(n2-.5);
    vec3 lava=vec3(.128,.122,.122), sco=vec3(.150,.098,.074), tef=vec3(.270,.236,.196);
    if(p.y>yb){
      // Para las capas se usa la ladera sin el cráter: el cráter las corta, no las dobla.
      vec2 pl=r>.62?p.xz:p.xz/max(r,.001)*.62; float dl=hgt(pl)+(max(r,.62)-r)*.10-p.y;
      if(p.y>s2) col=layers(-dl,.030,lava,sco,tef,p,px,bump);
      else if(p.y>s2-.035) { col=vec3(.330,.280,.215)*(.45+.7*dn(p*2.,px)); bump=n2-.5; }
      else if(p.y>s1) col=layers(p.y+.17*r,.048,lava*.86,sco*.8,tef*.72,p,px,bump);
      else if(p.y>s1-.05) { col=vec3(.265,.180,.120)*(.45+.7*dn(p*2.,px)); bump=n2-.5; }
      else col=layers(p.y+.09*r,.070,vec3(.150,.136,.126),vec3(.135,.104,.084),tef*.62,p,px,bump);
      // Roca cocida por gases ácidos: blanca y amarilla, más cerca del cráter.
      float al=smoothstep(.46,.80,fbm(p*vec3(1.9,2.6,1.9)+11.)+.10*(g-.5)+.24*exp(-r*1.3)-.05*max(0.,4.-p.y))*(1.-smoothstep(1.4,3.4,r));
      vec3 ac=mix(vec3(.46,.40,.27),vec3(.52,.36,.11),smoothstep(.42,.64,n2))*(.42+.75*g)*(.8+.4*dn(p*3.4+9.,px)); ac=mix(ac,vec3(.30,.12,.055)*(.5+.8*g),smoothstep(.50,.74,fbm(p*vec3(5.,9.,5.)+21.))*.55);
      col=mix(col,ac,al*.72); bump*=1.-.5*al;
    } else {
      // Esquistos plegados (pelíticos y verdes) con vetas de cuarzo, atravesados por granodiorita.
      float g1=dn(p*2.6,px), g2=dn(p*3.4+9.,px), g3=vn(p*3.3+2.);
      float w=p.x*1.5+p.y*2.4+3.6*n1+1.3*n2, b1=vn(vec3(w*3.4,1.,2.)), b2=vn(vec3(w*12.,4.,2.)), b3=mix(.5,vn(vec3(w*41.,7.,2.)),clamp(1.3-px*30.,0.,1.)), band=b1*.45+b2*.35+b3*.20;
      vec3 sch=mix(vec3(.052,.052,.058),vec3(.185,.170,.158),smoothstep(.3,.72,band))*(.6+.6*g1); sch=mix(sch,mix(vec3(.042,.064,.048),vec3(.125,.160,.112),smoothstep(.3,.7,band))*(.6+.6*g1),smoothstep(.54,.60,fbm(p*vec3(.36,.5,.36)+3.)));
      sch=mix(sch,vec3(.42,.39,.35)*(.6+.6*g1),smoothstep(.80,.86,b2)*smoothstep(.45,.6,vn(p*2.2+4.))*.8);
      vec3 gr=mix(vec3(.170,.160,.152),vec3(.220,.182,.160),smoothstep(.42,.66,n1))*(.65+.7*g3)*(.42+1.15*g1)*mix(.42,1.10,smoothstep(.26,.40,g2));
      float gi=smoothstep(.555,.575,fbm(p*vec3(.30,.20,.30)+41.)+.05*(n2-.5)+.05*smoothstep(2.,8.,abs(p.x))-.03); col=mix(sch,gr,gi); bump=mix(band-.5,(g1-.5)*.8,gi);
      float jo=joint(p,vec3(.96,.22,.1),.62,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.9,.014)+.6*joint(p+7.,vec3(.55,.83,.1),.37,.022); col*=1.-.5*min(1.,jo); bump-=.35*jo;
    }
    // Falla Palestina: franja casi vertical de roca molida que pasa junto al cráter, de sudsudoeste a nornordeste.
    float fx=p.x-.62+.40*p.z+.05*(p.y-4.)+.10*(n1-.5)+.03*(n2-.5), fw=.030+.012*max(0.,4.-p.y);
    float fz=1.-smoothstep(fw*.4,fw+px,abs(fx)); col=mix(col,vec3(.080,.070,.064)*(.5+.9*g),fz*.72); col*=1.-.6*(1.-smoothstep(0.,.006+px,abs(fx)));
    return col;
  }`,
};
