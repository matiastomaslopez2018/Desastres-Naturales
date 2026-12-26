"""
Arma el bloque del modelo 3D del deslizamiento de Nepal 2026: public/data/quake/nepal2026/.
python scripts/nepal-block.py CARPETA prep   → deja zf.bin, rel.bin, dist.bin y pts.json para nepal-flow.mjs
node scripts/nepal-flow.mjs CARPETA          → calcula la avalancha y deja f_*.bin
python scripts/nepal-block.py CARPETA        → arma las imágenes que usa la página

En la carpeta: cop.tif (Copernicus GLO-30, N28 E085), umbra.tif (relieve de septiembre de 2026 a 8 m hecho con radar de
Umbra por Shean y colegas, 2026, 10.5281/zenodo.22842743), y las bandas B02, B03 y B04 de Sentinel-2 del 21/10/2025 y
21/10/2026 recortadas (AAAA_B0x.npy; esquina en E 328900, N 3138540).

Qué se hace: se restan los dos relieves para medir el hueco y el depósito; la diferencia de referencia vertical se saca
con la mediana de toda la zona. Todo va en metros UTM 45N.
"""
import heapq, json, math, sys
from pathlib import Path
import numpy as np
from PIL import Image

Image.MAX_IMAGE_PIXELS = None
SRC, OUT = Path(sys.argv[1]), Path(__file__).resolve().parent.parent / 'public/data/quake/nepal2026'; OUT.mkdir(parents=True, exist_ok=True)
E0, N1, W, H, ST = 329000, 3138500, 966, 900, 30
NEAR, FAR = (716, 116, 250, 250), (70, 40, 896, 840)  # celda de la esquina y tamaño

def utm(a, b, inv=False):
    """Longitud y latitud a UTM 45N, o al revés (series de Krüger)."""
    f = 1 / 298.257223563; n = f / (2 - f); A = 6378137 / (1 + n) * (1 + n * n / 4 + n ** 4 / 64) * .9996; l0 = math.radians(87)
    al = [n / 2 - 2 * n * n / 3 + 5 * n ** 3 / 16, 13 * n * n / 48 - 3 * n ** 3 / 5, 61 * n ** 3 / 240]
    be = [n / 2 - 2 * n * n / 3 + 37 * n ** 3 / 96, n * n / 48 + n ** 3 / 15, 17 * n ** 3 / 480]
    de = [2 * n - 2 * n * n / 3 - 2 * n ** 3, 7 * n * n / 3 - 8 * n ** 3 / 5, 56 * n ** 3 / 15]
    a, b = np.asarray(a, float), np.asarray(b, float)
    if inv:
        xi, et = b / A, (a - 5e5) / A
        x = xi - sum(q * np.sin(2 * (j + 1) * xi) * np.cosh(2 * (j + 1) * et) for j, q in enumerate(be)); y = et - sum(q * np.cos(2 * (j + 1) * xi) * np.sinh(2 * (j + 1) * et) for j, q in enumerate(be))
        c = np.arcsin(np.sin(x) / np.cosh(y)); return np.degrees(l0 + np.arctan2(np.sinh(y), np.cos(x))), np.degrees(c + sum(q * np.sin(2 * (j + 1) * c) for j, q in enumerate(de)))
    lo, la = np.radians(a), np.radians(b); s = 2 * math.sqrt(n) / (1 + n); t = np.sinh(np.arctanh(np.sin(la)) - s * np.arctanh(s * np.sin(la)))
    x, y = np.arctan2(t, np.cos(lo - l0)), np.arcsinh(np.sin(lo - l0) / np.hypot(t, np.cos(lo - l0)))
    return 5e5 + A * (y + sum(q * np.cos(2 * (j + 1) * x) * np.sinh(2 * (j + 1) * y) for j, q in enumerate(al))), A * (x + sum(q * np.sin(2 * (j + 1) * x) * np.cosh(2 * (j + 1) * y) for j, q in enumerate(al)))

