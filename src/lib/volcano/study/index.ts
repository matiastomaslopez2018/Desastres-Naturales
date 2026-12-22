import type { VolcanoStudyData } from './types';

/** Volcanes con estudio propio, por número del Smithsonian. Cada archivo se carga solo en su ficha. */
const STUDIES: Record<number, () => Promise<VolcanoStudyData>> = {
  357120: () => import('./villarrica').then((m) => m.VILLARRICA),
};
export const getStudy = async (num: number) => STUDIES[num]?.() ?? null;
