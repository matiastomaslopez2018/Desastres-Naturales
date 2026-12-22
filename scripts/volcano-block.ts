/*
 * Relieve e imagen de alta resolución para el modelo 3D con corte geológico, en public/data/volcano/<volcán>/:
 *   block.png   relieve de N×N (altura en m = R·256 + G + B/256; filas de norte a sur). Fuente: Copernicus DEM GLO-30.
 *   block.jpg   imagen Sentinel-2 L2A en color real de 10 m del mismo recuadro, la misma escena que usa el simulador.
 *   block.json  centro (el cráter, buscado como el punto más alto), medio lado del recuadro, escena y atribuciones.
 *   npx tsx scripts/volcano-block.ts villarrica
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromUrl } from 'geotiff';
import { VOLCANOES } from '../src/lib/volcano/presets';

const HALF_KM = 8, N = 641, IMG = 2048;
const id = process.argv[2] ?? 'villarrica';
const v = VOLCANOES.find((x) => x.id === id)!;
const dir = join(process.cwd(), 'public', 'data', 'volcano', id);
const meta = JSON.parse(readFileSync(join(dir, 'meta.json'), 'utf8')) as { scene: { scenes: { id: string }[] } };

/* Copernicus DEM: teselas de 1°×1° en AWS (acceso público). */
const tiles = new Map<string, Promise<{ d: Float32Array; w: number; h: number; x: number; y: number }>>();
function tile(la: number, lo: number) {
  const key = `${la}/${lo}`;
  if (!tiles.has(key)) tiles.set(key, (async () => {
    const n = `Copernicus_DSM_COG_10_${la < 0 ? 'S' : 'N'}${String(Math.abs(la)).padStart(2, '0')}_00_${lo < 0 ? 'W' : 'E'}${String(Math.abs(lo)).padStart(3, '0')}_00_DEM`;
    const img = await (await fromUrl(`https://copernicus-dem-30m.s3.amazonaws.com/${n}/${n}.tif`)).getImage(0);
    const r = (await img.readRasters({ interleave: true })) as unknown as Float32Array;
    return { d: r, w: img.getWidth(), h: img.getHeight(), x: lo, y: la + 1 };
  })());
  return tiles.get(key)!;
}
const get = async (lon: number, lat: number) => {
  const t = await tile(Math.floor(lat), Math.floor(lon));
  const fx = Math.max(0, Math.min(t.w - 1.001, (lon - t.x) * t.w)), fy = Math.max(0, Math.min(t.h - 1.001, (t.y - lat) * t.h));
  const i = Math.floor(fx), j = Math.floor(fy), u = fx - i, w = fy - j, g = (a: number, b: number) => t.d[b * t.w + a];
  return g(i, j) * (1 - u) * (1 - w) + g(i + 1, j) * u * (1 - w) + g(i, j + 1) * (1 - u) * w + g(i + 1, j + 1) * u * w;
};

function utm(lon: number, lat: number, zone: number, south: boolean) {
  const a = 6378137, f = 1 / 298.257223563, k0 = 0.9996, e2 = f * (2 - f), ep2 = e2 / (1 - e2);
  const p = (lat * Math.PI) / 180, l0 = (((zone - 1) * 6 - 177) * Math.PI) / 180, l = (lon * Math.PI) / 180;
  const n = a / Math.sqrt(1 - e2 * Math.sin(p) ** 2), T = Math.tan(p) ** 2, C = ep2 * Math.cos(p) ** 2, A = Math.cos(p) * (l - l0);
  const M = a * ((1 - e2 / 4 - (3 * e2 ** 2) / 64 - (5 * e2 ** 3) / 256) * p - ((3 * e2) / 8 + (3 * e2 ** 2) / 32 + (45 * e2 ** 3) / 1024) * Math.sin(2 * p) + ((15 * e2 ** 2) / 256 + (45 * e2 ** 3) / 1024) * Math.sin(4 * p) - ((35 * e2 ** 3) / 3072) * Math.sin(6 * p));
  const x = k0 * n * (A + ((1 - T + C) * A ** 3) / 6) + 500000, y = k0 * (M + n * Math.tan(p) * ((A * A) / 2 + ((5 - T + 9 * C + 4 * C * C) * A ** 4) / 24));
  return [x, south ? y + 10000000 : y];
}

