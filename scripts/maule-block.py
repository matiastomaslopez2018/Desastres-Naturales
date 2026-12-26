"""
Arma el bloque del modelo 3D de Maule 2010: public/data/quake/maule2010/.   python scripts/maule-block.py CARPETA

El deslizamiento es un dibujo armado con lo publicado, no una inversión: una zona al norte (34 a 36° S) con unos 15 m
(Vigny et al., 2011; Pollitz et al., 2011; otros dan 17 y hasta 20), otra al sur (37 a 38° S) con menos de 10 m, 5 a 8 m
junto a la fosa (Lay y Nishenko, 2022) y casi nada por debajo de unos 45 km (Tong et al., 2010). La subida del suelo se
calcula con ese deslizamiento y se compara con lo medido en la costa (Jaramillo et al., 2012) y en la fosa (Maksymowicz
et al., 2017).
"""
import sys
import numpy as np
from subduction_block import Block

b = Block(sys.argv[1], 'maule2010', (-76.0, -69.6), (-32.9, -39.0), sea=-1)
hump = lambda c, flat, fall: np.exp(-(np.maximum(0, np.abs(b.LA - c) - flat) / fall) ** 2)
d = np.maximum(0, b.dist)
def ramp(a, z): t = np.clip((d - a) / (z - a), 0, 1); return t * t * (3 - 2 * t)
north = 15 * hump(-34.9, 0.3, 0.6) * (0.38 + 0.62 * ramp(15, 60)) * (1 - ramp(88, 190))
south = 10 * hump(-37.4, 0.4, 0.75) * (0.4 + 0.6 * ramp(20, 65)) * (1 - ramp(105, 170))
link = 6 * hump(-36.1, 0.4, 0.5) * (0.5 + 0.5 * ramp(15, 60)) * (1 - ramp(120, 180))
slip = np.where(b.dist > 0, np.maximum(np.maximum(north, south), link), 0); slip[slip < 0.4] = 0
disp, mw = b.uplift(slip, azimuth=282, gentle=9.5)
disp = np.where(b.slab >= b.top - 0.05, 0, disp)
for n, lo, la in [('Isla Santa María +1,9 a 2,1', -73.52, -37.03), ('Punta Lavapié +1,9 a 2,1', -73.58, -37.15), ('Lebu +1,9 a 2,1', -73.67, -37.6), ('Tirúa +0,96', -73.5, -38.34), ('Isla Mocha +0,90', -73.92, -38.37), ('Pelluhue +0,44', -72.58, -35.81), ('Iloca -0,5', -72.18, -34.93), ('Boyeruca -0,5', -72.05, -34.69), ('Constitución', -72.42, -35.33), ('Concepción', -73.05, -36.83)]:
    print(n, 'fosa a', round(b.at(b.dist, lo, la)), 'km; placa', round(b.at(b.slab, lo, la), 1), 'deslizó', round(b.at(slip, lo, la), 1), 'cambio', round(b.at(disp, lo, la), 2))
j = np.abs(b.lat + 35.2).argmin(); print('perfil 35,2° S', [(round(b.dist[j, i]), round(b.lon[i], 2), round(b.top[j, i], 1), round(b.slab[j, i]), round(disp[j, i], 1)) for i in range(0, b.W, 18) if b.dist[j, i] > -10])
print('máx', disp.max(), 'mín', disp.min(), 'alto', b.top.min(), b.top.max(), 'fosa', b.trench[::60])
b.save(disp, slip, bm=(-76.6, -69.0, -32.3, -39.5), height=(-8, 7), drange=(-3, 7))
