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

/** Medidas de un bloque con fallas que se corren de costado. Las fallas vienen en `block.json`. */
export type StrikeBlock = {
  center: [lon: number, lat: number]; half: [number, number]; refLat: number; grid: [number, number]; cutRange: [number, number];
  /** Rumbo general de la falla, en grados desde el este hacia el norte: hacia ahí se dobla el suelo antes del sismo. */ along: number;
  /** Foco de cada terremoto. */ stars: [lon: number, lat: number, km: number][]; /** Segundos que dura la rotura de cada uno. */ seconds: number[];
  /** Flechas de las placas: lugar y hacia dónde van (grados desde el este hacia el norte). */ arrows: [lon: number, lat: number, angle: number][];
};

/** Medidas de un deslizamiento: una vista de cerca y otra de todo el valle. */
export type SlideBlock = {
  center: [lon: number, lat: number]; half: [number, number];
  /** Metros por unidad, altura del cero y del fondo (m), hasta dónde llega el corte y esquinas de la vista. */
  tiles: Record<'near' | 'far', { unit: number; base: number; bottom: number; cutRange: [number, number]; box: [lon0: number, lat0: number, lon1: number, lat1: number] }>;
  /** Cuántas veces más alta se dibuja la crecida en la vista de todo el valle. */ fat: number;
};

/** Medidas de un bloque con una falla que empuja hacia arriba. Las fallas propuestas vienen en `block.json`. Escala: 1 unidad = 25 km, igual en todas las direcciones. */
export type ThrustBlock = {
  center: [lon: number, lat: number]; half: [number, number]; refLat: number; grid: [number, number]; cutRange: [number, number];
  /** Altura del valle (km): desde ahí se mide la profundidad. */ zero: number; /** Fondo del bloque (km). */ deep: number;
  /** Segundos que se ven de cada explicación. */ seconds: number[]; /** Flechas: lugar y hacia dónde van (grados desde el este hacia el norte). */ arrows: [lon: number, lat: number, angle: number][];
  /** Terremotos grandes: lugar, profundidad y magnitud. */ big: [lon: number, lat: number, km: number, mag: number][];
  /** Las fallas 1 y 2 son dos tramos de la misma, que se rompen uno después del otro; la 3 es la otra explicación. */ twin?: { /** Segundos entre los dos golpes. */ gap: number };
  /** Metros de deslizamiento con el color más claro (2,8 si falta). */ maxSlip?: number; /** Lugares donde brotó arena: longitud, latitud y radio de la mancha en km. */ sand?: [lon: number, lat: number, km: number][];
};

/** Etapa del modelo 3D de un terremoto. La cámara va en unidades de 100 km (ver `geometry.ts`). */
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
  // Solo en fallas de costado:
  /** Terremoto que se ve romper, y cuántos ya pasaron antes. */ event?: 1 | 2 | 3; done?: 0 | 1 | 2 | 3 | 4;
  /** Doblez del suelo antes de romperse, 0 a 1. */ bend?: number; /** Cuadrícula pintada en el suelo. */ lines?: boolean;
  /** Mapa de la sacudida. */ shake?: boolean; /** Otras fallas conocidas. */ others?: boolean;
  // Solo en fallas que empujan hacia arriba (usan también event, rupture, done, lock, shake, others, drift y paint):
  /** Qué falla propuesta se ve: 1 la de poca profundidad, 2 la honda, 3 las dos. En las dobles: 1 y 2, cada tramo; 3, la falla entera; 4, la otra explicación. */ planes?: 1 | 2 | 3 | 4; /** Cuántas veces se agranda la subida del suelo. */ boost?: number;
  /** Línea del escalón que quedó en el suelo. */ trace?: boolean; /** Terremotos grandes, con una bolita cada uno. */ big?: boolean; /** Arena y agua que brotan del suelo. */ sand?: boolean;
  // Solo en deslizamientos:
  /** Qué vista usa. */ tile?: 'near' | 'far'; /** De qué segundo a qué segundo corre la avalancha, y cuánto tarda en pantalla. */ run?: [number, number]; seconds?: number;
  /** Relieve y foto de después. */ later?: boolean; /** Borde de lo que se desprendió. */ edge?: boolean;
};
export type QuakeMark = { at: GeoAt; text: Bi; kind: Certainty; stages: number[]; side: 'l' | 'r'; /** Se levanta junto con el continente. */ up?: boolean };
export type QuakeStudyData = {
  slug: string; dataUrl: string; /** De subducción, de costado, de empuje o deslizamiento. */ block: QuakeBlock | StrikeBlock | ThrustBlock | SlideBlock; title: Bi; intro: Bi; stages: QuakeStage[]; marks: QuakeMark[];
  /** Cambio de altura medido: longitud, latitud y metros. */ bars: GeoAt[];
  basis: { kind: Certainty; text: Bi }[]; credit: Bi;
  sections: StudySection[]; timeline: { title: Bi; /** Qué hora es. */ note: Bi; rows: { date: Bi; what: Bi }[] }; refs: Record<string, StudyRef>;
};
