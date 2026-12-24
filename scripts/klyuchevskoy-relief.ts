/*
 * Kliuchevskoi: relieve medido antes y después de la erupción de junio a noviembre de 2023, sobre la grilla de volcano-block.ts (hay que correr ese
 * antes, con --centro y --giro). En public/data/volcano/klyuchevskoy/:
 *   before.png  30 de marzo de 2023: el cráter casi lleno
 *   block.png   lo mismo, con la cumbre del 15 de octubre de 2024: el cráter hundido y más ancho
 * Los dos salen de ArcticDEM (tiras de 2 m del Polar Geospatial Center, hechas con imágenes de Maxar; acá leídas a 16 m). La de 2023 se usa a menos de
 * 5 km de la cumbre; la de 2024 no cubre el norte, así que solo a menos de unos 700 m. Más afuera queda el Copernicus DEM. A cada una se le resta la
 * diferencia de altura mediana con ese relieve en las laderas.
 *   npx tsx scripts/klyuchevskoy-relief.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromUrl } from 'geotiff';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'klyuchevskoy'), meta = JSON.parse(readFileSync(join(dir, 'block.json'), 'utf8')) as { center: [number, number]; halfKm: number; n: number; turn: number };
const N = meta.n, HALF = meta.halfKm, cell = (2 * HALF) / (N - 1), [lon0, lat0] = meta.center, dLat = HALF / 111.32, dLon = HALF / (111.32 * Math.cos((lat0 * Math.PI) / 180)), T = (meta.turn * Math.PI) / 180;
const SRC = 'https://pgc-opendata-dems.s3.us-west-2.amazonaws.com/arcticdem/strips/s2s041/2m/', OLD = 'n56e160/SETSM_s2s041_WV01_20230330_10200100D424E800_10200100D47C4D00_2m_seg1', NEW = 'n55e160/SETSM_s2s041_WV01_20241015_10200101040F1900_1020010105077200_2m_seg1';
const at = (i: number, j: number) => { const e = (2 * i) / (N - 1) - 1, n = 1 - (2 * j) / (N - 1); return [lon0 + dLon * (e * Math.sin(T) - n * Math.cos(T)), lat0 + dLat * (e * Math.cos(T) + n * Math.sin(T))] as const; };
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
/** Estereográfica polar EPSG:3413 (m). */
function polar(lon: number, lat: number) {
  const f = 1 / 298.257223563, e = Math.sqrt(f * (2 - f)), R = Math.PI / 180, t = (p: number) => Math.tan(Math.PI / 4 - p / 2) / ((1 - e * Math.sin(p)) / (1 + e * Math.sin(p))) ** (e / 2), c = 70 * R;
  const r = (6378137 * (Math.cos(c) / Math.sqrt(1 - e * e * Math.sin(c) ** 2)) * t(lat * R)) / t(c), l = (lon + 45) * R; return [r * Math.sin(l), -r * Math.cos(l)] as const;
}
async function strip(name: string) {
  const t = await fromUrl(`${SRC}${name}_dem.tif`), im0 = await t.getImage(0), [ox, oy] = im0.getOrigin() as [number, number]; let im = im0, r = 2;
  for (let q = 1; q < (await t.getImageCount()); q++) { const z = await t.getImage(q), rr = (im0.getWidth() / z.getWidth()) * 2; if (rr < 17 && rr > r) { im = z; r = rr; } }
  const P = Array.from({ length: N * N }, (_, k) => polar(...at(k % N, Math.floor(k / N)))); let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (const [x, y] of P) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const c0 = Math.max(0, Math.floor((x0 - ox) / r) - 2), c1 = Math.min(im.getWidth(), Math.ceil((x1 - ox) / r) + 2), q0 = Math.max(0, Math.floor((oy - y1) / r) - 2), q1 = Math.min(im.getHeight(), Math.ceil((oy - y0) / r) + 2);
  const d = (await im.readRasters({ window: [c0, q0, c1, q1] }))[0] as Float32Array, w = c1 - c0, h = q1 - q0;
  return Float64Array.from(P, ([X, Y]) => { const x = (X - ox) / r - c0 - 0.5, y = (oy - Y) / r - q0 - 0.5, a = Math.floor(x), b = Math.floor(y); if (a < 0 || b < 0 || a + 1 >= w || b + 1 >= h) return NaN; const g = [d[b * w + a]!, d[b * w + a + 1]!, d[(b + 1) * w + a]!, d[(b + 1) * w + a + 1]!]; if (g.some((v) => v < 0)) return NaN; const u = x - a, v = y - b; return (g[0]! * (1 - u) + g[1]! * u) * (1 - v) + (g[2]! * (1 - u) + g[3]! * u) * v; });
}
/** Mediana de 5×5: saca los picos sueltos que deja el vapor. */
const median = (a: Float64Array) => a.map((v, o) => { const i = o % N, j = Math.floor(o / N), s: number[] = []; for (let q = -2; q <= 2; q++) for (let p = -2; p <= 2; p++) { const x = i + p, y = j + q; if (x >= 0 && y >= 0 && x < N && y < N && Number.isFinite(a[y * N + x]!)) s.push(a[y * N + x]!); } s.sort((p, q) => p - q); return s.length > 12 ? s[s.length >> 1]! : v; });

