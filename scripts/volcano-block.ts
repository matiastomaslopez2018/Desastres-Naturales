/*
 * Relieve e imagen de alta resolución para el modelo 3D con corte geológico, en public/data/volcano/<volcán>/:
 *   block.png   relieve de N×N (altura en m = R·256 + G + B/256; filas de norte a sur). Fuente: Copernicus DEM GLO-30.
 *   block.jpg   imagen Sentinel-2 L2A en color real de 10 m del mismo recuadro, la misma escena que usa el simulador.
 *   block.json  centro (el cráter, buscado como el punto más alto), medio lado del recuadro, escena y atribuciones.
 *   before.png  con --antes: el mismo relieve en febrero de 2000 (SRTM), solo el recuadro central de ±2,5 km y a menos de 1,6 km del
 *               centro; más afuera es igual al actual. Sirve para mostrar un domo o una caldera antes y después.
 *   npx tsx scripts/volcano-block.ts villarrica [escena,escena] [--centro=lon,lat] [--antes]
 *   --fundir=km                funde el corte entre dos escenas (la primera, al sur).
 *   --domo=diámetro,alto (m)   dibuja en el centro un domo posterior al relieve; before.png queda con el relieve medido, sin domo.
 *   --quebrada=ancho,hondo,"x,z;x,z"   (km) cava una quebrada posterior al relieve por ese recorrido (x al oeste, z al norte); before.png queda con el
 *                              relieve medido. --solo-relieve deja la foto como está.
 *   --zanja=largo,ancho,fondo,rumbo  km, km, km sobre el mar y grados: "antes" dibujado con un cráter alargado que hoy está relleno (ver --solo-relieve).
 *   --compuesta=desde,hasta    para montañas casi siempre nubladas: junta todas las escenas de esas fechas de la tesela de la primera escena, tapa nubes y
 *                              sombras y se queda, en cada punto, con un valor intermedio de los días despejados. Con una
 *                              tercera fecha, anterior, usa también las escenas desde entonces donde haya menos de 3 días.
 *   --giro=rumbo              gira el recuadro: rumbo (grados desde el norte) del lado izquierdo del corte, que sin giro es el este (90). Sirve para que el corte
 *                              pase a la vez por dos cimas. Queda anotado como `turn` en block.json. No se combina con --compuesta ni con --antes.
 * Sin escenas usa las de meta.json. --centro es para calderas, domos y escudos, donde el centro no es el punto más alto.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { fromUrl } from 'geotiff';
import { gunzipSync } from 'node:zlib';
import { VOLCANOES } from '../src/lib/volcano/presets';

const HALF_KM = 8, N = 641, IMG = 2048;
const args = process.argv.slice(2).filter((a) => !a.startsWith('--')), opt = (k: string) => process.argv.find((a) => a === `--${k}` || a.startsWith(`--${k}=`))?.split('=')[1] ?? (process.argv.includes(`--${k}`) ? '' : undefined);
const id = args[0] ?? 'villarrica';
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

/** Relieve de febrero de 2000 (SRTM de 1 segundo, dominio público) en la grilla del bloque, corregido por la diferencia media con el actual alrededor. */
async function old(b: { w: number; e: number; s: number; n: number }, now: Float64Array) {
  const la = Math.floor((b.s + b.n) / 2), lo = Math.floor((b.w + b.e) / 2), nm = `${la < 0 ? 'S' : 'N'}${String(Math.abs(la)).padStart(2, '0')}`;
  const z = gunzipSync(Buffer.from(await (await fetch(`https://elevation-tiles-prod.s3.amazonaws.com/skadi/${nm}/${nm}${lo < 0 ? 'W' : 'E'}${String(Math.abs(lo)).padStart(3, '0')}.hgt.gz`)).arrayBuffer()));
  const at = (lon: number, lat: number) => { const x = (lon - lo) * 3600, y = (la + 1 - lat) * 3600, i = Math.floor(x), j = Math.floor(y), u = x - i, w = y - j, g = (a: number, c: number) => z.readInt16BE(2 * (c * 3601 + a)); return (g(i, j) * (1 - u) + g(i + 1, j) * u) * (1 - w) + (g(i, j + 1) * (1 - u) + g(i + 1, j + 1) * u) * w; };
  const H = 100, n = 2 * H + 1, m = (N - 1) / 2, km = (2 * HALF_KM) / (N - 1), d = new Float64Array(n * n), ring: number[] = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = m - H + i, y = m - H + j, r = Math.hypot(i - H, j - H) * km;
    d[j * n + i] = now[y * N + x] - at(b.w + ((b.e - b.w) * x) / (N - 1), b.n - ((b.n - b.s) * y) / (N - 1)); if (r > 1.9 && r < 2.5) ring.push(d[j * n + i]);
  }
  const bias = ring.sort((p, q) => p - q)[ring.length >> 1], buf = Buffer.alloc(n * n * 3); let vol = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const r = Math.hypot(i - H, j - H) * km, t = Math.max(0, Math.min(1, (1.8 - r) / 0.25)), e = (d[j * n + i] - bias) * t * t * (3 - 2 * t); vol += (e * km * km) / 1000;
    const h = Math.max(0, now[(m - H + j) * N + m - H + i] - e), o = (j * n + i) * 3; buf[o] = Math.floor(h / 256); buf[o + 1] = Math.floor(h) % 256; buf[o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64;
  }
  await sharp(buf, { raw: { width: n, height: n, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, 'before.png'));
  return { half: H, date: '2000-02', bias: +bias.toFixed(1), km3: +vol.toFixed(2) };
}

