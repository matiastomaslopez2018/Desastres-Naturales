import type { InsideModel } from './types';
import { CHAITEN_MODEL } from './chaiten';
import { ETNA_MODEL } from './etna';
import { VILLARRICA_MODEL } from './villarrica';

/** Interiores disponibles; cada estudio elige el suyo con `model`. null = reservado, todavía sin hacer. */
export const MODELS: Record<string, InsideModel | null> = { villarrica: VILLARRICA_MODEL, etna: ETNA_MODEL, chaiten: CHAITEN_MODEL };
