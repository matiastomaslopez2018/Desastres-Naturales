/*
 * Nyiragongo en dos momentos, sobre la grilla de volcano-block.ts, y la foto sin nubes. Genera ese bloque dos veces (una por fecha) y después:
 *   before.png  el cráter con su lago de lava: relieve Copernicus (2010–2014), medido
 *   pit.png y block.png  el pozo que dejó mayo de 2021. NO es una medición: es un dibujo con el contorno de la foto de julio de 2023 y la profundidad
 *                        publicada, 500 a 550 m bajo la plataforma de 2002, que está a unos 3.190 m (Smittarello y otros, 2022)
 *   block.jpg   julio de 2023 (cráter despejado) y, donde esa fecha tiene nubes y en el sur, agosto de 2026
 *   npx tsx scripts/nyiragongo-relief.ts
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const dir = join(process.cwd(), 'public', 'data', 'volcano', 'nyiragongo'), H = 100, CENTER = '29.24943,-1.51963';
const SCENES = ['S2B_T35MQU_20260814T082141_L2A', 'S2B_T35MQU_20230721T082518_L2A'];
const smooth = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const hash = (i: number, j: number) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return 2 * (s - Math.floor(s)) - 1; };
const noise = (x: number, y: number) => { const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j); return (hash(i, j) * (1 - u) + hash(i + 1, j) * u) * (1 - v) + (hash(i, j + 1) * (1 - u) + hash(i + 1, j + 1) * u) * v; };

async function main() {
  const block = (scene: string) => execFileSync('npx', ['tsx', 'scripts/volcano-block.ts', 'nyiragongo', scene, `--centro=${CENTER}`], { shell: true, stdio: 'inherit' });
  const load = async () => sharp(join(dir, 'block.jpg')).raw().toBuffer({ resolveWithObject: true });
  block(SCENES[1]); const a = await load(); block(SCENES[0]); const b = await load();

  // Foto: peso de julio de 2023. Vale 0 donde esa fecha tiene nube o sombra de nube, con el borde ensanchado.
  const S = a.info.width, km = 16 / S, bad = Buffer.alloc(S * S), lum = (d: Buffer, k: number) => (d[k * 3] + d[k * 3 + 1] + d[k * 3 + 2]) / 3;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const k = j * S + i, r = Math.hypot((i - S / 2) * km, (S / 2 - j) * km); if (r < 0.74) continue;
    const p = lum(a.data, k), q = lum(b.data, k); if (p > 105 || (p < 14 && q > 24)) bad[k] = 255;
  }
  // Promedio en un cuadrado de 2q+1 píxeles, con sumas acumuladas.
  const box = (src: Float32Array, q: number) => {
    let cur = src;
    for (const [du, dv] of [[1, S], [S, 1]]) { const to = new Float32Array(S * S); for (let v = 0; v < S; v++) { let s = 0; for (let u = -q; u < S; u++) { if (u + q < S) s += cur[v * dv + (u + q) * du]; if (u - q - 1 >= 0) s -= cur[v * dv + (u - q - 1) * du]; if (u >= 0) to[v * dv + u * du] = s / (2 * q + 1); } } cur = to; }
    return cur;
  };
  const core = box(Float32Array.from(bad, (x) => (x ? 1 : 0)), 3).map((x) => (x > 0.4 ? 1 : 0)), wide = box(box(core, 14).map((x) => (x > 0.004 ? 1 : 0)), 8), out = Buffer.alloc(S * S * 3);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const k = j * S + i, x = (i - S / 2) * km, z = (S / 2 - j) * km, r = Math.hypot(x, z), near = 1 - smooth(0.72, 0.9, r), w = Math.max(near, Math.max(smooth(-1.5, -0.8, z), 1 - smooth(1.0, 1.4, r)) * (1 - wide[k] * (1 - smooth(88, 112, lum(b.data, k)))));
    for (let c = 0; c < 3; c++) out[k * 3 + c] = Math.round(a.data[k * 3 + c] * w + b.data[k * 3 + c] * (1 - w));
  }
  await sharp(out, { raw: { width: S, height: S, channels: 3 } }).jpeg({ quality: 84, mozjpeg: true }).toFile(join(dir, 'block.jpg'));

  // Relieve: pozo casi circular con paredes empinadas y un cono de escombros en el piso.
  const file = join(dir, 'block.json'), meta = JSON.parse(readFileSync(file, 'utf8')) as Record<string, unknown> & { n: number; halfKm: number };
  const n = meta.n, m = (n - 1) / 2, cell = (2 * meta.halfKm) / (n - 1), w = 2 * H + 1, { data } = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const put = (buf: Buffer, o: number, h: number) => { buf[o] = Math.floor(h / 256); buf[o + 1] = Math.floor(h) % 256; buf[o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; };
  const old = Buffer.alloc(w * w * 3), pit = Buffer.alloc(w * w * 3), now = Buffer.from(data); let lost = 0, low = 1e9;
  for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) {
    const k = ((j + m - H) * n + i + m - H) * 3, h = data[k] * 256 + data[k + 1] + data[k + 2] / 256, e = (i - H) * cell, z = (H - j) * cell, o = (j * w + i) * 3;
    const r = Math.hypot((e - 0.015) / 1.0, (z + 0.165) / 1.06) + 0.02 * noise(e * 9 + 4, z * 9), wall = 2662 + 46 * smooth(0.05, 0.2, r) + 9 * noise(e * 22, z * 22) + 3300 * Math.max(0, r - 0.185) * (r < 0.26 ? 1 : 1.35);
    // Borde gastado: el piso viejo baja unos metros antes de caer al pozo.
    const q = Math.min(h - 28 * (1 - smooth(0.25, 0.37, r)), Math.max(2655, wall)); put(old, o, h); put(pit, o, q); put(now, k, q); lost += ((h - q) * cell * cell) / 1000; if (r < 0.5) low = Math.min(low, q);
  }
  const save = (buf: Buffer, size: number, name: string) => sharp(buf, { raw: { width: size, height: size, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, name));
  await save(old, w, 'before.png'); await save(pit, w, 'pit.png'); await save(now, n, 'block.png');
  const scenes = [{ id: SCENES[1], date: '2023-07-21' }, { id: SCENES[0], date: '2026-08-14' }];
  writeFileSync(file, JSON.stringify({ ...meta, scene: scenes[0], scenes, before: { half: H, date: '2010–2014' }, pit: { half: H, date: 'dibujo: después de mayo de 2021' } }));
  console.log('piso', low.toFixed(0), 'm | hundido', (lost * 1000).toFixed(0), 'M m³');
}
void main();
