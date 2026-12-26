"""
Arma el bloque del modelo 3D de San Juan 1944 (falla que empuja hacia arriba): public/data/quake/sanjuan1944/.
python scripts/sanjuan-block.py CARPETA

En la carpeta: cop70.tif y cop69.tif (relieve Copernicus GLO-30, S32 W070 y S32 W069), s2_19JDF.png, s2_19JEF.png,
s2_19HDE.png y s2_19HEE.png (Sentinel-2 del 5/11/2026, color natural, a 20 m), near10.png (la misma foto a 10 m, con la
esquina en 530700 E, 6548840 N), gem.json (fallas activas, GEM), mmi.json (ShakeMap del USGS) y modern.csv (ComCat).

Qué se calcula: cuánto sube el suelo con cada una de las dos fallas propuestas, como un rectángulo que se desliza dentro
de un medio elástico (Okada, 1985). La magnitud (7,0), el rumbo, la inclinación y la profundidad salen de los trabajos
citados; el largo (40 y 30 km) y la forma del deslizamiento, que se apaga hacia los bordes, son elecciones del dibujo.
"""
import csv, json, math, sys
from pathlib import Path
import numpy as np
from PIL import Image
Image.MAX_IMAGE_PIXELS = None

SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent / 'public/data/quake/sanjuan1944'; OUT.mkdir(parents=True, exist_ok=True)
L0, L1, B0, B1, W, H = -69.05, -68.02, -31.12, -31.92, 1024, 934
NEAR = (-68.61, -68.39, -31.27, -31.45); NW, NH = 704, 670
REF = -31.52; KX, KY = 111.32 * math.cos(math.radians(REF)), 111.32; OLO, OLA = -68.470, -31.365
grid = lambda a, b, c, d, w, h: np.meshgrid(np.linspace(a, b, w), np.linspace(c, d, h))
LO, LA = grid(L0, L1, B0, B1, W, H); E, N = (LO - OLO) * KX, (LA - OLA) * KY
km = lambda p: np.array([[(x - OLO) * KX, (y - OLA) * KY] for x, y, *_ in p])
geo = lambda p: [[round(x / KX + OLO, 4), round(y / KY + OLA, 4)] for x, y in p]

def utm(a, b):
    """Longitud y latitud a UTM 19 (series de Krüger)."""
    f = 1 / 298.257223563; n = f / (2 - f); A = 6378137 / (1 + n) * (1 + n * n / 4 + n ** 4 / 64) * .9996; l0 = math.radians(-69)
    al = [n / 2 - 2 * n * n / 3 + 5 * n ** 3 / 16, 13 * n * n / 48 - 3 * n ** 3 / 5, 61 * n ** 3 / 240]
    lo, la = np.radians(a), np.radians(b); s = 2 * math.sqrt(n) / (1 + n); t = np.sinh(np.arctanh(np.sin(la)) - s * np.arctanh(s * np.sin(la)))
    x, y = np.arctan2(t, np.cos(lo - l0)), np.arcsinh(np.sin(lo - l0) / np.hypot(t, np.cos(lo - l0)))
    return 5e5 + A * (y + sum(q * np.cos(2 * (j + 1) * x) * np.sinh(2 * (j + 1) * y) for j, q in enumerate(al))), 1e7 + A * (x + sum(q * np.sin(2 * (j + 1) * x) * np.cosh(2 * (j + 1) * y) for j, q in enumerate(al)))
def bil(a, x, y):
    h, w = a.shape[:2]; x, y = np.clip(x, 0, w - 1.001), np.clip(y, 0, h - 1.001); i, j = x.astype(int), y.astype(int); u, v = x - i, y - j
    if a.ndim > 2: u, v = u[..., None], v[..., None]
    return (a[j, i] * (1 - u) + a[j, i + 1] * u) * (1 - v) + (a[j + 1, i] * (1 - u) + a[j + 1, i + 1] * u) * v
