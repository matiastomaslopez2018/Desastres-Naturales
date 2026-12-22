/*
 * Sakurajima: relieve de tierra y mar, hoy y antes de 1914, para el modelo 3D con `frames`. Ejes: x hacia el oeste, z hacia el norte, en UTM 52N.
 * En public/data/volcano/sakurajima/:
 *   block.png   hoy: Copernicus DEM; en el mar, GMRT (Ryan y otros, 2009), con unos 60 m de detalle; pegado a la costa,
 *               donde ese mapa se mezcla con la tierra, se baja a 30 m en pocas celdas
 *   f0.png      diferencia con una RECONSTRUCCIÓN de antes de 1914: se saca la lava joven de los dos lados (contorno copiado a ojo del mapa de
 *               Nishihara y otros, 2022, y de la foto) y se tapa el hueco siguiendo el terreno de alrededor. No es una medición.
 *   f1, f3, f4  sin diferencia      block.jpg  Sentinel-2, 12 de octubre de 2025
 *   flows.json  recorridos de la lava de 1914 (dibujo, siguen la pendiente dentro del contorno)
 *   npx tsx scripts/sakurajima-relief.ts <carpeta de trabajo>
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromUrl } from 'geotiff';

const HALF = 8, N = 641, IMG = 2048, OFF = 3000, cell = (2 * HALF) / (N - 1), LON = 130.65824, LAT = 31.57964;
const SCENE = ['S2C_T52SFA_20251012T020043_L2A', 'S2C_T52RFV_20251012T020043_L2A'];
const src = process.argv[2]!, dir = join(process.cwd(), 'public', 'data', 'volcano', 'sakurajima');
const X = (i: number) => HALF - i * cell;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const bil = (g: (i: number, j: number) => number, x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; };
const blur = (a: Float64Array, s: number) => { const R = Math.ceil(s * 2.5), k = Array.from({ length: 2 * R + 1 }, (_, i) => Math.exp(-((i - R) ** 2) / (2 * s * s))), sum = k.reduce((p, q) => p + q, 0); let b = a; for (const h of [true, false]) { const o = new Float64Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let t = 0; for (let d = -R; d <= R; d++) { const p = Math.max(0, Math.min(N - 1, (h ? i : j) + d)); t += k[d + R]! * (h ? b[j * N + p]! : b[p * N + i]!); } o[j * N + i] = t / sum; } b = o; } return b; };

function utm(lon: number, lat: number, lon0 = 129): [number, number] {
  const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, e2 = f * (2 - f), ep2 = e2 / (1 - e2), p = (lat * Math.PI) / 180, l = ((lon - lon0) * Math.PI) / 180;
  const n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep2 * Math.cos(p) ** 2, A = Math.cos(p) * l;
  const M = a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * p - ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * p) + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * p) - ((35 * e2 ** 3) / 3072) * Math.sin(6 * p));
  return [k0 * n * (A + ((1 - T + C) * A ** 3) / 6 + ((5 - 18 * T + T * T + 72 * C - 58 * ep2) * A ** 5) / 120) + 500000, k0 * (M + n * Math.tan(p) * ((A * A) / 2 + ((5 - T + 9 * C + 4 * C * C) * A ** 4) / 24 + ((61 - 58 * T + T * T) * A ** 6) / 720))];
}
/** Longitud y latitud de un punto UTM, por aproximaciones. */
function geo(e: number, n: number): [number, number] { let lon = 130.66, lat = 31.58; for (let t = 0; t < 6; t++) { const [a, b] = utm(lon, lat); lat += (n - b) / 110900; lon += (e - a) / (111320 * Math.cos((lat * Math.PI) / 180)); } return [lon, lat]; }

