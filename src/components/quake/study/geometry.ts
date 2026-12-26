/*
 * Ejes del bloque: 1 unidad = 100 km; x hacia el este, z hacia el sur, y hacia arriba con el alto exagerado 3 veces.
 * El relieve, la placa y el fondo del mar usan todos la misma escala.
 */
import type { QuakeBlock } from '@/lib/quake/study/types';

export type BlockMeta = { w: number; h: number; lon: [number, number]; lat: [number, number]; height: [number, number]; slab: [number, number]; disp: [number, number]; before: Shock[]; after: Shock[]; modern: Shock[] };
/** Longitud, latitud, profundidad (km) y magnitud. */
export type Shock = [number, number, number, number | null];

export const VE = 3, BOTTOM = -120, KZ = 1.1132;
/** Unidades por metro de subida o bajada del suelo y de la ola: 5.000 veces lo real. */
export const PER_M = 0.05;
export const Y = (km: number) => (km * VE) / 100;
/** Medidas y conversión de lugar a ejes de un bloque. */
export function makeGeo(b: Pick<QuakeBlock, 'center' | 'half' | 'refLat'>) {
  const KX = (111.32 * Math.cos((b.refLat * Math.PI) / 180)) / 100, X = (lon: number) => (lon - b.center[0]) * KX, Z = (lat: number) => (b.center[1] - lat) * KZ;
  return { HX: b.half[0] * KX, HZ: b.half[1] * KZ, X, Z };
}
