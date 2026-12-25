/*
 * Volcán en el mar con varios relieves guardados (con `frames`): isla y fondo, en cinco cuadros. uEpoch va de 0 a 4 y pasa de uno a otro:
 *   0 a 1  una isla se hunde y queda una caldera      1 a 2  un cono sale del fondo
 *   2 a 3  una ladera se desliza hacia +x             3 a 4  la isla se vuelve a armar
 * uH lleva los cuadros 0 a 3 y uH2 el último. El mar es una superficie aparte, con olas que salen de uWave.
 */
const NUM = (x: number) => (Number.isInteger(x) ? `${x}.` : String(x));
export type Frames = { /** Recorrido del deslizamiento hacia +x (km). */ run: number; /** Alto que falta cuando el cono empieza a crecer (km). */ grow: number;
  /** La foto sirve para toda la isla en todos los cuadros: solo se pinta donde el relieve es distinto del actual. */ photo?: boolean; /** Profundidad del mar en los bordes del bloque (km), 0,6 si falta. */ deep?: number;
  /** Volcán en un lago, con otro lago en el cráter: radio del cráter (km) y cuánto baja su agua entre los cuadros 0 y 1 (vuelve entre 1 y 2). El agua del último cuadro es turquesa. */ pond?: { r: number; drop: number };
  /** `photo2.jpg`: la isla tapada de ceniza, que se ve en el cuadro 1 hasta `photo2` km del centro. */ photo2?: number; /** `photo2` es de antes: se ve en el cuadro 0 en vez del 1, y vale para la tierra de ese momento. */ photo2First?: boolean };

/** Necesita la declaración de huv() y uEpoch. rel4() = los cuatro primeros cuadros; last() = el último; framesH() = altura; de dónde viene cada roca, en srcOf(). */
export const framesGLSL = (m: Frames) => `
  uniform sampler2D uH2;
  vec4 rel4(vec2 p){ return texture2D(uH,huv(p)); }
  float last(vec2 p){ return texture2D(uH2,huv(p)).r; }
  float runS(){ float t=clamp(uEpoch-2.,0.,1.); return ${NUM(m.run)}*t*t*(1.6-.6*t); }
  // Masa que se desliza: espesor en p, y desde dónde viene.
  float massT(vec2 p,vec4 a,out vec2 c,out vec4 b,out float fz){ float t=clamp(uEpoch-2.,0.,1.), A=1.+.85*t; c=vec2(.35+(p.x-.35-runS())/A,p.y/(1.+.25*t)); b=rel4(c); fz=(1.-smoothstep(.30,1.,t))/A; return max(0.,b.b-b.a)*fz; }
  float ground(vec4 a){ return a.a>a.b?mix(a.b,a.a,smoothstep(.5,1.,uEpoch-2.)):a.a; }
  float framesH(vec2 p){
    vec4 a=rel4(p); float e=uEpoch;
    if(e<=1.) return mix(a.r,a.g,smoothstep(0.,1.,e*1.35-.35*smoothstep(0.,4.5,length(p-vec2(1.4,.3)))));
    if(e<=2.) return a.b>a.g?max(a.g,a.b-(2.-e)*${NUM(m.grow)}):mix(a.g,a.b,e-1.);
    if(e<3.){ vec2 c; vec4 b; float fz; return ground(a)+massT(p,a,c,b,fz); }
    return mix(a.a,last(p),min(1.,e-3.)); }
  // Punto de la montaña original del que viene la roca que hoy está en p. w = 1 si está viajando.
  vec3 srcOf(vec3 p,out float w){ w=0.; if(uEpoch<=2.||uEpoch>=3.) return p; vec4 a=rel4(p.xz), b; vec2 c; float fz, T=massT(p.xz,a,c,b,fz), g=ground(a); if(p.y<=g||T<.0005) return p; w=1.; return vec3(c.x,b.a+(p.y-g)/max(fz,.02),c.y); }`;

