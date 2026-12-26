/* Sombreadores del bloque con un deslizamiento. El plano va de -1 a 1 y `uH` lo lleva a su tamaño. Texturas (las arma SlideScene.tsx):
 * uA = altura y cambio de altura medido, en unidades del bloque; uF = segundo en que llega la masa, segundo del máximo,
 * profundidad máxima y final (m); uN = 60 cuadros de la avalancha vista de cerca (raíz de la profundidad). */

const common = /* glsl */ `
  uniform sampler2D uA, uF, uN; uniform vec2 uH; uniform vec4 uFlow; uniform float uM, uBot, uCut, uT, uRun, uNear, uFat, uAfter, uOpen, uLift;
  float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
  float ns(vec2 p) { vec2 i = floor(p), w = fract(p); w = w * w * (3. - 2. * w); return mix(mix(h21(i), h21(i + vec2(1, 0)), w.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), w.x), w.y); }
  float fbm(vec2 p) { float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * ns(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.; a *= .5; } return s; }
  vec2 uvOf(vec2 p) { return p / uH * .5 + .5; }
  vec4 flowAt(vec2 uv) { return texture2D(uF, uFlow.xy + uv * uFlow.zw); }
  float cell(vec2 uv, float k) { vec2 q = clamp(uv, .003, .997); return texture2D(uN, (vec2(mod(k, 8.), floor(k / 8.)) + q) / 8.).r; }
  /** Metros de material que hay en un lugar en el segundo uT. */
  float depth(vec2 uv) {
    if (uRun < .5) return 0.;
    if (uNear > .5) { float k = clamp(uT / 2., 0., 58.999), v = mix(cell(uv, floor(k)), cell(uv, floor(k) + 1.), fract(k)); return v * v * 300.; }
    vec4 f = flowAt(uv); if (uT < f.x) return 0.;
    return uT < f.y ? f.z * smoothstep(f.x - 1., f.y, uT) : f.w + (f.z - f.w) * exp(-(uT - f.y) / 150.);
  }
  float base(vec2 uv) { vec2 a = texture2D(uA, uv).rg; return a.r + (uRun > .5 || uOpen > .5 ? min(a.g, 0.) : a.g * uAfter); }
  float ground(vec2 p) { vec2 uv = uvOf(p); return base(uv) + depth(uv) / uM * uFat; }
`;
const light = /* glsl */ `
  const vec3 SUN = normalize(vec3(.45, .8, .38));
  void put(vec3 c, float a) { c = c / (1. + max(c - .75, 0.) * .8); gl_FragColor = vec4(pow(clamp(c, 0., 1.), vec3(1. / 2.2)), a); }
  /** Gneis: bandas claras y oscuras, plegadas. */
  vec3 gneiss(vec3 w) { float s = w.x * .8 + w.z * .7, g = fbm(vec2(s * 5., w.y * 7.)), b = w.y * 9. + s * 3.2 + 3.6 * g + .8 * sin(s * 5.), t = .62 * ns(vec2(b * 1.7, 3.)) + .38 * ns(vec2(b * 6.3, 9.)); vec3 c = mix(vec3(.085, .078, .075), vec3(.31, .275, .24), smoothstep(.22, .8, t)); return mix(c, vec3(.24, .16, .11), .4 * g) * (.6 + .8 * fbm(vec2(s * 46., w.y * 60.))); }
`;

export const topVert = common + /* glsl */ `
  varying vec2 vP;
  void main() { vP = position.xz * uH; gl_Position = projectionMatrix * modelViewMatrix * vec4(vP.x, ground(vP), vP.y, 1.); }`;

