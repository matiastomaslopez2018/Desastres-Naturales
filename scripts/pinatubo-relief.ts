/*
 * Las dos formas anteriores del Pinatubo, sobre la grilla de volcano-block.ts (hay que correr ese antes, con --centro):
 *   before.png  la montaña de antes de junio de 1991
 *   pit.png     la caldera sin el lago
 * NO son mediciones: son un dibujo apoyado en datos. La cima vieja medía 1.745 m (Manville y otros, 2000); su ladera se dibuja hasta empalmar con la
 * medida de hoy. El fondo del lago tiene la profundidad que hace falta para que entren los 0,095 km³ que quedaron después de julio de 2002
 * (Lagmay y otros, 2007).
 *   npx tsx scripts/pinatubo-relief.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'pinatubo'), H = 160, LEVEL = 922, WATER = 0.095;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const table = (t: [number, number][], x: number) => { let i = 1; while (i < t.length - 1 && x > t[i][0]) i++; const [a, b] = t[i - 1], [c, d] = t[i]; return b + (d - b) * Math.max(0, Math.min(1, (x - a) / (c - a))); };
/** Ruido suave en dos dimensiones, de -1 a 1. */
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return 2 * (s - Math.floor(s)) - 1; };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
const fbm = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 3) * 0.17;

/** Altura (m) de la montaña vieja según la distancia a su cima (km). */
const FLANK: [number, number][] = [[0, 1742], [0.15, 1722], [0.35, 1640], [0.6, 1525], [0.9, 1405], [1.3, 1265], [1.8, 1120], [2.4, 985], [3.2, 850]];

async function main() {
  const file = join(dir, 'block.json'), meta = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown> & { n: number; halfKm: number };
  const { data } = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true }), n = meta.n, m = (n - 1) / 2, cell = (2 * meta.halfKm) / (n - 1), w = 2 * H + 1;
  const now = new Float64Array(w * w), old = new Float64Array(w * w), pit = new Float64Array(w * w), lake = new Uint8Array(w * w);
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) { const k = ((j + m - H) * n + i + m - H) * 3; now[j * w + i] = data[k] * 256 + data[k + 1] + data[k + 2] / 256; }
  // Espejo de agua: lo plano a la altura del lago, unido al centro.
  const q = [H * w + H]; lake[q[0]] = 1; while (q.length) { const o = q.pop()!; for (const p of [o - 1, o + 1, o - w, o + w]) if (!lake[p] && Math.abs(now[p] - LEVEL) < 1.5) { lake[p] = 1; q.push(p); } }
  // Distancia de cada punto del lago a la orilla, en km.
  const shore: number[] = []; for (let o = w; o < w * (w - 1); o++) if (!lake[o] && (lake[o - 1] || lake[o + 1] || lake[o - w] || lake[o + w])) shore.push(o);
  const dist = new Float64Array(w * w); let sum = 0, area = 0;
  const shape = (d: number) => smooth(0, 0.42, d) * 0.85 + 0.15 * smooth(0.3, 0.7, d);
  for (let o = 0; o < w * w; o++) if (lake[o]) { let d = 1e9; for (const s of shore) d = Math.min(d, Math.hypot((s % w) - (o % w), Math.floor(s / w) - Math.floor(o / w))); dist[o] = d * cell; area += cell * cell; sum += shape(dist[o]) * cell * cell; }
  const deep = (WATER / sum) * 1000; let top = 0, sunk = 0, vol = 0;
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) {
    const o = j * w + i, x = (H - i) * cell, z = (H - j) * cell, R = Math.hypot(x, z), r = Math.hypot(x - 0.1, z - 0.05), a = Math.atan2(x - 0.1, z - 0.05), fade = 1 - smooth(2.1, 3.3, R);
    const gully = (Math.abs(noise(Math.cos(a) * 6 + 20, Math.sin(a) * 6 + r * 0.5)) - 0.33) * 130 * smooth(0.2, 1.1, r);
    const p = table(FLANK, r * (1 + 0.09 * fbm(x * 1.6, z * 1.6))) + gully + 24 * fbm(x * 4, z * 4) * smooth(0.05, 0.4, r), s = 30, d = Math.max(-1, Math.min(1, (p - now[o]) / (2 * s)));
    old[o] = now[o] + (Math.max(p, now[o]) + s * 0.5 * (1 - Math.abs(d)) ** 2 - now[o]) * fade;
    pit[o] = lake[o] ? now[o] - deep * shape(dist[o]) * (1 + 0.10 * fbm(x * 4, z * 4)) : now[o];
    top = Math.max(top, old[o]); sunk += ((old[o] - pit[o]) * cell * cell) / 1000; vol += ((now[o] - pit[o]) * cell * cell) / 1000;
  }
  const save = async (src: Float64Array, name: string) => {
    const buf = Buffer.alloc(w * w * 3); for (let k = 0; k < w * w; k++) { const h = Math.max(0, src[k]); buf[3 * k] = Math.floor(h / 256); buf[3 * k + 1] = Math.floor(h) % 256; buf[3 * k + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }
    writeFileSync(join(dir, name), await sharp(buf, { raw: { width: w, height: w, channels: 3 } }).png({ compressionLevel: 9 }).toBuffer());
  };
  await save(old, 'before.png'); await save(pit, 'pit.png');
  writeFileSync(file, JSON.stringify({ ...meta, before: { half: H, date: 'dibujo: antes de junio de 1991' }, pit: { half: H, date: 'dibujo: la caldera sin el lago' } }));
  console.log('cima vieja', top.toFixed(0), 'm | faltante', sunk.toFixed(1), 'km³ | lago', area.toFixed(2), 'km²,', vol.toFixed(3), 'km³, fondo', (LEVEL - deep).toFixed(0), 'm');
}
void main();
