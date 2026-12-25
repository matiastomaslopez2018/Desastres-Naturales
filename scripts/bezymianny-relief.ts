/*
 * Bezimianni: la montaña antes de 1956, el anfiteatro que dejó el derrumbe y cómo se rellenó, sobre la grilla de volcano-block.ts (hay que correr ese
 * antes, con --centro y --giro=118). En public/data/volcano/bezymianny/:
 *   block.png   hoy: ArcticDEM del 30 de abril de 2023, tres semanas después de una explosión, a menos de 5 km de la cumbre; más afuera, Copernicus DEM
 *   m1.png m2.png m3.png   24/10/1967, 1/10/1994 y 9/9/2017: fotogrametría de Shevchenko y otros (2020), CC BY 4.0; afuera de su recuadro, el de hoy
 *   pit.png     DIBUJADO: el anfiteatro recién abierto. Las paredes son las de 1967; en el medio se sacan los domos, hasta un piso de 2.200 m (WGS84)
 *   before.png  DIBUJADO: el cono de antes, de 3.113 m (WGS84), unido a las laderas de hoy
 * Todo se guarda sobre el nivel del mar (EGM2008), unos 22 m menos que las alturas WGS84 de los estudios.
 * Los volúmenes de los dos dibujos se comparan con los publicados: 0,738 km³ derrumbados y 0,239 km³ de domos en 1967.
 *   npx tsx scripts/bezymianny-relief.ts <carpeta con los .las de https://doi.org/10.5880/GFZ.2.1.2020.002>
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromUrl } from 'geotiff';

const las = process.argv[2]; if (!las) throw new Error('Falta la carpeta con los .las');
const dir = join(process.cwd(), 'public', 'data', 'volcano', 'bezymianny'), meta = JSON.parse(readFileSync(join(dir, 'block.json'), 'utf8')) as { center: [number, number]; halfKm: number; n: number; turn: number };
const N = meta.n, HALF = meta.halfKm, cell = (2 * HALF) / (N - 1), [lon0, lat0] = meta.center, dLat = HALF / 111.32, dLon = HALF / (111.32 * Math.cos((lat0 * Math.PI) / 180)), T = (meta.turn * Math.PI) / 180;
const SRC = 'https://pgc-opendata-dems.s3.us-west-2.amazonaws.com/arcticdem/strips/s2s041/2m/', NOW = 'n55e160/SETSM_s2s041_WV03_20230430_1040010084C0FA00_10400100860F8C00_2m_seg1';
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
/** UTM zona 57 norte (m). */
function utm(lon: number, lat: number) {
  const a = 6378137, f = 1 / 298.257223563, e2 = f * (2 - f), p = (lat * Math.PI) / 180, l = ((lon - 159) * Math.PI) / 180, n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), t = Math.tan(p) ** 2, c = (e2 / (1 - e2)) * Math.cos(p) ** 2, A = l * Math.cos(p);
  const M = a * ((1 - e2 / 4 - (3 * e2 * e2) / 64) * p - ((3 * e2) / 8 + (3 * e2 * e2) / 32) * Math.sin(2 * p) + ((15 * e2 * e2) / 256) * Math.sin(4 * p));
  return [500000 + 0.9996 * n * (A + ((1 - t + c) * A ** 3) / 6), 0.9996 * (M + n * Math.tan(p) * ((A * A) / 2 + ((5 - t + 9 * c + 4 * c * c) * A ** 4) / 24))] as const;
}
/** Nube de puntos LAS llevada a la grilla: promedio de los puntos de cada celda, y los huecos con las celdas vecinas. */
function cloud(year: number) {
  const b = readFileSync(join(las!, readdirSync(las!).find((f) => f.includes(`_${year}_`))!)), off = b.readUInt32LE(96), len = b.readUInt16LE(105), n = b.readUInt32LE(107), s = [131, 139, 147].map((o) => b.readDoubleLE(o)), o = [155, 163, 171].map((q) => b.readDoubleLE(q));
  const O = utm(...at((N - 1) / 2, (N - 1) / 2)), E = utm(...at(N - 1, (N - 1) / 2)), S = utm(...at((N - 1) / 2, N - 1)), M = (N - 1) / 2, ax = [(E[0] - O[0]) / M, (E[1] - O[1]) / M], ay = [(S[0] - O[0]) / M, (S[1] - O[1]) / M], det = ax[0]! * ay[1]! - ax[1]! * ay[0]!;
  const sum = new Float64Array(N * N), cnt = new Float64Array(N * N);
  for (let k = 0; k < n; k++) {
    const q = off + k * len, X = b.readInt32LE(q) * s[0]! + o[0]! - O[0], Y = b.readInt32LE(q + 4) * s[1]! + o[1]! - O[1], z = b.readInt32LE(q + 8) * s[2]! + o[2]!, i = Math.round(M + (X * ay[1]! - Y * ay[0]!) / det), j = Math.round(M + (Y * ax[0]! - X * ax[1]!) / det);
    if (i >= 0 && j >= 0 && i < N && j < N) { sum[j * N + i]! += z; cnt[j * N + i]! += 1; }
  }
  let g = sum.map((v, k) => (cnt[k] ? v / cnt[k]! : NaN));
  for (let r = 0; r < 4; r++) g = g.map((v, k) => { if (Number.isFinite(v)) return v; const e: number[] = []; for (const d of [-1, 1, -N, N, -N - 1, -N + 1, N - 1, N + 1]) if (Number.isFinite(g[k + d]!)) e.push(g[k + d]!); return e.length > 4 ? e.reduce((p, q) => p + q, 0) / e.length : NaN; });
  return g;
}