def blur(a, s):
    r = int(3 * s); k = np.exp(-(np.arange(-r, r + 1) / s) ** 2 / 2); k /= k.sum()
    for ax in (0, 1): a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, r, mode='edge'), k, 'valid'), ax, a)
    return a

# --- Relieve y foto
dem = np.hstack([np.array(Image.open(SRC / 'cop70.tif')), np.array(Image.open(SRC / 'cop69.tif'))]).astype('f4')
z = lambda lo, la: bil(dem, (lo + 70) * 3600, (-31 - la) * 3600) / 1000
top = bil(blur(dem[::1, ::1][:, 3300:7200], 1.2), (LO + 70) * 3600 - 3300, (-31 - LA) * 3600) / 1000
nlo, nla = grid(*NEAR, NW, NH); ntop = z(nlo, nla); print('alto', top.min(), top.max(), ntop.min(), ntop.max())
PW, PH = 2048, 1868; plo, pla = grid(L0, L1, B0, B1, PW, PH); pe, pn = utm(plo, pla); photo = np.zeros((PH, PW, 3))
for t, e0, n0 in (('19HDE', 399960, 6500020), ('19JDF', 399960, 6600040), ('19HEE', 499980, 6500020), ('19JEF', 499980, 6600040)):
    a = np.array(Image.open(SRC / f's2_{t}.png')); a = np.array(Image.fromarray(a).resize((2745, 2745), Image.BOX)); x, y = (pe - e0) / 40 - .5, (n0 - pn) / 40 - .5; k = (x > 0) & (x < 2744) & (y > 0) & (y < 2744)
    s = bil(a.astype('f4'), x, y); k &= s.sum(-1) > 6; photo[k] = s[k]
print('foto sin dato', (photo.sum(-1) < 6).mean())
Image.fromarray(photo.round().astype('u1')).save(OUT / 'block.jpg', quality=82, optimize=True)
qlo, qla = grid(*NEAR, 2048, 1950); qe, qn = utm(qlo, qla); a = np.array(Image.open(SRC / 'near10.png')).astype('f4')
Image.fromarray(bil(a, (qe - 530700) / 10 - .5, (6548840 - qn) / 10 - .5).round().astype('u1')).save(OUT / 'near.jpg', quality=80, optimize=True)

# --- Okada (1985), falla inclinada, deslizamiento hacia arriba: cuánto sube el suelo por cada metro
def lift(x, y, d, dip, L, Wd):
    """x a lo largo del rumbo, y hacia donde la falla sube; d = hondura del borde de abajo."""
    s, c = math.sin(dip), math.cos(dip); a = .5; p, q = y * c + d * s, y * s - d * c
    def f(xi, et):
        R = np.sqrt(xi * xi + et * et + q * q); X = np.sqrt(xi * xi + q * q); db = et * s - q * c
        I5 = 2 * a / c * np.arctan((et * (X + q * c) + X * (R + X) * s) / (np.where(np.abs(xi) < 1e-6, 1e-6, xi) * (R + X) * c))
        return -(db * q / (R * np.maximum(R + xi, 1e-9)) + s * np.arctan(xi * et / (np.where(np.abs(q) < 1e-6, 1e-6, q) * R)) - I5 * s * c) / (2 * math.pi)
    return f(x, p) - f(x, p - Wd) - f(x - L, p) + f(x - L, p - Wd)
assert abs(float(lift(np.array(2.), np.array(3.), 4, math.radians(70), 3, 2)) + 3.564e-2) < 2e-5  # tabla 2 de Okada (1985)

