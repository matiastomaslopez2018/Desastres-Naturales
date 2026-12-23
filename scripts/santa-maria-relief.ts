/*
 * Santa María en tres momentos, sobre la grilla girada de volcano-block.ts (hay que correr ese antes, con --centro=-91.5694,14.7402 --giro=41.7):
 *   before.png  la montaña antes de octubre de 1902, sin cráter ni domos
 *   pit.png     el cráter vacío que dejó la erupción de 1902, antes de que en 1922 empezaran a crecer los domos
 *   block.png   hoy, medido (no se toca)
 * Los dos primeros NO son mediciones. La ladera de antes es un cono liso, con la pendiente de lo que quedó en pie, unido a las laderas vecinas. El fondo del
 * cráter es un dibujo del orden del volumen publicado, unos 0,5 km³ (Ball y otros, 2013). Da más porque la pared siguió desmoronándose.
 *   npx tsx scripts/santa-maria-relief.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'santa-maria'), H = 144, TOP = [-2.68, -0.1];
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return 2 * (s - Math.floor(s)) - 1; };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };

/** Altura (m) de la ladera sudoeste antes de 1902 según la distancia a la cima (km): pasa por la pared que quedó y por debajo de las coladas de hoy. */
const PROFILE = [[0, 3752], [0.38, 3495], [0.68, 3290], [1.2, 2970], [1.7, 2690], [2.2, 2435], [2.7, 2210], [3.2, 2015], [3.7, 1835], [4.2, 1650], [4.7, 1485], [5.2, 1390], [5.8, 1310], [7, 1180]];
const cone = (r: number) => { const k = Math.max(1, PROFILE.findIndex((p) => p[0] >= r)), [a, b] = [PROFILE[k - 1], PROFILE[k]]; return a[1] + ((b[1] - a[1]) * (r - a[0])) / (b[0] - a[0]); };

async function main() {
  const file = join(dir, 'block.json'), meta = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown> & { n: number; halfKm: number };
  const n = meta.n, m = (n - 1) / 2, cell = (2 * meta.halfKm) / (n - 1), w = 2 * H + 1;
  const { data } = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const px = (i: number, j: number) => { const k = (j * n + i) * 3; return data[k] * 256 + data[k + 1] + data[k + 2] / 256; };
  const at = (x: number, z: number) => { const a = m - x / cell, b = m - z / cell, i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j; return (px(i, j) * (1 - u) + px(i + 1, j) * u) * (1 - v) + (px(i, j + 1) * (1 - u) + px(i + 1, j + 1) * u) * v; };
  const old = new Float64Array(w * w), pit = new Float64Array(w * w); let hole = 0, grown = 0, most = 0;
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) {
    const x = (H - i) * cell, z = (H - j) * cell, now = at(x, z), dx = x - TOP[0], dz = z - TOP[1], r = Math.hypot(dx, dz), phi = Math.atan2(dz, dx), o = j * w + i;
    // Ángulo desde el que la ladera ya no cambió: de ahí hacia adentro lo medido se funde con el cono liso, con surcos chicos que bajan desde la cima.
    const lim = Math.min(0.78 - (phi > 0 ? 0.10 : 0.28) * smooth(1.8, 2.6, r), Math.asin(Math.min(0.99, 2.9 / Math.max(r, 2.9)))); let h = now;
    if (Math.abs(phi) < lim) h = now + (cone(r) + 16 * smooth(0.3, 1.5, r) * noise(phi * 17 + 5, r * 0.9) + 7 * noise(phi * 41, r * 2.1) - now) * smooth(0, 0.22, lim - Math.abs(phi));
    h = now + (h - now) * smooth(0, 0.35, H * cell - Math.max(Math.abs(x), Math.abs(z))) * (1 - smooth(4.9, 6.0, r)); if (r < 0.9) h = Math.max(h, now); old[o] = h;
    // Cráter: en la pared alta vale lo medido hoy; más abajo, un fondo que se abre hacia el sudoeste, sin los derrubios ni los domos.
    const wob = 0.06 * noise(x * 4 + 3, z * 4) + 0.02 * noise(x * 15, z * 15), cz = -0.06 - 0.10 * x, half = 0.74 - 0.30 * smooth(-0.35, 0.7, x) + wob, gap = Math.max(0, Math.abs(z - cz) - half);
    const floor = 2075 - 95 * (x + 0.6) + 60 * Math.min(1, Math.abs(z - cz) / half) ** 3 + 9 * noise(x * 14, z * 14) + gap * 1700;
    pit[o] = Math.min(h, floor + (Math.min(now, h) - floor) * smooth(0, 1, (-0.55 - x) / 0.6));
    hole += ((h - pit[o]) * cell * cell) / 1000; grown += (Math.max(0, now - pit[o]) * cell * cell) / 1000; most = Math.max(most, now - pit[o]);
  }
  const save = async (src: Float64Array, name: string) => { const buf = Buffer.alloc(w * w * 3); src.forEach((h, k) => { buf[3 * k] = Math.floor(h / 256); buf[3 * k + 1] = Math.floor(h) % 256; buf[3 * k + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }); await sharp(buf, { raw: { width: w, height: w, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name)); };
  await save(old, 'before.png'); await save(pit, 'pit.png');
  writeFileSync(file, JSON.stringify({ ...meta, before: { half: H, drawn: 'antes de 1902, cono liso unido a las laderas vecinas' }, pit: { half: H, drawn: 'cráter de 1902' } }));
  console.log('cráter', hole.toFixed(2), 'km³ | domos y coladas', grown.toFixed(2), 'km³ | espesor máximo', most.toFixed(0), 'm');
}
void main();
