import type { Bi, Certainty, StudyRef, StudySection } from '@/lib/volcano/study/types';

/** Lugar del bloque: longitud, latitud y altura en km sobre el mar (negativa hacia abajo). */
export type GeoAt = [lon: number, lat: number, km: number];

/** Etapa del modelo 3D de un terremoto de subducción. La cámara va en unidades de 100 km (ver `geometry.ts`). */
export type QuakeStage = {
  id: string; name: Bi; text: Bi; kind: Certainty;
  cam: [number, number, number]; target: [number, number, number]; /** Ancho/alto para el que se pensó el encuadre. */ fit?: number;
  /** Latitud del corte: el bloque se ve desde ahí hacia el norte. */ cut: number;
  /** Cuánto se levanta el continente para ver la falla, 0 a 1. */ lift: number;
  /** La placa de Nazca avanza: flecha y marcas que se mueven. */ drift?: boolean;
  /** Color de la zona trabada, 0 a 1. */ lock?: number;
  /** Deformación del suelo: 1 = la del terremoto, negativa = la que se acumula antes. `dispFrom` la anima. */ disp?: number; dispFrom?: number;
  /** Segundos que tarda la ruptura en recorrer la falla. Se repite. */ rupture?: number;
  /** Zona que rompió el sismo del día anterior. */ patch?: boolean;
  /** Saca el continente y dibuja la línea de la costa sobre la placa. */ bare?: boolean;
  /** Sin mar, para ver el fondo. */ dry?: boolean;
  /** Pinta el suelo que subió (naranja) y el que bajó (celeste). */ paint?: boolean; /** Flechas en los lugares medidos. */ bars?: boolean;
  quakes?: 'modern' | 'before' | 'after';
  /** Minutos de tsunami que se calculan antes de repetir. */ tsunami?: number;
  /** Lugar de la erupción. */ plume?: [lon: number, lat: number];
};
export type QuakeMark = { at: GeoAt; text: Bi; kind: Certainty; stages: number[]; side: 'l' | 'r'; /** Se levanta junto con el continente. */ up?: boolean };
export type QuakeStudyData = {
  slug: string; dataUrl: string; title: Bi; intro: Bi; stages: QuakeStage[]; marks: QuakeMark[];
  /** Cambio de altura medido: longitud, latitud y metros. */ bars: GeoAt[];
  basis: { kind: Certainty; text: Bi }[]; credit: Bi;
  sections: StudySection[]; timeline: { title: Bi; rows: { date: Bi; what: Bi }[] }; refs: Record<string, StudyRef>;
};
