import type { Lang } from './types';

/** Servicios meteorológicos cuyas alertas muestra el sitio: nombre, país, página pública e idioma del texto oficial. */
export const WX_ISSUERS: Record<string, { name: Record<Lang, string>; country: Record<Lang, string>; web: string; textLang: 'es' | 'pt' }> = {
  SMN: { name: { es: 'Servicio Meteorológico Nacional', en: 'National Meteorological Service' }, country: { es: 'Argentina', en: 'Argentina' }, web: 'https://www.smn.gob.ar/alertas', textLang: 'es' },
  INMET: { name: { es: 'Instituto Nacional de Meteorologia', en: 'National Institute of Meteorology' }, country: { es: 'Brasil', en: 'Brazil' }, web: 'https://alertas2.inmet.gov.br/', textLang: 'pt' },
  DMC: { name: { es: 'Dirección Meteorológica de Chile', en: 'Chilean Meteorological Directorate' }, country: { es: 'Chile', en: 'Chile' }, web: 'https://www.meteochile.gob.cl/PortalDMC-web/index.xhtml', textLang: 'es' },
  INUMET: { name: { es: 'Instituto Uruguayo de Meteorología', en: 'Uruguayan Institute of Meteorology' }, country: { es: 'Uruguay', en: 'Uruguay' }, web: 'https://www.inumet.gub.uy/alerta', textLang: 'es' },
  DMH: { name: { es: 'Dirección de Meteorología e Hidrología', en: 'Directorate of Meteorology and Hydrology' }, country: { es: 'Paraguay', en: 'Paraguay' }, web: 'https://www.meteorologia.gov.py/', textLang: 'es' },
};

export const wxIssuer = (src: string) => WX_ISSUERS[src] ?? WX_ISSUERS.SMN;
