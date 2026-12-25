import type { StudyRef } from './types';

/** Trabajos citados sobre el Nyiragongo. `read`: si se leyó todo, una parte o solo el resumen. */
export const NYIRAGONGO_REFS: Record<string, StudyRef> = {
  smittarello22: { authors: 'Smittarello, D. et al.', year: 2022, title: 'Precursor-free eruption triggered by edifice rupture at Nyiragongo volcano', journal: 'Nature', url: 'https://doi.org/10.1038/s41586-022-05047-8', read: 'part' },
  boudoire22: { authors: 'Boudoire, G. et al.', year: 2022, title: 'Scientific response to the 2021 eruption of Nyiragongo based on the implementation of a participatory monitoring system', journal: 'Scientific Reports', url: 'https://doi.org/10.1038/s41598-022-11149-0', read: 'part' },
  muhambya26: { authors: 'Muhambya, K.; Chaubey, N. K.; Kasereka, S. K.; Mulondi, K.; Kyamakya, K.', year: 2026, title: 'Geospatial analysis of population exposure associated with lava flow and Mazuku hazard at Nyiragongo, and implications for evacuation planning for Goma, D.R. Congo', journal: 'Journal of Applied Volcanology', url: 'https://doi.org/10.1186/s13617-026-00160-z', read: 'part' },
  tedesco07: { authors: 'Tedesco, D. et al.', year: 2007, title: 'January 2002 volcano‐tectonic eruption of Nyiragongo volcano, Democratic Republic of Congo', journal: 'Journal of Geophysical Research: Solid Earth', url: 'https://doi.org/10.1029/2006JB004762', read: 'abstract' },
  walwer23: { authors: 'Walwer, D. et al.', year: 2023, title: 'Modeling the Intermittent Lava Lake Drops Occurring Between 2015 and 2021 at Nyiragongo Volcano', journal: 'Geophysical Research Letters', url: 'https://doi.org/10.1029/2022GL102365', read: 'abstract' },
  valade18: { authors: 'Valade, S.; Ripepe, M.; Giuffrida, G.; Karume, K.; Tedesco, D.', year: 2018, title: 'Dynamics of Mount Nyiragongo lava lake inferred from thermal imaging and infrasound array', journal: 'Earth and Planetary Science Letters', url: 'https://doi.org/10.1016/j.epsl.2018.08.004', read: 'abstract' },
};
