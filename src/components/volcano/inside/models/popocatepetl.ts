import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Popocatépetl: cono joven dentro de la cicatriz de un volcán anterior que se derrumbó hacia el sur. En el fondo del cráter, un pozo interior con un
 * domo chato que sube y se hunde. Intrusiones a unos 6 km, reservorio más evolucionado arriba y magma más caliente abajo. Formas esquemáticas.
 */
export const POPOCATEPETL_MODEL: InsideModel = {
  top: 5.45, bottom: -16,
  bodies: [
    { c: [0.1, -0.75, 0], hot: 1, s: [1.45, 0.42, 1.1], swell: true }, { c: [-0.75, -1.75, -0.05], hot: 0.7, s: [1.1, 0.22, 0.85], swell: true },
    { c: [0.75, -2.7, 0], hot: 0.75, s: [1.5, 0.28, 1.1] }, { c: [-0.3, -3.75, 0], hot: 0.6, s: [1.25, 0.2, 0.95] },
    { c: [0.5, -8.4, 0], hot: 0.85, s: [2.1, 0.42, 1.4] }, { c: [-1.0, -9.6, 0], hot: 0.7, s: [1.6, 0.27, 1.1] },
    { c: [0.7, -11.0, 0], hot: 0.9, s: [2.4, 0.5, 1.5] }, { c: [-0.5, -12.7, 0], hot: 0.65, s: [1.7, 0.27, 1.2] },
  ],
  dikes: [
    { y0: -2.7, y1: -0.8, dx0: 0.5, dx1: 0.15, r: 0.07 }, { y0: -3.75, y1: -1.75, dx0: -0.35, dx1: -0.7, r: 0.05 }, { y0: -1.8, y1: -0.7, dx0: -0.5, dx1: -0.2, r: 0.05 },
    { y0: -8.4, y1: -2.7, dx0: 0.35, dx1: 0.6, r: 0.085 }, { y0: -9.6, y1: -3.75, dx0: -0.8, dx1: -0.3, r: 0.055 },
    { y0: -11.0, y1: -8.4, dx0: 0.4, dx1: 0.5, r: 0.09 }, { y0: -12.7, y1: -9.6, dx0: -0.6, dx1: -0.9, r: 0.06 }, { y0: -16, y1: -11, dx0: 0.9, dx1: 0.6, r: 0.11 }, { y0: -16, y1: -12.7, dx0: -1.2, dx1: -0.6, r: 0.06 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(1.5,4.4,y); return k*(.13*sin(y*.7+.6)+.06*sin(y*1.9))+.010*sin(y*8.)*(1.-smoothstep(4.5,4.9,y));',
    js: (y) => (1 - smooth(1.5, 4.4, y)) * (0.13 * Math.sin(y * 0.7 + 0.6) + 0.06 * Math.sin(y * 1.9)) + 0.01 * Math.sin(y * 8) * (1 - smooth(4.5, 4.9, y)),
  },
  crater: { r: 0.19, r0: 0.1, r1: 0.172, floor: 4.965, rim: 5.13 }, crust: true,
  ice: { from: 4.66, top: 5.45, hole: 0.3, dir: [0.3, 0.95], half: 27 },
  conduit: { bottom: -0.9, wide: [0, 4.2] },
  snow: [5.6, 5.8], photo: 2.0, fume: 0.5,
  bubbles: { from: -10.5, rise: 9.4, conduit: -0.5 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(1.0,2.0,length((p-vec3(0.,-2.1,0.))/vec3(1.7,1.7,1.4))+.9*(n2-.5)), b=1.-smoothstep(1.0,1.9,length((p-vec3(.1,-10.5,0.))/vec3(2.5,2.5,1.7))+.9*(n1-.5));
    return max(a,b); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px);
    // Superficies que separan las unidades: basamento, volcán más viejo, segundo volcán con la cicatriz de su derrumbe y cono actual.
    float yb=1.95+.30*exp(-r*r*.05)+.42*(n1-.5)+.05*(n2-.5), s1=3.22-.115*r+.28*(n1-.5), sv=4.42-.255*r+.10*(n2-.5);
    float in1=smoothstep(-1.75,-1.15,p.x+.12*(n2-.5))*(1.-smoothstep(1.35,2.15,p.x+.12*(n2-.5)))*smoothstep(1.9,.9,p.z), s2=mix(sv,min(sv,3.36+.05*p.x+.10*(n1-.5)),in1);
    vec3 lava=vec3(.112,.104,.106), sco=vec3(.150,.088,.064), tef=vec3(.262,.216,.172);
    if(p.y>yb){
      // Para las capas se usa la ladera sin el cráter: el cráter las corta, no las dobla.
      vec2 pl=r>.46?p.xz:p.xz/max(r,.001)*.46; float dl=hgt(pl)+(max(r,.46)-r)*.45-p.y;
      if(p.y>s2){
        col=layers(-dl,.034,lava,sco,tef,p,px,bump);
        // Caídas de pómez de las erupciones grandes: tres bandas claras que siguen la ladera vieja.
        for(int i=0;i<3;i++){ float k=float(i), e=dl-(.075+.105*k+.03*(n2-.5)), w=.011-.002*k; float b=(1.-smoothstep(w*.7,w+px,abs(e)))*smoothstep(.55,1.1,r); col=mix(col,vec3(.46,.385,.315)*(.5+.75*dn(p*2.+k,px)),b*.85); bump=mix(bump,(g-.5)*.6,b); }
        // Diques que alimentaron erupciones viejas.
        float w1=abs(p.x-.36-.12*(p.y-4.)+.03*vn(p*9.)), w2=abs(p.x+.55+.16*(p.y-3.8)+.03*vn(p*8.+4.)), w=min(w1-.005,w2-.007), dk=1.-smoothstep(0.,.0015+px,w);
        col=mix(col*mix(.75,1.,smoothstep(0.,.015+px,w)),vec3(.066,.064,.072)*(.6+.8*g),dk);
      }
      else if(p.y>s2-mix(.03,.15,in1)&&in1>.05){ float q=vn(p*vec3(9.,13.,9.)), q2=vn(p*31.+4.); col=mix(vec3(.185,.135,.100),vec3(.300,.245,.200),smoothstep(.40,.62,q))*mix(.45,1.1,smoothstep(.25,.45,q2))*(.5+.8*g); bump=q2-.5; }
      else if(p.y>s1) col=layers(p.y+.24*r,.050,vec3(.140,.118,.110),sco*.9,tef*.74,p,px,bump);
      else if(p.y>s1-.05){ col=vec3(.250,.175,.120)*(.45+.7*dn(p*2.,px)); bump=n2-.5; }
      else col=layers(p.y+.11*r,.072,vec3(.150,.140,.134),vec3(.120,.094,.078),tef*.60,p,px,bump);
      // Alrededor del conducto los gases ácidos ablandan y aclaran la roca.
      float al=smoothstep(.50,.80,fbm(p*vec3(2.4,2.,2.4)+11.)+.30*exp(-r*2.6)+.08*(g-.5))*(1.-smoothstep(.5,1.6,r)); col=mix(col,mix(vec3(.40,.31,.17),vec3(.34,.17,.08),smoothstep(.42,.66,n2))*(.4+.8*g),al*.6);
    } else {
      // Basamento: calizas plegadas, cocidas cerca del magma, y granodiorita. Más abajo, gneises bandeados.
      float g1=dn(p*2.6,px), g2=dn(p*3.4+9.,px), g3=vn(p*3.3+2.);
      float w=p.y*2.3+.9*sin(p.x*.62+.8)+.35*sin(p.x*1.7+p.y)+1.7*n1+.5*n2, b1=vn(vec3(w*3.6,1.,2.)), b2=mix(.5,vn(vec3(w*15.,4.,2.)),clamp(1.4-px*12.,0.,1.)), band=b1*.6+b2*.4;
      vec3 lim=mix(vec3(.150,.150,.155),vec3(.330,.315,.285),smoothstep(.32,.68,band))*(.55+.65*g1); lim=mix(lim,vec3(.085,.075,.070)*(.6+.6*g1),smoothstep(.72,.78,b1)*.8);
      vec3 gr=mix(vec3(.165,.158,.155),vec3(.225,.190,.170),smoothstep(.42,.66,n1))*(.65+.7*g3)*(.42+1.15*g1)*mix(.42,1.10,smoothstep(.26,.40,g2));
      vec3 gn=mix(vec3(.052,.050,.056),vec3(.165,.145,.132),smoothstep(.3,.72,band))*(.6+.7*g1);
      float gi=smoothstep(.54,.56,fbm(p*vec3(.28,.20,.28)+41.)+.05*(n2-.5)+.06*(1.-smoothstep(1.,4.,length(vec2(p.x,(p.y+2.)*.6))))), deep=1.-smoothstep(-8.6,-5.,p.y+1.8*(n1-.5));
      // Aureola: mármol claro y roca verde con granates junto al reservorio.
      float au=(1.-smoothstep(1.7,3.4,length((p-vec3(0.,-1.9,0.))/vec3(1.,.95,1.))+1.1*(n2-.5))); lim=mix(lim,mix(vec3(.44,.43,.40),vec3(.20,.235,.150),smoothstep(.45,.62,vn(p*2.7+7.)))*(.5+.7*g1),au*.75);
      col=mix(mix(lim,gn,deep),gr,gi*(1.-.5*deep)); bump=mix(band-.5,(g1-.5)*.8,gi);
      float jo=joint(p,vec3(.96,.22,.1),.62,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.9,.014); col*=1.-.5*min(1.,jo); bump-=.35*jo;
    }
    return col;
  }`,
};
