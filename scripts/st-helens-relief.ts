/*
 * Relieve medido del monte Santa Helena en tres épocas, sobre la grilla de volcano-block.ts (hay que correr ese antes, con --centro):
 *   block.png   hoy: USGS 3DEP de 1/3 de segundo
 *   before.png  antes de 1980: modelo del USGS hecho con las curvas de nivel de los mapas de 1952
 *   pit.png     después del derrumbe: cráter del 23 de octubre de 1980 y, alrededor, vuelo de 1987 (USGS)
 * Donde un relieve viejo no tiene datos se usa el de hoy, con una transición suave.
 *   npx tsx scripts/st-helens-relief.ts <msh_pre_eruption_dem_nad83_utm10.tif> <msh_102380_dem.tif> <dem_1987.tif>
 * Archivos: https://doi.org/10.5066/P91W7C1L, https://doi.org/10.5066/P13X7V2W y https://doi.org/10.5066/P96B0IEC (dominio público).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromFile, fromUrl } from 'geotiff';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'st-helens');
const meta = JSON.parse(readFileSync(join(dir, 'block.json'), 'utf8')) as { center: number[]; halfKm: number; n: number; turned?: boolean };
const N = meta.n, m = (N - 1) / 2, H = m, [lon0, lat0] = meta.center, dLat = meta.halfKm / 111.32, dLon = meta.halfKm / (111.32 * Math.cos((lat0 * Math.PI) / 180)), cell = (2 * meta.halfKm * 1000) / (N - 1);
const lonOf = (i: number) => lon0 - dLon + (2 * dLon * i) / (N - 1), latOf = (j: number) => lat0 + dLat - (2 * dLat * j) / (N - 1);
const A = 6378137, F = 1 / 298.257222101, E2 = F * (2 - F), RAD = Math.PI / 180, FT = 0.30480060960121924;

/** UTM zona 10 norte (m). */
function utm(lon: number, lat: number) {
  const ep = E2 / (1 - E2), p = lat * RAD, l = (lon + 123) * RAD, n = A / Math.sqrt(1 - E2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep * Math.cos(p) ** 2, a = l * Math.cos(p);
  const M = A * ((1 - E2 / 4 - (3 * E2 ** 2) / 64 - (5 * E2 ** 3) / 256) * p - ((3 * E2) / 8 + (3 * E2 ** 2) / 32 + (45 * E2 ** 3) / 1024) * Math.sin(2 * p) + ((15 * E2 ** 2) / 256 + (45 * E2 ** 3) / 1024) * Math.sin(4 * p) - ((35 * E2 ** 3) / 3072) * Math.sin(6 * p));
  return [0.9996 * n * (a + ((1 - T + C) * a ** 3) / 6) + 500000, 0.9996 * (M + n * Math.tan(p) * ((a * a) / 2 + ((5 - T + 9 * C + 4 * C * C) * a ** 4) / 24))];
}
/** Cónica de Lambert del estado de Washington, zona sur (pies). */
function wash(lon: number, lat: number) {
  const mm = (p: number) => Math.cos(p) / Math.sqrt(1 - E2 * Math.sin(p) ** 2), e = Math.sqrt(E2), tt = (p: number) => Math.tan(Math.PI / 4 - p / 2) / ((1 - e * Math.sin(p)) / (1 + e * Math.sin(p))) ** (e / 2);
  const p1 = (45 + 5 / 6) * RAD, p2 = (47 + 1 / 3) * RAD, p0 = (45 + 1 / 3) * RAD, n = Math.log(mm(p1) / mm(p2)) / Math.log(tt(p1) / tt(p2)), k = mm(p1) / (n * tt(p1) ** n), r = (p: number) => A * k * tt(p) ** n, th = n * (lon + 120.5) * RAD;
  return [500000 / FT + (r(lat * RAD) * Math.sin(th)) / FT, (r(p0) - r(lat * RAD) * Math.cos(th)) / FT];
}
type Grid = { d: ArrayLike<number>; w: number; h: number; x: number; y: number; r: number };
/** Promedio de las celdas dentro de un cuadrado de lado `s`; NaN si falta más de la mitad. `k` pasa las alturas a metros. */
function mean(g: Grid, [x, y]: number[], s: number, k = 1) {
  const c0 = Math.round((x - s / 2 - g.x) / g.r), c1 = Math.round((x + s / 2 - g.x) / g.r), q0 = Math.round((g.y - y - s / 2) / g.r), q1 = Math.round((g.y - y + s / 2) / g.r); let t = 0, n = 0, all = 0;
  for (let q = q0; q < Math.max(q1, q0 + 1); q++) for (let c = c0; c < Math.max(c1, c0 + 1); c++) { all++; if (c < 0 || q < 0 || c >= g.w || q >= g.h) continue; const v = g.d[q * g.w + c] * k; if (v > 200 && v < 3500) { t += v; n++; } }
  return n * 2 > all ? t / n : NaN;
}
async function local(f: string): Promise<Grid> { const im = await (await fromFile(f)).getImage(), [x, y] = im.getOrigin(); return { d: (await im.readRasters())[0] as ArrayLike<number>, w: im.getWidth(), h: im.getHeight(), x, y, r: im.getResolution()[0] }; }

async function main() {
  const ned = await (await fromUrl('https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/13/TIFF/historical/n47w123/USGS_13_n47w123_20220505.tif')).getImage(), [ox, oy] = ned.getOrigin(), rr = ned.getResolution()[0];
  const c0 = Math.floor((lonOf(0) - ox) / rr) - 2, c1 = Math.ceil((lonOf(N - 1) - ox) / rr) + 3, q0 = Math.floor((oy - latOf(0)) / rr) - 2, q1 = Math.ceil((oy - latOf(N - 1)) / rr) + 3;
  const gNow: Grid = { d: (await ned.readRasters({ window: [c0, q0, c1, q1] }))[0] as ArrayLike<number>, w: c1 - c0, h: q1 - q0, x: ox + c0 * rr, y: oy - q0 * rr, r: rr };
  const [gPre, g80, g87] = [await local(process.argv[2]), await local(process.argv[3]), await local(process.argv[4])];
  const now = new Float64Array(N * N), pre = new Float64Array(N * N), a80 = new Float64Array(N * N), a87 = new Float64Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const lo = lonOf(i), la = latOf(j), o = j * N + i, u = utm(lo, la);
    now[o] = mean(gNow, [lo, la], (cell / 111320) * 1.03); pre[o] = mean(gPre, u, cell); a80[o] = mean(g80, u, cell); a87[o] = mean(g87, wash(lo, la), cell / FT, FT);
  }
  // Diferencia de cero de alturas, en las laderas sur, que casi no cambiaron.
  const med = (x: Float64Array) => { const v: number[] = []; for (let j = m + 90; j < m + 190; j++) for (let i = m - 60; i < m + 60; i++) { const d = x[j * N + i] - now[j * N + i]; if (Number.isFinite(d)) v.push(d); } v.sort((p, q) => p - q); return v.length > 50 ? [v[v.length >> 1], v[Math.floor(v.length * 0.1)], v[Math.floor(v.length * 0.9)], v.length] : [0, 0, 0, v.length]; };
  console.log('menos hoy, ladera sur (mediana, p10, p90, celdas) | 1952', med(pre).map((v) => v.toFixed(1)).join(' '), '| 1987', med(a87).map((v) => v.toFixed(1)).join(' '), '| oct 1980', med(a80).map((v) => v.toFixed(1)).join(' '));
  /** Completa los huecos de `x` con `base`; cerca del borde de los datos mezcla los dos a lo largo de `w` celdas. */
  const over = (x: Float64Array, base: Float64Array, w: number) => {
    const d = Float64Array.from(x, (v) => (Number.isFinite(v) ? 1e6 : 0)), at = (i: number, j: number) => (i < 0 || j < 0 || i >= N || j >= N ? 1e6 : d[j * N + i]);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) d[j * N + i] = Math.min(at(i, j), at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.4, at(i + 1, j - 1) + 1.4);
    for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) d[j * N + i] = Math.min(at(i, j), at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.4, at(i - 1, j + 1) + 1.4);
    return Float64Array.from(x, (v, k) => { const t = Math.min(1, d[k] / w); return Number.isFinite(v) ? base[k] + (v - base[k]) * t * t * (3 - 2 * t) : base[k]; });
  };
  const old = over(pre, now, 14), after = over(a80, over(a87, now, 14), 10);
  let lost = 0, dep = 0, dome = 0, top = 0, topN = 0; const km3 = (cell * cell) / 1e9;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = j * N + i, e = old[o] - after[o]; if (Math.hypot(i - m, j - m) * cell < 3300) { if (e > 0) lost += e * km3; if (Math.hypot(i - m, j - m) * cell < 1100) dome += (now[o] - after[o]) * km3; } else if (e < 0 && j < m) dep -= e * km3; top = Math.max(top, old[o]); topN = Math.max(topN, now[o]); }
  console.log(`faltante ${lost.toFixed(2)} km³ | depósito al norte dentro del bloque ${dep.toFixed(2)} km³ | crecido en el cráter ${dome.toFixed(3)} km³ | cima ${top.toFixed(0)} → ${topN.toFixed(0)} m`);
  const hr = (x: Float64Array) => Array.from({ length: 33 }, (_, k) => x[(m - (k - 8) * 10) * N + m].toFixed(0)).join(' ');
  console.log('perfil sur→norte por x=0, cada 250 m desde z=−2\n antes  ', hr(old), '\n después', hr(after), '\n hoy    ', hr(now));
  /* El modelo se mira desde el oeste, para que el corte pase de sur a norte por el derrumbe: x queda hacia el sur y z hacia el oeste. */
  const save = (src: Float64Array, name: string) => {
    const buf = Buffer.alloc(N * N * 3); for (let k = 0; k < N * N; k++) { const h = src[(N - 1 - (k % N)) * N + Math.floor(k / N)]; buf[3 * k] = Math.floor(h / 256); buf[3 * k + 1] = Math.floor(h) % 256; buf[3 * k + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }
    return sharp(buf, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name));
  };
  await save(now, 'block.png'); await save(old, 'before.png'); await save(after, 'pit.png');
  if (!meta.turned) { const jpg = join(dir, 'block.jpg'), b = await sharp(readFileSync(jpg)).rotate(90).jpeg({ quality: 88, mozjpeg: true }).toBuffer(); writeFileSync(jpg, b); }
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ ...meta, turned: true, top: Math.round(topN), before: { half: H, date: '1952' }, pit: { half: H, date: '1980-10', lost: +lost.toFixed(2) },
    credit: 'Relieve: U.S. Geological Survey (3DEP; mapas de 1952; cráter de octubre de 1980; vuelo de 1987), dominio público. Imagen: Copernicus Sentinel-2.' }));
}
void main();
