/* Sombreadores del bloque de subducción. La textura uD trae: altura (km), techo de la placa (km), cambio de altura (m)
 * y, si el bloque trae mapa, cuánto se corrió la falla (0 a 1). */
import type { QuakeBlock } from '@/lib/quake/study/types';
import { BOTTOM, makeGeo, PER_M, VE } from './geometry';

const f = (n: number) => n.toFixed(5);

/** Arma los sombreadores con las medidas y la falla de cada bloque. */
export function makeShaders(b: QuakeBlock) {
  const { HX, HZ, X, Z } = makeGeo(b), [w, h] = b.grid, [nx, ny] = b.wave, k = b.lock, q = b.patch, m = b.waveMax / 6;
  /** De 0 en `a` a 1 en `c`, suba o baje el valor: GLSL no define smoothstep con los bordes al revés. */
  const step = (v: string, a: number, c: number) => (a < c ? `smoothstep(${f(a)}, ${f(c)}, ${v})` : `(1. - smoothstep(${f(c)}, ${f(a)}, ${v}))`);
  /** Franja suave entre cuatro valores: entra de a hasta b y sale de c hasta d. */
  const band = (v: string, [a, c, d, e]: readonly number[]) => `${step(v, a, c)} * (1. - ${step(v, d, e)})`;
  const lats = (v: string, [n0, n1, s0, s1]: readonly number[]) => band(v, [Z(n0), Z(n1), Z(s0), Z(s1)]);
  const out = b.rupture.way === 'out', slips = b.slips.map(([lat, wide, top]) => `${f(top)} * exp(-pow((z - ${f(Z(lat))}) / ${f(wide)}, 2.))`).join(' + ') || '0.';
  const common = /* glsl */ `
    uniform sampler2D uD; uniform float uCut, uLift, uDisp, uFront, uTime, uLock, uPaint, uGlow, uDrift, uPatch, uRing, uOpen, uBare, uWave;
    const float HX = ${f(HX)}, HZ = ${f(HZ)}, YK = ${f(VE / 100)}, BOT = ${f(BOTTOM)}, PM = ${f(PER_M)}, IN = ${f(-b.sea)}, WM = ${f(b.waveMax)};
    vec2 uvOf(vec2 p) { return vec2(p.x / HX, p.y / HZ) * .5 + .5; }
    float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
    float ns(vec2 p) { vec2 i = floor(p), w = fract(p); w = w * w * (3. - 2. * w); return mix(mix(h21(i), h21(i + vec2(1, 0)), w.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), w.x), w.y); }
    float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * ns(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.; a *= .5; } return s; }
    // Camino que recorre la ruptura: hacia el sur (z crece) o hacia todos lados desde el foco.
    float along(vec2 p) { return ${out ? `length(p - vec2(${f(X(b.star[0]))}, ${f(Z(b.star[1]))}))` : 'p.y'}; }
    float moved(vec2 p) { return uDisp * (1. - smoothstep(uFront - .35, uFront, along(p))); }
  `;
  const light = /* glsl */ `
    const vec3 SUN = normalize(vec3(${f(0.55 * b.sea)}, .75, .35));
    vec3 lit(vec3 c, vec3 n) { float d = max(dot(n, SUN), 0.); return c * (vec3(.30, .36, .46) * (.6 + .4 * n.y) + vec3(1.25, 1.16, 1.02) * d); }
    vec3 tone(vec3 x) { x = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14); return clamp(x, 0., 1.); }
    void put(vec3 c, float a) { gl_FragColor = vec4(pow(tone(c), vec3(1. / 2.2)), a); }
  `;
  /** Zona del contacto que se traba y zona que se rompe. `s` en km, `z` en unidades, `a` = deslizamiento del mapa. */
  const fault = /* glsl */ `
    float locked(float s, float z) { return ${band('s', k.depth)} * ${lats('z', k.lat)}; }
    float broken(float s, float z, float a) { return ${b.slipMap ? 'smoothstep(.02, .09, a)' : 'locked(s, z)'}; }
    float slip(float s, float z, float a) { return ${b.slipMap ? 'a' : `min(1., ${slips}) * exp(-pow((s + 17.) / 13., 2.))`}; }
  `;

  const topVert = common + /* glsl */ `
    varying vec2 vP; varying float vMove;
    uniform float uLower; uniform sampler2D uEta;
    void main() {
      vP = position.xz; vec3 d = texture2D(uD, uvOf(vP)).rgb; vMove = moved(vP) * d.b;
      float y = uLower > .5 ? d.g * YK : d.r * YK + uLift + vMove * PM * smoothstep(.3, 2.8, d.r - d.g);
      // Con la ola tan exagerada, el fondo playo asomaría: se dibuja siempre por debajo del agua.
      if (uWave > .02 && d.r < 0.) y = min(y, WM * tanh(texture2D(uEta, uvOf(vP)).r / WM) * PM * .5 - .012);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.);
    }`;

  /** Relieve: foto satelital en tierra y fondo del mar coloreado por profundidad. */
  const landFrag = common + light + /* glsl */ `
    uniform sampler2D uMap; varying vec2 vP; varying float vMove;
    void main() {
      if (vP.y > uCut) discard;
      vec2 uv = uvOf(vP), e = vec2(${f(1 / w)}, ${f(1 / h)}); vec3 d = texture2D(uD, uv).rgb;
      if (d.r - d.g < .3 || uBare > .5) discard;
      float hx = texture2D(uD, uv + vec2(e.x, 0.)).r - texture2D(uD, uv - vec2(e.x, 0.)).r, hz = texture2D(uD, uv + vec2(0., e.y)).r - texture2D(uD, uv - vec2(0., e.y)).r;
      vec3 n = normalize(vec3(-hx * YK * 3.4 / (2. * HX * e.x * 2.), 1., -hz * YK * 3.4 / (2. * HZ * e.y * 2.)));
      vec3 sat = pow(texture2D(uMap, uv).rgb, vec3(1.9)) * 1.75; sat = mix(vec3(dot(sat, vec3(.3, .59, .11))), sat, .82); float land = smoothstep(-.012, .012, d.r);
      float k = clamp(-d.r / 5., 0., 1.); vec3 sea = mix(vec3(.30, .34, .30), vec3(.105, .15, .19), pow(k, .45)); sea *= .82 + .36 * fbm(vP * 26.);
      vec3 c = lit(mix(sea * .55, sat, land), n);
      float up = clamp(vMove / 5.5, -1., 1.), on = uPaint * smoothstep(.02, .16, abs(vMove));
      c = mix(c, c * .45 + (up > 0. ? vec3(.95, .20, .02) : vec3(.02, .22, .80)) * (.10 + .5 * pow(abs(up), .8)), on * .85);
      // Franja de sacudida que acompaña al frente de la ruptura.
      float w = along(vP) - uFront; c += uRing * vec3(1., .62, .25) * exp(-pow(w / .22, 2.)) * (.35 + .65 * step(0., sin((w * 9. + vP.x * 1.3) * 6.))) * .55${out ? '' : ' * exp(-pow((vP.x + .5) / 1.7, 2.))'};
      put(c, 1.);
    }`;

  /** Techo de la placa que baja: fondo del mar y, bajo la otra placa, la falla. */
  const plateFrag = common + light + fault + /* glsl */ `
    varying vec2 vP; varying float vMove;
    void main() {
      if (vP.y > uCut) discard;
      vec2 uv = uvOf(vP), e = vec2(${f(1 / w)}, ${f(1 / h)}); vec4 d = texture2D(uD, uv); if (d.g < BOT) discard;
      float under = smoothstep(.3, 1.6, d.r - d.g);
      if (under > .02 && uOpen < .5) discard;
      float hx = texture2D(uD, uv + vec2(e.x, 0.)).g - texture2D(uD, uv - vec2(e.x, 0.)).g, hz = texture2D(uD, uv + vec2(0., e.y)).g - texture2D(uD, uv - vec2(0., e.y)).g, ex = mix(3.4, 1., under);
      vec3 n = normalize(vec3(-hx * YK * ex / (4. * HX * e.x), 1., -hz * YK * ex / (4. * HZ * e.y)));
      float g = fbm(vP * vec2(9., 34.)) * .6 + fbm(vP * 40.) * .4;
      n = normalize(n + vec3(g - .5, 0., fbm(vP * vec2(12., 40.) + 9.) - .5) * .35);
      float k = clamp(-d.r / 5., 0., 1.);
      vec3 c = mix(mix(vec3(.30, .34, .30), vec3(.105, .15, .19), pow(k, .45)) * (.46 + .36 * g), vec3(.115, .108, .105) * (.4 + 1.1 * g), under);
      c = mix(c, vec3(.33, .13, .06) * (.6 + .8 * g), under * smoothstep(-60., -120., d.g) * .7);
      c = lit(c, n);
      float coast = (1. - smoothstep(.6, 1.8, abs(d.r) / clamp(fwidth(d.r), 1e-4, .05))) * smoothstep(${f(b.coast[0])}, ${f(b.coast[1])}, d.g);
      float L = locked(d.g, vP.y), R = broken(d.g, vP.y, d.a), way = along(vP), done = 1. - smoothstep(uFront - .06, uFront + .02, way), near = exp(-pow((way - uFront + .12) / .2, 2.));
      c = mix(c, c * .5 + vec3(.95, .20, .05) * (.22 + .3 * g), uLock * L * under * .85);
      float S = slip(d.g, vP.y, d.a) * R;
      vec3 hot = mix(vec3(.75, .10, .02), vec3(1.7, .85, .22), S);
      c = mix(c, c * .35 + hot * (.35 + .9 * S) * (.7 + .6 * g), uGlow * R * done * under);
      c += uGlow * R * near * under * vec3(2.6, 1.7, .8);
      // Zona que rompió el sismo previo.
      float P = ${q ? `${band('d.g', q.depth)} * ${lats('vP.y', q.lat)}` : '0.'};
      c = mix(c, c * .4 + vec3(1.4, .75, .12) * (.4 + .5 * g), uPatch * P * under * (.72 + .28 * sin(uTime * 3.)));
      // Marcas que viajan con la placa: se frenan donde está trabada.
      float q = fract(vP.x * IN * 2.2 - uTime * .16 + abs(fract(vP.y * .9) - .5) * .35), band = smoothstep(.0, .05, q) * (1. - smoothstep(.05, .13, q));
      c = mix(c, vec3(1.3), uBare * coast * .8);
      c += uDrift * band * vec3(.32, .42, .5) * (1. - under * .55);
      put(c, 1.);
    }`;

  /** Caras del bloque. `position` = (x, 0..1, z); con uAt la cara sur sigue al corte. */
  const wallVert = common + /* glsl */ `
    uniform float uLower, uAt; varying vec3 vW, vS;
    void main() {
      vec2 p = vec2(position.x, uAt > .5 ? uCut : min(position.z, uCut)); vec4 d = texture2D(uD, uvOf(clamp(p, vec2(-HX, -HZ) * .998, vec2(HX, HZ) * .998)));
      float s = max(d.g, BOT), km = uLower > .5 ? mix(BOT, s, position.y) : mix(s, d.r, position.y);
      float y = km * YK; if (uLower < .5) y += uLift + moved(p) * d.b * PM * smoothstep(0., 1., position.y);
      vW = vec3(p.x, km, p.y); vS = d.rga; gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, y, p.y, 1.);
    }`;
  const wallFrag = common + light + fault + /* glsl */ `
    uniform float uLower, uShade; varying vec3 vW, vS;
    void main() {
      if (uLower < .5 && uBare > .5) discard;
      float km = vW.y, s = vS.y, h = vS.x; vec2 q = vec2(vW.x + vW.z * .7, km / 100.); vec3 c;
      float g = fbm(q * vec2(5., 26.)), g2 = fbm(q * vec2(28., 60.));
      if (uLower > .5) {
        float b = s - km; // km por debajo del techo de la placa
        vec3 crust = mix(vec3(.105, .125, .13), vec3(.05, .066, .075), smoothstep(1., 6., b)) * (.5 + 1.1 * g2);
        vec3 rigid = vec3(.105, .135, .095) * (.45 + 1.1 * g), soft = mix(vec3(.17, .062, .026), vec3(.52, .135, .028), smoothstep(-45., -120., km)) * (.5 + fbm(q * vec2(9., 9.) + vec2(-uTime * .03 * IN, 0.)));
        c = mix(crust, rigid, smoothstep(6.4, 7.4, b)); c = mix(c, soft, smoothstep(32., 46., b));
        c = mix(c, vec3(.24, .21, .16), 1. - smoothstep(.4, 1.3, b));
        float dash = smoothstep(.42, .46, fract(vW.x * IN * 2.6 - uTime * .32)) * (1. - smoothstep(.9, .94, fract(vW.x * IN * 2.6 - uTime * .32)));
        c += uDrift * dash * 1.6 * (1. - smoothstep(.7, 1.3, abs(b - 19.))) * step(abs(vW.x), HX - .01) * vec3(.42, .50, .52);
      } else {
        float t = h - km, moho = ${f(b.moho[0])} + ${f(b.moho[1])} * smoothstep(.6, 1.8, vW.x * IN) + 2. * (g - .5);
        float ribs = .5 + .5 * sin((km + 4. * fbm(q * vec2(4., 9.)) * 3. + vW.x * 14.) * 1.1);
        vec3 meta = mix(vec3(.125, .10, .075), vec3(.21, .17, .125), ribs) * (.5 + 1. * g2), gran = vec3(.215, .165, .14) * (.35 + 1.25 * g2);
        c = mix(meta, gran, smoothstep(.2, 1.1, vW.x * IN + .4 * g)); c = mix(c, vec3(.30, .25, .17) * (.7 + .6 * g2), 1. - smoothstep(.6, 2.2, t));
        vec3 mantle = vec3(.115, .14, .062) * (.4 + 1.2 * g);
        c = mix(c, mantle, smoothstep(moho - 1.2, moho + 1.2, t));
        // Franja del arco: donde la placa pasa por los 100 km de profundidad el manto se funde un poco y el magma sube.
        float arc = exp(-pow((s + 100.) / 13., 2.)), rise = exp(-pow((s + 100.) / 3.2, 2.)) * (.55 + .6 * g2);
        c = mix(c, vec3(.75, .24, .06), arc * .34 * smoothstep(moho, moho + 25., t)); c += rise * vec3(1.7, .36, .04) * smoothstep(2., 9., t) * (.75 + .25 * sin(uTime * 1.4 + km * .25));
      }
      float dist = uLower > .5 ? s - km : km - s, line = 1. - smoothstep(.8, 2.1, dist), L = locked(s, vW.z), R = broken(s, vW.z, vS.z), done = 1. - smoothstep(uFront - .06, uFront + .02, along(vW.xz));
      if (h - s > .3) {
        c = mix(c, vec3(2.6, .42, .06), line * smoothstep(.3, 1.4, h - s) * max(L * uLock, R * uGlow * done)); c = mix(c, vec3(.30, .95, 1.2), line * (1. - L) * uLock * smoothstep(-30., -44., s) * .7);
      }
      put(c * uShade * 1.15, 1.);
    }`;

  const seaVert = common + /* glsl */ `
    // La ola va exagerada 2.500 veces: la mitad que el suelo.
    uniform sampler2D uEta; varying vec2 vP; varying float vE; varying vec3 vV;
    void main() {
      vP = position.xz; vE = texture2D(uEta, uvOf(vP)).r; vE = WM * tanh(vE / WM); vec4 w = modelViewMatrix * vec4(position.x, .002 + vE * PM * .5, position.z, 1.);
      vV = (inverse(viewMatrix) * w).xyz; gl_Position = projectionMatrix * w;
    }`;
  const seaFrag = common + light + /* glsl */ `
    uniform sampler2D uEta; uniform float uSea; varying vec2 vP; varying float vE; varying vec3 vV;
    void main() {
      if (vP.y > uCut || uSea < .01) discard;
      vec2 uv = uvOf(vP), e = vec2(${f(1 / nx)}, ${f(1 / ny)}); float h = texture2D(uD, uv).r; if (h > 0.) discard;
      float ex = texture2D(uEta, uv + vec2(e.x, 0.)).r - texture2D(uEta, uv - vec2(e.x, 0.)).r, ez = texture2D(uEta, uv + vec2(0., e.y)).r - texture2D(uEta, uv - vec2(0., e.y)).r;
      float r = fbm(vP * 42. + uTime * .25), r2 = fbm(vP.yx * 47. - uTime * .2);
      vec3 n = normalize(vec3(-ex * PM * .5 / (4. * HX * e.x) + (r - .5) * .16, 1., -ez * PM * .5 / (4. * HZ * e.y) + (r2 - .5) * .16));
      vec3 v = normalize(cameraPosition - vV); float fr = pow(1. - max(dot(n, v), 0.), 4.), sp = pow(max(dot(reflect(-SUN, n), v), 0.), 90.);
      float deep = smoothstep(0., 3.5, -h); vec3 c = mix(vec3(.022, .13, .155), vec3(.005, .034, .078), pow(deep, .6));
      c = c * (.55 + .7 * max(dot(n, SUN), 0.)) + fr * vec3(.35, .48, .62) * .4 + sp * vec3(1., .95, .85) * .35;
      float a = clamp(abs(vE) / ${f(3.2 * m)}, 0., 1.); c = mix(c, vE > 0. ? mix(vec3(.03, .34, .42), vec3(.95, 1., .98), smoothstep(${f(1.2 * m)}, ${f(5.2 * m)}, vE)) * (.35 + .85 * max(dot(n, SUN), 0.)) : vec3(.002, .008, .035), uWave * a * .85);
      put(c, uSea * (mix(.55, .86, deep) + uWave * a * .14));
    }`;
  /** Cara del mar en los bordes del bloque. */
  const brineVert = common + /* glsl */ `
    uniform sampler2D uEta; uniform float uAt; varying vec3 vW; varying float vH;
    void main() {
      vec2 p = vec2(position.x, uAt > .5 ? uCut : min(position.z, uCut)), uv = uvOf(clamp(p, vec2(-HX, -HZ) * .998, vec2(HX, HZ) * .998)); vec3 d = texture2D(uD, uv).rgb; vH = d.r;
      float y = mix(min(d.r, 0.) * YK + moved(p) * d.b * PM, .002 + WM * tanh(texture2D(uEta, uv).r / WM) * PM * .5, position.y);
      vW = vec3(p.x, y, p.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, y, p.y, 1.);
    }`;
  const brineFrag = light + /* glsl */ `
    uniform float uSea; varying vec3 vW; varying float vH;
    void main() { if (vH > 0. || uSea < .01) discard; float d = clamp(-vW.y / .15, 0., 1.); put(mix(vec3(.02, .13, .18), vec3(.004, .024, .06), d) * 1.4, uSea * .85); }`;

  const dotVert = common + /* glsl */ `
    attribute float size; attribute float when; uniform float uScale, uSince; varying float vA; varying float vM;
    void main() {
      float on = smoothstep(when, when + .25, uSince); vA = (position.z > uCut ? 0. : 1.) * on; vM = size;
      vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = uScale * size * (1. + 1.6 * (1. - smoothstep(0., .9, uSince - when))) / -m.z;
    }`;
  const dotFrag = /* glsl */ `
    uniform vec3 uCol; varying float vA; varying float vM;
    void main() { float r = length(gl_PointCoord - .5) * 2.; if (r > 1. || vA < .02) discard; float rim = smoothstep(.62, .8, r) * (1. - smoothstep(.92, 1., r)); vec3 c = mix(uCol * (.75 + .35 * (1. - r)), vec3(1.), rim * .55); gl_FragColor = vec4(c, vA * (1. - smoothstep(.9, 1., r)) * .92); }`;
  return { topVert, landFrag, plateFrag, wallVert, wallFrag, seaVert, seaFrag, brineVert, brineFrag, dotVert, dotFrag };
}
