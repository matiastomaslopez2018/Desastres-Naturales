/*
 * Taal: isla dentro de un lago. Relieve y fotos para el modelo 3D con `frames`. El cero de altura es el nivel del lago (unos 3 m sobre el mar). En public/data/volcano/taal/:
 *   block.png   tierra medida (Copernicus DEM, 2010–2014). El fondo de los dos lagos es un DIBUJO: solo respeta la profundidad máxima publicada
 *   f0, f3, f4  iguales a la base (sin diferencia)
 *   f1.png      DIBUJO: el cráter en enero de 2020, sin agua y con bocas nuevas
 *   block.jpg   17 de noviembre de 2026      photo2.jpg  22 de febrero de 2020, la isla tapada de ceniza
 *   npx tsx scripts/taal-relief.ts
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromUrl } from 'geotiff';

const HALF = 8, N = 641, IMG = 2048, OFF = 3000, LON = 120.9965, LAT = 14.0115, KY = 110.65, KX = 111.32 * Math.cos((LAT * Math.PI) / 180);
const PHOTOS = [['S2B_51PTR_20261117_0_L2A', 'block.jpg'], ['S2B_51PTR_20200222_0_L2A', 'photo2.jpg']];
const dir = join(process.cwd(), 'public', 'data', 'volcano', 'taal');
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return 2 * (s - Math.floor(s)) - 1; };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
const fbm = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 3) * 0.17;
const X = (i: number) => HALF - (i * 2 * HALF) / (N - 1), cell = (2 * HALF) / (N - 1);

function utm51(lon: number, lat: number) {
  const a = 6378137, e2 = 0.00669438, ep2 = e2 / (1 - e2), p = (lat * Math.PI) / 180, l = ((lon - 123) * Math.PI) / 180, n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep2 * Math.cos(p) ** 2, A = Math.cos(p) * l;
  const M = a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64) * p - ((3 * e2) / 8 + (3 * e2 ** 2) / 32) * Math.sin(2 * p) + ((15 * e2 ** 2) / 256) * Math.sin(4 * p));
  return [0.9996 * n * (A + ((1 - T + C) * A ** 3) / 6) + 500000, 0.9996 * (M + n * Math.tan(p) * ((A * A) / 2 + ((5 - T + 9 * C) * A ** 4) / 24))];
}

/** Distancia (km) a la celda más cercana que no es de la zona. */
function inside(m: Uint8Array) {
  const d = new Float64Array(N * N), at = (i: number, j: number) => (i < 0 || j < 0 || i >= N || j >= N ? 1e9 : d[j * N + i]); for (let o = 0; o < N * N; o++) d[o] = m[o] ? 1e9 : 0;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = j * N + i; d[o] = Math.min(d[o], at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.414, at(i + 1, j - 1) + 1.414); }
  for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) { const o = j * N + i; d[o] = Math.min(d[o], at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.414, at(i - 1, j + 1) + 1.414); }
  return d.map((v) => v * cell);
}

