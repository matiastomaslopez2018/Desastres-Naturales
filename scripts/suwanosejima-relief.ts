/*
 * Suwanosejima en cinco momentos, para el modelo 3D con `frames` (tierra y fondo del mar). El bloque está girado 180°: x va hacia el ESTE y z hacia el SUR,
 * se mira desde el sur y el derrumbe de Sakuchi baja hacia +x. El centro es el cráter Otake. En public/data/volcano/suwanosejima/:
 *   block.png    cuadro 2, en metros + 3000. Los demás (f0, f1, f3, f4) guardan la diferencia con ese, también + 3000.
 *   0 y 1  antes de 1813                 DIBUJO: la cumbre sin el hueco, y sin lo que cayó en 1813
 *   2      1813, antes del derrumbe      DIBUJO: hasta 80 m de escoria soldada alrededor de la fila de cráteres (escenario oficial, 2025)
 *   3      1813, después del derrumbe    DIBUJO: el relieve de hoy sin la lava de 1884
 *   4      hoy                           medido: Copernicus DEM en tierra y GMRT en el mar
 *   block.jpg    foto Sentinel-2
 *   npx tsx scripts/suwanosejima-relief.ts <carpeta con gmrt.asc> [escena Sentinel-2] [salida de la foto]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromUrl } from 'geotiff';

const src = process.argv[2]!, SCENE = process.argv[3] ?? 'S2B_T52RET_20261101T015957_L2A', only = process.argv[4], HALF = 8, N = 641, IMG = 2048, OFF = 3000, TURN = 180;
const LON = 129.71503, LAT = 29.64253, KY = 110.85, KX = 111.32 * Math.cos((LAT * Math.PI) / 180), C = Math.cos((TURN * Math.PI) / 180), S = Math.sin((TURN * Math.PI) / 180);
const dir = join(process.cwd(), 'public', 'data', 'volcano', 'suwanosejima');
/** Hueco de Sakuchi, de la cumbre a la costa este (x al este, z al sur, en km), seguido sobre la foto. */
const SAK = [[-0.46, 0.04], [-0.32, -0.24], [-0.02, -0.56], [0.34, -1.0], [0.85, -1.4], [1.5, -1.75], [2.4, -2.1], [3.2, -2.1], [3.2, 1.6], [1.75, 1.3], [1.34, 1.08], [0.9, 0.68], [0.38, 0.62], [-0.04, 0.46], [-0.3, 0.36]];
/** Fila de cráteres de 1813: Otake, cráter viejo y loma Tongama. */
const ROW = [[0, 0], [-0.1, 0.35], [-0.54, 0.62], [-0.95, 1.05], [-1.4, 1.45]];
const geo = (x: number, z: number) => [LON + (-x * C + z * S) / KX, LAT + (x * S + z * C) / KY] as const;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const bil = (g: (i: number, j: number) => number, x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; };

/** Longitud y latitud a UTM 52 norte. */
function utm(lon: number, lat: number) {
  const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, e2 = f * (2 - f), ep2 = e2 / (1 - e2), p = (lat * Math.PI) / 180, l = ((lon - 129) * Math.PI) / 180;
  const n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, c = ep2 * Math.cos(p) ** 2, A = Math.cos(p) * l;
  const M = a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * p - ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * p) + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * p) - ((35 * e2 ** 3) / 3072) * Math.sin(6 * p));
  return [k0 * n * (A + ((1 - T + c) * A ** 3) / 6) + 500000, k0 * (M + n * Math.tan(p) * ((A * A) / 2 + ((5 - T + 9 * c + 4 * c * c) * A ** 4) / 24)) ] as const;
}
/** Distancia con signo (km) a la costa: positiva en tierra. */
function signed(m: Uint8Array, cell: number) {
  const run = (inside: number) => {
    const d = new Float64Array(N * N).fill(1e9); for (let o = 0; o < N * N; o++) if (m[o] !== inside) d[o] = 0;
    const at = (i: number, j: number) => (i < 0 || j < 0 || i >= N || j >= N ? 1e9 : d[j * N + i]!);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = j * N + i; d[o] = Math.min(d[o]!, at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.414, at(i + 1, j - 1) + 1.414); }
    for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) { const o = j * N + i; d[o] = Math.min(d[o]!, at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.414, at(i - 1, j + 1) + 1.414); }
    return d;
  };
  const a = run(1), b = run(0); return Float64Array.from(a, (v, o) => (v > 0 ? v : -b[o]!) * cell);
}

