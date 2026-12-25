/*
 * Cumbre del Merapi en tres momentos, sobre la grilla de volcano-block.ts (hay que correr ese antes, con --centro):
 *   before.png  la cumbre antes de 2010 (el relieve Copernicus, que en la cima no trae el cráter de 2010)
 *   pit.png     el cráter que dejó la erupción de 2010
 *   block.png   hoy: el cráter con el domo adentro
 * El cráter y el domo NO son mediciones: son un dibujo con las medidas publicadas. Herradura de unos 500 m de ancho y 200 m de profundidad, abierta
 * al sudeste (Darmawan y otros, 2018; Gremion y otros, 2022), con un domo en el medio y 146 m de pared al nordeste (Darmawan y otros, 2018).
 *   npx tsx scripts/merapi-relief.ts
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'merapi'), H = 100;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return 2 * (s - Math.floor(s)) - 1; };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
/** Rumbo hacia el que se abre la herradura, según la foto de 2026 (0 = norte, 90 = este). */
const OPEN = (158 * Math.PI) / 180;

async function main() {
  const file = join(dir, 'block.json'), meta = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown> & { n: number; halfKm: number; pit?: unknown };
  const n = meta.n, m = (n - 1) / 2, cell = (2 * meta.halfKm) / (n - 1), w = 2 * H + 1;
  if (meta.pit && existsSync(join(dir, 'pit.png'))) throw new Error('Ya está tallado: correr volcano-block.ts primero.');
  const { data } = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const old = new Float64Array(w * w), pit = new Float64Array(w * w), out = Buffer.from(data); let lost = 0, dome = 0, deep = 0;
  const put = (buf: Buffer, o: number, h: number) => { buf[o] = Math.floor(h / 256); buf[o + 1] = Math.floor(h) % 256; buf[o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; };
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) {
    const k = ((j + m - H) * n + i + m - H) * 3, now = data[k] * 256 + data[k + 1] + data[k + 2] / 256, e = (i - H) * cell, z = (H - j) * cell, o = j * w + i;
    const u = e * Math.sin(OPEN) + z * Math.cos(OPEN), v = e * Math.cos(OPEN) - z * Math.sin(OPEN), wob = 0.018 * noise(e * 9 + 3, z * 9);
    // Media anchura: 250 m en el cráter y una garganta que se angosta cuesta abajo.
    const half = 0.235 - 0.165 * smooth(0.12, 0.75, u) + wob, side = u < 0 ? Math.hypot(u, v) - half : Math.abs(v) - half;
    const floor = 2700 - 430 * Math.max(0, u - 0.12) - 180 * Math.max(0, u - 0.6) + 5 * noise(e * 20, z * 20), wall = floor + Math.max(0, side) * 1000 * 2.4 + Math.max(0, u - 1.05) * 1500;
    old[o] = now; pit[o] = Math.min(now, wall); lost += ((now - pit[o]) * cell * cell) / 1000; if (now - pit[o] > deep) deep = now - pit[o];
    // Domo: meseta de bloques en el medio del cráter, con el borde empinado y un poco corrido hacia la abertura.
    const q = Math.hypot((u - 0.03) / 0.215, v / 0.17) + 0.10 * noise(e * 14 + 9, z * 14), h = 2700 + (108 + 9 * noise(e * 26, z * 26 + 4)) * (1 - smooth(0.62, 1.12, q)), fill = 2745 - 300 * Math.max(0, u - 0.05) - 110 * smooth(0.08, 0.36, u);
    const today = Math.min(now, Math.max(pit[o], q < 1.12 ? h : 0, u < 0.36 && side < 0.03 ? fill : 0)); dome += ((today - pit[o]) * cell * cell) / 1000; put(out, k, today);
  }
  const save = async (src: Float64Array, name: string) => { const buf = Buffer.alloc(w * w * 3); src.forEach((h, k) => put(buf, 3 * k, h)); await sharp(buf, { raw: { width: w, height: w, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name)); };
  await save(old, 'before.png'); await save(pit, 'pit.png'); await sharp(out, { raw: { width: n, height: n, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, 'block.png'));
  writeFileSync(file, JSON.stringify({ ...meta, before: { half: H, date: 'antes de 2010' }, pit: { half: H, date: 'dibujo: cráter de 2010' } }));
  console.log('sacado', (lost * 1000).toFixed(1), 'M m³ | domo y relleno', (dome * 1000).toFixed(1), 'M m³ | profundidad máxima', deep.toFixed(0), 'm');
}
void main();
