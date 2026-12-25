/*
 * Krakatau en cinco momentos, para el modelo 3D con `frames` (tierra y fondo del mar). El bloque está girado 45°: x va hacia el SUROESTE y z hacia el
 * NOROESTE, así el corte pasa por la dirección del derrumbe de 2018. En public/data/volcano/krakatau/:
 *   block.png    relieve de base (cuadro 2), en metros + 1000. Los demás (f0, f1, f3, f4) guardan la diferencia con ese, también + 1000.
 *   0  la isla de antes de 1883          DIBUJO: contorno de la carta de 1868 y altura de los tres picos (Yokoyama, 2014 y 2015)
 *   1  la caldera, de 1883 a 1927        fondo medido fuera del centro; bajo Anak Krakatau, el perfil de Grilli y otros (2019)
 *   2  diciembre de 2018, antes de caer  Copernicus DEM (medido) más lo que creció hasta 2018 según el perfil de Grilli y otros (2019)
 *   3  la noche del derrumbe             DIBUJO: superficie de deslizamiento del mismo perfil y bloques en el fondo (Hunt y otros, 2021)
 *   4  2026                              DIBUJO: contorno tomado de la foto satelital, alturas estimadas
 * Fondo del mar: GMRT (Ryan y otros, 2009), servicio GridServer.
 *   npx tsx scripts/krakatau-relief.ts [escena Sentinel-2]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import sharp from 'sharp';
import { fromUrl } from 'geotiff';

const SCENE = process.argv[2] ?? 'S2A_T48MWU_20260808T031811_L2A', HALF = 8, N = 641, IMG = 2048, OFF = 1000;
const LON = 105.4233, LAT = -6.1016, KY = 111.32, KX = KY * Math.cos((LAT * Math.PI) / 180), Q = Math.SQRT1_2;
const dir = join(process.cwd(), 'public', 'data', 'volcano', 'krakatau');
/** De (x suroeste, z noroeste) en km a longitud y latitud, y de (este, norte) en km a (x, z). */
const geo = (x: number, z: number) => [LON + ((-x - z) * Q) / KX, LAT + ((-x + z) * Q) / KY] as const;
const rot = (e: number, n: number) => [-(e + n) * Q, (n - e) * Q] as const;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const table = (t: [number, number][], x: number) => { let i = 1; while (i < t.length - 1 && x > t[i][0]) i++; const [a, b] = t[i - 1], [c, d] = t[i]; return b + (d - b) * Math.max(0, Math.min(1, (x - a) / (c - a))); };
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return 2 * (s - Math.floor(s)) - 1; };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const fbm = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 3) * 0.17;
const smax = (a: number, b: number, k: number) => { const d = Math.max(-1, Math.min(1, (a - b) / (2 * k))); return Math.max(a, b) + k * 0.5 * (1 - Math.abs(d)) ** 2; };

function utm(lon: number, lat: number, zone: number) {
  const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, e2 = f * (2 - f), ep2 = e2 / (1 - e2), p = (lat * Math.PI) / 180, l0 = (((zone - 1) * 6 - 177) * Math.PI) / 180, l = (lon * Math.PI) / 180;
  const n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep2 * Math.cos(p) ** 2, A = Math.cos(p) * (l - l0);
  const M = a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * p - ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * p) + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * p) - ((35 * e2 ** 3) / 3072) * Math.sin(6 * p));
  return [k0 * n * (A + ((1 - T + C) * A ** 3) / 6) + 500000, k0 * (M + n * Math.tan(p) * ((A * A) / 2 + ((5 - T + 9 * C + 4 * C * C) * A ** 4) / 24)) + 10000000];
}

/** Distancia con signo (km) al borde de una zona: positiva adentro. Dos pasadas (chaflán), suficiente para dibujar pendientes. */
function signed(m: Uint8Array, cell: number) {
  const run = (inside: number) => {
    const d = new Float64Array(N * N).fill(1e9); for (let o = 0; o < N * N; o++) if (m[o] !== inside) d[o] = 0;
    const at = (i: number, j: number) => (i < 0 || j < 0 || i >= N || j >= N ? 1e9 : d[j * N + i]);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = j * N + i; d[o] = Math.min(d[o], at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.414, at(i + 1, j - 1) + 1.414); }
    for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) { const o = j * N + i; d[o] = Math.min(d[o], at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.414, at(i - 1, j + 1) + 1.414); }
    return d;
  };
  const a = run(1), b = run(0); return Float64Array.from(a, (v, o) => (v > 0 ? v : -b[o]) * cell);
}

