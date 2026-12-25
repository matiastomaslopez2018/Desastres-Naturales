import type { StudyRef } from './types';

/** Trabajos citados sobre el Hunga. `read`: si se leyó todo, una parte o solo el resumen. */
export const HUNGA_REFS: Record<string, StudyRef> = {
  ribo26: { authors: 'Ribó, M. et al.', year: 2026, title: 'Rapid submarine caldera collapse during the 2022 climactic eruption of Hunga volcano (Tonga)', journal: 'Nature Geoscience', url: 'https://doi.org/10.1038/s41561-026-02099-7', read: 'part' },
  lemevel23: { authors: 'Le Mével, H.; Miller, C. A.; Ribó, M.; Cronin, S.; Kula, T.', year: 2023, title: 'The magmatic system under Hunga volcano before and after the 15 January 2022 eruption', journal: 'Science Advances', url: 'https://doi.org/10.1126/sciadv.adh3156', read: 'part' },
  borrero22: { authors: 'Borrero, J. C. et al.', year: 2022, title: 'Tsunami Runup and Inundation in Tonga from the January 2022 Eruption of Hunga Volcano', journal: 'Pure and Applied Geophysics', url: 'https://doi.org/10.1007/s00024-022-03215-5', read: 'part' },
  purkis23: { authors: 'Purkis, S. J. et al.', year: 2023, title: 'The 2022 Hunga-Tonga megatsunami: Near-field simulation of a once-in-a-century event', journal: 'Science Advances', url: 'https://doi.org/10.1126/sciadv.adf5493', read: 'part' },
  seabrook23: { authors: 'Seabrook, S. et al.', year: 2023, title: 'Volcaniclastic density currents explain widespread and diverse seafloor impacts of the 2022 Hunga Volcano eruption', journal: 'Nature Communications', url: 'https://doi.org/10.1038/s41467-023-43607-2', read: 'part' },
  clare23: { authors: 'Clare, M. A. et al.', year: 2023, title: 'Fast and destructive density currents created by ocean-entering volcanic eruptions', journal: 'Science', url: 'https://doi.org/10.1126/science.adi3038', read: 'abstract' },
  gupta22: { authors: 'Gupta, A. K.; Bennartz, R.; Fauria, K. E.; Mittal, T.', year: 2022, title: 'Eruption chronology of the December 2021 to January 2022 Hunga Tonga-Hunga Ha’apai eruption sequence', journal: 'Communications Earth & Environment', url: 'https://doi.org/10.1038/s43247-022-00606-3', read: 'part' },
  proud22: { authors: 'Proud, S. R.; Prata, A. T.; Schmauß, S.', year: 2022, title: 'The January 2022 eruption of Hunga Tonga-Hunga Ha’apai volcano reached the mesosphere', journal: 'Science', url: 'https://doi.org/10.1126/science.abo4076', read: 'abstract' },
  voemel22: { authors: 'Vömel, H.; Evan, S.; Tully, M.', year: 2022, title: 'Water vapor injection into the stratosphere by Hunga Tonga-Hunga Ha’apai', journal: 'Science', url: 'https://doi.org/10.1126/science.abq2299', read: 'abstract' },
  gupta25: { authors: 'Gupta, A. K.; Mittal, T.; Fauria, K. E.; Bennartz, R.; Kok, J. F.', year: 2025, title: 'The January 2022 Hunga eruption cooled the southern hemisphere in 2022 and 2023', journal: 'Communications Earth & Environment', url: 'https://doi.org/10.1038/s43247-025-02181-9', read: 'abstract' },
  mackay22: { authors: 'Mackay, K.', year: 2022, title: 'Digital Elevation Models of Hunga Volcano; pre- and post- 15 January 2022 eruption', journal: 'Zenodo (NIWA, CC-BY 4.0)', url: 'https://doi.org/10.5281/zenodo.7456324', read: 'full' },
};
