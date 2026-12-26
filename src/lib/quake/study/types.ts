import type { Bi, Certainty, StudyRef, StudySection } from '@/lib/volcano/study/types';

/** Lugar del bloque: longitud, latitud y altura en km sobre el mar (negativa hacia abajo). */
export type GeoAt = [lon: number, lat: number, km: number];

/** Medidas de cada bloque y de su falla. Las profundidades van en km, negativas hacia abajo. */
export type QuakeBlock = {
  center: [lon: number, lat: number]; /** Medio ancho y medio alto, en grados. */ half: [number, number]; /** Latitud con que se pasa de grados a km. */ refLat: number;
  /** De qué lado entra la placa que baja: -1 oeste, 1 este. */ sea: -1 | 1;
  /** Tamaño de las texturas y de la grilla del tsunami. */ grid: [number, number]; wave: [number, number];
  /** Desde qué altura de ola (m) el dibujo deja de crecer. */ waveMax: number;
  /** Epicentro y profundidad con que se dibuja el foco. */ star: [lon: number, lat: number, km: number];
  /** Hasta dónde llega el corte: sur y norte. */ cutRange: [number, number];
  /** Zona trabada: entra y sale de a poco entre esos valores de profundidad y de latitud (norte a sur). */ lock: { depth: Four; lat: Four };
  /** Zona que rompió el sismo anterior. */ patch?: { depth: Four; lat: Four };
  /** Zonas de mayor deslizamiento: latitud, medio ancho (unidades de 100 km) y fuerza. */ slips: [lat: number, wide: number, top: number][];
  /** El deslizamiento viene dibujado en `slab.png` (canal azul) en vez de `slips`. */ slipMap?: boolean;
  /** Hacia el sur, o hacia todos lados desde el foco: hasta qué distancia (unidades) y en cuántos segundos reales. */ rupture: { way: 'south' } | { way: 'out'; reach: number; seconds: number };
  /** Hasta qué profundidad de la placa se dibuja la costa. */ coast: [number, number]; /** Base de la corteza (km) y cuánto se hunde tierra adentro. */ moho: [number, number];
  /** Flechas de avance de la placa. */ drift: { lon: number; lats: number[] };
};
type Four = [number, number, number, number];

/** Etapa del modelo 3D de un terremoto de subducción. La cámara va en unidades de 100 km (ver `geometry.ts`). */
export type QuakeStage = {
  id: string; name: Bi; text: Bi; kind: Certainty;
  cam: [number, number, number]; target: [number, number, number]; /** Ancho/alto para el que se pensó el encuadre. */ fit?: number;
  /** Latitud del corte: el bloque se ve desde ahí hacia el norte. */ cut: number;
  /** Cuánto se levanta la placa de arriba para ver la falla, 0 a 1. */ lift: number;
  /** La placa que baja avanza: flecha y marcas que se mueven. */ drift?: boolean;
  /** Color de la zona trabada, 0 a 1. */ lock?: number;
  /** Deformación del suelo: 1 = la del terremoto, negativa = la que se acumula antes. `dispFrom` la anima. */ disp?: number; dispFrom?: number;
  /** Segundos que tarda la ruptura en recorrer la falla. Se repite. */ rupture?: number;
  /** Zona que rompió el sismo del día anterior. */ patch?: boolean;
  /** Saca la placa de arriba y dibuja la línea de la costa sobre la placa. */ bare?: boolean;
  /** Sin mar, para ver el fondo. */ dry?: boolean;
  /** Pinta el suelo que subió (naranja) y el que bajó (celeste). */ paint?: boolean; /** Flechas en los lugares medidos. */ bars?: boolean;
  quakes?: 'modern' | 'before' | 'after';
  /** Minutos de tsunami que se calculan antes de repetir. */ tsunami?: number;
  /** Lugar de la erupción. */ plume?: [lon: number, lat: number];
};
export type QuakeMark = { at: GeoAt; text: Bi; kind: Certainty; stages: number[]; side: 'l' | 'r'; /** Se levanta junto con el continente. */ up?: boolean };
export type QuakeStudyData = {
  slug: string; dataUrl: string; block: QuakeBlock; title: Bi; intro: Bi; stages: QuakeStage[]; marks: QuakeMark[];
  /** Cambio de altura medido: longitud, latitud y metros. */ bars: GeoAt[];
  basis: { kind: Certainty; text: Bi }[]; credit: Bi;
  sections: StudySection[]; timeline: { title: Bi; /** Qué hora es. */ note: Bi; rows: { date: Bi; what: Bi }[] }; refs: Record<string, StudyRef>;
};
