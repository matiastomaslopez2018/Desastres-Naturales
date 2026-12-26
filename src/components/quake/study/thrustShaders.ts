/* Sombreadores del bloque con una falla que empuja hacia arriba. Escala: 1 unidad = 25 km. Texturas (las arma ThrustScene.tsx):
 * uA = altura (km), subida del suelo (m) con cada una de las dos fallas propuestas;
 * uB = distancia al escalón de La Laja, espesor de sedimentos jóvenes y techo del basamento (km), intensidad;
 * uC = segundos en que llega la sacudida con cada falla, distancia a otras fallas y distancia al borde de la sierra (km);
 * uH = altura (km) con más detalle alrededor de La Laja. */
import type { ThrustBlock } from '@/lib/quake/study/types';
import { makeGeo } from './geometry';

const f = (n: number) => n.toFixed(5);
/** Unidades por km, cuántas veces más alto se dibuja el relieve y subida del suelo agrandada por defecto. */
export const U = 1 / 25, RELIEF = 1.5, BOOST = 2000;
/** Medidas del bloque y conversión de lugar a ejes. */
export function thrustGeo(b: ThrustBlock) { const g = makeGeo(b), k = 100 * U; return { HX: g.HX * k, HZ: g.HZ * k, X: (lon: number) => g.X(lon) * k, Z: (lat: number) => g.Z(lat) * k }; }

