/* Sombreadores del bloque de subducción. La textura uD trae: altura (km), techo de la placa (km) y cambio de altura (m). */
import { BOTTOM, HX, HZ, PER_M, VE } from './geometry';

const f = (n: number) => n.toFixed(5);
const common = /* glsl */ `
  uniform sampler2D uD; uniform float uCut, uLift, uDisp, uFront, uTime, uLock, uPaint, uGlow, uDrift, uPatch, uRing, uOpen, uBare, uWave;
  const float HX = ${f(HX)}, HZ = ${f(HZ)}, YK = ${f(VE / 100)}, BOT = ${f(BOTTOM)}, PM = ${f(PER_M)};
  vec2 uvOf(vec2 p) { return vec2(p.x / HX, p.y / HZ) * .5 + .5; }
  float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  float ns(vec2 p) { vec2 i = floor(p), w = fract(p); w = w * w * (3. - 2. * w); return mix(mix(h21(i), h21(i + vec2(1, 0)), w.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), w.x), w.y); }
  float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * ns(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.; a *= .5; } return s; }
  // El suelo se mueve cuando pasa el frente de la ruptura, que avanza hacia el sur (z crece).
  float moved(float z) { return uDisp * (1. - smoothstep(uFront - .35, uFront, z)); }
`;
const light = /* glsl */ `
  const vec3 SUN = normalize(vec3(-.55, .75, .35));
  vec3 lit(vec3 c, vec3 n) { float d = max(dot(n, SUN), 0.); return c * (vec3(.30, .36, .46) * (.6 + .4 * n.y) + vec3(1.25, 1.16, 1.02) * d); }
  vec3 tone(vec3 x) { x = (x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14); return clamp(x, 0., 1.); }
  void put(vec3 c, float a) { gl_FragColor = vec4(pow(tone(c), vec3(1. / 2.2)), a); }
`;
/** Zona del contacto que se traba y se rompe: de unos 5 a unos 45 km de profundidad. `s` en km, `z` en unidades. */
const fault = /* glsl */ `
  float locked(float s, float z) { return smoothstep(-5., -11., s) * (1. - smoothstep(-34., -48., s)) * smoothstep(-3.75, -3.2, z); }
  // Tres zonas de mayor deslizamiento, a la altura de los máximos de Ho et al. (2019): 39,5, 43 y 45° S.
  float slip(float s, float z) { vec3 q = (vec3(z) - vec3(-1.61, 2.28, 4.51)) / vec3(1.05, .62, .5); float m = exp(-q.x * q.x) + .95 * exp(-q.y * q.y) + .95 * exp(-q.z * q.z); return min(1., m) * exp(-pow((s + 17.) / 13., 2.)); }
`;

export const topVert = common + /* glsl */ `
  varying vec2 vP; varying float vMove;
  uniform float uLower; uniform sampler2D uEta;
  void main() {
    vP = position.xz; vec3 d = texture2D(uD, uvOf(vP)).rgb; vMove = moved(vP.y) * d.b;
    float y = uLower > .5 ? d.g * YK : d.r * YK + uLift + vMove * PM * smoothstep(.3, 2.8, d.r - d.g);
    // Con la ola tan exagerada, el fondo playo asomaría: se dibuja siempre por debajo del agua.
    if (uWave > .02 && d.r < 0.) y = min(y, 6. * tanh(texture2D(uEta, uvOf(vP)).r / 6.) * PM * .5 - .012);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, y, position.z, 1.);
  }`;

