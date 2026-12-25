import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Pacaya. El bloque está girado 50 grados: x va hacia el sudoeste, la dirección en la que se derrumbó el volcán viejo, y -x hacia el Cerro Grande.
 * Depósitos a 1-2 km y a unos 4 km debajo de la cima (cristales de la lava de 2021, Cardone y otros, 2026, y radar, Wnuk y Wauthier, 2017).
 * El plano por el que resbala la ladera es esquemático, como en González-Santana y otros (2022). Formas, contactos y colores: dibujo.
 */
export const PACAYA_MODEL: InsideModel = {
  top: 2.8, bottom: -3.4,
  bodies: [
    { c: [-0.35, -1.6, 0], hot: 0.95, s: [1.25, 0.32, 1.0], tilt: 5 }, { c: [0.6, -2.15, 0], hot: 0.75, s: [0.8, 0.11, 0.6], tilt: -5 },
    { c: [0.08, 1.02, 0], hot: 1, s: [0.40, 0.20, 0.36], tilt: 8 }, { c: [-0.30, 0.68, 0], hot: 0.75, s: [0.24, 0.07, 0.22], tilt: -9 },
  ],
  dikes: [{ y0: -3.4, y1: -1.85, dx0: 0.45, dx1: -0.1, r: 0.09 }, { y0: -3.4, y1: -2.15, dx0: -1.1, dx1: 0.3, r: 0.05 }, { y0: 0.7, y1: 1.65, dx0: 0.2, dx1: 0.62, r: 0.03 }],
  pathX: { glsl: 'float k=1.-smoothstep(.9,1.9,y); return k*(-.10+.10*sin(y*1.7+.6)+.03*sin(y*4.));', js: (y) => (1 - smooth(0.9, 1.9, y)) * (-0.1 + 0.1 * Math.sin(y * 1.7 + 0.6) + 0.03 * Math.sin(y * 4)) },
  epochs: { cone: true, block: true, forest: 2.25 },
  wind: [0.9, -0.3],
  conduit: { bottom: -1.5, wide: [-1.4, 0.5] },
  snow: [9, 9.1], photo: 2.5,
  bubbles: { from: -1.5, rise: 3.6, conduit: 0.75 },
  strata: `
  float melt(vec3 p,float n1,float n2){ return 1.-smoothstep(.80,1.45,length((p-vec3(-.1,-1.75,0.))/vec3(1.8,.75,1.4))+.6*(n1-.5)); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px); vec3 q=relief(p.xz);
    float now=hgt(p.xz), R0=length(p.xz-vec2(.05,0.)), R1=length(p.xz-vec2(-2.05,-.10)), yb=1.22-.045*p.x+.14*(n1-.5)+.05*(n2-.5), yg=-.55+.7*(n1-.5)+.2*sin(p.x*.7);
    // El plano por el que resbala la ladera: arranca detrás del cono y se acuesta hacia el sudoeste.
    float sl=1.12+.92*exp(-1.55*(p.x+.42))-.055*p.x, d1=abs(p.y-sl), sd=smoothstep(-.42,-.30,p.x)*(1.-smoothstep(4.4,5.6,p.x))*step(p.y,2.3)*smoothstep(1.3,2.,uEpoch);
    vec3 a=vec3(.085,.076,.076), b=vec3(.255,.105,.065), c=vec3(.150,.128,.118);
    if(p.y>q.b+.010*(n2-.5)&&uEpoch>1.&&R0<4.2){
      // Cono Mackenney, crecido desde 1961 sobre la herradura: escoria suelta y coladas finas de basalto.
      float L=p.y-(2.56-.74*R0+.075*R0*R0)+.03*n1, bl=vn(p*vec3(60.)); col=layers(L,.030,a*.85,b*1.15,c*.8,p,px,bump);
      float on=smoothstep(.62,.66,vn(vec3(L*13.+.4*n1,1.,5.))); col=mix(col,vec3(.105,.098,.100)*(.55+.8*g)*(1.-.4*joint(p,vec3(.96,.2,.1),.045,.03)),on*.8); col*=.80+.45*bl;
    } else if(p.y>yb){
      // Volcán viejo y Cerro Grande: dos conos de capas que se apoyan uno contra el otro.
      float h0=2.54-.62*R0+.062*R0*R0, h1=2.50-.70*R1+.080*R1*R1, L=p.y-max(h0,h1)+.04*n1, k=smoothstep(-.05,.05,h1-h0); vec3 a1=mix(vec3(.130,.112,.104),vec3(.150,.138,.130),k), c1=mix(vec3(.275,.215,.165),vec3(.300,.268,.225),k);
      col=layers(L,.046,a1,mix(b*.85,vec3(.235,.150,.100),k),c1,p,px,bump); float on=smoothstep(.64,.69,vn(vec3(L*8.+.5*n1+k*3.,3.,5.))); col=mix(col,vec3(.165,.150,.146)*(.55+.8*g)*(1.-.4*joint(p,vec3(.97,.15,.1),.07,.03)),on*.85);
      float neck=1.-smoothstep(.09,.12,abs(p.x+2.05+.05*sin(p.y*4.))+.03*(n2-.5)+.4*abs(p.z)); col=mix(col,vec3(.215,.180,.165)*(.55+.8*g)*(1.-.35*joint(p,vec3(.2,.97,.1),.08,.03)),neck*k);
    } else if(p.y>yg){
      // Relleno de la caldera de Amatitlán: pómez y ceniza claras, con lavas viejas, cortado por fallas.
      float ft=p.x+.22*p.y+.3*(n1-.5), of=.20*step(3.1,ft)-.24*step(ft,-3.3)-.22*step(ft,-5.6), y=p.y+of+.26*n1, v1=vn(vec3(p.x*.12,y*5.2,5.)), v2=mix(.5,vn(vec3(p.x*.5,y*24.,8.)),clamp(1.4-px*9.,0.,1.));
      vec3 tb=mix(vec3(.390,.340,.275),vec3(.520,.465,.385),v2), lv=mix(vec3(.140,.128,.126),vec3(.215,.185,.170),v2); col=mix(tb,lv,smoothstep(.50,.60,v1*.75+n2*.25))*(.48+.68*g); bump=(v2-.5)*.7;
      float f1=min(min(abs(ft-3.1),abs(ft+3.3)),abs(ft+5.6)); col*=1.-.6*(1.-smoothstep(.0,.03+px,f1)); col*=1.-.30*joint(p,vec3(.98,.12,.1),.34,.016);
    } else {
      float sp=vn(p*vec3(48.)), sp2=vn(p*vec3(19.)+4.); vec3 gr=mix(vec3(.180,.170,.168),vec3(.335,.308,.290),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*20.,.35,1.)))*(.64+.5*g2)*(.84+.3*n1);
      float jo=joint(p,vec3(.93,.30,.12),.75,.018)+.6*joint(p+3.,vec3(-.4,.9,.1),1.05,.015); col=gr*(1.-.4*min(1.,jo)); bump=(g2-.5)*.7;
    }
    col=mix(col,vec3(.62,.50,.34)*(.55+.7*g),sd*(1.-smoothstep(.022,.045+px,d1+.02*(n2-.5)))); col*=1.-.55*sd*(1.-smoothstep(.0,.008+px,abs(d1-.036)));
    return col; }`,
};
