/*
 * Hunga (Tonga): volcán submarino. Relieve de antes y de después del 15 de enero de 2022, medido con barcos (Mackay, 2022, NIWA, CC-BY 4.0,
 * doi 10.5281/zenodo.7456324, grilla de 50 m). El bloque está girado: x va hacia el SUR y z hacia el OESTE, así el corte va de sur a norte y pasa por el cono de 2015 y por la caldera.
 * En public/data/volcano/hunga/:
 *   block.png   después de la erupción (barcos, abril a septiembre de 2022). Donde el mapa no tiene datos, junto a las islas, está completado; las islas usan su altura de antes y el contorno de la foto de 2026
 *   f0.png      diferencia con el relieve de antes (barcos, 2015 y 2016, y la isla de 2015)      f1, f3, f4  sin diferencia
 *   block.jpg   25 de junio de 2026      photo2.jpg  28 de noviembre de 2021, antes de la erupción
 *   flows.json  caminos de las corrientes por el fondo del mar: siguen la pendiente medida
 *   npx tsx scripts/hunga-relief.ts <carpeta con los dos .tif de Zenodo>
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromFile, fromUrl } from 'geotiff';

const HALF = 8, N = 641, IMG = 2048, OFF = 3000, CE = 668050, CN = 7726350, cell = (2 * HALF) / (N - 1);
const PHOTOS = [['S2B_1KFT_20260625_0_L2A', 'block.jpg'], ['S2B_1KFT_20211128_0_L2A', 'photo2.jpg']];
const src = process.argv[2]!, dir = join(process.cwd(), 'public', 'data', 'volcano', 'hunga');
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const X = (i: number) => HALF - i * cell;
/** De ejes del bloque (km) a UTM 1S: x = sur, z = oeste. */
const E = (z: number) => CE - z * 1000, Nn = (x: number) => CN - x * 1000;
const good = (v: number) => v > -9000 && v < 9000;

async function dem(file: string) {
  const im = await (await fromFile(join(src, file))).getImage(), [x0, , , y1] = im.getBoundingBox(), w = im.getWidth(), h = im.getHeight(), d = (await im.readRasters())[0] as Float32Array;
  return (x: number, z: number) => { const c = (E(z) - x0!) / 50 - 0.5, r = (y1! - Nn(x)) / 50 - 0.5, i = Math.floor(c), j = Math.floor(r), u = c - i, v = r - j; if (i < 0 || j < 0 || i >= w - 1 || j >= h - 1) return NaN; const q = [d[j * w + i]!, d[j * w + i + 1]!, d[j * w + w + i]!, d[j * w + w + i + 1]!]; return q.every(good) ? (q[0]! * (1 - u) + q[1]! * u) * (1 - v) + (q[2]! * (1 - u) + q[3]! * u) * v : NaN; };
}
type Item = { properties: { datetime: string }; assets: Record<string, { href: string }> };
const item = async (id: string) => (await (await fetch(`https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/${id}`)).json()) as Item;
/** Lee una ventana de la escena y devuelve un muestreador en ejes del bloque. */
async function band(href: string, m: number, ch: number, near: boolean) {
  const im = await (await fromUrl(href)).getImage(0), [ox, oy] = im.getOrigin(), x0 = Math.floor((CE - 8200 - ox!) / m), y0 = Math.floor((oy! - CN - 8200) / m), w = Math.ceil(16400 / m) + 2, v = (await im.readRasters({ window: [x0, y0, x0 + w, y0 + w], interleave: true, fillValue: 0 })) as unknown as Uint8Array;
  return (x: number, z: number, k = 0) => { const c = (E(z) - ox!) / m - 0.5 - x0, r = (oy! - Nn(x)) / m - 0.5 - y0; if (near) return v[(Math.round(r) * w + Math.round(c)) * ch + k]!; const i = Math.floor(c), j = Math.floor(r), s = c - i, t = r - j, g = (p: number, q: number) => v[((j + q) * w + i + p) * ch + k]!; return (g(0, 0) * (1 - s) + g(1, 0) * s) * (1 - t) + (g(0, 1) * (1 - s) + g(1, 1) * s) * t; };
}
/** Tierra firme según el color de la foto: marrón o verde contra agua gris o azul. Se descartan manchas chicas. (La clasificación automática de la escena no sirve: sigue marcando islas que ya no están.) */
async function land(it: Item, dark: boolean) {
  const v = await band(it.assets.visual!.href, 10, 3, false), a = new Float64Array(N * N), m = new Uint8Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const x = X(i), z = X(j), r = v(x, z, 0), g = v(x, z, 1), b = v(x, z, 2); if (Math.hypot(x, z) < 4 && x < -0.2) a[j * N + i] = dark ? +((r > 42 && r > b * 0.98) || (z < 0 && r > 95)) : +(Math.max(r, g) > b + 3 && r < 200); }
  const s = blur(a, 0.9); for (let o = 0; o < N * N; o++) m[o] = +(s[o]! > 0.5);
  const seen = new Uint8Array(N * N); for (let o = 0; o < N * N; o++) if (m[o] && !seen[o]) { const st = [o], all: number[] = []; seen[o] = 1; while (st.length) { const p = st.pop()!; all.push(p); for (const q of [p - 1, p + 1, p - N, p + N]) if (m[q] && !seen[q]) { seen[q] = 1; st.push(q); } } if (all.length < (dark ? 8 : 60)) all.forEach((p) => { m[p] = 0; }); }
  return m;
}
function dist(m: Uint8Array) {
  const d = new Float64Array(N * N).map((_, o) => (m[o] ? 1e9 : 0)), at = (i: number, j: number) => (i < 0 || j < 0 || i >= N || j >= N ? 1e9 : d[j * N + i]!);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = j * N + i; d[o] = Math.min(d[o]!, at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.414, at(i + 1, j - 1) + 1.414); }
  for (let j = N - 1; j >= 0; j--) for (let i = N - 1; i >= 0; i--) { const o = j * N + i; d[o] = Math.min(d[o]!, at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.414, at(i - 1, j + 1) + 1.414); }
  return d.map((v) => v * cell);
}
const blur = (a: Float64Array, s: number) => { const R = Math.ceil(s * 2.5), k = Array.from({ length: 2 * R + 1 }, (_, i) => Math.exp(-((i - R) ** 2) / (2 * s * s))), run = (b: Float64Array, dx: number, dy: number) => { const o = new Float64Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let t = 0, w = 0; for (let q = -R; q <= R; q++) { const ii = i + q * dx, jj = j + q * dy; if (ii < 0 || jj < 0 || ii >= N || jj >= N) continue; t += b[jj * N + ii]! * k[q + R]!; w += k[q + R]!; } o[j * N + i] = t / w; } return o; }; return run(run(a, 1, 0), 0, 1); };

