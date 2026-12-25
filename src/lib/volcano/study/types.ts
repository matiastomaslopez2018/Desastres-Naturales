import type { Lang } from '@/lib/types';

/** Texto en los dos idiomas. Las citas van entre llaves con la clave del trabajo: "… {romero22,romero18}". */
export type Bi = Record<Lang, string>;
export type StudyRef = { authors: string; year: number | null; title: string; journal: string; url: string; read: 'full' | 'part' | 'abstract' };
export type Certainty = 'measured' | 'inferred' | 'schematic';

/** Etapa del modelo 3D. Distancias en km; x hacia el oeste, y altura sobre el mar, z hacia el norte, cráter en x = z = 0. */
export type InsideStage = {
  id: string; name: Bi; text: Bi; kind: Certainty;
  cam: [number, number, number]; target: [number, number, number];
  /** Relación ancho/alto para la que se pensó el encuadre: en pantallas más angostas la cámara se aleja. */
  fit?: number;
  /** Plano de corte (z): 8 = bloque cerrado, 0 = abierto hasta el cráter. */
  cut: number;
  /** 0 = de día, 1 = de noche. */ night: number;
  /** Vigor del magma en el conducto y el lago, 0 a 1. */ pulse: number;
  /** Nivel del lago (km sobre el mar). */ lake: number;
  plumeKm: number; plume: number; ash: number; fountKm: number; fount: number;
  /** Cuánto se infla el reservorio somero (exagerado para que se vea). */ swell: number;
  lahar?: boolean;
  /** Qué corre por los cauces de flows.json: barro (igual que `lahar`), lava o una nube ardiente de ceniza y bloques, o agua ácida. */ flow?: 'mud' | 'lava' | 'ash' | 'water';
  /** Si flows.json tiene varios juegos de cauces, cuál usa la etapa. */ flowSet?: string;
  /** Recorrido en el que se detiene el flujo, en km. */ flowKm?: number; /** Tamaño de la nube ardiente para volcanes chicos: 1 si falta, mínimo 0,4. */ flowSize?: number;
  /** El magma sube (o baja) desde esta altura hasta `lake` en unos segundos, y se repite. */ lakeFrom?: number;
  /** Con `acid` en el modelo: altura a la que llega el magma (`magmaFrom` la anima junto con el lago) y cuánto del lago está congelado, 0 a 1. */ magma?: number; magmaFrom?: number; frost?: number;
  /** Con `pools` en el modelo: muestra los lagos de los otros cráteres. */ pools?: boolean;
  /** De noche, la pluma no brilla abajo: explosión de vapor, sin lava. */ cold?: boolean;
  /** Explosiones sueltas: la pluma y la fuente salen de golpe cada tantos segundos, en vez de sin pausa. */ burst?: number;
  /** Con `dome`: cuánto creció el relieve, de 0 (antes) a 1 (hoy). `growFrom` lo anima. */ grow?: number; growFrom?: number;
  /** Con `dome.spine`: altura de la espina, 0 a 1. */ spine?: number;
  /** Ceniza que tapa el terreno, 0 a 1. */ ashfall?: number; /** Rayos en la columna, al azar (ver bolts.ts). */ bolts?: boolean;
  /** Con `ice` en el modelo: cuánto hielo de aquella época queda, de 0 (como en la foto) a 1 (todo). */ ice?: number;
  /** Con `sheet` en el modelo: muestra el magma que avanza bajo tierra, como si el suelo fuera transparente. */ sheet?: boolean;
  /** Con `epochs`: 0 = antes del colapso, 1 = pozo, 2 = hoy. `epochFrom` lo anima. */ epoch?: number; epochFrom?: number;
  /** Con `epochs.slide`: hinchazón de la ladera, 0 a 1 (`bulgeFrom` la anima), y explosión lateral durante el derrumbe. */ bulge?: number; bulgeFrom?: number; blast?: boolean;
  /** Con `frames`: segundos que dura el cambio de relieve y pausa antes de repetirlo. */ epochRun?: number; epochRest?: number;
  /** Con `frames`: ola que sale de `from` (x, z) a los `at` segundos y se repite cada `every`. `h` = alto en km, exagerado. `dir` = cuánto más alta es hacia +x (0 a 1). */ wave?: { from: [number, number]; h: number; at: number; every: number; dir?: number };
  /** Con `frames`: saca el agua del mar para ver el fondo. */ dry?: boolean;
  /** Con `shift`: cuánto se corre hacia el oeste la parte alta del conducto (km). */ ventX?: number;
  /** Hasta seis bocas alineadas (x, y, z) por las que salen a la vez la pluma y la fuente: una fisura. */ fissure?: [number, number, number][];
  /** Boca de la que salen la pluma y la fuente, si no es la central: x, y, z. */ from?: [number, number, number];
};
export type InsideMark = { at: [number, number, number]; text: Bi; kind: Certainty; stages: number[]; side: 'l' | 'r' };

/** Gráfico de rangos sobre un eje común. Las citas van en el nombre de cada fila. Sin `to` se dibuja un punto. */
export type StudyChart = {
  title: Bi; note?: Bi; domain: [number, number]; ticks: { at: number; text: Bi }[];
  rows: { name: Bi; from: number; to?: number; value: Bi; strong?: boolean }[];
};
export type StudySection = { id: string; h: Bi; p: Bi[]; charts?: StudyChart[] };
export type StudyEruption = { date: Bi; what: Bi };
export type VolcanoStudyData = {
  /** Número del volcán en el catálogo del Smithsonian. */ num: number;
  dataUrl: string; imageDate: string; /** La foto junta muchos días, porque casi siempre hay nubes: cuántos y de qué años. */ imageMix?: { days: number; years: [number, number] }; /** Acercamiento de la foto de arriba de la ficha (2 = 8 km de ancho). */ photoZoom?: number; /** Archivo de la foto de arriba si no sirve block.jpg, porque el bloque está girado. */ photoFile?: string;
  /** Interior del modelo 3D: clave de `components/volcano/inside/models`. */ model: string;
  intro: Bi; stages: InsideStage[]; marks: InsideMark[];
  /** Qué parte del modelo es dato y qué parte es dibujo. */ basis: { kind: Certainty; text: Bi }[];
  sections: StudySection[]; eruptions: StudyEruption[]; refs: Record<string, StudyRef>;
};
