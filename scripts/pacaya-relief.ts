/*
 * Pacaya en tres momentos, sobre la grilla girada de volcano-block.ts (correr ese antes, con --centro=-90.6010,14.3815 --giro=50):
 *   before.png  el volcán viejo, antes del derrumbe de hace 600 a 1.600 años
 *   pit.png     la herradura que dejó el derrumbe, sin el cono Mackenney
 *   block.png   hoy, medido (no se toca)
 * Los dos primeros son dibujos: el cono viejo sigue la pendiente de la ladera sur, que quedó en pie. El hueco sale más grande que lo publicado para el
 * derrumbe, más de 0,65 km³ (citado por González-Santana y otros, 2022): ese número es un mínimo y la altura de la cima vieja no se conoce.
 *   npx tsx scripts/pacaya-relief.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'pacaya'), H = 200;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return 2 * (s - Math.floor(s)) - 1; };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
/** Altura (m) del cono viejo según la distancia a su cima (km). */
const PROFILE = [[0, 2510], [0.25, 2445], [0.6, 2275], [1, 2075], [1.5, 1850], [2, 1690], [3, 1490], [4, 1370], [5, 1265], [6, 1150], [8, 950]];
const cone = (r: number) => { const k = Math.max(1, PROFILE.findIndex((p) => p[0] >= r)), [a, b] = [PROFILE[k - 1], PROFILE[k]]; return a[1] + ((b[1] - a[1]) * (r - a[0])) / (b[0] - a[0]); };

async function main() {
  const file = join(dir, 'block.json'), meta = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown> & { n: number; halfKm: number };
  const n = meta.n, m = (n - 1) / 2, cell = (2 * meta.halfKm) / (n - 1), w = 2 * H + 1;
  const { data } = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = (i: number, j: number) => { const k = (j * n + i) * 3; return data[k] * 256 + data[k + 1] + data[k + 2] / 256; };
  const old = new Float64Array(w * w), pit = new Float64Array(w * w), now = new Float64Array(w * w), into = new Float64Array(w * w), old0 = new Float64Array(w * w), P = (o: number) => [(H - (o % w)) * cell, (H - Math.floor(o / w)) * cell];
  for (let o = 0; o < w * w; o++) {
    const [x, z] = P(o), r = Math.hypot(x - 0.05, z), phi = Math.atan2(z, x - 0.05), wob = 0.05 * noise(x * 3 + 7, z * 3); now[o] = px(m - H + (o % w), m - H + Math.floor(o / w));
    // Herradura: distancia hacia adentro (km) desde sus bordes, el del sur, el del norte y el del fondo.
    into[o] = Math.min(0.86 * (z + 0.88 + 0.60 * x + wob), 0.95 * (1.02 + 0.30 * x - z + wob), x + 0.62 - 0.32 * z * z + wob, 3.7 - x);
    old0[o] = cone(r) + 18 * smooth(0.3, 1.5, r) * noise(phi * 9 + 5, r * 0.9) + 7 * noise(phi * 31, r * 2.1); old[o] = into[o] > 0 ? old0[o] : now[o];
  }
  // El cerro Chino creció después del derrumbe: en los dos momentos viejos se lo saca y se une el terreno de alrededor.
  const base = Float64Array.from(now), chino = (o: number) => { const [x, z] = P(o); return into[o] <= 0 && Math.hypot(x + 0.08, z - 1.22) < 0.5; };
  for (let k = 0; k < 1500; k++) for (let o = w + 1; o < w * w - w - 1; o++) if (chino(o)) base[o] += 1.8 * ((base[o - 1] + base[o + 1] + base[o - w] + base[o + w]) / 4 - base[o]);
  for (let o = 0; o < w * w; o++) if (into[o] <= 0) old[o] = base[o];
  // El cono se apoya en las laderas medidas: conserva su curvatura y, en los bordes de la herradura, llega justo a la altura de hoy.
  for (let k = 0; k < 2500; k++) for (let o = w + 1; o < w * w - w - 1; o++) if (into[o] > 0) old[o] += 1.93 * ((old[o - 1] + old[o + 1] + old[o - w] + old[o + w] + 4 * old0[o] - old0[o - 1] - old0[o + 1] - old0[o - w] - old0[o + w]) / 4 - old[o]);
  let hole = 0, grown = 0, most = 0;
  for (let o = 0; o < w * w; o++) {
    const [x, z] = P(o), u = Math.max(0, x + 0.4), far = smooth(1.7, 3.0, x);
    const floor = 2060 - 265 * u + 26 * u * u + 26 * Math.max(0, noise(x * 5, z * 5)) + 8 * noise(x * 15, z * 15), bowl0 = Math.max(floor, old[o] - 1650 * Math.max(0, into[o])), bowl = bowl0 + (Math.min(bowl0, now[o]) - bowl0) * smooth(0.7, 1.3, Math.hypot(x, z));
    pit[o] = into[o] > 0 ? Math.min(old[o], bowl * (1 - far) + Math.min(now[o], old[o]) * far) : base[o];
    hole += ((old[o] - pit[o]) * cell * cell) / 1000; grown += (Math.max(0, now[o] - pit[o]) * cell * cell) / 1000; most = Math.max(most, now[o] - pit[o]);
  }
  const save = async (src: Float64Array, name: string) => { const buf = Buffer.alloc(w * w * 3); src.forEach((h, k) => { buf[3 * k] = Math.floor(h / 256); buf[3 * k + 1] = Math.floor(h) % 256; buf[3 * k + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }); await sharp(buf, { raw: { width: w, height: w, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name)); };
  await save(old, 'before.png'); await save(pit, 'pit.png');
  writeFileSync(file, JSON.stringify({ ...meta, before: { half: H, drawn: 'antes del derrumbe, cono liso' }, pit: { half: H, drawn: 'herradura del derrumbe' } }));
  console.log('derrumbe', hole.toFixed(2), 'km³ | cono nuevo y coladas', grown.toFixed(2), 'km³ | espesor máximo', most.toFixed(0), 'm');
}
void main();