async function photo(file: string) {
  const it = (await (await fetch(`https://earth-search.aws.element84.com/v1/collections/sentinel-2-c1-l2a/items/${SCENE}`)).json()) as { properties: Record<string, string>; assets: Record<string, { href: string }> };
  const im = await (await fromUrl(it.assets.visual!.href)).getImage(0), res = im.getResolution()[0]!, [ox, oy] = im.getOrigin(), P = (x: number, z: number) => { const [a, b] = utm(...geo(x, z)); return [(a - ox!) / res, (oy! - b) / res] as const; };
  const cs = [P(8, 8), P(-8, 8), P(8, -8), P(-8, -8)], x0 = Math.floor(Math.min(...cs.map((c) => c[0]))) - 3, x1 = Math.ceil(Math.max(...cs.map((c) => c[0]))) + 4, y0 = Math.floor(Math.min(...cs.map((c) => c[1]))) - 3, y1 = Math.ceil(Math.max(...cs.map((c) => c[1]))) + 4;
  const v = (await im.readRasters({ window: [x0, y0, x1, y1], interleave: true, fillValue: 0 })) as unknown as Uint8Array, W = x1 - x0;
  const rgb = Buffer.alloc(IMG * IMG * 3); for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) { const [a, b] = P(HALF - ((i + 0.5) * 16) / IMG + 0.025, HALF - ((j + 0.5) * 16) / IMG); for (let k = 0; k < 3; k++) rgb[(j * IMG + i) * 3 + k] = Math.round(bil((p, q) => v[(q * W + p) * 3 + k]!, a - x0 - 0.5, b - y0 - 0.5)); }
  writeFileSync(file, await sharp(rgb, { raw: { width: IMG, height: IMG, channels: 3 } }).jpeg({ quality: 88, mozjpeg: true }).toBuffer());
  return String(it.properties.datetime).slice(0, 10);
}

