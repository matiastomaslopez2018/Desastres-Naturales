/*
 * Relieve del Cordón Caulle en tres épocas, sobre la grilla de volcano-block.ts (hay que correr ese antes, con --centro):
 *   block.png   después de la erupción de 2011: Copernicus DEM GLO-30, con el terreno levantado y la colada nueva (medido)
 *   before.png  febrero de 2000: SRTM de 1 segundo, en la zona que cambió (medido); afuera es igual al actual
 *   pit.png     el terreno ya levantado pero todavía sin lava. Donde no llegó la colada es el de hoy; debajo de la colada es una
 *               reconstrucción: se le restan hasta 45 m de lava, el espesor medido en sus frentes (35 a 60 m), y se suaviza.
 *   npx tsx scripts/cordon-caulle-relief.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { gunzipSync } from 'node:zlib';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'cordon-caulle'), H = 180, LAVA = 45;
const meta = JSON.parse(readFileSync(join(dir, 'block.json'), 'utf8')) as { center: number[]; halfKm: number; n: number; credit: string };
const N = meta.n, m = (N - 1) / 2, km = (2 * meta.halfKm) / (N - 1), [lon0, lat0] = meta.center, dLat = meta.halfKm / 111.32, dLon = meta.halfKm / (111.32 * Math.cos((lat0 * Math.PI) / 180));
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** Promedio gaussiano separable; con `w`, pesado. */
function blur(src: Float64Array, s: number, w?: Float64Array) {
  const k = Array.from({ length: Math.ceil(3 * s) * 2 + 1 }, (_, i) => Math.exp(-((i - Math.ceil(3 * s)) ** 2) / (2 * s * s))), r = (k.length - 1) / 2;
  const pass = (a: Float64Array, dx: number, dy: number) => { const o = new Float64Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let t = 0; for (let q = -r; q <= r; q++) t += k[q + r] * a[Math.max(0, Math.min(N - 1, j + q * dy)) * N + Math.max(0, Math.min(N - 1, i + q * dx))]; o[j * N + i] = t; } return o; };
  const one = w ?? new Float64Array(N * N).fill(1), a = pass(pass(src.map((v, i) => v * one[i]), 1, 0), 0, 1), b = pass(pass(one, 1, 0), 0, 1);
  return a.map((v, i) => (b[i] > 1e-6 ? v / b[i] : 0));
}

