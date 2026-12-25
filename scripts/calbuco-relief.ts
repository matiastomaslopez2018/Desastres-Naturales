/*
 * Cráter de 2015 del Calbuco, en public/data/volcano/calbuco/. El relieve de Copernicus es anterior a la erupción: ahí se ve el glaciar de la cima, liso.
 * Correr después de volcano-block (que baja ese relieve):  npx tsx scripts/calbuco-relief.ts
 *   before.png  relieve medido, con el glaciar (recuadro central)
 *   block.png   el mismo relieve con el cráter que muestra la foto satelital. Su borde sale de la foto; la profundidad (unos 170 m) es un dibujo.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'calbuco'), HALF = 40;
const sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const h1 = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = sm(0, 1, x - i), v = sm(0, 1, y - j); return (h1(i, j) * (1 - u) + h1(i + 1, j) * u) * (1 - v) + (h1(i, j + 1) * (1 - u) + h1(i + 1, j + 1) * u) * v - 0.5; };

async function main() {
  const meta = JSON.parse(readFileSync(join(dir, 'block.json'), 'utf8')); if (meta.before) throw new Error('El cráter ya está tallado: volvé a correr volcano-block.');
  const { data, info } = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true }), n = info.width, mid = (n - 1) / 2, cell = 16 / (n - 1);
  const h = Float64Array.from({ length: n * n }, (_, k) => data[3 * k] * 256 + data[3 * k + 1] + data[3 * k + 2] / 256), w = 2 * HALF + 1, b = new Float64Array(w * w);
  for (let j = -HALF; j <= HALF; j++) for (let i = -HALF; i <= HALF; i++) {
    const k = (mid + j) * n + mid + i, x = -i * cell, z = -j * cell, a = Math.atan2(z, x); b[(j + HALF) * w + i + HALF] = h[k];
    const r = Math.hypot(x / 0.165, z / 0.2) * (1 + 0.16 * noise(a * 1.6 + 9, 3)), bowl = 1722 + 168 * sm(0.32, 1.02, r) + 14 * noise(x * 40, z * 40);
    // Alrededor del cráter se perdió la capa de hielo: el borde queda unos metros más bajo.
    h[k] = Math.min(h[k] - 22 * (1 - sm(1, 2.1, r)), r < 1.25 ? bowl + 260 * Math.max(0, r - 1) : Infinity);
  }
  const png = (d: Float64Array, s: number) => { const o = Buffer.alloc(3 * d.length); d.forEach((v, k) => { o[3 * k] = v >> 8; o[3 * k + 1] = v & 255; o[3 * k + 2] = Math.floor((v % 1) * 256); }); return sharp(o, { raw: { width: s, height: s, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer(); };
  writeFileSync(join(dir, 'before.png'), await png(b, w)); writeFileSync(join(dir, 'block.png'), await png(h, n));
  writeFileSync(join(dir, 'block.json'), JSON.stringify({ ...meta, before: { half: HALF, date: '2011/2015', drawn: 'cráter de 2015' } }));
  console.log('cráter', Math.round(h[mid * n + mid]), 'm en el centro');
}
void main();
