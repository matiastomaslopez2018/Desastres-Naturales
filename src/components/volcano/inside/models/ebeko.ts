import type { InsideModel } from './types';

const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/**
 * Ebeko. Bloque girado: se mira desde el este, con el norte a la derecha; el corte pasa por los tres cráteres viejos y por el nuevo (Korbut), en x = z = 0.
 * `grow`: 0 = antes de 2018 (relieve medido); 1 = con el cráter Korbut (dibujado con medidas publicadas).
 * El magma no sube por un caño abierto: sube en gotas alargadas, una atrás de otra (Belousov y otros, 2021), desde una zona a 4 a 6 km de profundidad
 * (Belovezhets y otros, 2023; tomografía de atenuación de 2026). Las gotas miden menos de 40 m de radio; acá están dibujadas hasta 5 veces más grandes, y suben muchísimo más rápido.
 */
export const EBEKO_MODEL: InsideModel = {
  top: 2.2, bottom: -7.5,
  bodies: [
    { c: [0.15, -4.0, 0], hot: 0.85, s: [1.5, 0.42, 0.8], swell: true, tilt: 4 }, { c: [-0.55, -4.75, 0], hot: 0.7, s: [1.2, 0.3, 0.7], tilt: -5 }, { c: [0.7, -5.0, 0], hot: 0.6, s: [0.8, 0.2, 0.5], tilt: 3 },
  ],
  dikes: [],
  pathX: { glsl: 'float k=1.-smoothstep(-.6,.85,y); return k*(.10*sin(y*1.9+.4)+.05*sin(y*4.3));', js: (y) => { const k = 1 - smooth(-0.6, 0.85, y); return k * (0.1 * Math.sin(y * 1.9 + 0.4) + 0.05 * Math.sin(y * 4.3)); } },
  wind: [-0.35, 0.9],
  dome: { r: 0.31, tephra: true, bare: [0.125, 0.112, 0.102] },
  conduit: { bottom: 0.84, wide: [0, 0.5] },
  snow: [9, 10], photo: 1.5, ember: true,
  bubbles: { from: -3.6, rise: 4.3, conduit: 0.86 },
  strata: `
  float melt(vec3 p,float n1,float n2){ return .8*(1.-smoothstep(.72,1.25,length((p-vec3(0.,-4.4,0.))/vec3(2.7,1.25,1.4))+.6*(n1-.5))); }
  // Una gota de magma cada 0,85 km, alargada y torcida; la de arriba se deshace al llegar al agua. Devuelve la distancia al borde (1 = borde).
  float blob(vec3 p,float n2,out float up){
    float st=.85, v=p.y-uTime*.012, i=floor(v/st), y=(fract(v/st)-.5)*st, h=h31(vec3(i,3.,7.)); up=p.y-y;
    float a=smoothstep(-3.75,-3.1,up)*(1.-smoothstep(.70,.86,up)), ry=.23*(.8+.4*h)*a+.001, rx=.115*(.8+.45*h)*(.55+.45*a)*a*mix(1.,.62,smoothstep(-1.,.6,up))+.001;
    return length(vec3((p.x-pathX(p.y)-.05*(h-.5))/rx,y/ry,p.z/rx))+.35*(n2-.5); }
  vec3 ember(vec3 p,float n1,float n2){
    float up, k=blob(p,n2,up), in1=1.-smoothstep(.90,1.,k), f=fbm(vec3(p.x*20.,(p.y-uTime*.02)*13.,2.));
    return in1*mix(vec3(.20,.014,.001),vec3(1.9,.36,.035),smoothstep(.30,.72,f+.25*(1.-k)))*(1.-.65*smoothstep(.7,1.,k))+vec3(1.,.16,.018)*.30*(1.-in1)*exp(-max(0.,k-1.)*1.5)*(.5+n2)*step(-3.4,up); }
  vec3 strata(vec3 p,float n1,float n2,float px,out float bump){
    bump=0.; vec3 col; float g=dn(p,px), g2=dn(p*3.1+7.,px), h=hgt(p.xz), d=h-p.y;
    float yb=.20+.05*sin(p.x*.8)+.14*(n1-.5), yg=-1.75+.35*sin(p.x*.45+1.)+.6*(n1-.5);
    if(p.y>yb){
      // Cordón volcánico: coladas de andesita y capas de ceniza, casi acostadas, que acompañan el terreno.
      col=layers(p.y*.75+.25*h+.05*n1+.05*abs(p.x),.042,vec3(.128,.118,.114),vec3(.195,.130,.100),vec3(.262,.232,.198),p,px,bump);
    } else if(p.y>yg){
      // Rocas volcánicas y sedimentos del Neógeno, más viejos.
      float y=p.y+.12*sin(p.x*.6+.6)+.16*n1, bd=vn(vec3(p.x*.3,y*4.6,1.)), b2=mix(.5,vn(vec3(p.x*.9,y*19.,4.)),clamp(1.4-px*12.,0.,1.)); col=mix(vec3(.125,.128,.112),vec3(.300,.278,.215),smoothstep(.3,.7,bd*.6+b2*.4))*(.5+.8*g);
      col=mix(col,vec3(.115,.108,.108)*(.55+.8*g),smoothstep(.56,.66,vn(vec3(3.,y*2.6,p.x*.2)))*.85); bump=(b2-.5)*.5;
    } else {
      // Granito y granodiorita, con intrusiones oscuras.
      float sp=vn(p*vec3(26.)), sp2=vn(p*vec3(11.)+4.); col=mix(vec3(.185,.174,.170),vec3(.345,.318,.292),mix(.5,smoothstep(.30,.70,sp*.6+sp2*.4),clamp(1.25-px*14.,.35,1.)))*(.66+.52*g2)*(.86+.28*n1);
      col=mix(col,vec3(.115,.110,.112)*(.6+.7*g),smoothstep(.54,.60,fbm(p*vec3(.7,.22,.7)+5.))*.8); bump=(g2-.5)*.7;
    }
    // Roca fracturada con gas alrededor del camino del magma.
    float nz=1.-smoothstep(.9,1.6,abs(p.z)), ax=abs(p.x-pathX(p.y)), ga=(1.-smoothstep(.12,.62,ax+.55*(n1-.5)+.12*(n2-.5)))*smoothstep(-3.9,-2.4,p.y)*nz;
    float po=clamp((fbm(p*34.)-.5)*1.5+.5+.25*(g2-.5),0.,1.); vec3 gc=mix(vec3(.115,.105,.100),vec3(.42,.40,.36),smoothstep(.40,.66,po))*(.7+.5*g); col=mix(col,gc,ga*.55); bump=mix(bump,(po-.5)*1.1,ga*.7);
    // Agua metida en la roca floja y cocida por los gases, cerca de la cumbre: baja hacia los costados.
    float wt=.045+.05*n1+.02*sin(p.x*9.), wd=.34-.12*smoothstep(.4,1.2,abs(p.x+.25)), ww=smoothstep(wt-.012,wt+.012,d)*(1.-smoothstep(wd-.05,wd+.05,d+.08*(n2-.5)))*(1.-smoothstep(.75,1.25,abs(p.x+.25)+.4*(n1-.5)));
    float al=(1.-smoothstep(wd-.08,wd+.10,d+.10*(n2-.5)))*(1.-smoothstep(.75,1.25,abs(p.x+.25)+.4*(n1-.5))); ww*=nz; al*=nz; col=mix(col,mix(vec3(.46,.42,.33),vec3(.50,.41,.17),smoothstep(.52,.70,n2))*(.45+.8*g)*(.8+.4*po),al*.62);
    float dr=smoothstep(.40,.60,po); vec3 wc=mix(vec3(.060,.150,.190),vec3(.16,.43,.52),dr)*(.7+.5*g); col=mix(col,wc,ww*.80);
    // Donde el magma toca el agua: vapor que sube.
    float st=(1.-smoothstep(.03,.17,abs(p.x)+.07*(n2-.5)))*(1.-smoothstep(.16,.34,d))*smoothstep(.60,.80,p.y), sv=smoothstep(.48,.74,vn(vec3(p.x*52.,(p.y-uTime*.09)*24.,p.z*30.))); col=mix(col,vec3(.62,.70,.72),st*sv*(.35+.6*uPulse)*.85);
    if(p.y<=yb){ float jo=joint(p,vec3(.93,.30,.12),.55,.018); col*=1.-.30*min(1.,jo); }
    return col; }`,
};