/** Ola que se abre desde uWaveAt. uWave = segundos desde que empezó (negativo = mar en calma); la altura está exagerada. */
export const waveGLSL = `
  uniform float uWave,uWaveH,uWaveDir; uniform vec2 uWaveAt;
  float waveAt(vec2 p){
    float rip=.0022*sin(p.x*7.+uTime*1.1)*sin(p.y*6.1-uTime*.9)+.0016*sin(p.x*13.-p.y*9.+uTime*1.7);
    if(uWave<0.||uWaveH<.0001) return rip;
    vec2 d=p-uWaveAt; float r=length(d), R=.25+uWave*.80, a=uWaveH*mix(1.,.38+.62*max(0.,d.x/max(r,.05)),uWaveDir)*smoothstep(0.,.7,uWave)/(1.+.36*r);
    float x=(r-R)/(.24+.035*R); float w=exp(-x*x)-.85*exp(-(x+2.3)*(x+2.3)*.7)+.42*exp(-(x+4.8)*(x+4.8)*.8)-.25*exp(-(x+7.2)*(x+7.2)*.8);
    return rip+a*w*(1.-smoothstep(9.,14.,R)); }`;

/** La ola sobre el fondo: donde hay poca agua el valle de la ola no llega a secar el mar, porque la altura está exagerada. */
const waveOn = (m: Frames) => `float waveOn(vec2 p){ float w=waveAt(p)${m.pond ? '*.45' : ''}, b=hgt(p);${m.pond ? ` if(length(p)<${NUM(m.pond.r)}) return w*.5-${NUM(m.pond.drop)}*smoothstep(0.,.8,uEpoch)*(1.-smoothstep(1.2,2.,uEpoch));` : ''} return b<0.?max(w,b*.5):max(w,-.004); }`;

const TONE = `
    #include <tonemapping_fragment>
    #include <colorspace_fragment>`;
/** Superficie del mar. */
export const seaVert = (m: Frames, height: string) => `uniform float uTime; varying vec3 vP; ${height}${waveGLSL}${waveOn(m)} void main(){ vec3 q=vec3(position.x,waveOn(position.xz),position.z); vP=q; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`;
export const seaFrag = (m: Frames, noise: string, height: string) => `
  varying vec3 vP; uniform float uTime,uCut,uNight,uLahar,uFront; uniform vec3 uSun; uniform sampler2D uFlow;
  ${noise}${height}${waveGLSL}${waveOn(m)}
  void main(){
    if(vP.z>uCut) discard;
    float d=vP.y-hgt(vP.xz); if(d<0.) discard;
    vec2 e=vec2(.05,0.); float w0=waveAt(vP.xz), far=length(cameraPosition-vP), k=clamp(1.5-far*.05,.15,1.);
    vec3 N=normalize(vec3(w0-waveAt(vP.xz+e.xy),.05,w0-waveAt(vP.xz+e.yx)));
    vec2 q=vP.xz*9.; N.xz+=k*.16*vec2(fbm(vec3(q+uTime*.25,uTime*.12))-.47,fbm(vec3(q+31.-uTime*.2,uTime*.12))-.47); N.xz+=k*.10*vec2(vn(vec3(q*6.+uTime,2.))-.5,vn(vec3(q*6.-uTime,8.))-.5); N=normalize(N);
    vec3 V=normalize(cameraPosition-vP); float fr=.03+.97*pow(1.-max(0.,dot(N,V)),5.), sp=pow(max(0.,dot(reflect(-uSun,N),V)),90.), day=mix(1.,.13,uNight);
    vec3 c=mix(vec3(.060,.190,.190),vec3(.008,.050,.085),smoothstep(0.,.11,d));${m.pond ? ` { float pd=1.-smoothstep(${NUM(m.pond.r - 0.05)},${NUM(m.pond.r)},length(vP.xz)); c=mix(c,vec3(.020,.062,.058),(1.-pd)*.55); c=mix(c,mix(vec3(.030,.085,.070),vec3(.150,.455,.500)*(.88+.24*fbm(vec3(vP.xz*2.6,3.))),smoothstep(2.,3.2,uEpoch)),pd); }` : ''} c*=.75+.5*max(0.,dot(N,uSun))+.25*fbm(vec3(vP.xz*.7,1.));
    c+=vec3(.05,.13,.14)*clamp(w0*9.,0.,1.); float pk=${m.pond ? `1.-.65*(1.-smoothstep(${NUM(m.pond.r - 0.05)},${NUM(m.pond.r)},length(vP.xz)))` : '1.'}; c=mix(c,vec3(.42,.55,.66),fr*.75*pk); c+=vec3(1.,.93,.80)*sp*.55*pk*pk;
    // Espuma en la orilla y en la cresta de la ola.
    float cr=smoothstep(.030,.075,w0)*smoothstep(.35,.62,fbm(vec3(vP.xz*7.,uTime*.5))), so=(1.-smoothstep(.0015,.0075+.10*max(0.,w0),d))*smoothstep(.30,.55,fbm(vec3(vP.xz*16.,uTime*.35))+.12); c=mix(c,vec3(.80,.86,.88),clamp(max(cr*.8,so*.75),0.,1.));
    // Nube ardiente sobre el agua: la tapa de ceniza y vapor.
    vec4 fw=texture2D(uFlow,vec2((8.-vP.x)/16.,(8.-vP.z)/16.)); float on=step(.01,uLahar)*smoothstep(0.,.5,uLahar-fw.r)*smoothstep(.02,.35,fw.g); c=mix(c,vec3(.40,.375,.35)*(.5+.8*fbm(vec3(vP.xz*5.,uTime*.4))),on*.9);
    float al=mix(.42,${m.photo2First ? '.985' : '.90'},smoothstep(0.,.075,d)); gl_FragColor=vec4(c*day,clamp(max(al,max(cr,so)*.9)+on,0.,1.));${TONE} }`;
