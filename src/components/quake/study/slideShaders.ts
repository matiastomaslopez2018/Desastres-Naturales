/* Sombreadores del bloque con un deslizamiento. El plano va de -1 a 1 y `uH` lo lleva a su tamaño. Texturas (las arma SlideScene.tsx):
 * uA = altura y cambio de altura medido, en unidades del bloque; uF = segundo en que llega la masa, segundo del máximo,
 * profundidad máxima y final (m); uN = 60 cuadros de la avalancha vista de cerca (raíz de la profundidad). */

const common = /* glsl */ `
  uniform sampler2D uA, uF, uN; uniform vec2 uH; uniform vec4 uFlow; uniform float uM, uBot, uCut, uT, uRun, uNear, uFat, uAfter, uOpen, uLift;
  float h21(vec2 p) { uvec2 q = uvec2(ivec2(p)) * uvec2(1597334673u, 3812015801u); uint n = (q.x ^ q.y) * 1597334673u; n ^= n >> 15; return float(n * 2246822519u) * (1. / 4294967295.); }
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
  /** Gneis: láminas claras y oscuras inclinadas, plegadas y con grietas. */
  vec3 gneiss(vec3 w) {
    float s = (w.x * .8 + w.z * .7) * 2000., y = w.y * 2000., a = y * .82 + s * .57, b = s * .82 - y * .57; a += 260. * (fbm(vec2(b / 1100., a / 700.)) - .5) + 26. * (fbm(vec2(b / 190., a / 120.)) - .5);
    float l0 = ns(vec2(a / 120., b / 1900. + 5.)), l1 = ns(vec2(a / 34., b / 620.)), l2 = ns(vec2(a / 9., b / 170. + 9.)), l3 = fbm(vec2(a / 3.2, b / 26.)), t = .34 * l0 + .32 * l1 + .2 * l2 + .14 * l3;
    vec3 c = mix(vec3(.062, .058, .060), vec3(.335, .30, .265), smoothstep(.30, .68, t)); c = mix(c, vec3(.26, .165, .11), .45 * smoothstep(.55, .8, ns(vec2(a / 210., b / 1500. + 40.)))); c = mix(c, vec3(.52, .49, .45), smoothstep(.80, .86, l1) * smoothstep(.45, .6, l2) * .75);
    float j = (s + y * .3 + 40. * ns(vec2(y / 260., 3.))) / 150., k = abs(fract(j + .3 * h21(vec2(floor(j), 4.))) - .5) / .012, seg = step(.55, h21(vec2(floor(j), floor(y / 210. + h21(vec2(floor(j), 9.)))))); return c * (1. - .3 * seg * (1. - smoothstep(0., 1., k))) * (.74 + .52 * l3);
  }
`;

export const topVert = common + /* glsl */ `
  varying vec2 vP; varying float vY;
  void main() { vP = position.xz * uH; vY = ground(vP); gl_Position = projectionMatrix * modelViewMatrix * vec4(vP.x, vY, vP.y, 1.); }`;

/** Detalle dibujado de cerca (la foto llega a 10 m): grietas y salientes en la roca, surcos en la nieve. Medidas en metros. */
export const detail = /* glsl */ `
  float oct(vec2 p) { return ns(p) * .6 + ns(p * 2.17 + 7.3) * .4; }
  float tri(vec3 m, vec3 k, vec2 s) { return oct(m.zy / s) * k.x + oct(m.xz / s.x) * k.y + oct(m.xy / s) * k.z; }
  vec3 bump(vec3 P, vec3 n, float h, float k) { vec3 px = dFdx(P), py = dFdy(P), a = cross(py, n), b = cross(n, px); float d = dot(px, a); vec3 g = sign(d) * (dFdx(h) * a + dFdy(h) * b); return normalize(abs(d) * n - k * g); }
`;

