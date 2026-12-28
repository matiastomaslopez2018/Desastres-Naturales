"""
Arma el bloque del modelo 3D de Caucete 1977 (dos golpes sobre una falla escondida): public/data/quake/caucete1977/.
python scripts/caucete-block.py CARPETA

En la carpeta: cop_31_68.tif, cop_31_69.tif, cop_32_68.tif y cop_32_69.tif (relieve Copernicus GLO-30), s2_19JEF.png,
s2_19JFF.png, s2_19HEE.png y s2_19HFE.png (Sentinel-2 del 5/11/2026, color natural, a 20 m), near10.png (la misma foto a
10 m, con la esquina en 590000 E, 6510500 N), gem.json (fallas activas, GEM), mmi.json (ShakeMap del USGS), after.csv
(réplicas, noviembre de 1977 a mayo de 1978) y modern.csv (sismos desde 1980), de ComCat.

Qué se calcula: cuánto sube el suelo con una falla rectangular que se desliza dentro de un medio elástico (Okada, 1985).
Largo, ancho, inclinación y profundidad: Kadinsky-Cade et al. (1985). Magnitudes: 6,8 y 7,4 (Palacios et al., 2026).
La otra posibilidad usa el plano que baja hacia el este (46 grados, Global CMT), puesto de modo que su prolongación
llegue a la falla Niquizanga; el largo y las profundidades se dejan iguales para poder comparar. Eso es elección nuestra.
"""
import csv, json, math, sys
from pathlib import Path
import numpy as np
from PIL import Image
from thrust_tools import Plane, bil, blur, utm
Image.MAX_IMAGE_PIXELS = None

SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent / 'public/data/quake/caucete1977'; OUT.mkdir(parents=True, exist_ok=True)
L0, L1, B0, B1, W, H = -68.66, -67.25, -30.90, -31.98, 1088, 976
NEAR = (-68.02, -67.80, -31.555, -31.76); NW, NH = 704, 770
REF = -31.44; KX, KY = 111.32 * math.cos(math.radians(REF)), 111.32; OLO, OLA = -67.86, -31.40; V, GAP = 2.7, 21
grid = lambda a, b, c, d, w, h: np.meshgrid(np.linspace(a, b, w), np.linspace(c, d, h))
LO, LA = grid(L0, L1, B0, B1, W, H); E, N = (LO - OLO) * KX, (LA - OLA) * KY
km = lambda p: np.array([[(x - OLO) * KX, (y - OLA) * KY] for x, y, *_ in p])
geo = lambda p: [[round(x / KX + OLO, 4), round(y / KY + OLA, 4)] for x, y in p]
xy = lambda lo, la: ((lo - OLO) * KX, (la - OLA) * KY)
st = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))

def sky(z, step, far=5):
    """Cuánto cielo se ve desde cada lugar (16 direcciones): oscurece quebradas y pies de ladera."""
    s = np.zeros_like(z); h, w = z.shape
    for k in range(16):
        a = k * math.pi / 8; best = np.zeros_like(z); r = 1.
        while r * step < far:
            dx, dy = int(round(r * math.cos(a))), int(round(r * math.sin(a))); jj, ii = np.clip(np.arange(h) + dy, 0, h - 1), np.clip(np.arange(w) + dx, 0, w - 1)
            best = np.maximum(best, (z[np.ix_(jj, ii)] - z) / (math.hypot(dx, dy) * step)); r *= 1.3
        s += 1 - best / np.sqrt(1 + best * best)
    return s / 16

# --- Relieve y foto
dem = np.vstack([np.hstack([np.array(Image.open(SRC / f'cop_{a}_{b}.tif')) for b in (69, 68)]) for a in (31, 32)]).astype('f4')
z = lambda d, lo, la: bil(d, (lo + 69) * 3600, (-30 - la) * 3600) / 1000
soft = blur(dem[3100:7200, 1100:6400], 1.6); top = bil(soft, (LO + 69) * 3600 - 1100, (-30 - LA) * 3600 - 3100) / 1000
nlo, nla = grid(*NEAR, NW, NH); ntop = z(dem, nlo, nla); print('alto', top.min(), top.max(), ntop.min(), ntop.max())
def photo(lo, la, tiles, res):
    e, n = utm(lo, la); o = np.zeros((*lo.shape, 3))
    for a, e0, n0 in tiles:
        x, y = (e - e0) / res - .5, (n0 - n) / res - .5; k = (x > 0) & (x < a.shape[1] - 1) & (y > 0) & (y < a.shape[0] - 1) & (o.sum(-1) < 6); o[k] = bil(a, x[k], y[k])
    return o