/** Relieve: foto satelital en tierra y fondo del mar coloreado por profundidad. */
export const landFrag = common + light + /* glsl */ `
  uniform sampler2D uMap; varying vec2 vP; varying float vMove;
  void main() {
    if (vP.y > uCut) discard;
    vec2 uv = uvOf(vP), e = vec2(1. / 400., 1. / 680.); vec3 d = texture2D(uD, uv).rgb;
    if (d.r - d.g < .3 || uBare > .5) discard;
    float hx = texture2D(uD, uv + vec2(e.x, 0.)).r - texture2D(uD, uv - vec2(e.x, 0.)).r, hz = texture2D(uD, uv + vec2(0., e.y)).r - texture2D(uD, uv - vec2(0., e.y)).r;
    vec3 n = normalize(vec3(-hx * YK * 3.4 / (2. * HX * e.x * 2.), 1., -hz * YK * 3.4 / (2. * HZ * e.y * 2.)));
    vec3 sat = pow(texture2D(uMap, uv).rgb, vec3(1.9)) * 1.75; sat = mix(vec3(dot(sat, vec3(.3, .59, .11))), sat, .82); float land = smoothstep(-.012, .012, d.r);
    float k = clamp(-d.r / 5., 0., 1.); vec3 sea = mix(vec3(.30, .34, .30), vec3(.105, .15, .19), pow(k, .45)); sea *= .82 + .36 * fbm(vP * 26.);
    vec3 c = lit(mix(sea * .55, sat, land), n);
    float up = clamp(vMove / 5.5, -1., 1.), on = uPaint * smoothstep(.02, .16, abs(vMove));
    c = mix(c, c * .45 + (up > 0. ? vec3(.95, .20, .02) : vec3(.02, .22, .80)) * (.10 + .5 * pow(abs(up), .8)), on * .85);
    // Franja de sacudida que acompaña al frente de la ruptura.
    float w = vP.y - uFront; c += uRing * vec3(1., .62, .25) * exp(-pow(w / .22, 2.)) * (.35 + .65 * step(0., sin((w * 9. + vP.x * 1.3) * 6.))) * .55 * exp(-pow((vP.x + .5) / 1.7, 2.));
    put(c, 1.);
  }`;

/** Techo de la placa de Nazca: fondo del mar al oeste y, bajo el continente, la falla. */
export const plateFrag = common + light + fault + /* glsl */ `
  varying vec2 vP; varying float vMove;
  void main() {
    if (vP.y > uCut) discard;
    vec2 uv = uvOf(vP), e = vec2(1. / 400., 1. / 680.); vec3 d = texture2D(uD, uv).rgb; if (d.g < BOT) discard;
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
    float coast = (1. - smoothstep(.6, 1.8, abs(d.r) / clamp(fwidth(d.r), 1e-4, .05))) * smoothstep(-75., -60., d.g);
    float L = locked(d.g, vP.y), done = 1. - smoothstep(uFront - .06, uFront + .02, vP.y), near = exp(-pow((vP.y - uFront + .12) / .2, 2.));
    c = mix(c, c * .5 + vec3(.95, .20, .05) * (.22 + .3 * g), uLock * L * under * .85);
    float S = slip(d.g, vP.y) * L;
    vec3 hot = mix(vec3(.75, .10, .02), vec3(1.7, .85, .22), S);
    c = mix(c, c * .35 + hot * (.35 + .9 * S) * (.7 + .6 * g), uGlow * L * done * under);
    c += uGlow * L * near * under * vec3(2.6, 1.7, .8);
    // Zona que se rompió el 21 de mayo: bajo la península de Arauco, entre 20 y 50 km de profundidad (Ojeda et al., 2020).
    float P = smoothstep(-18., -22., d.g) * (1. - smoothstep(-46., -52., d.g)) * smoothstep(-4.35, -4.05, vP.y) * (1. - smoothstep(-2.95, -2.6, vP.y));
    c = mix(c, c * .4 + vec3(1.4, .75, .12) * (.4 + .5 * g), uPatch * P * under * (.72 + .28 * sin(uTime * 3.)));
    // Marcas que viajan con la placa: se frenan donde está trabada.
    float q = fract(vP.x * 2.2 - uTime * .16 + abs(fract(vP.y * .9) - .5) * .35), band = smoothstep(.0, .05, q) * (1. - smoothstep(.05, .13, q));
    c = mix(c, vec3(1.3), uBare * coast * .8);
    c += uDrift * band * vec3(.32, .42, .5) * (1. - under * .55);
    put(c, 1.);
  }`;

/** Caras del bloque. `position` = (x, 0..1, z); con uAt la cara sur sigue al corte. */
export const wallVert = common + /* glsl */ `
  uniform float uLower, uAt; varying vec3 vW; varying vec2 vS;
  void main() {
    vec2 p = vec2(position.x, uAt > .5 ? uCut : min(position.z, uCut)); vec3 d = texture2D(uD, uvOf(clamp(p, vec2(-HX, -HZ) * .998, vec2(HX, HZ) * .998))).rgb;
    float s = max(d.g, BOT), km = uLower > .5 ? mix(BOT, s, position.y) : mix(s, d.r, position.y);
    float y = km * YK; if (uLower < .5) y += uLift + moved(p.y) * d.b * PM * smoothstep(0., 1., position.y);
    vW = vec3(p.x, km, p.y); vS = d.rg; gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, y, p.y, 1.);
  }`;