/** Contorno de la isla en 1868, en km al este y al norte de Danan. */
const ISLAND: [number, number][] = [[-4.3, 2.1], [-3.6, 2.7], [-2.95, 3.5], [-2.0, 3.85], [-1.1, 3.6], [0.1, 2.6], [1.35, 1.7], [2.0, 0.6], [2.75, -0.4], [2.6, -1.4], [3.1, -2.7], [2.6, -3.9], [1.6, -5.0], [0.3, -5.6], [-0.9, -5.1], [-2.2, -4.2], [-2.6, -2.8], [-2.45, -1.2], [-2.75, -0.2], [-2.5, 1.0], [-3.3, 1.5]];
const DANAN: [number, number] = [0.30, -1.30], PERBU: [number, number] = [-1.36, 1.66], RAKATA: [number, number] = [1.44, -4.9];
const inside = (p: [number, number][], x: number, y: number) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i][1] > y !== p[j][1] > y && x < ((p[j][0] - p[i][0]) * (y - p[i][1])) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };

/* Perfiles suroeste (x > 0) a noreste de Grilli y otros (2019), figura 2b, en metros. */
const CALDERA: [number, number][] = [[-2, -95], [-1.2, -80], [-0.5, -60], [-0.2, -80], [0, -115], [0.4, -190], [0.8, -245], [1.4, -250]];
const CONE_SW: [number, number][] = [[0, 338], [0.05, 334], [0.1, 312], [0.2, 236], [0.3, 160], [0.4, 100], [0.5, 56], [0.6, 22], [0.66, 0], [0.8, -52], [1, -128], [1.2, -190], [1.45, -228], [1.8, -243]];
const SLIP: [number, number][] = [[-0.42, 128], [-0.36, 112], [-0.30, 62], [-0.2, 20], [0, -30], [0.4, -96], [0.8, -146], [1.2, -192]];

