import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Hudson: caldera de 10 km llena de hielo, sin cono. El corte pasa por la boca del 12 de agosto de 1991 (lugar aproximado: 4 km al sur-sudeste de la fisura del 8 de agosto).
 * Depósito somero de traquiandesita con la base a 2-3 km de hondo (Kratzmann y otros, 2009); una fuente a unos 5 km bajo el mar entre 1993 y 1999 (Pritchard y Simons, 2004)
 * y otra a unos 10 km bajo el sudoeste de la caldera entre 2004 y 2010 (Delgado y otros, 2014). Forma y tamaño de los cuerpos, capas, fallas y espesor del hielo: dibujo.
 */
export const HUDSON_MODEL: InsideModel = {
  top: 1.95, bottom: -12,
  bodies: [
    { c: [0.15, -1.05, 0], hot: 0.6, s: [1.55, 0.36, 1.2] }, { c: [0.55, -1.5, 0], hot: 0.95, s: [1.0, 0.16, 0.9], tilt: 4 },
    { c: [0.45, -5, 0], hot: 0.9, s: [1.7, 0.42, 1.4], swell: true }, { c: [-0.35, -5.8, 0], hot: 0.65, s: [1.2, 0.2, 1] },
    { c: [1.15, -9.0, 0], hot: 1, s: [2.4, 0.5, 1.8], swell: true }, { c: [1.9, -10.1, 0], hot: 0.75, s: [1.9, 0.26, 1.4], tilt: 5 },
  ],
  dikes: [
    { y0: -4.8, y1: -1.5, dx0: 0.55, dx1: 0.75, r: 0.06 }, { y0: -1.5, y1: 0.95, dx0: 0.75, dx1: 1.55, r: 0.055 }, { y0: -8.8, y1: -5.2, dx0: 1.0, dx1: 0.35, r: 0.075 },
    { y0: -8.8, y1: -5.8, dx0: 0.4, dx1: -0.45, r: 0.05 }, { y0: -10.1, y1: -9.1, dx0: 1.8, dx1: 1.4, r: 0.07 }, { y0: -12, y1: -10.2, dx0: 2.7, dx1: 2.1, r: 0.1 },
  ],
  pathX: { glsl: 'float k=1.-smoothstep(-.4,.9,y); return k*(.05*sin(y*2.1+.6)+.03*sin(y*5.));', js: (y) => (1 - smooth(-0.4, 0.9, y)) * (0.05 * Math.sin(y * 2.1 + 0.6) + 0.03 * Math.sin(y * 5)) },
  wind: [-0.8, -0.6],
  conduit: { bottom: -0.9, wide: [-0.9, 0.5] },
  snow: [1.2, 1.35], photo: 1.1,
  bubbles: { from: -8.8, rise: 7, conduit: -0.8 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.75,1.4,length((p-vec3(.25,-1.2,0.))/vec3(2.2,.75,1.7))+.6*(n2-.5)), b=1.-smoothstep(.75,1.3,length((p-vec3(.2,-5.25,0.))/vec3(2.5,1.1,2.))+.6*(n1-.5)), c=1.-smoothstep(.75,1.3,length((p-vec3(1.4,-9.4,0.))/vec3(3.4,1.5,2.4))+.6*(n1-.5));
    return max(a*.8,max(b*.85,c)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), d=hgt(p.xz)-p.y;
    vec3 lava=vec3(.110,.102,.102), sco=vec3(.185,.105,.072), tef=vec3(.300,.262,.212), ign=vec3(.345,.275,.205);
    // Dos bordes de caldera, uno dentro del otro. Las fallas caen casi a pique y se abren un poco hacia abajo.
    float dn1=1.4-p.y, cz=sqrt(max(0.,1.-p.z*p.z/22.)), fw=-1.47+cz*(4.89+.10*dn1)+.05*(n2-.5), fe=-1.47-cz*(4.88+.10*dn1)+.05*(n2-.5), gw=-1.+cz*(3.35+.07*dn1)+.05*(n1-.5), ge=-1.-cz*(3.35+.07*dn1)+.05*(n1-.5);
    float inA=step(fe,p.x)*step(p.x,fw), inB=step(ge,p.x)*step(p.x,gw);
    // Piso de granito y diorita: adentro de la caldera está hundido en dos escalones.
    float yg=.42+.22*(n1-.5)+.05*(n2-.5)-.62*inA-.55*inB;
    if(p.y>yg){
      if(inA>.5){
        // Relleno: ceniza endurecida y bloques caídos de las paredes; arriba, coladas y ceniza más nuevas.
        float L=p.y+.03*sin(p.x*1.4)+.10*(n1-.5)+.03*(n2-.5); col=layers(L,.062,ign,tef,sco*1.1,p,px,bump);
        float edge=max(1.-smoothstep(.15,1.1,min(fw-p.x,p.x-fe)),1.-smoothstep(-.35,.10,p.y-yg-.35)); float v1=vn(p*vec3(9.,12.,9.)), v2=vn(p*vec3(23.,28.,23.)+5.);
        vec3 br=mix(vec3(.140,.122,.110),vec3(.360,.305,.250),smoothstep(.36,.62,v1*.6+v2*.4))*(.5+.8*g); col=mix(col,br,smoothstep(.35,.65,edge+.5*(n2-.5))*.9);
        float up=smoothstep(.40,.34,d+.08*(n1-.5)); col=mix(col,layers(-d*.8+p.y*.2,.04,lava,sco,tef,p,px,bump),up);
      } else {
        // Flancos: coladas apiladas con capas de ignimbrita, que bajan hacia afuera.
        float o=p.x>0.?p.x-fw:fe-p.x; float L=p.y+.10*o+.06*(n1-.5); col=layers(L,.055,lava,sco,tef,p,px,bump);
        float k=vn(vec3(L*7.5,3.,1.)); col=mix(col,ign*(.6+.6*g)*(.8+.3*g2),smoothstep(.63,.68,k)*.9);
      }
    } else {
      // Granito y diorita, con grietas y vetas oscuras.
      float s1=vn(p*vec3(27.)), s2=vn(p*vec3(62.)+9.), lod=clamp(1.-px*14.,0.,1.); float ty=smoothstep(.47,.55,fbm(p*vec3(.22,.17,.22)+21.)+.05*(n2-.5));
      col=mix(vec3(.265,.242,.222),vec3(.150,.150,.150),ty)*(.72+.5*n2)*mix(1.,(.5+.95*s1)*(s2<.33?.5:1.08),lod)*(.75+.4*g); bump=(s1-.5)*.7;
      float jo=joint(p,vec3(.96,.22,.1),.75,.02)+.7*joint(p+3.,vec3(-.42,.9,.1),1.05,.016); col*=1.-.42*min(1.,jo); bump-=.3*jo;
      float dk=1.-smoothstep(.02,.03+px,abs(p.x+.32*p.y+5.6+.25*sin(p.y*.8)+.1*n2)); dk=max(dk,1.-smoothstep(.025,.035+px,abs(p.x-.22*p.y-5.9+.2*sin(p.y*.9)+.1*n1))); col=mix(col,vec3(.062,.058,.060)*(.7+.6*g),dk*.9);
    }
    // Las fallas: roca molida.
    float fd=min(min(abs(p.x-fw),abs(p.x-fe)),min(abs(p.x-gw),abs(p.x-ge))+.012); float fz=step(.05,cz)*(1.-smoothstep(.022,.045+px,fd))*smoothstep(-2.6,-1.2,p.y); col=mix(col,mix(vec3(.085,.075,.068),vec3(.33,.27,.21),smoothstep(.42,.64,vn(p*vec3(50.,34.,50.))))*(.55+.7*g),fz*.85);
    // Hielo de la caldera, con capas de ceniza. Espesor dibujado.
    float th=(.17+.05*(n1-.5)+.05*vn(vec3(p.x*1.7,1.,p.z*1.7)))*smoothstep(0.,.9,min(fw-.3-p.x,p.x-fe-.15))*mix(.25,1.,smoothstep(.18,.6,abs(p.x-.05)));
    float ic=1.-smoothstep(th-.006,th+.006+px*.5,d+.02*(n2-.5));
    float la=vn(vec3(p.x*.8,d*95.,2.)), as=smoothstep(.70,.80,la)+.9*smoothstep(.022,.010,d)*smoothstep(-3.,-1.8,p.x);
    vec3 ice=mix(vec3(.62,.74,.82),vec3(.26,.47,.62),smoothstep(0.,.16,d))*(.75+.45*g)*(.9+.2*g2); ice=mix(ice,vec3(.095,.085,.078),min(1.,as)*.85);
    col=mix(col,ice,ic); bump*=1.-.6*ic;
    return col; }`,
};
