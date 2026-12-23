import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Planchón-Peteroa: cuatro cráteres con lagos ácidos, comunicados por grietas con agua caliente. El corte pasa por el cráter 1, el de 2018-2019; los otros tres quedan
 * unos 250 a 480 m al norte del corte y sus grietas se dibujan en el mismo plano. Al menos dos fuentes de magma: una chica de dacita y otra de basalto (Tassi y otros, 2016).
 * Presiones de 0,5 a 2 kbar (resumen de 2022), unos 2 a 7,5 km. Rocas de abajo inclinadas de 7 a 17° hacia el oeste (Naranjo y otros, 2024). Lugar y forma de los cuerpos: dibujo.
 */
export const PETEROA_MODEL: InsideModel = {
  top: 4.1, bottom: -6.5,
  bodies: [
    { c: [-0.95, 0.75, 0], hot: 0.7, s: [0.5, 0.26, 0.45], tilt: -6 },
    { c: [0.75, -2.7, 0], hot: 1, s: [1.75, 0.5, 1.3], tilt: 8 }, { c: [1.5, -3.75, 0], hot: 0.75, s: [1.5, 0.3, 1.1], tilt: 11 },
  ],
  dikes: [
    { y0: -2.4, y1: 0.4, dx0: 0.45, dx1: 0, r: 0.06 }, { y0: 0.85, y1: 1.75, dx0: -0.75, dx1: 0, r: 0.04 }, { y0: -2.35, y1: 0.55, dx0: -0.2, dx1: -1.0, r: 0.04 },
    { y0: -3.6, y1: -2.8, dx0: 1.3, dx1: 0.9, r: 0.06 }, { y0: -6.5, y1: -3.8, dx0: 2.7, dx1: 1.7, r: 0.09 },
  ],
  pathX: {
    glsl: 'float k=1.-smoothstep(1.7,3.,y); return k*(.07*sin(y*1.3+.4)+.03*sin(y*3.1));',
    js: (y) => (1 - smooth(1.7, 3, y)) * (0.07 * Math.sin(y * 1.3 + 0.4) + 0.03 * Math.sin(y * 3.1)),
  },
  crater: { r: 0.19, r0: 0.085, r1: 0.165, floor: 3.366, rim: 3.445 }, acid: true,
  pools: [
    { at: [-0.1, 0.425], r: 0.1, y: 3.384, color: [0.16, 0.5, 0.5] }, { at: [0.52, 0.235], r: 0.1, y: 3.4225, color: [0.42, 0.68, 0.66] }, { at: [0.235, 0.475], r: 0.09, y: 3.3975, color: [0.16, 0.075, 0.03] },
  ],
  wind: [-0.76, -0.62], ashWind: true,
  conduit: { bottom: 0.3, wide: [0.6, 2.6] },
  snow: [9, 9.1], photo: 1.08,
  bubbles: { from: -2.6, rise: 4.0, conduit: 0.4 },
  strata: `
  float melt(vec3 p,float n1,float n2){
    float a=1.-smoothstep(.8,1.5,length((p-vec3(-.95,.72,0.))/vec3(.78,.5,.7))+.7*(n2-.5)), b=1.-smoothstep(.75,1.3,length((p-vec3(1.05,-3.2,0.))/vec3(2.7,1.45,1.9))+.6*(n1-.5));
    return max(a*.85,b); }
  // Grieta con agua que va del agua caliente de abajo hacia otro cráter: x abajo, x arriba.
  float vein(vec3 p,float x0,float x1,float w,float px){ float t=smoothstep(2.45,3.35,p.y), x=mix(x0,x1,t)+.028*sin(p.y*17.+x1*9.)+.02*(vn(p*19.)-.5); return (1.-smoothstep(w,w+.012+px,abs(p.x-x)))*step(2.4,p.y); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float r=length(p.xz), g=dn(p,px), g2=dn(p*3.1+7.,px);
    vec3 lava=vec3(.105,.095,.092), sco=vec3(.175,.098,.066), tef=vec3(.290,.250,.200);
    // Base del volcán: más baja hacia el oeste. Falla inversa que se hunde hacia el oeste y levanta ese lado.
    float yb=2.38-.13*p.x-.010*p.x*p.x+.22*(n1-.5)+.05*(n2-.5), fx=-2.6+.95*(2.5-p.y)+.10*(n2-.5), fd=p.x-fx, hang=step(0.,fd);
    if(p.y>yb){
      vec2 pl=r>.30?p.xz:p.xz/max(r,.001)*.30; float dl=hgt(pl)-p.y; col=layers(-dl*.75+p.y*.25+.03*p.x,.046,lava,sco,tef,p,px,bump);
      // Arriba, junto a los cráteres: capas finas y claras de las explosiones con agua.
      float cap=(1.-smoothstep(.10,.16,dl+.06*(n2-.5)))*(1.-smoothstep(.9,1.5,r)); float la=vn(vec3(p.x*4.,p.y*130.,3.)); col=mix(col,mix(vec3(.27,.245,.215),vec3(.45,.40,.32),la)*(.55+.75*g),cap*.85);
    } else {
      // Capas del Jurásico y del Cretácico, inclinadas de 7 a 17 grados al oeste: arenisca, caliza y conglomerado rojo.
      float L=p.y+.21*p.x+.42*(n1-.5)+.05*(n2-.5)-.55*hang+.10*sin(p.x*1.1), v=L*3.1, i=floor(v), f=fract(v), h=h31(vec3(i,5.,2.)), h2=h31(vec3(i,9.,4.));
      vec3 ar=vec3(.300,.235,.165), ca=vec3(.345,.330,.300), ro=vec3(.235,.105,.070), pi=vec3(.115,.105,.102);
      vec3 b=h<.30?ar:h<.55?ca:h<.82?ro:pi; float lam=mix(.5,vn(vec3(p.x*2.,L*mix(38.,95.,h2),p.z*2.)),clamp(1.4-px*42.,0.,1.));
      float peb=h>.55&&h<.82?smoothstep(.62,.70,vn(p*46.))*clamp(1.3-px*30.,0.,1.):0.;
      col=b*mix(.72,1.22,h2)*(.62+.72*lam)*(.62+.62*g)*(.70+.30*smoothstep(0.,.07,f)); col=mix(col,vec3(.36,.30,.25)*(.5+.7*g2),peb*.7); bump=(lam-.5)*.5;
      // Más abajo, granitos que cortan las capas.
      float s1=vn(p*vec3(27.)), s2=vn(p*vec3(62.)+9.), lod=clamp(1.-px*14.,0.,1.); vec3 gr=mix(vec3(.215,.200,.188),vec3(.270,.215,.185),smoothstep(.42,.66,n1))*(.75+.5*n2)*mix(1.,(.5+.95*s1)*(s2<.33?.5:1.08),lod);
      float gi=smoothstep(.0,.03,-1.5-p.y+1.7*(fbm(p*vec3(.35,.3,.35)+11.)-.5)*2.+.07*(n2-.5)); col=mix(col,gr,gi); bump=mix(bump,(s1-.5)*.7,gi);
      float jo=joint(p,vec3(.96,.22,.1),.62,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.9,.014); col*=1.-.42*min(1.,jo); bump-=.3*jo;
      // La falla: roca molida.
      float fz=(1.-smoothstep(.035,.06+px,abs(fd)))*smoothstep(-5.8,-4.,p.y); col=mix(col,mix(vec3(.10,.085,.075),vec3(.36,.29,.21),smoothstep(.4,.62,vn(p*vec3(50.,34.,50.))))*(.55+.7*g),fz*.9);
    }
    // Roca empapada de agua caliente y ácida, ancha para abarcar los cuatro cráteres.
    float hz=1.-smoothstep(.55,1.05,length(vec2((p.x-.2)/1.05,(p.y-2.75)/.72))+.55*(n2-.5));
    vec3 al=mix(vec3(.50,.45,.35),vec3(.47,.34,.17),smoothstep(.45,.66,n2))*(.45+.75*g)*(.8+.4*g2); col=mix(col,al,hz*.72); bump*=1.-.5*hz;
    float cr=1.-smoothstep(0.,.045,abs(fbm(vec3(p.x*5.2,p.y*3.0,p.z*5.2)+7.)-.47)), mv=smoothstep(.40,.70,vn(vec3(p.x*16.,(p.y-uTime*.05)*16.,3.))); vec3 wa=mix(vec3(.05,.17,.19),vec3(.30,.66,.62),mv);
    col=mix(col,wa,hz*cr*.8);
    float ve=max(max(vein(p,.12,.52,.016,px),vein(p,.08,.235,.013,px)),vein(p,-.05,-.13,.013,px))*step(.04,hgt(p.xz)-p.y); col=mix(col,wa*1.15,ve*.95);
    return col; }`,
};