class Plane:
    """Falla rectangular. `c`: punto del borde de arriba en la mitad del largo (km); `strike`: rumbo con la falla bajando a la derecha."""
    def __init__(s, c, strike, dip, z0, z1, L, step=1.0):
        s.dip, s.z0, s.z1, s.L = math.radians(dip), z0, z1, L; t = math.radians(strike); s.t = np.array([math.sin(t), math.cos(t)]); s.r = np.array([math.cos(t), -math.sin(t)]); s.c = np.array(c, float)
        s.Wd = (z1 - z0) / math.sin(s.dip); s.nx, s.nw = round(L / step), round(s.Wd / step); s.dx, s.dw = L / s.nx, s.Wd / s.nw
        s.x = (np.arange(s.nx) + .5) * s.dx - L / 2; s.w = (np.arange(s.nw) + .5) * s.dw; s.slip = np.zeros((s.nx, s.nw))
    def scale(s, mw, keep=None):
        """Lleva el deslizamiento a la magnitud pedida; `keep` marca lo que ya está fijado con mediciones."""
        A = s.dx * s.dw * 1e6 * 3.2e10; m = 10 ** (1.5 * mw + 9.05); k = np.zeros_like(s.slip, bool) if keep is None else keep
        s.slip = np.where(k, s.slip, s.slip * (m / A - s.slip[k].sum()) / s.slip[~k].sum()); return s
    def up(s, e, n):
        o = np.zeros_like(e); a, b = e - s.c[0], n - s.c[1]; x, y = a * s.t[0] + b * s.t[1], -(a * s.r[0] + b * s.r[1])
        for i in range(s.nx):
            for j in range(s.nw):
                w = s.w[j] + s.dw / 2; o += s.slip[i, j] * lift(x - (s.x[i] - s.dx / 2), y + w * math.cos(s.dip), s.z0 + w * math.sin(s.dip), s.dip, s.dx, s.dw)
        return o
    def at(s, x, w): return s.c + s.t * x + s.r * w * math.cos(s.dip)
    def json(s, v, hyp):
        d = np.hypot(s.x[:, None] - hyp[0], s.w[None] - hyp[1]); s.time = d / v
        q = [geo([s.at(x, w)])[0] + [round(-(s.z0 + w * math.sin(s.dip)), 2)] for x, w in ((-s.L / 2, 0), (s.L / 2, 0), (s.L / 2, s.Wd), (-s.L / 2, s.Wd))]
        return dict(corners=q, n=[s.nx, s.nw], slip=[round(float(v), 2) for v in s.slip.ravel()], t=[round(float(v), 1) for v in s.time.ravel()], strike=[round(float(v), 4) for v in s.t], top=s.z0, dip=round(math.degrees(s.dip)))
bump = lambda p: np.sqrt(np.clip(1 - (2 * p.x / p.L) ** 2, 0, 1))[:, None] * np.sin(math.pi * np.clip(p.w / p.Wd, 0, 1))[None] ** .7
# A: la falla La Laja sigue hacia abajo, hacia el sudeste. Rumbo 35°, 42° y 0,5 m en la superficie: Rockwell et al. (2013); menos de 12 km: Alvarado y Beck (2006).
A = Plane((0, 0), 35, 42, 0, 12, 40); A.slip = bump(A); keep = np.zeros_like(A.slip, bool); keep[:, :1] = True; A.slip[:, 0] = np.where(np.abs(A.x) < 3.6, .5, 0); A.scale(7.0, keep)
# B: falla del basamento, 35° hacia el noroeste, rumbo 45°, desde 5 km (Meigs et al., 2006) hasta 25 km, donde ubican el foco Meigs y Nabelek (2010).
B = Plane((0, 0), 225, 35, 5, 25, 30); B.slip = bump(B); B.scale(7.0)
for n, p in (('A', A), ('B', B)): print(n, 'ancho', round(p.Wd, 1), 'desliza medio', round(p.slip.mean(), 2), 'máx', round(p.slip.max(), 2))
g = 4; ce, cn = E[::g, ::g], N[::g, ::g]
def field(p):
    a = p.up(ce, cn); y, x = np.mgrid[0:H, 0:W]; f = bil(a, x / g, y / g)
    if p.z0 == 0:  # cerca de la traza se calcula con todo el detalle: ahí hay un escalón
        k = np.abs((E - p.c[0]) * p.r[0] + (N - p.c[1]) * p.r[1]) < 2.2; f[k] = p.up(E[k], N[k])
    return f
