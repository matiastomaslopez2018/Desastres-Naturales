import type { InsideModel } from './types';
import { VILLARRICA_MODEL } from './villarrica';

/** Interiores disponibles; cada estudio elige el suyo con `model`. */
export const MODELS: Record<string, InsideModel> = { villarrica: VILLARRICA_MODEL };
