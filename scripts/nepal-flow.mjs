/*
 * Cálculo de la avalancha y la crecida de Nepal 2026 para el modelo 3D: aguas someras con roce, sobre el relieve real a 30 m.
 * node scripts/nepal-flow.mjs CARPETA — lee zf.bin, rel.bin, dist.bin y pts.json (los arma nepal-block.py) y deja f_*.bin.
 * Roce: 0,1 hasta los 6 km de recorrido y baja a cero en los 15 km; Manning 0,028. Se eligió para acercarse a las horas medidas.
 */
import fs from 'node:fs';
process.chdir(process.argv[2]);
const W = 966, H = 900, DX = 30, G = 9.81, n = W * H;
const rd = (f) => new Float32Array(fs.readFileSync(f).buffer.slice(0));
const a = Object.fromEntries(process.argv.slice(3).map((s) => s.split('='))), P = { mu0: 0.1, mu1: 0, x0: 6000, x1: 15000, man: 0.028, T: 1500, vol: 1, ...Object.fromEntries(Object.entries(a).map(([k, v]) => [k, +v])) };
const z = rd('zf.bin'), rel = rd('rel.bin'), dist = rd('dist.bin');
const h = new Float64Array(n), qx = new Float64Array(n), qy = new Float64Array(n), z0 = Float64Array.from(z);
// La suelta: el fondo baja a la cicatriz y la masa ocupa ese lugar.
for (let i = 0; i < n; i++) if (rel[i] > 2) { h[i] = rel[i] * P.vol; z0[i] -= rel[i]; }
const arr = new Float32Array(n).fill(-1), mx = new Float32Array(n), tmx = new Float32Array(n), vm = new Float32Array(n), dur = new Float32Array(n);
const mark = new Uint8Array(n); let act = []; const addA = (i) => { if (!mark[i]) { mark[i] = 1; act.push(i); } };
for (let i = 0; i < n; i++) if (h[i] > 0) for (const d of [0, 1, -1, W, -W]) addA(i + d);
const dh = new Float64Array(n), dx = new Float64Array(n), dy = new Float64Array(n), EPS = 0.05;
// Cuadros de cerca: 60, uno cada 2 segundos, en una ventana de 250 x 250 celdas.
const frames = [], NI = 716, NJ = 116, NN = 250; let t = 0, next = 0, step = 0, lost = 0;
const pts = JSON.parse(fs.readFileSync('pts.json')), hit = {};
function face(i, j, ax) { // de i a j (este o sur)
  const hi = h[i], hj = h[j]; if (hi < EPS && hj < EPS) return 0;
  const zm = Math.max(z0[i], z0[j]), hl = Math.max(0, hi + z0[i] - zm), hr = Math.max(0, hj + z0[j] - zm);
  const ul = hi > EPS ? qx[i] / hi : 0, vl = hi > EPS ? qy[i] / hi : 0, ur = hj > EPS ? qx[j] / hj : 0, vr = hj > EPS ? qy[j] / hj : 0;
  const nl = ax ? vl : ul, nr = ax ? vr : ur, c = Math.max(Math.abs(nl) + Math.sqrt(G * hl), Math.abs(nr) + Math.sqrt(G * hr));
  const f0 = 0.5 * (hl * nl + hr * nr) - 0.5 * c * (hr - hl), pl = 0.5 * G * hl * hl, pr = 0.5 * G * hr * hr;
  const fx = 0.5 * (hl * nl * ul + hr * nr * ur) - 0.5 * c * (hr * ur - hl * ul), fy = 0.5 * (hl * nl * vl + hr * nr * vr) - 0.5 * c * (hr * vr - hl * vl), fp = 0.5 * (pl + pr);
  dh[i] -= f0; dh[j] += f0; dx[i] -= fx; dx[j] += fx; dy[i] -= fy; dy[j] += fy;
  if (ax) { dy[i] -= fp - pl; dy[j] += fp - pr; } else { dx[i] -= fp - pl; dx[j] += fp - pr; }
  return c;
}
while (t < P.T) {
  let cm = 1; for (const i of act) { if (h[i] > EPS) { const c = Math.hypot(qx[i], qy[i]) / h[i] + Math.sqrt(G * h[i]); if (c > cm) cm = c; } }
  const dt = Math.min(0.4 * DX / cm, 0.5), k = dt / DX; t += dt; step++;
  const len = act.length;
  for (let m = 0; m < len; m++) { const i = act[m], x = i % W; if (x < W - 1) { if (!mark[i + 1]) addA(i + 1); face(i, i + 1, 0); } if (i + W < n) { if (!mark[i + W]) addA(i + W); face(i, i + W, 1); }
    if (x > 0 && !mark[i - 1]) { face(i - 1, i, 0); addA(i - 1); } if (i >= W && !mark[i - W]) { face(i - W, i, 1); addA(i - W); } }
  for (let m = 0; m < act.length; m++) {
    const i = act[m]; if (dh[i] === 0 && dx[i] === 0 && dy[i] === 0 && h[i] === 0) continue;
    let hh = h[i] + k * dh[i]; if (hh < 1e-4) hh = 0; let u = qx[i] + k * dx[i], v = qy[i] + k * dy[i]; dh[i] = dx[i] = dy[i] = 0;
    if (hh > EPS) {
      const sp = Math.hypot(u, v) / hh, s = Math.min(1, Math.max(0, (dist[i] - P.x0) / (P.x1 - P.x0))), mu = P.mu0 + (P.mu1 - P.mu0) * s;
      const dec = dt * (G * mu + G * P.man * P.man * sp * sp / Math.pow(Math.max(hh, 0.3), 4 / 3)), f = sp > dec ? 1 - dec / sp : 0; u *= f; v *= f;
      const s2 = sp * f; if (arr[i] < 0 && hh > 1) arr[i] = t; if (hh > mx[i]) { mx[i] = hh; tmx[i] = t; } if (s2 > vm[i] && hh > 1) vm[i] = s2; if (hh > 1) dur[i] += dt;
    } else { u = v = 0; }
    const x = i % W; if (x === 0 || x === W - 1 || i < W || i >= n - W) { lost += hh; hh = 0; u = v = 0; }
    h[i] = hh; qx[i] = u; qy[i] = v;
  }
  if (step % 40 === 0) { const keep = []; for (const i of act) { if (h[i] > 0 || h[i + 1] > 0 || h[i - 1] > 0 || h[i + W] > 0 || h[i - W] > 0) keep.push(i); else mark[i] = 0; } act = keep; }
  if (step % 10 === 0) for (const [nm, l] of Object.entries(pts)) if (!hit[nm] && l.some((i) => h[i] > 2)) hit[nm] = Math.round(t);
  if (t >= next && frames.length < 60) { const f = new Float32Array(NN * NN); for (let j = 0; j < NN; j++) for (let i = 0; i < NN; i++) f[j * NN + i] = h[(j + NJ) * W + i + NI]; frames.push(f); next += 2; }
}
let v = 0; for (let i = 0; i < n; i++) v += h[i];
const o = {}; for (const [nm, l] of Object.entries(pts)) o[nm] = [hit[nm] || null, Math.round(Math.max(...l.map((i) => mx[i]))), Math.round(Math.max(...l.map((i) => vm[i])))];
console.log(JSON.stringify(P), 'pasos', step, 'vol', (v * 900 / 1e6).toFixed(1), 'salio', (lost * 900 / 1e6).toFixed(1), 'vmax', vm.reduce((p, c) => Math.max(p, c), 0).toFixed(0), JSON.stringify(o));
for (const [k, b] of Object.entries({ arr, mx, tmx, vm, dur, fin: Float32Array.from(h), near: Float32Array.from(frames.flatMap((f) => [...f])) })) fs.writeFileSync(`f_${k}.bin`, Buffer.from(b.buffer));
