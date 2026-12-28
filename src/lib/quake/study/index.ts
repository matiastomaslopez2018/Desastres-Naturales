import type { QuakeStudyData } from './types';
import caucete1977 from './caucete1977';
import maule2010 from './maule2010';
import nepal2026 from './nepal2026';
import sanjuan1944 from './sanjuan1944';
import turquia2023 from './turquia2023';
import tohoku2011 from './tohoku2011';
import valdivia1960 from './valdivia1960';

/** Estudios de terremotos, por la dirección de su historia. */
export const QUAKE_STUDIES: Record<string, QuakeStudyData> = { 'valdivia-1960': valdivia1960, 'tohoku-2011': tohoku2011, 'maule-2010': maule2010, 'turquia-2023': turquia2023, 'nepal-2026': nepal2026, 'san-juan-1944': sanjuan1944, 'caucete-1977': caucete1977 };
