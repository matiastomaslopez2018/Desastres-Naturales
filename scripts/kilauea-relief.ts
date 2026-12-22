/*
 * Relieve medido del Kīlauea en tres épocas, sobre la grilla de volcano-block.ts (hay que correr ese antes, con --centro):
 *   block.png   hoy: cráter del 23 de abril de 2026 (modelo hecho desde helicóptero, USGS) dentro del relieve de 2019
 *   before.png  antes de 2018 (USGS 3DEP de 1/3 de segundo, de vuelos previos al colapso), recuadro central
 *   pit.png     el pozo que dejó el colapso de 2018 (lidar de julio de 2019, USGS), recuadro central
 * Fuera de las zonas medidas en 2019 y 2026 los tres son iguales al de antes de 2018.
 *   npx tsx scripts/kilauea-relief.ts <KIL_2020-pres_Summit_DEM_20260423_heli.tif>
 * El archivo de 2026 sale de https://doi.org/10.5066/P9V3NQYB (dominio público).
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromFile, fromUrl, type GeoTIFF } from 'geotiff';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'kilauea'), S3 = 'https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/';
const meta = JSON.parse(readFileSync(join(dir, 'block.json'), 'utf8')) as { center: number[]; halfKm: number; n: number; credit: string };
const N = meta.n, [lon0, lat0] = meta.center, H = 140, dLat = meta.halfKm / 111.32, dLon = meta.halfKm / (111.32 * Math.cos((lat0 * Math.PI) / 180));
const lonOf = (i: number) => lon0 - dLon + (2 * dLon * i) / (N - 1), latOf = (j: number) => lat0 + dLat - (2 * dLat * j) / (N - 1);

function utm5(lon: number, lat: number) {
  const a = 6378137, f = 1 / 298.257222101, k0 = 0.9996, e2 = f * (2 - f), ep = e2 / (1 - e2), p = (lat * Math.PI) / 180, l = ((lon + 153) * Math.PI) / 180;
  const n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep * Math.cos(p) ** 2, A = l * Math.cos(p);
  const M = a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * p - ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * p) + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * p) - ((35 * e2 ** 3) / 3072) * Math.sin(6 * p));
  return [k0 * n * (A + ((1 - T + C) * A ** 3) / 6) + 500000, k0 * (M + n * Math.tan(p) * ((A * A) / 2 + ((5 - T + 9 * C + 4 * C * C) * A ** 4) / 24))];
}
type Grid = { d: ArrayLike<number>; w: number; h: number; x: number; y: number; r: number };
const ok = (v: number) => v > -100 && v < 5000;
/** Promedio de las celdas dentro de un cuadrado de lado `s`; NaN si falta más de la mitad. */
function mean(g: Grid, x: number, y: number, s: number) {
  const c0 = Math.round((x - s / 2 - g.x) / g.r), c1 = Math.round((x + s / 2 - g.x) / g.r), q0 = Math.round((g.y - y - s / 2) / g.r), q1 = Math.round((g.y - y + s / 2) / g.r);
  let t = 0, n = 0, all = 0;
  for (let q = q0; q < Math.max(q1, q0 + 1); q++) for (let c = c0; c < Math.max(c1, c0 + 1); c++) { all++; if (c < 0 || q < 0 || c >= g.w || q >= g.h) continue; const v = g.d[q * g.w + c]; if (ok(v)) { t += v; n++; } }
  return n * 2 > all ? t / n : NaN;
}
async function grid(t: GeoTIFF, max: number): Promise<Grid> {
  const base = await t.getImage(0), [x, y] = base.getOrigin(), r0 = base.getResolution()[0]; let im = base;
  for (let k = 1; k < await t.getImageCount(); k++) { const i = await t.getImage(k); if ((base.getWidth() / i.getWidth()) * r0 <= max) im = i; }
  return { d: (await im.readRasters())[0] as ArrayLike<number>, w: im.getWidth(), h: im.getHeight(), x, y, r: (base.getWidth() / im.getWidth()) * r0 };
}