const [CE, CN] = utm(LON, LAT), E = (x: number) => CE - x * 1000, Nn = (z: number) => CN + z * 1000;
/** Lava de 1914, en km (x al oeste, z al norte): contorno, línea de la costa vieja, eje del canal que tapó, hondura del canal (m), bocas y puntas. */
type Field = { ring: [number, number][]; coast: [number, number][]; axis: [number, number][]; deep: number; vent: [number, number]; ends: [number, number][] };
const at0 = (p: [number, number][]) => p.map(([x, z]) => [x + 0.07, z - 0.27] as [number, number]);
const LAVA: Field[] = [
  { ring: at0([[-2.1, -0.3], [-2.55, -0.75], [-3.1, -0.85], [-3.65, -0.6], [-3.7, 0.2], [-4.2, 0.55], [-5.0, 0.62], [-5.4, 0.35], [-5.75, -0.2], [-5.6, -0.7], [-5.4, -0.95], [-6.4, -0.95], [-6.4, -1.75], [-5.6, -2.0], [-4.9, -2.12], [-4.05, -2.32], [-3.8, -2.8], [-3.0, -2.72], [-2.85, -2.45], [-2.4, -1.6], [-1.9, -0.7]]),
    coast: at0([[-4.35, 0.62], [-4.25, 0.1], [-4.3, -0.6], [-4.1, -1.2], [-3.65, -1.75], [-3.2, -2.3], [-2.9, -2.6]]), axis: at0([[-5.1, 0.45], [-5.0, -0.4], [-4.85, -1.1], [-4.35, -1.65], [-3.8, -2.1], [-3.5, -2.7]]), deep: 55, vent: at0([[-2.25, -0.4]])[0]!, ends: at0([[-5.3, 0.2], [-5.3, -0.55], [-5.95, -1.15], [-4.9, -1.85], [-4.1, -2.1], [-3.45, -2.6], [-4.9, -1.2]]) },
  { ring: at0([[1.75, 0.2], [1.9, 0.75], [3.0, 0.92], [4.0, 1.1], [4.6, 1.4], [5.3, 1.62], [5.95, 1.65], [6.4, 1.2], [6.35, 0.35], [5.6, -0.55], [4.7, -0.42], [4.0, -0.12], [3.4, -0.1], [3.0, 0.1], [2.2, 0.02]]),
    coast: at0([[5.0, 1.6], [4.85, 1.0], [4.75, 0.4], [4.65, -0.4]]), axis: at0([[5.75, 1.5], [5.7, 0.8], [5.6, 0.1], [5.4, -0.35]]), deep: 28, vent: at0([[2.1, 0.4]])[0]!, ends: at0([[6.1, 1.3], [6.15, 0.6], [5.6, -0.3], [4.7, 1.2], [4.6, -0.2]]) },
];
const inside = (p: [number, number][], x: number, y: number) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if (p[i]![1] > y !== p[j]![1] > y && x < ((p[j]![0] - p[i]![0]) * (y - p[i]![1])) / (p[j]![1] - p[i]![1]) + p[i]![0]) c = !c; return c; };

