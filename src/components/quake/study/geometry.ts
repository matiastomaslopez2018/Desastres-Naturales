/*
 * Ejes del bloque: 1 unidad = 100 km; x hacia el este, z hacia el sur, y hacia arriba con el alto exagerado 3 veces.
 * El relieve, la placa y el fondo del mar usan todos la misma escala.
 */
export type BlockMeta = { w: number; h: number; lon: [number, number]; lat: [number, number]; height: [number, number]; slab: [number, number]; disp: [number, number]; before: Shock[]; after: Shock[]; modern: Shock[] };
/** Longitud, latitud, profundidad (km) y magnitud. */
export type Shock = [number, number, number, number | null];

export const VE = 3, BOTTOM = -120, LON0 = -73.7, LAT0 = -40.95, KX = 111.32 * Math.cos((41 * Math.PI) / 180) / 100, KZ = 1.1132;
export const HX = 3.5 * KX, HZ = 4.55 * KZ;
/** Unidades por metro de subida o bajada del suelo y de la ola: 5.000 veces lo real. */
export const PER_M = 0.05;
export const X = (lon: number) => (lon - LON0) * KX, Z = (lat: number) => (LAT0 - lat) * KZ, Y = (km: number) => (km * VE) / 100;
