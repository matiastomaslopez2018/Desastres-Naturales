import type { QuakeStudyData } from './types';
import maule2010 from './maule2010';
import tohoku2011 from './tohoku2011';
import valdivia1960 from './valdivia1960';

/** Estudios de terremotos, por la dirección de su historia. */
export const QUAKE_STUDIES: Record<string, QuakeStudyData> = { 'valdivia-1960': valdivia1960, 'tohoku-2011': tohoku2011, 'maule-2010': maule2010 };