async function main() {
  if (only) { console.log(SCENE, await photo(only)); return; }
  const tif = await (await fromUrl('https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N29_00_E129_00_DEM/Copernicus_DSM_COG_10_N29_00_E129_00_DEM.tif')).getImage(0), TW = tif.getWidth(), TH = tif.getHeight(), land = (await tif.readRasters({ interleave: true })) as unknown as Float32Array;
  const L = readFileSync(join(src, 'gmrt.asc'), 'utf8').trim().split(/\r?\n/), H = Object.fromEntries(L.slice(0, 6).map((l) => { const [k, v] = l.trim().split(/\s+/); return [k!.toLowerCase(), Number(v)]; })) as Record<string, number>, sea = L.slice(6).map((l) => l.trim().split(/\s+/).map(Number)), SW = sea[0]!.length, SH = sea.length;
  const cell = (2 * HALF) / (N - 1), X = (i: number) => HALF - i * cell, B = new Float64Array(N * N), mask = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const [lon, lat] = geo(X(i), X(j)), o = j * N + i; B[o] = bil((a, b) => land[b * TW + a]!, (lon - 129) * TW - 0.5, (30 - lat) * TH - 0.5); mask[o] = B[o]! > 1 ? 1 : 0; }
  const out = new Uint8Array(N * N), st = [0]; out[0] = 1; while (st.length) { const o = st.pop()!, i = o % N; for (const p of [i > 0 ? o - 1 : -1, i < N - 1 ? o + 1 : -1, o - N, o + N]) if (p >= 0 && p < N * N && !out[p] && !mask[p]) { out[p] = 1; st.push(p); } }
  for (let o = 0; o < N * N; o++) if (!out[o]) mask[o] = 1;
  // El modelo de 30 m estira los acantilados hacia el agua: cerca del borde manda la foto (tierra marrón contra mar azul).
  const date = await photo(join(dir, 'block.jpg')), pic = await sharp(join(dir, 'block.jpg')).resize(N, N).removeAlpha().raw().toBuffer(), dem0 = signed(mask, cell);
  for (let o = 0; o < N * N; o++) if (mask[o] && dem0[o]! < 0.11 && !(pic[3 * o]! > pic[3 * o + 2]! + 4 || pic[3 * o]! + pic[3 * o + 1]! + pic[3 * o + 2]! > 330)) mask[o] = 0;
  const shore = signed(mask, cell);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const [lon, lat] = geo(X(i), X(j)), o = j * N + i; if (mask[o]) { B[o] = Math.max(B[o]!, 3); continue; }
    const s = bil((a, b) => sea[Math.max(0, Math.min(SH - 1, b))]![Math.max(0, Math.min(SW - 1, a))]!, (lon - H.xllcorner!) / H.cellsize! - 0.5, SH - (lat - H.yllcorner!) / H.cellsize! - 0.5);
    B[o] = Math.min(-1.5, s * smooth(0, 0.12, -shore[o]!) - 1.5, Math.max(shore[o]!, -0.2) * 110);
  }
  for (let pass = 0; pass < 3; pass++) for (const step of [1, N]) { const p = B.slice(); for (let o = 2 * N; o < N * N - 2 * N; o++) if (shore[o]! < -0.12) B[o] = (p[o - 2 * step]! + 4 * p[o - step]! + 6 * p[o]! + 4 * p[o + step]! + p[o + 2 * step]!) / 16; }
  const save = async (f: (o: number) => number, name: string) => { const b = Buffer.alloc(N * N * 3); for (let o = 0; o < N * N; o++) { const v = f(o) + OFF; b[3 * o] = Math.floor(v / 256); b[3 * o + 1] = Math.floor(v) % 256; b[3 * o + 2] = Math.floor((v - Math.floor(v)) * 4) * 64; } const png = await sharp(b, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer(); writeFileSync(join(dir, name), png); return Math.round(png.length / 1024); };
  const inside = (x: number, z: number) => { let c = false; for (let a = 0, b = SAK.length - 1; a < SAK.length; b = a++) { const [x1, z1] = SAK[a]!, [x2, z2] = SAK[b]!; if (z1! > z !== z2! > z && x < ((x2! - x1!) * (z - z1!)) / (z2! - z1!) + x1!) c = !c; } return c; };
  const sak = new Uint8Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) if (inside(X(i), X(j)) && mask[j * N + i]) sak[j * N + i] = 1;
  const edge = signed(sak, cell);
  // Cumbre sin el hueco: la superficie más lisa que une los bordes de Sakuchi con la costa.
  const full = Float64Array.from(B); for (let k = 0; k < 6000; k++) for (let o = N; o < N * N - N; o++) if (sak[o]) full[o] = full[o]! + 1.85 * ((full[o - 1]! + full[o + 1]! + full[o - N]! + full[o + N]!) / 4 - full[o]!);
  const toRow = (x: number, z: number) => { let d = 9; for (let k = 0; k + 1 < ROW.length; k++) { const [ax, az] = ROW[k]!, [bx, bz] = ROW[k + 1]!, q = Math.max(0, Math.min(1, ((x - ax!) * (bx! - ax!) + (z - az!) * (bz! - az!)) / ((bx! - ax!) ** 2 + (bz! - az!) ** 2))); d = Math.min(d, Math.hypot(x - ax! - q * (bx! - ax!), z - az! - q * (bz! - az!)) + 0.18 * q * (k + 1) * 0.3 + 0.05 * k); } return d; };
  const F = Array.from({ length: 5 }, () => new Float64Array(N * N)); let lost = 0, lava = 0;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = j * N + i, x = X(i), z = X(j), q = Math.hypot(x, z), b = B[o]!, e = Math.max(0, edge[o]!); F[4]![o] = b; F[3]![o] = b;
    if (sak[o]) { const thick = 28 * smooth(0.05, 0.4, e) * smooth(0.02, 0.25, shore[o]!) * (0.75 + 0.25 * Math.sin(x * 5 + z * 7)), bowl = 1 - smooth(0.3, 0.62, q); F[3]![o] = Math.max(1.5, (b - thick) * (1 - bowl) + Math.min(b - thick, 415 + 160 * q * q) * bowl); lava += b - F[3]![o]!; }
    // El derrumbe se dibuja sobre todo cerca del cráter: la edad del resto del hueco no se conoce.
    const near = 1 - 0.8 * smooth(0.7, 2.0, q), old = sak[o] ? Math.max(F[3]![o]!, F[3]![o]! + (full[o]! + 45 * Math.exp(-(q * q) / 0.18) * smooth(0, 0.2, e) - F[3]![o]!) * near) : b;
    const d = toRow(x, z), scoria = mask[o] ? 78 * (1 - smooth(0.12, 0.85, d)) * smooth(0, 0.1, shore[o]!) : 0, own = sak[o] ? 1 : 0.22; // afuera del hueco, esa escoria todavía está ahí
    F[0]![o] = F[1]![o] = old - (own < 1 ? scoria * 0.9 : 0); F[2]![o] = old + (own < 1 ? 0 : scoria * smooth(0, 0.15, e)); lost += Math.max(0, F[2]![o]! - F[3]![o]!);
  }
  for (const f of [F[0]!, F[1]!, F[2]!, F[3]!]) for (let k = 0; k < 2; k++) { const p = f.slice(); for (let o = N; o < N * N - N; o++) if (mask[o] && Math.abs(edge[o]!) < 0.12) f[o] = (4 * p[o]! + 2 * (p[o - 1]! + p[o + 1]! + p[o - N]! + p[o + N]!) + p[o - N - 1]! + p[o - N + 1]! + p[o + N - 1]! + p[o + N + 1]!) / 16; }
  console.log('dibujo: derrumbe', ((lost * cell * cell) / 1000).toFixed(2), 'km³ | lava de 1884', ((lava * cell * cell) / 1000).toFixed(3));
  const kb = [await save((o) => Math.round(F[2]![o]! * 4) / 4, 'block.png')]; for (const k of [0, 1, 3, 4]) kb.push(await save((o) => { const d = Math.round((F[k]![o]! - F[2]![o]!) * 4) / 4; return Math.abs(d) < 0.3 ? 0 : d; }, `f${k}.png`));
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ center: [LON, LAT], halfKm: HALF, n: N, offset: OFF, base: 2, turn: TURN, scene: { id: SCENE, date }, credit: 'Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). Copernicus Sentinel-2. Fondo del mar: GMRT (Ryan y otros, 2009).' }));
  let mx = 0, mo = 0, lo = 0, ar = 0; for (let o = 0; o < N * N; o++) { if (B[o]! > mx) { mx = B[o]!; mo = o; } lo = Math.min(lo, B[o]!); ar += mask[o]!; }
  console.log('cima', mx.toFixed(0), X(mo % N).toFixed(2), X((mo / N) | 0).toFixed(2), '| fondo', lo.toFixed(0), '| km²', (ar * cell * cell).toFixed(2), '| KB', kb.join(' '), '|', date);
}
void main();
