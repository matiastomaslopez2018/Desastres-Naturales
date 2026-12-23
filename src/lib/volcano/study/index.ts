import type { VolcanoStudyData } from './types';

/** Volcanes con estudio propio, por número del Smithsonian. Cada archivo se carga solo en su ficha. */
const STUDIES: Record<number, () => Promise<VolcanoStudyData | null>> = {
  357120: () => import('./villarrica').then((m) => m.VILLARRICA),
  211040: () => import('./stromboli').then((m) => m.STROMBOLI),
  352050: () => import('./cotopaxi').then((m) => m.COTOPAXI),
  243040: () => import('./hunga').then((m) => m.HUNGA),
  357090: () => import('./copahue').then((m) => m.COPAHUE),
  282080: () => import('./sakurajima').then((m) => m.SAKURAJIMA),
  355100: () => import('./lascar').then((m) => m.LASCAR),
  383010: () => import('./palma').then((m) => m.PALMA),
  273070: () => import('./taal').then((m) => m.TAAL),
  223030: () => import('./nyiragongo').then((m) => m.NYIRAGONGO),
  263250: () => import('./merapi').then((m) => m.MERAPI),
  342090: () => import('./fuego').then((m) => m.FUEGO),
  358020: () => import('./calbuco').then((m) => m.CALBUCO),
  358041: () => import('./chaiten').then((m) => m.CHAITEN),
  351020: () => import('./ruiz').then((m) => m.RUIZ),
  332010: () => import('./kilauea').then((m) => m.KILAUEA),
  321050: () => import('./st-helens').then((m) => m.ST_HELENS),
  341090: () => import('./popocatepetl').then((m) => m.POPOCATEPETL),
  211020: () => import('./vesuvius').then((m) => m.VESUVIUS),
  273083: () => import('./pinatubo').then((m) => m.PINATUBO),
  262000: () => import('./krakatau').then((m) => m.KRAKATAU),
  357150: () => import('./cordon-caulle').then((m) => m.CORDON_CAULLE),
  263300: () => import('./semeru').then((m) => m.SEMERU),
  241040: () => import('./whakaari').then((m) => m.WHAKAARI),
  357070: () => import('./chillan').then((m) => m.CHILLAN),
  357110: () => import('./llaima').then((m) => m.LLAIMA),
  357040: () => import('./peteroa').then((m) => m.PETEROA),
  358057: () => import('./hudson').then((m) => m.HUDSON),
  357122: () => import('./lanin').then((m) => m.LANIN),
  354006: () => import('./sabancaya').then((m) => m.SABANCAYA),
  354020: () => import('./ubinas').then((m) => m.UBINAS),
  211060: () => import('./etna').then((m) => m.ETNA),
};
export const STUDY_NUMS = Object.keys(STUDIES).map(Number);
export const getStudy = async (num: number) => (await STUDIES[num]?.()) ?? null;
