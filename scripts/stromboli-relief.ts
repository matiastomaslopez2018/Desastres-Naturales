/*
 * Stromboli en cinco momentos, para el modelo 3D con `frames` (tierra y fondo del mar). El bloque está girado 45°: x va hacia el NOROESTE y z hacia el
 * NORESTE, así el corte pasa a lo largo de la Sciara del Fuoco, la ladera que se derrumba. En public/data/volcano/stromboli/:
 *   block.png    relieve de base (cuadro 2), en metros + 3000. Los demás (f0, f1, f3, f4) guardan la diferencia con ese, también + 3000.
 *   0  antes del gran derrumbe           DIBUJO: la ladera noroeste rellena, parecida a las otras
 *   1  la cicatriz recién abierta        DIBUJO
 *   2  diciembre de 2002, antes de caer  relieve medido de hoy, con la ladera un poco más llena
 *   3  30 de diciembre de 2002           DIBUJO: hueco de los deslizamientos, con el volumen publicado
 *   4  hoy                               medido: Copernicus DEM en tierra y EMODnet en el mar
 *   npx tsx scripts/stromboli-relief.ts [escena Sentinel-2]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import sharp from 'sharp';
import { fromArrayBuffer, fromUrl } from 'geotiff';

const SCENE = process.argv[2] ?? 'S2C_T33SWC_20260720T095532_L2A', HALF = 8, N = 641, IMG = 2048, OFF = 3000;
const LON = 15.2113, LAT = 38.7936, KY = 111.02, KX = 111.32 * Math.cos((LAT * Math.PI) / 180), Q = Math.SQRT1_2; // el eje de la Sciara va de z = 0 en los cráteres a z = 0,2 en la costa
const dir = join(process.cwd(), 'public', 'data', 'volcano', 'stromboli');
/** De (x noroeste, z noreste) en km a longitud y latitud. */
const geo = (x: number, z: number) => [LON + ((-x + z) * Q) / KX, LAT + ((x + z) * Q) / KY] as const;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return 2 * (s - Math.floor(s)) - 1; };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return mix(mix(hash(i, j), hash(i + 1, j), u), mix(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
const fbm = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 3) * 0.17;


function utm(lon: number, lat: number, zone: number) {
  const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, e2 = f * (2 - f), ep2 = e2 / (1 - e2), p = (lat * Math.PI) / 180, l0 = (((zone - 1) * 6 - 177) * Math.PI) / 180, l = (lon * Math.PI) / 180;
  const n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep2 * Math.cos(p) ** 2, A = Math.cos(p) * (l - l0);
  const M = a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * p - ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * p) + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * p) - ((35 * e2 ** 3) / 3072) * Math.sin(6 * p));
  return [k0 * n * (A + ((1 - T + C) * A ** 3) / 6) + 500000, k0 * (M + n * Math.tan(p) * ((A * A) / 2 + ((5 - T + 9 * C + 4 * C * C) * A ** 4) / 24))];
}

/** Distancia con signo (km) al borde de una zona: positiva adentro. Dos pasadas (chaflán), suficiente para dibujar pendientes. */
function signed(m: Uint8Array, cell: number) {
  const run = (inside: number) => {
    const d = new Float64Array(N * N).fill(1e9); for (let o = 0; o < N * N; o++) if (m[o] !== inside) d[o] = 0;
    const at = (i: number, j: number) => (i < 0 || j < 0 || i >= N || j >= N ? 1e9 : d[j * N + i]);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = j * N + i; d[o] = Math.min(d[o], at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.414, at(i + 1, j - 1) + 1.414); }
    for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) { const o = j * N + i; d[o] = Math.min(d[o], at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.414, at(i - 1, j + 1) + 1.414); }
    return d;
  };
  const a = run(1), b = run(0); return Float64Array.from(a, (v, o) => (v > 0 ? v : -b[o]) * cell);
}