async function main() {
  const raw = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer(), now = new Float64Array(N * N); for (let k = 0; k < N * N; k++) now[k] = raw[3 * k] * 256 + raw[3 * k + 1] + raw[3 * k + 2] / 256;
  const rgb = await sharp(readFileSync(join(dir, 'block.jpg'))).resize(N, N, { kernel: 'mitchell' }).removeAlpha().raw().toBuffer();
  // Las escenas terminan unos metros antes del borde sur: esas filas repiten la última con datos.
  const pic = await sharp(readFileSync(join(dir, 'block.jpg'))).removeAlpha().raw().toBuffer({ resolveWithObject: true }), W = pic.info.width, px = pic.data; let fixed = 0;
  for (let y = 1; y < W; y++) for (let x = 0; x < W; x++) { const o = (y * W + x) * 3; if (y > W * 0.97 && px[o] + px[o + 1] + px[o + 2] < 24) { px.copy(px, o, o - W * 3 * 9, o - W * 3 * 9 + 3); fixed++; } }
  if (fixed) writeFileSync(join(dir, 'block.jpg'), await sharp(px, { raw: { width: W, height: W, channels: 3 } }).jpeg({ quality: 84, mozjpeg: true }).toBuffer());
  const la = Math.floor(lat0), tiles = new Map<number, Buffer>();
  for (const lo of [Math.floor(lon0 - dLon), Math.floor(lon0 + dLon)]) if (!tiles.has(lo)) tiles.set(lo, gunzipSync(Buffer.from(await (await fetch(`https://elevation-tiles-prod.s3.amazonaws.com/skadi/S${-la}/S${-la}W${String(-lo).padStart(3, '0')}.hgt.gz`)).arrayBuffer())));
  const at = (lon: number, lat: number) => { const lo = Math.floor(lon), z = tiles.get(lo)!, x = (lon - lo) * 3600, y = (la + 1 - lat) * 3600, i = Math.floor(x), j = Math.floor(y), u = x - i, w = y - j, g = (a: number, c: number) => z.readInt16BE(2 * (c * 3601 + a)); return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - w) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * w; };
  const d = new Float64Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) d[j * N + i] = now[j * N + i] - at(lon0 - dLon + (2 * dLon * i) / (N - 1), lat0 + dLat - (2 * dLat * j) / (N - 1));
  const bias = [...d].sort((a, b) => a - b)[(N * N) >> 1]; for (let k = 0; k < N * N; k++) d[k] -= bias;

  // Zona que cambió: unida al cráter, con más de 7 m de diferencia una vez suavizado el ruido.
  const soft = blur(d, 2.5), seen = new Uint8Array(N * N), pile = [m * N + m]; seen[pile[0]] = 1;
  while (pile.length) { const o = pile.pop()!; for (const q of [o - 1, o + 1, o - N, o + N]) { const x = (q % N) - m, y = Math.floor(q / N) - m; if (!seen[q] && soft[q] > 7 && Math.max(Math.abs(x), Math.abs(y)) < H - 12) { seen[q] = 1; pile.push(q); } } }
  const area = blur(Float64Array.from(seen), 3).map((v) => smooth(0.15, 0.7, v));
  // Colada de 2011: lo oscuro de la foto dentro de esa zona.
  const dark = new Float64Array(N * N); for (let k = 0; k < N * N; k++) dark[k] = seen[k] && d[k] > 9 && 0.3 * rgb[3 * k] + 0.6 * rgb[3 * k + 1] + 0.1 * rgb[3 * k + 2] < 66 ? 1 : 0;
  const lava = blur(dark, 1.6).map((v) => smooth(0.3, 0.6, v));
  const up = new Float64Array(N * N); for (let k = 0; k < N * N; k++) up[k] = Math.max(0, d[k] - LAVA * lava[k]);
  const upS = blur(up, 5), old = now.slice(), pit = now.slice(); let vl = 0, vu = 0, mx = 0, al = 0; const c = (km * km) / 1000;
  for (let k = 0; k < N * N; k++) { const e = d[k] * area[k], u = Math.min(Math.max(e, 0), lava[k] * upS[k] + (1 - lava[k]) * e) + Math.min(e, 0); old[k] -= e; pit[k] = old[k] + u; vl += (now[k] - pit[k]) * c; vu += (pit[k] - old[k]) * c; mx = Math.max(mx, u); al += lava[k] * km * km; }
  console.log(`corrimiento ${bias.toFixed(1)} m | lava ${vl.toFixed(2)} km³ en ${al.toFixed(1)} km² | levantado ${vu.toFixed(2)} km³, máximo ${mx.toFixed(0)} m | boca: antes ${old[m * N + m].toFixed(0)}, levantada ${pit[m * N + m].toFixed(0)}, hoy ${now[m * N + m].toFixed(0)} m`);

  const save = async (src: Float64Array, name: string) => {
    const n = 2 * H + 1, buf = Buffer.alloc(n * n * 3);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const h = Math.max(0, src[(m - H + j) * N + m - H + i]), o = (j * n + i) * 3; buf[o] = Math.floor(h / 256); buf[o + 1] = Math.floor(h) % 256; buf[o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }
    await sharp(buf, { raw: { width: n, height: n, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name));
  };
  await save(old, 'before.png'); await save(pit, 'pit.png');
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ ...meta, before: { half: H, date: '2000-02' }, pit: { half: H, drawn: 'terreno levantado sin la lava; debajo de la colada es una reconstrucción', lava: +vl.toFixed(2), up: +vu.toFixed(2), max: Math.round(mx) }, credit: `${meta.credit.replace(/ Relieve anterior:.*$/, '')} Relieve anterior: NASA SRTM (febrero de 2000).` }));
}
void main();
