"""
Arma el bloque del modelo 3D de Turquía 2023 (falla que se corre de costado): public/data/quake/turquia2023/.
python scripts/turquia-block.py CARPETA

En la carpeta: gmrt.asc (GMRT), bm.jpg (NASA Blue Marble por GIBS), simple.json (líneas de ruptura del USGS, Reitman
et al., 2023), ffm1.json y ffm2.json (modelos de falla finita del USGS), disp1.txt y disp2.txt (deformación que publica
el USGS, para comparar), mmi1.json y mmi2.json (ShakeMap), faults.json (fallas activas, GEM/EMME), after.csv, modern.csv.

Qué se hace: el deslizamiento de los modelos del USGS se pasa a la línea de falla cartografiada, puesta vertical y hasta
20 km de profundidad. Con eso se calcula cuánto se corre el suelo (Okada, 1985, deslizamiento de rumbo). Las velocidades
con que avanza la rotura son las de Liu et al. (2023).
"""
import csv, json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from subduction_block import bil

SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent / 'public/data/quake/turquia2023'; OUT.mkdir(parents=True, exist_ok=True)
L0, L1, B0, B1, W, H = 35.2, 39.6, 39.0, 35.6, 480, 466
KX, KY = 111.32 * np.cos(np.radians(37.3)), 111.32
lon, lat = np.linspace(L0, L1, W), np.linspace(B0, B1, H); LO, LA = np.meshgrid(lon, lat); E, N = (LO - 37.4) * KX, (LA - 37.3) * KY
km = lambda p: np.array([[(x - 37.4) * KX, (y - 37.3) * KY] for x, y, *_ in p])
STEP, DEPTHS = 4.0, np.arange(0, 21, 4.0)

# --- Líneas de falla
lines = [l for f in json.load(open(SRC / 'simple.json', encoding='utf8'))['features'] for l in f['geometry']['coordinates'][:1] or [[]]]
def chain(ids):
    """Une tramos dados como (número, al revés)."""
    return np.vstack([km(lines[i][::-1] if r else lines[i]) for i, r in ids])
def even(p, step=STEP):
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; k = np.r_[True, np.diff(d) > 1e-6]; p, d = p[k], d[k]; s = np.linspace(0, d[-1], max(2, round(d[-1] / step) + 1))
    q = np.column_stack([np.interp(s, d, p[:, 0]), np.interp(s, d, p[:, 1])]); r = q.copy(); r[1:-1] = (q[:-2] + 2 * q[1:-1] + q[2:]) / 4; return r
main = chain([(5, 0), (3, 1), (4, 1), (2, 1), (1, 1), (0, 0), (22, 0), (6, 0)])
splay = chain([(9, 1)])
# La rotura empezó bajo una falla chica (Narlı): se prolonga al sur hasta pasar por debajo del foco del USGS.
splay = np.vstack([km([(36.985, 37.16)]), splay])
cardak = chain([(12, 0), (11, 0), (15, 0), (16, 0)])
faults = [dict(ev=1, p=even(splay)), dict(ev=1, p=even(main)), dict(ev=2, p=even(cardak))]

# --- Deslizamiento del USGS sobre esas líneas
def patches(f):
    g = json.load(open(SRC / f, encoding='utf8'))['features']; c = np.array([np.mean([q[:3] for q in x['geometry']['coordinates'][0][:4]], axis=0) for x in g])
    return np.column_stack([(c[:, 0] - 37.4) * KX, (c[:, 1] - 37.3) * KY, c[:, 2] / 1000]), np.array([x['properties']['slip'] for x in g])
