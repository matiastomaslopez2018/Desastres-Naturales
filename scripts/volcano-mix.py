"""
Foto sin nubes para volcanes que casi nunca se despejan: mezcla las escenas que volcano-block.ts deja en una carpeta con DUMP=carpeta.
  python scripts/volcano-mix.py <carpeta> <volcán>
En cada punto elige los días con menos neblina, nube y sombra (según el color de un cuadrado de 100 m alrededor) y los promedia. Donde ningún día
sirve, usa el color de los alrededores con el sombreado del relieve. No inventa detalles: esas partes quedan lisas. Escribe block.jpg.
"""
import glob
import sys
import numpy as np
from PIL import Image

folder, vid = sys.argv[1], sys.argv[2]
out = f'public/data/volcano/{vid}/'


def box(a, k):
    r = k // 2
    p = np.pad(a.astype('f8'), ((r + 1, r), (r + 1, r)), 'edge').cumsum(0).cumsum(1)
    return ((p[k:, k:] - p[:-k, k:] - p[k:, :-k] + p[:-k, :-k]) / (k * k)).astype('f4')


files = sorted(glob.glob(folder + '/*.raw'))
n = int((np.fromfile(files[0], 'u1').size / 3) ** 0.5)
shots = np.stack([np.fromfile(f, 'u1').reshape(n, n, 3) for f in files])
score = np.zeros((len(files), n, n), 'f4')
for k, f in enumerate(files):
    ok = np.fromfile(f[:-3] + 'ok', 'u1').reshape(n, n, 3).any(-1)
    c = shots[k].astype('f4')
    r, g, b = (box(c[..., q], 13) for q in range(3))
    rough = np.sqrt(np.maximum(box(c[..., 2] ** 2, 13) - b * b, 0))
    top = np.maximum(r, g)
    # La neblina y la sombra son azuladas; la nube, gris clara; la roca y el bosque al sol, no.
    s = 0.55 * b + 0.8 * rough + 3 * np.maximum(0, b - 0.72 * top) + 2.2 * np.maximum(0, 42 - top) + np.where(box(~ok, 13) > 0.5, 6, 0)
    s[~shots[k].any(-1)] = 1e4
    score[k] = s
order = np.argsort(score, axis=0)[:5]
best = np.take_along_axis(score, order, 0)
w = np.exp(-(best - best[0]) / 5)
img = sum(np.take_along_axis(shots, order[q][None, ..., None], 0)[0] * w[q][..., None] for q in range(5)) / w.sum(0)[..., None]

# Lo que quedó dudoso se reemplaza por el color de los alrededores confiables, de cerca a lejos, con el sombreado del relieve.
# Dudoso = sombra de nube (oscuro y más azul que rojo y que verde) o resto de nube (claro y gris).
mr, mg, mb = (box(img[..., q], 9) for q in range(3))
top, dark = np.maximum(mr, mg), np.minimum(mr, np.minimum(mg, mb))
shade = np.clip((mb / np.maximum(top, 1) - 0.9) / 0.1, 0, 1) * np.clip((82 - top) / 14, 0, 1)
black = np.clip((27 - top) / 6, 0, 1)
cloud = np.clip((dark - 112) / 18, 0, 1)
conf = 1 - np.maximum(np.maximum(shade, black), cloud)
conf = np.clip(box(np.where(conf < 0.6, 0, conf), 25) * 1.6 - 0.6, 0, 1)
low, got = np.zeros_like(img), np.zeros((n, n, 1), 'f4')
for size in (31, 81, 201, 501):
    d = box(box(conf, size), size)[..., None]
    v = np.stack([box(box(img[..., q] * conf, size), size) for q in range(3)], -1) / np.maximum(d, 1e-4)
    use = np.clip(d / 0.12, 0, 1) * (1 - got)
    low += v * use
    got += use
low /= np.maximum(got, 1e-3)
a = np.asarray(Image.open(out + 'block.png').convert('RGB')).astype('f4')
h = np.asarray(Image.fromarray(a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256).resize((n, n), Image.BICUBIC))
dy, dx = np.gradient(h, 16000 / n)
light = np.clip((1 - 0.32 * (dx * 0.6 - dy * 0.5)), 0.7, 1.3)[..., None]
c = conf[..., None]
Image.fromarray(np.clip(img * c + low * light * (1 - c), 1, 255).astype('u1')).save(out + 'block.jpg', quality=86)
print(f'{len(files)} escenas, {100 * (conf < 0.5).mean():.1f} % de la imagen completada con los alrededores')
