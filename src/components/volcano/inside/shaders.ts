/*
 * Sombreadores del corte geológico. Ejes en km: x hacia el oeste, y altura sobre el mar, z hacia el norte; el cráter en x = z = 0.
 * El interior es una función del punto (x, y, z): la misma roca se ve en el corte, a cualquier profundidad, y en las paredes del bloque.
 */
export const N_BODY = 10;

const NOISE = `
  float h31(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
  float vn(vec3 p){ vec3 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
    return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }
  float fbm(vec3 p){ float a=.5,s=0.; for(int i=0;i<OCT;i++){ s+=a*vn(p); p=p*2.03+17.1; a*=.5; } return s; }
`;

/** Altura del terreno (km) con el cráter tallado: el modelo de 30 m no llega a resolver el fondo. */
const HEIGHT = `
  uniform sampler2D uH;
  float hgt(vec2 p){
    float h=texture2D(uH, vec2((8.-p.x)/16., (8.-p.y)/16.)*(640./641.)+.5/641.).r, r=length(p);
    if(r<.125){ float t=smoothstep(.03,.088,r); h=min(h, mix(2.60,2.875,t)); }
    return h; }
`;

/** Trazado del conducto y de los diques que lo alimentan: casi vertical, con quiebres suaves en profundidad. */
const PATH = 'float pathX(float y){ float k=1.-smoothstep(-1.,2.2,y); return k*(.16*sin(y*.62+.4)+.07*sin(y*1.9)); }';