ffm = {1: patches('ffm1.json'), 2: patches('ffm2.json')}
n0 = 11 * 8
for k, f in enumerate(faults):
    P, S = ffm[f['ev']]; mid = (f['p'][:-1] + f['p'][1:]) / 2; zs = (DEPTHS[:-1] + DEPTHS[1:]) / 2; slip = np.zeros((len(mid), len(zs)))
    for i, m in enumerate(mid):
        for j, z in enumerate(zs):
            w = np.exp(-((np.hypot(P[:, 0] - m[0], P[:, 1] - m[1])) / 6) ** 2 - ((P[:, 2] - max(z, 2.5)) / 3) ** 2) + 1e-12
            near = np.hypot(P[:, 0] - m[0], P[:, 1] - m[1]).min(); slip[i, j] = (w * S).sum() / w.sum() * np.exp(-max(0, near - 8) / 8)
    # En las puntas la rotura se apaga.
    s = np.arange(len(mid)) * STEP; end = np.minimum(np.clip((s + 4) / 12, 0, 1) if k else 1, np.clip((s[-1] - s + 4) / 12, 0, 1) if k else 1); f['slip'] = slip * np.reshape(end, (-1, 1)) if np.ndim(end) else slip

# --- Tiempo en que se rompe cada punto (s desde el comienzo de cada terremoto)
arc = lambda p: np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
hyp1, hyp2 = km([(37.0143, 37.2256)])[0], km([(37.1962, 38.0106)])[0]
a = arc(faults[0]['p']); i0 = np.hypot(*(faults[0]['p'] - hyp1).T).argmin(); faults[0]['t'] = np.abs(a - a[i0]) / 2.5
join = faults[0]['p'][-1]; T0 = faults[0]['t'][-1]; a = arc(faults[1]['p']); i1 = np.hypot(*(faults[1]['p'] - join).T).argmin(); d = a - a[i1]; faults[1]['t'] = T0 + np.where(d > 0, d / 3.5, -d / 2.5)
a = arc(faults[2]['p']); i2 = np.hypot(*(faults[2]['p'] - hyp2).T).argmin(); d = a - a[i2]; far = np.abs(d); faults[2]['t'] = np.minimum(far, 32) / 4 + np.maximum(0, far - 32) / np.where(d > 0, 3.0, 2.7)

# --- Cuánto se corre el suelo: Okada (1985), falla vertical, deslizamiento de rumbo hacia la izquierda
def okada(e, n, L, top, bot):
    """Corrimiento (x a lo largo, y a la izquierda) por 1 m, con la falla de x=0 a x=L."""
    a = 0.5  # mu / (lambda + mu)
    def f(x, h):
        q = np.where(np.abs(n) < 0.05, 0.05 * np.sign(n) + (n == 0) * 0.05, n); R = np.sqrt(x * x + h * h + q * q); lr = np.log(R + h)
        I1 = -a / 2 * x * q / (R + h) ** 2; I3 = a / 2 * (h / (R + h) + q * q / (R + h) ** 2 - lr); I2 = -a * lr - I3
        return -(x * q / (R * (R + h)) + np.arctan(x * h / (q * R)) + I1) / (2 * np.pi), -(q * q / (R * (R + h)) + I2) / (2 * np.pi)
    r = [f(e, bot), f(e, top), f(e - L, bot), f(e - L, top)]
    return tuple(r[0][k] - r[1][k] - r[2][k] + r[3][k] for k in (0, 1))
def ground(ev, e, n):
    ue, un = np.zeros_like(e), np.zeros_like(e)
    for f in faults:
        if f['ev'] != ev: continue
        for (p, q), row in zip(zip(f['p'][:-1], f['p'][1:]), f['slip']):
            t = q - p; L = np.hypot(*t); c, s = t / L; x, y = (e - p[0]) * c + (n - p[1]) * s, -(e - p[0]) * s + (n - p[1]) * c
            for z0, z1, u in zip(DEPTHS[:-1], DEPTHS[1:], row):
                if u < 0.05: continue
                ux, uy = okada(x, y, L, z0, z1); ue += u * (ux * c - uy * s); un += u * (ux * s + uy * c)
    return ue, un
u1, u2 = ground(1, E, N), ground(2, E, N)

