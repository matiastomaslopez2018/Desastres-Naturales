import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Sangay: cono joven sobre los restos de dos volcanes que se derrumbaron hacia el este. Zona con magma a 10-14 km (Vizuete y otros, 2025; el resumen no dice
 * desde dónde se mide, acá se cuenta desde la cima) y una lámina de magma dentro del cono, inclinada hacia el oeste, desde cerca de la cima hasta unos 4,2 km
 * sobre el mar (Espín Bedón y otros, 2024). `grow`: 0 = relieve medido, anterior a 2019; 1 = con la quebrada del sudeste, dibujada con las medidas publicadas.
 * Forma de los cuerpos profundos, capas y colores: esquemáticos.
 */
export const SANGAY_MODEL: InsideModel = {
  top: 5.5, bottom: -11,
  bodies: [
    { c: [0.3, -5.2, 0], hot: 0.8, s: [1.5, 0.3, 1.1], tilt: 3 }, { c: [-0.4, -6.6, 0], hot: 1, s: [2.2, 0.52, 1.5] }, { c: [0.6, -8.1, 0], hot: 0.8, s: [1.7, 0.34, 1.2], tilt: -4 },
    { c: [0.34, 4.62, 0], hot: 1, s: [0.05, 0.42, 0.34], tilt: 24, swell: true },
  ],
  dikes: [
    { y0: -6.6, y1: -5.2, dx0: 0.1, dx1: 0.3, r: 0.07 }, { y0: -6.6, y1: -5.2, dx0: -0.8, dx1: -0.4, r: 0.05 }, { y0: -8.1, y1: -6.7, dx0: 0.3, dx1: 0.1, r: 0.07 }, { y0: -11, y1: -8.1, dx0: 0.9, dx1: 0.7, r: 0.09 },
    { y0: 3.9, y1: 4.28, dx0: 0.02, dx1: 0.42, r: 0.02 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(1.,4.2,y); return k*(.09*sin(y*.8+.6)+.05*sin(y*2.1));', js: (y) => (1 - smooth(1, 4.2, y)) * (0.09 * Math.sin(y * 0.8 + 0.6) + 0.05 * Math.sin(y * 2.1)) },
  crater: { r: 0.1, r0: 0.03, r1: 0.075, floor: 5.2, rim: 5.265 },
  wind: [0.95, 0.2], ashWind: true,
  dome: { r: 2.9, bare: [0.105, 0.092, 0.088], load: true, ground: [-0.44, 0.5] },
  conduit: { bottom: -5.1, wide: [-3.5, 2.5] },
  snow: [8, 9], photo: 2.0,
  bubbles: { from: -7.6, rise: 2.6, conduit: -4.4 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.85,1.5,length((p-vec3(0.,-6.7,0.))/vec3(2.7,2.4,2.))+.6*(n1-.5));
    return a; }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz);
    vec3 lava=vec3(.098,.090,.092), sco=vec3(.172,.082,.058), tef=vec3(.205,.180,.160);
    // Contactos: roca vieja de la cordillera, restos de los dos primeros volcanes (con escombros del lado este) y cono de hoy.
    float yg=.7+.35*(n1-.5)+.07*sin(p.x*.9), yb=2.72+.075*p.x+.12*(n1-.5)+.05*(n2-.5), sm=yb+.62*(1.-smoothstep(1.6,4.8,r))+.10*(n1-.5)-.16*smoothstep(.2,-1.4,p.x);
    if(p.y>yb){
      vec2 pl=r>.24?p.xz:p.xz/max(r,.001)*.24; float dl=hgt(pl)+(max(r,.24)-r)*.62-p.y;
      if(p.y>sm){
        // Cono de hoy: coladas, escoria roja y ceniza, casi paralelas a la ladera.
        col=layers(-dl,.044,lava,sco,tef,p,px,bump);
      } else if(p.x<-.1&&p.y>sm-.14-.16*n2){
        // Escombros de los derrumbes hacia el este.
        float v1=vn(p*vec3(12.,15.,12.)); col=mix(vec3(.140,.112,.092),vec3(.330,.270,.210),smoothstep(.34,.66,v1*.6+.4*n2))*mix(.65,1.1,smoothstep(.25,.6,vn(p*33.+3.)))*(.5+.8*g); bump=v1-.5;
      } else {
        // Primeros dos volcanes: coladas más gruesas.
        float L=p.y+.16*r+.06*n1; col=layers(L,.082,vec3(.148,.138,.134),vec3(.150,.105,.082),tef*.8,p,px,bump);
      }
    } else if(p.y>yg){
      // Rocas volcánicas y sedimentos anteriores.
      float L=p.y+.05*sin(p.x*.8)+.12*n1; col=layers(L,.105,vec3(.135,.132,.118),vec3(.190,.150,.108),vec3(.330,.300,.240),p,px,bump);
    } else {
      // Roca profunda: intrusiones claras y rocas más viejas plegadas.
      float sp=vn(p*vec3(52.)), sp2=vn(p*vec3(21.)+4.); vec3 gr=mix(vec3(.190,.180,.176),vec3(.275,.255,.240),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.)))*(.68+.5*g2)*(.86+.28*n1);
      float w=p.y*2.3+p.x*1.1+2.8*n1+n2, b1=vn(vec3(w*3.2,1.,2.)), b2=mix(.5,vn(vec3(w*14.,4.,2.)),clamp(1.4-px*12.,0.,1.)); vec3 mt=mix(vec3(.085,.080,.078),vec3(.225,.205,.180),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.47,.51,fbm(p*vec3(.12,.18,.12)+31.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
      float jo=joint(p,vec3(.93,.30,.12),.6,.016)+.6*joint(p+3.,vec3(-.4,.9,.1),.85,.013); col*=1.-.4*min(1.,jo);
    }
    // Roca cocida por gases cerca del conducto: ocre y blanca.
    float al=(1.-smoothstep(.06,.42,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.42,.66,fbm(p*vec3(5.,4.,5.)+8.))*smoothstep(2.8,4.6,p.y); col=mix(col,mix(vec3(.46,.39,.27),vec3(.42,.20,.09),n2)*(.45+.8*g),al*.6);
    return col; }`,
};
