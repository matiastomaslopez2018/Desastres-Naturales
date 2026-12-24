/*
 * Derrumbe de una ladera (con `epochs.slide`). El relieve de antes y el de después son medidos; en el medio, la montaña se parte en bloques separados
 * por planos inclinados y cada bloque viaja hacia −x apoyado sobre el relieve nuevo, estirándose y abriéndose sin perder volumen.
 * slideH(p, y, o) da la altura en p y, en `o`, de qué punto de la montaña original viene la roca que ahora está a la altura y.
 */
import type { InsideModel } from './models/types';

const f = (x: number) => (Number.isInteger(x) ? `${x}.` : String(x));
export type Slide = NonNullable<NonNullable<InsideModel['epochs']>['slide']>;

/** Recorrido del bloque k (km) y punta del derrumbe, según la época. */
export const slideRun = (s: Slide) => `
  float runK(int k){ float a=max(0.,uEpoch-.03-.13*float(k)); return ${f(s.speed ?? 13.5)}*a*a/(a+.3); }
  float lead(){ float s=runK(0); return s+${f(s.toe)}*(1.+.2*s); }`;

/** Necesita uEpoch, uBulge y relief(vec2). */
export const slideGLSL = (s: Slide) => `
  ${slideRun(s)}
  float swellAt(vec2 p){ float r=length((p-vec2(${f(s.bulge.x)},0.))/${f(s.bulge.r)}); float g=(1.-smoothstep(.12,.24,abs(p.x-${f(s.bulge.graben)})))*(1.-smoothstep(.5,.85,abs(p.y)));
    return uBulge*(${f(s.bulge.h)}*(1.-smoothstep(.12,1.,r))-.05*g); }
  float zone(vec2 p){ return smoothstep(${f(-s.region[0] - 0.5)},${f(-s.region[0])},p.x)*(1.-smoothstep(${f(s.region[1])},${f(s.region[1] + 0.3)},p.x))*(1.-smoothstep(${f(s.region[2])},${f(s.region[2] + 0.4)},abs(p.y))); }
  float planeY(int k,vec2 p){ return k==0?${f(s.planes[0][1])}+${f(s.slope)}*(p.x-(${f(s.planes[0][0])})):${f(s.planes[1][1])}+${f(s.slope)}*(p.x-(${f(s.planes[1][0])})); }
  float slideH(vec2 p,float y,out vec3 o,out float mv){
    vec3 q=relief(p); float d=q.g-q.b, t=uEpoch; o=vec3(p.x,y,p.y);
    float H=d>0.?q.b+d*(1.-zone(p))*(1.-t):mix(q.g,q.b,smoothstep(0.,2.,lead()+p.x)*min(1.,t*5.)); mv=0.;
    for(int k=2;k>=0;k--){
      float xb=k==0?${f(s.planes[0][0])}:(k==1?${f(s.planes[1][0])}:${f(s.region[1])}), s=runK(k), A=1.+.2*s, fz=(1.-smoothstep(.70,.98,t))/(A*A);
      vec2 c=vec2(xb+(p.x-xb+s)/A,p.y/A); vec3 e=relief(c); float top=e.g+swellAt(c), hi=k==0?max(top,e.b):max(e.b,min(top,planeY(k-1,c))), lo=k==2?e.b:max(e.b,min(top,planeY(k,c)));
      float T=max(0.,hi-lo)*zone(c)*fz; if(y>H&&y<=H+T+.0001) o=vec3(c.x,lo+(y-H)/max(fz,.001),c.y); H+=T; mv+=T; }
    return H; }
  // De la época 1 a la 2: los domos crecen primero hacia −x y después hacia +x.
  float domeG(vec2 p){ return smoothstep(0.,1.,(uEpoch-1.)*2.-smoothstep(-.35,.75,p.x)); }${s.mid ? `
  // Con relieves medidos en el medio: pasa de uno al otro, en proporción al tiempo real.
  uniform sampler2D uH2; float grownH(vec2 p){ vec3 q=relief(p), g=texture2D(uH2,huv(p)).rgb; float e=uEpoch;
    return e<${f(s.mid[0])}?mix(q.b,g.r,(e-1.)/${f(+(s.mid[0] - 1).toFixed(4))}):e<${f(s.mid[1])}?mix(g.r,g.g,(e-${f(s.mid[0])})/${f(+(s.mid[1] - s.mid[0]).toFixed(4))}):e<${f(s.mid[2])}?mix(g.g,g.b,(e-${f(s.mid[1])})/${f(+(s.mid[2] - s.mid[1]).toFixed(4))}):mix(g.b,q.r,(e-${f(s.mid[2])})/${f(+(2 - s.mid[2]).toFixed(4))}); }` : ''}`;

/** Nube de la explosión lateral: sale hacia −x en abanico, pegada al terreno, hasta uFront km. */
export const blastVert = `
  attribute vec4 seed; uniform sampler2D uH; uniform float uTime,uScale,uFront,uFade; uniform vec3 uVent; varying float vA; varying vec3 vC; varying float vR;
  vec2 huv(vec2 p){ return vec2((8.-p.x)/16.,(8.-p.y)/16.)*(640./641.)+.5/641.; }
  void main(){
    float r=pow(seed.x,.62), th=(seed.y*2.-1.)*1.45*mix(1.,.82,r*r), d=uFront*r*(.90+.13*sin(th*5.+1.)+.09*sin(th*11.+uFront*.5)), age=uFront*(1.-r), ed=smoothstep(0.,.35,1.-abs(seed.y*2.-1.));
    vec2 q=uVent.xz+vec2(-cos(th),sin(th))*d*mix(.72,1.,ed); vec3 g=texture2D(uH,huv(clamp(q,-7.9,7.9))).rgb;
    float puffs=.55+.45*sin(q.x*2.3+1.)*sin(q.y*2.9+2.), top=(.16+1.15*smoothstep(0.,5.,age)+.22*smoothstep(0.,1.5,d))*puffs, w=.10+.13*smoothstep(0.,3.,d)+.12*seed.w, hh=pow(seed.z,1.5);
    float roll=sin(uTime*1.7+seed.w*40.)*.05;
    vec3 p=vec3(q.x,max(g.b,mix(uVent.y,g.b,smoothstep(0.,1.2,d)))+w*.45+hh*top+roll,q.y);
    vec4 m=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*m; gl_PointSize=min(420.,w*2.9*uScale/max(.05,-m.z));
    vA=.62*smoothstep(0.,.25,uFront)*uFade*(1.-smoothstep(7.2,8.4,max(abs(q.x),abs(q.y))));
    float l=.10+.62*hh*puffs+.30*sin(th*7.+d*2.6)*cos(d*3.1+hh*4.)+.12*seed.w; vC=mix(vec3(.050,.045,.042),vec3(.40,.37,.34),clamp(l,0.,1.))*(.70+.45*fract(seed.w*57.3)); vC+=vec3(.9,.16,.02)*exp(-d*3.)*.35; vR=seed.w; }`;