mw = lambda ev: (np.log10(sum(3.2e10 * STEP * 4 * 1e6 * f['slip'].sum() for f in faults if f['ev'] == ev)) - 9.05) / 1.5
print('Mw', round(mw(1), 2), round(mw(2), 2), 'máx', [round(float(f['slip'].max()), 1) for f in faults], 'largo', [round(arc(f['p'])[-1]) for f in faults], 'dura', [round(float(f['t'].max())) for f in faults], 'suelo', [(round(float(v.min()), 2), round(float(v.max()), 2)) for v in (*u1, *u2)])
for ev, u in ((1, u1), (2, u2)):
    # Contra la deformación que publica el USGS con su propio modelo.
    o = np.loadtxt(SRC / f'disp{ev}.txt', comments='#'); k = (o[:, 0] > L0 + .1) & (o[:, 0] < L1 - .1) & (o[:, 1] > B1 + .1) & (o[:, 1] < B0 - .1); o = o[k]; e, n = ground(ev, (o[:, 0] - 37.4) * KX, (o[:, 1] - 37.3) * KY)
    far = np.min([np.min(np.hypot(((o[:, 0] - 37.4) * KX)[:, None] - f['p'][:, 0], ((o[:, 1] - 37.3) * KY)[:, None] - f['p'][:, 1]), axis=1) for f in faults if f['ev'] == ev], axis=0) > 12
    print('sismo', ev, 'puntos', far.sum(), 'correlación este y norte', round(np.corrcoef(e[far], o[far, 3])[0, 1], 3), round(np.corrcoef(n[far], o[far, 4])[0, 1], 3), 'error típico m', round(float(np.sqrt(np.mean((e - o[:, 3])[far] ** 2 + (n - o[:, 4])[far] ** 2))), 2), 'señal', round(float(np.sqrt(np.mean(o[far, 3] ** 2 + o[far, 4] ** 2))), 2))
for f, nm in zip(faults, ('Narlı', 'principal', 'Çardak')): print(nm, 'corrimiento en la superficie, cada 20 km', f['slip'][::5, 0].round(1))

# --- Llegada de la sacudida: el punto de la falla que primero la manda (3,3 km/s)
def arrive(ev):
    t = np.full(E.shape, 1e9)
    for f in faults:
        if f['ev'] == ev:
            q = even(f['p'], 2); tt = np.interp(arc(q), arc(f['p']) * arc(q)[-1] / arc(f['p'])[-1], f['t'])
            for p, s in zip(q, tt): t = np.minimum(t, s + np.hypot(E - p[0], N - p[1]) / 3.3)
    return t
def dist(polys):
    d = np.full(E.shape, 99.0)
    for p in polys:
        for a, b in zip(p[:-1], p[1:]):
            t = b - a; L2 = max(1e-9, t @ t); k = np.clip(((E - a[0]) * t[0] + (N - a[1]) * t[1]) / L2, 0, 1); d = np.minimum(d, np.hypot(E - a[0] - k * t[0], N - a[1] - k * t[1]))
    return d
a1, a2 = arrive(1), arrive(2); near = dist([f['p'] for f in faults])
known = [km(f['geometry']['coordinates']) for f in json.load(open(SRC / 'faults.json', encoding='utf8'))['features'] if any(L0 - .5 < p[0] < L1 + .5 and B1 - .5 < p[1] < B0 + .5 for p in f['geometry']['coordinates']) and f['properties'].get('slip_type') != 'Reverse']
other = dist(known)
# Antes del terremoto: el suelo se dobla a los dos lados del límite de placas (arcotangente, 15 km de zona trabada).
plate = np.vstack([km([(36.36, 35.0), (36.38, 35.9)]), faults[1]['p'][2:], km([(38.75, 38.2), (39.18, 38.39), (39.6, 38.56), (40.4, 38.86)])])
d0 = dist([plate]); y = np.interp(E.ravel(), *plate[np.argsort(plate[:, 0])].T).reshape(E.shape); side = np.where(N > y, 1, -1); low = N < plate[2:4, 1].mean(); side = np.where(low, np.where(E < np.interp(N, *plate[:8][np.argsort(plate[:8, 1])][:, ::-1].T), 1, -1), side)
bend = side * np.arctan(d0 / 15) * 2 / np.pi

# --- Sacudida (ShakeMap): lo más fuerte de los dos terremotos
def shake(f):
    m = json.load(open(SRC / f)); x, y = (m['domain']['axes'][k] for k in 'xy'); v = np.array([np.nan if q is None else q for q in m['ranges']['MMI']['values']], float).reshape(m['ranges']['MMI']['shape'][-2:]); v = np.nan_to_num(v, nan=2.0)
    return bil(v, (LO - x['start']) / (x['stop'] - x['start']) * (x['num'] - 1), (LA - y['start']) / (y['stop'] - y['start']) * (y['num'] - 1))