export const landFrag = common + light + detail + /* glsl */ `
  uniform sampler2D uBefore, uLater; uniform vec2 uE; uniform float uPaint, uEdge, uTime; varying vec2 vP; varying float vY;
  void main() {
    if (vP.y > uCut) discard;
    if (!gl_FrontFacing) { put(vec3(.06), 1.); return; }
    vec2 uv = uvOf(vP), e = uE * 2. * uH; vec2 a = texture2D(uA, uv).rg; vec4 f = flowAt(uv); float h = depth(uv), m = a.g * uM;
    vec3 n = normalize(vec3(-(ground(vP + vec2(e.x, 0.)) - ground(vP - vec2(e.x, 0.))) / (2. * e.x), 1., -(ground(vP + vec2(0., e.y)) - ground(vP - vec2(0., e.y))) / (2. * e.y))); float sun = max(dot(n, SUN), 0.);
    float gone = smoothstep(-6., -22., m), passed = uRun * step(f.x, uT) * smoothstep(1., 5., f.z), late = max(uAfter, max(passed, gone * max(uOpen, uRun)));
    vec3 sat = pow(mix(texture2D(uBefore, uv).rgb, texture2D(uLater, uv).rgb, late), vec3(2.2)), P = vec3(vP.x, vY, vP.y) * uM, tk = pow(abs(n), vec3(4.)); tk /= tk.x + tk.y + tk.z;
    float hi = max(sat.r, max(sat.g, sat.b)), lo = min(sat.r, min(sat.g, sat.b)), pix = length(fwidth(P)), scale = uNear > .5 ? 1. : 2.4, snow = smoothstep(.16, .34, lo) * (1. - smoothstep(.22, .5, (hi - lo) / (hi + .02))), green = smoothstep(0., .035, sat.g - max(sat.r, sat.b)), steep = smoothstep(.93, .68, n.y);
    float f0 = smoothstep(48., 14., pix / scale), f1 = smoothstep(14., 4., pix / scale), f2 = smoothstep(4.5, 1.3, pix / scale);
    float d0 = tri(P, tk, vec2(95., 150.) * scale), d1 = tri(P + 40., tk, vec2(27., 40.) * scale), d2 = f2 > 0. ? tri(P + 90., tk, vec2(7.5, 10.) * scale) : .5, rid = 1. - abs(d0 * 2. - 1.), crack = 1. - abs(d1 * 2. - 1.);
    float flute = tri(P + 300., tk, vec2(34., 210.) * scale), hs = mix(3., 7., steep) * (flute - .5) * f1 + .5 * (d2 - .5) * f2, hr = (15. * (rid - .68) * f0 + 6.5 * (crack - .68) * f1 + 2. * (d2 - .5) * f2) * mix(.4, 1., steep), hv = 5. * (d1 - .5) * f1 + 2.6 * (d2 - .5) * f2;
    float rock = (1. - snow) * (1. - green), relief = mix(mix(hr, hv, green), hs, snow) * scale; n = bump(P, n, relief, gone > .5 ? .2 : .85); sun = max(dot(n, SUN), 0.);
    float tint = mix(mix(1. + .55 * (rid - .6) * f0 + .75 * (crack - .62) * f1 + .5 * (d2 - .5) * f2, 1. + .7 * (d1 - .5) * f1 + .8 * (d2 - .5) * f2, green), 1. + .12 * (flute - .5) * f1, snow);
    float sky = texture2D(uA, uv).b; vec3 amb = mix(vec3(.30, .36, .47), vec3(.60, .62, .64), sky), c = sat * (amb + vec3(.74, .69, .60) * sun) * max(tint, .25) * mix(.62, 1.06, sky); c = mix(c, c * vec3(1.12, 1.02, .90), rock * .5);
    // La cicatriz: roca recién abierta, con su propia sombra.
    c = mix(c, gneiss(vec3(vP.x, vY, vP.y)) * (.42 + 1.15 * sun) * mix(.6, 1.05, sky), gone * max(max(uOpen, uRun), uAfter * .45) * .85);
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
    vA = uNear * uRun * smoothstep(.8, 4., age) * exp(-max(age - 3., 0.) / (8. + 11. * s)) * (.25 + .75 * aDust.y);
    p += (vec2(s, fract(s * 7.3)) - .5) * .012 * max(age, 0.); vec4 m = modelViewMatrix * vec4(p.x, ground(clamp(p, -uH, uH)) + .02 + .012 * max(age, 0.) * (.5 + s), p.y, 1.);
    gl_PointSize = min((.10 + .012 * max(age, 0.)) * (.7 + .8 * s) * uScale / -m.z, 420.); if (p.y > uCut) vA = 0.; gl_Position = projectionMatrix * m;
  }`;
export const dustFrag = common + /* glsl */ `
  varying float vA, vS;
  void main() {
    if (vA < .01) discard; vec2 q = (gl_PointCoord - .5) * 2.; q.y = -q.y; float b = fbm(gl_PointCoord * 3.4 + vS * 40.), b2 = ns(gl_PointCoord * 9. + vS * 90.), r = length(q) + (b - .5) * .85 + (b2 - .5) * .22, a = smoothstep(.95, .35, r) * vA * .36; if (a < .004) discard;
    vec3 n = normalize(vec3(q + vec2(b - .5, b2 - .5) * 1.3, sqrt(max(.05, 1. - dot(q, q))))); float l = max(dot(n, normalize(vec3(.35, .8, .5))), 0.);
    gl_FragColor = vec4(mix(vec3(.40, .39, .39), vec3(.97, .955, .93), smoothstep(.1, .95, l)), a);
  }`;

/** Pedazos de roca y hielo que bajan con la masa. aC = lugar (de -1 a 1), tamaño y giro; aS = azar y si es de hielo. */
export const rockVert = common + /* glsl */ `
  attribute vec4 aC; attribute vec2 aS; varying vec3 vN; varying float vIce, vR;
  mat3 turn(vec3 k, float a) { float c = cos(a), s = sin(a), o = 1. - c; return mat3(o * k.x * k.x + c, o * k.x * k.y + k.z * s, o * k.x * k.z - k.y * s, o * k.x * k.y - k.z * s, o * k.y * k.y + c, o * k.y * k.z + k.x * s, o * k.x * k.z + k.y * s, o * k.y * k.z - k.x * s, o * k.z * k.z + c); }
  void main() {
    vec2 p = aC.xy * uH; vec3 k = normalize(vec3(aS.x - .5, .3, fract(aS.x * 9.7) - .5)), q = turn(k, aC.w) * (position * vec3(1., .72 + .3 * fract(aS.x * 5.3), .85)); vIce = aS.y; vR = aS.x; vN = q; float y = ground(p);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(vec3(p.x, y, p.y) + (q * aC.z + vec3(0., aC.z * .45, 0.)) / uM, 1.); if (p.y > uCut || aC.z < .1) gl_Position = vec4(2., 2., 2., 1.);
  }`;
export const rockFrag = common + light + /* glsl */ `
  varying vec3 vN; varying float vIce, vR;
  void main() { vec3 n = normalize(cross(dFdx(vN), dFdy(vN))); if (dot(n, vN) < 0.) n = -n; float g = fbm(vN.xy * 3. + vN.z * 2. + vR * 50.); vec3 c = mix(mix(vec3(.13, .115, .10), vec3(.40, .345, .29), g), mix(vec3(.55, .70, .80), vec3(.92, .95, .96), g), vIce); put(c * (.32 + .95 * max(dot(n, SUN), 0.)), 1.); }`;
