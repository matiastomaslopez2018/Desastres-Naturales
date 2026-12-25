/*
 * Lewotobi: agrega el fondo del mar y el cráter de 2024 al relieve que arma volcano-block, para el modelo 3D con `frames`.
 *   npx tsx scripts/volcano-block.ts lewotobi S2A_T51LVL_20260926T020726_L2A --centro=122.7673,-8.5373 --giro=137
 *   npx tsx scripts/lewotobi-relief.ts <carpeta de trabajo>
 *   - Mar: GMRT (Ryan y otros, 2009). Pegado a la costa, donde ese mapa se mezcla con la tierra, se baja en pocas celdas.
 *   - Cráter: el relieve satelital es anterior a noviembre de 2024. Se talla un DIBUJO con el contorno de la foto (unos 90.000 m², alargado y con
 *     una rajadura hacia el noroeste; Andreastuti y otros, 2025). La hondura no está medida.
 *   - f0, f1, f3 y f4: sin diferencia con hoy.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const HALF = 8, N = 641, OFF = 3000, cell = (2 * HALF) / (N - 1), dir = join(process.cwd(), 'public', 'data', 'volcano', 'lewotobi'), src = process.argv[2]!;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const blur = (a: Float64Array, s: number) => {
  const R = Math.ceil(s * 2.5), k = Array.from({ length: 2 * R + 1 }, (_, i) => Math.exp(-((i - R) ** 2) / (2 * s * s))), sum = k.reduce((p, q) => p + q, 0), cl = (v: number) => Math.max(0, Math.min(N - 1, v));
  let b = a;
  for (const h of [true, false]) { const o = new Float64Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let t = 0; for (let d = -R; d <= R; d++) t += k[d + R]! * (h ? b[j * N + cl(i + d)]! : b[cl(j + d) * N + i]!); o[j * N + i] = t / sum; } b = o; }
  return b;
};

async function main() {
  const meta = JSON.parse(readFileSync(join(dir, 'block.json'), 'utf8')) as { center: [number, number]; turn: number; offset?: number; credit: string };
  if (meta.offset) throw new Error('block.png ya tiene el mar: correr antes volcano-block');
  const raw = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer(), B = new Float64Array(N * N), wet = new Float64Array(N * N);
  const tmp = join(src, 'gmrt.asc'); if (!existsSync(tmp)) writeFileSync(tmp, await (await fetch('https://www.gmrt.org/services/GridServer?west=122.62&east=122.92&south=-8.69&north=-8.39&format=esriascii&resolution=max&layer=topo')).text());
  const L = readFileSync(tmp, 'utf8').trim().split(/\r?\n/), H = Object.fromEntries(L.slice(0, 6).map((l) => { const [k, v] = l.trim().split(/\s+/); return [k!.toLowerCase(), Number(v)]; })) as Record<string, number>;
  const sea = L.slice(6).map((l) => l.trim().split(/\s+/).map(Number)), SW = sea[0]!.length, SH = sea.length, t = (meta.turn * Math.PI) / 180, [lon0, lat0] = meta.center, kx = 111.32 * Math.cos((lat0 * Math.PI) / 180);
  const deepAt = (a: number, b: number) => { const v = sea[Math.max(0, Math.min(SH - 1, b))]![Math.max(0, Math.min(SW - 1, a))]!; return v > 0 || v < -3000 ? 0 : v; };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = j * N + i, x = HALF - i * cell, z = HALF - j * cell, h = raw[3 * o]! * 256 + raw[3 * o + 1]! + raw[3 * o + 2]! / 256;
    const lon = lon0 + (-x * Math.sin(t) - z * Math.cos(t)) / kx, lat = lat0 + (-x * Math.cos(t) + z * Math.sin(t)) / 110.6;
    const a = (lon - H.xllcorner!) / H.cellsize! - 0.5, b = SH - (lat - H.yllcorner!) / H.cellsize! - 0.5, p = Math.floor(a), q = Math.floor(b), u = a - p, v = b - q;
    wet[o] = h > 0.6 ? 0 : Math.min(-1, (deepAt(p, q) * (1 - u) + deepAt(p + 1, q) * u) * (1 - v) + (deepAt(p, q + 1) * (1 - u) + deepAt(p + 1, q + 1) * u) * v);
    // Cráter alargado y rajadura hacia +x (noroeste).
    let g = Math.min(h, 1418 + (h - 1418) * smooth(0.55, 1, Math.hypot(x / 0.205, (z - 0.01) / 0.15)));
    const along = smooth(0.1, 0.16, x) * (1 - smooth(0.4, 0.52, x)), wall = smooth(0.03, 0.085, Math.abs(z + 0.03 + 0.02 * Math.sin(x * 14)));
    if (along > 0) { const c = along * (1 - wall); g = Math.min(g, h * (1 - c) + Math.min(h - 55, 1420 - 90 * Math.max(0, Math.min(1, x - 0.1))) * c); }
    B[o] = g;
  }
  const near = blur(Float64Array.from(B, (v) => +(v > 0.6)), 3), soft = blur(wet, 2);
  for (let o = 0; o < N * N; o++) B[o] = B[o]! > 0.6 ? Math.max(1.5, B[o]!) : Math.min(-1.2, soft[o]! * (1 - smooth(0.1, 0.5, near[o]!)) - 1.2, -1.2 - 30 * (1 - smooth(0, 0.42, near[o]!)));
  const save = async (f: (o: number) => number, name: string) => {
    const b = Buffer.alloc(N * N * 3); for (let o = 0; o < N * N; o++) { const v = f(o) + OFF; b[3 * o] = Math.floor(v / 256); b[3 * o + 1] = Math.floor(v) % 256; b[3 * o + 2] = Math.floor((v - Math.floor(v)) * 4) * 64; }
    writeFileSync(join(dir, name), await sharp(b, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer());
  };
  await save((o) => Math.round(B[o]! * 4) / 4, 'block.png'); for (const k of [0, 1, 3, 4]) await save(() => 0, `f${k}.png`);
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ ...meta, offset: OFF, base: 2, credit: `${meta.credit} Fondo del mar: GMRT (Ryan y otros, 2009).` }));
  console.log('cima', B.reduce((p, q) => Math.max(p, q), 0), 'fondo', B.reduce((p, q) => Math.min(p, q), 0));
}
void main();