export const wallFrag = common + light + fault + /* glsl */ `
  uniform float uLower, uShade; varying vec3 vW; varying vec2 vS;
  void main() {
    if (uLower < .5 && uBare > .5) discard;
    float km = vW.y, s = vS.y, h = vS.x; vec2 q = vec2(vW.x + vW.z * .7, km / 100.); vec3 c;
    float g = fbm(q * vec2(5., 26.)), g2 = fbm(q * vec2(28., 60.));
    if (uLower > .5) {
      float b = s - km; // km por debajo del techo de la placa
      vec3 crust = mix(vec3(.105, .125, .13), vec3(.05, .066, .075), smoothstep(1., 6., b)) * (.5 + 1.1 * g2);
      vec3 rigid = vec3(.105, .135, .095) * (.45 + 1.1 * g), soft = mix(vec3(.17, .062, .026), vec3(.52, .135, .028), smoothstep(-45., -120., km)) * (.5 + fbm(q * vec2(9., 9.) + vec2(-uTime * .03, 0.)));
      c = mix(crust, rigid, smoothstep(6.4, 7.4, b)); c = mix(c, soft, smoothstep(32., 46., b));
      c = mix(c, vec3(.24, .21, .16), 1. - smoothstep(.4, 1.3, b));
      float dash = smoothstep(.42, .46, fract(vW.x * 2.6 - uTime * .32)) * (1. - smoothstep(.9, .94, fract(vW.x * 2.6 - uTime * .32)));
      c += uDrift * dash * 1.6 * (1. - smoothstep(.7, 1.3, abs(b - 19.))) * step(abs(vW.x), HX - .01) * vec3(.42, .50, .52);
    } else {
      float t = h - km, moho = 34. + 5. * smoothstep(.6, 1.8, vW.x) + 2. * (g - .5);
      float ribs = .5 + .5 * sin((km + 4. * fbm(q * vec2(4., 9.)) * 3. + vW.x * 14.) * 1.1);
      vec3 meta = mix(vec3(.125, .10, .075), vec3(.21, .17, .125), ribs) * (.5 + 1. * g2), gran = vec3(.215, .165, .14) * (.35 + 1.25 * g2);
      c = mix(meta, gran, smoothstep(.2, 1.1, vW.x + .4 * g)); c = mix(c, vec3(.30, .25, .17) * (.7 + .6 * g2), 1. - smoothstep(.6, 2.2, t));
      vec3 mantle = vec3(.115, .14, .062) * (.4 + 1.2 * g);
      c = mix(c, mantle, smoothstep(moho - 1.2, moho + 1.2, t));
      // Franja del arco: donde la placa pasa por los 100 km de profundidad el manto se funde un poco y el magma sube.
      float arc = exp(-pow((s + 100.) / 13., 2.)), rise = exp(-pow((s + 100.) / 3.2, 2.)) * (.55 + .6 * g2);
      c = mix(c, vec3(.75, .24, .06), arc * .34 * smoothstep(moho, moho + 25., t)); c += rise * vec3(1.7, .36, .04) * smoothstep(2., 9., t) * (.75 + .25 * sin(uTime * 1.4 + km * .25));
    }
    float dist = uLower > .5 ? s - km : km - s, line = 1. - smoothstep(.8, 2.1, dist), L = locked(s, vW.z), done = 1. - smoothstep(uFront - .06, uFront + .02, vW.z);
    if (h - s > .3) {
      c = mix(c, vec3(2.6, .42, .06), line * L * max(uLock, uGlow * done)); c = mix(c, vec3(.30, .95, 1.2), line * (1. - L) * uLock * smoothstep(-30., -44., s) * .7);
    }
    put(c * uShade * 1.15, 1.);
  }`;

export const seaVert = common + /* glsl */ `
  // La ola va exagerada 2.500 veces: la mitad que el suelo.
  uniform sampler2D uEta; varying vec2 vP; varying float vE; varying vec3 vV;
  void main() {
    vP = position.xz; vE = texture2D(uEta, uvOf(vP)).r; vE = 6. * tanh(vE / 6.); vec4 w = modelViewMatrix * vec4(position.x, .002 + vE * PM * .5, position.z, 1.);
    vV = (inverse(viewMatrix) * w).xyz; gl_Position = projectionMatrix * w;
  }`;
