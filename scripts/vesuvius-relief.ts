/*
 * Las dos formas anteriores del Vesubio, sobre la grilla de volcano-block.ts (hay que correr ese antes, con --centro):
 *   before.png  el monte Somma entero, hace más de 20.000 años
 *   pit.png     la caldera después de la erupción del año 79, sin el cono actual
 * NO son mediciones: son un dibujo apoyado en datos. La cima vieja va unos 500 m al norte del cráter de hoy (Cioni y otros, 1999, que calculan
 * 1.600 a 1.900 m de altura) y la ladera prolonga el perfil medido de la ladera norte del Somma, que se conserva. La caldera usa la pared norte
 * medida, y al sur un borde bajo, como la reconstrucción simplificada de Tadini y otros (2021).
 *   npx tsx scripts/vesuvius-relief.ts
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'vesuvius'), H = 200;
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const table = (t: [number, number][], x: number) => { let i = 1; while (i < t.length - 1 && x > t[i][0]) i++; const [a, b] = t[i - 1], [c, d] = t[i]; return b + (d - b) * Math.max(0, Math.min(1, (x - a) / (c - a))); };
/** Ruido suave en dos dimensiones, de -1 a 1. */
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return 2 * (s - Math.floor(s)) - 1; };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };
const fbm = (x: number, y: number) => noise(x, y) * 0.55 + noise(x * 2.1 + 7, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 3) * 0.17;

/** Altura (m) según la distancia a la cima vieja (km): perfil medido de la ladera norte y su prolongación hacia arriba. */
const FLANK: [number, number][] = [[0, 1760], [0.12, 1735], [0.4, 1590], [0.8, 1375], [1.3, 1100], [1.8, 850], [2.3, 615], [2.8, 455], [3.5, 292], [4.5, 188], [5.5, 137], [7.5, 72]];
/** Radio (km) del pie de la pared de la caldera según el rumbo (0 = norte, 90 = oeste): al sur y al oeste el borde queda abierto y bajo. */
const FOOT: [number, number][] = [[0, 1.22], [45, 1.55], [75, 1.95], [100, 2.0], [135, 1.95], [180, 1.6], [225, 1.5], [270, 1.45], [315, 1.3], [360, 1.22]];

async function main() {
  const file = join(dir, 'block.json'), meta = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown> & { n: number; halfKm: number };
  const { data } = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true }), n = meta.n, m = (n - 1) / 2, cell = (2 * meta.halfKm) / (n - 1), w = 2 * H + 1;
  const old = new Float64Array(w * w), pit = new Float64Array(w * w); let top = 0, sunk = 0, cone = 0;
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) {
    const k = ((j + m - H) * n + i + m - H) * 3, now = data[k] * 256 + data[k + 1] + data[k + 2] / 256, x = (H - i) * cell, z = (H - j) * cell, o = j * w + i, R = Math.hypot(x, z), fade = 1 - smooth(4.2, 4.9, R);
    // Montaña vieja: la ladera y barrancos que se abren cuesta abajo. Donde el terreno de hoy es más alto, queda el de hoy.
    const dz = z - 0.5, r = Math.hypot(x, dz), a = Math.atan2(x, dz), gully = (Math.abs(noise(Math.cos(a) * 7 + 20, Math.sin(a) * 7 + r * 0.35)) - 0.35) * 85 * smooth(0.25, 1.3, r) * (1 - smooth(2.2, 3.4, r));
    const p = table(FLANK, r * (1 + 0.05 * fbm(x * 1.3, z * 1.3))) + gully + 16 * fbm(x * 5, z * 5), s = 28, d = Math.max(-1, Math.min(1, (p - now) / (2 * s)));
    old[o] = now + (Math.max(p, now) + s * 0.5 * (1 - Math.abs(d)) ** 2 - now) * fade;
    // Caldera: piso irregular y pared empinada; de ahí hacia afuera, el terreno de hoy.
    const deg = ((Math.atan2(x, z) * 180) / Math.PI + 360) % 360, foot = table(FOOT, deg) + 0.13 * fbm(Math.cos(a) * 3 + 5, Math.sin(a) * 3 + 5), wall = 560 + 26 * fbm(x * 2.2, z * 2.2) + 9 * fbm(x * 9, z * 9) + 45 * smooth(0.3, 1, R / foot) + Math.max(0, R - foot) * 1150;
    pit[o] = Math.min(now, wall); top = Math.max(top, old[o]); sunk += (old[o] - pit[o]) * cell * cell / 1000; cone += (now - pit[o]) * cell * cell / 1000;
  }
  const save = async (src: Float64Array, name: string) => {
    const buf = Buffer.alloc(w * w * 3); for (let k = 0; k < w * w; k++) { const h = Math.max(0, src[k]); buf[3 * k] = Math.floor(h / 256); buf[3 * k + 1] = Math.floor(h) % 256; buf[3 * k + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }
    await sharp(buf, { raw: { width: w, height: w, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name));
  };
  await save(old, 'before.png'); await save(pit, 'pit.png');
  writeFileSync(file, JSON.stringify({ ...meta, before: { half: H, date: 'dibujo: más de 20.000 años' }, pit: { half: H, date: 'dibujo: después del año 79' } }));
  console.log('cima vieja', top.toFixed(0), 'm | faltante', sunk.toFixed(1), 'km³ | cono y relleno', cone.toFixed(1), 'km³');
}
void main();