export function makeThrustShaders(b: ThrustBlock) {
  const { HX, HZ } = thrustGeo(b), [w, h] = b.grid;
  const common = /* glsl */ `
    uniform sampler2D uA, uB, uC, uH; uniform vec4 uBox, uSeg; uniform float uCut, uLift, uOpen, uTime, uLock, uShake, uOther, uRing, uBoost, uPaint, uTrace, uWhich; uniform vec2 uT;
    const float HX = ${f(HX)}, HZ = ${f(HZ)}, U = ${f(U)}, BOT = ${f(b.deep)};
    vec2 uvOf(vec2 p) { return vec2(p.x / HX, p.y / HZ) * .5 + .5; }
    float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
    float ns(vec2 p) { vec2 i = floor(p), w = fract(p); w = w * w * (3. - 2. * w); return mix(mix(h21(i), h21(i + vec2(1, 0)), w.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), w.x), w.y); }
    float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * ns(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.; a *= .5; } return s; }
    vec2 boxUv(vec2 p) { return (p - uBox.xy) / (uBox.zw - uBox.xy); }
    float inBox(vec2 p) { vec2 q = boxUv(p), e = min(q, 1. - q); return smoothstep(0., .04, min(e.x, e.y)); }
    float height(vec2 p) { float a = texture2D(uA, uvOf(p)).r, k = inBox(p); return k > 0. ? mix(a, texture2D(uH, boxUv(p)).r, k) : a; }
    /** Metros que subió el suelo hasta ahora. */
    float rise(vec2 p) { vec2 uv = uvOf(p), c = texture2D(uC, uv).rg, k = smoothstep(c, c + 4., uT); return dot(texture2D(uA, uv).gb, k); }
    float ground(vec2 p) { return ((height(p) - ${f(b.zero)}) * ${f(RELIEF)} + rise(p) * uBoost * .001) * U; }
  `;
  const light = /* glsl */ `
    const vec3 SUN = normalize(vec3(-.55, .72, -.35));
    vec3 lit(vec3 c, vec3 n) { float d = max(dot(n, SUN), 0.); return c * (vec3(.30, .36, .46) * (.6 + .4 * n.y) + vec3(1.25, 1.16, 1.02) * d); }
    vec3 tone(vec3 x) { x = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14); return clamp(x, 0., 1.); }
    void put(vec3 c, float a) { gl_FragColor = vec4(pow(tone(c), vec3(1. / 2.2)), a); }
  `;
  const topVert = common + /* glsl */ `
    varying vec2 vP;
    void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, ground(vP) + uLift, position.z, 1.); }`;

  const landFrag = common + light + /* glsl */ `
    uniform sampler2D uMap, uNear; uniform float uFine; varying vec2 vP;
    void main() {
      if (vP.y > uCut) discard; vec2 bq = boxUv(vP); bool within = bq.x > 0. && bq.x < 1. && bq.y > 0. && bq.y < 1.; if (within != (uFine > .5)) discard;
      if (!gl_FrontFacing) { put(vec3(.14, .10, .075) * (.6 + fbm(vP * vec2(14., 40.))), 1.); return; }
      vec2 uv = uvOf(vP); vec4 a = texture2D(uA, uv), z = texture2D(uB, uv), q = texture2D(uC, uv); float k = inBox(vP);
      vec2 e = mix(vec2(${f((2 * HX) / w)}, ${f((2 * HZ) / h)}), (uBox.zw - uBox.xy) / 690., k);
      vec3 n = normalize(vec3(-(ground(vP + vec2(e.x, 0.)) - ground(vP - vec2(e.x, 0.))) / (2. * e.x), 1., -(ground(vP + vec2(0., e.y)) - ground(vP - vec2(0., e.y))) / (2. * e.y)));
      vec3 sat = texture2D(uMap, uv).rgb; if (k > 0.) sat = mix(sat, texture2D(uNear, bq).rgb, k);
      sat = pow(sat, vec3(2.2)); sat *= .92 / (1. + .85 * dot(sat, vec3(.33))); vec3 c = lit(sat, n) * (.9 + .2 * fbm(vP * 160.));
      // Cuánto subió: de amarillo (poco) a rojo (más de un metro), con una raya cada 20 cm.
      float up = rise(vP), wide = fwidth(up) + .0001; vec3 warm = mix(mix(vec3(.95, .80, .30), vec3(.95, .38, .06), smoothstep(.08, .5, up)), vec3(.62, .02, .05), smoothstep(.5, 1.15, up));
      c = mix(c, warm * (.22 + 1.7 * dot(c, vec3(.33))), uPaint * smoothstep(.03, .09, up) * .82);
      float lv = abs(fract(up / .2 + .5) - .5) * .2; c = mix(c, vec3(.12, .02, .01), uPaint * step(.1, up) * (1. - smoothstep(wide * .7, wide * 1.6, lv)) * .7 * (1. - smoothstep(.02, .06, wide)));
      // Intensidad calculada de la sacudida: amarillo (5) a rojo (7).
      vec2 pick = uWhich > 1.5 ? q.gg : q.rr; float I = z.a, seen = smoothstep(pick.x, pick.x + 3., uTime * 6.);
      vec3 hot = mix(vec3(.90, .78, .22), vec3(.88, .20, .03), smoothstep(5.2, 6.5, I)); c = mix(c, hot * (.2 + 1.5 * dot(c, vec3(.33))), uShake * seen * smoothstep(4.9, 5.5, I) * .8);
      float px = (fwidth(vP.x) + fwidth(vP.y)) / U, known = 1. - smoothstep(.16, .16 + px * .9, q.b); c = mix(c, vec3(1.35, .95, .12), uOther * known * .9);
      vec2 sa = vP - uSeg.xy, sb = uSeg.zw - uSeg.xy; float line = 1. - smoothstep(.03, .03 + px * .7, length(sa - sb * clamp(dot(sa, sb) / dot(sb, sb), 0., 1.)) / U); c = mix(c, vec3(1.7, .38, .05), line * uTrace);
      vec2 late = uT - q.rg; float ring = max(exp(-pow((late.x - .8) / .8, 2.)), exp(-pow((late.y - .8) / .8, 2.))); c += uRing * vec3(1., .7, .32) * ring * .38;
      put(c, 1.);
    }`;

  /** Caras del bloque. position.y va de 0 (fondo) a 1 (suelo). uAt: 1 = cara del corte; uOut: hacia dónde mira. */
  const wallVert = common + /* glsl */ `
    varying vec3 vW; varying float vTop; uniform float uAt;
    void main() { vec2 p = vec2(position.x, uAt > .5 ? uCut : position.z); vTop = ground(p); float y = mix(BOT * U, vTop, position.y); vW = vec3(p.x, y, p.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(vW, 1.); }`;
  const wallFrag = common + light + /* glsl */ `
    varying vec3 vW; varying float vTop; uniform float uShade, uAt; uniform vec2 uOut; uniform vec4 uPl[2]; uniform vec4 uSt[2]; uniform vec2 uZt[2];
    void main() {
      if (vW.z > uCut + .001) discard; if (uOpen > .5 && (uAt > .5 || dot(cameraPosition.xz - vW.xz, uOut) > 0.)) discard;
      vec2 uv = uvOf(vW.xz); vec4 z = texture2D(uB, uv), q = texture2D(uC, uv); float deep = (vTop - vW.y) / U, s = (vW.x + vW.z * .35) / U, px = (fwidth(vW.x) + fwidth(vW.y) + fwidth(vW.z)) / U;
      float g = fbm(vec2(s * .35, deep * .5)), fine = fbm(vec2(s * 2.2, deep * 3.5)), wav = .35 * (g - .5);
      float sed = z.g + wav * min(1., z.g), base = max(z.b + wav * 1.6, sed);
      // Capas rojas y ripios jóvenes; calizas plegadas; basamento de rocas viejas muy transformadas.
      float t = deep / max(sed, .15); vec3 red = mix(vec3(.60, .44, .27), vec3(.50, .20, .10), smoothstep(.12, .42, t)); red *= .72 + .5 * ns(vec2(deep * 5.5 + g * 2., 1.)) + .12 * fine;
      float dipL = deep * 1.05 - q.a * .62 + 1.8 * g + .5 * sin(s * .8); vec3 lime = mix(vec3(.30, .33, .36), vec3(.55, .56, .53), smoothstep(.25, .75, ns(vec2(dipL * 2.4, 7.)))) * (.75 + .4 * fine);
      float fol = deep * .8 + s * .55 + 6. * fbm(vec2(s * .12, deep * .14)); vec3 old = mix(vec3(.17, .13, .14), vec3(.36, .25, .23), ns(vec2(fol * 1.5, 3.)) * .7 + .3 * fine); old = mix(old, vec3(.40, .16, .09), smoothstep(14., 34., deep) * .5);
      vec3 c = deep < sed ? red : deep < base ? lime : old; float edge = min(abs(deep - sed), abs(deep - base)); c *= .55 + .45 * smoothstep(0., .06 + px, edge);
      c *= uShade * 1.25;
      // Corrimiento de la sierra: baja hacia el este unos 45 grados y se acuesta a unos 5 km (esquema).
      float thr = abs(deep - q.a) * .7; float on = step(0., q.a) * step(deep, 5.) * step(-19.5, q.a); c = mix(c, vec3(.02), on * (1. - smoothstep(.07, .07 + px * .8, thr)));
      for (int i = 0; i < 2; i++) {
        if (i == 0 && (uWhich < .5 || abs(uWhich - 2.) < .1)) continue; if (i == 1 && uWhich < 1.5) continue;
        vec3 r = vW / U; float d = abs(dot(uPl[i].xyz, r) + uPl[i].w), along = abs(dot(r.xz - uSt[i].zw, uSt[i].xy)); float in1 = step(along, i == 0 ? 20. : 15.) * step(uZt[i].y, r.y) * step(r.y, uZt[i].x + .8);
        float hit = i == 0 ? uT.x : uT.y; c = mix(c, mix(vec3(1.1, .16, .03), vec3(1.9, .75, .15), step(1., hit)), in1 * (1. - smoothstep(.14, .14 + px, d)));
      }
      put(c, 1.);
    }`;

  /** Piso que queda a la vista al levantar el suelo, con una raya cada 10 km. */
  const floorFrag = common + light + /* glsl */ `
    varying vec2 vP;
    void main() {
      if (uOpen < .5 || vP.y > uCut) discard; float g = fbm(vP * 5.); vec2 q = abs(fract(vP / .4 + .5) - .5) * .4, w = fwidth(vP); float l = max(1. - smoothstep(0., w.x * 1.5, q.x), 1. - smoothstep(0., w.y * 1.5, q.y));
      put(mix(vec3(.085, .045, .03) * (.35 + .9 * g), vec3(.45, .32, .24), l * .16), 1.);
    }`;
  const floorVert = common + /* glsl */ `varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, BOT * U, position.z, 1.); }`;

  /** La falla: aInfo = metros que se deslizó, segundo en que se rompió, cuál de las dos es (0 o 1). */
  const faultVert = common + /* glsl */ `
    attribute vec3 aInfo; attribute vec2 aAt; varying vec3 vI; varying vec3 vW; varying vec2 vQ;
    void main() { vI = aInfo; vW = position; vQ = aAt; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, min(position.y, ground(position.xz) - .002), position.z, 1.); }`;
  const faultFrag = common + light + /* glsl */ `
    varying vec3 vI; varying vec3 vW; varying vec2 vQ;
    void main() {
      if (uOpen < .5 || vW.z > uCut) discard; if (vI.z < .5 ? (uWhich < .5 || abs(uWhich - 2.) < .1) : uWhich < 1.5) discard;
      float T = vI.z > .5 ? uT.y : uT.x, s = vI.x / 2.8, g = fbm(vec2(vQ.x * .9, vQ.y * .22)), g2 = fbm(vec2(vQ.x * 5., vQ.y * .7)), done = smoothstep(vI.y - .3, vI.y + 1.5, T), front = exp(-pow((T - vI.y - .5) / .7, 2.));
      vec3 rest = mix(vec3(.20, .17, .16), mix(vec3(.72, .17, .05), vec3(.16, .30, .62), vI.z), uLock) * (.45 + .7 * g + .35 * g2);
      vec3 hot = mix(vec3(.34, .035, .02), vec3(1.0, .27, .03), smoothstep(.05, .4, s)); hot = mix(hot, vec3(1.5, .86, .22), smoothstep(.35, .7, s)); hot = mix(hot, vec3(1.9, 1.75, 1.3), smoothstep(.7, 1., s));
      vec3 c = mix(rest, hot * (.65 + .35 * g + .25 * g2), done) * (gl_FrontFacing ? 1. : .8); c += vec3(1.6, 1.3, .8) * front * step(.02, uRing) * .9;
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
