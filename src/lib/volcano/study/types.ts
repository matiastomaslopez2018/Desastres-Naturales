import type { Lang } from '@/lib/types';

/** Texto en los dos idiomas. Las citas van entre llaves con la clave del trabajo: "… {romero22,romero18}". */
export type Bi = Record<Lang, string>;
export type StudyRef = { authors: string; year: number | null; title: string; journal: string; url: string; read: 'full' | 'abstract' };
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
  dataUrl: string; imageDate: string;
  /** Interior del modelo 3D: clave de `components/volcano/inside/models`. */ model: string;
  intro: Bi; stages: InsideStage[]; marks: InsideMark[];
  /** Qué parte del modelo es dato y qué parte es dibujo. */ basis: { kind: Certainty; text: Bi }[];
  sections: StudySection[]; eruptions: StudyEruption[]; refs: Record<string, StudyRef>;
};
