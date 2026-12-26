/* Historia de San Juan 1944. Formato y reglas en stories.ts. */
import type { Lang } from './types';
import type { Story, StoryStep } from './stories';

const EQ = '#e8590c', INK = '#141414';
const LAJA = { lon: -68.47, lat: -31.365 }, SJ = { kind: 'point', lon: -68.525, lat: -31.537, label: 'San Juan', color: INK } as const, ALB = { kind: 'point', lon: -68.5205, lat: -31.4396, label: 'Albardón', color: INK } as const;
const views: Pick<StoryStep, 'view' | 'marks'>[] = [
  { view: { lon: -68.5, lat: -31.5, halfKm: 300 }, marks: [{ ...SJ, big: true }, { kind: 'point', lon: -68.845, lat: -32.889, label: 'Mendoza', color: INK }] },
  { view: { lon: -68.5, lat: -31.48, halfKm: 45 }, marks: [{ kind: 'point', ...LAJA, label: 'La Laja', color: EQ, big: true }, ALB, SJ] },
  { view: { lon: -68.525, lat: -31.5, halfKm: 25 }, marks: [{ ...SJ, big: true }, ALB] },
  { view: { ...LAJA, halfKm: 15 }, marks: [{ kind: 'line', coords: [[-68.4912, -31.3908], [-68.4488, -31.3392]], label: 'Escalón (aproximado)', color: EQ }, ALB] },
  { view: { lon: -68.4, lat: -31.5, halfKm: 130 }, marks: [{ ...SJ, big: true }, { kind: 'point', lon: -67.767, lat: -31.028, label: '1977', color: EQ }, { kind: 'point', lon: -68.799, lat: -31.833, label: '2021', color: EQ }] },
];
const sources = [
  { label: 'Perucca et al. (2006) · Daños, víctimas y suelos licuados', url: 'https://revista.geologica.org.ar/raga/article/view/1355' },
  { label: 'Perucca y Paredes (2003) · Las fallas de La Laja', url: 'https://doi.org/10.22201/igc.20072902e.2003.1.952' },
  { label: 'Alvarado y Beck (2006) · La fuente del terremoto', url: 'https://doi.org/10.1016/j.epsl.2006.01.015' },
  { label: 'Meigs et al. (2006) · La falla escondida', url: 'https://revista.geologica.org.ar/raga/article/view/1359' },
  { label: 'Gómez Osorio (2025) · La ciudad antes y después', url: 'https://doi.org/10.35305/tpahl.v21i1.249' },
  { label: 'USGS · 15 de enero de 1944 (ComCat)', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/iscgem899270/executive' },
];
const names: Record<string, string> = { 'Escalón (aproximado)': 'Step (approximate)' };
const build = (lang: Lang, text: [string, string][]): StoryStep[] => text.map(([title, body], i) => ({ title, text: body, view: views[i].view, marks: views[i].marks.map((m) => (lang === 'en' && m.label ? { ...m, label: names[m.label] ?? m.label } : m)) }));

export const storySanJuan1944: Record<Lang, Story> = {
  es: {
    slug: 'san-juan-1944', date: '1944-01-15', kicker: 'San Juan · 15 de enero de 1944', title: 'La noche que cayó San Juan',
    dek: 'En unos 20 segundos se derrumbó casi toda la ciudad. Murieron entre 6.000 y 10.000 personas, y todavía se discute qué falla se movió.',
    steps: build('es', [
      ['Sábado, 20:49', 'El 15 de enero de 1944, una noche de verano, la tierra tembló en San Juan entre 15 y 20 segundos. Fue de magnitud 7,0. Se sintió en Córdoba y hasta en Buenos Aires.'],
      ['Debajo de la gente', 'El centro estuvo cerca de La Laja, en Albardón, a unos 20 km de la ciudad. No fue un terremoto gigante, pero pasó casi debajo de la gente.'],
      ['Casas de barro', 'Cerca del 80 % de los edificios se cayó. Casi todos eran de adobe, que es barro con paja. Murieron entre 6.000 y 10.000 personas. En Albardón se cayeron hasta casas de ladrillo.'],
      ['Un escalón en el campo', 'En La Laja el suelo se rompió a lo largo de unos 7 km. Quedó un escalón de unos 30 centímetros, que en el mes siguiente pasó los 60. Algunos científicos creen que ahí asomó la falla principal. Otros, que la verdadera está más abajo, escondida.'],
      ['Una ciudad nueva', 'Se habló de mudar San Juan, pero se reconstruyó en el mismo lugar, con otro plan urbano y reglas para que los edificios resistan. Hacían falta: después hubo terremotos en 1952, 1977 y 2021.'],
    ]),
    links: [
      { label: 'Simular cómo se sintió en San Juan', href: '/es/simulador-sismos?sismo=sanjuan-1944' }, { label: 'El terremoto de Caucete, 1977', href: '/es/historias/caucete-1977' }, { label: 'Qué hacer ante un sismo', href: '/es/que-hacer#terremoto' },
    ], sources,
  },
  en: {
    slug: 'san-juan-1944', date: '1944-01-15', kicker: 'San Juan, Argentina · 15 January 1944', title: 'The night San Juan fell',
    dek: 'In about 20 seconds almost the whole city collapsed. Between 6,000 and 10,000 people died, and it is still debated which fault moved.',
    steps: build('en', [
      ['Saturday, 20:49', 'On 15 January 1944, a summer night, the ground shook in San Juan for 15 to 20 seconds. It was magnitude 7.0. It was felt in Córdoba and as far as Buenos Aires.'],
      ['Beneath the people', 'The centre was near La Laja, in Albardón, about 20 km from the city. It was not a giant earthquake, but it happened almost beneath the people.'],
      ['Houses of mud', 'About 80% of the buildings fell. Almost all were adobe, which is mud with straw. Between 6,000 and 10,000 people died. In Albardón even brick houses fell.'],
      ['A step in the fields', 'At La Laja the ground broke along about 7 km. It left a step of about 30 centimetres, which passed 60 over the following month. Some scientists think the main fault came to the surface there. Others think the real one lies deeper, hidden.'],
      ['A new city', 'There was talk of moving San Juan, but it was rebuilt in the same place, with a new urban plan and rules so that buildings hold up. They were needed: more earthquakes came in 1952, 1977 and 2021.'],
    ]),
    links: [{ label: 'Simulate how it felt in San Juan', href: '/en/earthquake-simulator?sismo=sanjuan-1944' }, { label: 'What to do in an earthquake', href: '/en/what-to-do#terremoto' }], sources,
  },
};