PW, PH = 2816, 2526; ao = sky(top, KX * (L1 - L0) / W); print('cielo', ao.min(), ao.mean())
big = photo(*grid(L0, L1, B0, B1, PW, PH), [(np.array(Image.open(SRC / f's2_{t}.png')).astype('f4'), *c) for t, c in (('19JEF', (499980, 6600040)), ('19JFF', (600000, 6600040)), ('19HEE', (499980, 6500020)), ('19HFE', (600000, 6500020)))], 20)
print('foto sin dato', (big.sum(-1) < 6).mean())
dark = lambda a, w, h: np.array(Image.fromarray(a.astype('f4')).resize((w, h), Image.BICUBIC))[..., None]
Image.fromarray((big * (.62 + .40 * np.clip(dark(ao, PW, PH), 0, .97))).clip(0, 255).round().astype('u1')).save(OUT / 'block.jpg', quality=80, optimize=True)
near = photo(*grid(*NEAR, 2100, 2296), [(np.array(Image.open(SRC / 'near10.png')).astype('f4'), 590000, 6510500)], 10); assert (near.sum(-1) > 6).all()
nao = sky(ntop, KX * (NEAR[1] - NEAR[0]) / NW, 2)
Image.fromarray((near * (.62 + .40 * np.clip(dark(nao, 2100, 2296), 0, .97))).clip(0, 255).round().astype('u1')).save(OUT / 'near.jpg', quality=80, optimize=True)

# --- Fallas: 1 y 2, los dos tramos del plano que baja hacia el oeste; 3, el plano que baja hacia el este
flat = lambda p: ((1 - (2 * np.abs(p.x) / p.L) ** 6)[:, None] * np.sin(math.pi * p.w / p.Wd)[None] ** .35)
TOP = -67.80  # borde de arriba, bajo el flanco este de la sierra
def west(la, L, mw): p = Plane(xy(TOP + math.tan(math.radians(3)) * (la + 31.509) * KY / KX, la), 183, 35, 17, 30.8, L); p.slip = flat(p); return p.scale(mw)
F, M = west(-31.150, 25, 6.8), west(-31.509, 55, 7.4)
off = 17 / math.tan(math.radians(46)); C = Plane((xy(-67.905, 0)[0] + off, xy(0, -31.42)[1]), 4, 46, 17, 30.8, 80); C.slip = flat(C); C.scale(7.45)
for n, p in (('primer golpe', F), ('principal', M), ('hacia el este', C)): print(n, 'ancho', round(p.Wd, 1), 'desliza medio', round(p.slip.mean(), 2), 'máx', round(p.slip.max(), 2))
g = 4; ce, cn = E[::g, ::g], N[::g, ::g]; yy, xx = np.mgrid[0:H, 0:W]
uf, um, uc = (bil(p.up(ce, cn), xx / g, yy / g) for p in (F, M, C)); assert all(np.isfinite(u).all() for u in (uf, um, uc))
at = lambda a, lo, la: float(a[int(round((B0 - la) / (B0 - B1) * (H - 1))), int(round((lo - L0) / (L1 - L0) * (W - 1)))])
for n, u in (('primer golpe', uf), ('principal', um), ('los dos', uf + um), ('hacia el este', uc)):
    j, i = np.unravel_index(u.argmax(), u.shape); print(n, 'sube', round(float(u.max()), 2), 'en', round(LO[j, i], 3), round(LA[j, i], 3), 'baja', round(float(u.min()), 2), {k: round(at(u, *p), 2) for k, p in dict(caucete=(-68.282, -31.6515), sanjuan=(-68.525, -31.537), sierra=(-68.0, -31.55), niquizanga=(-67.90, -31.67), bermejo=(-67.66, -31.589)).items()})

# --- Rotura (2,7 km/s) y llegada de la sacudida (3,3 km/s). El golpe principal empieza 21 s después, 65 km al sur
hf, hm = (12.5 - 6.7, 1.5), (27.5 - 8, 2.0); hf = (-hf[0], hf[1]); planes = [F.json(V, hf, geo), M.json(V, hm, geo), C.json(V, (0, 2), geo)]; M.time = M.time + GAP; planes[1]['t'] = [round(float(v), 1) for v in M.time.ravel()]
focus = lambda p, h: geo([p.at(*h)])[0] + [round(-(p.z0 + h[1] * math.sin(p.dip)), 1)]
print('focos', focus(F, hf), focus(M, hm), 'separados', round(float(np.hypot(*(F.at(*hf) - M.at(*hm)))), 1), 'termina', round(M.time.max(), 1))
def arrive(p):
    t = np.full(ce.shape, 1e9)
    for i in range(p.nx):
        for j in range(p.nw): q = p.at(p.x[i], p.w[j]); t = np.minimum(t, p.time[i, j] + np.sqrt((ce - q[0]) ** 2 + (cn - q[1]) ** 2 + (p.z0 + p.w[j] * math.sin(p.dip)) ** 2) / 3.3)
    return t
ta, tb = arrive(F), arrive(M); lat = lambda a, lo, la: round(at(bil(a, xx / g, yy / g), lo, la), 1); print('llega a Caucete', lat(ta, -68.282, -31.6515), lat(tb, -68.282, -31.6515), 'San Juan', lat(ta, -68.525, -31.537), lat(tb, -68.525, -31.537), 'máx', tb.max())

