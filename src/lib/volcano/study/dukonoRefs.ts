import type { StudyRef } from './types';

/** Trabajos citados sobre el Dukono. `read`: si se leyó todo, una parte o solo el resumen. */
export const DUKONO_REFS: Record<string, StudyRef> = {
  bani17: { authors: 'Bani, P. et al.', year: 2017, title: 'Dukono, the predominant source of volcanic degassing in Indonesia, sustained by a depleted Indian-MORB', journal: 'Bulletin of Volcanology', url: 'https://doi.org/10.1007/s00445-017-1178-9', read: 'abstract' },
  bani22: { authors: 'Bani, P. et al.', year: 2022, title: 'Modest volcanic SO2 emissions from the Indonesian archipelago', journal: 'Nature Communications', url: 'https://doi.org/10.1038/s41467-022-31043-7', read: 'part' },
  wahyudin13: { authors: 'Wahyudin, D.', year: 2013, title: 'Karakteristik erupsi dan potensi bahaya Gunung Dukono, Halmahera, Maluku Utara', journal: 'Jurnal Lingkungan dan Bencana Geologi', url: 'https://doi.org/10.34126/jlbg.v4i3.59', read: 'full' },
  alj26: { authors: 'Al Jazeera, AFP y Reuters', year: 2026, title: 'Indonesia volcano kills three hikers, two remain unaccounted for', journal: 'Al Jazeera, 8 de mayo de 2026', url: 'https://www.aljazeera.com/news/2026/5/8/indonesia-volcano-kills-three-as-search-for-missing-hikers-continues', read: 'full' },
  cbs26: { authors: 'CBS News y AFP', year: 2026, title: 'Volcano erupts in Indonesia, killing at least 3 hikers in an off-limits area, police say', journal: 'CBS News, 8 de mayo de 2026', url: 'https://www.cbsnews.com/news/volcano-indonesia-mount-dukono-hikers-dead-missing/', read: 'full' },
  detik26: { authors: 'Ayuningrum, R.', year: 2026, title: 'Penerbangan di Bandara Ternate Normal Lagi Usai Terdampak Abu Vulkanik', journal: 'detikFinance, 23 de diciembre de 2026 (datos del Ministerio de Transporte de Indonesia)', url: 'https://finance.detik.com/berita-ekonomi-bisnis/d-8810372/penerbangan-di-bandara-ternate-normal-lagi-usai-terdampak-abu-vulkanik', read: 'part' },
  antara26: { authors: 'Kaisupy, M.', year: 2026, title: 'Gunung Dukono erupsi dengan kolom abu setinggi 900 meter', journal: 'ANTARA, 20 de diciembre de 2026 (datos del puesto de observación del Dukono)', url: 'https://www.antaranews.com/berita/5929754/gunung-dukono-erupsi-dengan-kolom-abu-setinggi-900-meter', read: 'full' },
};