ua, ub = field(A), field(B); assert np.isfinite(ua).all() and np.isfinite(ub).all()
at = lambda a, lo, la: float(a[int(round((B0 - la) / (B0 - B1) * (H - 1))), int(round((lo - L0) / (L1 - L0) * (W - 1)))])
for n, u in (('A', ua), ('B', ub)):
    j, i = np.unravel_index(u.argmax(), u.shape); print(n, 'sube', round(float(u.max()), 2), 'en', round(LO[j, i], 3), round(LA[j, i], 3), 'baja', round(float(u.min()), 2), 'San Juan', round(at(u, -68.525, -31.537), 3), 'Albardón', round(at(u, -68.5205, -31.4396), 3), 'La Laja', round(at(u, -68.468, -31.365), 3))
pr = np.linspace(-1.5, 1.5, 7); print('escalón en La Laja (perpendicular, km):', [(round(v, 1), round(float(A.up(np.array([v * A.r[0]]), np.array([v * A.r[1]]))[0]), 2)) for v in pr])

# --- Llegada de la sacudida (3,3 km/s) y tiempo de rotura (2,7 km/s)
hyp = {'A': (0, A.Wd * .9), 'B': (0, B.Wd * .95)}; planes = [A.json(2.7, hyp['A']), B.json(2.7, hyp['B'])]
def arrive(p):
    t = np.full(ce.shape, 1e9)
    for i in range(p.nx):
        for j in range(p.nw): q = p.at(p.x[i], p.w[j]); t = np.minimum(t, p.time[i, j] + np.sqrt((ce - q[0]) ** 2 + (cn - q[1]) ** 2 + (p.z0 + p.w[j] * math.sin(p.dip)) ** 2) / 3.3)
    return t
ta, tb = arrive(A), arrive(B); print('rotura dura', round(A.time.max(), 1), round(B.time.max(), 1), 'llega como tarde', ta.max(), tb.max())

# --- Lo que hay abajo (esquema): sedimentos jóvenes, calizas y basamento
def dist(polys, e, n):
    d, side = np.full(e.shape, 99.0), np.ones(e.shape)
    for p in polys:
        for a, b in zip(p[:-1], p[1:]):
            t = b - a; k = np.clip(((e - a[0]) * t[0] + (n - a[1]) * t[1]) / max(1e-9, t @ t), 0, 1); q = np.hypot(e - a[0] - k * t[0], n - a[1] - k * t[1]); m = q < d; d = np.where(m, q, d); side = np.where(m, np.sign((e - a[0]) * t[1] - (n - a[1]) * t[0]), side)
    return d, side
