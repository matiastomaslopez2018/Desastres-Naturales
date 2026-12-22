import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Volcán de Fuego: cono joven de basalto, el último de una fila de volcanes que va de norte a sur. Depósito a unos 10 km bajo la cima (Lloyd y otros, 2014,
 * citado en Newcombe y otros, 2020) y conducto abierto. `grow`: 0 = con el material suelto apoyado arriba de Las Lajas; 1 = después de que se cayó.
 * Lugar y forma de los cuerpos intermedios, capas y colores: esquemáticos.
 */
export const FUEGO_MODEL: InsideModel = {
  top: 4.05, bottom: -10,
  bodies: [
    { c: [0.1, -5.7, 0], hot: 1, s: [1.75, 0.5, 1.3], swell: true }, { c: [-0.55, -6.75, 0], hot: 0.8, s: [1.35, 0.32, 1.1], swell: true }, { c: [0.6, -7.7, 0], hot: 0.85, s: [1.7, 0.34, 1.2] },
    { c: [0.35, -1.35, 0], hot: 0.8, s: [0.62, 0.16, 0.5], swell: true }, { c: [-0.3, -2.3, 0], hot: 0.65, s: [0.75, 0.17, 0.6] }, { c: [0.32, 3.36, 0], hot: 0.9, s: [0.2, 0.035, 0.16], tilt: 30 },
  ],
  dikes: [
    { y0: -5.6, y1: -2.3, dx0: 0.25, dx1: -0.1, r: 0.07 }, { y0: -5.6, y1: -1.4, dx0: 0.5, dx1: 0.4, r: 0.055 }, { y0: -7.6, y1: -5.8, dx0: 0.6, dx1: 0.4, r: 0.075 }, { y0: -6.7, y1: -5.7, dx0: -0.6, dx1: -0.35, r: 0.055 },
    { y0: -10, y1: -7.7, dx0: 0.9, dx1: 0.7, r: 0.09 }, { y0: -2.3, y1: -1.2, dx0: -0.25, dx1: 0, r: 0.05 }, { y0: 3.1, y1: 3.36, dx0: 0.03, dx1: 0.2, r: 0.022 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-.5,3.,y); return k*(.05*sin(y*1.1+.6)+.045*sin(y*2.7))+.010*sin(y*7.)*(1.-smoothstep(3.2,3.6,y));', js: (y) => (1 - smooth(-0.5, 3, y)) * (0.05 * Math.sin(y * 1.1 + 0.6) + 0.045 * Math.sin(y * 2.7)) + 0.01 * Math.sin(y * 7) * (1 - smooth(3.2, 3.6, y)) },
  crater: { r: 0.1, r0: 0.03, r1: 0.075, floor: 3.715, rim: 3.785 },
  wind: [0.35, 0.9],
  dome: { r: 1.98, bare: [0.115, 0.1, 0.092], load: true },
  conduit: { bottom: -2.2, wide: [-2.2, 1.2] },
  snow: [5.6, 5.8], photo: 1.5,
  bubbles: { from: -7.6, rise: 5.2, conduit: -2.1 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.85,1.5,length((p-vec3(.1,-6.7,0.))/vec3(2.4,1.9,1.9))+.6*(n1-.5)), b=1.-smoothstep(.8,1.6,length((p-vec3(0.,-1.8,0.))/vec3(1.,.9,.9))+.7*(n2-.5));
    return max(a,b*.65); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), r=length(p.xz);
    vec3 lava=vec3(.098,.090,.092), sco=vec3(.172,.082,.058), tef=vec3(.205,.180,.160);
    // Contactos: roca vieja del fondo, volcanes antiguos, restos de La Meseta con la cicatriz de su derrumbe (abierta hacia el este) y cono de Fuego.
    float yg=-.35+.35*(n1-.5)+.07*sin(p.x*.9), yb=.62+.05*abs(p.x)+.22*(n1-.5)+.05*(n2-.5);
    float sw=2.62-.30*max(0.,p.x-.3)+.05*(n2-.5), se=2.62-1.05*smoothstep(-.1,-2.2,p.x)-.12*max(0.,-p.x-2.2)+.05*(n2-.5), sm=(p.x>0.?sw:se)+.12*(n1-.5);
    if(p.y>yb){
      vec2 pl=r>.14?p.xz:p.xz/max(r,.001)*.14; float dl=hgt(pl)+(max(r,.14)-r)*.6-p.y;
      if(p.y>sm){
        // Fuego: coladas finas de basalto, escoria roja y ceniza, casi paralelas a la ladera.
        col=layers(-dl,.036,lava,sco,tef,p,px,bump);
      } else if(p.x<.1&&p.y>sm-.10-.12*n2){
        // Escombros del derrumbe de La Meseta.
        float v1=vn(p*vec3(12.,15.,12.)); col=mix(vec3(.140,.112,.092),vec3(.330,.270,.210),smoothstep(.34,.66,v1*.6+.4*n2))*mix(.65,1.1,smoothstep(.25,.6,vn(p*33.+3.)))*(.5+.8*g); bump=v1-.5;
      } else {
        // La Meseta: coladas más gruesas.
        float L=p.y+.16*r+.06*n1; col=layers(L,.082,vec3(.148,.138,.134),vec3(.150,.105,.082),tef*.8,p,px,bump);
      }
    } else if(p.y>yg){
      // Volcanes antiguos: coladas alteradas y tobas claras.
      float L=p.y+.05*sin(p.x*.8)+.12*n1; col=layers(L,.105,vec3(.135,.132,.118),vec3(.190,.150,.108),vec3(.330,.300,.240),p,px,bump);
    } else {
      // Roca profunda: intrusiones claras y rocas más viejas plegadas.
      float sp=vn(p*vec3(52.)), sp2=vn(p*vec3(21.)+4.); vec3 gr=mix(vec3(.190,.180,.176),vec3(.275,.255,.240),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*22.,.35,1.)))*(.68+.5*g2)*(.86+.28*n1);
      float w=p.y*2.3+p.x*1.1+2.8*n1+n2, b1=vn(vec3(w*3.2,1.,2.)), b2=mix(.5,vn(vec3(w*14.,4.,2.)),clamp(1.4-px*12.,0.,1.)); vec3 mt=mix(vec3(.085,.080,.078),vec3(.225,.205,.180),smoothstep(.3,.7,b1*.55+b2*.45))*(.55+.75*g);
      float mi=smoothstep(.47,.51,fbm(p*vec3(.12,.18,.12)+31.)+.05*(n2-.5)); col=mix(gr,mt,mi); bump=mix((g2-.5)*.7,b1-.5,mi);
      float jo=joint(p,vec3(.93,.30,.12),.6,.016)+.6*joint(p+3.,vec3(-.4,.9,.1),.85,.013); col*=1.-.4*min(1.,jo);
    }
    // Roca cocida por gases cerca del conducto: ocre y blanca.
    float al=(1.-smoothstep(.06,.42,abs(p.x-pathX(p.y))+.3*(n2-.5)))*smoothstep(.42,.66,fbm(p*vec3(5.,4.,5.)+8.))*smoothstep(1.2,3.2,p.y); col=mix(col,mix(vec3(.46,.39,.27),vec3(.42,.20,.09),n2)*(.45+.8*g),al*.6);
    return col; }`,
};
