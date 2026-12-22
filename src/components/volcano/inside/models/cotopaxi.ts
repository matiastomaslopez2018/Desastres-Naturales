import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Cotopaxi: cono con glaciar, sobre un volcán viejo de riolita (Hall y Mothes, 2007) y rocas de la cordillera. Magma guardado entre 2 y 7 km bajo el
 * cráter (Hidalgo y otros, 2018) y lámina inclinada de 2015, de 5,5 a 12,1 km bajo la cima, al sudoeste (Morales Rivera y otros, 2017). Formas esquemáticas.
 */
export const COTOPAXI_MODEL: InsideModel = {
  top: 5.95, bottom: -9,
  bodies: [
    { c: [0.35, 1.7, 0], hot: 0.95, s: [0.95, 0.3, 0.8], swell: true }, { c: [0.9, 1.05, 0], hot: 0.65, s: [1.0, 0.16, 0.8], tilt: 6 }, { c: [-0.35, 0.5, 0], hot: 0.6, s: [0.9, 0.15, 0.7], tilt: -5 },
    { c: [2.3, -3.0, 0], hot: 0.9, s: [3.3, 0.17, 1.8], tilt: -58, swell: true },
    { c: [3.4, -7.3, 0], hot: 0.95, s: [2.2, 0.42, 1.7] }, { c: [2.2, -8.1, 0], hot: 0.65, s: [1.7, 0.2, 1.3], tilt: 4 },
  ],
  dikes: [
    { y0: 0.5, y1: 1.6, dx0: -0.3, dx1: 0.1, r: 0.05 }, { y0: 1.0, y1: 1.65, dx0: 0.85, dx1: 0.5, r: 0.045 }, { y0: -0.3, y1: 1.0, dx0: 0.75, dx1: 0.8, r: 0.07 },
    { y0: -7.2, y1: -5.6, dx0: 3.6, dx1: 3.9, r: 0.08 }, { y0: -9, y1: -7.4, dx0: 3.0, dx1: 3.3, r: 0.08 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(1.9,5.1,y); return k*(.16+.05*sin(y*2.3+.6));',
    js: (y) => (1 - smooth(1.9, 5.1, y)) * (0.16 + 0.05 * Math.sin(y * 2.3 + 0.6)),
  },
  crater: { r: 0.16, r0: 0.045, r1: 0.14, floor: 5.58, rim: 5.72 }, crust: true,
  ice: { from: 4.72, top: 6.0, hole: 0.3 },
  conduit: { bottom: 1.75, wide: [1.9, 4.9] },
  snow: [4.9, 5.05], snowLum: [0.7, 0.92], photo: 1.7,
  wind: [1, 0.1],
  bubbles: { from: -7.0, rise: 8.4, conduit: 1.9 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.8,1.6,length((p-vec3(.3,1.1,0.))/vec3(1.35,1.0,1.1))+.8*(n2-.5)), b=1.-smoothstep(.8,1.5,length((p-vec3(3.0,-7.7,0.))/vec3(2.7,1.2,1.9))+.6*(n1-.5));
    vec2 q=p.xy-vec2(2.3,-3.0); float u=q.x*.530-q.y*.848, v=q.x*.848+q.y*.530; float c=(1.-smoothstep(.15,.75,abs(v)+.35*(n2-.5)))*(1.-smoothstep(2.9,3.8,abs(u)));
    return max(max(a,b),c*.55); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px), g2=dn(p*3.1+7.,px), h=hgt(p.xz), d=h-p.y;
    vec3 lava=vec3(.118,.108,.108), sco=vec3(.205,.098,.062), tef=vec3(.250,.205,.160), pum=vec3(.520,.480,.410);
    // Superficies que separan: cordillera, volcán viejo de riolita, primer cono de andesita y cono actual.
    float yb=2.92+.95*(n1-.5)+.16*sin(p.x*.62+1.)+.10*(n2-.5)-.018*r, s1=3.60+.30*exp(-r*r*.06)+.42*(n1-.5)-.028*r, s2=3.98+.95*exp(-r*r*.16)-.035*r+.16*(n1-.5);
    vec2 pl=r>.5?p.xz:p.xz/max(r,.001)*.5; float dl=hgt(pl)+(max(r,.5)-r)*.35-p.y;
    if(p.y>s2){
      // Cono actual: coladas y escoria que siguen la ladera, con capas claras de pómez de las erupciones grandes.
      col=layers(-dl,.036,lava,sco,tef,p,px,bump);
      float w=vn(vec3(dl*9.+.5*n1,1.5,4.))+.12*(n2-.5), on=smoothstep(.75,.79,w)*smoothstep(.02,.08,dl); col=mix(col,pum*(.48+.75*dn(p*2.,px)),on*.85); bump=mix(bump,n2-.5,on);
    } else if(p.y>s1){
      // Cono anterior, más bajo.
      col=layers(p.y+.20*r-.006*r*r,.058,lava*1.12,sco*.8,tef*.85,p,px,bump); if(p.y>s2-.04){ col=pum*vec3(.92,.86,.78)*(.45+.7*dn(p*2.,px)); bump=n2-.5; }
    } else if(p.y>yb){
      // Riolita vieja: nubes ardientes y pómez en bancos claros.
      float y=p.y+.34*n1+.05*n2+.03*r, b=vn(vec3(p.x*.25,y*11.,2.)), b2=mix(.5,vn(vec3(p.x*.8,y*46.,6.)),clamp(1.4-px*12.,0.,1.));
      col=mix(vec3(.300,.250,.205),pum,smoothstep(.28,.72,b*.6+b2*.4))*(.45+.8*g); col=mix(col,vec3(.36,.22,.15)*(.5+.8*g),smoothstep(.62,.72,vn(vec3(4.,y*7.,1.)))*.7); bump=(b2-.5)*.5;
      float bl=smoothstep(.78,.84,vn(p*vec3(26.,34.,26.)))*smoothstep(.45,.7,b); col=mix(col,vec3(.16,.14,.13)*(.6+.8*g2),bl*.7);
    } else {
      // Cordillera: esquistos plegados con vetas claras y cuerpos de granito.
      float w=p.x*1.1+p.y*2.6+3.4*n1+1.2*n2, b1=vn(vec3(w*3.2,1.,2.)), b2=vn(vec3(w*12.,4.,2.)), b3=mix(.5,vn(vec3(w*41.,7.,2.)),clamp(1.3-px*30.,0.,1.)), band=b1*.45+b2*.35+b3*.20;
      vec3 sch=mix(vec3(.058,.060,.066),vec3(.205,.192,.176),smoothstep(.3,.72,band))*(.6+.6*g); sch=mix(sch,mix(vec3(.045,.066,.054),vec3(.130,.160,.122),smoothstep(.3,.7,band))*(.6+.6*g),smoothstep(.54,.60,fbm(p*vec3(.34,.5,.34)+13.)));
      sch=mix(sch,vec3(.42,.39,.35)*(.6+.6*g),smoothstep(.80,.86,b2)*smoothstep(.45,.6,vn(p*2.2+4.))*.8);
      vec3 gr=mix(vec3(.195,.182,.176),vec3(.300,.268,.244),mix(.5,smoothstep(.3,.7,vn(p*52.)*.6+.4*vn(p*21.+4.)),clamp(1.25-px*22.,.35,1.)))*(.62+.55*g2);
      float gi=smoothstep(.52,.545,fbm(p*vec3(.20,.17,.20)+31.)+.05*(n2-.5)); col=mix(sch,gr,gi); bump=mix(band-.5,(g2-.5)*.7,gi);
      float jo=joint(p,vec3(.95,.24,.1),.66,.018)+.6*joint(p+5.,vec3(-.45,.88,.1),.95,.014); col*=1.-.45*min(1.,jo); bump-=.3*jo;
    }
    // Agua caliente atrapada dentro del cono: roca blanda, blanca y amarilla.
    float al=smoothstep(.44,.72,fbm(p*vec3(2.3,2.6,2.3)+5.)+.10*(g-.5)+.30*exp(-r*1.7)-.12)*(1.-smoothstep(.7,2.0,r+.25*(5.2-p.y)*.5))*smoothstep(3.4,4.3,p.y);
    vec3 ac=mix(vec3(.48,.42,.29),vec3(.50,.33,.11),smoothstep(.42,.64,n2))*(.42+.75*g); col=mix(col,ac,al*.6); bump*=1.-.4*al;
    return col; }`,
};