# --- Lo que hay abajo (esquema): sedimentos jóvenes sobre el basamento; calizas solo en el borde oeste
lo, la = LO[::g, ::g], LA[::g, ::g]; sm = blur(top[::g, ::g], 3)
axis = -67.93 + .10 * (la + 31.4) / .4; dx = (lo - axis) * KX; dy = (la + 31.38) * KY
dome = np.sqrt((dx / 19) ** 2 + (dy / 43) ** 2); hill = st(.80, 1.02, sm) * st(1.45, .95, dome); east = st(-67.62, -67.42, lo + .16 * (la + 31.3)) * st(.85, 1.1, sm); west_ = st(-68.50, -68.64, lo)
hard = np.clip(np.maximum(hill, east), 0, 1); out = np.clip(dome - .8, 0, 2)
deepb = np.where(dx > 0, 1.0 + 1.3 * st(.8, 1.6, dome), .8 + 3.6 * st(.8, 1.7, dome)) + 6 * st(-31.15, -30.90, la) * st(.8, 1.2, dome)
sed = blur(np.where(hard > .5, 0, deepb), 2.2) * (1 - hard); sed = np.maximum(sed, 0); lime = 4.0 * west_; sed = sed * (1 - .7 * west_); base = sed + lime
def shake(f):
    m = json.load(open(SRC / f)); x, y = (m['domain']['axes'][k] for k in 'xy'); v = np.array([np.nan if q is None else q for q in m['ranges']['MMI']['values']], float).reshape(m['ranges']['MMI']['shape'][-2:])
    return bil(np.nan_to_num(v, nan=2.0), (lo - x['start']) / (x['stop'] - x['start']) * (x['num'] - 1), (la - y['start']) / (y['stop'] - y['start']) * (y['num'] - 1))
mmi = shake('mmi.json'); full = bil(mmi, xx / g, yy / g); print('intensidad: máx', round(mmi.max(), 1), {k: round(at(full, *p), 1) for k, p in dict(caucete=(-68.282, -31.6515), sanjuan=(-68.525, -31.537), sanmartin=(-68.35, -31.517)).items()})
def dist(polys, e, n):
    d = np.full(e.shape, 99.0)
    for p in polys:
        for a, b in zip(p[:-1], p[1:]): t = b - a; k = np.clip(((e - a[0]) * t[0] + (n - a[1]) * t[1]) / max(1e-9, t @ t), 0, 1); d = np.minimum(d, np.hypot(e - a[0] - k * t[0], n - a[1] - k * t[1]))
    return d
lines = [km(f['geometry']['coordinates']) for f in json.load(open(SRC / 'gem.json', encoding='utf8'))['features'] if f['properties'].get('catalog_name') == 'SARA' and any(L0 - .2 < p[0] < L1 + .2 and B1 - .3 < p[1] < B0 + .3 for p in f['geometry']['coordinates'])]
od = dist(lines, ce, cn)

# --- Archivos
b8 = lambda a, lo, hi: np.clip((a - lo) / (hi - lo) * 255, 0, 255).round().astype('u1'); save = lambda n, *c: Image.fromarray(np.dstack(c)).save(OUT / n, optimize=True)
def h16(a): v = (np.clip(a / 5, 0, 1) * 65535).round().astype('u2'); return (v >> 8).astype('u1'), (v & 255).astype('u1')
R = [-.5, 1.5]; save('block.png', *h16(top), np.zeros((H, W), 'u1')); save('near.png', *h16(ntop), np.zeros((NH, NW), 'u1')); save('move.png', b8(uf, *R), b8(um, *R), b8(uc, *R))
save('layers.png', b8(np.full_like(od, 8), 0, 8), b8(sed, 0, 10), b8(base, 0, 10)); save('times.png', b8(ta, 0, 90), b8(tb, 0, 90), b8(mmi, 2, 10)); save('faults.png', b8(od, 0, 8), np.zeros_like(b8(od, 0, 8)), np.zeros_like(b8(od, 0, 8)))
def quakes(f, keep=lambda r: True):
    o = []
    for r in csv.DictReader(open(SRC / f, encoding='utf8')):
        x, y, d = float(r['longitude']), float(r['latitude']), float(r['depth'] or 0)
        if L0 < x < L1 and B1 < y < B0 and d < 36 and keep(r): o.append([round(x, 3), round(y, 3), round(d, 1), float(r['mag'] or 4)])
    return o
after, modern = quakes('after.csv', lambda r: r['id'] != 'usp0000rp1'), quakes('modern.csv')
json.dump(dict(w=W, h=H, near=list(NEAR), height=[0, 5], move=R, seconds=90, planes=planes, trace=[[-67.919, -31.726], [-67.889, -31.638]], hyps=[focus(F, hf), focus(M, hm), focus(C, (20, 1.5))], modern=modern, after=after), open(OUT / 'block.json', 'w'), separators=(',', ':'))
print('réplicas', len(after), 'a 33 km fijos', sum(q[2] == 33 for q in after), 'al este del borde', sum(q[0] > TOP for q in after), 'lon media', np.mean([q[0] for q in after]), 'modernos', len(modern), 'lon media', np.mean([q[0] for q in modern if -31.8 < q[1] < -31.0]), {f.name: f.stat().st_size for f in OUT.iterdir()})
