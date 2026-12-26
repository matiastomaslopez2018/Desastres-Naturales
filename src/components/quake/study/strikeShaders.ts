/* Sombreadores del bloque con una falla que se corre de costado. Texturas (las arma StrikeScene.tsx):
 * uA = altura (km), doblez previo (-1 a 1), distancia a la falla que se rompió y a las demás (km);
 * uB = corrimiento hacia el este y el norte (m) del primer y del segundo terremoto;
 * uC = segundos en que llega la sacudida de cada uno e intensidad máxima. */
import type { StrikeBlock } from '@/lib/quake/study/types';
import { makeGeo, VE } from './geometry';

const f = (n: number) => n.toFixed(5);
/** Fondo del bloque (km) y unidades por metro de corrimiento: 5.000 veces lo real. */
export const DEEP = -40, SLIDE = 0.05;

export function makeStrikeShaders(b: StrikeBlock) {
  const { HX, HZ } = makeGeo(b), [w, h] = b.grid, a = (b.along * Math.PI) / 180;
  const common = /* glsl */ `
    uniform sampler2D uA, uB, uC; uniform float uCut, uLift, uOpen, uTime, uLock, uShake, uLines, uOther, uRing, uBend; uniform vec2 uT;
    const float HX = ${f(HX)}, HZ = ${f(HZ)}, YK = ${f(VE / 100)}, BOT = ${f(DEEP)};
    vec2 uvOf(vec2 p) { return vec2(p.x / HX, p.y / HZ) * .5 + .5; }
    float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
    float ns(vec2 p) { vec2 i = floor(p), w = fract(p); w = w * w * (3. - 2. * w); return mix(mix(h21(i), h21(i + vec2(1, 0)), w.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), w.x), w.y); }
    float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * ns(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.; a *= .5; } return s; }
    /** Cuánto se corrió cada lugar, exagerado: lo de cada terremoto desde que le llega, más el doblez de antes. */
    vec2 slide(vec2 p) {
      vec2 uv = uvOf(p); vec4 m = texture2D(uB, uv); vec2 c = texture2D(uC, uv).rg, k = smoothstep(c, c + 7., uT);
      return (m.xy * k.x + m.zw * k.y) * vec2(1., -1.) * ${f(SLIDE)} - vec2(${f(Math.cos(a))}, ${f(-Math.sin(a))}) * texture2D(uA, uv).g * uBend;
    }
    float ground(vec2 p) { return texture2D(uA, uvOf(clamp(p - slide(p), -vec2(HX, HZ) * .998, vec2(HX, HZ) * .998))).r; }
  `;
  const light = /* glsl */ `
    const vec3 SUN = normalize(vec3(-.5, .75, -.35));
    vec3 lit(vec3 c, vec3 n) { float d = max(dot(n, SUN), 0.); return c * (vec3(.30, .36, .46) * (.6 + .4 * n.y) + vec3(1.25, 1.16, 1.02) * d); }
    vec3 tone(vec3 x) { x = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14); return clamp(x, 0., 1.); }
    void put(vec3 c, float a) { gl_FragColor = vec4(pow(tone(c), vec3(1. / 2.2)), a); }
  `;
  const topVert = common + /* glsl */ `
    varying vec2 vP;
    void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, ground(vP) * YK + uLift, position.z, 1.); }`;

  const landFrag = common + light + /* glsl */ `
    uniform sampler2D uMap; varying vec2 vP;
    float grid(vec2 q) { vec2 g = abs(fract(q / .25 + .5) - .5) * .25, w = fwidth(q) * .9; vec2 l = 1. - smoothstep(w * .6, w * 1.5, g); return max(l.x, l.y); }
    void main() {
      if (vP.y > uCut) discard;
      if (!gl_FrontFacing) { put(vec3(.12, .10, .085) * (.6 + fbm(vP * vec2(14., 40.))), 1.); return; }
      vec2 q = clamp(vP - slide(vP), -vec2(HX, HZ) * .998, vec2(HX, HZ) * .998), uv = uvOf(q), e = vec2(${f(1 / w)}, ${f(1 / h)}); vec4 d = texture2D(uA, uv), z = texture2D(uA, uvOf(vP)); vec3 c3 = texture2D(uC, uvOf(vP)).rgb;
      float hx = texture2D(uA, uv + vec2(e.x, 0.)).r - texture2D(uA, uv - vec2(e.x, 0.)).r, hz = texture2D(uA, uv + vec2(0., e.y)).r - texture2D(uA, uv - vec2(0., e.y)).r;
      vec3 n = normalize(vec3(-hx * YK * 3.2 / (4. * HX * e.x), 1., -hz * YK * 3.2 / (4. * HZ * e.y)));
      vec3 sat = pow(texture2D(uMap, uv).rgb, vec3(2.3)) * .74; sat = mix(vec3(dot(sat, vec3(.3, .59, .11))), sat, 1.12); float land = smoothstep(-.012, .012, d.r);
      vec3 sea = mix(vec3(.03, .11, .15), vec3(.012, .04, .085), smoothstep(0., 1.4, -d.r));
      vec3 c = lit(mix(sea, sat, land), mix(vec3(0., 1., 0.), n, land));
      // Intensidad de la sacudida: de amarillo claro (5) a bordó (9).
      float I = c3.b, seen = smoothstep(c3.r, c3.r + 5., uTime * 14.); vec3 hot = mix(mix(vec3(.85, .72, .22), vec3(.92, .36, .05), smoothstep(5., 7., I)), vec3(.50, .015, .03), smoothstep(7., 9., I));
      c = mix(c, hot * (.18 + 1.5 * dot(c, vec3(.33))), uShake * seen * smoothstep(4.9, 6., I) * .85);
      c = mix(c, vec3(.95), uLines * grid(q) * .85);
      float px = fwidth(vP.x) * 100. + fwidth(vP.y) * 100., known = 1. - smoothstep(.35, .35 + px * .9, z.a);
      c = mix(c, vec3(1.3, .95, .12), uOther * known * .9);
      // La traza de la falla: oscura antes, encendida cuando ya se rompió.
      vec2 broke = step(c3.rg + 1., uT); float line = 1. - smoothstep(.45, .45 + px * .9, z.b), lit1 = max(broke.x, broke.y);
      c = mix(c, mix(vec3(.05, .03, .03), vec3(1.5, .42, .06), max(lit1, uLock)), line * max(max(uLock, lit1), uLines));
      vec2 late = uT - c3.rg; float near = smoothstep(4., 8.5, I);
      vec2 ring = exp(-pow((late - 1.2) / 1.5, vec2(2.))) * (.45 + .55 * step(0., sin(late * 5.))) + .35 * exp(-pow((late - 5.) / 3.5, vec2(2.))) * step(0., sin(late * 5.));
      c += uRing * vec3(1., .66, .28) * max(ring.x, ring.y) * (.12 + .6 * near);
      put(c, 1.);
    }`;

  /** Caras del bloque. position.y va de 0 (fondo) a 1 (suelo). uAt: 1 = cara del corte. */
  const wallVert = common + /* glsl */ `
    varying vec3 vW; varying float vTop; uniform float uAt;
    void main() { vec2 p = vec2(position.x, uAt > .5 ? uCut : position.z); vTop = ground(p); float y = mix(BOT, vTop, position.y); vW = vec3(p.x, y, p.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, y * YK, p.y, 1.); }`;
  const wallFrag = common + light + /* glsl */ `
    varying vec3 vW; varying float vTop; uniform float uShade, uAt;
    void main() {
      if (uOpen > .5 || vW.z > uCut + .001) discard;
      float deep = vTop - vW.y, s = vW.x * .9 + vW.z, g = fbm(vec2(s * 9., vW.y * .9)), g2 = fbm(vec2(s * 40., vW.y * 2.4));
      float fold = vW.y + 1.6 * sin(s * 5. + 2. * g) + 2. * g; vec3 rock = mix(vec3(.40, .30, .22), vec3(.27, .20, .16), step(.5, fract(fold / 5.)) * .6 + .4 * g2);
      vec3 low = mix(vec3(.30, .19, .13), vec3(.44, .20, .09), g); vec3 c = mix(rock, low, smoothstep(16., 26., deep + 3. * g)); c = mix(c, vec3(.62, .25, .06) * (.6 + .7 * g), smoothstep(30., 42., deep) * .6);
      vec4 z = texture2D(uA, uvOf(vW.xz)); float px = fwidth(vW.x) * 100. + fwidth(vW.z) * 100., line = (1. - smoothstep(.5, .5 + px, z.b)) * (1. - smoothstep(19., 21., deep));
      c *= uShade * .95; vec2 broke = step(texture2D(uC, uvOf(vW.xz)).rg + 1., uT);
      c = mix(c, mix(vec3(.02), vec3(1.5, .40, .06), max(uLock, max(broke.x, broke.y))), line);
      put(c, 1.);
    }`;

  /** Piso que queda a la vista al levantar el suelo. */
  const floorFrag = common + light + /* glsl */ `
    varying vec2 vP;
    void main() {
      if (uOpen < .5 || vP.y > uCut) discard; float g = fbm(vP * 6.); vec2 q = abs(fract(vP / .5 + .5) - .5) * .5, w = fwidth(vP); float l = max(1. - smoothstep(0., w.x * 1.5, q.x), 1. - smoothstep(0., w.y * 1.5, q.y));
      put(mix(vec3(.085, .04, .022) * (.35 + .9 * g), vec3(.45, .32, .24), l * .16), 1.);
    }`;
  const floorVert = common + /* glsl */ `varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, BOT * YK, position.z, 1.); }`;

  /** La falla, como una pared: aSlip = metros que se corrió; aWhen = segundo en que se rompió; aEv = 0 o 1. */
  const faultVert = common + /* glsl */ `
    attribute vec3 aInfo; varying vec3 vI; varying vec3 vW;
    void main() { vI = aInfo; vW = position; float y = position.y > -.01 ? ground(position.xz) * YK - .004 : position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.); }`;
  const faultFrag = common + light + /* glsl */ `
    varying vec3 vI; varying vec3 vW;
    void main() {
      if (uOpen < .5 || vW.z > uCut) discard;
      float T = vI.z > .5 ? uT.y : uT.x, s = vI.x / 10., g = fbm(vec2((vW.x - vW.z) * 16., vW.y * 60.)), done = smoothstep(vI.y - .5, vI.y + 3., T), front = exp(-pow((T - vI.y - .8) / 1.3, 2.));
      vec3 c = mix(vec3(.17, .15, .145) * (.6 + .8 * g), vec3(.80, .15, .04) * (.35 + .55 * g), uLock);
      vec3 hot = mix(vec3(.34, .035, .02), vec3(1.0, .27, .03), smoothstep(.05, .45, s)); hot = mix(hot, vec3(1.5, .86, .22), smoothstep(.4, .75, s)); hot = mix(hot, vec3(1.9, 1.75, 1.3), smoothstep(.72, 1., s));
      c = mix(c, hot * (.8 + .4 * g), done); c += vec3(1.6, 1.3, .8) * front * step(.02, uRing) * .9;
      put(c, 1.);
    }`;
  const dotVert = /* glsl */ `
    attribute float size, when; uniform float uScale, uSince, uCut; varying float vA;
    void main() { vec4 m = modelViewMatrix * vec4(position, 1.); float t = uSince - when; vA = position.z > uCut ? 0. : smoothstep(0., .25, t); gl_PointSize = max(2.5, size * uScale / -m.z) * (1. + 1.6 * exp(-max(t, 0.) * 5.)); gl_Position = projectionMatrix * m; }`;
  const dotFrag = /* glsl */ `
    uniform vec3 uCol; varying float vA;
    void main() { vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; if (r > 1. || vA < .01) discard; float b = .55 + .45 * smoothstep(.95, .2, length(q - vec2(-.14, -.16)) * 2.); gl_FragColor = vec4(uCol * b * (r > .84 ? .35 : 1.), vA * .95); }`;
  return { topVert, landFrag, wallVert, wallFrag, floorVert, floorFrag, faultVert, faultFrag, dotVert, dotFrag };
}
