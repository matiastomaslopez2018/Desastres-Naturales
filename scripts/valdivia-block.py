"""
Arma el bloque del modelo 3D de Valdivia 1960: public/data/quake/valdivia1960/.
  python scripts/valdivia-block.py CARPETA
En CARPETA: gmrt.asc (GMRT GridServer, relieve y fondo del mar), sam.xyz (Slab2 Sudamérica, profundidad),
bm.jpg (NASA Blue Marble por GIBS, 79-69° O, 47,5-36° S), seq60.csv y mod.csv (catálogo ComCat del USGS).

El campo de subida y bajada sigue el mapa y el perfil de Plafker y Savage (USGS OFR 2010-1152, figs. 1 y 7B):
las dos líneas de cambio cero se leyeron de la figura 1 y el corte, del perfil B. Hacia la fosa no hubo
mediciones: ahí el valor se mantiene y baja de a poco, solo para dibujar.
"""
import csv, json, sys
from pathlib import Path
import numpy as np
from PIL import Image

src, out = Path(sys.argv[1]), Path(__file__).resolve().parent.parent / 'public/data/quake/valdivia1960'
out.mkdir(parents=True, exist_ok=True)
W, H, L0, L1, B0, B1 = 400, 680, -77.2, -70.2, -36.4, -45.5  # columnas O-E, filas N-S
lon, lat = np.linspace(L0, L1, W), np.linspace(B0, B1, H)

g = open(src / 'gmrt.asc'); hd = dict(g.readline().split() for _ in range(6)); z = np.loadtxt(g)
cs, x0, y0, nr = float(hd['cellsize']), float(hd['xllcorner']), float(hd['yllcorner']), int(hd['nrows'])
def bil(a, fx, fy):
    i, j = np.clip(fx.astype(int), 0, a.shape[1] - 2), np.clip(fy.astype(int), 0, a.shape[0] - 2); u, v = fx - i, fy - j
    return (a[j, i] * (1 - u) + a[j, i + 1] * u) * (1 - v) + (a[j + 1, i] * (1 - u) + a[j + 1, i + 1] * u) * v
LO, LA = np.meshgrid(lon, lat)
top = bil(z, (LO - x0) / cs - 0.5, nr - 0.5 - (LA - y0) / cs) / 1000

# Techo de la placa de Nazca. Fuera de Slab2: al oeste se une con el fondo del mar, al este sigue con la misma pendiente.
rows = {}
for l in open(src / 'sam.xyz'):
    a, b, c = l.split(',')
    if c.strip() != 'NaN' and B1 - 0.2 < float(b) < B0 + 0.2: rows.setdefault(round(float(b), 2), []).append((float(a) - 360, float(c)))
sl, trench = [], []
keys = sorted((k for k in rows if len(rows[k]) > 24), reverse=True)  # al sur de la última fila larga, se repite esa
for k in keys:
    r = sorted(rows[k]); X, Y = np.array([p[0] for p in r]), np.array([p[1] for p in r])
    s = np.interp(lon, X, Y, left=np.nan, right=np.nan); e = lon > X[-1]
    if e.any(): s[e] = Y[-1] + (Y[-1] - Y[-6]) / (X[-1] - X[-6]) * (lon[e] - X[-1])
    sl.append(s); trench.append(X[0])
sl, ks = np.array(sl), np.array(keys); print('Slab2 hasta', keys[-1])
def rowmix(a):
    f = np.clip(np.interp(-lat, -ks, np.arange(len(ks))), 0, len(ks) - 1.001); i = f.astype(int); u = (f - i)[:, None]
    return a[i] * (1 - u) + a[i + 1] * u
wedge = np.interp(-lat, -ks, trench); wedge = np.convolve(np.pad(wedge, 20, 'edge'), np.ones(41) / 41, 'valid')
filled = np.where(np.isnan(sl), 0, sl); has = rowmix((~np.isnan(sl)).astype(float)) > 0.999; slab = np.where(has, rowmix(filled), np.nan)
GAP = 0.2
for j in range(H):
    s = slab[j]; ok = np.where(~np.isnan(s) & (lon > wedge[j] + 0.05))[0][0]; a = np.searchsorted(lon, lon[ok] - GAP)
    s[:a] = top[j, :a]; t = np.linspace(0, 1, ok - a + 1); s[a:ok + 1] = top[j, a] * (1 - t) + s[ok] * t
slab = np.minimum(slab, top)