async function main() {
  mkdirSync(dir, { recursive: true });
  const tiles = new Map<string, Float32Array>(); let W = 0;
  for (const la of [13, 14]) for (const lo of [120, 121]) { const n = `Copernicus_DSM_COG_10_N${la}_00_E${lo}_00_DEM`, im = await (await fromUrl(`https://copernicus-dem-30m.s3.amazonaws.com/${n}/${n}.tif`)).getImage(0); W = im.getWidth(); tiles.set(`${la},${lo}`, (await im.readRasters({ interleave: true })) as unknown as Float32Array); }
  const px = (c: number, r: number) => { const lo = 120 + Math.floor(c / W), la = 14 - Math.floor(r / W); return tiles.get(`${la},${lo}`)![(r % W) * W + (c % W)]; };
  const dem = (lon: number, lat: number) => { const c = (lon - 120) * W, r = (15 - lat) * W, i = Math.floor(c), j = Math.floor(r), u = c - i, v = r - j; return (px(i, j) * (1 - u) + px(i + 1, j) * u) * (1 - v) + (px(i, j + 1) * (1 - u) + px(i + 1, j + 1) * u) * v; };
  const base = new Float64Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) base[j * N + i] = dem(LON - X(i) / KX, LAT + X(j) / KY);
  const count = new Map<number, number>(); base.forEach((h) => { const k = Math.round(h * 10); count.set(k, (count.get(k) ?? 0) + 1); }); const level = [...count].sort((a, b) => b[1] - a[1])[0][0] / 10;
  // El lago del cráter tiene su propio nivel: lo plano alrededor del centro.
  const mid = base[320 * N + 320], pond = new Uint8Array(N * N), lake = new Uint8Array(N * N), grow = (seed: number, lv: number, to: Uint8Array, tol: number) => { const st = [seed]; while (st.length) { const o = st.pop()!; if (to[o] || Math.abs(base[o] - lv) > tol) continue; to[o] = 1; const i = o % N, j = (o / N) | 0; if (i) st.push(o - 1); if (i < N - 1) st.push(o + 1); if (j) st.push(o - N); if (j < N - 1) st.push(o + N); } };
  grow(320 * N + 320, mid, pond, 1.2); for (let o = 0; o < N * N; o += 1) if (!lake[o] && !pond[o] && Math.abs(base[o] - level) < 0.15) grow(o, level, lake, 1.2);
  const dl = inside(lake), dp = inside(pond); let far = 0, farP = 0, np = 0, rp = 0; for (let o = 0; o < N * N; o++) { far = Math.max(far, dl[o]); farP = Math.max(farP, dp[o]); if (pond[o]) { np++; rp = Math.max(rp, Math.hypot(X(o % N), X((o / N) | 0))); } }
  const F1 = new Float64Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = j * N + i, x = X(i), z = X(j), rough = fbm(x * 1.6 + 3, z * 1.6); let h = base[o] - level;
    if (pond[o]) h = -1.2 - 88 * smooth(0, 0.62, dp[o]); // 90 m de hondo en el medio (Alanis y otros, 2013)
    else if (lake[o]) h = -1.2 - (118 + 34 * rough) * smooth(0, 1.5, dl[o]) - 12 * smooth(0, 0.12, dl[o]); else h = Math.max(1.4, h);
    base[o] = h; let g = h;
    if (pond[o] || Math.hypot(x, z) < 1.1) {
      // Sin agua: el piso con una boca honda hacia el noreste y otras chicas, cada una con su borde levantado.
      for (const [cx, cz, r, d] of [[-0.12, 0.16, 0.34, 62], [0.3, -0.22, 0.17, 30], [-0.38, -0.2, 0.14, 26], [0.12, 0.5, 0.13, 22]]) { const q = Math.hypot(x - cx, z - cz) / r * (1 + 0.12 * noise(x * 7, z * 7)); g += (-d * (1 - smooth(0.15, 1, q)) + d * 0.22 * Math.exp(-(((q - 1.12) / 0.24) ** 2))) * smooth(0, 0.1, dp[o]); }
      if (pond[o]) g += 5 * fbm(x * 9, z * 9) * smooth(0, 0.1, dp[o]);
    }
    F1[o] = g;
  }
  const save = async (src: (o: number) => number, name: string) => { const buf = Buffer.alloc(N * N * 3); for (let o = 0; o < N * N; o++) { const h = src(o) + OFF; buf[3 * o] = Math.floor(h / 256); buf[3 * o + 1] = Math.floor(h) % 256; buf[3 * o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; } const png = await sharp(buf, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer(); writeFileSync(join(dir, name), png); return Math.round(png.length / 1024); };
  const kb = [await save((o) => base[o], 'block.png')]; for (const k of [0, 1, 3, 4]) kb.push(await save((o) => (k === 1 ? Math.round((F1[o] - base[o]) * 4) / 4 : 0), `f${k}.png`));
  const dates: string[] = [];
  for (const [id, name] of PHOTOS) {
    const it = await (await fetch(`https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/${id}`)).json() as { properties: { datetime: string }; assets: Record<string, { href: string }> }; dates.push(it.properties.datetime.slice(0, 10));
    const im = await (await fromUrl(it.assets.visual.href)).getImage(0), [ox, oy] = im.getOrigin(), P = (x: number, z: number) => { const [a, b] = utm51(LON - x / KX, LAT + z / KY); return [(a - ox) / 10 - 0.5, (oy - b) / 10 - 0.5]; };
    const cs = [P(8, 8), P(-8, 8), P(8, -8), P(-8, -8)], x0 = Math.floor(Math.min(...cs.map((c) => c[0]))) - 2, x1 = Math.ceil(Math.max(...cs.map((c) => c[0]))) + 3, y0 = Math.floor(Math.min(...cs.map((c) => c[1]))) - 2, y1 = Math.ceil(Math.max(...cs.map((c) => c[1]))) + 3, w = x1 - x0;
    const v = (await im.readRasters({ window: [x0, y0, x1, y1], interleave: true, fillValue: 0 })) as unknown as Uint8Array, rgb = Buffer.alloc(IMG * IMG * 3);
    for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) { const [a, b] = P(HALF - ((i + 0.5) * 16) / IMG, HALF - ((j + 0.5) * 16) / IMG), c = a - x0, r = b - y0, ci = Math.floor(c), ri = Math.floor(r), s = c - ci, t = r - ri; for (let k = 0; k < 3; k++) { const g = (p: number, q: number) => v[((ri + q) * w + ci + p) * 3 + k]; rgb[(j * IMG + i) * 3 + k] = Math.round((g(0, 0) * (1 - s) + g(1, 0) * s) * (1 - t) + (g(0, 1) * (1 - s) + g(1, 1) * s) * t); } }
    writeFileSync(join(dir, name), await sharp(rgb, { raw: { width: IMG, height: IMG, channels: 3 } }).jpeg({ quality: 84, mozjpeg: true }).toBuffer());
  }
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ center: [LON, LAT], halfKm: HALF, n: N, offset: OFF, base: 2, level, scene: { id: PHOTOS[0][0], date: dates[0] }, scene2: { id: PHOTOS[1][0], date: dates[1] }, credit: 'Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). Copernicus Sentinel-2.' }));
  // Oleadas de ceniza y vapor que salen del cráter para todos lados. Hacia el sudeste siguen unos 600 m sobre el agua (Lagmay y otros, 2021).
  const paths = Array.from({ length: 16 }, (_, k) => { const a = (k / 16) * 2 * Math.PI, p: number[][] = []; let shore = 0; for (let r = 0.25; r < 5; r += 0.05) { const b = a + 0.16 * noise(r * 1.3, k * 4.7), x = Math.sin(b) * r - 0.1, z = Math.cos(b) * r + 0.1, o = Math.round((8 - z) / cell) * N + Math.round((8 - x) / cell); if (!shore && lake[o]) shore = r; if (shore && r > shore + (Math.sin(a) < -0.2 && Math.cos(a) < 0.2 ? 0.6 : 0.3)) break; p.push([+x.toFixed(3), +z.toFixed(3)]); } return { set: 'surge', w: 2.4, s0: 0, q: 3, p }; });
  writeFileSync(join(dir, 'flows.json'), JSON.stringify({ paths }));
  console.log('nivel del lago', level, '| lago del cráter', mid.toFixed(1), 'm,', (np * cell * cell).toFixed(2), 'km², radio', rp.toFixed(2), '| más lejos de la costa', far.toFixed(2), farP.toFixed(2), '| cima', base.reduce((p, q, o) => (Math.hypot(X(o % N), X((o / N) | 0)) < 4 ? Math.max(p, q) : p), 0).toFixed(0), '| fondo', base.reduce((p, q) => Math.min(p, q), 0).toFixed(0), '| KB', kb.join(' '));
}
void main();
