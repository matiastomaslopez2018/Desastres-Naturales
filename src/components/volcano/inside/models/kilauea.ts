import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Kīlauea: escudo de basalto con caldera. Reservorio Halemaʻumaʻu a 1–2 km bajo la superficie, el de la caldera sur a 3–5 km (acá corrido hasta
 * el plano de corte) y una franja con magma hacia la zona de rift este. Base del volcán a unos 8 km bajo el mar. Formas esquemáticas.
 */
export const KILAUEA_MODEL: InsideModel = {
  top: 1.27, bottom: -10,
  bodies: [
    { c: [-0.3, -0.78, 0], hot: 1, s: [0.82, 0.92, 0.85], swell: true },
    { c: [-0.75, -3.0, 0], hot: 0.85, s: [1.55, 0.62, 1.2], swell: true }, { c: [0.35, -3.75, 0], hot: 0.6, s: [1.0, 0.22, 0.8] },
    // Zona de rift este: cuerpos alargados hacia el borde del bloque.
    { c: [-4.2, -2.35, 0], hot: 0.75, s: [2.1, 0.24, 0.5], tilt: 4 }, { c: [-6.75, -2.2, 0], hot: 0.7, s: [1.15, 0.2, 0.45], tilt: -3 }, { c: [-5.6, -3.2, 0], hot: 0.5, s: [1.8, 0.16, 0.45], tilt: 3 },
    { c: [3.6, -2.5, 0], hot: 0.4, s: [1.2, 0.12, 0.35], tilt: -4 },
  ],
  dikes: [
    { y0: -3.0, y1: -1.2, dx0: 0, dx1: 0, r: 0.08 }, { y0: -10, y1: -3.3, dx0: 0, dx1: 0, r: 0.10 }, { y0: -10, y1: -3.8, dx0: 1.5, dx1: 0.99, r: 0.05 },
    { y0: -2.4, y1: -1.35, dx0: -2.42, dx1: -0.75, r: 0.06 }, { y0: -3.0, y1: -2.4, dx0: -1.51, dx1: -3.02, r: 0.06 }, { y0: -2.3, y1: -2.25, dx0: -5.55, dx1: -6.2, r: 0.06 },
    { y0: -3.0, y1: -2.5, dx0: 0.79, dx1: 3.11, r: 0.035 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(-.2,.7,y); return k*(-.28-.6*(1.-smoothstep(-4.,-1.5,y))+.03*sin(y*6.));',
    js: (y) => (1 - smooth(-0.2, 0.7, y)) * (-0.28 - 0.6 * (1 - smooth(-4, -1.5, y)) + 0.03 * Math.sin(y * 6)),
  },
  crater: { r: 0.17, r0: 0.07, r1: 0.128, floor: 0.78, rim: 1.032 },
  epochs: { fill: [0.52, 1.085] },
  shift: [0.0, 0.95],
  conduit: { bottom: -0.4, wide: [-0.4, 0.3] },
  snow: [8, 9], photo: 1.75,
  bubbles: { from: -9.4, rise: 8.4, conduit: -0.6 },
  strata: `
  // Zona con cristales y algo de magma: la franja que une los reservorios con las zonas de rift.
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.8,1.7,length((p-vec3(-.5,-3.1,0.))/vec3(2.2,1.0,1.5))+.9*(n1-.5)), b=(1.-smoothstep(.35,1.05,abs(p.y+2.7-.25*sin(p.x*.6))+.8*(n1-.5)))*smoothstep(.4,1.6,-p.x)*(1.-smoothstep(.9,1.8,abs(p.z))), c=(1.-smoothstep(.2,.75,abs(p.y+2.6)+.8*(n1-.5)))*smoothstep(.8,2.,p.x)*(1.-smoothstep(4.2,6.2,p.x))*(1.-smoothstep(.8,1.6,abs(p.z)));
    return max(a,max(b*.85,c*.5)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px);
    // El bloque que se hundió en 2018 baja entero: las capas se corren lo mismo que el piso, menos cerca del reservorio.
    vec3 q=relief(p.xz); float sunk=(q.g-q.b)*min(uEpoch,1.), top=mix(q.g,q.b,min(uEpoch,1.)), y=p.y+sunk*smoothstep(-.1,.45,p.y);
    vec3 lava=vec3(.104,.098,.102), sco=vec3(.120,.076,.060), tef=vec3(.150,.120,.092);
    float sea=-.35+.55*(n1-.5)+.10*(n2-.5)-.045*abs(p.x), base=-8.2+.05*p.x+.10*(n1-.5);
    if(uEpoch>1.&&p.y>q.b+.002&&q.r-q.b>.015){
      // Lava acumulada desde 2020: tandas casi horizontales.
      col=layers(p.y+.02*n2,.020,vec3(.062,.056,.060),vec3(.095,.060,.050),vec3(.11,.08,.07),p,px,bump);
    } else if(y>sea){
      // Coladas finas de basalto; las capas claras son cenizas de los períodos explosivos.
      col=layers(y+.022*abs(p.x)+.03*n1,.026,lava,sco,tef*.8,p,px,bump);
      float ash=max(1.-smoothstep(.0,.006+px,abs(y-(q.g-.035-.012*n2))),.8*(1.-smoothstep(.0,.008+px,abs(y-(q.g-.115-.02*n1))))); col=mix(col,vec3(.34,.27,.18)*(.5+.75*g),ash*.7);
    } else if(p.y>base){
      // Bajo el nivel del mar: vidrio volcánico roto y lavas en almohadilla.
      vec2 cp=p.xy*vec2(9.,15.)+p.z*4.+1.4*vec2(vn(p*3.),vn(p*3.+9.)), ci=floor(cp); float d1=9.; for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=ci+vec2(float(i),float(j)); d1=min(d1,length(cp-o-vec2(h31(vec3(o,1.)),h31(vec3(o,2.))))); }
      float pil=clamp(1.2-px*14.,0.,1.), bed=.5*vn(vec3(p.x*.5+n1*2.,(p.y+.06*abs(p.x)+.10*n1)*5.,p.z))+.5*vn(vec3(p.x*1.3,(p.y+.06*abs(p.x)+.05*n2)*23.,p.z+4.)), rim=smoothstep(.42,.62,d1);
      vec3 hy=mix(vec3(.088,.078,.062),vec3(.170,.136,.092),smoothstep(.25,.75,bed))*(.45+.95*g), pl=mix(vec3(.090,.092,.090),vec3(.045,.040,.034),rim)*(.6+.8*g);
      col=mix(hy,mix(vec3(.082)*(.6+.8*g),pl,pil),smoothstep(.47,.57,fbm(p*vec3(.7,2.2,.7)+4.)+.05*(n2-.5))); bump=(g-.5)*.6+.25*pil*(1.-rim);
    } else if(p.y>base-.14){ col=mix(vec3(.30,.27,.22),vec3(.18,.16,.14),vn(vec3(p.x,p.y*70.,2.)))*(.6+.6*g); bump=g-.5; }
    else {
      // Corteza oceánica del Cretácico: basaltos y, abajo, diques en láminas.
      float dk=vn(vec3(p.x*16.+n2*2.,p.y*.5,3.)), dd=smoothstep(-8.9,-9.5,p.y+.2*(n2-.5)); col=mix(vec3(.085,.095,.098),mix(vec3(.070,.078,.080),vec3(.140,.150,.145),smoothstep(.35,.65,dk)),dd)*(.5+.95*g); bump=(g-.5)*.6;
      float jo=joint(p,vec3(.95,.25,.1),.5,.02); col*=1.-.4*jo;
    }
    // Enjambre de diques bajo la caldera y las zonas de rift, y olivino acumulado en la raíz.
    if(p.y<.75&&p.y>base){
      float inC=1.-smoothstep(1.4,2.6,abs(p.x+.4)+.9*(n1-.5)), inR=(1.-smoothstep(-.1,.35,p.y+.6*(n1-.5)))*(.75-.45*step(0.,p.x))*(1.-smoothstep(4.6,6.6,p.x)), dens=max(inC*(1.-smoothstep(-.3,.75,p.y))*.95,inR)*smoothstep(-7.6,-5.6,p.y);
      float w=p.x+.10*vn(vec3(p.y*1.2,3.,p.z*.6))+.03*vn(vec3(p.y*7.,1.,p.x*2.)), k1=vn(vec3(w*17.,p.y*.35,5.)), k2=vn(vec3(w*47.,p.y*.6,9.)), th=mix(.98,.40,dens), dkm=smoothstep(th,th+.05,k1*.6+k2*.4+.05*(g-.5));
      vec3 dc=mix(vec3(.120,.124,.128),vec3(.075,.078,.086),k2)*(.55+.9*g); dc*=1.-.45*(1.-smoothstep(0.,.05,abs(k1*.6+k2*.4-th-.03))); col=mix(col,dc,dkm); bump=mix(bump,(g-.5)*.4,dkm);
      float ol=(1.-smoothstep(-5.6,-4.3,p.y+1.1*(n1-.5)))*(1.-smoothstep(1.8,3.6,abs(p.x+.6)+1.6*(n1-.5))); vec3 du=mix(vec3(.105,.112,.050),vec3(.215,.215,.095),smoothstep(.3,.7,g2))*(.5+.8*g); col=mix(col,du,ol*.9);
    }
    // Plano por el que el flanco se desliza hacia el mar.
    float dec=1.-smoothstep(.010,.026+px,abs(p.y-base)); col=mix(col,vec3(.040,.034,.030),dec*.85);
    // Fallas de anillo del hundimiento: bordes del pozo, del cráter interno y de la caldera vieja.
    float fa=0.; float lo=smoothstep(-.35,.0,p.y); fa=max(fa,(1.-smoothstep(.004,.013+px,abs(p.x-1.13+.10*(1.05-p.y)+.02*(n2-.5))))*lo); fa=max(fa,(1.-smoothstep(.004,.013+px,abs(p.x+1.62-.42*(1.05-p.y)-.03*(n2-.5))))*lo); fa=max(fa,.8*(1.-smoothstep(.004,.012+px,abs(p.x+.33-.10*(1.-p.y)-.02*(n2-.5))))*lo);
    fa*=smoothstep(.55,1.,uEpoch); fa=max(fa,.75*(1.-smoothstep(.004,.012+px,abs(p.x+1.88-.10*(1.1-p.y))))*lo); col*=1.-.8*fa*step(p.y,top);
    return col;
  }`,
};
