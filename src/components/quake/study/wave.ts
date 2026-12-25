/*
 * Tsunami en aguas poco profundas, lineal, con la profundidad real del mar (GMRT). El empujón inicial es el
 * movimiento del fondo que se dibuja en el modelo, no una fuente reconstruida. Sirve para ver cómo viaja la ola
 * y cuánto tarda; no calcula cuánto trepa en la costa.
 */
export type Wave = { nx: number; ny: number; eta: Float32Array; reset: () => void; run: (seconds: number) => void };

export function makeWave(nx: number, ny: number, depthM: Float32Array, liftM: Float32Array, dx: number): Wave {
  const n = nx * ny, eta = new Float32Array(n), u = new Float32Array(n), v = new Float32Array(n), wet = new Uint8Array(n), g = 9.81;
  let deep = 0; for (let k = 0; k < n; k++) { wet[k] = depthM[k] > 5 ? 1 : 0; deep = Math.max(deep, depthM[k]); }
  const dt = (0.6 * dx) / Math.sqrt(2 * g * deep), a = (g * dt) / dx, b = dt / dx; let debt = 0;
  // Bordes abiertos: la ola se apaga en una franja angosta en vez de rebotar.
  const edge = new Float32Array(n);
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const d = Math.min(i, j, ny - 1 - j, 14); edge[j * nx + i] = 1 - 0.12 * (1 - d / 14) ** 2; }
  const step = () => {
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i; if (!wet[k]) continue;
      // u en la cara este, v en la cara sur; el caudal usa la menor de las dos profundidades.
      if (i < nx - 1 && wet[k + 1]) u[k] = (u[k] - a * (eta[k + 1] - eta[k]) * Math.min(depthM[k], depthM[k + 1])) * edge[k];
      if (j < ny - 1 && wet[k + nx]) v[k] = (v[k] - a * (eta[k + nx] - eta[k]) * Math.min(depthM[k], depthM[k + nx])) * edge[k];
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i; if (!wet[k]) continue;
      eta[k] = (eta[k] - b * (u[k] - (i ? u[k - 1] : 0) + v[k] - (j ? v[k - nx] : 0))) * edge[k];
    }
  };
  const reset = () => { u.fill(0); v.fill(0); debt = 0; for (let k = 0; k < n; k++) eta[k] = wet[k] ? liftM[k] : 0; };
  reset();
  return { nx, ny, eta, reset, run: (s) => { debt += s; for (let c = 0; debt >= dt && c < 60; c++) { step(); debt -= dt; } if (debt > dt) debt = 0; } };
}
