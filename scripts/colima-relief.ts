/*
 * Volcán de Colima en tres momentos, sobre la grilla girada de volcano-block.ts (correr ese antes, con --giro=0: a la izquierda queda el norte):
 *   before.png  el Paleofuego, el volcán anterior, antes de su derrumbe
 *   pit.png     la herradura abierta al sur que dejó el derrumbe, sin el cono actual
 *   block.png   hoy, medido (no se toca)
 * Los dos primeros son dibujos: el cono viejo se une a las laderas medidas de afuera de la herradura; su altura no se conoce. El piso de la herradura
 * une el llano medido al norte del cono actual con la ladera sur, y se hunde 170 m en el centro porque ahí lo tapan las lavas del cono: esa cifra es supuesta.
 *   npx tsx scripts/colima-relief.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'colima'), H = 200;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return 2 * (s - Math.floor(s)) - 1; };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
/** Altura (m) del cono viejo según la distancia a su cima (km). */
const PROFILE = [[0, 4080], [0.25, 3960], [0.6, 3780], [1, 3590], [1.5, 3370], [2, 3180], [2.5, 3020], [3, 2880], [4, 2630], [5, 2410], [6, 2210], [9, 1700]];
const cone = (r: number) => { const k = Math.max(1, PROFILE.findIndex((p) => p[0] >= r)), [a, b] = [PROFILE[k - 1], PROFILE[k]]; return a[1] + ((b[1] - a[1]) * (r - a[0])) / (b[0] - a[0]); };

async function main() {
  const file = join(dir, 'block.json'), meta = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown> & { n: number; halfKm: number };
  const n = meta.n, m = (n - 1) / 2, cell = (2 * meta.halfKm) / (n - 1), w = 2 * H + 1;
  const { data } = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = (i: number, j: number) => { const k = (j * n + i) * 3; return data[k] * 256 + data[k + 1] + data[k + 2] / 256; };
  const old = new Float64Array(w * w), pit = new Float64Array(w * w), now = new Float64Array(w * w), into = new Float64Array(w * w), old0 = new Float64Array(w * w), P = (o: number) => [(H - (o % w)) * cell, (H - Math.floor(o / w)) * cell];
  for (let o = 0; o < w * w; o++) {
    const [x, z] = P(o), r = Math.hypot(x, z), phi = Math.atan2(z, x), wob = 0.05 * noise(x * 3 + 7, z * 3); now[o] = px(m - H + (o % w), m - H + Math.floor(o / w));
    // Herradura: distancia hacia adentro (km) desde sus bordes, el del oeste, el del este, el del fondo (norte) y el frente.
    into[o] = Math.min(2.55 + 0.12 * x - z + wob, 1.75 + 0.22 * x + z + wob, x + 2.3 - 0.16 * z * z + wob, 4.75 - x);
    old0[o] = cone(r) + 18 * smooth(0.3, 1.5, r) * noise(phi * 9 + 5, r * 0.9) + 7 * noise(phi * 31, r * 2.1); old[o] = into[o] > 0 ? old0[o] : now[o];
  }
  // El cono se apoya en las laderas medidas: conserva su curvatura y, en los bordes de la herradura, llega justo a la altura de hoy.
  for (let k = 0; k < 2500; k++) for (let o = w + 1; o < w * w - w - 1; o++) if (into[o] > 0) old[o] += 1.93 * ((old[o - 1] + old[o + 1] + old[o - w] + old[o + w] + 4 * old0[o] - old0[o - 1] - old0[o + 1] - old0[o - w] - old0[o + w]) / 4 - old[o]);
  let hole = 0, grown = 0, most = 0;
  for (let o = 0; o < w * w; o++) {
    const [x, z] = P(o), r = Math.hypot(x, z), floor = 3115 - 118 * (x + 2) - 12 * Math.abs(z) - 170 * (1 - smooth(1.5, 2.35, Math.hypot(Math.min(x, 0), z))) * (1 - smooth(-0.5, 2, x)) + 30 * Math.max(0, noise(x * 4, z * 4)) + 8 * noise(x * 15, z * 15);
    pit[o] = r < 3.2 ? now[o] + (Math.min(now[o], floor) - now[o]) * (1 - smooth(2.4, 3.2, r)) : now[o]; if (into[o] > 0) old[o] = Math.max(old[o], pit[o]);
    hole += ((old[o] - pit[o]) * cell * cell) / 1000; grown += (Math.max(0, now[o] - pit[o]) * cell * cell) / 1000; most = Math.max(most, now[o] - pit[o]);
  }
  const save = async (src: Float64Array, name: string) => { const buf = Buffer.alloc(w * w * 3); src.forEach((h, k) => { buf[3 * k] = Math.floor(h / 256); buf[3 * k + 1] = Math.floor(h) % 256; buf[3 * k + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }); await sharp(buf, { raw: { width: w, height: w, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name)); };
  await save(old, 'before.png'); await save(pit, 'pit.png');
  writeFileSync(file, JSON.stringify({ ...meta, before: { half: H, drawn: 'Paleofuego, cono liso' }, pit: { half: H, drawn: 'herradura del derrumbe' } }));
  console.log('derrumbe', hole.toFixed(2), 'km³ | cono nuevo y coladas', grown.toFixed(2), 'km³ | espesor máximo', most.toFixed(0), 'm');
}
void main();
