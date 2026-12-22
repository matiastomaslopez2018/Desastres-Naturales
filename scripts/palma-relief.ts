/*
 * La Palma (Tajogaite, 2021): relieve de antes y de después, para el modelo 3D con `frames`. Ejes: x hacia el oeste, z hacia el norte, en UTM 28N.
 * En public/data/volcano/palma/:
 *   block.png   después: superficie medida con drones en enero de 2022 (Civico y otros, 2022, OpenTopography, CC-BY 4.0, doi 10.5069/G96971S8);
 *               fuera de la lava, el Copernicus DEM; en el mar, EMODnet
 *   f0.png      diferencia con el relieve de antes (Copernicus DEM)      f1, f3, f4  sin diferencia
 *   block.jpg   5 de agosto de 2026      photo2.jpg  21 de agosto de 2021, antes de la erupción
 *   flows.json  recorridos de la lava: van del cono a la costa por donde el mapa muestra lava
 * El modelo original pesa 1,4 GB: se lee por franjas y se promedia a 6,4 m (post.f32 y post.json).
 *   npx tsx scripts/palma-relief.ts <carpeta con post.f32 y post.json>       npx tsx scripts/palma-relief.ts <carpeta> bajar
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromArrayBuffer, fromUrl } from 'geotiff';

const HALF = 8, N = 641, IMG = 2048, OFF = 3000, CE = 219460, CN = 3168630, cell = (2 * HALF) / (N - 1);
const PHOTOS = [['S2C_28RBS_20260805_0_L2A', 'block.jpg'], ['S2A_27RYM_20210821_0_L2A', 'photo2.jpg']];
const DSM = 'https://opentopography.s3.sdsc.edu/dataspace/OTDS.032022.4083.1/raster/Cumbre_Vieja_DSM_SfM_January_2022_20cm_REGCAN95.tif';
const src = process.argv[2]!, dir = join(process.cwd(), 'public', 'data', 'volcano', 'palma');
const X = (i: number) => HALF - i * cell, E = (x: number) => CE - x * 1000, Nn = (z: number) => CN + z * 1000;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const bil = (g: (i: number, j: number) => number, x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; };
const blur = (a: Float64Array, s: number) => { const R = Math.ceil(s * 2.5), k = Array.from({ length: 2 * R + 1 }, (_, i) => Math.exp(-((i - R) ** 2) / (2 * s * s))), sum = k.reduce((p, q) => p + q, 0); let b = a; for (const h of [true, false]) { const o = new Float64Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let t = 0; for (let d = -R; d <= R; d++) { const p = Math.max(0, Math.min(N - 1, (h ? i : j) + d)); t += k[d + R]! * (h ? b[j * N + p]! : b[p * N + i]!); } o[j * N + i] = t / sum; } b = o; } return b; };

function utm(lon: number, lat: number, lon0 = -15): [number, number] {
  const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, e2 = f * (2 - f), ep2 = e2 / (1 - e2), p = (lat * Math.PI) / 180, l = ((lon - lon0) * Math.PI) / 180;
  const n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep2 * Math.cos(p) ** 2, A = Math.cos(p) * l;
  const M = a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * p - ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * p) + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * p) - ((35 * e2 ** 3) / 3072) * Math.sin(6 * p));
  return [k0 * n * (A + ((1 - T + C) * A ** 3) / 6 + ((5 - 18 * T + T * T + 72 * C - 58 * ep2) * A ** 5) / 120) + 500000, k0 * (M + n * Math.tan(p) * ((A * A) / 2 + ((5 - T + 9 * C + 4 * C * C) * A ** 4) / 24 + ((61 - 58 * T + T * T) * A ** 6) / 720))];
}
/** Longitud y latitud de un punto UTM, por aproximaciones. */
function geo(e: number, n: number): [number, number] { let lon = -17.87, lat = 28.61; for (let t = 0; t < 6; t++) { const [a, b] = utm(lon, lat); lat += (n - b) / 110900; lon += (e - a) / (111320 * Math.cos((lat * Math.PI) / 180)); } return [lon, lat]; }

