import type { InsideModel } from './types';
import { CALBUCO_MODEL } from './calbuco';
import { CHAITEN_MODEL } from './chaiten';
import { CORDON_CAULLE_MODEL } from './cordon-caulle';
import { ETNA_MODEL } from './etna';
import { FUEGO_MODEL } from './fuego';
import { KILAUEA_MODEL } from './kilauea';
import { KRAKATAU_MODEL } from './krakatau';
import { POPOCATEPETL_MODEL } from './popocatepetl';
import { RUIZ_MODEL } from './ruiz';
import { PINATUBO_MODEL } from './pinatubo';
import { ST_HELENS_MODEL } from './st-helens';
import { HUNGA_MODEL } from './hunga';
import { COPAHUE_MODEL } from './copahue';
import { PALMA_MODEL } from './palma';
import { TAAL_MODEL } from './taal';
import { NYIRAGONGO_MODEL } from './nyiragongo';
import { MERAPI_MODEL } from './merapi';
import { COTOPAXI_MODEL } from './cotopaxi';
import { SAKURAJIMA_MODEL } from './sakurajima';
import { LASCAR_MODEL } from './lascar';
import { SEMERU_MODEL } from './semeru';
import { WHAKAARI_MODEL } from './whakaari';
import { STROMBOLI_MODEL } from './stromboli';
import { VESUVIUS_MODEL } from './vesuvius';
import { VILLARRICA_MODEL } from './villarrica';

/** Interiores disponibles; cada estudio elige el suyo con `model`. null = reservado, todavía sin hacer. */
export const MODELS: Record<string, InsideModel | null> = { villarrica: VILLARRICA_MODEL, etna: ETNA_MODEL, chaiten: CHAITEN_MODEL, calbuco: CALBUCO_MODEL, fuego: FUEGO_MODEL, stromboli: STROMBOLI_MODEL, cotopaxi: COTOPAXI_MODEL, merapi: MERAPI_MODEL, nyiragongo: NYIRAGONGO_MODEL, taal: TAAL_MODEL, hunga: HUNGA_MODEL, palma: PALMA_MODEL, copahue: COPAHUE_MODEL, sakurajima: SAKURAJIMA_MODEL, lascar: LASCAR_MODEL, semeru: SEMERU_MODEL, whakaari: WHAKAARI_MODEL, ruiz: RUIZ_MODEL, kilauea: KILAUEA_MODEL, krakatau: KRAKATAU_MODEL, 'st-helens': ST_HELENS_MODEL, popocatepetl: POPOCATEPETL_MODEL, vesuvius: VESUVIUS_MODEL, 'cordon-caulle': CORDON_CAULLE_MODEL, pinatubo: PINATUBO_MODEL };
