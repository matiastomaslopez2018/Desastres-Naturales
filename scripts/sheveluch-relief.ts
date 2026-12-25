/*
 * Sheveluch: relieve medido antes y después de la explosión del 11 de abril de 2023, sobre la grilla de volcano-block.ts (hay que correr ese antes,
 * con --centro y --giro). En public/data/volcano/sheveluch/:
 *   before.png  19 de noviembre de 2022, con el domo que creció desde 1980
 *   block.png   18 de mayo de 2023, cinco semanas después: el cráter nuevo, con otro domo ya creciendo adentro
 * Los dos salen de ArcticDEM (tiras de 2 m del Polar Geospatial Center, hechas con imágenes de Maxar; acá leídas a 16 m). Solo se usan a menos de
 * unos 3 km del cráter, donde no había nubes; más afuera queda el Copernicus DEM. A cada uno se le resta la diferencia de altura con ese relieve en
 * la zona al norte del cráter, que no cambió.
 *   npx tsx scripts/sheveluch-relief.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromUrl } from 'geotiff';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'sheveluch'), meta = JSON.parse(readFileSync(join(dir, 'block.json'), 'utf8')) as { center: [number, number]; halfKm: number; n: number; turn: number };
const N = meta.n, HALF = meta.halfKm, cell = (2 * HALF) / (N - 1), [lon0, lat0] = meta.center, dLat = HALF / 111.32, dLon = HALF / (111.32 * Math.cos((lat0 * Math.PI) / 180)), T = (meta.turn * Math.PI) / 180;
const SRC = 'https://pgc-opendata-dems.s3.us-west-2.amazonaws.com/arcticdem/strips/s2s041/2m/n56e161/SETSM_s2s041_', OLD = 'WV01_20221119_10200100CD5A7F00_10200100CDAB8100_2m_lsf_seg1', NEW = 'WV02_20230518_10300100E61A6600_10300100E7596B00_2m_seg1';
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
  const pos = (k: number) => [HALF - (k % N) * cell, HALF - Math.floor(k / N) * cell] as const;
  const fit = async (name: string) => {
    const z = median(await strip(name)), d: number[] = []; for (let k = 0; k < N * N; k++) { const [x, zz] = pos(k), r = Math.hypot(x, zz); if (r > 1.5 && r < 2.8 && zz < -0.4 && Number.isFinite(z[k]!)) d.push(z[k]! - cop[k]!); }
    d.sort((p, q) => p - q); const off = d[d.length >> 1]!; console.log(name.slice(0, 13), 'se le restan', off.toFixed(1), 'm; p10 y p90', (d[Math.floor(d.length * 0.1)]! - off).toFixed(1), (d[Math.floor(d.length * 0.9)]! - off).toFixed(1)); return z.map((v) => v - off);
  };
  const a = await fit(OLD), b = await fit(NEW), old = cop.slice(), now = cop.slice(); let lost = 0;
  for (let k = 0; k < N * N; k++) {
    const [x, z] = pos(k), r = Math.hypot(x, z), w = 1 - smooth(2.3, 3.1, r); if (!w || !Number.isFinite(a[k]!) || !Number.isFinite(b[k]!)) continue;
    // Fuera del cráter, solo los cambios de menos de 60 m: los mayores ahí son nubes o vapor.
    const core = r < 1.45, ok = (v: number) => (core ? 1 : 1 - smooth(25, 60, Math.abs(v - cop[k]!)));
    now[k] = cop[k]! + (b[k]! - cop[k]!) * w * ok(b[k]!); old[k] = cop[k]! + (a[k]! - cop[k]!) * w * ok(a[k]!); if (Math.abs(old[k]! - now[k]!) < 6) old[k] = now[k]!;
    if (r < 1.8) lost += (old[k]! - now[k]!) * cell * cell * 1e-3;
  }
  const row = (q: Float64Array) => Array.from({ length: 33 }, (_, i) => Math.round(q[320 * N + 320 + (i - 16) * 5]!)).join(' '), col = (q: Float64Array) => Array.from({ length: 33 }, (_, i) => Math.round(q[(320 + (i - 16) * 5) * N + 320]!)).join(' ');
  console.log(`faltan ${lost.toFixed(2)} km³\nx de 2 a −2\n`, row(old), '\n', row(now), '\nz de 2 a −2\n', col(old), '\n', col(now));
  const save = (q: Float64Array, name: string) => { const buf = Buffer.alloc(N * N * 3); q.forEach((h, k) => { buf[3 * k] = Math.floor(h / 256); buf[3 * k + 1] = Math.floor(h) % 256; buf[3 * k + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }); return sharp(buf, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name)); };
  await save(now, 'block.png'); await save(old, 'before.png');
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ ...meta, before: { half: (N - 1) / 2, date: '2022-11-19', lost: +lost.toFixed(2) }, relief: '2023-05-18', credit: 'Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). Cráter: ArcticDEM, Polar Geospatial Center, con imágenes de Maxar. Copernicus Sentinel-2.' }));
}
void main();
