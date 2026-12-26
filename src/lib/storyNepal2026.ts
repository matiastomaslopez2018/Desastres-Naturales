/* Historia del deslizamiento de Nepal, 2026. Formato y reglas en stories.ts. */
import type { Lang } from './types';
import type { Story, StoryStep } from './stories';

const RED = '#c92a2a', INK = '#141414';
const SRC = { lon: 85.5252, lat: 28.2885 }, GYI = { kind: 'point', lon: 85.3793, lat: 28.2803, label: 'Puerto de Gyirong', color: INK } as const, SYA = { kind: 'point', lon: 85.3412, lat: 28.1637, label: 'Syabrubesi', color: INK } as const, KTM = { kind: 'point', lon: 85.324, lat: 27.717, label: 'Katmandú', color: INK } as const;
const views: Pick<StoryStep, 'view' | 'marks'>[] = [
  { view: { lon: 85.4, lat: 28.1, halfKm: 160 }, marks: [{ kind: 'point', ...SRC, label: 'Derrumbe', color: RED, big: true }, KTM] },
  { view: { ...SRC, halfKm: 12 }, marks: [{ kind: 'point', ...SRC, label: 'Derrumbe', color: RED, big: true }] },
  { view: { lon: 85.45, lat: 28.28, halfKm: 20 }, marks: [{ kind: 'point', ...SRC, label: 'Derrumbe', color: RED }, { ...GYI, big: true }] },
  { view: { lon: 85.4, lat: 28.2, halfKm: 30 }, marks: [{ kind: 'point', ...SRC, label: 'Derrumbe', color: RED }, GYI, { ...SYA, big: true }] },
  { view: { lon: 85.2, lat: 28.0, halfKm: 90 }, marks: [{ kind: 'point', ...SRC, label: 'Derrumbe', color: RED }, SYA, KTM] },
];
const sources = [
  { label: 'USGS · 2026 Nepal Debris Avalanche and Flash Flood', url: 'https://www.usgs.gov/programs/landslide-hazards/science/2026-nepal-debris-avalanche-and-flash-flood' },
  { label: 'Carlà et al. (2026) · La montaña en fotos de detalle, Landslides', url: 'https://doi.org/10.1007/s10346-026-02886-8' },
  { label: 'Dahal et al. (2026) · Velocidad y horas de llegada (preprint)', url: 'https://doi.org/10.31223/x5rr8v' },
  { label: 'Universidad de las Naciones Unidas (2026) · Informe del desastre', url: 'https://doi.org/10.53328/inb26kau001' },
  { label: 'ADRC (2026) · Recopilación de partes oficiales', url: 'https://www.adrc.asia/publications/disaster_report/pdf/2026/ADRC_FL_NPL_Rasuwa_20260826_EN.pdf' },
];
const names: Record<string, string> = { Derrumbe: 'Collapse', 'Puerto de Gyirong': 'Gyirong port', Katmandú: 'Kathmandu' };
const build = (lang: Lang, text: [string, string][]): StoryStep[] => text.map(([title, body], i) => ({ title, text: body, view: views[i].view, marks: views[i].marks.map((m) => (lang === 'en' && m.label ? { ...m, label: names[m.label] ?? m.label } : m)) }));

export const storyNepal2026: Record<Lang, Story> = {
  es: {
    slug: 'nepal-2026', date: '2026-08-26', kicker: 'Nepal y China · 26 de agosto de 2026', title: 'La montaña que se vino abajo',
    dek: 'Un bloque de roca y hielo se soltó del Himalaya y se convirtió en una crecida de barro. En Nepal hay más de 4.600 muertos y desaparecidos.',
    steps: build('es', [
      ['Las 8:37 de la mañana', 'El 26 de agosto de 2026, en el norte de Nepal, los aparatos registraron un temblor de magnitud 5,2. No era un terremoto. Era una montaña que se caía.'],
      ['Un bloque de 122 millones de m³', 'A unos 5.000 metros de altura se soltó casi 1 km² de ladera, con un glaciar encima. En algunos lugares el hueco tiene casi 300 metros de profundidad.'],
      ['Siete minutos', 'El bloque se hizo pedazos, levantó barro y agua, y bajó encajonado por el río Lhende. En unos 7 minutos recorrió 22 km y arrasó el puerto fronterizo de Gyirong.'],
      ['El aviso llegó tarde', 'A Syabrubesi la crecida llegó a los 18 minutos. El aviso al público salió a los 39. Los medidores del río se rompieron antes de dar la alarma.'],
      ['Más de 4.600 personas', 'La crecida siguió por el río Trishuli durante horas. Nepal cuenta 4.627 muertos o desaparecidos, y en China se informaron 43 muertos y 519 desaparecidos. Río abajo, donde el aviso llegó antes que el agua, mucha gente pudo salvarse.'],
    ]),
    links: [{ label: 'Qué otros desastres pasaron un 26 de agosto', href: '/es/un-dia-como-hoy?fecha=08-26' }], sources,
  },
  en: {
    slug: 'nepal-2026', date: '2026-08-26', kicker: 'Nepal and China · 26 August 2026', title: 'The mountain that came down',
    dek: 'A block of rock and ice broke off the Himalaya and turned into a flood of mud. In Nepal more than 4,600 people are dead or missing.',
    steps: build('en', [
      ['8:37 in the morning', 'On 26 August 2026, in northern Nepal, instruments recorded a magnitude 5.2 tremor. It was not an earthquake. It was a mountain falling.'],
      ['A block of 122 million m³', 'At about 5,000 metres of altitude almost 1 km² of slope came loose, with a glacier on top. In some places the hole is almost 300 metres deep.'],
      ['Seven minutes', 'The block broke to pieces, picked up mud and water, and ran boxed in down the Lhende River. In about 7 minutes it covered 22 km and wiped out the Gyirong border port.'],
      ['The warning came late', 'The flood reached Syabrubesi after 18 minutes. The public warning went out after 39. The river gauges broke before they could raise the alarm.'],
      ['More than 4,600 people', 'The flood went on down the Trishuli River for hours. Nepal counts 4,627 dead or missing, and in China 43 deaths and 519 missing were reported. Downstream, where the warning arrived before the water, many people were able to get to safety.'],
    ]),
    links: [], sources,
  },
};
