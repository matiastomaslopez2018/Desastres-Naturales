/*
 * Cauces por los que bajaría el barro en el bloque 3D, en public/data/volcano/<volcán>/flows.json.
 * Se rellenan los pozos del relieve (inundación por prioridad) y desde un anillo alrededor del cráter se sigue la pendiente
 * de celda en celda. Donde dos caminos se juntan queda uno solo, con más caudal. No es un modelo de lahares ni de peligro.
 *   npx tsx scripts/volcano-flows.ts villarrica [radio de salida en km] ["--desde=x,z;x,z"]
 * Con --desde los caminos salen de esos puntos y no del anillo: para una boca en el flanco o un domo que se desborda por un solo lado.
 * Con --hasta=x,z;x,z la lava queda en un pozo cerrado: va del primer punto de --desde a cada destino por donde menos sube el relieve.
 * Con --juego=nombre se guarda como un juego aparte (la etapa lo elige con `flowSet`) y los otros juegos del archivo quedan como están.
 * Con --ancho=2 los cauces de ese juego se dibujan el doble de anchos: para nubes ardientes que tapan toda la ladera.
 * Con --antes se usa el relieve de before.png en el centro: para lo que corrió cuando la montaña tenía otra forma.
 * Con --traza=x,z;x,z|x,z;x,z se suman cauces copiados a mano de la foto satelital: para lo que se desbordó y no siguió el relieve viejo.
 * Formato: { paths: [{ s0, q, p: [[x, z], …] }] } en km (x al oeste, z al norte), s0 = recorrido previo, q = cuántas salidas junta.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';

const args = process.argv.slice(2).filter((a) => !a.startsWith('--')), from = process.argv.find((a) => a.startsWith('--desde='))?.slice(8).split(';').map((p) => p.split(',').map(Number));
const goals = process.argv.find((a) => a.startsWith('--hasta='))?.slice(8).split(';').map((p) => p.split(',').map(Number));
const set = process.argv.find((a) => a.startsWith('--juego='))?.slice(8);
const wide = Number(process.argv.find((a) => a.startsWith('--ancho='))?.slice(8) ?? 1);
const id = args[0] ?? 'villarrica', R0 = Number(args[1] ?? 1.3), STARTS = 72, SIZE = 16;
if (!(R0 > 0 && R0 < SIZE / 2)) throw new Error(`El radio tiene que estar entre 0 y ${SIZE / 2} km: ${args[1]}`);
const dir = join(process.cwd(), 'public', 'data', 'volcano', id);

async function main() {
  const { data, info } = await sharp(join(dir, 'block.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true }), n = info.width;
  const h = Float64Array.from({ length: n * n }, (_, k) => data[3 * k] * 256 + data[3 * k + 1] + data[3 * k + 2] / 256);
  if (process.argv.includes('--antes')) {
    const b = await sharp(join(dir, 'before.png')).removeAlpha().raw().toBuffer({ resolveWithObject: true }), w = b.info.width, o = (n - w) / 2;
    for (let k = 0; k < w * w; k++) h[(((k / w) | 0) + o) * n + (k % w) + o] = b.data[3 * k] * 256 + b.data[3 * k + 1] + b.data[3 * k + 2] / 256;
  }
  // Inundación por prioridad desde los bordes: cada celda recuerda hacia dónde desagua.
  const to = new Int32Array(n * n).fill(-2), heap: [number, number][] = [];
  const push = (x: [number, number]) => { let i = heap.push(x) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], e = heap.pop()!; if (heap.length) { heap[0] = e; for (let i = 0; ;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[i][0] <= heap[c][0]) break; [heap[c], heap[i]] = [heap[i], heap[c]]; i = c; } } return top; };
  const fill = Float64Array.from(h);
  for (let k = 0; k < n * n; k++) { const i = k % n, j = (k / n) | 0; if (!i || !j || i === n - 1 || j === n - 1) { to[k] = -1; push([h[k], k]); } }
  const D = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]];
  while (heap.length) {
    const [z, k] = pop(), i = k % n, j = (k / n) | 0;
    for (const [a, b] of D) { const x = i + a, y = j + b, q = y * n + x; if (x < 0 || y < 0 || x >= n || y >= n || to[q] !== -2) continue; to[q] = k; fill[q] = Math.max(h[q], z + 1e-4); push([fill[q], q]); }
  }
  // En las laderas se sigue la mayor pendiente del relieve relleno; el desagüe de la inundación queda para los llanos.
  const next = (k: number) => { const i = k % n, j = (k / n) | 0; if (to[k] < 0) return -1; let best = to[k], g = (fill[k] - fill[best]) / (Math.abs((best % n) - i) + Math.abs(((best / n) | 0) - j) > 1 ? Math.SQRT2 : 1); for (const [a, b] of D) { const q = (j + b) * n + i + a, s = (fill[k] - fill[q]) / (a && b ? Math.SQRT2 : 1); if (s > g) { g = s; best = q; } } return best; };

  const cell = SIZE / (n - 1), mid = (n - 1) / 2, raw: number[][] = [];
  const starts = from ?? Array.from({ length: STARTS }, (_, a) => { const th = (a / STARTS) * 2 * Math.PI; return [-Math.cos(th) * R0, -Math.sin(th) * R0]; });
  const at = ([x, z]: number[]) => Math.round(mid - z / cell) * n + Math.round(mid - x / cell);
  if (from && goals) {
    // Camino más barato (Dijkstra) desde la boca: subir cuesta mucho, bajar no cuesta nada extra.
    const cost = new Float64Array(n * n).fill(Infinity), prev = new Int32Array(n * n).fill(-1); cost[at(from[0])] = 0; push([0, at(from[0])]);
    while (heap.length) {
      const [c, k] = pop(), i = k % n, j = (k / n) | 0; if (c > cost[k]) continue;
      for (const [a, b] of D) { const x = i + a, y = j + b, q = y * n + x; if (x < 0 || y < 0 || x >= n || y >= n) continue; const e = c + (a && b ? Math.SQRT2 : 1) + 4 * Math.max(0, h[q] - h[k]); if (e < cost[q]) { cost[q] = e; prev[q] = k; push([e, q]); } }
    }
    for (const g of goals) { const p: number[] = []; for (let k = at(g); k >= 0; k = prev[k]) p.push(k); raw.push(p.reverse()); }
  }
  for (const c of goals ? [] : starts) {
    let k = at(c);
    const p = [k]; while ((k = next(k)) >= 0) p.push(k); raw.push(p);
  }
  // Árbol: el camino más largo es el principal y los demás terminan donde lo encuentran.
  raw.sort((a, b) => b.length - a.length);
  const up: number[] = [], owner = new Map<number, [number, number]>(), out: { s0: number; q: number; cells: number[] }[] = [];
  // Con destinos todos salen de la misma boca, así que se dejan enteros.
  if (goals) for (const p of raw) out.push({ s0: 0, q: 1, cells: p });
  for (const p of goals ? [] : raw) {
    const cells: number[] = []; let hit: [number, number] | undefined;
    for (const k of p) { cells.push(k); hit = owner.get(k); if (hit) break; }
    // Lo que se junta suma en todo lo que queda aguas abajo.
    for (let o = hit ? hit[0] : -1; o >= 0; o = up[o]) out[o].q++;
    if (cells.length < 25) continue;
    out.push({ s0: 0, q: 1, cells }); up.push(hit ? hit[0] : -1); cells.forEach((k, i) => { if (!owner.has(k)) owner.set(k, [out.length - 1, i]); });
  }
  const paths = out.map((o) => {
    let p = o.cells.map((k) => [(mid - (k % n)) * cell, (mid - ((k / n) | 0)) * cell]);
    // Suavizado: quita los escalones de la grilla sin salir del cauce.
    for (let r = 0; r < 3; r++) p = p.map((c, i) => (i && i < p.length - 1 ? [(p[i - 1][0] + 2 * c[0] + p[i + 1][0]) / 4, (p[i - 1][1] + 2 * c[1] + p[i + 1][1]) / 4] : c));
    return { s0: o.s0, q: o.q, p: p.filter((_, i) => goals || i % 2 === 0 || i === p.length - 1).map((c) => c.map((x) => Math.round(x * 1000) / 1000)) };
  });
  for (const l of process.argv.find((a) => a.startsWith('--traza='))?.slice(8).split('|') ?? []) {
    let p = l.split(';').map((q) => q.split(',').map(Number));
    for (let k = 0; k < 4; k++) p = p.flatMap((c, i) => (i === p.length - 1 ? [c] : [...(i ? [] : [c]), ...[0.25, 0.75].map((u) => c.map((v, m) => v + (p[i + 1][m] - v) * u))]));
    // Un ramal arranca cuando la corriente llega a la bifurcación.
    let s0 = 0; for (const o of paths) { let s = 0; o.p.forEach((c, i) => { s += i ? Math.hypot(c[0] - o.p[i - 1][0], c[1] - o.p[i - 1][1]) : 0; if (s > 1 && Math.hypot(c[0] - p[0][0], c[1] - p[0][1]) < 0.3) s0 = Math.round(s * 100) / 100; }); }
    paths.push({ s0, q: 3, p: p.map((c) => c.map((v) => Math.round(v * 1000) / 1000)) });
  }
  // Los cauces largos que juntan una sola salida no llevarían caudal: se descartan.
  const keep = paths.filter((p) => from || p.q > 1 || p.p.length < 60), file = join(dir, 'flows.json'), others = set && existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')) as { paths: { set?: string }[] }).paths.filter((p) => p.set && p.set !== set) : [], s = JSON.stringify({ paths: [...others, ...keep.map((p) => ({ ...(set ? { set } : {}), ...(wide !== 1 ? { w: wide } : {}), ...p }))] }); writeFileSync(join(dir, 'flows.json'), s);
  console.log(id, keep.length, 'cauces', (s.length / 1024).toFixed(0), 'kB');
}
void main();