/** Imagen sin nubes: en cada punto, un valor intermedio de los días en que ese punto se vio despejado. */
async function clear(b: { w: number; e: number; s: number; n: number }, tileId: string, from: string, to: string, rgb: Buffer, older = from) {
  const c = [(b.w + b.e) / 2, (b.s + b.n) / 2], used: { id: string; date: string }[] = [], shots: Uint8Array[] = [], raws: Uint8Array[] = [], P2 = IMG * IMG;
  const res = await (await fetch('https://earth-search.aws.element84.com/v1/search', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ collections: ['sentinel-2-c1-l2a'], intersects: { type: 'Point', coordinates: c }, datetime: `${older}T00:00:00Z/${to}T23:59:59Z`, query: { 'eo:cloud_cover': { lt: Number(opt('nubes') ?? 70) } }, limit: 250, sortby: [{ field: 'properties.eo:cloud_cover', direction: 'asc' }] }) })).json() as { features: { id: string; properties: Record<string, string>; assets: Record<string, { href: string }> }[] };
  for (const it of res.features.filter((x) => x.id.includes(tileId))) {
    const epsg = Number(String(it.properties['proj:code'] ?? it.properties['proj:epsg']).replace('EPSG:', '')), P = (lon: number, lat: number) => utm(lon, lat, epsg % 100, Math.floor(epsg / 100) === 327);
    const cs = [P(b.w, b.n), P(b.e, b.n), P(b.w, b.s), P(b.e, b.s)], X0 = Math.min(...cs.map((q) => q[0])) - 100, X1 = Math.max(...cs.map((q) => q[0])) + 100, Y0 = Math.min(...cs.map((q) => q[1])) - 100, Y1 = Math.max(...cs.map((q) => q[1])) + 100;
    const rd = async (k: string) => { const im = await (await fromUrl(it.assets[k].href)).getImage(0), r = im.getResolution()[0], [ox, oy] = im.getOrigin(), x0 = Math.floor((X0 - ox) / r), y0 = Math.floor((oy - Y1) / r), x1 = Math.min(im.getWidth(), Math.ceil((X1 - ox) / r)), y1 = Math.min(im.getHeight(), Math.ceil((oy - Y0) / r)); return { d: (await im.readRasters({ window: [x0, y0, x1, y1], interleave: true })) as unknown as Uint8Array, w: x1 - x0, h: y1 - y0, r, ox: ox + x0 * r, oy: oy - y0 * r }; };
    let vis, scl; try { [vis, scl] = await Promise.race([Promise.all([rd('visual'), rd('scl')]), new Promise<never>((_, no) => setTimeout(no, 90000, new Error('tardó demasiado')))]); } catch { console.warn('sin datos', it.id); continue; }
    // Nube, sombra o sin dato, con 60 m de margen alrededor.
    const bad = new Uint8Array(scl.w * scl.h), M = 3;
    for (let j = 0; j < scl.h; j++) for (let i = 0; i < scl.w; i++) if ([0, 1, 3, 8, 9, 10].includes(scl.d[j * scl.w + i])) for (let q = -M; q <= M; q++) for (let p = -M; p <= M; p++) { const x = i + p, y = j + q; if (x >= 0 && y >= 0 && x < scl.w && y < scl.h) bad[y * scl.w + x] = 1; }
    const s = new Uint8Array(P2 * 3), raw = new Uint8Array(P2 * 3); let ok = 0;
    for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) {
      const [x, y] = P(b.w + ((b.e - b.w) * (i + 0.5)) / IMG, b.n - ((b.n - b.s) * (j + 0.5)) / IMG), a = Math.floor((x - vis.ox) / vis.r), q = Math.floor((vis.oy - y) / vis.r), a2 = Math.floor((x - scl.ox) / scl.r), q2 = Math.floor((scl.oy - y) / scl.r);
      if (a >= vis.w || q >= vis.h || a2 >= scl.w || q2 >= scl.h) continue;
      const o = (q * vis.w + a) * 3, z = (j * IMG + i) * 3; raw[z] = vis.d[o]; raw[z + 1] = vis.d[o + 1]; raw[z + 2] = vis.d[o + 2]; if (bad[q2 * scl.w + a2] || vis.d[o + 2] > 165) continue;
      s[z] = vis.d[o]; s[z + 1] = vis.d[o + 1]; s[z + 2] = vis.d[o + 2]; if (s[z] + s[z + 1] + s[z + 2]) ok++;
    }
    if (ok > P2 * 0.03) { if (process.env.DUMP) { writeFileSync(`${process.env.DUMP}/${it.id}.raw`, raw); writeFileSync(`${process.env.DUMP}/${it.id}.ok`, s); } shots.push(s); raws.push(raw); used.push({ id: it.id, date: String(it.properties.datetime).slice(0, 10) }); }
  }
  let left = 0, few = 0;
  for (let z = 0; z < P2; z++) {
    let v: [number, number][] = []; for (let k = 0; k < shots.length; k++) { const s = shots[k], l = s[z * 3] * 0.3 + s[z * 3 + 1] * 0.6 + s[z * 3 + 2] * 0.1; if (l > 0) v.push([l, k]); }
    if (v.length < 3) few++;
    // Sin ningún día despejado: la máscara a veces toma por nube la roca clara o el vapor de la cumbre. Se prueba con los tres días más oscuros, si no son ni sombra ni nube.
    if (!v.length) {
      const w: [number, number][] = []; for (let k = 0; k < raws.length; k++) { const s = raws[k], l = s[z * 3] * 0.3 + s[z * 3 + 1] * 0.6 + s[z * 3 + 2] * 0.1; if (l > 25 && l < 95) w.push([l, k]); }
      if (!w.length) { left++; continue; } w.sort((p, q) => p[0] - q[0]); const n = Math.min(3, w.length);
      for (let k = 0; k < 3; k++) { let m = 0; for (let q = 0; q < n; q++) m += raws[w[q][1]][z * 3 + k]; rgb[z * 3 + k] = Math.max(1, Math.round(m / n)); } continue;
    }
    const now = v.filter((q) => used[q[1]].date >= from); if (now.length > 2) v = now;
    v.sort((p, q) => p[0] - q[0]); const lo = Math.floor((v.length - 1) * 0.3), hi = Math.max(lo, Math.floor((v.length - 1) * 0.55));
    for (let k = 0; k < 3; k++) { let m = 0; for (let q = lo; q <= hi; q++) m += shots[v[q][1]][z * 3 + k]; rgb[z * 3 + k] = Math.max(1, Math.round(m / (hi - lo + 1))); }
  }
  // Huecos que quedaron: se rellenan con el promedio de los vecinos, de afuera hacia adentro.
  for (let hole = left, pass = 0; hole && left < P2 * 0.03 && pass < 200; pass++) { const src = Buffer.from(rgb); hole = 0; for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) { const z = (j * IMG + i) * 3; if (src[z] + src[z + 1] + src[z + 2]) continue; const s = [0, 0, 0]; let c2 = 0; for (let q = -2; q <= 2; q++) for (let p = -2; p <= 2; p++) { const x = i + p, y = j + q, o = (y * IMG + x) * 3; if (x < 0 || y < 0 || x >= IMG || y >= IMG || !(src[o] + src[o + 1] + src[o + 2])) continue; for (let k = 0; k < 3; k++) s[k] += src[o + k]; c2++; } if (c2) for (let k = 0; k < 3; k++) rgb[z + k] = Math.max(1, Math.round(s[k] / c2)); else hole++; } }
  console.log(`compuesta: ${left} puntos rellenados, ${used.length} escenas, ${((100 * few) / P2).toFixed(1)} % de los puntos con menos de 3 días despejados`);
  return { left, used: used.sort((p, q) => p.date.localeCompare(q.date)) };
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
  const fixed = opt('centro')?.split(',').map(Number), lon0 = fixed?.[0] ?? sx / c, lat0 = fixed?.[1] ?? sy / c, dLat = HALF_KM / 111.32, dLon = HALF_KM / (111.32 * Math.cos((lat0 * Math.PI) / 180));
  const b = { w: lon0 - dLon, e: lon0 + dLon, s: lat0 - dLat, n: lat0 + dLat };
  const giro = Number(opt('giro') || 90); if (giro !== 90 && (opt('compuesta') || opt('antes') !== undefined)) throw new Error('--giro no se combina con --compuesta ni con --antes');
  /** Punto del recuadro (u hacia la derecha y v hacia abajo, de 0 a 1) en longitud y latitud. */
  const at = (u: number, v: number): [number, number] => { const t = (giro * Math.PI) / 180, e = 2 * u - 1, n = 1 - 2 * v; return [lon0 + dLon * (e * Math.sin(t) - n * Math.cos(t)), lat0 + dLat * (e * Math.cos(t) + n * Math.sin(t))]; };
  const out = Buffer.alloc(N * N * 3), now = new Float64Array(N * N);
  const put = (buf: Buffer, o: number, h: number) => { buf[o] = Math.floor(h / 256); buf[o + 1] = Math.floor(h) % 256; buf[o + 2] = Math.floor((h - Math.floor(h)) * 4) * 64; }; // 0,25 m
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    // El mar puede dar alturas apenas negativas, que no entran en el formato.
    const h = Math.max(0, await get(...at(i / (N - 1), j / (N - 1)))); now[j * N + i] = h; put(out, (j * N + i) * 3, h);
  }
  const [dd, dh] = opt('domo')?.split(',').map(Number) ?? [], m = (N - 1) / 2, km = (2 * HALF_KM) / (N - 1);
  let before: { half: number; date?: string; bias?: number; km3?: number; drawn?: string } | undefined;
  if (dd) {
    // El relieve es anterior al domo: se guarda el medido como "antes" y se le suma un domo de las medidas publicadas.
    const H = 100, n = 2 * H + 1, buf = Buffer.alloc(n * n * 3), base = now[m * N + m];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) put(buf, (j * n + i) * 3, now[(m - H + j) * N + m - H + i]);
    await sharp(buf, { raw: { width: n, height: n, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, 'before.png'));
    for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const q = (Math.hypot(i, j) * km * 2000) / dd, o = (m + j) * N + m + i; if (q < 1) { now[o] = Math.max(now[o], base + dh * Math.sqrt(1 - q * q)); put(out, o * 3, now[o]); } }
    before = { half: H, drawn: `domo de ${dd} m de ancho y ${dh} m de alto` };
  } else if (opt('quebrada')) {
    // El relieve es anterior a la quebrada: se guarda el medido como "antes" y se cava con las medidas publicadas.
    const [qw, qd, ...rest] = opt('quebrada')!.split(','), pts = rest.join(',').split(';').map((p) => p.split(',').map(Number)), hw = Number(qw) / 2, dp = Number(qd) * 1000;
    const len = pts.slice(1).map((p, k) => Math.hypot(p[0] - pts[k][0], p[1] - pts[k][1])), tot = len.reduce((p, q) => p + q, 0), H = Math.min(m, Math.ceil((Math.max(...pts.flat().map(Math.abs)) + hw + 0.1) / km)), n = 2 * H + 1, buf = Buffer.alloc(n * n * 3); let area = 0, vol = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const y = m - H + j, xx = m - H + i, h = now[y * N + xx], x = -(i - H) * km, z = -(j - H) * km; put(buf, (j * n + i) * 3, h);
      let best = 9, at = 0, run = 0;
      for (let k = 1; k < pts.length; k++) { const [ax, az] = pts[k - 1], [bx, bz] = pts[k], t = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (z - az) * (bz - az)) / len[k - 1] ** 2)), d = Math.hypot(x - ax - t * (bx - ax), z - az - t * (bz - az)); if (d < best) { best = d; at = run + t * len[k - 1]; } run += len[k - 1]; }
      const a = at / tot, sm = (p: number, q: number, v: number) => { const t = Math.max(0, Math.min(1, (v - p) / (q - p))); return t * t * (3 - 2 * t); }, w = hw * (0.45 + 0.55 * sm(0, 0.35, a)) * (1 + 0.10 * Math.sin(at * 11) + 0.07 * Math.sin(at * 23 + x * 9));
      const cut = dp * sm(0, 0.18, a + 0.03) * (1 - 0.8 * sm(0.62, 1, a)) * (1 - sm(0.22, 1, best / w)); if (cut < 1) continue;
      area += km * km; vol += (cut / 1000) * km * km; now[y * N + xx] = Math.max(0, h - cut); put(out, (y * N + xx) * 3, now[y * N + xx]);
    }
    console.log(`quebrada: ${tot.toFixed(1)} km de largo, ${area.toFixed(2)} km², ${(vol * 1000).toFixed(0)} millones de m³`);
    await sharp(buf, { raw: { width: n, height: n, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, 'before.png'));
    before = { half: H, drawn: `quebrada de ${tot.toFixed(1)} km de largo, hasta ${qw} km de ancho y ${dp} m de hondo` };
  } else if (opt('zanja')) {
    // El relieve ya tiene el cráter relleno: se dibuja como "antes" el cráter alargado y abierto en las dos puntas, con las medidas publicadas.
    const [zl, zw, zf, az] = opt('zanja')!.split(',').map(Number), H = Math.ceil((zl / 2 + 0.2) / km), n = 2 * H + 1, buf = Buffer.alloc(n * n * 3), t0 = (az * Math.PI) / 180; let vol = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const h = now[(m - H + j) * N + m - H + i], e = (i - H) * km, no = -(j - H) * km, l = Math.abs(no * Math.cos(t0) + e * Math.sin(t0)) / (zl / 2), a = Math.abs(e * Math.cos(t0) - no * Math.sin(t0)) / (zw / 2);
      const cut = Math.min(h, zf * 1000 + 200 * l * l + 380 * a ** 1.35 * (0.9 + 0.2 * Math.sin(no * 19)) + 600 * Math.max(0, l - 0.85)); vol += ((h - cut) / 1000) * km * km; put(buf, (j * n + i) * 3, cut);
    }
    console.log(`zanja: ${(vol * 1000).toFixed(1)} millones de m³`);
    await sharp(buf, { raw: { width: n, height: n, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, 'before.png'));
    before = { half: H, drawn: `cráter de ${zl * 1000} por ${zw * 1000} m, con el fondo a ${zf * 1000} m sobre el mar` };
  } else if (opt('antes') !== undefined) before = await old(b, now);
  await sharp(out, { raw: { width: N, height: N, channels: 3 } }).png({ compressionLevel: 9 }).toFile(join(dir, 'block.png'));

  if (opt('solo-relieve') !== undefined) { const p = join(dir, 'block.json'), o = JSON.parse(readFileSync(p, 'utf8')); writeFileSync(p, JSON.stringify({ ...o, ...(before ? { before } : {}) })); return; }
  // Escenas en orden: cada una completa los píxeles sin datos (negros) que dejó la anterior.
  const ids = args[1]?.split(',') ?? meta.scene.scenes.map((x) => x.id), used: { id: string; date: string }[] = [];
  // --fundir=km: borde este-oeste entre dos escenas; la segunda se mezcla de a poco sobre la primera hasta esa distancia al sur del corte.
  const mix = (Number(opt('fundir') ?? 0) / (2 * HALF_KM)) * IMG, edge = new Int32Array(IMG).fill(IMG);
  const rgb = Buffer.alloc(IMG * IMG * 3); let left = IMG * IMG;
  const mixd = opt('compuesta')?.split(',');
  if (mixd) { const c = await clear(b, ids[0].split('_')[1], mixd[0], mixd[1], rgb, mixd[2]); left = c.left; used.push(...c.used); }
  for (const sid of mixd ? [] : ids) {
    if (!left) break;
    const it = await (await fetch(`https://earth-search.aws.element84.com/v1/collections/sentinel-2-c1-l2a/items/${sid}`)).json() as { properties: Record<string, string>; assets: Record<string, { href: string }> };
    const epsg = Number(String(it.properties['proj:code'] ?? it.properties['proj:epsg']).replace('EPSG:', ''));
    const img = await (await fromUrl(it.assets.visual.href)).getImage(0), res = img.getResolution()[0], [ox, oy] = img.getOrigin();
    const P = (lon: number, lat: number) => { const [x, y] = utm(lon, lat, epsg % 100, Math.floor(epsg / 100) === 327); return [(x - ox) / res, (oy - y) / res]; };
    const cs = [P(...at(0, 0)), P(...at(1, 0)), P(...at(0, 1)), P(...at(1, 1))], xs = cs.map((q) => q[0]), ys = cs.map((q) => q[1]);
    const x0 = Math.max(0, Math.floor(Math.min(...xs)) - 2), x1 = Math.min(img.getWidth(), Math.ceil(Math.max(...xs)) + 3), y0 = Math.max(0, Math.floor(Math.min(...ys)) - 2), y1 = Math.min(img.getHeight(), Math.ceil(Math.max(...ys)) + 3);
    if (x1 - x0 < 3 || y1 - y0 < 3) continue;
    const ras = (await img.readRasters({ window: [x0, y0, x1, y1], interleave: true })) as unknown as Uint8Array, W = x1 - x0, H = y1 - y0, before = left;
    for (let j = 0; j < IMG; j++) for (let i = 0; i < IMG; i++) {
      const o = (j * IMG + i) * 3, full = rgb[o] || rgb[o + 1] || rgb[o + 2], t = full && used.length && j >= edge[i] ? Math.min(1, (j - edge[i]) / mix) : 1; if (full && !(t < 1)) continue;
      const [px, py] = P(...at((i + 0.5) / IMG, (j + 0.5) / IMG)), fx = px - x0 - 0.5, fy = py - y0 - 0.5;
      const a = Math.floor(fx), q = Math.floor(fy), u = fx - a, w = fy - q;
      if (a < 0 || q < 0 || a + 1 >= W || q + 1 >= H) continue;
      const g = (xx: number, yy: number, k: number) => ras[(yy * W + xx) * 3 + k], none = (xx: number, yy: number) => !(g(xx, yy, 0) + g(xx, yy, 1) + g(xx, yy, 2));
      if (none(a, q) || none(a + 1, q) || none(a, q + 1) || none(a + 1, q + 1)) continue;
      for (let k = 0; k < 3; k++) { const v = Math.max(1, Math.round(g(a, q, k) * (1 - u) * (1 - w) + g(a + 1, q, k) * u * (1 - w) + g(a, q + 1, k) * (1 - u) * w + g(a + 1, q + 1, k) * u * w)); rgb[o + k] = full ? Math.round(v + (rgb[o + k] - v) * t * t * (3 - 2 * t)) : v; }
      if (!full) left--; if (!used.length) edge[i] = Math.min(edge[i], j);
    }
    if (left < before) used.push({ id: sid, date: String(it.properties.datetime).slice(0, 10) });
  }
  if (left > IMG * IMG * 0.001) console.warn(`Atención: ${((100 * left) / IMG / IMG).toFixed(1)} % de la imagen sin datos`);
  await sharp(rgb, { raw: { width: IMG, height: IMG, channels: 3 } }).jpeg({ quality: 82, mozjpeg: true }).toFile(join(dir, 'block.jpg'));
  writeFileSync(join(dir, 'block.json'), JSON.stringify({
    center: [+lon0.toFixed(5), +lat0.toFixed(5)], halfKm: HALF_KM, n: N, ...(giro !== 90 ? { turn: giro } : {}), top: Math.round(best[0]),
    scene: used[mixd ? used.length - 1 : 0], scenes: used, ...(mixd ? { composite: true } : {}), ...(before ? { before } : {}),
    credit: 'Copernicus DEM GLO-30 © DLR e.V. 2010–2014 y © Airbus Defence and Space GmbH 2014–2018, provisto por COPERNICUS (Unión Europea y ESA). Copernicus Sentinel-2.' + (before?.date ? ' Relieve anterior: NASA SRTM (febrero de 2000).' : ''),
  }));
  console.log(id, lon0, lat0, best[0]);
}
void main();
