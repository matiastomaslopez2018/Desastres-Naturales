import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Nyiragongo: cono de coladas finas sobre el rift. El magma llega de más de 10 km de profundidad (Smittarello y otros, 2022) a un conducto abierto con un
 * lago de lava arriba. El cráter con lago es relieve medido; el pozo de 2021 sale de nyiragongo-relief.ts. Cuerpos y capas esquemáticos.
 */
export const NYIRAGONGO_MODEL: InsideModel = {
  top: 3.55, bottom: -13,
  bodies: [
    { c: [0.3, -11.2, 0], hot: 1, s: [2.7, 0.62, 1.9], swell: true }, { c: [-0.9, -12.3, 0], hot: 0.75, s: [3.2, 0.36, 2.0], tilt: 3 },
    { c: [-0.25, 0.55, 0], hot: 0.85, s: [0.42, 0.62, 0.4] }, { c: [0.35, -5.2, 0], hot: 0.45, s: [0.8, 0.11, 0.6], tilt: 6 },
  ],
  dikes: [
    { y0: -10.8, y1: -4.8, dx0: 0.2, dx1: -0.05, r: 0.10 }, { y0: -4.9, y1: 0.1, dx0: -0.06, dx1: -0.1, r: 0.09 }, { y0: -10.9, y1: -5.2, dx0: -1.1, dx1: 0.3, r: 0.04 },
    { y0: -13, y1: -11.6, dx0: 1.2, dx1: 0.6, r: 0.10 }, { y0: -13, y1: -12.3, dx0: -1.9, dx1: -1.4, r: 0.07 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(.8,2.6,y); return k*(-.08+.06*sin(y*1.1+.4)+.03*sin(y*2.7));',
    js: (y) => (1 - smooth(0.8, 2.6, y)) * (-0.08 + 0.06 * Math.sin(y * 1.1 + 0.4) + 0.03 * Math.sin(y * 2.7)),
  },
  crater: { r: 0.17, r0: 0.09, r1: 0.125, floor: 3.03, rim: 3.19 },
  epochs: { fill: [2.6, 2.61] },
  sheet: { paths: [[[0, 0], [-0.45, -1.8], [-0.8, -3.6], [-0.72, -5.4], [-0.55, -6.8], [-0.4, -8]], [[0, 0], [0.7, 1.4], [1.8, 3.4]]], top: 0.45, tall: 1.7, reach: 8.2 },
  conduit: { bottom: 0.3, wide: [0.3, 1.8] },
  snow: [9, 9.1], photo: 1.9,
  wind: [1, 0.35],
  bubbles: { from: -10.6, rise: 11, conduit: 0.4 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.75,1.45,length((p-vec3(-.1,-11.6,0.))/vec3(3.6,1.4,2.4))+.6*(n1-.5)), b=(1.-smoothstep(.10,.5,abs(p.x+.1+.30*(n1-.5))+.3*abs(p.z)))*smoothstep(-11.,-9.,p.y)*(1.-smoothstep(-1.,1.2,p.y));
    return max(a,b*.4*smoothstep(.42,.62,n2)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px), g2=dn(p*3.1+7.,px); vec3 q=relief(p.xz); float top=q.g, d=top-p.y;
    vec3 lava=vec3(.118,.108,.112), sco=vec3(.165,.098,.072), tuf=vec3(.250,.205,.150);
    float y1=1.62+.16*(n1-.5)+.02*(n2-.5)-.012*r*r, y2=.95+.35*(n1-.5)-.10*step(2.9,p.x+.2*p.y)-.22*step(5.4,p.x+.2*p.y)-.16*step(4.1,-p.x+.2*p.y);
    if(p.y>y1){
      // Cono: coladas finas y capas de escoria que siguen la ladera; adentro del cráter, las terrazas de lagos de lava viejos, a nivel.
      float rr=max(r,.72), dl=hgt(r>.72?p.xz:p.xz/max(r,.001)*.72)+(rr-r)*.55-p.y; col=layers(-dl,.034,lava,sco,tuf*.8,p,px,bump);
      float ter=(1.-smoothstep(.50,.58,r+.03*(n2-.5)))*step(2.75,p.y); vec3 tl=layers(p.y+.006*n2,.024,vec3(.098,.090,.096),vec3(.135,.095,.080),vec3(.17,.14,.12),p,px,bump); col=mix(col,tl,ter);
    } else if(p.y>y2){
      // Campo de lavas del rift, en capas casi horizontales.
      col=layers(p.y+.012*abs(p.x)+.02*n1,.045,lava*.9,sco*.75,tuf*.6,p,px,bump);
    } else {
      // Basamento muy antiguo del borde del rift: gneis plegado y granito, cortados por fallas.
      float fo=p.y*2.2+1.1*sin(p.x*.75+.5*n1)+.9*(n1-.5)+.25*sin(p.x*2.6+p.y), bd=mix(.5,vn(vec3(p.x*.22,fo*4.6,3.)),clamp(1.3-px*7.,.25,1.)), gn=mix(.5,smoothstep(.3,.7,vn(p*34.)*.6+.4*vn(p*14.+4.)),clamp(1.25-px*16.,.3,1.));
      vec3 gne=mix(vec3(.085,.080,.082),vec3(.245,.212,.190),smoothstep(.32,.66,bd))*(.55+.7*g), gra=mix(vec3(.150,.122,.112),vec3(.262,.212,.190),gn)*(.6+.6*g2);
      col=mix(gne,gra,smoothstep(.50,.53,fbm(p*vec3(.20,.26,.20)+11.)+.05*(n2-.5))); bump=(gn-.5)*.5;
      float jo=joint(p,vec3(.94,.28,.1),1.0,.02)+.6*joint(p+5.,vec3(-.35,.92,.1),1.4,.016); col*=1.-.4*min(1.,jo); bump-=.3*jo;
    }
    // Fallas del rift: el suelo se estira hacia los lados y los bloques bajan.
    float w=.02*(n2-.5), f1=abs(p.x+.20*p.y-2.9+w), f2=abs(p.x+.20*p.y-5.4+w), f3=abs(-p.x+.20*p.y-4.1+w), fa=1.-smoothstep(.0,.026+px,min(f1,min(f2,f3))); col*=1.-.7*fa*step(p.y,1.7);
    // Diques viejos que alimentaron el cono.
    float wd=p.x+.10*vn(vec3(p.y*1.2,3.,p.z*.6)), dk=smoothstep(.72,.76,vn(vec3(wd*8.,p.y*.3,5.))*.7+.3*vn(vec3(wd*23.,p.y*.5,9.))+.18*exp(-p.x*p.x*.7)-.04)*(1.-smoothstep(2.3,2.9,p.y)); col=mix(col,vec3(.092,.090,.096)*(.55+.9*g),dk*.85);
    return col; }`,
};