# Subida y bajada del suelo (m).
def geo(x, y): t = (y - 45) / 1685; return -76 + 4 * (x - (180 + 45 * t)) / (570 - 88 * t), -(40 + (y - 549) / 176.25)
west = [geo(*p) for p in [(525, 75), (530, 350), (520, 470), (490, 590), (455, 720), (430, 830), (405, 950), (392, 1100), (385, 1250), (375, 1400), (365, 1560)]]
east = [geo(*p) for p in [(690, 75), (690, 250), (688, 500), (660, 590), (620, 700), (600, 830), (580, 1000), (550, 1200), (520, 1400), (490, 1560)]]
line = lambda p: np.interp(-lat, [-q[1] for q in p], [q[0] for q in p])
xw, xe = line(west)[:, None], line(east)[:, None]; km = 111.32 * np.cos(np.radians(LA)); d = (LO - xw) * km; u = (LO - xw) / (xe - xw)
prof = np.where(d < 0, np.interp(-d, [0, 6, 16, 28, 70, 110], [0, 0.9, 3.1, 5.8, 5.2, 3.0]), np.interp(u, [0, 0.13, 0.34, 0.6, 0.85, 1, 1.3, 1.55, 2.2], [0, -1.2, -1.8, -1.35, -0.45, 0, 0.6, 0.6, 0]))
prof = np.where(slab >= top - 0.05, 0, prof)
ends = np.clip((-37.0 - LA) / 0.8, 0, 1); disp = prof * ends * ends * (3 - 2 * ends)
for ax in (0, 1): disp = np.apply_along_axis(lambda v: np.convolve(np.pad(v, 4, 'edge'), np.ones(9) / 9, 'valid'), ax, disp)

def pack(a, lo, hi): return np.clip((a - lo) / (hi - lo) * 65535, 0, 65535).round().astype('uint16')
h16, s16, d8 = pack(top, -8, 6), pack(slab, -300, 6), np.clip((disp + 2.5) / 9 * 255, 0, 255).round().astype('uint8')
Image.fromarray(np.dstack([h16 >> 8, h16 & 255, d8]).astype('uint8')).save(out / 'block.png', optimize=True)
Image.fromarray(np.dstack([s16 >> 8, s16 & 255, np.zeros_like(d8)]).astype('uint8')).save(out / 'slab.png', optimize=True)
b = Image.open(src / 'bm.jpg'); px = lambda x, y: ((x + 79) / 10 * b.width, (-36 - y) / 11.5 * b.height)
b.crop(tuple(int(v) for v in (*px(L0, B0), *px(L1, B1)))).resize((1200, 2040), Image.LANCZOS).save(out / 'block.jpg', quality=86)

def quakes(f):
    q = []
    for r in csv.DictReader(open(src / f, encoding='utf8')):
        o, a = float(r['longitude']), float(r['latitude'])
        if L0 < o < L1 and B1 < a < B0: q.append((r['time'], round(o, 2), round(a, 2), round(float(r['depth'] or 0)), float(r['mag']) if r['mag'] else None))
    return q
seq = quakes('seq60.csv'); main = next(i for i, q in enumerate(seq) if q[4] == 9.5)
json.dump({'w': W, 'h': H, 'lon': [L0, L1], 'lat': [B0, B1], 'height': [-8, 6], 'slab': [-300, 6], 'disp': [-2.5, 6.5],
  'before': [list(q[1:]) for q in seq[:main]], 'after': [list(q[1:]) for q in seq[main + 1:]], 'modern': [list(q[1:]) for q in quakes('mod.csv')]}, open(out / 'block.json', 'w'), separators=(',', ':'))

at = lambda a, o, l: float(a[np.abs(lat - l).argmin(), np.abs(lon - o).argmin()])
for n, o, l in [('Valdivia', -73.24, -39.81), ('Guafo', -74.71, -43.59), ('Guamblin', -75.08, -44.85), ('Chaihuin', -73.58, -39.95), ('Llico', -73.83, -41.28), ('Maullin', -73.6, -41.6), ('Tirua', -73.5, -38.15), ('Mocha', -73.92, -38.37), ('Caulle', -72.2, -40.52), ('hipocentro', -73.407, -38.143)]:
    print(n, 'suelo', round(at(top, o, l), 2), 'placa', round(at(slab, o, l), 1), 'cambio', round(at(disp, o, l), 2))
print(len(seq), main, {f.name: f.stat().st_size for f in out.iterdir()})
