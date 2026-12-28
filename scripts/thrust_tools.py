"""Herramientas de los bloques con fallas que empujan hacia arriba (sanjuan-block.py y caucete-block.py)."""
import math
import numpy as np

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
    def json(s, v, hyp, geo):
        d = np.hypot(s.x[:, None] - hyp[0], s.w[None] - hyp[1]); s.time = d / v
        q = [geo([s.at(x, w)])[0] + [round(-(s.z0 + w * math.sin(s.dip)), 2)] for x, w in ((-s.L / 2, 0), (s.L / 2, 0), (s.L / 2, s.Wd), (-s.L / 2, s.Wd))]
        return dict(corners=q, n=[s.nx, s.nw], slip=[round(float(v), 2) for v in s.slip.ravel()], t=[round(float(v), 1) for v in s.time.ravel()], strike=[round(float(v), 4) for v in s.t], top=s.z0, dip=round(math.degrees(s.dip)))