async function main() {
  const { data, info } = await sharp(join(dir, 'block.png')).raw().toBuffer({ resolveWithObject: true }), cop = Float64Array.from({ length: N * N }, (_, k) => data[k * info.channels]! * 256 + data[k * info.channels + 1]! + data[k * info.channels + 2]! / 256);
  const rad = (k: number) => Math.hypot(HALF - (k % N) * cell, HALF - Math.floor(k / N) * cell);
  const fit = async (name: string) => {
    const z = median(await strip(name)), d: number[] = []; for (let k = 0; k < N * N; k++) if (rad(k) > 1.2 && rad(k) < 2.8 && Number.isFinite(z[k]!)) d.push(z[k]! - cop[k]!);
    d.sort((p, q) => p - q); const off = d[d.length >> 1]!; console.log(name.slice(21, 34), 'se le restan', off.toFixed(1), 'm; p10 y p90', (d[Math.floor(d.length * 0.1)]! - off).toFixed(1), (d[Math.floor(d.length * 0.9)]! - off).toFixed(1)); return z.map((v) => v - off);
  };
  const a = await fit(OLD), b = await fit(NEW), old = cop.slice(); let lost = 0;
  for (let k = 0; k < N * N; k++) if (Number.isFinite(a[k]!)) old[k] = cop[k]! + (a[k]! - cop[k]!) * (1 - smooth(4, 5, rad(k))) * (rad(k) < 0.6 ? 1 : 1 - smooth(60, 110, Math.abs(a[k]! - cop[k]!)));
  const now = old.slice(); for (let k = 0; k < N * N; k++) { const w = 1 - smooth(0.5, 0.75, rad(k)); if (!w || !Number.isFinite(b[k]!)) continue; now[k] = old[k]! + (b[k]! - old[k]!) * w; if (rad(k) < 0.5) lost += Math.max(0, old[k]! - now[k]!) * cell * cell * 1e-3; }
  const row = (q: Float64Array) => Array.from({ length: 33 }, (_, i) => Math.round(q[320 * N + 320 + (i - 16)]!)).join(' '), far = (q: Float64Array) => Array.from({ length: 33 }, (_, i) => Math.round(q[320 * N + i * 20]!)).join(' '), col = (q: Float64Array) => Array.from({ length: 33 }, (_, i) => Math.round(q[(320 + (i - 16)) * N + 320]!)).join(' '), side = (q: Float64Array) => Array.from({ length: 33 }, (_, i) => Math.round(q[i * 20 * N + 320]!)).join(' ');
  console.log(`faltan ${lost.toFixed(4)} km³\nx de 0,4 a −0,4\n${row(old)}\n${row(now)}\nz de 0,4 a −0,4\n${col(old)}\n${col(now)}\nx de 8 a −8, cada 0,5\n${far(now)}\nz de 8 a −8, cada 0,5\n${side(now)}`);
  const save = (q: Float64Array, name: string) => { const buf = Buffer.alloc(N * N * 3); q.forEach((h, k) => { buf[3 * k] = Math.floor(h / 256); buf[3 * k + 1] = Math.floor(h) % 256; buf[3 * k + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }); return sharp(buf, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name)); };
  await save(now, 'block.png'); await save(old, 'before.png');
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ ...meta, before: { half: (N - 1) / 2, date: '2023-03-30', lost: +lost.toFixed(4) }, relief: '2024-10-15', credit: 'Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). ArcticDEM (Polar Geospatial Center, CC BY 4.0), con imágenes de Maxar. Copernicus Sentinel-2.' }));
}
void main();