async function main() {
  // Antes de 2018, todo el bloque.
  const ned = await (await fromUrl(`${S3}13/TIFF/historical/n20w156/USGS_13_n20w156_20230522.tif`)).getImage(), [ox, oy] = ned.getOrigin(), rr = ned.getResolution()[0];
  const c0 = Math.floor((lonOf(0) - ox) / rr) - 2, c1 = Math.ceil((lonOf(N - 1) - ox) / rr) + 3, q0 = Math.floor((oy - latOf(0)) / rr) - 2, q1 = Math.ceil((oy - latOf(N - 1)) / rr) + 3;
  const pre: Grid = { d: (await ned.readRasters({ window: [c0, q0, c1, q1] }))[0] as ArrayLike<number>, w: c1 - c0, h: q1 - q0, x: ox + c0 * rr, y: oy - q0 * rr, r: rr };
  const cell = (2 * meta.halfKm * 1000) / (N - 1), m = (N - 1) / 2, old = new Float64Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) old[j * N + i] = mean(pre, lonOf(i), latOf(j), (cell / 111320) * 1.03);

  // Julio de 2019: teselas de 500 m.
  const tiles = new Map<string, Promise<Grid | null>>(), tile = (e: number, n: number) => {
    const k = `${e}${String(n - 20000).padStart(4, '0')}`;
    if (!tiles.has(k)) tiles.set(k, fromUrl(`${S3}OPR/Projects/HI_Volcano_2019_D19/HI_Volcano_B1_2019/TIFF/USGS_OPR_HI_Volcano_2019_D19_5QKB${k}.tif`).then((t) => grid(t, 9)).catch(() => null));
    return tiles.get(k)!;
  };
  const heli = await grid(await fromFile(process.argv[2]), 9), pit = Float64Array.from(old), now = Float64Array.from(old), src26 = new Uint8Array(N * N), diff: number[] = [], diff26: number[] = [];
  for (let j = m - H; j <= m + H; j++) for (let i = m - H; i <= m + H; i++) {
    const [x, y] = utm5(lonOf(i), latOf(j)), o = j * N + i, e = Math.floor(x / 500) * 5, n = Math.floor(y / 500) * 5, g = await tile(e, n), v = g ? mean(g, Math.max(e * 100 + 5, Math.min(e * 100 + 495, x)), Math.max(n * 100 + 5, Math.min(n * 100 + 495, y)), cell * 0.4) : NaN;
    // Se funde con el de antes hacia el borde del recuadro.
    const q = Math.hypot(i - m, j - m) / H, t = Math.max(0, Math.min(1, (1 - q) / 0.12));
    if (ok(v)) { pit[o] = old[o] + (v - old[o]) * t; now[o] = pit[o]; if (q > 0.7 && q < 0.85) diff.push(v - old[o]); }
    const u = mean(heli, x, y, cell); if (ok(u)) { if (ok(v) && u > 1090) diff26.push(u - v); now[o] = u; src26[o] = 1; }
  }
  // Huecos chicos del modelo de 2026 (humo) y borde sudoeste, donde se corta: se completan con las celdas vecinas medidas ese día.
  for (let r = 0; r < 12; r++) {
    const add: [number, number][] = [];
    for (let j = m - 90; j <= m + 90; j++) for (let i = m - 90; i <= m + 90; i++) {
      const o = j * N + i; if (src26[o]) continue; let t = 0, n = 0;
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if (src26[o + b * N + a]) { t += now[o + b * N + a]; n++; }
      if (n > 4 || (n > 1 && t / n - now[o] > 25)) add.push([o, t / n]);
    }
    for (const [o, v] of add) { now[o] = v; src26[o] = 1; }
  }
  // Las tres mediciones no comparten el cero de alturas: se corrigen por la diferencia media en terreno que no cambió.
  const med = (a: number[]) => a.sort((p, q) => p - q)[a.length >> 1], b19 = med(diff), b26 = med(diff26);
  for (let j = m - H; j <= m + H; j++) for (let i = m - H; i <= m + H; i++) {
    const o = j * N + i, t = Math.max(0, Math.min(1, (1 - Math.hypot(i - m, j - m) / H) / 0.12)), is26 = src26[o];
    pit[o] -= b19 * t; now[o] -= (is26 ? b26 : 0) + b19 * t;
  }
  console.log('teselas', (await Promise.all(tiles.values())).filter(Boolean).length, 'de', tiles.size, '| 2019 menos antes, afuera:', b19.toFixed(1), 'm | 2026 menos 2019, en el borde alto:', b26.toFixed(1), 'm');
  let a = 0, b = 0, lo = 1e9, lon = 1e9; const km3 = (cell * cell) / 1e9;
  for (let k = 0; k < N * N; k++) { a += (old[k] - pit[k]) * km3; b += (now[k] - pit[k]) * km3; lo = Math.min(lo, pit[k]); }
  for (let j = m - 40; j <= m + 40; j++) for (let i = m - 40; i <= m + 40; i++) lon = Math.min(lon, now[j * N + i]);
  console.log('hundido', a.toFixed(3), 'km³ | rellenado', b.toFixed(3), 'km³ | fondo 2019', lo.toFixed(0), '| fondo 2026', lon.toFixed(0));

  const save = async (src: Float64Array, name: string, full: boolean) => {
    const n = full ? N : 2 * H + 1, s = full ? 0 : m - H, buf = Buffer.alloc(n * n * 3);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const h = Math.max(0, src[(s + j) * N + s + i]), o = (j * n + i) * 3; buf[o] = Math.floor(h / 256); buf[o + 1] = Math.floor(h) % 256; buf[o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }
    await sharp(buf, { raw: { width: n, height: n, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name));
  };
  await save(now, 'block.png', true); await save(old, 'before.png', false); await save(pit, 'pit.png', false);
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ ...meta, before: { half: H, date: 'antes de 2018' }, pit: { half: H, date: '2019-07', sunk: +a.toFixed(2), filled: +b.toFixed(2) },
    credit: 'Relieve: U.S. Geological Survey (3DEP; lidar de julio de 2019; modelo del cráter del 23 de abril de 2026), dominio público. Imagen: Copernicus Sentinel-2.' }));
}
void main();