/** Cara del agua en el corte y en las paredes del bloque. */
export const seaWallFrag = (m: Frames, noise: string, height: string) => `
  varying vec3 vP; varying vec3 vN; uniform float uTime,uCut,uNight; uniform int uFace;
  ${noise}${height}${waveGLSL}${waveOn(m)}
  void main(){
    if(uFace==0){ if(uCut>7.99) discard; } else if(vP.z>uCut+.0005) discard;
    float w=waveOn(vP.xz); if(vP.y>w||vP.y<hgt(vP.xz)) discard;
    float d=w-vP.y, ray=fbm(vec3(vP.x*5.+vP.y*3.,vP.z*5.,uTime*.12)); vec3 c=mix(vec3(.055,.205,.225),vec3(.010,.055,.095),smoothstep(0.,.24,d))*(.75+.5*ray*exp(-d*9.)); c+=vec3(.35,.45,.47)*(1.-smoothstep(0.,.005,d));
    gl_FragColor=vec4(c*mix(1.,.16,uNight),.88);${TONE} }`;

/** Pintura del suelo. La foto es del último cuadro: en los demás, y bajo el agua, se pinta. */
/** Con `photo`: la foto vale donde el relieve es el de hoy; lo demás es ladera vieja, corte recién abierto o escoria suelta. */
const photoPaint = (m: Frames) => `
  { float nw=last(vW.xz), ep=uEpoch, far=clamp(tpx*45.,0.,1.), wt; vec3 so=srcOf(vW,wt); float df=smoothstep(.006,.026,abs(vW.y-nw)), seen=smoothstep(.0008,.004,nw);
  float blk=mix(vn(so*vec3(75.,60.,75.)),.5,far), bd=mix(vn(vec3(so.x*3.,so.y*60.+so.x*22.,so.z*3.)),.5,far*.5), veg=smoothstep(.38,.62,fbm(so*vec3(4.,2.,4.)+7.));
  ${m.photo2 ? `float ph=clamp(1.-abs(ep-${m.photo2First ? '0.' : '1.'}),0.,1.)*(1.-smoothstep(${NUM(m.photo2 - 1.6)},${NUM(m.photo2)},length(vW.xz-vec2(.3,0.)))); vec3 s2=pow(texture2D(uPhoto2,tuv).rgb,vec3(.92))*1.35; tc=mix(tc,s2*mix(1.,.72+.56*tn,.6),ph);${m.photo2First ? ' df*=1.-ph; seen=mix(seen,smoothstep(.0008,.004,vW.y),ph);' : ''}` : ''}
  vec3 sco=mix(vec3(.088,.078,.076),vec3(.190,.135,.110),smoothstep(.38,.70,fbm(so*vec3(5.,7.,5.)+6.)))*(.45+.7*tn+.35*blk);
  vec3 cut=mix(vec3(.135,.108,.094),vec3(.330,.215,.140),smoothstep(.32,.68,bd))*(.5+.9*tn);
  vec3 old=mix(vec3(.150,.110,.075),vec3(.085,.100,.042),veg)*(.5+1.*tn);
  vec3 pn=ep<1.?mix(old,cut,smoothstep(.1,.7,ep)):ep<2.?mix(cut,sco,smoothstep(1.,1.8,ep)):mix(mix(cut,sco,.4),sco*1.15,wt);
  float dp=clamp(-vW.y*.45,0.,1.); vec3 bed=mix(vec3(.330,.270,.185),vec3(.060,.105,.150),dp)*mix(.86,1.08,smoothstep(.3,.7,fbm(vW*vec3(2.,3.,2.)+4.)))*(.8+.3*tn+.1*blk);
  // Luz rasante solo para el fondo: a esta escala las formas son suaves y con la luz normal no se ven.
  { vec3 sn=normalize(cross(dFdx(vW),dFdy(vW))); sn*=sign(sn.y); bed*=clamp(1.+3.2*dot(sn.xz,normalize(vec2(-.35,1.))),.35,1.7); }
  bed=mix(bed,vec3(.110,.092,.084)*(.55+.9*tn),smoothstep(.30,.60,1.-abs(normalize(cross(dFdx(vW),dFdy(vW))).y))*.35); bed=mix(bed,mix(cut,sco,.5)*1.1,df*.75);
  ${m.pond ? `// Piso del cráter sin agua: barro y ceniza grises, con azufre en los bordes de las bocas.
  vec3 mudc=mix(vec3(.225,.205,.180),vec3(.400,.365,.300),smoothstep(.32,.68,fbm(vW*vec3(9.,20.,9.))))*(.5+.75*tn+.2*blk);
  { vec3 mn=normalize(cross(dFdx(vW),dFdy(vW))); mn*=sign(mn.y); mudc*=clamp(1.+2.1*dot(mn.xz,normalize(vec2(-.6,1.))),.30,1.75)*mix(1.,.55,smoothstep(.07,.135,-vW.y)); float slf=smoothstep(.54,.66,fbm(vW*vec3(6.,3.,6.)+5.))*smoothstep(.09,.05,-vW.y); mudc=mix(mudc,vec3(.52,.44,.14)*(.6+.7*tn),slf*.5); }
  bed*=.42; bed=mix(bed,mudc,(1.-smoothstep(${NUM(m.pond.r - 0.05)},${NUM(m.pond.r)},length(vW.xz)))*smoothstep(0.,.5,ep)); { float inp=1.-smoothstep(${NUM(m.pond.r - 0.05)},${NUM(m.pond.r)},length(vW.xz)); pn=mix(pn,mudc,inp*smoothstep(0.,.5,ep)); } df*=smoothstep(.01,.03,abs(vW.y-nw));` : ''}
  tc=mix(bed,mix(pn,tc,seen*(1.-df)),smoothstep(-.004,.003,vW.y)); }`;