async function main() {
  const tif = await (await fromUrl('https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N38_00_E015_00_DEM/Copernicus_DSM_COG_10_N38_00_E015_00_DEM.tif')).getImage(0), TW = tif.getWidth(), TH = tif.getHeight();
  const land = (await tif.readRasters({ interleave: true })) as unknown as Float32Array;
  const tmp = join(tmpdir(), 'emodnet-stromboli.tif');
  if (!existsSync(tmp)) writeFileSync(tmp, Buffer.from(await (await fetch('https://ows.emodnet-bathymetry.eu/wcs?service=WCS&version=2.0.1&request=GetCoverage&coverageId=emodnet__mean&subset=Lat(38.68,38.91)&subset=Long(15.07,15.36)&format=image/tiff')).arrayBuffer()));
  const raw = readFileSync(tmp), em = await (await fromArrayBuffer(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength) as ArrayBuffer)).getImage(0), EW = em.getWidth(), EH = em.getHeight(), [ex, ey] = em.getOrigin(), er = em.getResolution();
  const sea = (await em.readRasters({ interleave: true })) as unknown as Float32Array;
  const bil = (g: (i: number, j: number) => number, x: number, y: number, w: number, h: number) => { const fx = Math.max(0, Math.min(w - 1.001, x)), fy = Math.max(0, Math.min(h - 1.001, y)), i = Math.floor(fx), j = Math.floor(fy), u = fx - i, v = fy - j; return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - v) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * v; };
  const cell = (2 * HALF) / (N - 1), X = (i: number) => HALF - i * cell, base = new Float64Array(N * N), mask = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const [lon, lat] = geo(X(i), X(j)), o = j * N + i; base[o] = bil((a, b) => land[b * TW + a], (lon - 15) * TW, (39 - lat) * TH, TW, TH); mask[o] = base[o] > 1 ? 1 : 0;
  }
  const shore = signed(mask, cell);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const [lon, lat] = geo(X(i), X(j)), o = j * N + i; if (mask[o]) { base[o] = Math.max(base[o], 1.5); continue; }
    const s = bil((a, b) => sea[b * EW + a], (lon - ex) / er[0] - 0.5, (ey - lat) / Math.abs(er[1]) - 0.5, EW, EH);
    base[o] = Math.min(s, Math.max(shore[o], -0.3) * 90 - 1); // cerca de la costa la grilla de 115 m todavía marca tierra
  }

  // La grilla del mar trae marcas de los recorridos del barco: se suaviza un poco, sin tocar la costa.
  for (let pass = 0; pass < 5; pass++) for (const step of [1, N]) { const p = base.slice(); for (let o = 2 * N; o < N * N - 2 * N; o++) if (shore[o] < -0.12) base[o] = (p[o - 2 * step] + 4 * p[o - step] + 6 * p[o] + 4 * p[o + step] + p[o + 2 * step]) / 16; }

  mkdirSync(dir, { recursive: true });
  const it = await (await fetch(`https://earth-search.aws.element84.com/v1/collections/sentinel-2-c1-l2a/items/${SCENE}`)).json() as { properties: Record<string, string>; assets: Record<string, { href: string }> };
  const img = await (await fromUrl(it.assets.visual.href)).getImage(0), res = img.getResolution()[0], [ox, oy] = img.getOrigin(), P = (x: number, z: number) => { const [a, b] = utm(...geo(x, z), 33); return [(a - ox) / res, (oy - b) / res]; };
  const cs = [P(8, 8), P(-8, 8), P(8, -8), P(-8, -8)], x0 = Math.floor(Math.min(...cs.map((c) => c[0]))) - 3, x1 = Math.ceil(Math.max(...cs.map((c) => c[0]))) + 4, y0 = Math.floor(Math.min(...cs.map((c) => c[1]))) - 3, y1 = Math.ceil(Math.max(...cs.map((c) => c[1]))) + 4;
  const ras = (await img.readRasters({ window: [x0, y0, x1, y1], interleave: true, fillValue: 0 })) as unknown as Uint8Array, W = x1 - x0;
  const px = (x: number, z: number, k: number) => { const [a, b] = P(x, z); return bil((i, j) => ras[(j * W + i) * 3 + k], a - x0 - 0.5, b - y0 - 0.5, W, y1 - y0); };
  const rgb = Buffer.alloc(IMG * IMG * 3); for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) for (let k = 0; k < 3; k++) rgb[(j * IMG + i) * 3 + k] = Math.round(px(HALF - ((i + 0.5) * 16) / IMG, HALF - ((j + 0.5) * 16) / IMG, k));
  writeFileSync(join(dir, 'block.jpg'), await sharp(rgb, { raw: { width: IMG, height: IMG, channels: 3 } }).jpeg({ quality: 86, mozjpeg: true }).toBuffer());

  // Sciara del Fuoco: ancho (|z|) y largo (x) de cada pieza, en km. La forma del relleno viejo y de los huecos es un dibujo.
  const band = (z: number, half: number, soft: number) => 1 - smooth(half - soft, half + soft, Math.abs(z));
  const F = Array.from({ length: 5 }, () => new Float64Array(N * N)); let lost = 0, dry = 0, dep = 0, big = 0;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = j * N + i, x = X(i), z = X(j) - 0.2 * smooth(0, 1, x), b = base[o], wob = 0.07 * fbm(x * 3, z * 3);
    F[4][o] = b;
    // Los dos deslizamientos: uno casi todo bajo el agua, pegado a la costa, y otro más arriba en la ladera.
    const under = 36 * smooth(1.2, 1.5, x + wob) * (1 - smooth(1.75, 2.35, x + wob)) * band(z + wob, 0.36, 0.12), above = 32 * smooth(0.62, 0.8, x + wob) * (1 - smooth(1.3, 1.6, x)) * band(z - 0.12 + wob, 0.22, 0.1);
    const fan = 3 * smooth(3.2, 4.4, x) * (1 - smooth(6.2, 7.6, x)) * band(z, 0.9 + 0.12 * x, 0.45) * (1 + 0.5 * fbm(x * 4, z * 4));
    F[2][o] = b; F[3][o] = b - under - above + fan; lost += under + above; if (b > 0) dry += under + above; dep += fan;
    // El gran derrumbe: la cicatriz vacía y la ladera de antes.
    const half = 0.62 + 0.16 * Math.max(0, x), hole = 300 * smooth(0.05, 0.75, x + wob) * (1 - smooth(2.6, 4.6, x)) * band(z + wob, half, 0.2), fill = 210 * smooth(-0.45, 0.55, x) * (1 - smooth(1.6, 4.4, x)) * (1 - smooth(half * 0.35, half + 0.45, Math.abs(z)));
    F[1][o] = b - hole; F[0][o] = b + fill * (1 + 0.1 * fbm(x * 3, z * 3)); big += F[0][o] - F[1][o];
  }
  const save = async (src: (o: number) => number, name: string) => { const buf = Buffer.alloc(N * N * 3); for (let o = 0; o < N * N; o++) { const h = src(o) + OFF; buf[3 * o] = Math.floor(h / 256); buf[3 * o + 1] = Math.floor(h) % 256; buf[3 * o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; } const png = await sharp(buf, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer(); writeFileSync(join(dir, name), png); return Math.round(png.length / 1024); };
  const kb = [await save((o) => F[2][o], 'block.png')]; for (const k of [0, 1, 3, 4]) kb.push(await save((o) => { const d = Math.round((F[k][o] - F[2][o]) * 4) / 4; return Math.abs(d) < 0.3 ? 0 : d; }, `f${k}.png`));
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ center: [LON, LAT], halfKm: HALF, n: N, offset: OFF, base: 2, turn: 45, scene: { id: SCENE, date: String(it.properties.datetime).slice(0, 10) }, credit: 'Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). Copernicus Sentinel-2. Fondo del mar: EMODnet Bathymetry (Unión Europea).' }));
  // Recorridos dibujados sobre la Sciara: coladas de lava y nubes ardientes, que siguen un poco sobre el mar.
  const run = (n: number, spread: number, end: number, w: number, set: string) => Array.from({ length: n }, (_, k) => { const a = n > 1 ? (k / (n - 1)) * 2 - 1 : 0, p: number[][] = []; for (let x = 0.09; x < end; x += 0.04) p.push([+x.toFixed(3), +(0.2 * smooth(0, 1, x) + a * spread * smooth(0, 1.1, x) + 0.05 * noise(x * 2.2, k * 5.3) * smooth(0, 0.4, x)).toFixed(3)]); return { set, w, s0: 0, q: 3, p }; });
  writeFileSync(join(dir, 'flows.json'), JSON.stringify({ paths: [...run(3, 0.22, 1.3, 1, 'lava'), ...run(5, 0.34, 2.3, 1.8, 'ash')] }));
  const v = (cell * cell) / 1000; let mx = 0, mo = 0; for (let o = 0; o < N * N; o++) if (base[o] > mx) { mx = base[o]; mo = o; }
  console.log('2002: hueco', (lost * v * 1000).toFixed(1), 'millones m³, en tierra', (dry * v * 1000).toFixed(1), '| depósito', (dep * v * 1000).toFixed(1), '| gran derrumbe', (big * v).toFixed(2), 'km³ | cima', mx.toFixed(0), X(mo % N).toFixed(2), X(Math.floor(mo / N)).toFixed(2), '| fondo', base.reduce((p, q) => Math.min(p, q), 0).toFixed(0), '| centro', base[320 * N + 320].toFixed(0), '| KB', kb.join(' '));
}
void main();
