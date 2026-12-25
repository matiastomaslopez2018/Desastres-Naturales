import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Tungurahua: tercer volcán en el mismo lugar, crecido dentro del hueco que dejó hacia el oeste el derrumbe de hace 3.000 años. Dos depósitos de magma, a 8-10 km
 * y 15-16 km de profundidad (Andújar y otros, 2017), contados acá desde la cima; el de abajo coincide con los 11,5 km bajo el mar de Champenois y otros (2014).
 * La lámina inclinada del flanco oeste sigue la cicatriz de ese derrumbe (Hickey y otros, 2020) y solo se infla en su etapa. Formas, capas y colores: esquemáticos.
 */
export const TUNGURAHUA_MODEL: InsideModel = {
  top: 5.4, bottom: -12.6,
  bodies: [
    { c: [0.1, -4.1, 0], hot: 1, s: [1.7, 0.75, 1.3] }, { c: [-0.5, -5.3, 0], hot: 0.7, s: [1.2, 0.2, 0.9], tilt: 5 },
    { c: [0.7, -10.9, 0], hot: 0.95, s: [2.5, 0.5, 1.7] }, { c: [-0.2, -11.8, 0], hot: 0.7, s: [1.8, 0.2, 1.2], tilt: -4 },
    { c: [2.1, 2.82, 0], hot: 0.9, s: [1.0, 0.05, 0.6], tilt: -17, swell: true, only: true },
  ],
  dikes: [{ y0: -10.7, y1: -5.2, dx0: 0.5, dx1: -0.2, r: 0.08 }, { y0: -12.6, y1: -11, dx0: 0.9, dx1: 0.7, r: 0.09 }],
  pathX: { glsl: 'float k=1.-smoothstep(1.,4.,y); return k*(.09*sin(y*.8+.6)+.05*sin(y*2.1));', js: (y) => (1 - smooth(1, 4, y)) * (0.09 * Math.sin(y * 0.8 + 0.6) + 0.05 * Math.sin(y * 2.1)) },
  wind: [1, -0.1], ashWind: true,
  conduit: { bottom: -3.6, wide: [-2.6, 2.6] },
  snow: [4.72, 4.84], photo: 1.8,
  bubbles: { from: -10.4, rise: 6.4, conduit: -3.2 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.85,1.45,length((p-vec3(-.1,-4.5,0.))/vec3(2.4,1.9,1.9))+.6*(n1-.5)), b=1.-smoothstep(.85,1.45,length((p-vec3(.4,-11.2,0.))/vec3(3.3,1.6,2.2))+.6*(n1-.5));
    return max(a,b); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz);
    vec3 lava=vec3(.100,.092,.094), sco=vec3(.185,.080,.055), tef=vec3(.215,.188,.165);
    // Contactos: cono de los últimos 3.000 años sobre la cicatriz del derrumbe, volcanes viejos, rocas metamórficas de la cordillera y roca profunda.
    float yg=-2.6+.9*(n1-.5)+.25*sin(p.x*.6), yb=2.05-.10*p.x+.18*(n1-.5)+.06*(n2-.5);
    float az=abs(p.z)*.35, ys=mix(6.,2.38+2.3*exp(-max(p.x+.4-az,0.)/1.5)+.05*(n1-.5),smoothstep(-.62,-.38,p.x-az+.08*(n1-.5)));
    if(p.y>ys&&p.y>yb-.1){
      vec2 pl=r>.2?p.xz:p.xz/max(r,.001)*.2; float dl=hgt(pl)+(max(r,.2)-r)*.55-p.y;
      if(p.y<ys+.09+.05*n2){
        // Escombros sobre la superficie del derrumbe.
        float v1=vn(p*vec3(14.,18.,14.)); col=mix(vec3(.150,.110,.085),vec3(.350,.270,.195),smoothstep(.34,.66,v1*.6+.4*n2))*(.5+.8*g); bump=v1-.5;
      } else col=layers(-dl,.048,lava,sco,tef,p,px,bump);
    } else if(p.y>yb){
      // Volcanes viejos: coladas gruesas que bajan alejándose de la cima vieja, al sudeste.
      float L=p.y+.30*abs(p.x+1.1)+.06*n1; col=layers(L,.095,vec3(.155,.146,.142),vec3(.150,.108,.085),tef*.8,p,px,bump);
    } else if(p.y>yg){
      // Rocas metamórficas de la cordillera: bandas plegadas, claras y oscuras, con vetas de cuarzo.
      float w=p.y*1.5+p.x*1.0+2.0*n1+.6*n2+.5*sin(p.x*1.3+p.y*.8), b1=vn(vec3(w*4.2,1.,2.)), b2=mix(.5,vn(vec3(w*17.,4.,2.)),clamp(1.4-px*12.,0.,1.));
      col=mix(vec3(.088,.092,.094),vec3(.265,.250,.225),smoothstep(.28,.72,b1*.55+b2*.45))*(.55+.75*g); float qz=smoothstep(.80,.86,vn(vec3(w*7.,p.z*2.,9.))); col=mix(col,vec3(.46,.43,.38)*(.6+.5*g2),qz*.7); bump=b1-.5;
      col*=1.-.35*joint(p,vec3(.93,.30,.12),.7,.014);
    } else {
      // Roca profunda: intrusiones claras.
      float sp=vn(p*vec3(52.)), sp2=vn(p*vec3(21.)+4.); vec3 gr=mix(vec3(.178,.170,.168),vec3(.275,.255,.240),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.)))*(.68+.5*g2)*(.86+.28*n1);
      float jo=joint(p,vec3(.93,.30,.12),.6,.016)+.6*joint(p+3.,vec3(-.4,.9,.1),.85,.013); col=gr*(1.-.4*min(1.,jo)); bump=(g2-.5)*.7;
    }
    // Roca cocida por gases cerca del conducto: ocre y blanca.
    float al=(1.-smoothstep(.06,.42,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.42,.66,fbm(p*vec3(5.,4.,5.)+8.))*smoothstep(3.,4.4,p.y); col=mix(col,mix(vec3(.46,.39,.27),vec3(.42,.20,.09),n2)*(.45+.8*g),al*.6);
    return col; }`,
};
