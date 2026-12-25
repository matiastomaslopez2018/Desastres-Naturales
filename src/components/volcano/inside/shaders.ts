/*
 * Sombreadores del corte geológico, comunes a todos los volcanes. Lo propio de cada uno (capas, cráter, conducto) viene de `models/`.
 * Ejes en km: x hacia el oeste, y altura sobre el mar, z hacia el norte; el cráter en x = z = 0.
 * El interior es una función del punto (x, y, z): la misma roca se ve en el corte, a cualquier profundidad, y en las paredes del bloque.
 */
import type { Crater, InsideModel } from './models/types';
import { slideGLSL, slideRun } from './slide';
import { framesGLSL, framesPaint, seaFrag as sf, seaVert as sv, seaWallFrag as swf } from './frames';

const f = (x: number) => (Number.isInteger(x) ? `${x}.` : String(x));

const NOISE = `
  // El 5e-5 evita que el redondeo de la placa de video dé 0 en una celda y 1 en la de al lado: se veían cortes rectos en la roca.
  float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)+5e-5); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
  float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<OCT;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }
  // Grano que se ajusta solo a la escala: de cerca o de lejos, siempre mide unos pocos píxeles.
  float dn(vec3 p,float px){ p.xy=mat2(.8,.6,-.6,.8)*p.xy; float l=clamp(log2(.18/px),1.,11.), i=floor(l); return mix(vn(p*exp2(i)),vn(p*exp2(i+1.)),l-i); }
`;

/** Todos los cráteres tallados: el central y los demás. */
export const cratersOf = (m: InsideModel) => [...(m.crater ? [{ ...m.crater, at: [0, 0] as [number, number] }] : []), ...(m.craters ?? [])];

/**
 * Relieve que crece desde el centro: x = altura actual, y = altura anterior. grown() da cuánto avanzó el frente en ese punto (0 a 1)
 * y spineAt() la espina de lava sólida.
 */
const grow = (d: NonNullable<InsideModel['dome']>) => `
  uniform float uGrow,uSpine;
  float grown(vec2 p){ return smoothstep(0.,1.,uGrow*2.3-1.3*length(p)/${f(d.r)}); }
  float spineAt(vec2 p){ ${d.spine ? `float r=length(p*vec2(1.,1.35))+.010*sin(p.x*190.+p.y*70.)+.008*sin(p.y*260.); return uSpine*${f(d.spine.h)}*(1.-smoothstep(${f(+(d.spine.r * 0.62).toFixed(4))},${f(d.spine.r)},r))*(.88+.12*sin(p.x*90.+1.)*sin(p.y*110.)-p.x*1.6);` : 'return 0.;'} }`;

/** Tres épocas: q = altura de hoy, de antes y del pozo. De 0 a 1 baja el piso; de 1 a 2 sube una superficie de lava a nivel. */
const epoch = (e: NonNullable<InsideModel['epochs']>) => `
  uniform float uEpoch;
  float level(){ return mix(${f(e.fill?.[0] ?? 0)},${f(e.fill?.[1] ?? 0)},uEpoch-1.); }
${e.lava ? `
  // Colada que avanza desde la boca: 0 donde todavía no llegó, 1 donde ya tiene su espesor de hoy.
  float behind(vec2 p){ float a=atan(p.y,p.x); return (uEpoch-1.)*1.25-length(p)*(1.+.05*sin(a*5.)+.04*sin(a*11.+2.))/${f(e.lava.r)}; }
  float front(vec2 p){ return smoothstep(0.,.20,behind(p)); }
  float flood(vec3 q,vec2 p){ return uEpoch<1.?mix(q.g,q.b,uEpoch):mix(q.b,q.r,front(p)); }` : ''}
  float epochs(vec3 q){ return uEpoch<1.?mix(q.g,q.b,uEpoch):${e.cone && !e.lake ? 'mix(q.b,q.r,min(1.,uEpoch-1.))' : '(uEpoch>1.999?q.r:min(max(q.b,level()),q.r))'}; }`;

/** Altura del terreno (km) con los cráteres tallados: el modelo de 30 m no llega a resolver el fondo. */
const height = (m: InsideModel) => `
  uniform sampler2D uH;${m.dome ? grow(m.dome) : ''}${m.epochs ? epoch(m.epochs) : ''}
  vec2 huv(vec2 p){ return vec2((8.-p.x)/16., (8.-p.y)/16.)*(640./641.)+.5/641.; }
  ${m.dome ? 'float before(vec2 p){ return texture2D(uH,huv(p)).g; }' : ''}
  ${m.epochs ? `vec3 relief(vec2 p){ vec3 q=texture2D(uH,huv(p)).rgb; float r; ${cratersOf(m).map((c) => `r=length(p-vec2(${c.at.map(f).join(',')})); if(r<${f(c.r)}) q.g=min(q.g, mix(${f(c.floor)},${f(c.rim)},smoothstep(${f(c.r0)},${f(c.r1)},r)));`).join(' ')} return q; }` : ''}
  ${m.epochs?.slide ? `uniform float uBulge; ${slideGLSL(m.epochs.slide)}` : ''}
  ${m.frames ? `uniform float uEpoch; ${framesGLSL(m.frames)}` : ''}
  float hgt(vec2 p){
    ${m.frames ? 'return framesH(p);' : ''}
    ${m.epochs?.slide ? 'if(uEpoch<1.){ vec3 o; float mv; return slideH(p,-99.,o,mv); } vec3 qs=relief(p); return uEpoch>1.999?qs.r:' + (m.epochs.slide.mid ? 'grownH(p);' : 'mix(qs.b,qs.r,domeG(p));') : m.epochs ? `return ${m.epochs.lava ? 'flood(relief(p),p)' : 'epochs(relief(p))'};` : ''}
    ${m.dome ? 'vec2 q=texture2D(uH,huv(p)).rg; float h=mix(q.g,q.r,grown(p))+spineAt(p), r;' : 'float h=texture2D(uH, huv(p)).r, r;'}
    ${cratersOf(m).map((c) => `r=length(p-vec2(${c.at.map(f).join(',')})); if(r<${f(c.r)}) h=min(h, mix(${f(c.floor)},${f(c.rim)},smoothstep(${f(c.r0)},${f(c.r1)},r)));`).join('\n    ')}
    return h; }
`;

