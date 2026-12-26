"""
Arma el bloque del modelo 3D de Tohoku 2011: public/data/quake/tohoku2011/.   python scripts/tohoku-block.py CARPETA

El deslizamiento es un dibujo armado con lo publicado, no una inversión: 62 m en los 40 km pegados a la fosa (Sun et
al., 2017), más de 50 m en unos 120 km de largo (Iinuma et al., 2012), unos 25 a 30 m cerca del epicentro (Satake et al.,
2013; Fujii et al., 2011), unos 10 m frente a Fukushima y menos de 3 m frente a Ibaraki (Fujii et al., 2011), y sin seguir
al norte de 39,2° (Uchida y Bürgmann, 2021). La subida del suelo se calcula con ese deslizamiento y se compara con lo medido.
"""
import sys
import numpy as np
from subduction_block import Block

b = Block(sys.argv[1], 'tohoku2011', (138.8, 145.6), (41.6, 34.8), sea=1)
hump = lambda c, flat, fall: np.exp(-(np.maximum(0, np.abs(b.LA - c) - flat) / fall) ** 2)
d = np.maximum(0, b.dist)
edge = lambda a, z: 1 - np.clip((d - a) / (z - a), 0, 1) ** 2 * (3 - 2 * np.clip((d - a) / (z - a), 0, 1))
main = 34 * hump(38.15, 0.42, 0.40) * edge(40, 95) + 28 * hump(38.15, 0.40, 0.45) * edge(118, 188)
south = 10 * hump(37.05, 0.35, 0.45) * np.exp(-((d - 105) / 55) ** 2) + 2.5 * hump(36.2, 0.2, 0.35) * np.exp(-((d - 105) / 45) ** 2)
slip = np.where(b.dist > 0, np.maximum(main, south), 0); slip[slip < 0.5] = 0
disp, mw = b.uplift(slip, azimuth=112, gentle=5)
disp = np.where(b.slab >= b.top - 0.05, 0, disp)
for n, lo, la, m in [('sobre el foco (JAMSTEC/JHOD: +3)', 142.86, 38.10, 3), ('cuña, presión (Ito: +5)', 143.75, 38.2, 5), ('borde de la fosa (Fujiwara: ~+10)', 143.88, 38.08, 10), ('Oshika (GSI: hasta -1,2)', 141.55, 38.33, -1.2), ('Sendai', 141.0, 38.25, 0), ('Kamaishi', 141.9, 39.27, 0), ('Fukushima', 141.03, 37.42, 0)]:
    print(n, 'fosa a', round(b.at(b.dist, lo, la)), 'km; suelo', round(b.at(b.top, lo, la), 2), 'placa', round(b.at(b.slab, lo, la), 1), 'deslizó', round(b.at(slip, lo, la), 1), 'cambio', round(b.at(disp, lo, la), 2))
print('máx', disp.max(), 'mín', disp.min())
b.save(disp, slip, bm=(138.4, 146.1, 42.6, 33.9), height=(-10, 6), drange=(-4, 9))