async function main() {
  mkdirSync(dir, { recursive: true });
  const pre = await dem('HTHH2022_pre_eruption_DEM.tif'), post = await dem('HTHH2022_post_eruption_DEM.tif'), its = await Promise.all(PHOTOS.map(([id]) => item(id!)));
  const now = await land(its[0]!, true), old = await land(its[1]!, false), dn = dist(now), od = dist(old);
  const B = new Float64Array(N * N); let A = new Float64Array(N * N); const hole: number[] = [];
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const o = j * N + i; A[o] = pre(X(i), X(j)); B[o] = post(X(i), X(j)); if (!good(B[o]!) && !now[o]) hole.push(o); }
  const h0 = A.slice();
  // Antes: el contorno de la isla sale de la foto; la altura, del mapa.
  A = blur(A, 1.2); for (let o = 0; o < N * N; o++) A[o] = old[o] ? Math.max(1.5, h0[o]!) * smooth(-0.03, 0.05, od[o]!) + 0.8 : Math.min(-1.2, A[o]!);
  // Después: las islas que quedan, y el fondo sin datos, completado de forma suave entre lo medido y la costa.
  for (let o = 0; o < N * N; o++) if (now[o]) B[o] = Math.max(3, h0[o]!) * smooth(-0.02, 0.07, dn[o]!) + 0.8;
  for (const o of hole) B[o] = -40; for (let t = 0; t < 1500; t++) for (const o of hole) { const i = o % N, j = (o / N) | 0, q = [i ? o - 1 : o, i < N - 1 ? o + 1 : o, j ? o - N : o, j < N - 1 ? o + N : o]; B[o] = (B[q[0]!]! + B[q[1]!]! + B[q[2]!]! + B[q[3]!]!) / 4; }
  const s = blur(B, 1.6), s2 = blur(B, 2.8); for (let o = 0; o < N * N; o++) if (!now[o]) { const k = smooth(-60, -260, B[o]!) * (1 - smooth(2.6, 3.4, Math.hypot(X(o % N), X((o / N) | 0)))); B[o] = Math.min(-1.2, s[o]! * (1 - k) + s2[o]! * k); }
  const save = async (f: (o: number) => number, name: string) => { const buf = Buffer.alloc(N * N * 3); for (let o = 0; o < N * N; o++) { const h = f(o) + OFF; buf[3 * o] = Math.floor(h / 256); buf[3 * o + 1] = Math.floor(h) % 256; buf[3 * o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; } const png = await sharp(buf, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer(); writeFileSync(join(dir, name), png); return Math.round(png.length / 1024); };
  const q4 = (v: number) => Math.round(v * 4) / 4, kb = [await save((o) => q4(B[o]!), 'block.png')]; for (const k of [0, 1, 3, 4]) kb.push(await save((o) => (k === 0 ? q4(A[o]!) - q4(B[o]!) : 0), `f${k}.png`));
  for (const [k, [, name]] of PHOTOS.entries()) {
    const v = await band(its[k]!.assets.visual!.href, 10, 3, false), rgb = Buffer.alloc(IMG * IMG * 3);
    for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) for (let c = 0; c < 3; c++) rgb[(j * IMG + i) * 3 + c] = Math.round(v(HALF - ((i + 0.5) * 16) / IMG, HALF - ((j + 0.5) * 16) / IMG, c));
    writeFileSync(join(dir, name!), await sharp(rgb, { raw: { width: IMG, height: IMG, channels: 3 } }).jpeg({ quality: 82, mozjpeg: true }).toBuffer());
  }
  // Corrientes de ceniza y roca por el fondo: bajan desde el borde de la caldera por la pendiente medida.
  const S = blur(B, 6), hs = (x: number, z: number) => S[Math.max(0, Math.min(N - 1, Math.round((8 - z) / cell))) * N + Math.max(0, Math.min(N - 1, Math.round((8 - x) / cell)))]!;
  const paths = Array.from({ length: 22 }, (_, k) => { const a = (k / 22) * 2 * Math.PI; let r = 1.6, best = 1.6; for (; r < 3.6; r += 0.05) if (hs(Math.sin(a) * r, Math.cos(a) * r) > hs(Math.sin(a) * best, Math.cos(a) * best)) best = r; let x = Math.sin(a) * best, z = Math.cos(a) * best, vx = Math.sin(a), vz = Math.cos(a); const p = [[+x.toFixed(3), +z.toFixed(3)]]; for (let t = 0; t < 400 && Math.max(Math.abs(x), Math.abs(z)) < 7.95; t++) { const gx = hs(x - 0.1, z) - hs(x + 0.1, z), gz = hs(x, z - 0.1) - hs(x, z + 0.1), g = Math.hypot(gx, gz) || 1; vx = vx * 0.86 + 0.14 * (gx / g) + 0.02 * Math.sin(a); vz = vz * 0.86 + 0.14 * (gz / g) + 0.02 * Math.cos(a); const l = Math.hypot(vx, vz) || 1; vx /= l; vz /= l; x += vx * 0.05; z += vz * 0.05; p.push([+x.toFixed(3), +z.toFixed(3)]); } return { set: 'deep', w: 4.6, s0: 0, q: 3, p }; });
  writeFileSync(join(dir, 'flows.json'), JSON.stringify({ paths }));
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ center: [-175.3874, -20.5559], halfKm: HALF, n: N, offset: OFF, base: 0, scene: { id: PHOTOS[0]![0], date: its[0]!.properties.datetime.slice(0, 10) }, scene2: { id: PHOTOS[1]![0], date: its[1]!.properties.datetime.slice(0, 10) }, credit: 'Fondo del mar: Mackay (2022), NIWA–Nippon Foundation TESMaP, CC-BY 4.0, doi 10.5281/zenodo.7456324. Copernicus Sentinel-2.' }));
  const vol = B.reduce((t, b, o) => t + (Math.hypot(X(o % N), X((o / N) | 0)) < 3.2 ? A[o]! - b : 0), 0) * cell * cell / 1000, ext = (a: Float64Array, f: (...n: number[]) => number) => a.reduce((p, q, o) => (Math.hypot(X(o % N), X((o / N) | 0)) < 2 ? f(p, q) : p), 0).toFixed(0);
  const ext4 = (a: Float64Array) => a.reduce((p, q) => Math.max(p, q), 0).toFixed(0);
  console.log('tierra km²: antes', (old.reduce((t, v) => t + v, 0) * cell * cell).toFixed(2), 'hoy', (now.reduce((t, v) => t + v, 0) * cell * cell).toFixed(2), '| fondo en la caldera: antes', ext(A, Math.min), 'después', ext(B, Math.min), '| cima: antes', ext4(A), 'hoy', ext4(B), '| falta', vol.toFixed(2), 'km³ | sin datos', hole.length, '| KB', kb.join(' '));
}
void main();