def bil(a, x, y):
    h, w = a.shape; x, y = np.clip(x, 0, w - 1.001), np.clip(y, 0, h - 1.001); i, j = x.astype(int), y.astype(int); u, v = x - i, y - j
    return (a[j, i] * (1 - u) + a[j, i + 1] * u) * (1 - v) + (a[j + 1, i] * (1 - u) + a[j + 1, i + 1] * u) * v

def blur(a, s):
    r = int(3 * s + 1); k = np.exp(-.5 * (np.arange(-r, r + 1) / s) ** 2); k /= k.sum()
    for ax in (0, 1): a = np.apply_along_axis(lambda v: np.convolve(np.pad(v, r, 'edge'), k, 'valid'), ax, a)
    return a

C = np.array(Image.open(SRC / 'cop.tif')).astype('f4')
def cop(E, N): lo, la = utm(E, N, True); return bil(C, (lo - 85) * 3600, (29 - la) * 3600)

# --- Diferencia de relieve a 8 m: hueco y depósito
U = np.array(Image.open(SRC / 'umbra.tif')).astype('f4'); UE, UN = 352270., 3132886.69; uh, uw = U.shape
ue, un = np.meshgrid(UE + 4 + 8 * np.arange(uw), UN - 4 - 8 * np.arange(uh)); ok = U > -9000; D = U - cop(ue, un); off = float(np.median(D[ok])); D = np.where(ok, D - off, 0)
def comp(M, s):
    o = np.zeros_like(M); q = [s]; o[s] = 1
    while q:
        j, i = q.pop()
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            y, x = j + a, i + b
            if 0 <= y < uh and 0 <= x < uw and M[y, x] and not o[y, x]: o[y, x] = 1; q.append((y, x))
    return o.astype(bool)
sc = comp(D < -15, (363, 402)); dp = D > 8; dp[:, 225:] = 0; dp[294:] = 0
q = max((comp(dp, (j, i)) for j in range(20, 294, 12) for i in range(20, 225, 8) if dp[j, i]), key=lambda m: m.sum()); print('depósito suelto descartado', D[dp & ~q].sum() * 64 / 1e6); dp = q  # Solo el depósito continuo del valle
print('desfase', off, 'hueco', -D[sc].sum() * 64 / 1e6, 'Mm3', sc.sum() * 64 / 1e6, 'km2, hasta', -D[sc].min(), 'm; depósito', D[dp].sum() * 64 / 1e6, 'Mm3, hasta', D[dp].max(), 'm')
DZ = np.where(sc | dp, D, 0)
def dz(E, N):
    x, y = (E - UE) / 8 - .5, (UN - N) / 8 - .5; return np.where((x > 0) & (y > 0) & (x < uw - 1) & (y < uh - 1), bil(DZ, x, y), 0)

gE, gN = np.meshgrid(E0 + ST * (np.arange(W) + .5), N1 - ST * (np.arange(H) + .5))
if len(sys.argv) > 2:
    z = cop(gE, gN); np.maximum(-dz(gE, gN), 0).astype('<f4').tofile(SRC / 'rel.bin')
    f = z.astype('f8').copy(); seen = np.zeros(f.shape, bool); pq = []
    for j in range(H):
        for i in (range(W) if j in (0, H - 1) else (0, W - 1)): heapq.heappush(pq, (f[j, i], j, i)); seen[j, i] = 1
    while pq:
        c, j, i = heapq.heappop(pq)
        for a in (-1, 0, 1):
            for b in (-1, 0, 1):
                y, x = j + a, i + b
                if 0 <= y < H and 0 <= x < W and not seen[y, x]: seen[y, x] = 1; f[y, x] = max(f[y, x], c + .01); heapq.heappush(pq, (f[y, x], y, x))
    f.astype('<f4').tofile(SRC / 'zf.bin'); z = f
    # Camino más bajo desde la cicatriz: distancia recorrida en cada lugar
    i, j = int((355371 - E0) / 30), int((N1 - 3130047) / 30); P = [(i, j)]; got = {(i, j)}
    while 0 < i < W - 1 and 0 < j < H - 1:
        v, i, j = min((z[j + b, i + a], i + a, j + b) for a in (-1, 0, 1) for b in (-1, 0, 1) if (i + a, j + b) not in got); got.add((i, j)); P.append((i, j))
    P = np.array(P); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T) * 30)] * .95
    best = np.full((H, W), 1e9); X = np.zeros((H, W), 'f4'); jj, ii = np.mgrid[:H, :W]
    for k in range(0, len(P), 6): r = np.hypot(ii - P[k, 0], jj - P[k, 1]); m = r < best; best[m] = r[m]; X[m] = d[k]
    X.astype('<f4').tofile(SRC / 'dist.bin'); pts = {}
    for s, n in ((8000, '8km'), (21620, 'frontera'), (34690, 'syabrubesi')):
        k = int(np.argmin(abs(d - s))); t = P[min(k + 6, len(P) - 1)] - P[max(k - 6, 0)]; t = t / np.hypot(*t); pts[n] = [int(round(P[k, 1] + t[0] * r) * W + round(P[k, 0] - t[1] * r)) for r in range(-7, 8)]
    json.dump(pts, open(SRC / 'pts.json', 'w')); sys.exit()