async function download() {
  const im = await (await fromUrl(DSM, { blockSize: 1 << 20, cacheSize: 24 } as never)).getImage(), W = im.getWidth(), H = im.getHeight(), k = 32, w = Math.floor(W / k), h = Math.floor(H / k), out = new Float32Array(w * h).fill(NaN);
  for (let r = 0; r + 128 <= H; r += 128) { const d = (await im.readRasters({ window: [0, r, W, r + 128] }))[0] as Float32Array; for (let b = 0; b < 4; b++) for (let c = 0; c < w; c++) { let s = 0, n = 0; for (let y = 0; y < k; y += 2) for (let x = 0; x < k; x += 2) { const v = d[(b * k + y) * W + c * k + x]!; if (v > -1000 && v < 3000) { s += v; n++; } } if (n > 40) out[(r / k + b) * w + c] = s / n; } }
  writeFileSync(join(src, 'post.f32'), Buffer.from(out.buffer)); writeFileSync(join(src, 'post.json'), JSON.stringify({ w, h, bbox: im.getBoundingBox(), cell: 6.4 }));
}

async function main() {
  if (process.argv[3] === 'bajar') return download();
  mkdirSync(dir, { recursive: true });
  // Antes de la erupción: tierra y fondo del mar.
  const tif = await (await fromUrl('https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N28_00_W018_00_DEM/Copernicus_DSM_COG_10_N28_00_W018_00_DEM.tif')).getImage(0), TW = tif.getWidth(), TH = tif.getHeight(), land = (await tif.readRasters({ interleave: true })) as unknown as Float32Array;
  const tmp = join(src, 'emodnet.tif'); if (!existsSync(tmp)) writeFileSync(tmp, Buffer.from(await (await fetch('https://ows.emodnet-bathymetry.eu/wcs?service=WCS&version=2.0.1&request=GetCoverage&coverageId=emodnet__mean&subset=Lat(28.50,28.72)&subset=Long(-17.98,-17.75)&format=image/tiff')).arrayBuffer()));
  const raw = readFileSync(tmp), em = await (await fromArrayBuffer(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength) as ArrayBuffer)).getImage(0), EW = em.getWidth(), EH = em.getHeight(), [ex, ey] = em.getOrigin(), er = em.getResolution(), sea = (await em.readRasters({ interleave: true })) as unknown as Float32Array;
  const A = new Float64Array(N * N), wet = new Float64Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const [lon, lat] = geo(E(X(i)), Nn(X(j))), o = j * N + i, h = bil((a, b) => land[Math.max(0, b) * TW + a]!, (lon + 18) * TW - 0.5, (29 - lat) * TH - 0.5);
    A[o] = h; wet[o] = h > 1 ? 0 : Math.min(-1, bil((a, b) => sea[Math.max(0, Math.min(EH - 1, b)) * EW + Math.max(0, Math.min(EW - 1, a))]!, (lon - ex!) / er[0]! - 0.5, (ey! - lat) / Math.abs(er[1]!) - 0.5));
  }
  const m0 = blur(Float64Array.from(A, (v) => +(v > 1)), 3), sw = blur(wet, 2.5); for (let o = 0; o < N * N; o++) A[o] = A[o]! > 1 ? Math.max(1.5, A[o]!) : Math.min(-1.2, sw[o]! * (1 - smooth(0.1, 0.5, m0[o]!)) - 1.2);
  // Después: lo medido con drones.
  const { w, h, bbox } = JSON.parse(readFileSync(join(src, 'post.json'), 'utf8')) as { w: number; h: number; bbox: number[] }, buf = readFileSync(join(src, 'post.f32')), P = new Float32Array(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer);
  const B = A.slice(), D = new Float64Array(N * N), has = new Float64Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const c = Math.floor((E(X(i)) - bbox[0]!) / 6.4), r = Math.floor((bbox[3]! - Nn(X(j))) / 6.4), o = j * N + i; let s = 0, n = 0;
    for (let b = r - 2; b < r + 2; b++) for (let a = c - 2; a < c + 2; a++) if (a >= 0 && b >= 0 && a < w && b < h) { const v = P[b * w + a]!; if (v === v) { s += v; n++; } }
    if (n > 7) { has[o] = 1; D[o] = s / n - A[o]!; }
  }
  const off: number[] = []; for (let o = 0; o < N * N; o++) if (has[o] && A[o]! > 20 && Math.abs(D[o]!) < 4) off.push(D[o]!); off.sort((a, b) => a - b); const bias = off[off.length >> 1]!;
  const inner = blur(has, 2), dsm = Float64Array.from(D, (v) => v - bias), Dm = blur(dsm, 2); let vol = 0, area = 0, delta = 0, top = 0, to = 0, thick = 0; const lava = new Uint8Array(N * N);
  for (let o = 0; o < N * N; o++) { if (!has[o]) continue; const post = A[o]! + dsm[o]!, sea0 = A[o]! < 0; const on = sea0 ? post > 1.5 : Dm[o]! > 2.5; if (!on) continue; const t = sea0 ? 1 : smooth(2.5, 5, Dm[o]!) * smooth(0.35, 0.75, inner[o]!); B[o] = A[o]! + (sea0 ? Math.max(1.5, post) - A[o]! : dsm[o]!) * t; if (t > 0.5) { lava[o] = 1; area++; const d = post - Math.max(0, A[o]!); vol += d; thick = Math.max(thick, d); if (sea0) delta++; if (B[o]! > top && Math.hypot(X(o % N), X((o / N) | 0)) < 0.7) { top = B[o]!; to = o; } } }
  // Pie de los deltas bajo el agua: se extiende hacia el fondo con la pendiente del talud (dibujo).
  { const d = Float64Array.from(lava, (v, o) => (v && A[o]! < 0 ? 0 : 1e9)), at = (i: number, j: number) => (i < 0 || j < 0 || i >= N || j >= N ? 1e9 : d[j * N + i]!);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) d[j * N + i] = Math.min(at(i, j), at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.414, at(i + 1, j - 1) + 1.414);
    for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) d[j * N + i] = Math.min(at(i, j), at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.414, at(i - 1, j + 1) + 1.414);
    for (let o = 0; o < N * N; o++) if (B[o]! < 0) B[o] = Math.max(B[o]!, -2 - d[o]! * cell * 1000 * 0.62); }

  const save = async (f: (o: number) => number, name: string) => { const b = Buffer.alloc(N * N * 3); for (let o = 0; o < N * N; o++) { const v = f(o) + OFF; b[3 * o] = Math.floor(v / 256); b[3 * o + 1] = Math.floor(v) % 256; b[3 * o + 2] = Math.floor((v - Math.floor(v)) * 4) * 64; } const png = await sharp(b, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer(); writeFileSync(join(dir, name), png); return Math.round(png.length / 1024); };
  const q4 = (v: number) => Math.round(v * 4) / 4, kb = [await save((o) => q4(B[o]!), 'block.png')]; for (const k of [0, 1, 3, 4]) kb.push(await save((o) => (k === 0 ? q4(A[o]!) - q4(B[o]!) : 0), `f${k}.png`));
  let now: Buffer | null = null;
  for (const [id, name] of PHOTOS) {
    const it = (await (await fetch(`https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/${id}`)).json()) as { assets: Record<string, { href: string }> }, im = await (await fromUrl(it.assets.visual!.href)).getImage(0), [ox, oy] = im.getOrigin(), P2 = (x: number, z: number): [number, number] => (id!.includes('_27') ? utm(...geo(E(x), Nn(z)), -21) : [E(x), Nn(z)]), [cx, cy] = P2(0, 0), x0 = Math.floor((cx - 8800 - ox!) / 10), y0 = Math.floor((oy! - cy - 8800) / 10), W = 1762, v = (await im.readRasters({ window: [x0, y0, x0 + W, y0 + W], interleave: true, fillValue: 0 })) as unknown as Uint8Array;
    const rgb = Buffer.alloc(IMG * IMG * 3); for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) { const [a0, b0] = P2(HALF - ((i + 0.5) * 16) / IMG, HALF - ((j + 0.5) * 16) / IMG); for (let c = 0; c < 3; c++) rgb[(j * IMG + i) * 3 + c] = Math.round(bil((a, b) => v[(b * W + a) * 3 + c]!, (a0 - ox!) / 10 - 0.5 - x0, (oy! - b0) / 10 - 0.5 - y0)); }
    // La escena de 2021 no cubre el borde este del bloque: ahí se completa con la foto de 2026, con un pase gradual de 1 km.
    if (now) for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) { let k = 0; for (let s = 1; s <= 16; s++) { const q = (j * IMG + Math.min(IMG - 1, i + s * 8)) * 3; if (rgb[q]! + rgb[q + 1]! + rgb[q + 2]! > 12) k++; } if (k < 16) for (let c = 0; c < 3; c++) { const o = (j * IMG + i) * 3 + c; now[o] = Math.round(now[o]! * (1 - k / 16) + rgb[o]! * (k / 16)); } else for (let c = 0; c < 3; c++) now[(j * IMG + i) * 3 + c] = rgb[(j * IMG + i) * 3 + c]!; }
    const px: Buffer = now ?? rgb; now ??= Buffer.from(rgb);
    writeFileSync(join(dir, name!), await sharp(px, { raw: { width: IMG, height: IMG, channels: 3 } }).jpeg({ quality: 84, mozjpeg: true }).toBuffer());
  }
  // Recorridos: camino más corto dentro de la lava, que prefiere donde quedó más espesa, desde el pie del cono hasta los frentes.
  const at = (x: number, z: number) => Math.round((HALF - z) / cell) * N + Math.round((HALF - x) / cell), start = at(0.15, 0.1), dist = new Float64Array(N * N).fill(1e9), prev = new Int32Array(N * N).fill(-1), th = blur(Float64Array.from(lava, (v, o) => (v ? B[o]! - Math.max(0, A[o]!) : 0)), 2), edge = blur(Float64Array.from(lava), 4);
  const heap: [number, number][] = [[0, start]]; dist[start] = 0; const push = (e: [number, number]) => { heap.push(e); let i = heap.length - 1; while (i) { const p = (i - 1) >> 1; if (heap[p]![0] <= heap[i]![0]) break; [heap[p], heap[i]] = [heap[i]!, heap[p]!]; i = p; } }, pop = () => { const t = heap[0]!, l = heap.pop()!; if (heap.length) { heap[0] = l; let i = 0; for (;;) { let s = i; for (const c of [2 * i + 1, 2 * i + 2]) if (c < heap.length && heap[c]![0] < heap[s]![0]) s = c; if (s === i) break; [heap[s], heap[i]] = [heap[i]!, heap[s]!]; i = s; } } return t; };
  while (heap.length) { const [d, o] = pop(); if (d > dist[o]!) continue; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]] as const) { const p = o + di + dj * N; if (!lava[p]) continue; const c = d + Math.hypot(di, dj) * (1 + 12 / (4 + th[p]!) + 5 * (1 - edge[p]!) + 0.15 * Math.max(0, A[p]! - A[o]!)); if (c < dist[p]!) { dist[p] = c; prev[p] = o; push([c, p]); } } }
  // Frentes: los puntos de la lava más alejados del cono, separados entre sí.
  const ends: number[] = []; for (const [o] of [...dist].map((d, o) => [o, d] as const).filter(([, d]) => d < 1e8).sort((a, b) => b[1] - a[1])) { const x = X(o % N), z = X((o / N) | 0); if (x > 1.6 && edge[o]! > 0.55 && ends.every((e) => Math.hypot(X(e % N) - x, X((e / N) | 0) - z) > 0.62)) ends.push(o); if (ends.length > 13) break; }
  const paths = ends.map((e) => { const p: number[][] = []; for (let o = e; o >= 0; o = prev[o]!) p.push([X(o % N), X((o / N) | 0)]); p.reverse(); for (let t = 0; t < 30; t++) for (let i = 1; i < p.length - 1; i++) for (const c of [0, 1]) p[i]![c] = (p[i - 1]![c]! + 2 * p[i]![c]! + p[i + 1]![c]!) / 4; return { set: 'lava', w: 2, s0: 0, q: 3, p: p.filter((_, i) => i % 2 === 0 || i === p.length - 1).map((a) => a.map((v) => +v.toFixed(3))) }; });
  writeFileSync(join(dir, 'flows.json'), JSON.stringify({ paths }));
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ center: geo(CE, CN).map((v) => +v.toFixed(5)), halfKm: HALF, n: N, offset: OFF, base: 2, credit: 'Superficie de enero de 2022: Civico y otros (2022), OpenTopography, CC-BY 4.0. Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). Copernicus Sentinel-2. Fondo del mar: EMODnet Bathymetry (Unión Europea).' }));
  const cm2 = (cell * cell); console.log('sesgo', bias.toFixed(1), '| lava km²', (area * cm2).toFixed(1), '| deltas', (delta * cm2).toFixed(2), '| volumen Mm³', (vol * cm2).toFixed(0), '| espesor máx', thick.toFixed(0), '| cima', top.toFixed(0), X(to % N).toFixed(2), X((to / N) | 0).toFixed(2), '| fondo', Math.min(...[A.reduce((p, q) => Math.min(p, q), 0)]).toFixed(0), '| máx', A.reduce((p, q) => Math.max(p, q), 0).toFixed(0), '| recorridos', paths.map((p) => p.p.length).join(' '), '| KB', kb.join(' '));
}
void main();