export const landFrag = common + light + /* glsl */ `
  uniform sampler2D uBefore, uLater; uniform vec2 uE; uniform float uPaint, uEdge, uTime; varying vec2 vP;
  void main() {
    if (vP.y > uCut) discard;
    if (!gl_FrontFacing) { put(vec3(.06), 1.); return; }
    vec2 uv = uvOf(vP), e = uE * 2. * uH; vec2 a = texture2D(uA, uv).rg; vec4 f = flowAt(uv); float h = depth(uv), m = a.g * uM;
    vec3 n = normalize(vec3(-(ground(vP + vec2(e.x, 0.)) - ground(vP - vec2(e.x, 0.))) / (2. * e.x), 1., -(ground(vP + vec2(0., e.y)) - ground(vP - vec2(0., e.y))) / (2. * e.y))); float sun = max(dot(n, SUN), 0.);
    float gone = smoothstep(-6., -22., m), passed = uRun * step(f.x, uT) * smoothstep(1., 5., f.z), late = max(uAfter, max(passed, gone * max(uOpen, uRun)));
    float fine = fbm(vP * (uNear > .5 ? 60. : 90.)); vec3 c = pow(mix(texture2D(uBefore, uv).rgb, texture2D(uLater, uv).rgb, late), vec3(2.2)) * (.62 + .5 * sun) * (.82 + .36 * fine);
    // La cicatriz: roca recién abierta, con su propia sombra.
    c = mix(c, gneiss(vec3(vP.x, ground(vP) * 1.4, vP.y)) * (.5 + 1.1 * sun), gone * max(max(uOpen, uRun), uAfter * .45) * .85);
    // La masa: roca molida, barro y hielo, que se mueve hacia donde llega más tarde.
    vec2 k = uE * 3., g = vec2(flowAt(uv + vec2(k.x, 0.)).x - flowAt(uv - vec2(k.x, 0.)).x, flowAt(uv + vec2(0., k.y)).x - flowAt(uv - vec2(0., k.y)).x), dir = length(g) > .001 ? normalize(g) : vec2(-.7, -.7);
    float z = uNear > .5 ? 42. : 95., p0 = fract(uTime * .35), p1 = fract(uTime * .35 + .5), n0 = fbm(vP * z - dir * p0 * 2.6), n1 = fbm(vP * z + 31. - dir * p1 * 2.6), r = mix(n0, n1, abs(p0 * 2. - 1.));
    vec3 mud = mix(vec3(.075, .062, .05), vec3(.36, .31, .255), smoothstep(.25, .72, r)); mud = mix(mud, vec3(.78, .82, .85), smoothstep(.66, .8, r) * (uNear > .5 ? .55 : .22)); mud *= .55 + .9 * max(dot(normalize(n + vec3(r - .5, 0., .5 - r) * .9), SUN), 0.);
    c = mix(c, mud, uRun * smoothstep(.4, 4., h) * (uNear > .5 ? smoothstep(0., 5., uT) : .94));
    float front = uRun * step(f.x, uT) * exp(-max(uT - f.x, 0.) / (uNear > .5 ? 2.5 : 14.)) * smoothstep(2., 8., f.z); c += front * vec3(.34, .29, .22) * (uNear > .5 ? .5 : 1.5);
    // Cambio de altura medido: rojo, lo que falta; azul, lo que se acumuló.
    vec3 q = m < 0. ? mix(vec3(.95, .62, .28), vec3(.42, .02, .03), smoothstep(-20., -260., m)) : mix(vec3(.45, .68, .95), vec3(.03, .13, .55), smoothstep(10., 90., m)); c = mix(c, q * (.35 + .8 * sun), uPaint * smoothstep(5., 12., abs(m)) * .85);
    c *= 1. - .55 * uOpen * (1. - gone); float w = fwidth(m) + .001; c = mix(c, vec3(1., .33, .03), uEdge * (1. - smoothstep(w, w * 2.2, abs(m + 14.))) * step(m, -2.));
    put(c, 1.);
  }`;

/** Caras del bloque. position.y va de 0 (fondo) a 1 (suelo). uAt: 1 = cara del corte. */
export const wallVert = common + /* glsl */ `
  uniform float uAt; varying vec3 vW; varying float vTop;
  void main() { vec2 p = position.xz * uH; if (uAt > .5) p.y = min(uCut, uH.y); vTop = ground(p); float y = mix(uBot, vTop, position.y); vW = vec3(p.x, y, p.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(vW, 1.); }`;
