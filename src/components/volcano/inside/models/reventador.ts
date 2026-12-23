import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Reventador: cono joven dentro del anfiteatro de 4 × 6 km que dejó el derrumbe de un volcán más viejo hacia el este. Un cuerpo de magma con el techo
 * a unos 8 km y la base a unos 11 km (Samaniego y otros, 2008; Ridolfi y otros, 2008), contados acá desde la cima. `grow`: 0 = cráter abierto en 2002,
 * dibujado con las medidas publicadas; 1 = relieve medido, con ese cráter ya relleno. Forma del cuerpo, capas y colores: esquemáticos.
 */
export const REVENTADOR_MODEL: InsideModel = {
  top: 3.9, bottom: -10,
  bodies: [{ c: [0, -6.0, 0], hot: 1, s: [1.6, 1.05, 1.2] }, { c: [0.5, -8.2, 0], hot: 0.85, s: [1.5, 0.17, 1.0], tilt: 6, swell: true }],
  dikes: [{ y0: -8.2, y1: -6.7, dx0: 0.35, dx1: 0.15, r: 0.07 }, { y0: -10, y1: -8.2, dx0: 0.8, dx1: 0.6, r: 0.09 }],
  pathX: { glsl: 'float k=1.-smoothstep(.2,2.6,y); return k*(.09*sin(y*.8+.6)+.05*sin(y*2.1));', js: (y) => (1 - smooth(0.2, 2.6, y)) * (0.09 * Math.sin(y * 0.8 + 0.6) + 0.05 * Math.sin(y * 2.1)) },
  wind: [0.93, -0.36], ashWind: true,
  dome: { r: 0.62, bare: [0.17, 0.152, 0.148] },
  conduit: { bottom: -5.2, wide: [-3.8, 1.6] },
  snow: [8, 9], photo: 2.0,
  bubbles: { from: -7.6, rise: 2.4, conduit: -4.6 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.85,1.45,length((p-vec3(0.,-6.2,0.))/vec3(2.2,1.8,1.8))+.6*(n1-.5));
    return a; }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz);
    vec3 lava=vec3(.098,.090,.092), sco=vec3(.172,.082,.058), tef=vec3(.205,.180,.160);
    // Contactos: cono joven, volcán viejo con la cicatriz de su derrumbe, rocas en capas de antes del volcán y roca profunda.
    float yg=.15+.30*(n1-.5)+.07*sin(p.x*.9), yb=1.55+.085*p.x+.14*(n1-.5)+.05*(n2-.5);
    float ys=mix(2.50+.17*p.x+.05*(n1-.5),6.,smoothstep(.95,1.75,p.x+.12*(n1-.5)+.10*max(0.,abs(p.z)-1.)));
    if(p.y>ys){
      vec2 pl=r>.16?p.xz:p.xz/max(r,.001)*.16; float dl=hgt(pl)+(max(r,.16)-r)*.62-p.y;
      if(p.y<ys+.05+.05*n2){
        // Escombros que quedaron en el piso del anfiteatro.
        float v1=vn(p*vec3(14.,18.,14.)); col=mix(vec3(.130,.108,.092),vec3(.310,.255,.200),smoothstep(.34,.66,v1*.6+.4*n2))*(.5+.8*g); bump=v1-.5;
      } else col=layers(-dl,.040,lava,sco,tef,p,px,bump);
    } else if(p.y>yb){
      // Volcán viejo: coladas gruesas.
      float L=p.y+.10*abs(p.x-1.6)+.06*n1; col=layers(L,.080,vec3(.150,.140,.136),vec3(.150,.108,.085),tef*.8,p,px,bump);
    } else if(p.y>yg){
      // Rocas en capas anteriores al volcán.
      float L=p.y+.07*sin(p.x*.7+.5)+.10*n1; col=layers(L,.115,vec3(.150,.142,.120),vec3(.215,.165,.115),vec3(.360,.325,.255),p,px,bump);
    } else {
      // Roca profunda: intrusiones claras y rocas más viejas plegadas.
      float sp=vn(p*vec3(52.)), sp2=vn(p*vec3(21.)+4.); vec3 gr=mix(vec3(.190,.180,.176),vec3(.275,.255,.240),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.)))*(.68+.5*g2)*(.86+.28*n1);
      float w=p.y*2.3+p.x*1.1+2.8*n1+n2, b1=vn(vec3(w*3.2,1.,2.)), b2=mix(.5,vn(vec3(w*14.,4.,2.)),clamp(1.4-px*12.,0.,1.)); vec3 mt=mix(vec3(.085,.080,.078),vec3(.225,.205,.180),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.47,.51,fbm(p*vec3(.12,.18,.12)+31.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
      float jo=joint(p,vec3(.93,.30,.12),.6,.016)+.6*joint(p+3.,vec3(-.4,.9,.1),.85,.013); col*=1.-.4*min(1.,jo);
    }
    // Roca cocida por gases cerca del conducto: ocre y blanca.
    float al=(1.-smoothstep(.06,.42,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.42,.66,fbm(p*vec3(5.,4.,5.)+8.))*smoothstep(1.6,3.0,p.y); col=mix(col,mix(vec3(.46,.39,.27),vec3(.42,.20,.09),n2)*(.45+.8*g),al*.6);
    return col; }`,
};