F = {f['properties']['name']: km(f['geometry']['coordinates']) for f in json.load(open(SRC / 'gem.json', encoding='utf8'))['features'] if f['properties'].get('catalog_name') == 'SARA' and 'Falla' in str(f['properties'].get('name')) and any(L0 - .2 < p[0] < L1 + .2 and B1 - .3 < p[1] < B0 + .3 for p in f['geometry']['coordinates'])}
print('fallas', list(F)); front = np.vstack([km([(-68.72, -31.92)]), F['Falla Zonda'], F['Falla Las Tapias-Villicum']]) if F['Falla Zonda'][0, 1] < F['Falla Zonda'][-1, 1] else np.vstack([F['Falla Zonda'][::-1], F['Falla Las Tapias-Villicum']])
fd, fs = dist([front], ce, cn); fd = fd * fs  # km al este (positivo) u oeste del borde de la Precordillera Oriental
trace = np.array([A.at(-3.5, 0), A.at(3.5, 0)]); td, _ = dist([trace], ce, cn); od, _ = dist(list(F.values()), ce, cn)
sm = blur(top[::g, ::g], 5); lo = LO[::g, ::g]; rug = blur(np.hypot(*np.gradient(top[::g, ::g])) * 100, 4); print('rugosidad', np.percentile(rug, [10, 50, 90]))
st = lambda a, b, v: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
hard = st(1.5, 5, rug); pie = st(-68.30, -68.16, lo + .10 * st(-31.5, -31.85, LA[::g, ::g])) * st(.62, .9, sm); pie = blur(pie, 3)
base = 4.2 + 1.8 * st(5, 17, fd) + 3.0 * st(-4, -26, fd); base = base * (1 - pie) + .15 * pie                 # techo del basamento
sed = (1 - hard) * np.where(fd > 0, 1.0 + 3.4 * st(4, 16, fd), 2.2); sed = blur(sed, 2.5); sed = np.minimum(sed * (1 - pie), base - .1)
def shake(f):
    m = json.load(open(SRC / f)); x, y = (m['domain']['axes'][k] for k in 'xy'); v = np.array([np.nan if q is None else q for q in m['ranges']['MMI']['values']], float).reshape(m['ranges']['MMI']['shape'][-2:])
    return bil(np.nan_to_num(v, nan=2.0), (LO[::g, ::g] - x['start']) / (x['stop'] - x['start']) * (x['num'] - 1), (LA[::g, ::g] - y['start']) / (y['stop'] - y['start']) * (y['num'] - 1))
mmi = shake('mmi.json'); mm = lambda lo, la: round(float(mmi[int(round((B0 - la) / (B0 - B1) * (mmi.shape[0] - 1))), int(round((lo - L0) / (L1 - L0) * (mmi.shape[1] - 1)))]), 1)
print('intensidad calculada: máx', mmi.max(), 'San Juan', mm(-68.525, -31.537), 'Albardón', mm(-68.5205, -31.4396), 'Caucete', mm(-68.282, -31.6515))

# --- Archivos
b8 = lambda a, lo, hi: np.clip((a - lo) / (hi - lo) * 255, 0, 255).round().astype('u1'); save = lambda n, *c: Image.fromarray(np.dstack(c)).save(OUT / n, optimize=True)
def h16(a): v = (np.clip(a / 5, 0, 1) * 65535).round().astype('u2'); return (v >> 8).astype('u1'), (v & 255).astype('u1')
R = [-.5, 1.5]; save('block.png', *h16(top), np.zeros((H, W), 'u1')); save('near.png', *h16(ntop), np.zeros((NH, NW), 'u1')); save('move.png', b8(ua, *R), b8(ub, *R), np.zeros((H, W), 'u1'))
save('layers.png', b8(td, 0, 8), b8(sed, 0, 10), b8(base, 0, 10)); save('times.png', b8(ta, 0, 40), b8(tb, 0, 40), b8(mmi, 2, 10)); save('faults.png', b8(od, 0, 8), b8(fd, -20, 20), np.zeros_like(b8(od, 0, 8)))
q = []
for r in csv.DictReader(open(SRC / 'modern.csv', encoding='utf8')):
    o, a, k = float(r['longitude']), float(r['latitude']), float(r['depth'] or 0)
    if L0 < o < L1 and B1 < a < B0 and k < 36: q.append([round(o, 3), round(a, 3), round(k, 1), float(r['mag'])])
json.dump(dict(w=W, h=H, near=list(NEAR), height=[0, 5], move=R, seconds=40, planes=planes, trace=geo(trace), hyps=[geo([A.at(0, A.Wd * .9)])[0] + [round(-A.Wd * .9 * math.sin(A.dip), 1)], geo([B.at(0, B.Wd * .95)])[0] + [round(-(5 + B.Wd * .95 * math.sin(B.dip)), 1)]], modern=q), open(OUT / 'block.json', 'w'), separators=(',', ':'))
print('sismos', len(q), {f.name: f.stat().st_size for f in OUT.iterdir()})