const OUT = `
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export const rockVert = 'varying vec3 vP; varying vec3 vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }';

/** Mar, con `frames`: superficie y caras del corte. */
export const seaVert = (m: InsideModel) => sv(m.frames!, height(m)), seaFrag = (m: InsideModel) => sf(m.frames!, NOISE, height(m)), seaWallFrag = (m: InsideModel) => swf(m.frames!, NOISE, height(m));

/** Radio de la pared del cráter a la altura y, y superficie del domo chato: abombada y con borde empinado; al hundirse, el centro baja como un pistón. */
const wallR = (c: Crater) => `float wallR(float y){ float t=(y-${f(c.floor)})/${f(+(c.rim - c.floor).toFixed(4))}; return ${f(c.r0 + 0.001)}+${f(+(c.r1 - c.r0).toFixed(4))}*(.5+(t-.5)*.68); }`;
const crustTop = (c: Crater) => `${wallR(c)}
  uniform float uSag; float crustTop(vec2 p){ float R=wallR(uLake), q=length(p)/R; return uLake+.013*(1.-pow(min(q,1.),5.))-uSag*(.026*(1.-smoothstep(.60,.72,q))+.012*(1.-smoothstep(.30,.42,q)))+.0035*(vn(vec3(p*95.,3.))-.5)*(1.-smoothstep(.9,1.,q)); }`;

export const rockFrag = (m: InsideModel) => `
  varying vec3 vP; varying vec3 vN;
  uniform float uCut,uTime,uR,uNight,uHeat,uPulse,uLake,uMag; uniform vec3 uSun; uniform vec4 uC[${m.bodies.length}]; uniform vec3 uS[${m.bodies.length}]; uniform vec2 uT[${m.bodies.length}]; uniform int uFace;
  ${NOISE}${height(m)}${m.crust ? crustTop(m.crater!) : ''}
  // Trazado del conducto y de los diques que lo alimentan.
  ${m.shift ? `uniform float uVentX; float pathX0(float y){ ${m.pathX.glsl} }
  float pathX(float y){ return pathX0(y)+uVentX*smoothstep(${m.shift.map(f).join(',')},y); }` : `float pathX(float y){ ${m.pathX.glsl} }`}
  // Diaclasas: planos casi rectos, interrumpidos, en la dirección n y cada "sp" km.
  float joint(vec3 p, vec3 n, float sp, float w){ float a=abs(fract(dot(p,n)/sp+.55*vn(p/sp*.55))-.5); return (1.-smoothstep(0.,w,a))*smoothstep(.42,.62,vn(p/sp*.8+n*9.)); }
  /*
   * Capas volcánicas, como en un afloramiento: un fondo de escoria y ceniza estratificadas y, encima, coladas que se acuñan de costado.
   * Las coladas tienen centro macizo con diaclasas y base y techo de bloques rojizos. L = altura en la pila, th = espesor típico.
   */
  vec3 layers(float L, float th, vec3 a, vec3 b, vec3 c, vec3 p, float px, out float bump){
    float g=dn(p,px), g2=dn(p*.27+5.,px), wob=.30*vn(p*4.5)+.08*vn(p*24.)+.03*vn(p*95.);
    float tl=th*.42, v=L/tl+2.6*vn(p*.8+3.)+wob*.8; v+=.33*sin(v*2.3)+.36*sin(v*.83+1.);
    float i=floor(v), f=fract(v), h=h31(vec3(i,11.,5.)), lod=clamp(1.2-px/tl*1.6,0.,1.);
    vec3 col=mix(b,c,smoothstep(.40,.50,h))*mix(.55,1.25,h31(vec3(i,2.,9.)));
    float fr=mix(4.,11.,h), lam=mix(.5,vn(vec3(p.x*3.,v*fr,p.z*3.)),clamp(1.5-px/tl*fr*2.6,0.,1.)); col*=mix(1.,(.68+.64*lam)*(.62+.38*smoothstep(0.,.12,f)),lod)*(.55+.9*smoothstep(.25,.7,g2)); bump=(lam-.5)*.45*lod;
    for(int k=0;k<2;k++){
      float s=float(k), t2=th*mix(.9,2.7,s), w=L/t2+mix(2.1,1.0,s)*vn(p*mix(.9,.55,s)+20.*(s+1.))+wob*mix(.9,.4,s); w+=.30*sin(w*2.1+s);
      i=floor(w); f=fract(w); h=h31(vec3(i,3.,7.+s)); float h2=h31(vec3(i,8.,2.+s));
      float ex=smoothstep(.40,.66,vn(vec3(i*7.31+s*3.,p.x*mix(2.3,1.1,s)+h*20.,p.z*1.2)));
      float e=.5*mix(.45,.96,h2)*ex-abs(f-.5)+.035*(g2-.5), aa=px/t2, in1=smoothstep(0.,aa*1.5+.012,e)*smoothstep(0.,.15,ex);
      in1*=1.-.5*smoothstep(.35,1.,aa);
      float rub=1.-smoothstep(.02,.15,e+.12*(vn(p*70.)-.5));
      vec3 core=a*mix(.72,1.75,h)*mix(vec3(1.05,1.,.94),vec3(.90,1.,1.16),h2);
      float jv=joint(p+vec3(0.,.12*L,0.),vec3(.93,.08,.35),.011*(1.+1.5*s),.05)*clamp(1.-px*230.,0.,1.); core*=(1.-.38*jv)*(.60+.80*g)*(.75+.5*vn(p*vec3(9.,30.,9.)));
      vec3 fl=mix(core,mix(b,a,.62)*(.35+1.2*smoothstep(.30,.66,g2))*(.7+.6*g),rub);
      // Contacto cocido: la colada enrojece lo que queda justo debajo.
      col=mix(col,vec3(.145,.055,.034)*(.6+.8*g),(1.-in1)*step(f,.5)*smoothstep(-.12,0.,e)*.55*lod*ex);
      col=mix(col,fl,in1); bump=mix(bump,.45*(1.-rub)+.12*(g-.5)-.3*jv,in1);
    }
    return col*(.70+.60*mix(g,g2,.35)); }
  ${m.strata}
  void main(){
    vec3 p=vP;
    if(uFace==0){ if(uCut>7.99) discard; } else if(p.z>uCut+.0005) discard;
    float px=length(fwidth(p)), h=hgt(p.xz);
    // El corte también muestra la lava que llena el fondo del cráter.
    bool pool=${m.crater ? `p.y>h&&p.y<${m.crust ? 'crustTop(p.xz)' : 'uLake'}&&length(p.xz)<${f(+(m.crater.r - 0.005).toFixed(4))}${m.epochs ? '&&uEpoch<.5' : ''}` : 'false'}; if(p.y>h&&!pool) discard;
${m.crust ? `    if(pool){
      // Domo por dentro: costra de bloques fríos arriba y contra la pared, y masa todavía caliente en el centro, que sube por el conducto.
      float dt=crustTop(p.xz)-p.y, g=dn(p,px), q=length(p.xz)/wallR(p.y), f=fbm(vec3(p.x*42.,(p.y-uTime*.0016)*60.,2.)), cold=max(1.-smoothstep(.006,.016,dt+.006*(vn(p*160.)-.5)),smoothstep(.72,.98,q+.10*(vn(p*90.)-.5)));
      vec3 blk=mix(vec3(.085,.078,.076),vec3(.205,.150,.125),smoothstep(.45,.70,vn(p*60.+4.)))*(.4+1.0*g)*mix(.45,1.,smoothstep(.22,.42,vn(p*210.)))*mix(1.,.22,uNight);
      float ck=1.-smoothstep(0.,.07,abs(fbm(p*vec3(38.,60.,38.))-.47)); vec3 c=mix(mix(vec3(.30,.020,.002),vec3(1.7,.34,.035),smoothstep(.30,.75,f+.25*(1.-q)))*(.18+.42*uPulse),blk+vec3(1.4,.20,.02)*ck*uPulse*.35,cold);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return; }
` : ''}${m.acid ? `    if(pool){
      // Agua ácida vista de costado: turquesa lechoso arriba, más oscura abajo, con columnas de burbujas.
      float dw=uLake-p.y, bb=smoothstep(.60,.80,vn(vec3(p.x*190.,(p.y-uTime*.018)*150.,2.)))*smoothstep(.10,.0,abs(p.x)); vec3 c=mix(vec3(.10,.42,.44),vec3(.035,.150,.165),smoothstep(0.,.055,dw))*(.85+.3*vn(p*60.))+vec3(.30,.34,.30)*bb; c*=mix(1.,.16,uNight);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return; }
` : ''}    if(pool){ float f=fbm(vec3(p.x*60.,(p.y-uTime*.012)*42.,2.)); vec3 c=mix(vec3(.30,.020,.002),vec3(2.0,.46,.05),smoothstep(.25,.72,f))*(.8+.8*uPulse*uPulse);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return; }
    float d=h-p.y;
    vec3 sp=p; ${m.frames ? 'float mvf; sp=srcOf(p,mvf);' : ''}${m.epochs?.slide ? 'float mvd=0.; if(uEpoch<1.) slideH(p.xz,p.y,sp,mvd);' : ''}
    float n1=fbm(sp*.9), n2=fbm(sp*5.+3.), bump=0.;
    vec3 col=strata(sp,n1,n2,px,bump), hotLava=vec3(0.);${m.ember ? '\n    hotLava=ember(sp,n1,n2);' : ''}
${m.epochs?.slide ? `    // Magma metido en el cono antes del derrumbe: viaja con los bloques.
    float ck=length((sp-vec3(${m.epochs.slide.crypto.c.map(f).join(',')}))/vec3(${m.epochs.slide.crypto.s.map(f).join(',')}))/pow(max(uBulge,.001),.333)+.22*(n2-.5)+.10*(vn(sp*22.)-.5), cin=(1.-smoothstep(.93,1.,ck))*step(.02,uBulge)*(1.-smoothstep(.55,.95,uEpoch)); float cv=fbm(vec3(sp.x*11.,(sp.y-uTime*.012)*13.,sp.z*9.));
    col=mix(col,vec3(.05,.03,.025),cin); hotLava=cin*mix(vec3(.20,.014,.001),vec3(1.9,.36,.035),smoothstep(.34,.74,cv+.20*(1.-ck)))*(1.-.7*smoothstep(.8,1.,ck));
    hotLava+=vec3(1.,.15,.015)*.22*uBulge*(1.-smoothstep(.0,.6,uEpoch))*(1.-cin)*exp(-max(0.,ck-1.)*4.)*(.5+n2);` : ''}
${m.dome?.tephra ? `    // Cono nuevo: ceniza y piedras sueltas en capas que siguen la ladera.
    float nw=smoothstep(.002,.008,p.y-before(p.xz)); if(nw>0.){ float tb; vec3 te=layers(p.y+.55*length(p.xz)+.01*n1,.012,vec3(.105,.100,.104),vec3(.150,.135,.128),vec3(.215,.200,.190),p,px,tb); col=mix(col,te,nw); bump=mix(bump,tb,nw); }` : m.dome ? `    // Lava nueva del domo: vidrio volcánico con bandas de flujo que nacen en el conducto, costra de bloques afuera y núcleo caliente.
    float bf=before(p.xz), nw=smoothstep(.004,.012,p.y-bf);
    if(nw>0.){
      float rv=length(p.xz), g=dn(p,px), wv=.10*n2+.05*vn(p*19.), th=atan(p.y-bf+.02,rv+.05);
      float bd=vn(vec3((length(vec2(rv,(p.y-bf)*1.7))+wv)*34.,th*1.5,1.)), bd2=vn(vec3((length(vec2(rv,(p.y-bf)*1.7))+wv)*120.,th*3.,4.));
      vec3 ry=mix(vec3(.050,.048,.052),vec3(.270,.225,.195),smoothstep(.30,.72,bd*.65+bd2*.35))*(.65+.7*g);
      float skin=1.-smoothstep(.012,.060,d+.03*(n2-.5)), base2=1.-smoothstep(.0,.035,p.y-bf+.02*(n2-.5));
      vec3 blk=mix(vec3(.30,.25,.215),vec3(.33,.165,.095),smoothstep(.45,.7,n2))*(.35+.9*dn(p*.4+2.,px))*(.6+.6*smoothstep(.25,.6,vn(p*60.)));
      ry=mix(ry,blk,max(skin,base2*.8)); col=mix(col,ry,nw); bump=mix(bump,(bd2-.5)*.5,nw);
      float core=smoothstep(.03,.20,d)*smoothstep(.0,.06,p.y-bf)*(1.-smoothstep(.55,1.25,rv)); float cv=fbm(vec3(p.x*9.,(p.y-uTime*.010)*13.,p.z*9.));
      hotLava=nw*core*mix(vec3(.10,.008,.001),vec3(1.5,.27,.025),smoothstep(.36,.78,cv+.22*(1.-smoothstep(0.,.5,rv))))*uPulse*1.35;
    }` : ''}
    // Luz: la cara del corte con un relieve sutil, y sombra suave bajo la superficie.
    vec3 N=normalize(vN+vec3(dFdx(bump),dFdy(bump),0.)*.9); float dif=max(0.,dot(N,uSun));
    float day=mix(1.,.16,uNight);
    vec3 lit=col*(vec3(.62,.70,.82)*.60+vec3(1.,.92,.80)*1.75*dif)*day*mix(.82,1.12,n2);
    lit*=1.-.35*exp(-d*26.);
    lit*=mix(1.,.55,1.-smoothstep(-18.,-2.,p.y));
    // Magma: conducto con convección (sube gas y magma caliente por el centro, baja desgasado por el borde).
    float cx=p.x-pathX(p.y), rad=uR*(1.+.35*(1.-smoothstep(${m.conduit.wide.map(f).join(',')},p.y)))*(1.+.22*(vn(vec3(p.y*9.,0.,2.))-.5));
    float rr=length(vec2(cx,p.z))/rad; vec3 em=hotLava;
    if(rr<1.&&p.y>${f(m.conduit.bottom)}&&p.y<uMag){
      float up=1.-rr*rr*1.7, sp=mix(.10,.42,uPulse), sc=.05/uR;
      float f1=fbm(vec3(cx*46.*sc,(p.y-uTime*sp*.55*uR/.03)*20.*sc,1.)), f2=fbm(vec3(cx*46.*sc,(p.y+uTime*sp*.22*uR/.03)*20.*sc,7.));
      float hot=clamp(mix(f2*.55,f1*1.35,smoothstep(-.35,.35,up))+.25*up,0.,1.2);
      em=mix(vec3(.16,.008,.001),vec3(2.1,.46,.045),smoothstep(.25,.95,hot))*(.9+1.3*uPulse*uPulse); em*=(1.-smoothstep(.84,1.,rr))*.92+.08; lit*=0.;
    } else if(p.y<uMag+.06&&p.y>${f(m.conduit.bottom - 0.1)}){ em+=vec3(1.,.15,.015)*.26*exp(-(rr-1.)*2.2)*(1.+uPulse)*(.4+1.2*n2); }
    // Calor alrededor de los cuerpos de magma y cristales con algo de líquido entre las lentes profundas.
    float glow=0.; for(int i=0;i<${m.bodies.length};i++){ vec3 a=p-uC[i].xyz; a.xy=vec2(a.x*uT[i].x+a.y*uT[i].y,a.y*uT[i].x-a.x*uT[i].y); a/=uS[i]; float k=length(a); float sd=(k-1.)*min(uS[i].x,min(uS[i].y,uS[i].z)); glow+=uC[i].w*exp(-max(0.,sd)*(uS[i].y>.3?5.:4.5)); }
    em+=vec3(1.,.15,.018)*glow*.17*uHeat*(.6+.8*n2);
    float mz=melt(p,n1,n2);
    float vein=1.-smoothstep(0.,.055,abs(fbm(p*vec3(1.5,3.4,1.5)+vec3(0.,-uTime*.012,0.))-.47));
    em+=mz*(vec3(.035,.005,.001)+vec3(.75,.10,.012)*vein*(.25+.75*vn(p*7.+uTime*.1)))*uHeat; lit*=1.-.25*mz;
    gl_FragColor=vec4(lit+em,1.);${OUT}`;

/** Cuerpos de magma en relieve: costra de cristales oscura en el borde, núcleo caliente en movimiento lento. uSwell los infla. */
export const magmaVert = `varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform float uSwell;
  void main(){ vec3 q=position*(1.+uSwell); vec4 w=modelMatrix*vec4(q,1.); vP=w.xyz; vN=normalize(normalMatrix*normal); vec4 m=viewMatrix*w; vV=normalize(-m.xyz); gl_Position=projectionMatrix*m; }`;
export const magmaFrag = `
  varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform float uTime,uHot,uCut,uScale,uZ; ${NOISE}
  void main(){
    if(abs(uCut-uZ)>1.6) discard;
    vec3 p=vP*uScale; float t=uTime*.05;
    vec3 w=vec3(fbm(p*1.1+vec3(0.,-t,0.)),fbm(p*1.1+vec3(5.,-t*1.3,2.)),fbm(p*1.1+9.)); float f=fbm(p*1.5+1.9*w+vec3(0.,-t*1.5,0.));
    float cr=vn(p*15.); float plate=smoothstep(.40,.62,f+.12*(cr-.5)+(uHot-.6)*.22);
    float fr=pow(1.-max(0.,dot(normalize(vN),vV)),1.6);
    vec3 crust=mix(vec3(.05,.022,.018),vec3(.12,.045,.03),cr)*(.5+.8*max(0.,vN.y));
    vec3 hot=mix(vec3(.42,.026,.002),vec3(2.1,.46,.045),smoothstep(.45,.88,f+(uHot-.6)*.3));
    vec3 c=mix(crust+vec3(.13,.009,.001),hot,plate); c*=mix(1.12,.38,fr); c+=vec3(.6,.07,.008)*fr*.35;
    gl_FragColor=vec4(c*(.62+.6*uHot),1.);${OUT}`;

/** Burbujas de gas. */
export const bubVert = 'varying vec3 n; varying vec3 v; void main(){ vec4 m=modelViewMatrix*instanceMatrix*vec4(position,1.); n=normalize(normalMatrix*mat3(instanceMatrix)*normal); v=normalize(-m.xyz); gl_Position=projectionMatrix*m; }';
export const bubFrag = `varying vec3 n; varying vec3 v; void main(){ float f=pow(1.-max(0.,dot(normalize(n),v)),2.2), s=pow(max(0.,dot(normalize(n),normalize(vec3(-.4,.7,.6)))),36.);
    gl_FragColor=vec4(vec3(1.9,.66,.13)*(.22+1.4*f)+vec3(1.3,1.1,.8)*s,.35+.5*f);${OUT}`;

/** Lago de lava: placas oscuras que se rompen y se mueven, con burbujas que estallan. */
export const lakeVert = 'varying vec3 vP; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }';
export const lakeFrag = (c: Crater) => `
  varying vec3 vP; uniform float uTime,uCut,uPulse; ${NOISE}
  void main(){
    // El borde del lago sigue la pared del cráter a esa altura.
    float lt=(vP.y-${f(c.floor)})/${f(+(c.rim - c.floor).toFixed(4))}; if(vP.z>uCut+.0005||length(vP.xz)>${f(c.r0 + 0.001)}+${f(+(c.r1 - c.r0).toFixed(4))}*(.5+(lt-.5)*.68)) discard;
    vec2 p=vP.xz*46.; float t=uTime*.16; vec2 fl=vec2(fbm(vec3(p*.6,t*.4)),fbm(vec3(p*.6+7.,t*.4)));
    vec2 q=p+2.2*fl+vec2(t*.5,0.); vec2 g=floor(q); float a=9.,b=9.;
    for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=vec2(float(i),float(j)); vec2 c=g+o+vec2(h31(vec3(g+o,1.)),h31(vec3(g+o,2.))); float d=length(q-c); if(d<a){ b=a; a=d; } else if(d<b) b=d; }
    float crack=1.-smoothstep(0.,.17+.25*uPulse,b-a), tex=fbm(vec3(p*5.,t));
    float burst=0.; for(int i=0;i<5;i++){ float k=float(i), T=uTime*.45+k*.37, n=floor(T), f=fract(T); vec2 c=(vec2(h31(vec3(n,k,3.)),h31(vec3(n,k,5.)))-.5)*2.6; float R=f*1.15+.001, d=length(p-c); burst+=(1.-smoothstep(R*.45,R,d))*(1.-f)*(1.-f)*2.; burst+=(1.-smoothstep(0.,.12,abs(d-R)))*(1.-f)*.7; }
    vec3 c=mix(vec3(.05,.03,.028)*(.5+tex),vec3(.42,.035,.004),.35*tex)+vec3(2.6,.56,.05)*crack*(.55+.7*tex)+vec3(3.4,1.0,.13)*burst*(.4+.9*tex)+vec3(1.3,.26,.025)*uPulse*tex;
    gl_FragColor=vec4(c,1.);${OUT}`;

/** Lago de agua ácida: turquesa lechoso, con manchas de azufre que flotan, burbujas y, si `uFrost` sube, una capa de hielo con agujeros. */
export const acidFrag = (c: Crater) => `
  varying vec3 vP; uniform float uTime,uCut,uPulse,uNight,uFrost,uMag; uniform vec3 uSun; ${NOISE}
  void main(){
    float lt=(vP.y-${f(c.floor)})/${f(+(c.rim - c.floor).toFixed(4))}; if(vP.z>uCut+.0005||length(vP.xz)>${f(c.r0 + 0.001)}+${f(+(c.r1 - c.r0).toFixed(4))}*(.5+(lt-.5)*.68)) discard;
    // Al secarse, el agua que queda se junta en un charco en el centro.
    vec2 p=vP.xz; if(length(p)>${f(c.r1)}*mix(.13,1.,smoothstep(${f(c.floor)},${f(+(c.floor + 0.022).toFixed(4))},vP.y))*(.9+.2*vn(vec3(p*40.,6.)))) discard;
    float t=uTime, a=vn(vec3(p*120.+vec2(t*.5,t*.3),1.)), b=vn(vec3(p*230.-vec2(t*.6,-t*.4),4.));
    vec3 N=normalize(vec3((a-.5)*.35,1.,(b-.5)*.35)); float sp=pow(max(0.,dot(reflect(-uSun,N),normalize(cameraPosition-vP))),60.);
    vec2 w=vec2(fbm(vec3(p*14.,t*.02)),fbm(vec3(p*14.+5.,t*.02)));
    vec3 col=mix(vec3(.070,.330,.360),vec3(.200,.560,.540),smoothstep(.30,.70,fbm(vec3(p*22.+w*3.,t*.03))));
    // Azufre: manchas amarillas y grises que el viento estira.
    float su=smoothstep(.56,.66,fbm(vec3((p+w*.05)*vec2(30.,58.)+vec2(t*.05,0.),7.))); col=mix(col,mix(vec3(.55,.52,.30),vec3(.42,.44,.40),b),su*.75);
    // Burbujeo del gas que entra por el fondo.
    float bu=0.; for(int i=0;i<4;i++){ float k=float(i), T=t*.5+k*.31, n=floor(T), g=fract(T); vec2 q=(vec2(h31(vec3(n,k,3.)),h31(vec3(n,k,5.)))-.5)*.11; float R=.004+.020*g, d=length(p-q); bu+=(1.-smoothstep(0.,.004,abs(d-R)))*(1.-g)+(1.-smoothstep(0.,.010,d))*(1.-g)*(1.-g); }
    col+=vec3(.40,.46,.42)*bu*(.25+uPulse)*(1.-uFrost);
    // Hielo: placas blancas; queda agua libre donde entra el calor.
    float hole=fbm(vec3(p*24.,2.))*.7+.6*exp(-dot(p-vec2(.03,.02),p-vec2(.03,.02))*300.), ice=smoothstep(0.,.05,uFrost*.86-hole+.02)*step(.01,uFrost); float ck=1.-smoothstep(0.,.03,abs(fbm(vec3(p*38.,9.))-.47));
    col=mix(col,vec3(.70,.76,.80)*(.8+.3*vn(vec3(p*90.,2.)))*(1.-.35*ck),ice);
    col=col*(vec3(.62,.70,.82)*.55+vec3(1.,.92,.80)*1.1*max(0.,dot(N,uSun)))+vec3(1.,.95,.85)*sp*.5*(1.-ice);
    col*=mix(1.,.14,uNight); if(uMag>${f(c.floor)}){ float cz=fbm(vec3(p*60.,t*.3)); col=mix(vec3(.10,.012,.002),vec3(2.6,.62,.06),smoothstep(.35,.62,cz)); }
    gl_FragColor=vec4(col,1.);${OUT}`;

/** Lago de otro cráter: agua quieta de un color dado, con manchas y reflejo del sol. */
export const poolFrag = `
  varying vec3 vP; uniform float uTime,uCut,uNight; uniform vec3 uSun,uCol; ${NOISE}
  void main(){
    if(vP.z>uCut+.0005) discard;
    vec2 p=vP.xz; float t=uTime, a=vn(vec3(p*120.+vec2(t*.5,t*.3),1.)), b=vn(vec3(p*230.-vec2(t*.6,-t*.4),4.));
    vec3 N=normalize(vec3((a-.5)*.35,1.,(b-.5)*.35)); float sp=pow(max(0.,dot(reflect(-uSun,N),normalize(cameraPosition-vP))),60.);
    vec3 col=uCol*(.72+.56*fbm(vec3(p*24.,t*.03)));
    col=(col*(vec3(.62,.70,.82)*.55+vec3(1.,.92,.80)*1.1*max(0.,dot(N,uSun)))+vec3(1.,.95,.85)*sp*.4)*mix(1.,.14,uNight);
    gl_FragColor=vec4(col,1.);${OUT}`;

/** Domo chato en el fondo del cráter: bloques oscuros, crestas y grietas en anillo con brasa. */
export const crustVert = (c: Crater) => `varying vec3 vP; varying float vQ; uniform float uLake; ${NOISE}${crustTop(c)}
  void main(){ float R=wallR(uLake)+.002; vec3 q=vec3(position.x*R,0.,position.z*R); q.y=crustTop(q.xz)+.0008; vQ=length(position.xz); vP=q; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`;
export const crustFrag = `
  varying vec3 vP; varying float vQ; uniform float uTime,uCut,uPulse,uNight,uSag; uniform vec3 uSun; ${NOISE}
  void main(){
    if(vP.z>uCut+.0005) discard;
    vec2 p=vP.xz; float px=length(fwidth(vP)), wob=.055*(fbm(vec3(p*26.,1.))-.5)*2., q=vQ+wob;
    // Bloques: celdas de dos tamaños, con sombra entre una y otra.
    float a=9.,b=9.; vec2 s=p*150., g=floor(s); vec2 id=g;
    for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=g+vec2(float(i),float(j)); vec2 c=o+vec2(h31(vec3(o,1.)),h31(vec3(o,2.))); float d=length(s-c); if(d<a){ b=a; a=d; id=o; } else if(d<b) b=d; }
    float gap=1.-smoothstep(.02,.20,b-a), h=h31(vec3(id,5.)), fine=vn(vec3(p*620.,2.));
    float ring=abs(fract(q*5.5-uTime*.012*uPulse)-.5)*2., fold=smoothstep(.15,.9,ring);
    vec3 N=normalize(cross(dFdx(vP),dFdy(vP))); if(N.y<0.) N=-N; N=normalize(N+vec3((h-.5)*.7,0.,(h31(vec3(id,9.))-.5)*.7));
    vec3 c=mix(vec3(.105,.098,.096),vec3(.235,.170,.140),smoothstep(.55,.85,h))*(.55+.6*fine)*(.62+.45*fold)*mix(1.,.30,gap);
    c*=(vec3(.62,.70,.82)*.55+vec3(1.,.92,.80)*1.5*max(0.,dot(N,uSun)))*mix(1.,.10,uNight);
    // Fracturas en anillo: por ahí escapa el gas. Al hundirse el centro se abren y se cierran.
    float rf=1.-smoothstep(0.,.022,abs(q-.66)), rf2=1.-smoothstep(0.,.016,abs(q-.36)), edge=1.-smoothstep(0.,.05,abs(q-.97)), vein=1.-smoothstep(0.,.035,abs(fbm(vec3(p*34.,3.))-.47));
    float heat=max(max(rf,rf2*.8)*(.45+.55*vn(vec3(p*70.,uTime*.2))),max(edge*.8,vein*smoothstep(.75,.0,q)))*mix(.55,1.,gap);
    c+=vec3(1.9,.36,.035)*heat*uPulse*mix(.55,1.15,uNight)+vec3(1.2,.16,.015)*gap*uPulse*.35*(1.-q)*mix(.5,1.,uNight);
    gl_FragColor=vec4(c,1.);${OUT}`;

/** Pluma: cada bocanada nace en el cráter, sube, se abre y el viento la lleva. Todo en la placa de video. */
export const plumeVert = `
  attribute vec4 seed; uniform vec3 uVent; uniform vec3 uFis[6]; uniform float uFisN; uniform vec2 uWind; uniform float uTime,uScale,uTop,uAmt,uAsh,uLife,uNight,uBurst,uWarm; varying float vA; varying vec3 vC; varying float vR;
  void main(){
    // En una explosión suelta todas las bocanadas nacen casi juntas; si no, salen sin pausa.
    float a=fract(seed.x+uTime/uLife), on=1.; if(uBurst>=0.){ a=(uBurst-seed.x*seed.x*7.)/uLife; on=step(0.,a)*step(a,1.); a=clamp(a,0.,1.); } float s=1.-exp(-a*mix(2.6,5.,uAsh)), H=uTop*(.55+.45*seed.w)*s;
    float w=mix(.035+.12*H,.06+.17*H,uAsh)*(1.+uAsh*1.3*smoothstep(.62,1.,s)*seed.w);
    float th=seed.y*6.2832+a*2.*(seed.z-.5), rr=w*sqrt(seed.z);
    vec3 p=(uFisN>.5?uFis[int(floor(fract(seed.w*91.7)*uFisN*.999))]:uVent)+vec3(cos(th)*rr,H+(seed.y-.5)*w*.5,sin(th)*rr);
    float wd=(.38*a*a+.10*a)*uTop*mix(.9,1.5,uAsh*smoothstep(.15,.7,a)), wc=.16*a*a*uTop; p.xz+=uWind*wd+uWind.yx*wc;
    vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m;
    gl_PointSize=min(420.,w*mix(1.5,1.25,uAsh)*uScale/max(.05,-m.z));
    vA=on*uAmt*smoothstep(0.,.06,a)*pow(1.-a,mix(1.3,.8,uAsh))*mix(.15,mix(.5,.66,smoothstep(5.,12.,uTop)),uAsh)*step(seed.w*.98,uAmt+.25);
    float l=.62+.38*(sin(th)*.75+.35*(seed.y-.5));
    vec3 st=mix(vec3(.86,.88,.90)*l,vec3(.20,.175,.16)*(.6+.8*l),uAsh); st*=mix(1.,.30,uNight)*mix(1.,.62+.76*fract(seed.w*57.3),smoothstep(5.,12.,uTop));
    vC=st+uWarm*(vec3(1.7,.32,.04)*uAsh*uNight*(uBurst>=0.?exp(-H*1.1-uBurst*.55)*1.5:exp(-H*.95)*1.1)+vec3(.75,.15,.03)*uNight*(1.-uAsh)*exp(-H*9.)); vR=seed.y;
  }`;
export const plumeFrag = `uniform sampler2D map; varying float vA; varying vec3 vC; varying float vR;
  void main(){ vec2 c=gl_PointCoord-.5; float a=vR*6.28; c=mat2(cos(a),-sin(a),sin(a),cos(a))*c+.5; vec4 t=texture2D(map,c); float k=t.a*vA; if(k<.004) discard; gl_FragColor=vec4(vC*(.55+.6*t.r),k);${OUT}`;

/** Fuente de lava: proyectiles con trayectoria balística que se enfrían al caer. */
export const fountVert = `
  attribute vec4 seed; uniform vec3 uFrom; uniform vec3 uFis[6]; uniform float uFisN; uniform float uTime,uScale,uAmt,uTopF,uBurst; varying float vA; varying vec3 vC;
  void main(){
    float per=mix(2.4,4.2,seed.x), a=fract(seed.y+uTime/per), on=1.; if(uBurst>=0.){ a=(uBurst-seed.y*seed.y*2.2)/(per*1.5); on=step(0.,a)*step(a,1.); a=clamp(a,0.,1.); } float H=uTopF*(.18+.82*pow(seed.z,1.7)), v=4.*H, y=v*a-v*a*a;
    float th=seed.w*6.2832, sp=(.10+.36*fract(seed.x*17.3))*uTopF; vec3 p=(uFisN>.5?uFis[int(floor(fract(seed.x*91.7)*uFisN*.999))]:uFrom)+vec3(cos(th)*sp*a-.10*uTopF*a*a,y-.5*smoothstep(.85,1.,a)*sp,sin(th)*sp*a);
    vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m;
    gl_PointSize=clamp((.012+.026*fract(seed.w*31.))*(.02+uTopF*.75)*uScale/max(.05,-m.z),1.2,26.);
    float c=1.-a; vA=on*step(seed.x*.98,uAmt)*step(.02,uAmt)*(1.-smoothstep(.86,1.,a)); vC=mix(vec3(.75,.055,.006),vec3(5.2,1.75,.28),c*c);
  }`;
export const fountFrag = `varying float vA; varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5); float k=(1.-smoothstep(.12,.5,d))*vA; if(k<.01) discard; gl_FragColor=vec4(vC*k,k);${OUT}`;

export const bgVert = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,1.,1.); }';
export const bgFrag = `varying vec2 v; uniform float uNight,uDeep; void main(){ vec3 d=mix(vec3(.40,.50,.58),vec3(.075,.17,.30),smoothstep(.1,1.,v.y)), n=mix(vec3(.035,.035,.05),vec3(.006,.009,.02),v.y), k=mix(vec3(.030,.033,.040),vec3(.012,.014,.019),length(v-.5)*1.3);
    gl_FragColor=vec4(mix(mix(d,n,uNight),k,uDeep),1.);${OUT}`;

/** Terreno: se suma al material estándar de three.js. */
export const terrainPars = (m: InsideModel) => `${m.frames?.photo2 ? 'uniform sampler2D uPhoto2; ' : ''}uniform float uCut,uTime,uLahar,uNight,uGlow,uKind,uAshfall,uIce,uGrow,uPulse; uniform sampler2D uFlow; varying vec3 vW; varying vec2 vG; ${m.epochs?.lava ? epoch(m.epochs) : m.frames ? height(m) : 'uniform float uEpoch;'} ${NOISE}${m.epochs?.slide ? `uniform float uBulge; varying vec3 vO; float n3x(vec3 p){ return vn(p*vec3(3.,0.,3.)); } ${slideRun(m.epochs.slide)}` : ''}`;
/** Vértices del terreno que crece: mezcla la altura y la normal de antes y de ahora, y suma la espina. vG = avance y lava nueva (km). */
export const terrainVertPars = (m: InsideModel) => `varying vec3 vW; varying vec2 vG; ${m.frames ? height(m) : ''}${m.dome ? `attribute float yb; attribute vec3 nb; ${grow(m.dome)}` : ''}${m.epochs ? `attribute float yb,yp; attribute vec3 nb,np; ${epoch(m.epochs)}` : ''}${m.epochs?.slide ? `uniform sampler2D uH; uniform float uBulge; varying vec3 vO; vec2 huv(vec2 p){ return vec2((8.-p.x)/16., (8.-p.y)/16.)*(640./641.)+.5/641.; } vec3 relief(vec2 p){ return texture2D(uH,huv(p)).rgb; } ${slideGLSL(m.epochs.slide)}` : ''}`;
export const terrainNormal = (m: InsideModel) => (m.frames ? `float fh=hgt(position.xz); const float ee=.022; vec3 objectNormal=normalize(vec3(hgt(position.xz-vec2(ee,0.))-hgt(position.xz+vec2(ee,0.)),2.*ee,hgt(position.xz-vec2(0.,ee))-hgt(position.xz+vec2(0.,ee))));` : m.epochs?.slide ? `vec3 objectNormal=normal; vec3 so=position; float smv=0., sh=position.y;
  if(uEpoch<1.){ vec3 o2; float m2; sh=slideH(position.xz,-99.,so,smv); slideH(position.xz,sh-.0004,so,m2);
    if(uEpoch<.001&&uBulge<.001) objectNormal=nb; else { const float ee=.022; objectNormal=normalize(vec3(slideH(position.xz-vec2(ee,0.),-99.,o2,m2)-slideH(position.xz+vec2(ee,0.),-99.,o2,m2),2.*ee,slideH(position.xz-vec2(0.,ee),-99.,o2,m2)-slideH(position.xz+vec2(0.,ee),-99.,o2,m2))); } }
  else if(uEpoch<1.999){ ${m.epochs.slide.mid ? 'const float ee=.022; vec2 q=position.xz; sh=grownH(q); objectNormal=normalize(vec3(grownH(q-vec2(ee,0.))-grownH(q+vec2(ee,0.)),2.*ee,grownH(q-vec2(0.,ee))-grownH(q+vec2(0.,ee))));' : 'float dg=domeG(position.xz); objectNormal=normalize(mix(np,normal,dg)); sh=mix(yp,position.y,dg);'} }` : m.epochs?.lava ? 'vec3 objectNormal=normalize(uEpoch<1.?mix(nb,np,uEpoch):mix(np,normal,front(position.xz)));' : m.epochs?.cone && !m.epochs.lake ? 'vec3 objectNormal=normalize(uEpoch<1.?mix(nb,np,uEpoch):mix(np,normal,min(1.,uEpoch-1.)));' : m.epochs ? `vec3 objectNormal=uEpoch<1.?normalize(mix(nb,np,uEpoch)):(uEpoch>1.999||position.y<=max(yp,level())?normal:(level()>yp?vec3(0.,1.,0.):np));` : m.dome ? `float gk=grown(position.xz), sk=spineAt(position.xz); vec3 objectNormal=normalize(mix(nb,normal,gk));
  objectNormal=normalize(objectNormal/max(.05,objectNormal.y)-vec3((spineAt(position.xz+vec2(.006,0.))-sk)/.006,0.,(spineAt(position.xz+vec2(0.,.006))-sk)/.006));` : '#include <beginnormal_vertex>');
export const terrainVert = (m: InsideModel) => (m.frames ? '#include <begin_vertex>\ntransformed.y=fh; vG=vec2(1.,0.); vW=transformed;' : m.epochs?.slide ? `#include <begin_vertex>
transformed.y=sh; vW=transformed; vO=uEpoch<1.?so:transformed; vG=vec2(smoothstep(.015,.05,max(yb-yp,abs(position.y-yp)*step(length(position.xz),1.6))),uEpoch<1.?smv:sh-yp);` : m.epochs?.lava ? `#include <begin_vertex>
transformed.y=flood(vec3(position.y,yb,yp),position.xz); vG=vec2(smoothstep(.004,.016,position.y-yp),uEpoch>1.?transformed.y-yp:0.); vW=transformed;` : m.epochs ? `#include <begin_vertex>
transformed.y=epochs(vec3(position.y,yb,yp)); vG=vec2(smoothstep(.006,.025,max(abs(position.y-yp),abs(yb-yp))),uEpoch>1.?transformed.y-yp:0.); vW=transformed;` : m.dome ? '#include <begin_vertex>\ntransformed.y=mix(yb,position.y,gk)+sk; vG=vec2(gk,' + (m.dome.load ? 'max(0.,transformed.y-position.y)' : 'transformed.y-yb') + '); vW=transformed;' : '#include <begin_vertex>\nvG=vec2(1.,0.); vW=position;');
export const terrainMap = (m: InsideModel) => `
  if(vW.z>uCut) discard;
  vec2 tuv=vec2((8.-vW.x)/16.,1.-(8.-vW.z)/16.); vec4 sat=texture2D(map,tuv);
  vec3 tc=sat.rgb; float tl=dot(tc,vec3(.3,.6,.1)); float tpx=length(fwidth(vW));
  float tn=fbm(vW*42.), tm=vn(vW*vec3(330.)), tr=length(vW.xz);
  float snow=smoothstep(${(m.snowLum ?? [0.34, 0.62]).map(f).join(',')},tl)*smoothstep(${m.snow.map(f).join(',')},vW.y);
  tc=mix(pow(tc,vec3(.86))*${f(m.photo ?? 2.15)}+.006,vec3(.80,.85,.92)*(.78+.30*tn),snow);
${m.fume ? `  { float bnd=vn(vec3(vW.x*4.,vW.y*62.+2.*vn(vW*7.),vW.z*4.)), stF=1.-abs(normalize(cross(dFdx(vW),dFdy(vW))).y); vec3 rkF=mix(vec3(.150,.132,.122),vec3(.300,.258,.225),smoothstep(.30,.70,mix(tn,bnd,smoothstep(.15,.4,stF))))*(.6+.75*tn);
    tc=mix(tc,rkF,(1.-smoothstep(${f(+(m.fume * 0.75).toFixed(3))},${f(m.fume)},tr+.10*(tn-.5)))*smoothstep(.10,.20,tl)); }
` : ''}  tc*=mix(1.,.66+.68*tn,.75*clamp(1.-tpx*9.,0.,1.)); tc*=mix(1.,.72+.56*tm,clamp(1.-tpx*130.,0.,1.));
${m.dome ? `  // La foto es posterior a la erupción: mientras el domo no terminó de crecer se pinta el suelo de antes y la lava nueva.
  ${m.dome.load ? 'float zn=smoothstep(.0015,.012,vG.y), fresh=0.;' : `float zn=(1.-smoothstep(${f(+(m.dome.r * 0.86).toFixed(3))},${f(+(m.dome.r * 1.02).toFixed(3))},tr))${m.dome.drawn ? '' : '*(1.-smoothstep(.93,1.,uGrow))'}, fresh=smoothstep(.004,.02,vG.y);`}
  float blk=vn(vW*vec3(75.,60.,75.)), rid=abs(fract((tr+.10*fbm(vW*4.))*13.)-.5)*2., far=clamp(tpx*45.,0.,1.); blk=mix(blk,.5,far); rid=mix(rid,.5,far); vec3 gN=normalize(cross(dFdx(vW),dFdy(vW))); float stp=1.-abs(gN.y);
  vec3 old=vec3(${(m.dome.bare ?? [0.055, 0.075, 0.035]).map(f).join(',')})*(.45+1.1*tn)*(.6+.8*tm)*mix(1.,.62,smoothstep(.45,.62,fbm(vW*6.+9.))); old=mix(old,vec3(.255,.232,.205)*(.45+1.1*tn),smoothstep(.16,.42,stp+.35*(fbm(vW*9.)-.5))*.85); vec3 lav=${m.dome.tephra ? 'mix(vec3(.175,.165,.168),vec3(.235,.215,.205),smoothstep(.4,.7,fbm(vW*9.+2.)))' : 'mix(vec3(.37,.335,.31),vec3(.40,.215,.13),smoothstep(.5,.72,fbm(vW*5.+2.)))'}*(.40+.55*blk+.35*tn)*(.80+.28*rid);
${m.dome.ground ? `  old=pow(texture2D(map,tuv+vec2(${f(+(-m.dome.ground[0] / 16).toFixed(5))},${f(+(m.dome.ground[1] / 16).toFixed(5))})).rgb,vec3(.86))*${f(m.photo ?? 2.15)}*(.72+.52*tn);
` : ''}  tc=mix(tc,mix(old,lav,fresh),zn);` : '  float fresh=0.;'}
${m.frames ? framesPaint(m.frames) : ''}
${m.epochs?.slide ? `  // La foto es de hoy: antes de la erupción se pinta la montaña de mayo de 1980 (bosque, roca y nieve) y, después, el cráter y la ladera arrasada.
  float stp=1.-abs(normalize(cross(dFdx(vW),dFdy(vW))).y), far=clamp(tpx*45.,0.,1.), t1=1.-smoothstep(.985,1.,uEpoch), t2=1.-smoothstep(1.90,1.999,uEpoch);
  float veg=smoothstep(.0,.012,sat.g-sat.r)*(1.-smoothstep(.06,.12,tl)), wat=1.-smoothstep(.006,.016,tl-.35*max(0.,sat.b-sat.r)), on=fbm(vO*vec3(5.,0.,5.)+3.), onf=fbm(vO*42.), blk=mix(vn(vO*vec3(75.,60.,75.)),.5,far);
  float pas=smoothstep(0.,1.6,runK(0)*1.3-length(vW.xz-vec2(-1.3,0.))+.8*(on-.5))*(1.-smoothstep(-.5,.7,vW.x-.30*abs(vW.z)+.8*(on-.5)));
  float ay=mix(vW.y,vO.y,smoothstep(.02,.07,vG.y));
  vec3 rk=vec3(.155,.142,.132)*(.45+1.1*onf), fo=vec3(.020,.036,.017)*(.45+1.3*onf)*(.6+.8*tm);
  vec3 old=mix(mix(fo,tc,veg*.8),rk,smoothstep(1.18,1.42,ay+.45*(on-.5))); float sn=smoothstep(1.42,1.80,ay+.7*(on-.5)-.35*smoothstep(.35,.75,stp)*(onf+.3));
${m.epochs.slide.bare ? '  old=mix(tc,mix(vec3(.300,.232,.190),vec3(.215,.180,.160),smoothstep(.35,.65,vn(vec3(vO.x*7.,vO.y*30.,vO.z*7.))))*(.40+1.15*onf),vG.x); sn=smoothstep(2.65,3.05,ay+.5*(on-.5))*vG.x*.75;\n' : ''}  float dirt=uBulge*(1.-smoothstep(.5,2.6,length(vO.xz-vec2(-.2,-.5))))*smoothstep(.30,.60,fbm(vO*vec3(4.,1.,4.)+7.)); old=mix(old,mix(vec3(.80,.84,.90),vec3(.33,.31,.30),dirt*.85)*(.80+.26*onf),sn);
  float bd=mix(vn(vec3(vW.x*2.5,vW.y*46.+2.*n3x(vW),vW.z*2.5)),.5,far*.4), bd2=vn(vec3(vW.x*.9,vW.y*9.,vW.z*.9)+4.);
  vec3 wal=mix(vec3(.125,.108,.100),vec3(.300,.255,.215),smoothstep(.28,.74,bd))*mix(vec3(1.),vec3(1.12,.80,.66),smoothstep(.50,.75,bd2))*(.5+.95*tn), rub=mix(vec3(.205,.190,.175),vec3(.30,.27,.235),smoothstep(.35,.7,fbm(vO*vec3(2.5))))*(.45+.55*onf+.55*blk);
  vec3 scar=mix(rub,wal,smoothstep(.16,.42,stp+.2*(tn-.5))), mass=mix(old,rub*mix(vec3(1.),vec3(1.10,.86,.74),smoothstep(.45,.6,fbm(vO*1.4+2.))),smoothstep(.10,.42,uEpoch)*(.55+.45*smoothstep(.3,.6,onf)));
  vec3 ash=mix(tc*vec3(.95,.93,.92),vec3(.235,.222,.210)*(.55+.9*tn),.72), was=mix(old,ash,pas);
  float gone=smoothstep(.006,.03,vG.y); vec3 mid=mix(mix(was,scar,vG.x*smoothstep(.03,.06,uEpoch)),mass,gone*smoothstep(.0,.05,uEpoch)); mid=mix(mix(old,mid,smoothstep(.0,.04,uEpoch)),tc,wat*.9);
  float fan=(1.-smoothstep(-1.,1.2,vW.x-.35*abs(vW.z)))*(1.-wat)${m.epochs.slide.mid ? '*(1.-smoothstep(1.05,1.45,uEpoch))' : ''}; vec3 aft=mix(mix(tc,ash,fan),scar,vG.x);
  float grw=smoothstep(.006,.025,vG.y)*vG.x*step(1.,uEpoch)*${m.epochs.slide.mid ? '(1.-smoothstep(1.2,1.7,-vW.x+.4*(tn-.5)))' : '(1.-smoothstep(.55,.85,length(vW.xz-vec2(.25,0.))+.25*(tn-.5)))'}, ck=1.-smoothstep(0.,.05,abs(fbm(vW*vec3(13.,9.,13.))-.47)); aft=mix(aft,mix(vec3(.175,.160,.152),vec3(.235,.180,.150),smoothstep(.5,.72,fbm(vW*5.+2.)))*(.35+.65*blk+.35*tn),grw);
  tc=mix(tc,mix(aft,mid,t1),t2);` : m.epochs?.lava ? `  // La foto es de hoy: donde la colada todavía no llegó se pinta el suelo de pómez que la rodea.
  float t2=1.-smoothstep(1.97,1.999,uEpoch), got=smoothstep(.0012,.006,vG.y), ck=1.-smoothstep(0.,.06,abs(fbm(vW*vec3(9.,7.,9.))-.47));
  vec3 pum=pow(texture2D(map,tuv+vec2(${f(+(-m.epochs.lava.ground[0] / 16).toFixed(5))},${f(+(m.epochs.lava.ground[1] / 16).toFixed(5))})).rgb,vec3(.86))*${f(m.photo ?? 2.15)}*(.72+.52*tn);
  tc=mix(tc,pum,vG.x*t2*(1.-got));` : m.epochs?.cone ? `  // La foto es de hoy: antes no había ciudades, y la zona que cambió se pinta entera (montaña vieja, caldera y cono nuevo).
  float t2=1.-smoothstep(1.96,1.999,uEpoch), stp=1.-abs(normalize(cross(dFdx(vW),dFdy(vW))).y), far=clamp(tpx*45.,0.,1.), wat=1.-smoothstep(.0015,.006,vW.y);
  float on=fbm(vW*vec3(2.2,0.,2.2)+3.), blk=mix(vn(vW*vec3(75.,60.,75.)),.5,far), bd=mix(vn(vec3(vW.x*2.5,vW.y*62.+2.*vn(vW*6.),vW.z*2.5)),.5,far*.4);
  vec3 wood=mix(vec3(.030,.046,.020),vec3(.075,.085,.036),smoothstep(.3,.7,on))*(.5+1.*tn), land=mix(wood,mix(vec3(.120,.105,.055),vec3(.095,.115,.048),smoothstep(.4,.6,fbm(vW*vec3(9.,0.,9.))))*(.55+.8*tn),smoothstep(.36,.58,on)*(1.-smoothstep(.35,.75,vW.y)));
${m.epochs.block ? '' : '  tc=mix(tc,land,t2*(1.-wat)*(1.-.85*smoothstep(.0,.012,sat.g-sat.r)*(1.-smoothstep(.05,.10,tl))));'}
  vec3 rock=mix(vec3(.105,.090,.082),vec3(.205,.160,.130),smoothstep(.35,.68,fbm(vW*5.+2.)))*(.45+.9*tn), was=mix(land,rock,smoothstep(.95,1.40,vW.y+.55*(on-.5)+.35*stp)), wal=mix(vec3(.090,.078,.074),vec3(.285,.215,.165),smoothstep(.30,.72,bd))*(.5+.9*tn), flr=mix(vec3(.225,.205,.185),vec3(.150,.132,.118),smoothstep(.4,.66,fbm(vW*4.+3.)))*(.45+.6*tn+.45*blk);
  vec3 pit=mix(flr,wal,smoothstep(.24,.50,stp+.2*(tn-.5))), sco=mix(vec3(.105,.094,.092),vec3(.215,.135,.105),smoothstep(.45,.72,fbm(vW*vec3(4.,7.,4.)+6.)))*(.45+.6*tn+.4*blk);${m.epochs.lake ? ' sco=mix(vec3(.10,.19,.17),vec3(.018,.105,.120),smoothstep(0.,.05,vG.y))*(.93+.14*fbm(vW*vec3(9.,0.,9.)+uTime*.05));' : ''}${m.epochs.block ? ' was=mix(vec3(.330,.290,.268),vec3(.450,.395,.360),smoothstep(.35,.66,fbm(vW*6.+2.)))*(.50+.45*tn+.35*blk); sco=mix(vec3(.135,.128,.126),vec3(.215,.198,.186),smoothstep(.35,.7,fbm(vW*9.+6.)))*(.25+.55*tn+.85*blk);' : ''}${m.epochs.forest ? ` was=mix(mix(vec3(.020,.036,.017),vec3(.040,.058,.026),smoothstep(.3,.7,on))*(.5+1.*tn),rock*.9,smoothstep(${f(m.epochs.forest)},${f(m.epochs.forest + 0.45)},vW.y+.40*(on-.5)+.25*stp));` : ''}
  tc=mix(tc,mix(mix(was,pit,smoothstep(.02,.30,uEpoch)),sco,smoothstep(.004,.05,vG.y)),${m.epochs.forest ? 'max(vG.x,max(smoothstep(-.012,.012,tc.r-tc.g),smoothstep(.20,.32,tc.r))*(1.-smoothstep(5.4,6.4,length(vW.xz))))' : 'vG.x'}*${m.epochs.block && !m.epochs.forest ? 'max(t2,.88*smoothstep(.004,.035,vG.y))' : 't2'});` : m.epochs ? `  // La foto es de hoy: en las otras épocas la zona que cambió se pinta. Paredes con capas de lava, derrubios en el pozo y costra negra en la lava nueva.
  float zn=vG.x*(1.-smoothstep(1.97,1.999,uEpoch)), stp=1.-abs(normalize(cross(dFdx(vW),dFdy(vW))).y), lva=smoothstep(.002,.010,vG.y), far=clamp(tpx*45.,0.,1.);
  float bd=mix(vn(vec3(vW.x*3.,vW.y*150.,vW.z*3.)),.5,far*.6), blk=mix(vn(vW*vec3(75.,60.,75.)),.5,far), sal=smoothstep(.56,.74,fbm(vW*vec3(3.,5.,3.)+8.));
  vec3 flr=mix(vec3(.060,.056,.058),vec3(.105,.088,.080),smoothstep(.35,.65,fbm(vW*5.+3.)))*(.55+.9*tn), wal=mix(vec3(.095,.080,.074),vec3(.235,.165,.125),smoothstep(.30,.72,bd))*(.5+.9*tn), rub=vec3(.118,.100,.090)*(.45+.6*tn+.5*blk);
  wal=mix(wal,vec3(.34,.29,.20)*(.5+.8*tn),sal*.4); vec3 pn=mix(mix(flr,rub,smoothstep(.05,.6,uEpoch)*.75),wal,smoothstep(.22,.55,stp+.25*(tn-.5)));
  float ck=1.-smoothstep(0.,.055,abs(fbm(vec3(vW.xz*7.,uTime*.03))-.47)); pn=mix(pn,vec3(.032,.029,.031)*(.6+1.1*tn),lva);
  tc=mix(tc,pn,zn);` : ''}
${m.ice ? `  // Hielo de otra época: nieve arriba y, hacia el borde, hielo gris con grietas. Se retira cuesta arriba cuando uIce baja.
  float il=mix(${f(m.ice.top)},${f(m.ice.from)},uIce)+.10*(fbm(vW*vec3(1.6,0.,1.6)+5.)-.5)+.05*(fbm(vW*vec3(7.,0.,7.))-.5), ik=smoothstep(0.,.012,vW.y-il)*smoothstep(${f(m.ice.hole)},${f(+(m.ice.hole + 0.05).toFixed(3))},tr+.08*(tn-.5))*step(.02,uIce)${m.ice.dir ? `*smoothstep(${f(+Math.cos((((m.ice.half ?? 30) + 5) * Math.PI) / 180).toFixed(4))},${f(+Math.cos((((m.ice.half ?? 30) - 3) * Math.PI) / 180).toFixed(4))},dot(vW.xz/max(tr,.001),normalize(vec2(${m.ice.dir.map(f).join(',')})))+.10*(fbm(vW*vec3(5.,0.,5.))-.5))` : ''};
  float crv=1.-smoothstep(.0,.10,abs(fbm(vec3(vW.x*5.,vW.y*34.,vW.z*5.))-.47)), bare=1.-smoothstep(.0,.16,vW.y-il);
  vec3 icc=mix(vec3(.80,.85,.92)*(.82+.24*tn),vec3(.50,.60,.66)*(.62+.55*tn),bare*.8)*(1.-.42*crv*clamp(1.2-tpx*14.,0.,1.)*(.35+.65*bare)); tc=mix(tc,icc,ik);` : ''}
  // Ceniza caída: tapa parejo lo plano y deja ver algo del suelo en lo empinado.
  tc=mix(tc,vec3(.47,.455,.435)*(.66+.55*tn)*(.86+.28*tm),uAshfall*${m.ashWind ? `clamp(.34+.13*dot(vW.xz,vec2(${m.wind!.map(f).join(',')}))+.25*(fbm(vW*.7+2.)-.5),.04,1.)*` : ''}clamp(.72+.55*(fbm(vW*3.+4.)-.35),0.,1.)*(1.-.8*fresh));
  // Interior del cráter: aglutinado y escoria, con el resplandor del lago.
  float cr=0.; ${cratersOf(m).map((c) => `cr=max(cr,1.-smoothstep(${f(+(c.r1 - 0.003).toFixed(4))},${f(+(c.r1 + 0.027).toFixed(4))},length(vW.xz-vec2(${c.at.map(f).join(',')}))));`).join(' ')} cr=cr${m.epochs ? '*(1.-smoothstep(0.,.35,uEpoch))' : ''}; vec3 crc=mix(${m.acid || m.paleWall ? 'vec3(.150,.140,.130),vec3(.42,.36,.24)' : m.craters?.some((c) => c.cold) ? 'vec3(.075,.070,.070),vec3(.235,.200,.180)' : 'vec3(.055,.045,.045),vec3(.19,.075,.045)'},smoothstep(.35,.65,vn(vec3(vW.x*30.,vW.y*${m.craters?.some((c) => c.cold) ? '70.' : '170.'},vW.z*30.))))*(.6+.8*tm); tc=mix(tc,crc,cr);
  // Lahar. uFlow: r = recorrido desde la salida (km), g = cercanía al centro del cauce (0 a 1), b = caudal relativo.
  vec4 fw=texture2D(uFlow,vec2(tuv.x,1.-tuv.y)); float back=uLahar-fw.r; vec3 lavaE=vec3(0.);
  if(uLahar>0.){
    float on=smoothstep(0.,.05,back), head=exp(-max(0.,back)*2.6), eg=fw.g+.22*(fbm(vW*30.)-.5);
    float wid=mix(.42,.95,head)*mix(.75,1.,fw.b), wet=on*smoothstep(1.-wid,1.-wid+.16,eg)*step(.01,fw.g), damp=on*smoothstep(0.,.45,eg)*step(.01,fw.g);
    // Las vetas viajan cauce abajo junto con el barro.
    float sd=vn(vec3(vW.xz*2.5,4.))*5.; float st=fbm(vec3(fw.g*4.5+sd,fw.r*5.-uTime*3.6,sd)), st2=vn(vec3(fw.g*15.+sd*3.,fw.r*20.-uTime*14.,2.));
    vec3 mud=mix(vec3(.085,.046,.024),vec3(.27,.170,.100),smoothstep(.34,.66,st)*(.55+.6*st2)), dk=vec3(.050,.032,.021);
    mud=mix(mud,vec3(.62,.47,.33)*(.55+.8*st2),clamp(head*1.15*smoothstep(.28,.6,st+.3*head),0.,1.));
    if(uKind>2.5){ mud=mix(vec3(.120,.250,.235),vec3(.52,.60,.50),smoothstep(.38,.72,st*.6+st2*.5)); dk=vec3(.40,.33,.20); }
    else if(uKind>1.5){ mud=mix(vec3(.21,.20,.19),vec3(.50,.47,.44),st)*(.7+.5*tn); dk=vec3(.30,.29,.28); }
    else if(uKind>.5){
      // Lava: canal incandescente en el medio, costra que se parte al enfriarse y bordes de bloques.
      // Las placas van en coordenadas del suelo (con el recorrido salían rayas en las coladas anchas); lo que viaja es el brillo.
      vec2 lw=vW.xz*5.5+.9*vec2(vn(vec3(vW.xz*4.,uTime*.05)),vn(vec3(vW.zx*4.,7.+uTime*.05))); float run=.45+1.1*vn(vec3(fw.r*5.-uTime*.8,fw.g*1.5,3.)), cz=fbm(vec3(lw,uTime*.03)), ck=(1.-smoothstep(.0,.075,abs(cz-.47)))*run, age=exp(-max(0.,back)*.28), mid=smoothstep(.45,.95,eg);
      float hotL=clamp((ck*(.35+.65*vn(vec3(lw*4.,3.)))+mid*age*smoothstep(.44,.66,cz)*run+head*.8*smoothstep(.4,.6,cz))*(.25+.75*age),0.,1.3);
      wid=.82; wet=on*smoothstep(1.-wid,1.-wid+.12,eg)*step(.01,fw.g); damp=0.; mud=vec3(.030,.026,.026)*(.5+1.1*tm)*(.6+.8*tn);
      lavaE=wet*mix(vec3(.34,.018,.001),mix(vec3(1.25,.20,.018),vec3(2.4,.50,.05),uNight),hotL)*hotL*hotL;
    }
    tc=mix(tc*mix(1.,.80,smoothstep(0.,.6,uLahar)*step(uKind,.5)),dk*(.7+.6*tn),damp*.80); tc=mix(tc,mud,wet);
  }
  diffuseColor.rgb*=tc;`;
export const terrainEmis = (m: InsideModel) => `totalEmissiveRadiance+=lavaE;
  ${cratersOf(m).filter((c) => !c.cold).map((c) => `totalEmissiveRadiance+=vec3(1.,.16,.02)*(1.-smoothstep(${f(+(c.r1 - 0.003).toFixed(4))},${f(+(c.r1 + 0.027).toFixed(4))},length(vW.xz-vec2(${c.at.map(f).join(',')}))))*uGlow*${m.crust ? '.10' : '.42'}*pow(1.-smoothstep(${f(+(c.floor + 0.1).toFixed(3))},${f(+(c.rim - 0.015).toFixed(3))},vW.y),1.5)${m.epochs ? '*(1.-smoothstep(0.,.35,uEpoch))' : ''}*(.3+1.3*tn);`).join('\n  ')}
  ${m.dome ? 'float dck=1.-smoothstep(0.,.045,abs(fbm(vW*vec3(16.,11.,16.))-.46)); totalEmissiveRadiance+=vec3(1.7,.30,.03)*fresh*uPulse*(.03+.97*uNight)*dck*(.25+vn(vW*34.))*(1.-smoothstep(.35,1.15,tr))*(.35+.65*(1.-smoothstep(.93,1.,uGrow)));' : ''}
  ${m.epochs?.slide ? 'totalEmissiveRadiance+=vec3(1.7,.30,.03)*grw*t2*ck' + (m.epochs.slide.mid ? '*(1.-smoothstep(.10,.34,length(vW.xz)))' : '') + '*vn(vW*26.)*(.10+.8*uNight)*uPulse;' : m.epochs?.lava ? 'totalEmissiveRadiance+=vec3(1.9,.34,.03)*vG.x*got*t2*ck*(.2+.9*vn(vW*vec3(22.)))*(.10+.9*exp(-max(0.,behind(vW.xz))*3.2))*uPulse*(.45+.75*uNight);' : m.epochs?.block ? 'float act=smoothstep(.44,.66,fbm(vW*vec3(2.4,3.4,2.4)+4.)); totalEmissiveRadiance+=vec3(1.7,.30,.03)*vG.x*smoothstep(.006,.03,vG.y)*(1.-smoothstep(0.,.018+.060*act,abs(fbm(vW*vec3(12.,9.,12.))-.47)))*(.05+1.25*act*act)*(.35+.9*vn(vW*30.))*(.18*t2+.9*uNight' + (m.epochs.forest ? '*t2' : '') + ')*uPulse;' : m.epochs && !m.epochs.cone ? 'totalEmissiveRadiance+=vec3(1.9,.34,.03)*zn*lva*ck*(.25+.9*vn(vW*vec3(26.)))*(.25+.75*uPulse);' : ''}
  totalEmissiveRadiance+=vec3(1.,.17,.025)*uNight*uNight*uGlow*.09*exp(-tr*1.1);`;

/** Frente del lahar: salpicaduras, rocas y espuma que ruedan adelante. Las posiciones las mueve la escena. */
export const sprayVert = `attribute vec2 kind; uniform float uScale,uBig; varying float vK; varying float vA;
  void main(){ vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; { /* Un poco más cerca en profundidad: así el suelo no corta la nube con un borde recto. */ vec4 q=projectionMatrix*vec4(m.xy,min(m.z+.10*uBig,-.05),1.); gl_Position.z=q.z/q.w*gl_Position.w; } vK=mix(kind.x,.6+.4*kind.x,step(1.5,uBig)); vA=kind.y*(1.-smoothstep(7.3,7.95,max(abs(position.x),abs(position.z)))); gl_PointSize=clamp(mix(mix(.045,.105,step(1.5,uBig)),.15,kind.x)*uBig*uScale/max(.05,-m.z),1.5,160.); }`;
export const sprayFrag = `uniform sampler2D map; uniform float uBig; varying float vK; varying float vA;
  void main(){ vec4 t=texture2D(map,gl_PointCoord); float k=t.a*mix(.95,mix(.42,.62,step(1.5,uBig)),vK)*vA; if(k<.01) discard; gl_FragColor=vec4(mix(mix(vec3(.10,.058,.034),vec3(.46,.36,.27),vK),mix(vec3(.20,.185,.175),vec3(.43,.405,.385),vK),step(1.5,uBig))*(.5+.7*t.r),k);${OUT}`;