async function main() {
  // Cráter: el punto más alto a menos de 2 km de la ubicación del catálogo.
  let best = [-1e9, v.lon, v.lat];
  for (let j = -80; j <= 80; j++) for (let i = -80; i <= 80; i++) {
    const lon = v.lon + i * 0.0003, lat = v.lat + j * 0.00023, h = await get(lon, lat);
    if (h > best[0]) best = [h, lon, lat];
  }
  // El borde del cráter es un anillo: el centro es el promedio de los puntos a menos de 60 m de altura del máximo.
  let sx = 0, sy = 0, c = 0;
  for (let j = -20; j <= 20; j++) for (let i = -20; i <= 20; i++) {
    const lon = best[1] + i * 0.0003, lat = best[2] + j * 0.00023;
    if ((await get(lon, lat)) > best[0] - 60) { sx += lon; sy += lat; c++; }
  }
  const lon0 = sx / c, lat0 = sy / c, dLat = HALF_KM / 111.32, dLon = HALF_KM / (111.32 * Math.cos((lat0 * Math.PI) / 180));
  const b = { w: lon0 - dLon, e: lon0 + dLon, s: lat0 - dLat, n: lat0 + dLat };
  const out = Buffer.alloc(N * N * 3);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const h = await get(b.w + ((b.e - b.w) * i) / (N - 1), b.n - ((b.n - b.s) * j) / (N - 1)), o = (j * N + i) * 3;
    out[o] = Math.floor(h / 256); out[o + 1] = Math.floor(h) % 256; out[o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; // 0,25 m
  }
  await sharp(out, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, 'block.png'));

  const sid = meta.scene.scenes[0].id;
  const it = await (await fetch(`https://earth-search.aws.element84.com/v1/collections/sentinel-2-c1-l2a/items/${sid}`)).json() as { properties: Record<string, string>; assets: Record<string, { href: string }> };
  const epsg = Number(String(it.properties['proj:code'] ?? it.properties['proj:epsg']).replace('EPSG:', ''));
  const img = await (await fromUrl(it.assets.visual.href)).getImage(0), res = img.getResolution()[0], [ox, oy] = img.getOrigin();
  const P = (lon: number, lat: number) => { const [x, y] = utm(lon, lat, epsg % 100, Math.floor(epsg / 100) === 327); return [(x - ox) / res, (oy - y) / res]; };
  const cs = [P(b.w, b.n), P(b.e, b.n), P(b.w, b.s), P(b.e, b.s)];
  const x0 = Math.floor(Math.min(...cs.map((q) => q[0]))) - 2, x1 = Math.ceil(Math.max(...cs.map((q) => q[0]))) + 3, y0 = Math.floor(Math.min(...cs.map((q) => q[1]))) - 2, y1 = Math.ceil(Math.max(...cs.map((q) => q[1]))) + 3;
  const ras = (await img.readRasters({ window: [x0, y0, x1, y1], interleave: true })) as unknown as Uint8Array, W = x1 - x0;
  const rgb = Buffer.alloc(IMG * IMG * 3);
  for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) {
    const [px, py] = P(b.w + ((b.e - b.w) * (i + 0.5)) / IMG, b.n - ((b.n - b.s) * (j + 0.5)) / IMG), fx = px - x0 - 0.5, fy = py - y0 - 0.5;
    const a = Math.floor(fx), q = Math.floor(fy), u = fx - a, w = fy - q;
    for (let k = 0; k < 3; k++) {
      const g = (xx: number, yy: number) => ras[(yy * W + xx) * 3 + k];
      rgb[(j * IMG + i) * 3 + k] = Math.round(g(a, q) * (1 - u) * (1 - w) + g(a + 1, q) * u * (1 - w) + g(a, q + 1) * (1 - u) * w + g(a + 1, q + 1) * u * w);
    }
  }
  await sharp(rgb, { raw: { width: IMG, height: IMG, channels: 3 } }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(dir, 'block.jpg'));
  writeFileSync(join(dir, 'block.json'), JSON.stringify({
    center: [+lon0.toFixed(5), +lat0.toFixed(5)], halfKm: HALF_KM, n: N, top: Math.round(best[0]),
    scene: { id: sid, date: String(it.properties.datetime).slice(0, 10) },
    credit: 'Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). Copernicus Sentinel-2.',
  }));
  console.log(id, lon0, lat0, best[0]);
}
void main();