async function main() {
  const tif = await (await fromUrl('https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_S07_00_E105_00_DEM/Copernicus_DSM_COG_10_S07_00_E105_00_DEM.tif')).getImage(0), TW = tif.getWidth(), TH = tif.getHeight();
  const land = (await tif.readRasters({ interleave: true })) as unknown as Float32Array;
  const tmp = join(tmpdir(), 'gmrt-krakatau.asc');
  if (!existsSync(tmp)) writeFileSync(tmp, await (await fetch('https://www.gmrt.org/services/GridServer?west=105.28&east=105.57&south=-6.25&north=-5.95&format=esriascii&resolution=max&layer=topo')).text());
  const L = readFileSync(tmp, 'utf8').trim().split(/\r?\n/), H = Object.fromEntries(L.slice(0, 6).map((l) => { const [k, v] = l.trim().split(/\s+/); return [k.toLowerCase(), Number(v)]; })), sea = L.slice(6).map((l) => l.trim().split(/\s+/).map(Number));
  const bil = (g: (i: number, j: number) => number, x: number, y: number, w: number, h: number) => { const fx = Math.max(0, Math.min(w - 1.001, x)), fy = Math.max(0, Math.min(h - 1.001, y)), i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; };
  const cell = (2 * HALF) / (N - 1), X = (i: number) => HALF - i * cell, base = new Float64Array(N * N), mask = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const [lon, lat] = geo(X(i), X(j)), o = j * N + i; base[o] = bil((a, b) => land[b * TW + a], (lon - 105) * TW, (-6 - lat) * TH, TW, TH); mask[o] = base[o] > 1 ? 1 : 0;
  }
  const shore = signed(mask, cell);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const [lon, lat] = geo(X(i), X(j)), o = j * N + i; if (mask[o]) { base[o] = Math.max(base[o], 1.5); continue; }
    const s = bil((a, b) => sea[b][a], (lon - H.xllcorner) / H.cellsize - 0.5, sea.length - (lat - H.yllcorner) / H.cellsize - 0.5, H.ncols, sea.length);
    base[o] = Math.min(s, Math.max(shore[o], -0.3) * 45 - 1); // cerca de la costa el fondo baja de a poco, aunque la grilla de 60 m todavía marque tierra
  }

  // Contorno de Anak Krakatau en la foto, y la foto girada.
  mkdirSync(dir, { recursive: true });
  const it = await (await fetch(`https://earth-search.aws.element84.com/v1/collections/sentinel-2-c1-l2a/items/${SCENE}`)).json() as { properties: Record<string, string>; assets: Record<string, { href: string }> };
  const img = await (await fromUrl(it.assets.visual.href)).getImage(0), res = img.getResolution()[0], [ox, oy] = img.getOrigin(), P = (x: number, z: number) => { const [a, b] = utm(...geo(x, z), 48); return [(a - ox) / res, (oy - b) / res]; };
  const cs = [P(8, 8), P(-8, 8), P(8, -8), P(-8, -8)], x0 = Math.floor(Math.min(...cs.map((c) => c[0]))) - 3, x1 = Math.ceil(Math.max(...cs.map((c) => c[0]))) + 4, y0 = Math.floor(Math.min(...cs.map((c) => c[1]))) - 3, y1 = Math.ceil(Math.max(...cs.map((c) => c[1]))) + 4;
  const ras = (await img.readRasters({ window: [x0, y0, x1, y1], interleave: true })) as unknown as Uint8Array, W = x1 - x0;
  const px = (x: number, z: number, k: number) => { const [a, b] = P(x, z); return bil((i, j) => ras[(j * W + i) * 3 + k], a - x0 - 0.5, b - y0 - 0.5, W, y1 - y0); };
  const rgb = Buffer.alloc(IMG * IMG * 3); for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) for (let k = 0; k < 3; k++) rgb[(j * IMG + i) * 3 + k] = Math.round(px(HALF - ((i + 0.5) * 16) / IMG, HALF - ((j + 0.5) * 16) / IMG, k));
  writeFileSync(join(dir, 'block.jpg'), await sharp(rgb, { raw: { width: IMG, height: IMG, channels: 3 } }).jpeg({ quality: 84, mozjpeg: true }).toBuffer());
  // Tierra en la foto: más roja que azul. Solo lo unido al centro.
  const now = new Uint8Array(N * N), dry = (o: number) => { const x = X(o % N), z = X(Math.floor(o / N)); return Math.hypot(x, z) < 1.7 && px(x, z, 0) > px(x, z, 2) * 0.93 + 2; };
  { const c = (N - 1) / 2, q = [c * N + c + 18]; now[q[0]] = 1; while (q.length) { const o = q.pop()!; for (const p of [o - 1, o + 1, o - N, o + N]) if (!now[p] && dry(p)) { now[p] = 1; q.push(p); } } }
  const edge = signed(now, cell);
  const old = new Uint8Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = X(i), z = X(j), e = (-x - z) * Q - DANAN[0], n = (-x + z) * Q - DANAN[1]; old[j * N + i] = inside(ISLAND, e + 0.16 * fbm(x * 2, z * 2), n + 0.16 * fbm(x * 2 + 9, z * 2)) ? 1 : 0; }
  const oldS = signed(old, cell);
  // Perfil de Rakata: mediana de la altura por distancia a la cima en la mitad que quedó en pie.
  let [rx, rz] = rot(...RAKATA); { let m = 0, c = 0; for (let o = 0; o < N * N; o++) if (base[o] > m) { m = base[o]; c = o; } rx = X(c % N); rz = X(Math.floor(c / N)); }
  const bins: number[][] = Array.from({ length: 40 }, () => []);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const dx = X(i) - rx, dz = X(j) - rz, r = Math.hypot(dx, dz), n = (-dx + dz) * Q; if (r < 3.9 && n < -0.3 * r) bins[Math.floor(r * 10)].push(base[j * N + i]); }
  const RK = bins.map((b, k) => [(k + 0.5) / 10, b.sort((p, q) => p - q)[b.length >> 1] ?? 0] as [number, number]).map(([r, h]) => [r, Math.max(h, 812 * Math.exp(-r / 0.75) * smooth(3, 0, r))] as [number, number]); RK.unshift([0, 812]);

  const F = Array.from({ length: 5 }, () => new Float64Array(N * N)), [dx0, dz0] = rot(...DANAN), [px0, pz0] = rot(...PERBU), vent = [0.05, 0]; let lost = 0, dep = 0, sunk = 0; const area = [0, 0, 0, 0, 0], top = [0, 0, 0, 0, 0];
  const blocks = (x: number, z: number) => { // bloques de 200 a 500 m de lado y hasta 70 m de alto
    const u = x / 0.4, v = z / 0.46; let a = 9, b = 9, h = 0;
    for (let q = -1; q <= 1; q++) for (let p = -1; p <= 1; p++) { const i = Math.floor(u) + p, j = Math.floor(v) + q, d = Math.hypot(u - i - 0.5 - 0.42 * hash(i, j + 5), v - j - 0.5 - 0.42 * hash(i + 7, j)); if (d < a) { b = a; a = d; h = 0.5 + 0.5 * hash(i + 3, j + 11); } else if (d < b) b = d; }
    return smooth(0.02, 0.32, b - a) * (h > 0.35 ? h : 0.12) * (0.9 + 0.2 * fbm(x * 6, z * 6)); };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = j * N + i, x = X(i), z = X(j), r = Math.hypot(x, z), b = base[o];
    // 2: lo medido, con la cima más alta y la ladera suroeste adelantada.
    const sw = Math.max(0, x / Math.max(r, 0.001)), w = Math.max(smooth(0.15, 0.75, sw), 1 - smooth(0.02, 0.14, r)), con = table(CONE_SW, r * (1 + 0.05 * fbm(x * 2.5, z * 2.5) * smooth(0.1, 0.5, r)));
    const c2 = r < 2.2 ? mix(b, smax(b, con, 6), w * (1 - smooth(1.6, 2.2, r))) - 26 * (1 - smooth(0.03, 0.075, r)) : b; F[2][o] = c2;
    // 1: sin Anak Krakatau.
    F[1][o] = mix(Math.min(table(CALDERA, x + 0.25 * fbm(x * 1.5, z * 1.5)) + 9 * fbm(x * 3, z * 3), b), b, smooth(1.35, 2.1, r));
    // 0: la isla vieja y el mar poco profundo que la rodeaba.
    const s = oldS[o], cones = [table(RK, Math.hypot(x - rx, z - rz)), 450 * Math.exp(-((Math.hypot(x - dx0, z - dz0) / 1.0) ** 1.35)), 120 * Math.exp(-((Math.hypot(x - px0, z - pz0) / 0.75) ** 1.5))].reduce((p, q) => smax(p, q, 30), 0);
    const gul = 1 + 0.10 * fbm(x * 3.2, z * 3.2) + 0.09 * fbm(x * 8, z * 8), isl = s > 0 ? Math.max(2, Math.min(smooth(0, 0.35, s) * (28 + 14 * fbm(x * 2, z * 2)) + cones * smooth(0, 0.55, s) * mix(1, gul, smooth(0.1, 0.8, Math.hypot(x - rx, z - rz))), 812)) : -Math.min(95, 3 + 42 * Math.sqrt(-s) + 6 * fbm(x * 2, z * 2));
    F[0][o] = mask[o] && r > 1.9 ? (s > 0 ? smax(b, isl, 12) : b) : Math.max(r < 2.1 ? F[1][o] : b, isl);
    // 3: la superficie de deslizamiento y el depósito en el fondo.
    const xs = x - 0.62 * z * z + 0.05 * fbm(x * 4, z * 4), slip = xs < -0.42 || xs > 1.6 || Math.abs(z) > 1.45 ? 1e9 : table(SLIP, xs) - 60 * smooth(1.2, 1.6, xs) + 6 * fbm(x * 9, z * 9), scar = Math.min(c2, slip);
    const fan = smooth(0.95, 1.5, x) * (1 - smooth(2.9, 3.5, x + 0.25 * fbm(z * 2, 4))) * (1 - smooth(0.75, 1.55, Math.abs(z) - 0.12 * x)), d = fan * (9 + 62 * blocks(x, z));
    F[3][o] = scar + d; lost += c2 - scar; dep += d;
    // 4: anillo de ceniza alrededor de la boca, hasta el contorno de la foto.
    const e = edge[o], R = Math.hypot(x - vent[0], z - vent[1]), ring = R < 0.12 ? mix(34, 122, smooth(0.03, 0.12, R)) : 122 * Math.exp(-(((R - 0.12) / 0.3) ** 1.15));
    const isle = e > 0 ? Math.max(2, Math.min(smooth(0, 0.12, e) * (9 + 4 * fbm(x * 5, z * 5)) + (R < 0.12 ? ring : Math.max(ring, scar > 0 ? Math.min(scar, 158) * smooth(0, 0.25, e) : 0)) * smooth(0, 0.2, e) * (1 + 0.08 * fbm(x * 9, z * 9)), 170)) : Math.max(Math.min(F[3][o], -2), -3 + e * 330);
    F[4][o] = r < 2.4 ? mix(isle, Math.min(F[3][o], c2 < 0 ? -1 : 1e9), smooth(1.9, 2.4, r)) : F[3][o] - d * 0.25;
    sunk += F[0][o] - F[1][o]; for (let k = 0; k < 5; k++) { if (F[k][o] > 0 && r < 1.9) { area[k] += cell * cell; top[k] = Math.max(top[k], F[k][o]); } }
  }
  const save = async (src: (o: number) => number, name: string) => { const buf = Buffer.alloc(N * N * 3); for (let o = 0; o < N * N; o++) { const h = src(o) + OFF; buf[3 * o] = Math.floor(h / 256); buf[3 * o + 1] = Math.floor(h) % 256; buf[3 * o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; } const png = await sharp(buf, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer(); writeFileSync(join(dir, name), png); return Math.round(png.length / 1024); };
  const kb = [await save((o) => F[2][o], 'block.png')]; for (const k of [0, 1, 3, 4]) kb.push(await save((o) => { const d = Math.round((F[k][o] - F[2][o]) * 4) / 4; return Math.abs(d) < 0.3 ? 0 : d; }, `f${k}.png`));
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ center: [LON, LAT], halfKm: HALF, n: N, offset: OFF, base: 2, turn: -45, scene: { id: SCENE, date: String(it.properties.datetime).slice(0, 10) }, credit: 'Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). Copernicus Sentinel-2. Fondo del mar: GMRT (Ryan y otros, 2009).' }));
  // Nubes ardientes de 1883 sobre el mar: recorridos en abanico desde la caldera, dibujados.
  const paths = Array.from({ length: 34 }, (_, k) => { const a0 = (k / 34) * 2 * Math.PI, p: number[][] = []; for (let s = 0.3; s < 15; s += 0.1) { const a = a0 + 0.16 * noise(s * 0.45, k * 3.7) + 0.05 * noise(s * 1.7, k), x = 1.0 + Math.cos(a) * s, z = 0.2 + Math.sin(a) * s; if (Math.abs(x) > 7.95 || Math.abs(z) > 7.95) break; p.push([+x.toFixed(3), +z.toFixed(3)]); } return { w: 3.4, s0: 0.3, q: 4, p }; });
  writeFileSync(join(dir, 'flows.json'), JSON.stringify({ paths }));
  const v = (cell * cell) / 1000;
  console.log('derrumbe', (lost * v).toFixed(3), 'km³ | depósito', (dep * v).toFixed(3), 'km³ | perdido en 1883', (sunk * v).toFixed(1), 'km³ | área centro', area.map((a) => a.toFixed(2)).join(' '), '| alto', top.map((a) => a.toFixed(0)).join(' '), '| KB', kb.join(' '));
  // Vista rápida: los cinco relieves con sombra.
  const T = 420, pv = Buffer.alloc(T * T * 6 * 3); for (let k = 0; k < 6; k++) for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) { const a = Math.floor((i * (N - 2)) / T), b = Math.floor((j * (N - 2)) / T), o = b * N + a, q = ((j + Math.floor(k / 3) * T) * T * 3 + i + (k % 3) * T) * 3; if (k === 5) { const s = (Math.floor((j * IMG) / T) * IMG + Math.floor((i * IMG) / T)) * 3; for (let c = 0; c < 3; c++) pv[q + c] = rgb[s + c]; continue; } const h = F[k][o], sh = Math.max(0.3, Math.min(1.7, 1 + (h - F[k][o + N + 1]) / 25)), col = h > 0 ? [110 + h * 0.15, 130, 80] : [40, 90 + h * 0.25, 170 + h * 0.4]; for (let c = 0; c < 3; c++) pv[q + c] = Math.max(0, Math.min(255, col[c] * sh)); }
  if (process.env.PREVIEW) await sharp(pv, { raw: { width: T * 3, height: T * 2, channels: 3 } }).png().toFile(process.env.PREVIEW);
}
void main();