# --- Texturas de cada vista
def img(n, *ch): Image.fromarray(np.stack([np.clip(c, 0, 255).astype('u1') for c in ch], -1) if len(ch) > 1 else np.clip(ch[0], 0, 255).astype('u1')).save(OUT / n, optimize=True)
def two(a, lo, hi): v = np.round(np.clip((a - lo) / (hi - lo), 0, 1) * 65535).astype(int); return v >> 8, v & 255
meta = {'tiles': {}, 'dz': [-310, 120]}
for name, (ci, cj, w, h), step, px in (('near', NEAR, 15, 5), ('far', FAR, 30, 15)):
    e0, n1, we, hn = E0 + ci * 30, N1 - cj * 30, w * 30, h * 30; tw, th = we // step, hn // step
    E, N = np.meshgrid(e0 + step * (np.arange(tw) + .5), n1 - step * (np.arange(th) + .5)); z = cop(E, N)
    if name == 'near': z = blur(z, 1.1)
    lo, hi = float(z.min()), float(z.max()); r = np.zeros_like(z); img(f'{name}.png', *two(z, lo, hi), r)
    img(f'{name}-dz.png', *two(dz(E, N), *meta['dz']), r)
    x = np.array([[1, *utm(e0 + a * we, n1 - b * hn, True)] for a in (0, .5, 1) for b in (0, .5, 1)], float); q = np.array([[a, b] for a in (0, .5, 1) for b in (0, .5, 1)]); fit = np.linalg.lstsq(x, q, rcond=None)[0]; print(name, 'error de lugar (m)', abs(x @ fit - q).max() * we)
    meta['tiles'][name] = {'w': tw, 'h': th, 'height': [lo, hi], 'size': [we, hn], 'uv': fit.T.tolist(), 'flow': [(ci - FAR[0]) / FAR[2], (cj - FAR[1]) / FAR[3], w / FAR[2], h / FAR[3]]}
    for y, tag in ((2025, 'before'), (2026, 'after')):
        try: b = np.stack([np.load(SRC / f'{y}_{k}.npy') for k in ('B04', 'B03', 'B02')], -1).astype('f4') / 1e4
        except FileNotFoundError: print('falta', y); continue
        a = (e0 - 328900) // 10; c = (3138540 - n1) // 10; b = b[c:c + hn // 10, a:a + we // 10]
        # Las rocas quedan claras y la nieve no se quema.
        t = np.clip(b - .008, 0, 2); L = t.mean(-1, keepdims=True); t = L + (t - L) * 1.25; t = np.clip(1.02 * (3.6 * t) / (1 + 2.9 * t), 0, 1) ** (1 / 1.75)
        Image.fromarray((np.clip(t, 0, 1) * 255).astype('u1')).resize((we // px, hn // px), Image.LANCZOS).save(OUT / f'{name}-{tag}.jpg', quality=84)

rd = lambda k: np.fromfile(SRC / f'f_{k}.bin', '<f4')
g = {k: rd(k).reshape(H, W) for k in ('arr', 'mx', 'tmx', 'vm', 'fin')}; hit = g['arr'] >= 0
arr, tmx = g['arr'].copy(), g['tmx'].copy()
# La hora de llegada se estira unas celdas hacia afuera para que el borde no salte.
m = hit.copy()
for _ in range(6):
    s, c, st = np.zeros_like(arr), np.zeros_like(arr), np.zeros_like(arr)
    for a, b in ((0, 1), (0, -1), (1, 0), (-1, 0)): r = np.roll(m, (a, b), (0, 1)); s += np.where(r, np.roll(arr, (a, b), (0, 1)), 0); st += np.where(r, np.roll(tmx, (a, b), (0, 1)), 0); c += r
    new = ~m & (c > 0); arr[new] = (s[new] / c[new]); tmx[new] = st[new] / c[new]; m |= new
arr[~m] = 1500; tmx[~m] = 1500; cut = np.s_[FAR[1]:FAR[1] + FAR[3], FAR[0]:FAR[0] + FAR[2]]
q = lambda v, top: np.sqrt(np.clip(v / top, 0, 1)) * 255
img('flow1.png', *two(arr[cut], 0, 1500), q(np.where(hit, g['mx'], 0)[cut], 300)); img('flow2.png', q((tmx - arr)[cut], 1500), q(np.where(hit, g['fin'], 0)[cut], 300), q(np.where(hit, g['vm'], 0)[cut], 120))
fr = rd('near').reshape(-1, 250, 250); at = np.zeros((2000, 2000)); 
for k, f in enumerate(fr): j, i = divmod(k, 8); at[j * 250:j * 250 + 250, i * 250:i * 250 + 250] = q(f, 300)
img('flow-near.png', at); meta['frames'] = [len(fr), 2]
# Nube de polvo y hielo: lugares por donde pasa rápido la avalancha, dentro de la vista de cerca
rng = np.random.default_rng(3); a, v = arr[116:366, 716:966], np.where(hit, g['vm'], 0)[116:366, 716:966]; j, i = np.where((v > 25) & (a < 115)); k = rng.permutation(len(j))[:900]
meta['dust'] = [[round(float((i[x] + rng.random()) / 250), 4), round(float((j[x] + rng.random()) / 250), 4), round(float(a[j[x], i[x]]), 1), round(float(v[j[x], i[x]]) / 110, 2)] for x in k]
json.dump(meta, open(OUT / 'block.json', 'w'), separators=(',', ':'))
for p in sorted(OUT.iterdir()): print(p.name, p.stat().st_size // 1024, 'KB')

# --- Cuánto cielo se ve desde cada lugar (16 direcciones, hasta 3 km): oscurece quebradas y fondos de valle
def sky(z, step):
    s = np.zeros_like(z); h, w = z.shape; far = 3000 / step
    for k in range(16):
        a = k * math.pi / 8; top = np.zeros_like(z); r = 1.
        while r < far:
            dx, dy = int(round(r * math.cos(a))), int(round(r * math.sin(a))); d = math.hypot(dx, dy) * step
            jj, ii = np.clip(np.arange(h) + dy, 0, h - 1), np.clip(np.arange(w) + dx, 0, w - 1); top = np.maximum(top, (z[np.ix_(jj, ii)] - z) / d); r *= 1.22
        s += 1 - top / np.sqrt(1 + top * top)
    return s / 16
for name, step in (('near', 15), ('far', 30)):
    p = np.array(Image.open(OUT / f'{name}.png').convert('RGB')); lo, hi = meta['tiles'][name]['height']; z = lo + (p[..., 0] * 256. + p[..., 1]) / 65535 * (hi - lo); v = sky(z, step)
    p[..., 2] = np.clip((v - .3) / .65, 0, 1) * 255; Image.fromarray(p).save(OUT / f'{name}.png', optimize=True); print(name, 'cielo visible', v.min(), v.mean())
