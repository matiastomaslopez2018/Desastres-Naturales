/*
 * Volcán de Fuego: el material suelto que se apoyaba arriba de la barranca Las Lajas antes del 3 de junio de 2018, en public/data/volcano/fuego/.
 * Correr después de volcano-block y de volcano-flows (juego ash):  npx tsx scripts/fuego-relief.ts
 *   block.png   relieve medido, sin cambios
 *   before.png  el mismo relieve (recuadro central) con esa carga encima. Es un dibujo: se sabe dónde estaba, no qué forma tenía.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'fuego'), HALF = 80, THICK = 48, WIDE = 0.12;
const sm = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

async function main() {
  const { data, info } = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true }), n = info.width, mid = (n - 1) / 2, cell = 16 / (n - 1), w = 2 * HALF + 1;
  // El eje es el primer tramo del cauce principal de Las Lajas.
  const path = (JSON.parse(readFileSync(join(dir, 'flows.json'), 'utf8')) as { paths: { set?: string; p: [number, number][] }[] }).paths.filter((p) => p.set === 'ash').sort((a, b) => b.p.length - a.p.length)[0].p;
  const s = [0]; for (let i = 1; i < path.length; i++) s.push(s[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  const o = Buffer.alloc(3 * w * w); let vol = 0;
  for (let j = -HALF; j <= HALF; j++) for (let i = -HALF; i <= HALF; i++) {
    const k = (mid + j) * n + mid + i, x = -i * cell, z = -j * cell; let add = 0;
    path.forEach((p, q) => { if (s[q] < 1.7) add = Math.max(add, THICK * sm(0, 0.35, s[q]) * (1 - sm(0.8, 1.65, s[q])) * Math.exp(-(((x - p[0]) ** 2 + (z - p[1]) ** 2) / (WIDE * WIDE)))); });
    const v = data[3 * k] * 256 + data[3 * k + 1] + data[3 * k + 2] / 256 + add, m = ((j + HALF) * w + i + HALF) * 3; vol += add * cell * cell * 1e-3 * 1e3;
    o[m] = v >> 8; o[m + 1] = v & 255; o[m + 2] = Math.floor((v % 1) * 256);
  }
  await sharp(o, { raw: { width: w, height: w, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, 'before.png'));
  const meta = JSON.parse(readFileSync(join(dir, 'block.json'), 'utf8')); writeFileSync(join(dir, 'block.json'), JSON.stringify({ ...meta, before: { half: HALF, drawn: 'material suelto antes del 3 de junio de 2018' } }));
  console.log('millones de m³ dibujados:', vol.toFixed(1));
}
void main();
