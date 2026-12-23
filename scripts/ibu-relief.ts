/*
 * Ibu: el cráter vacío de antes de 1998 y el domo de 2026, para el modelo 3D con `dome`.
 *   npx tsx scripts/volcano-block.ts ibu S2B_T52NCG_20260827T015544_L2A --centro=127.63296,1.49432 --giro=180
 *   npx tsx scripts/ibu-relief.ts
 * El relieve satelital es de 2010 a 2014, con el domo a medio crecer. A partir de él se DIBUJAN:
 *   - block.png: el domo de hoy, donde la foto muestra lava. La cima queda a la altura del borde del cráter, como en noviembre de 2022 (Saepuloh y otros, 2024),
 *     y lo que se suma es del orden de lo que pudo salir desde 2012 al ritmo que dan los dos trabajos publicados.
 *   - before.png: el cráter interior vacío: 0,716 km² y unos 0,059 km³ por debajo de su borde (mismo trabajo). La forma del fondo no está medida.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const N = 641, HALF = 8, cell = (2 * HALF) / (N - 1), M = (N - 1) / 2, B = 100, dir = join(process.cwd(), 'public', 'data', 'volcano', 'ibu');
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v - 0.5; };
const blur = (a: Float64Array, s: number) => {
  const R = Math.ceil(s * 2.5), k = Array.from({ length: 2 * R + 1 }, (_, i) => Math.exp(-((i - R) ** 2) / (2 * s * s))), sum = k.reduce((p, q) => p + q, 0), cl = (v: number) => Math.max(0, Math.min(N - 1, v)); let b = a;
  for (const h of [true, false]) { const o = new Float64Array(N * N); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { let t = 0; for (let d = -R; d <= R; d++) t += k[d + R]! * (h ? b[j * N + cl(i + d)]! : b[cl(j + d) * N + i]!); o[j * N + i] = t / sum; } b = o; }
  return b;
};

async function main() {
  const path = join(dir, 'block.json'), meta = JSON.parse(readFileSync(path, 'utf8')) as { before?: unknown }; if (meta.before) throw new Error('block.png ya está dibujado: correr antes volcano-block');
  const raw = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer(), H = Float64Array.from({ length: N * N }, (_, o) => raw[3 * o]! * 256 + raw[3 * o + 1]! + raw[3 * o + 2]! / 256);
  const pic = await sharp(join(dir, 'block.jpg')).resize(N, N).removeAlpha().raw().toBuffer();
  // Lava de la foto: lo gris y claro que toca el centro.
  const grey = (o: number) => { const [r, g, b] = [pic[3 * o]!, pic[3 * o + 1]!, pic[3 * o + 2]!]; return r + g + b > 330 && g - (r + b) / 2 < 14; }, mask = new Float64Array(N * N), todo = [M * N + M]; mask[todo[0]!] = 1;
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const o = (M + j) * N + M + i; if (!mask[o]) { mask[o] = 1; todo.push(o); } }
  while (todo.length) { const o = todo.pop()!; for (const q of [o - 1, o + 1, o - N, o + N]) if (!mask[q] && grey(q) && Math.hypot((q % N) - M, Math.floor(q / N) - M) * cell < 2.6) { mask[q] = 1; todo.push(q); } }
  const on = blur(mask, 1.6), soft = blur(H, 5), now = H.slice(), was = H.slice(), km2 = cell * cell; let area = 0, deep = 0, inner = 0, more = 0;
  const RIM = 1200, cx = 0.165, cz = 0.12, R0 = 0.478, DEEP = Number(process.argv[2] ?? 143);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = j * N + i, x = HALF - i * cell, z = HALF - j * cell, r = Math.hypot(x, z), n = noise(x * 9, z * 9) + 0.6 * noise(x * 21, z * 21), w = smooth(0.25, 0.95, on[o]!); area += mask[o]! * km2;
    if (w > 0) { now[o] = H[o]! + w * (0.6 * Math.max(0, soft[o]! - H[o]!) + 5 + 8 * n + 64 * Math.exp(-((r / 0.36) ** 2)) - 18 * (1 - smooth(0.02, 0.07, r))); }
    more += (now[o]! - H[o]!) / 1000 * km2;
    const q = Math.hypot(x - cx, z - cz) + 0.03 * noise(x * 4 + 9, z * 4); if (q < R0 + 0.06) { const f = RIM - DEEP * (1 - smooth(0.24, R0, q)) + 5 * n; if (q < R0) { inner += km2; deep += Math.max(0, RIM - f) / 1000 * km2; } was[o] = Math.min(H[o]!, f + 400 * smooth(R0 - 0.01, R0 + 0.06, q)); }
    if (w > 0 && r > 0.6) was[o] = Math.min(was[o]!, H[o]! - 5 * w);
  }
  const png = async (n: number, at: (i: number, j: number) => number, name: string) => { const b = Buffer.alloc(n * n * 3); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = at(i, j), o = 3 * (j * n + i); b[o] = Math.floor(v / 256); b[o + 1] = Math.floor(v) % 256; b[o + 2] = Math.floor((v - Math.floor(v)) * 4) * 64; } writeFileSync(join(dir, name), await sharp(b, { raw: { width: n, height: n, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer()); };
  await png(N, (i, j) => now[j * N + i]!, 'block.png'); await png(2 * B + 1, (i, j) => was[(M - B + j) * N + M - B + i]!, 'before.png');
  writeFileSync(path, JSON.stringify({ ...meta, before: { half: B, drawn: 'cráter interior vacío, antes de 1998' } }));
  console.log(`lava en la foto ${area.toFixed(2)} km² | cráter interior ${inner.toFixed(3)} km², ${deep.toFixed(4)} km³ | sumado al relieve ${more.toFixed(3)} km³ | centro ${H[M * N + M]!.toFixed(0)} -> ${was[M * N + M]!.toFixed(0)} / ${now[M * N + M]!.toFixed(0)}`);
}
void main();