export const framesPaint = (m: Frames) => m.photo ? photoPaint(m) : `
  { vec4 fa=rel4(vW.xz); float nw=last(vW.xz), ep=uEpoch, stp=1.-abs(normalize(cross(dFdx(vW),dFdy(vW))).y), far=clamp(tpx*45.,0.,1.), rr=length(vW.xz), wt; vec3 so=srcOf(vW,wt);
  float on=fbm(so*vec3(3.,0.,3.)+3.), blk=mix(vn(so*vec3(75.,60.,75.)),.5,far), ctr=1.-smoothstep(1.75,1.95,rr), seen=smoothstep(.0008,.004,nw)*smoothstep(-.02,.02,sat.r-sat.b*.92);
  vec3 wood=mix(vec3(.030,.056,.020),vec3(.046,.074,.026),smoothstep(.2,.8,fbm(so*vec3(7.,3.,7.)+3.)))*(.45+1.2*tn)*(.7+.6*tm), rock=mix(vec3(.105,.092,.084),vec3(.225,.180,.145),smoothstep(.35,.68,fbm(so*5.+2.)))*(.45+.9*tn);
  // Selva: manchas de distinto verde y sombra de quebradas y copas, que el relieve dibujado no tiene.
  { vec3 gp=vec3(so.x*3.2,1.,so.z*3.2), cp=vec3(so.x*17.,2.,so.z*17.); float gu=fbm(gp)-fbm(gp+vec3(.13,0.,.10)), cn=fbm(cp)-fbm(cp+vec3(.35,0.,.28)); wood*=clamp(1.+4.2*gu+1.6*cn*(1.-far),.38,1.75); wood=mix(wood,wood*vec3(1.75,1.35,.95),smoothstep(.50,.66,fbm(so*vec3(1.5,0.,1.5)+8.))*.6); }
  float bd=mix(vn(vec3(so.x*3.,(so.y+.5*rr)*70.,so.z*3.)),.5,far*.5);
  vec3 sco=mix(vec3(.062,.056,.056),vec3(.135,.100,.082),smoothstep(.40,.72,fbm(so*vec3(5.,7.,5.)+6.)))*(.45+.6*tn+.4*blk); sco=mix(sco,vec3(.165,.090,.060)*(.5+.9*tn),(1.-smoothstep(.10,.34,rr))*step(1.,ep)*step(ep,2.99)*.7);
  vec3 cut=mix(vec3(.120,.098,.085),vec3(.330,.200,.105),smoothstep(.34,.68,bd))*(.5+.9*tn);
  vec3 bed=mix(vec3(.205,.185,.150),vec3(.085,.090,.088),smoothstep(.35,.65,fbm(vW*vec3(2.,4.,2.)+4.)))*(.55+.7*tn+.2*blk); bed=mix(bed,vec3(.075,.070,.070)*(.5+tn),smoothstep(.12,.40,stp)*.8);
  // Isla vieja: bosque y roca en lo empinado. Cono: escoria. Pared del derrumbe: capas y roca alterada por el agua caliente.
  vec3 isl=mix(wood*1.25+.006,rock,clamp(smoothstep(.36,.62,stp+.3*(tn-.5))+smoothstep(.62,.80,vW.y+.2*(on-.5))*.6,0.,1.)); float inphoto=seen*(1.-ctr);
  vec3 a0=mix(isl,mix(tc,isl,smoothstep(.0,.02,fa.r-fa.b)),inphoto), dead=mix(vec3(.30,.275,.250),vec3(.19,.17,.155),smoothstep(.35,.7,on))*(.5+.9*tn);
  vec3 cone=mix(sco,cut,smoothstep(.0,.35,ep-2.)*smoothstep(.012,.05,fa.b-vW.y)*(1.-wt)*step(ep,3.6));
  cone=mix(cone,mix(vec3(.24,.215,.19),sco,.35),smoothstep(3.,3.7,ep)*(1.-smoothstep(3.90,4.,ep))); vec3 mid=mix(mix(rock,tc,seen),cone,ctr);
  vec3 lnd=ep<1.?mix(a0,dead,smoothstep(.02,.45,ep)):mix(mid,mix(cone,tc,seen),smoothstep(3.90,4.,ep)); lnd=ep>=1.&&ep<1.6?mix(mix(dead,lnd,ctr),lnd,smoothstep(1.,1.6,ep)):lnd;
  tc=mix(bed,lnd,smoothstep(-.004,.003,vW.y)); }`;
