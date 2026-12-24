/*
 * Ebeko: dibuja el cráter Korbut, que nació en 2018 y no está en el relieve de satélite (Copernicus DEM, 2010 a 2014), sobre la grilla de volcano-block.ts
 * (hay que correr ese antes, con --centro y --giro). En public/data/volcano/ebeko/:
 *   before.png  el relieve de satélite, sin el cráter nuevo
 *   block.png   lo mismo, con el cráter dibujado y el lago del cráter Central a nivel
 * Medidas: altura de los bordes (sur 1.090 m, oeste 1.102, norte 1.105, este 1.115) del vuelo de dron de julio de 2019 (Walter y otros, 2020); boca de 230 × 205 m
 * y 85 m de hondo hasta el agua, de septiembre de 2021 y enero de 2022 (Kotenko y Kotenko, 2022). A las alturas del dron se les restan 14 m, la
 * diferencia entre los dos relieves en el punto más alto. La ladera de afuera es un dibujo, con 30° de pendiente.
 *   npx tsx scripts/ebeko-relief.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'ebeko'), meta = JSON.parse(readFileSync(join(dir, 'block.json'), 'utf8')) as { halfKm: number; n: number; relief?: string };
const N = meta.n, HALF = meta.halfKm, cell = (2 * HALF) / (N - 1), OFF = 14, LAKE = { x: -0.3, z: 0.015, rx: 0.085, rz: 0.07 };
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
async function main() {
  if (meta.relief) throw new Error('block.png ya tiene el cráter: correr antes volcano-block.ts');
  const { data, info } = await sharp(join(dir, 'block.png')).raw().toBuffer({ resolveWithObject: true }), old = Float64Array.from({ length: N * N }, (_, k) => data[k * info.channels]! * 256 + data[k * info.channels + 1]! + data[k * info.channels + 2]! / 256);
  const now = old.slice(); let made = 0, low = Infinity;
  const at = (k: number) => [HALF - (k % N) * cell, HALF - Math.floor(k / N) * cell] as const; // x al norte, z al este
  for (let k = 0; k < N * N; k++) { const [x, z] = at(k); if (Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz) < 0.8) low = Math.min(low, old[k]!); }
  for (let k = 0; k < N * N; k++) {
    const [x, z] = at(k), r = Math.hypot(x, z); if (r > 0.6) continue;
    const c = r ? x / r : 0, s = r ? z / r : 0, side = (z > 0 ? 1115 : 1102) * s * s + (x > 0 ? 1105 : 1090) * c * c - OFF, a = 1 / Math.hypot(c / 0.1025, s / 0.115);
    const out = side - (r - a) * 1000 * Math.tan(Math.PI / 6), t = r / a, floor = 1090 - OFF - 90, inn = floor + (side - floor) * smooth(0.3, 1.02, t);
    now[k] = t < 1 ? inn : Math.max(old[k]!, out); made += Math.max(0, now[k]! - old[k]!) * cell * cell * 1e-3;
    const l = Math.hypot((x - LAKE.x) / LAKE.rx, (z - LAKE.z) / LAKE.rz); if (l < 1.25) now[k] = low + (now[k]! - low) * smooth(0.95, 1.25, l);
  }
  const row = (q: Float64Array) => Array.from({ length: 41 }, (_, i) => Math.round(q[320 * N + 312 + i]!)).join(' '), far = Array.from({ length: 17 }, (_, i) => Math.round(now[320 * N + i * 40]!)).join(' '), side = Array.from({ length: 17 }, (_, i) => Math.round(now[i * 40 * N + 320]!)).join(' ');
  console.log(`material nuevo ${made.toFixed(4)} km³; lago a ${low.toFixed(0)} m\nx de 0,2 a −0,8 (norte a sur)\n${row(old)}\n${row(now)}\nx de 8 a −8 (norte a sur)\n${far}\nz de 8 a −8 (este a oeste)\n${side}`);
  const save = (q: Float64Array, name: string) => { const b = Buffer.alloc(N * N * 3); q.forEach((h, k) => { b[3 * k] = Math.floor(h / 256); b[3 * k + 1] = Math.floor(h) % 256; b[3 * k + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }); return sharp(b, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name)); };
  await save(old, 'before.png'); await save(now, 'block.png'); writeFileSync(join(dir, 'block.json'), JSON.stringify({ ...meta, before: { half: (N - 1) / 2 }, relief: 'dibujo' }));
}
void main();