export const seaFrag = common + light + /* glsl */ `
  uniform sampler2D uEta; uniform float uSea; varying vec2 vP; varying float vE; varying vec3 vV;
  void main() {
    if (vP.y > uCut || uSea < .01) discard;
    vec2 uv = uvOf(vP), e = vec2(1. / 200., 1. / 340.); float h = texture2D(uD, uv).r; if (h > 0.) discard;
    float ex = texture2D(uEta, uv + vec2(e.x, 0.)).r - texture2D(uEta, uv - vec2(e.x, 0.)).r, ez = texture2D(uEta, uv + vec2(0., e.y)).r - texture2D(uEta, uv - vec2(0., e.y)).r;
    float r = fbm(vP * 42. + uTime * .25), r2 = fbm(vP.yx * 47. - uTime * .2);
    vec3 n = normalize(vec3(-ex * PM * .5 / (4. * HX * e.x) + (r - .5) * .16, 1., -ez * PM * .5 / (4. * HZ * e.y) + (r2 - .5) * .16));
    vec3 v = normalize(cameraPosition - vV); float fr = pow(1. - max(dot(n, v), 0.), 4.), sp = pow(max(dot(reflect(-SUN, n), v), 0.), 90.);
    float deep = smoothstep(0., 3.5, -h); vec3 c = mix(vec3(.022, .13, .155), vec3(.005, .034, .078), pow(deep, .6));
    c = c * (.55 + .7 * max(dot(n, SUN), 0.)) + fr * vec3(.35, .48, .62) * .4 + sp * vec3(1., .95, .85) * .35;
    float a = clamp(abs(vE) / 3.2, 0., 1.); c = mix(c, vE > 0. ? mix(vec3(.03, .34, .42), vec3(.95, 1., .98), smoothstep(1.2, 5.2, vE)) * (.35 + .85 * max(dot(n, SUN), 0.)) : vec3(.002, .008, .035), uWave * a * .85);
    put(c, uSea * (mix(.55, .86, deep) + uWave * a * .14));
  }`;
/** Cara del mar en los bordes del bloque. */
export const brineVert = common + /* glsl */ `
  uniform sampler2D uEta; uniform float uAt; varying vec3 vW; varying float vH;
  void main() {
    vec2 p = vec2(position.x, uAt > .5 ? uCut : min(position.z, uCut)), uv = uvOf(clamp(p, vec2(-HX, -HZ) * .998, vec2(HX, HZ) * .998)); vec3 d = texture2D(uD, uv).rgb; vH = d.r;
    float y = mix(min(d.r, 0.) * YK + moved(p.y) * d.b * PM, .002 + 6. * tanh(texture2D(uEta, uv).r / 6.) * PM * .5, position.y);
    vW = vec3(p.x, y, p.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, y, p.y, 1.);
  }`;
export const brineFrag = light + /* glsl */ `
  uniform float uSea; varying vec3 vW; varying float vH;
  void main() { if (vH > 0. || uSea < .01) discard; float d = clamp(-vW.y / .15, 0., 1.); put(mix(vec3(.02, .13, .18), vec3(.004, .024, .06), d) * 1.4, uSea * .85); }`;

export const dotVert = common + /* glsl */ `
  attribute float size; attribute float when; uniform float uScale, uSince; varying float vA; varying float vM;
  void main() {
    float on = smoothstep(when, when + .25, uSince); vA = (position.z > uCut ? 0. : 1.) * on; vM = size;
    vec4 m = modelViewMatrix * vec4(position, 1.); gl_Position = projectionMatrix * m; gl_PointSize = uScale * size * (1. + 1.6 * (1. - smoothstep(0., .9, uSince - when))) / -m.z;
  }`;
export const dotFrag = /* glsl */ `
  uniform vec3 uCol; varying float vA; varying float vM;
  void main() { float r = length(gl_PointCoord - .5) * 2.; if (r > 1. || vA < .02) discard; float rim = smoothstep(.62, .8, r) * (1. - smoothstep(.92, 1., r)); vec3 c = mix(uCol * (.75 + .35 * (1. - r)), vec3(1.), rim * .55); gl_FragColor = vec4(c, vA * (1. - smoothstep(.9, 1., r)) * .92); }`;