async function main() {
  const { data, info } = await sharp(join(dir, 'block.png')).raw().toBuffer({ resolveWithObject: true }), cop = Float64Array.from({ length: N * N }, (_, k) => data[k * info.channels]! * 256 + data[k * info.channels + 1]! + data[k * info.channels + 2]! / 256);
  const X = (k: number) => HALF - (k % N) * cell, Z = (k: number) => HALF - Math.floor(k / N) * cell, rad = (k: number) => Math.hypot(X(k), Z(k)), G = 22;
  /** Le resta la diferencia mediana con el Copernicus DEM en las laderas, entre 1,3 y 2,2 km de la cumbre. */
  const fit = (z: Float64Array, name: string) => { const d: number[] = []; for (let k = 0; k < N * N; k++) if (rad(k) > 1.3 && rad(k) < 2.2 && Number.isFinite(z[k]!)) d.push(z[k]! - cop[k]!); d.sort((p, q) => p - q); const off = d[d.length >> 1]!; console.log(name, 'se le restan', off.toFixed(1), 'm'); return z.map((v) => v - off); };
  const a = fit(median(await strip(NOW)), 'ArcticDEM'), now = cop.map((c, k) => (Number.isFinite(a[k]!) ? c + (a[k]! - c) * (1 - smooth(4, 5, rad(k))) : c));
  /** Fuera de los datos usa el de hoy, con una transición de 8 celdas. */
  const over = (z: Float64Array) => {
    let d = z.map((v) => (Number.isFinite(v) ? 9 : 0)); for (let r = 0; r < 9; r++) d = d.map((v, k) => (v ? Math.min(v, 1 + Math.min(d[k - 1] ?? 0, d[k + 1] ?? 0, d[k - N] ?? 0, d[k + N] ?? 0)) : 0));
    return z.map((v, k) => (d[k] ? now[k]! + (v - now[k]!) * smooth(0, 9, d[k]!) : now[k]!));
  };
  const mid = [1967, 1994, 2017].map((y) => over(fit(cloud(y), String(y)))), hash = (i: number) => { const s = Math.sin(i * 127.1) * 43758.5453; return s - Math.floor(s); }, noise = (v: number) => { const i = Math.floor(v); return hash(i) + (hash(i + 1) - hash(i)) * smooth(0, 1, v - i) - 0.5; };
  // Piso del anfiteatro a lo largo del eje, de la pared del fondo (x = 0,8) hacia la salida (−x).
  const fx = [-0.8, -0.62, -0.4, -0.1, 0.5, 1.1, 1.5, 1.9, 2.4], fy = [2790, 2500, 2290, 2200 - G, 2130, 2060, 2005, 1945, 1880], floor = (v: number) => { let i = 0; while (i < fx.length - 2 && v > fx[i + 1]!) i++; return fy[i]! + (fy[i + 1]! - fy[i]!) * Math.max(0, Math.min(1, (v - fx[i]!) / (fx[i + 1]! - fx[i]!))); };
  const pit = mid[0]!.map((v, k) => { const x = X(k), z = Z(k) - 0.1 + 0.05 * noise(x * 5 + 20), u = Math.sqrt(z * z + 0.012) - 0.1; return x < -1.95 || rad(k) > 2.4 ? v : Math.min(v, floor(-x) + 1000 * (u + 1.1 * u * u) + 14 * noise(x * 21 + 7 * z) + 9 * noise(z * 33 - 5 * x)); });
  const before = now.map((v, k) => {
    const x = X(k), z = Z(k), d = Math.hypot(x - 0.27, z), w = Math.abs(z - 0.1), th = Math.atan2(z, x - 0.27) * 6 + 1.6 * noise(d * 2.4 + 11) + 0.7 * noise(d * 6 + 60), gul = 17 * smooth(0.1, 0.8, d) * (noise(th + 40) + 0.5 * noise(th * 2.7 + d + 90)), cone = 3113 - G - 1000 * (0.655 * (Math.sqrt(d * d + 0.0016) - 0.04) - 0.045 * d * d) + gul;
    const out = (1 - smooth(0.62, 0.95, w)) * (1 - smooth(0.75, 1, x)) * smooth(-2.5, -1.7, x), inn = (1 - smooth(0.35, 0.6, w)) * (1 - smooth(0.45, 0.75, x)) * smooth(-2.3, -1.5, x);
    return v + Math.max(0, cone - v) * out + Math.min(0, cone - v) * inn;
  });
  const vol = (p: Float64Array, q: Float64Array) => { let s = 0; for (let k = 0; k < N * N; k++) if (Math.abs(Z(k) - 0.1) < 0.85 && X(k) < 1 && X(k) > -1.9) s += (p[k]! - q[k]!) * cell * cell * 1e-3; return s; }, top = (q: Float64Array) => { let t = 0; for (let k = 0; k < N * N; k++) if (rad(k) < 1.2) t = Math.max(t, q[k]!); return Math.round(t); };
  console.log(`derrumbe ${vol(before, pit).toFixed(3)} km³ (publicado 0,738) | crecido hasta 1967 ${vol(mid[0]!, pit).toFixed(3)} (0,239), 1994 ${vol(mid[1]!, pit).toFixed(3)} (0,419), 2017 ${vol(mid[2]!, pit).toFixed(3)} (0,591), 2023 ${vol(now, pit).toFixed(3)}`);
  console.log('cimas', [before, pit, ...mid, now].map(top).join(' ')); const row = (q: Float64Array) => Array.from({ length: 41 }, (_, i) => Math.round(q[320 * N + 280 + i * 4]!)).join(' '); console.log(`x de 1 a −3, cada 0,1\n${[before, pit, ...mid, now].map(row).join('\n')}`);
  const save = (q: Float64Array, name: string) => { const buf = Buffer.alloc(N * N * 3); q.forEach((h, k) => { buf[3 * k] = Math.floor(h / 256); buf[3 * k + 1] = Math.floor(h) % 256; buf[3 * k + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }); return sharp(buf, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name)); };
  await save(now, 'block.png'); await save(before, 'before.png'); await save(pit, 'pit.png'); for (const [i, q] of mid.entries()) await save(q, `m${i + 1}.png`);
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ ...meta, top: top(now), before: { half: (N - 1) / 2, date: '1949, dibujado' }, relief: '2023-04-30', mid: ['1967-10-24', '1994-10-01', '2017-09-09'], credit: 'Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). ArcticDEM (Polar Geospatial Center, CC BY 4.0), con imágenes de Maxar. Relieves de 1967, 1994 y 2017: Shevchenko y otros (2020), CC BY 4.0. Copernicus Sentinel-2.' }));
}
void main();