export const wallFrag = common + light + /* glsl */ `
  uniform float uShade, uAt; varying vec3 vW; varying float vTop;
  void main() {
    if (vW.z > uCut + .001) discard;
    vec2 uv = uvOf(vW.xz), a = texture2D(uA, uv).rg; float h = depth(uv) / uM * uFat, bed = a.r + min(a.g, 0.), thick = max(-a.g, 0.), solid = step(uAfter + uRun + uOpen, .5); vec3 c = gneiss(vW);
    if (uAt > .5) {
      // El bloque que se va a desprender: roca y, arriba, el hielo.
      float on = solid * step(8. / uM, thick), ice = step(a.r - max(thick * .12, 14. / uM), vW.y), px = fwidth(vW.y) + fwidth(vW.x);
      c = mix(c, mix(gneiss(vW * 1.02) * vec3(1.75, 1.18, .72), vec3(.62, .78, .88) * (.75 + .5 * fbm(vW.xy * 40.)), ice), on * step(bed, vW.y));
      c = mix(c, vec3(1., .30, .03), on * (1. - smoothstep(px * 1.2, px * 2.6, abs(vW.y - bed))));
    }
    if (h > .001) c = mix(c, vec3(.17, .145, .12) * (.6 + .9 * fbm(vW.xy * 50.)), step(vTop - h, vW.y));
    put(c * uShade * mix(.35, 1., smoothstep(uBot, uBot + .9, vW.y + .3)), 1.);
  }`;

/** El bloque suelto, armado con el relieve de antes (arriba) y el piso de la cicatriz (abajo). */
export const blockVert = common + /* glsl */ `
  varying vec3 vW; varying float vUp;
  void main() { vec2 p = position.xz * uH, a = texture2D(uA, uvOf(p)).rg; vUp = position.y; vW = vec3(p.x, a.r + min(a.g, 0.) * (1. - position.y), p.y); gl_Position = projectionMatrix * modelViewMatrix * vec4(vW.x, vW.y + uLift, vW.z, 1.); }`;
export const blockFrag = common + light + /* glsl */ `
  uniform sampler2D uBefore; varying vec3 vW; varying float vUp;
  void main() {
    vec2 uv = uvOf(vW.xz), a = texture2D(uA, uv).rg; if (uOpen < .5 || a.g * uM > -7. || vW.z > uCut) discard;
    vec3 n = normalize(cross(dFdx(vW), dFdy(vW))); if (n.y < 0.) n = -n; vec3 rock = gneiss(vW) * vec3(1.55, 1.12, .8), c;
    if (vUp > .5) c = gl_FrontFacing ? pow(texture2D(uBefore, uv).rgb, vec3(2.2)) * (.62 + .5 * max(dot(n, SUN), 0.)) * (.82 + .36 * fbm(vW.xz * 60.)) : rock * .8;
    else c = rock * (gl_FrontFacing ? .9 : .5 + .8 * max(dot(n, normalize(vec3(-.6, .5, -.7))), 0.));
    put(c, 1.);
  }`;

/** Nube de polvo y hielo molido. aDust = segundo en que pasa la masa y fuerza. */
export const dustVert = common + /* glsl */ `
  attribute vec2 aDust; uniform float uScale; varying float vA, vS;
  void main() {
    vec2 p = position.xz * uH; float age = uT - aDust.x, s = position.y; vS = s;
    vA = uNear * uRun * smoothstep(0., 2.5, age) * exp(-max(age - 4., 0.) / (12. + 14. * s)) * (.25 + .75 * aDust.y);
    p += (vec2(s, fract(s * 7.3)) - .5) * .012 * max(age, 0.); vec4 m = modelViewMatrix * vec4(p.x, ground(clamp(p, -uH, uH)) + .02 + .012 * max(age, 0.) * (.5 + s), p.y, 1.);
    gl_PointSize = min((.10 + .012 * max(age, 0.)) * (.7 + .8 * s) * uScale / -m.z, 420.); if (p.y > uCut) vA = 0.; gl_Position = projectionMatrix * m;
  }`;
export const dustFrag = common + /* glsl */ `
  varying float vA, vS;
  void main() { if (vA < .01) discard; vec2 q = gl_PointCoord - .5; float r = length(q) * 2., b = fbm(gl_PointCoord * 3.2 + vS * 40.), a = smoothstep(1., .1, r + (b - .5) * .9) * vA * .34; if (a < .004) discard; gl_FragColor = vec4(mix(vec3(.62, .59, .55), vec3(.93, .94, .95), smoothstep(.9, .1, gl_PointCoord.y + (b - .5) * .6)), a); }`;