m1, m2 = shake('mmi1.json'), shake('mmi2.json'); mmi = np.maximum(m1, m2)
at = lambda a, lo, la: float(a[np.abs(lat - la).argmin(), np.abs(lon - lo).argmin()])
for n, lo, la in [('Antakya', 36.16, 36.20), ('Kahramanmaraş', 36.92, 37.58), ('Gaziantep', 37.38, 37.07), ('Adıyaman', 38.28, 37.76), ('Malatya', 38.32, 38.35), ('İslahiye', 36.63, 37.03), ('Nurdağı', 36.74, 37.18), ('Elbistan', 37.2, 38.2), ('Alepo', 37.16, 36.20), ('Adana', 35.32, 37.0), ('Diyarbakır', 40.2, 37.9), ('EKZ1', 37.19, 38.06)]:
    print(n, 'intensidad', round(at(m1, lo, la), 1), round(at(m2, lo, la), 1), 'corrimiento 1', [round(at(v, lo, la), 2) for v in u1], '2', [round(at(v, lo, la), 2) for v in u2], 'llega', round(at(a1, lo, la)), round(at(a2, lo, la)))

# --- Relieve y archivos
with open(SRC / 'gmrt.asc') as g: hd = dict(g.readline().split() for _ in range(6)); z = np.loadtxt(g)
cs, x0, y0, nr = float(hd['cellsize']), float(hd['xllcorner']), float(hd['yllcorner']), int(hd['nrows']); top = bil(z, (LO - x0) / cs - 0.5, nr - 0.5 - (LA - y0) / cs) / 1000
print('alto', top.min(), top.max()); assert top.min() > -3 and top.max() < 5
b8 = lambda a, lo, hi: np.clip((a - lo) / (hi - lo) * 255, 0, 255).round().astype('uint8'); h16 = ((top + 3) / 8 * 65535).round().astype('uint16'); D = 6
save = lambda n, *c: Image.fromarray(np.dstack(c)).save(OUT / n, optimize=True)
save('block.png', (h16 >> 8).astype('uint8'), (h16 & 255).astype('uint8'), b8(bend, -1, 1)); save('move1.png', b8(u1[0], -D, D), b8(u1[1], -D, D), b8(a1, 0, 128)); save('move2.png', b8(u2[0], -D, D), b8(u2[1], -D, D), b8(a2, 0, 128)); save('faults.png', b8(near, 0, 16), b8(other, 0, 16), b8(mmi, 2, 10))
bm = Image.open(SRC / 'bm.jpg'); px = lambda x, y: ((x - 34.5) / 6 * bm.width, (39.5 - y) / 4.5 * bm.height); bm.crop(tuple(int(v) for v in (*px(L0, B0), *px(L1, B1)))).resize((1200, round(1200 * H / W)), Image.LANCZOS).save(OUT / 'block.jpg', quality=86)
def quakes(f):
    q = []
    for r in csv.DictReader(open(SRC / f, encoding='utf8')):
        o, a = float(r['longitude']), float(r['latitude'])
        if L0 < o < L1 and B1 < a < B0: q.append([round(o, 2), round(a, 2), round(float(r['depth'] or 0)), float(r['mag'])])
    return q
geo = lambda p: [[round(float(x / KX + 37.4), 4), round(float(y / KY + 37.3), 4)] for x, y in p]
json.dump(dict(w=W, h=H, lon=[L0, L1], lat=[B0, B1], height=[-3, 5], move=D, seconds=128, dist=16, depths=DEPTHS.tolist(), faults=[dict(ev=f['ev'], p=geo(f['p']), t=f['t'].round(1).tolist(), slip=f['slip'].round(1).tolist()) for f in faults], after=quakes('after.csv'), modern=quakes('modern.csv')), open(OUT / 'block.json', 'w'), separators=(',', ':'))
print({f.name: f.stat().st_size for f in OUT.iterdir()})
