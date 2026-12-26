"""
Piezas comunes para armar el bloque 3D de un terremoto de subducción (public/data/quake/<slug>/), según el
contrato de src/components/quake/study/geometry.ts. Lo usa cada scripts/<sismo>-block.py.

En la carpeta de entrada: gmrt.asc (GMRT GridServer), slab.xyz (Slab2 del USGS, profundidad), bm.jpg (NASA Blue
Marble por GIBS) y before.csv, after.csv, modern.csv (catálogo ComCat del USGS).

`sea` dice de qué lado viene la placa: -1 si entra por el oeste (Chile), 1 si entra por el este (Japón).
"""
import csv, json, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent

def bil(a, fx, fy):
    i, j = np.clip(fx.astype(int), 0, a.shape[1] - 2), np.clip(fy.astype(int), 0, a.shape[0] - 2); u, v = np.clip(fx - i, 0, 1), np.clip(fy - j, 0, 1)
    return (a[j, i] * (1 - u) + a[j, i + 1] * u) * (1 - v) + (a[j + 1, i] * (1 - u) + a[j + 1, i + 1] * u) * v

class Block:
    def __init__(s, src, slug, lon, lat, sea, w=400):
        s.src, s.out, s.sea = Path(src), ROOT / 'public/data/quake' / slug, sea; s.out.mkdir(parents=True, exist_ok=True)
        (s.L0, s.L1), (s.B0, s.B1) = lon, lat  # B0 es el borde norte
        ratio = (s.B0 - s.B1) / ((s.L1 - s.L0) * np.cos(np.radians((s.B0 + s.B1) / 2))); s.W, s.H = w, round(w * ratio / 2) * 2
        s.lon, s.lat = np.linspace(s.L0, s.L1, s.W), np.linspace(s.B0, s.B1, s.H); s.LO, s.LA = np.meshgrid(s.lon, s.lat)
        s.relief(); s.plate()

    def relief(s):
        with open(s.src / 'gmrt.asc') as g: hd = dict(g.readline().split() for _ in range(6)); z = np.loadtxt(g)
        cs, x0, y0, nr = float(hd['cellsize']), float(hd['xllcorner']), float(hd['yllcorner']), int(hd['nrows'])
        s.top = bil(z, (s.LO - x0) / cs - 0.5, nr - 0.5 - (s.LA - y0) / cs) / 1000

    def plate(s):
        """Techo de la placa: Slab2; más allá de la fosa es el fondo del mar y, tierra adentro, sigue con la misma pendiente."""
        rows = {}
        for l in open(s.src / 'slab.xyz'):
            a, b, c = l.split(',')
            if c.strip() == 'NaN' or not s.B1 - 0.2 < float(b) < s.B0 + 0.2: continue
            o = float(a); o = o - 360 if o - s.L1 > 180 else o
            if s.L0 - 1 < o < s.L1 + 1: rows.setdefault(round(float(b), 2), []).append((o * -s.sea, float(c)))
        # Se trabaja en un eje que siempre crece tierra adentro.
        ax = np.sort(s.lon * -s.sea); keys = sorted((k for k in rows if len(rows[k]) > 24), reverse=True); sl, tr = [], []
        for k in keys:
            r = sorted(rows[k]); X, Y = np.array([p[0] for p in r]), np.array([p[1] for p in r]); v = np.interp(ax, X, Y, left=np.nan, right=np.nan); e = ax > X[-1]
            if e.any(): v[e] = Y[-1] + (Y[-1] - Y[-6]) / (X[-1] - X[-6]) * (ax[e] - X[-1])
            sl.append(v); tr.append(X[0])
        sl, ks = np.array(sl), np.array(keys); print('Slab2 entre', keys[0], 'y', keys[-1])
        f = np.clip(np.interp(-s.lat, -ks, np.arange(len(ks))), 0, len(ks) - 1.001); i = f.astype(int); u = (f - i)[:, None]; mix = lambda a: a[i] * (1 - u) + a[i + 1] * u
        t = np.interp(-s.lat, -ks, tr); t = np.convolve(np.pad(t, 20, 'edge'), np.ones(41) / 41, 'valid'); has = mix((~np.isnan(sl)).astype(float)) > 0.999
        P = np.where(has, mix(np.where(np.isnan(sl), 0, sl)), np.nan); top = s.top if s.sea < 0 else s.top[:, ::-1]
        for j in range(s.H):
            v = P[j]; ok = np.where(~np.isnan(v) & (ax > t[j] + 0.05))[0][0]; a = np.searchsorted(ax, ax[ok] - 0.2)
            v[:a] = top[j, :a]; q = np.linspace(0, 1, ok - a + 1); v[a:ok + 1] = top[j, a] * (1 - q) + v[ok] * q
        P = np.minimum(P, top); s.slab = P if s.sea < 0 else P[:, ::-1]; s.trench = t * -s.sea  # longitud de la fosa en cada fila
        s.dist = (s.LO - s.trench[:, None]) * -s.sea * 111.32 * np.cos(np.radians(s.LA))  # km desde la fosa, tierra adentro

    def at(s, a, lo, la): return float(a[np.abs(s.lat - la).argmin(), np.abs(s.lon - lo).argmin()])

    def uplift(s, slip, azimuth, step=12, near=6, gentle=None):
        """
        Subida y bajada del suelo (m) por un deslizamiento `slip` (m, en la grilla) sobre la placa de Slab2: se parte la
        falla en rectángulos chicos y se suman con Okada (1985), con el mismo código del simulador de tsunamis.
        `azimuth` es hacia dónde se corre la placa de arriba. `gentle` = grados en la fosa: junto a ella Slab2 es muy
        grueso, así que ahí la falla sale con la inclinación publicada y se une con Slab2 entre los 60 y 110 km. La
        profundidad se cuenta desde el fondo de la fosa. Devuelve también la magnitud que resulta (40 GPa).
        """
        kx = 111.32 * np.cos(np.radians(s.LA)); dx, dy = (s.lon[1] - s.lon[0]), (s.lat[1] - s.lat[0]); gx = np.gradient(s.slab, axis=1) / (dx * kx); gy = np.gradient(s.slab, axis=0) / (dy * 111.32)
        k = np.ones(13) / 13; smooth = lambda a: np.apply_along_axis(lambda v: np.convolve(np.pad(v, 6, 'edge'), k, 'valid'), 0, np.apply_along_axis(lambda v: np.convolve(np.pad(v, 6, 'edge'), k, 'valid'), 1, a))
        gx, gy = smooth(gx), smooth(gy); faults, M0 = [], 0
        far = np.arange(0, 340, 2.0); soft = np.concatenate([[0], np.cumsum(np.tan(np.radians(gentle + far[:-1] / 15)) * 2)]) if gentle else None
        for la in np.arange(s.B1, s.B0, step / 111.32):
            j = np.abs(s.lat - la).argmin(); d = near; line = s.trench[j] - s.sea * far / (111.32 * np.cos(np.radians(la)))
            floor = -np.interp(s.trench[j], s.lon, s.top[j]); prof = np.interp(line, s.lon, -s.slab[j]) - floor
            if gentle: m = np.clip((far - 60) / 50, 0, 1); prof = soft * (1 - m) + prof * m
            prof = np.maximum(1.0, np.convolve(np.pad(prof, 6, 'reflect', reflect_type='odd'), np.ones(13) / 13, 'valid')); slope = np.gradient(prof, far)
            while d < 330:
                lo = s.trench[j] - s.sea * d / (111.32 * np.cos(np.radians(la)))
                if not s.L0 < lo < s.L1: break
                q = s.at(slip, lo, la); dip = np.degrees(np.arctan(np.interp(d, far, slope)))
                wide = step / np.cos(np.radians(dip))
                if q > 0.3:
                    down = np.degrees(np.arctan2(-s.at(gx, lo, la), -s.at(gy, lo, la))); strike = (down - 90) % 360; deep = np.interp(d, far, prof)
                    faults.append(dict(lon=lo, lat=la, depth=deep * 1000, length=step * 1000, width=wide * 1000, strike=strike, dip=max(2.0, dip), rake=(strike - azimuth + 180) % 360 - 180, slip=q, spec='centroid')); M0 += 4e10 * step * wide * 1e6 * q
                d += step
        lons, lats = s.lon[::2], s.lat[::-2]
        with tempfile.TemporaryDirectory() as t:
            a, b = Path(t) / 'in.json', Path(t) / 'out.json'; a.write_text(json.dumps(dict(faults=faults, lons=lons.tolist(), lats=lats.tolist())))
            subprocess.run(f'npx tsx scripts/okada-grid.ts "{a}" "{b}"', shell=True, check=True, cwd=ROOT); z = np.array(json.loads(b.read_text())).reshape(len(lats), len(lons))[::-1]
        disp = smooth(bil(z, np.clip(np.interp(s.LO, lons, np.arange(len(lons))), 0, len(lons) - 1), np.clip(np.interp(-s.LA, -lats[::-1], np.arange(len(lats))), 0, len(lats) - 1)))
        mw = (np.log10(M0) - 9.05) / 1.5; print(len(faults), 'rectángulos, Mw', round(mw, 2)); return disp, mw

    def quakes(s, f):
        q = []
        for r in csv.DictReader(open(s.src / f, encoding='utf8')):
            o, a = float(r['longitude']), float(r['latitude'])
            if s.L0 < o < s.L1 and s.B1 < a < s.B0: q.append([round(o, 2), round(a, 2), round(float(r['depth'] or 0)), float(r['mag']) if r['mag'] else None])
        return q

    def save(s, disp, slip, bm, height, drange, slab=(-300, 6), width=1200):
        """`bm` = (oeste, este, norte, sur) de la foto; `height` y `drange` = rangos de altura (km) y de cambio (m)."""
        pack = lambda a, lo, hi: np.clip((a - lo) / (hi - lo) * 65535, 0, 65535).round().astype('uint16')
        assert s.top.min() > height[0] and s.top.max() < height[1] and disp.min() > drange[0] and disp.max() < drange[1], (s.top.min(), s.top.max(), disp.min(), disp.max())
        h, p, top = pack(s.top, *height), pack(s.slab, *slab), max(1, float(slip.max())); d8 = ((disp - drange[0]) / (drange[1] - drange[0]) * 255).round().astype('uint8'); q8 = (slip / top * 255).round().astype('uint8')
        Image.fromarray(np.dstack([h >> 8, h & 255, d8]).astype('uint8')).save(s.out / 'block.png', optimize=True); Image.fromarray(np.dstack([p >> 8, p & 255, q8]).astype('uint8')).save(s.out / 'slab.png', optimize=True)
        b = Image.open(s.src / 'bm.jpg'); px = lambda x, y: ((x - bm[0]) / (bm[1] - bm[0]) * b.width, (bm[2] - y) / (bm[2] - bm[3]) * b.height)
        b.crop(tuple(int(v) for v in (*px(s.L0, s.B0), *px(s.L1, s.B1)))).resize((width, round(width * s.H / s.W)), Image.LANCZOS).save(s.out / 'block.jpg', quality=86)
        json.dump(dict(w=s.W, h=s.H, lon=[s.L0, s.L1], lat=[s.B0, s.B1], height=list(height), slab=list(slab), disp=list(drange), before=s.quakes('before.csv'), after=s.quakes('after.csv'), modern=s.quakes('modern.csv')), open(s.out / 'block.json', 'w'), separators=(',', ':'))
        print(s.W, s.H, {f.name: f.stat().st_size for f in s.out.iterdir()})
