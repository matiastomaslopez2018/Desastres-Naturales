import type { QuakeStudyData } from './types';
import valdivia1960 from './valdivia1960';

/** Estudios de terremotos, por la dirección de su historia. */
export const QUAKE_STUDIES: Record<string, QuakeStudyData> = { 'valdivia-1960': valdivia1960 };