async function main() {
  mkdirSync(dir, { recursive: true });
  const tif = await (await fromUrl('https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N31_00_E130_00_DEM/Copernicus_DSM_COG_10_N31_00_E130_00_DEM.tif')).getImage(0), TW = tif.getWidth(), TH = tif.getHeight(), land = (await tif.readRasters({ interleave: true })) as unknown as Float32Array;
  const tmp = join(src, 'gmrt.asc'); if (!existsSync(tmp)) writeFileSync(tmp, await (await fetch('https://www.gmrt.org/services/GridServer?west=130.55&east=130.77&south=31.48&north=31.67&format=esriascii&resolution=max&layer=topo')).text());
  const L = readFileSync(tmp, 'utf8').trim().split(/\r?\n/), H = Object.fromEntries(L.slice(0, 6).map((l) => { const [k, v] = l.trim().split(/\s+/); return [k!.toLowerCase(), Number(v)]; })) as Record<string, number>, sea = L.slice(6).map((l) => l.trim().split(/\s+/).map(Number)), SW = sea[0]!.length, SH = sea.length;
  const B = new Float64Array(N * N), wet = new Float64Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const [lon, lat] = geo(E(X(i)), Nn(X(j))), o = j * N + i, h = bil((a, b) => land[Math.max(0, b) * TW + a]!, (lon - 130) * TW - 0.5, (32 - lat) * TH - 0.5);
    B[o] = h; wet[o] = h > 0.6 ? 0 : Math.min(-1, bil((a, b) => { const v = sea[Math.max(0, Math.min(SH - 1, b))]![Math.max(0, Math.min(SW - 1, a))]!; return v > 0 || v < -400 ? 0 : v; }, (lon - H.xllcorner!) / H.cellsize! - 0.5, SH - (lat - H.yllcorner!) / H.cellsize! - 0.5));
  }
  const shore = (a: Float64Array, w: Float64Array) => { const m0 = blur(Float64Array.from(a, (v) => +(v > 0.6)), 3), sw = blur(w, 2); for (let o = 0; o < N * N; o++) a[o] = a[o]! > 0.6 ? Math.max(1.5, a[o]!) : Math.min(-1.2, sw[o]! * (1 - smooth(0.1, 0.5, m0[o]!)) - 1.2, -1.2 - 30 * (1 - smooth(0, 0.42, m0[o]!))); };
  shore(B, wet);
  // Antes de 1914: dentro del contorno, superficie suave apoyada en el borde (ecuación de Laplace), con un canal en el estrecho.
  const A = B.slice(), lava = new Uint8Array(N * N), fix = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (LAVA.some((l) => inside(l.ring, X(i), X(j)))) lava[j * N + i] = 1;
  const draw = (l: [number, number][], v: number) => { for (let k = 1; k < l.length; k++) for (let t = 0; t <= 200; t++) { const x = l[k - 1]![0] + ((l[k]![0] - l[k - 1]![0]) * t) / 200, z = l[k - 1]![1] + ((l[k]![1] - l[k - 1]![1]) * t) / 200, o = Math.round((HALF - z) / cell) * N + Math.round((HALF - x) / cell); if (lava[o]) { A[o] = v; fix[o] = 1; } } };
  for (const l of LAVA) { draw(l.coast, 1.6); draw(l.axis, -l.deep); }
  for (let t = 0; t < 1500; t++) for (let j = 1; j < N - 1; j++) for (let i = 1; i < N - 1; i++) { const o = j * N + i; if (lava[o] && !fix[o]) A[o] = A[o]! + 1.8 * ((A[o - 1]! + A[o + 1]! + A[o - N]! + A[o + N]!) / 4 - A[o]!); }
  // Ondulaciones de ladera, y nunca más alto que hoy.
  let vol = 0, area = 0; const soft = blur(A, 1.6), edge = blur(Float64Array.from(lava), 3);
  for (let o = 0; o < N * N; o++) if (lava[o]) { const w = smooth(0.5, 0.95, edge[o]!); const x = X(o % N), z = X((o / N) | 0), rug = Math.sin(x * 9.1 + 2.1 * Math.sin(z * 5.3)) + 0.7 * Math.sin(z * 14.3 + 1.7 * Math.sin(x * 7.7)) + 0.5 * Math.sin(x * 23 + z * 17); let v = A[o]! + (soft[o]! - A[o]!) * w; if (v > 4) v += rug * Math.min(7, v * 0.06) * w; if (Math.abs(v) < 1.2) v = v < 0 ? -1.2 : 1.5; A[o] = Math.min(v, B[o]!); vol += B[o]! - A[o]!; area++; }
  console.log('lava km²', (area * cell * cell).toFixed(1), '| volumen km³', ((vol * cell * cell) / 1000).toFixed(2));
  const save = async (f: (o: number) => number, name: string) => { const b = Buffer.alloc(N * N * 3); for (let o = 0; o < N * N; o++) { const v = f(o) + OFF; b[3 * o] = Math.floor(v / 256); b[3 * o + 1] = Math.floor(v) % 256; b[3 * o + 2] = Math.floor((v - Math.floor(v)) * 4) * 64; } const png = await sharp(b, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer(); writeFileSync(join(dir, name), png); return Math.round(png.length / 1024); };
  const q4 = (v: number) => Math.round(v * 4) / 4, kb = [await save((o) => q4(B[o]!), 'block.png')]; for (const k of [0, 1, 3, 4]) kb.push(await save((o) => (k === 0 ? q4(A[o]!) - q4(B[o]!) : 0), `f${k}.png`));
  const rgb = Buffer.alloc(IMG * IMG * 3), got = new Uint8Array(IMG * IMG);
  for (const id of SCENE) {
    const it = (await (await fetch(`https://earth-search.aws.element84.com/v1/collections/sentinel-2-c1-l2a/items/${id}`)).json()) as { assets: Record<string, { href: string }> }, im = await (await fromUrl(it.assets.visual!.href)).getImage(0), [ox, oy] = im.getOrigin(), W = im.getWidth();
    const x0 = Math.max(0, Math.floor((CE - 8800 - ox!) / 10)), y0 = Math.max(0, Math.floor((oy! - CN - 8800) / 10)), x1 = Math.min(W, x0 + 1762), y1 = Math.min(W, Math.floor((oy! - CN + 8800) / 10)); if (y1 - y0 < 4 || x1 - x0 < 4) continue;
    const v = (await im.readRasters({ window: [x0, y0, x1, y1], interleave: true })) as unknown as Uint8Array, w = x1 - x0, h = y1 - y0;
    for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) { const o = j * IMG + i; if (got[o]) continue; const a = (E(HALF - ((i + 0.5) * 16) / IMG) - ox!) / 10 - 0.5 - x0, b = (oy! - Nn(HALF - ((j + 0.5) * 16) / IMG)) / 10 - 0.5 - y0; if (a < 0 || b < 0 || a >= w - 1 || b >= h - 1) continue; const q = (Math.floor(b) * w + Math.floor(a)) * 3; if (v[q]! + v[q + 1]! + v[q + 2]! === 0) continue; for (let c = 0; c < 3; c++) rgb[o * 3 + c] = Math.round(bil((r, t) => v[(t * w + r) * 3 + c]!, a, b)); got[o] = 1; }
  }
  writeFileSync(join(dir, 'block.jpg'), await sharp(rgb, { raw: { width: IMG, height: IMG, channels: 3 } }).jpeg({ quality: 84, mozjpeg: true }).toBuffer());
  // Recorridos: camino más corto dentro del contorno, por donde el terreno viejo baja.
  const th = blur(Float64Array.from(lava), 4), paths: object[] = [], idx = ([x, z]: [number, number]) => Math.round((HALF - z) / cell) * N + Math.round((HALF - x) / cell);
  for (const l of LAVA) {
    const dist = new Float64Array(N * N).fill(1e9), prev = new Int32Array(N * N).fill(-1); let ring = [idx(l.vent)]; dist[ring[0]!] = 0;
    while (ring.length) { const next = new Set<number>(); for (const o of ring) for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] as const) { const p = o + di + dj * N; if (!lava[p]) continue; const c = dist[o]! + Math.hypot(di, dj) * (1 + 3 * (1 - th[p]!) + 0.8 * Math.abs(Math.sin(p * 12.9898) * 0.5) + 0.12 * Math.max(0, A[p]! - A[o]!)); if (c < dist[p]! - 1e-6) { dist[p] = c; prev[p] = o; next.add(p); } } ring = [...next]; }
    for (const e of l.ends) { const p: number[][] = []; for (let o = idx(e); o >= 0; o = prev[o]!) p.push([X(o % N), X((o / N) | 0)]); if (p.length < 5) { console.log('sin camino', e); continue; } p.reverse(); for (let t = 0; t < 30; t++) for (let i = 1; i < p.length - 1; i++) for (const c of [0, 1]) p[i]![c] = (p[i - 1]![c]! + 2 * p[i]![c]! + p[i + 1]![c]!) / 4; paths.push({ set: 'lava', w: 5, s0: 0, q: 3, p: p.filter((_, i) => i % 2 === 0 || i === p.length - 1).map((a) => a.map((v) => +v.toFixed(3))) }); }
  }
  writeFileSync(join(dir, 'flows.json'), JSON.stringify({ paths }));
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ center: [LON, LAT], halfKm: HALF, n: N, offset: OFF, base: 2, credit: 'Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). Copernicus Sentinel-2. Fondo del mar: GMRT (Ryan y otros, 2009).' }));
  let top = 0, to = 0, deep = 0; for (let o = 0; o < N * N; o++) { if (B[o]! > top) { top = B[o]!; to = o; } deep = Math.min(deep, B[o]!); } console.log('cima', top.toFixed(0), X(to % N).toFixed(2), X((to / N) | 0).toFixed(2), '| fondo', deep.toFixed(0), '| foto', (got.reduce((p, q) => p + q, 0) / got.length).toFixed(4), '| KB', kb.join(' '));
}
void main();