const OUT = `
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

export const rockVert = 'varying vec3 vP; varying vec3 vN; void main(){ vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(modelMatrix)*normal); gl_Position=projectionMatrix*viewMatrix*w; }';

export const rockFrag = `
  varying vec3 vP; varying vec3 vN;
  uniform float uCut,uTime,uR,uNight,uHeat,uPulse,uLake; uniform vec3 uSun; uniform vec4 uC[${N_BODY}]; uniform vec3 uS[${N_BODY}]; uniform int uFace;
  ${NOISE}${HEIGHT}${PATH}
  // Diaclasas: planos casi rectos, interrumpidos, en la dirección n y cada "sp" km.
  float joint(vec3 p, vec3 n, float sp, float w){ float a=abs(fract(dot(p,n)/sp+.55*vn(p/sp*.55))-.5); return (1.-smoothstep(0.,w,a))*smoothstep(.42,.62,vn(p/sp*.8+n*9.)); }
  // Capas volcánicas: coladas macizas que se acuñan de costado, con escoria roja en la base y el techo, y ceniza entre medio.
  vec3 layers(float L, float th, vec3 a, vec3 b, vec3 c, vec3 p, float px, out float bump){
    float w=L/th+2.2*vn(p*vec3(.9))+.5*vn(p*4.5)+.12*vn(p*23.); w+=.36*sin(w*2.1)+.25*sin(w*.73); float i=floor(w), f=fract(w), h=h31(vec3(i,3.,7.));
    float lod=clamp(1.15-px/th*2.4,0.,1.);
    float k=vn(vec3(i*7.31,p.x*1.3+h*20.,p.z*1.3))+.22*(vn(p*14.)-.5);
    vec3 fl=a*mix(.62,1.5,h); fl=mix(fl,b*.85,(1.-smoothstep(.06,.2,f+.1*(vn(p*40.)-.5)))*.6+smoothstep(.84,.97,f)*.4);
    vec3 col=mix(fl,mix(b,a*1.2,.35)*mix(.7,1.2,h),smoothstep(.56,.64,k)); col=mix(col,c*mix(.7,1.1,h),smoothstep(.70,.74,k));
    float e=smoothstep(0.,.10,f)*(1.-smoothstep(.93,1.,f)); bump=(e-.5+.5*(k-.5))*lod;
    float g=vn(p*vec3(240.,120.,240.)), g2=vn(p*vec3(75.,50.,75.)); float near=clamp(1.-px*110.,0.,1.);
    col=mix(mix(a,b,.30)*.95,col*mix(.45,1.,e),lod)*mix(1.,.55+.9*g,near)*mix(1.,.72+.56*g2,clamp(1.-px*32.,0.,1.));
    float jv=joint(p+vec3(0.,.12*L,0.),vec3(.93,.08,.35),.016,.09)*clamp(1.-px*260.,0.,1.); col*=1.-.6*jv*(1.-smoothstep(.5,.6,k)); bump-=.5*jv;
    return col; }
  void main(){
    vec3 p=vP;
    if(uFace==0){ if(uCut>7.99) discard; } else if(p.z>uCut+.0005) discard;
    float px=length(fwidth(p)), h=hgt(p.xz);
    // El corte también muestra la lava que llena el fondo del cráter.
    bool pool=p.y>h&&p.y<uLake&&length(p.xz)<.12; if(p.y>h&&!pool) discard;
    if(pool){ float f=fbm(vec3(p.x*60.,(p.y-uTime*.012)*42.,2.)); vec3 c=mix(vec3(.30,.020,.002),vec3(2.0,.46,.05),smoothstep(.25,.72,f))*(.8+.8*uPulse*uPulse);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      return; }
    float d=h-p.y, r=length(p.xz);
    float n1=fbm(p*.9), n2=fbm(p*5.+3.), bump=0.;
    // Superficies que separan las unidades (posición esquemática, según las etapas publicadas).
    vec2 q=(p.xz-vec2(-1.7,-1.1))*mat2(.82,-.57,.57,.82)/vec2(3.4,2.05); float e=length(q)+.05*(n2-.5);
    float inC=1.-smoothstep(.95,1.04,e);
    float rv=length(p.xz-vec2(-.8,-.5));
    float base=.72+.45*(n1-.5)-.12*inC;
    float s1=1.72-.165*rv+.12*(n1-.5)-.5*inC;
    float s2=2.42-.27*r+.08*(n2-.5); s2=mix(min(s2,1.86+.05*n2),s2,smoothstep(1.0,1.16,r+.05*n2));
    vec3 lava=vec3(.060,.057,.060), sco=vec3(.150,.066,.044), tef=vec3(.140,.116,.088), col;
    // Para las capas se usa la ladera sin el cráter: el cráter las corta, no las dobla.
    float rl=max(r,.17); vec2 pl=r>.17?p.xz:p.xz/max(r,.001)*.17; float dl=hgt(pl)+(rl-r)*.62-p.y;
    if(p.y>base){
      if(p.y>s2){ col=layers(-dl,.025,lava,sco,tef,p,px,bump); }
      else if(p.y>s2-.045){ col=vec3(.215,.145,.092)*(.45+.7*vn(p*60.)+.4*vn(p*17.)); bump=n2-.5; }
      else if(p.y>s1){ col=layers(p.y+.2*r,.036,lava*1.25,sco*.75,tef*.8,p,px,bump); }
      else if(p.y>s1-.075){ col=vec3(.25,.19,.13)*(.45+.7*vn(p*45.)+.4*vn(p*14.)); bump=n2-.5; }
      else { col=layers(p.y+.13*rv,.055,lava*1.7,vec3(.125,.088,.070),tef*.7,p,px,bump); }
    } else {
      // Basamento: granitoides moteados con diques, y rocas más bandeadas hacia abajo.
      float deep=1.-smoothstep(-13.,-5.,p.y+1.6*(n1-.5));
      float g=vn(p*vec3(26.)), g2=vn(p*vec3(61.)+9.), g3=vn(p*vec3(3.3)+2.), lod=clamp(1.-px*14.,0.,1.);
      vec3 gr=mix(vec3(.150,.140,.134),vec3(.205,.155,.130),smoothstep(.42,.66,n1))*(.65+.7*g3);
      gr*=mix(1.,(.45+1.05*g)*(g2<.33?.45:1.08),lod);
      float w=p.y*2.6+p.x*.55+4.5*n1+1.6*n2; float band=vn(vec3(w*3.1,1.,2.))*.6+vn(vec3(w*9.3,4.,2.))*.4;
      vec3 gn=mix(vec3(.052,.050,.056),vec3(.150,.135,.125),smoothstep(.3,.72,band))*(.7+.6*n2)*(.8+.4*g3);
      col=mix(gr,gn,deep); bump=mix((g-.5)*.8,band-.5,deep);
      float jo=joint(p,vec3(.96,.22,.1),.62,.018)+.7*joint(p+3.,vec3(-.42,.9,.1),.9,.014)+.6*joint(p+7.,vec3(.55,.83,.1),.37,.022); col*=1.-.55*min(1.,jo); bump-=.35*jo;
      // Diques viejos, ya solidificados.
      float od=abs(p.x*.94+p.y*.23+.35*(n1-.5)+3.1)-.035, od2=abs(p.x*.97-p.y*.12+.4*(n1-.5)-3.7)-.05; col=mix(col,vec3(.045,.043,.047)*(.7+.6*g),1.-smoothstep(0.,.012+px,min(od,od2)));
    }
    // Fallas del borde de la caldera antigua: una zona de roca triturada.
    if(p.y<s1+.05&&p.y>-3.5) col*=1.-.55*(1.-smoothstep(0.,.03,abs(e-1.)))*smoothstep(-3.5,-1.,p.y);
    // Luz: la cara del corte con un relieve sutil, y sombra suave bajo la superficie.
    vec3 N=normalize(vN+vec3(dFdx(bump),dFdy(bump),0.)*.9); float dif=max(0.,dot(N,uSun));
    float day=mix(1.,.16,uNight);
    vec3 lit=col*(vec3(.62,.70,.82)*.60+vec3(1.,.92,.80)*1.75*dif)*day*mix(.82,1.12,n2);
    lit*=1.-.35*exp(-d*26.);
    lit*=mix(1.,.55,1.-smoothstep(-18.,-2.,p.y));
    // Magma: conducto con convección (sube gas y magma caliente por el centro, baja desgasado por el borde).
    float cx=p.x-pathX(p.y), rad=uR*(1.+.35*(1.-smoothstep(-1.,1.5,p.y)))*(1.+.22*(vn(vec3(p.y*9.,0.,2.))-.5));
    float rr=length(vec2(cx,p.z))/rad; vec3 em=vec3(0.);
    if(rr<1.&&p.y>-1.6&&p.y<uLake){
      float up=1.-rr*rr*1.7, sp=mix(.10,.42,uPulse), sc=.05/uR;
      float f1=fbm(vec3(cx*46.*sc,(p.y-uTime*sp*.55*uR/.03)*20.*sc,1.)), f2=fbm(vec3(cx*46.*sc,(p.y+uTime*sp*.22*uR/.03)*20.*sc,7.));
      float hot=clamp(mix(f2*.55,f1*1.35,smoothstep(-.35,.35,up))+.25*up,0.,1.2);
      em=mix(vec3(.16,.008,.001),vec3(2.1,.46,.045),smoothstep(.25,.95,hot))*(.9+1.3*uPulse*uPulse); em*=(1.-smoothstep(.84,1.,rr))*.92+.08; lit*=0.;
    } else if(p.y<uLake+.06&&p.y>-1.7){ em+=vec3(1.,.15,.015)*.26*exp(-(rr-1.)*2.2)*(1.+uPulse)*(.4+1.2*n2); }
    // Calor alrededor de los cuerpos de magma y cristales con algo de líquido entre las lentes profundas.
    float glow=0.; for(int i=0;i<${N_BODY};i++){ vec3 a=(p-uC[i].xyz)/uS[i]; float k=length(a); float sd=(k-1.)*min(uS[i].x,min(uS[i].y,uS[i].z)); glow+=uC[i].w*exp(-max(0.,sd)*(i<2?5.5:4.)); }
    em+=vec3(1.,.15,.018)*glow*.17*uHeat*(.6+.8*n2);
    float mz=(1.-smoothstep(-7.6,-6.,p.y+1.2*(n1-.5)))*smoothstep(-15.4,-13.4,p.y-1.2*(n1-.5))*(1.-smoothstep(1.7,3.5,length(p.xz*vec2(1.,.8))+1.6*(n2-.5)));
    float vein=1.-smoothstep(0.,.055,abs(fbm(p*vec3(1.5,3.4,1.5)+vec3(0.,-uTime*.012,0.))-.47));
    em+=mz*(vec3(.035,.005,.001)+vec3(.75,.10,.012)*vein*(.25+.75*vn(p*7.+uTime*.1)))*uHeat; lit*=1.-.25*mz;
    gl_FragColor=vec4(lit+em,1.);${OUT}`;

/** Cuerpos de magma en relieve: costra de cristales oscura en el borde, núcleo caliente en movimiento lento. uSwell los infla. */
export const magmaVert = `varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform float uSwell;
  void main(){ vec3 q=position*(1.+uSwell); vec4 w=modelMatrix*vec4(q,1.); vP=w.xyz; vN=normalize(normalMatrix*normal); vec4 m=viewMatrix*w; vV=normalize(-m.xyz); gl_Position=projectionMatrix*m; }`;
export const magmaFrag = `
  varying vec3 vP; varying vec3 vN; varying vec3 vV; uniform float uTime,uHot,uCut,uScale; ${NOISE}
  void main(){
    if(uCut>1.6) discard;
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
export const lakeFrag = `
  varying vec3 vP; uniform float uTime,uCut,uPulse; ${NOISE}
  void main(){
    // El borde del lago sigue la pared del cráter a esa altura.
    float lt=(vP.y-2.60)/.275; if(vP.z>uCut+.0005||length(vP.xz)>.031+.058*(.5+(lt-.5)*.68)) discard;
    vec2 p=vP.xz*46.; float t=uTime*.16; vec2 fl=vec2(fbm(vec3(p*.6,t*.4)),fbm(vec3(p*.6+7.,t*.4)));
    vec2 q=p+2.2*fl+vec2(t*.5,0.); vec2 g=floor(q); float a=9.,b=9.;
    for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 o=vec2(float(i),float(j)); vec2 c=g+o+vec2(h31(vec3(g+o,1.)),h31(vec3(g+o,2.))); float d=length(q-c); if(d<a){ b=a; a=d; } else if(d<b) b=d; }
    float crack=1.-smoothstep(0.,.17+.25*uPulse,b-a), tex=fbm(vec3(p*5.,t));
    float burst=0.; for(int i=0;i<5;i++){ float k=float(i), T=uTime*.45+k*.37, n=floor(T), f=fract(T); vec2 c=(vec2(h31(vec3(n,k,3.)),h31(vec3(n,k,5.)))-.5)*2.6; float R=f*1.15+.001, d=length(p-c); burst+=(1.-smoothstep(R*.45,R,d))*(1.-f)*(1.-f)*2.; burst+=(1.-smoothstep(0.,.12,abs(d-R)))*(1.-f)*.7; }
    vec3 c=mix(vec3(.05,.03,.028)*(.5+tex),vec3(.42,.035,.004),.35*tex)+vec3(2.6,.56,.05)*crack*(.55+.7*tex)+vec3(3.4,1.0,.13)*burst*(.4+.9*tex)+vec3(1.3,.26,.025)*uPulse*tex;
    gl_FragColor=vec4(c,1.);${OUT}`;

/** Pluma: cada bocanada nace en el cráter, sube, se abre y el viento la lleva. Todo en la placa de video. */
export const plumeVert = `
  attribute vec4 seed; uniform float uTime,uScale,uTop,uAmt,uAsh,uLife,uNight; varying float vA; varying vec3 vC; varying float vR;
  void main(){
    float a=fract(seed.x+uTime/uLife), s=1.-exp(-a*mix(2.6,5.,uAsh)), H=uTop*(.55+.45*seed.w)*s;
    float w=mix(.035+.12*H,.06+.17*H,uAsh)*(1.+uAsh*1.3*smoothstep(.62,1.,s)*seed.w);
    float th=seed.y*6.2832+a*2.*(seed.z-.5), rr=w*sqrt(seed.z);
    vec3 p=vec3(cos(th)*rr,2.80+H+(seed.y-.5)*w*.5,sin(th)*rr);
    p.x-=(.38*a*a+.10*a)*uTop*mix(.9,1.5,uAsh*smoothstep(.15,.7,a)); p.z-=.16*a*a*uTop;
    vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m;
    gl_PointSize=min(420.,w*mix(1.5,1.25,uAsh)*uScale/max(.05,-m.z));
    vA=uAmt*smoothstep(0.,.06,a)*pow(1.-a,mix(1.3,.8,uAsh))*mix(.15,.5,uAsh)*step(seed.w*.98,uAmt+.25);
    float l=.62+.38*(sin(th)*.75+.35*(seed.y-.5));
    vec3 st=mix(vec3(.86,.88,.90)*l,vec3(.20,.175,.16)*(.6+.8*l),uAsh); st*=mix(1.,.30,uNight);
    vC=st+vec3(1.7,.32,.04)*uAsh*uNight*exp(-H*.95)*1.1+vec3(.75,.15,.03)*uNight*(1.-uAsh)*exp(-H*9.); vR=seed.y;
  }`;
export const plumeFrag = `uniform sampler2D map; varying float vA; varying vec3 vC; varying float vR;
  void main(){ vec2 c=gl_PointCoord-.5; float a=vR*6.28; c=mat2(cos(a),-sin(a),sin(a),cos(a))*c+.5; vec4 t=texture2D(map,c); float k=t.a*vA; if(k<.004) discard; gl_FragColor=vec4(vC*(.55+.6*t.r),k);${OUT}`;

/** Fuente de lava: proyectiles con trayectoria balística que se enfrían al caer. */
export const fountVert = `
  attribute vec4 seed; uniform float uTime,uScale,uAmt,uTopF,uLake; varying float vA; varying vec3 vC;
  void main(){
    float per=mix(2.4,4.2,seed.x), a=fract(seed.y+uTime/per), H=uTopF*(.18+.82*pow(seed.z,1.7)), v=4.*H, y=v*a-v*a*a;
    float th=seed.w*6.2832, sp=(.10+.36*fract(seed.x*17.3))*uTopF; vec3 p=vec3(cos(th)*sp*a-.10*uTopF*a*a,uLake+y-.5*smoothstep(.85,1.,a)*sp,sin(th)*sp*a);
    vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m;
    gl_PointSize=clamp((.012+.026*fract(seed.w*31.))*(.02+uTopF*.75)*uScale/max(.05,-m.z),1.2,26.);
    float c=1.-a; vA=step(seed.x*.98,uAmt)*step(.02,uAmt)*(1.-smoothstep(.86,1.,a)); vC=mix(vec3(.75,.055,.006),vec3(5.2,1.75,.28),c*c);
  }`;
export const fountFrag = `varying float vA; varying vec3 vC; void main(){ float d=length(gl_PointCoord-.5); float k=(1.-smoothstep(.12,.5,d))*vA; if(k<.01) discard; gl_FragColor=vec4(vC*k,k);${OUT}`;

export const bgVert = 'varying vec2 v; void main(){ v=uv; gl_Position=vec4(position.xy,1.,1.); }';
export const bgFrag = `varying vec2 v; uniform float uNight,uDeep; void main(){ vec3 d=mix(vec3(.40,.50,.58),vec3(.075,.17,.30),smoothstep(.1,1.,v.y)), n=mix(vec3(.035,.035,.05),vec3(.006,.009,.02),v.y), k=mix(vec3(.030,.033,.040),vec3(.012,.014,.019),length(v-.5)*1.3);
    gl_FragColor=vec4(mix(mix(d,n,uNight),k,uDeep),1.);${OUT}`;

/** Terreno: se suma al material estándar de three.js. */
export const terrainPars = `uniform float uCut,uTime,uLahar,uNight,uGlow; uniform sampler2D uFlow; varying vec3 vW; ${NOISE}`;
export const terrainMap = `
  if(vW.z>uCut) discard;
  vec2 tuv=vec2((8.-vW.x)/16.,1.-(8.-vW.z)/16.); vec4 sat=texture2D(map,tuv);
  vec3 tc=sat.rgb; float tl=dot(tc,vec3(.3,.6,.1)); float tpx=length(fwidth(vW));
  float tn=fbm(vW*42.), tm=vn(vW*vec3(330.)), tr=length(vW.xz);
  float snow=smoothstep(.34,.62,tl)*smoothstep(1.35,1.6,vW.y);
  tc=mix(pow(tc,vec3(.86))*2.15+.006,vec3(.80,.85,.92)*(.78+.30*tn),snow);
  tc*=mix(1.,.66+.68*tn,.75*clamp(1.-tpx*9.,0.,1.)); tc*=mix(1.,.72+.56*tm,clamp(1.-tpx*130.,0.,1.));
  // Interior del cráter: aglutinado y escoria, con el resplandor del lago.
  float cr=1.-smoothstep(.085,.115,tr); vec3 crc=mix(vec3(.055,.045,.045),vec3(.19,.075,.045),smoothstep(.35,.65,vn(vec3(vW.x*30.,vW.y*170.,vW.z*30.))))*(.6+.8*tm); tc=mix(tc,crc,cr);
  vec4 fw=texture2D(uFlow,tuv); float wet=smoothstep(.12,.5,fw.g)*smoothstep(fw.r-.015,fw.r+.03,uLahar);
  float foam=fbm(vec3(vW.xz*38.,vW.y*30.+uTime*1.6)); vec3 mud=mix(vec3(.13,.085,.052),vec3(.38,.29,.20),smoothstep(.45,.72,foam));
  float front=wet*(1.-smoothstep(0.,.09,uLahar-fw.r)); tc=mix(tc,mix(mud,vec3(.62,.54,.44),front*.7),wet*.93);
  diffuseColor.rgb*=tc;`;
export const terrainEmis = 'totalEmissiveRadiance+=vec3(1.,.16,.02)*cr*uGlow*.42*pow(1.-smoothstep(2.70,2.86,vW.y),1.5)*(.3+1.3*tn)+vec3(1.,.17,.025)*uNight*uNight*uGlow*.09*exp(-tr*1.1);';
