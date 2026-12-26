/* Historia de Tohoku 2011. Formato y reglas en stories.ts. */
import type { Lang } from './types';
import type { Story, StoryStep } from './stories';

const EQ = '#e8590c', TSU = '#0c8599', INK = '#141414';
const EPI = { lon: 142.373, lat: 38.297 }, SENDAI = { kind: 'point', lon: 141.0, lat: 38.25, label: 'Sendai', color: INK } as const;
const views: Pick<StoryStep, 'view' | 'marks'>[] = [
  { view: { ...EPI, halfKm: 600 }, marks: [{ kind: 'point', ...EPI, label: 'Epicentro (USGS)', color: EQ, big: true }, SENDAI, { kind: 'point', lon: 139.69, lat: 35.69, label: 'Tokio', color: INK }] },
  { view: { lon: 141.6, lat: 38.9, halfKm: 260 }, marks: [{ kind: 'point', ...EPI, label: 'Epicentro', color: EQ }, { kind: 'point', lon: 141.96, lat: 39.64, label: 'Miyako', color: TSU, big: true }, SENDAI] },
  { view: { lon: 141.3, lat: 38.4, halfKm: 260 }, marks: [SENDAI, { kind: 'point', lon: 141.31, lat: 38.43, label: 'Ishinomaki', color: TSU, big: true }] },
  { view: { lon: 141.03, lat: 37.42, halfKm: 160 }, marks: [{ kind: 'point', lon: 141.03, lat: 37.42, label: 'Fukushima Daiichi', color: EQ, big: true }, SENDAI] },
  { view: { lon: 180, lat: 15, halfKm: 9000 }, marks: [{ kind: 'point', ...EPI, label: 'Japón', color: EQ, big: true }, { kind: 'point', lon: -155.5, lat: 19.6, label: 'Hawái', color: TSU }] },
  { view: { ...EPI, halfKm: 900 }, marks: [{ kind: 'point', ...EPI, color: EQ, label: '2011', big: true }] },
];
const sources = [
  { label: 'USGS · M 9.1 Tohoku, Japan, 11 de marzo de 2011 (ComCat)', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/official20110311054624120_30/executive' },
  { label: 'NOAA NCEI · 2011 Tohoku Earthquake and Tsunami', url: 'https://www.ncei.noaa.gov/news/day-2011-japan-earthquake-and-tsunami' },
  { label: 'Agencia Meteorológica de Japón (JMA) · Lessons learned from the tsunami disaster, 2013', url: 'https://www.data.jma.go.jp/eqev/data/en/tsunami/LessonsLearned_Improvements_brochure.pdf' },
  { label: 'Mori et al. (2011) · Relevamiento de alturas del tsunami, Geophysical Research Letters', url: 'https://doi.org/10.1029/2011GL049210' },
];
const names: Record<string, string> = { 'Epicentro (USGS)': 'Epicentre (USGS)', Epicentro: 'Epicentre', Tokio: 'Tokyo', 'Japón': 'Japan', 'Hawái': 'Hawaii' };
const build = (lang: Lang, text: [string, string][]): StoryStep[] => text.map(([title, body], i) => ({ title, text: body, view: views[i].view, marks: views[i].marks.map((m) => (lang === 'en' && m.label ? { ...m, label: names[m.label] ?? m.label } : m)) }));

export const storyTohoku2011: Record<Lang, Story> = {
  es: {
    slug: 'tohoku-2011', date: '2011-03-11', kicker: 'Japón · 11 de marzo de 2011', title: 'El terremoto que movió Japón',
    dek: 'Un terremoto de magnitud 9,1, un tsunami que llegó a casi 40 metros y un accidente nuclear, en uno de los países más preparados del mundo.',
    steps: build('es', [
      ['Un viernes a la tarde', 'El 11 de marzo de 2011, a las 14:46 de Japón, se rompió la falla donde el Pacífico se mete por debajo de Japón. El USGS le asigna magnitud 9,1. Es el terremoto más grande registrado en Japón y el tercero del mundo desde 1900.'],
      ['El mar, media hora después', 'El tsunami llegó a la costa en menos de 30 minutos en los lugares más cercanos y pasó por encima de los muros. En la provincia de Iwate, donde las bahías angostas juntan el agua, trepó hasta casi 40 m.'],
      ['Las víctimas', 'La policía japonesa contaba en marzo de 2026 15.901 muertos y 2.519 desaparecidos. En la llanura de Sendai, que es muy plana, el agua entró más de 5 km. Se destruyeron por completo más de 123.000 casas.'],
      ['Fukushima', 'El tsunami dejó sin electricidad ni refrigeración a tres reactores de la planta nuclear Fukushima Daiichi. En los primeros tres días, los tres núcleos se fundieron casi por completo.'],
      ['Una ola que cruzó el océano', 'La ola se midió en más de 25 países del Pacífico. Hubo daños en Hawái, California, Perú y Chile, y dos muertos fuera de Japón, uno en Indonesia y otro en California. Fueron pocos gracias a los avisos.'],
      ['Lo que dejó', 'El primer aviso se quedó corto porque el tamaño del terremoto se calculó mal en los primeros minutos. Desde 2013, si hay dudas, Japón avisa pensando en el peor caso. La regla más segura sigue siendo la más simple: si estás en la costa y el temblor es fuerte o largo, andá ya a un lugar alto.'],
    ]),
    links: [
      { label: 'Simular cómo se sintió en Sendai', href: '/es/simulador-sismos?sismo=tohoku-2011' }, { label: 'Ver el viaje del tsunami en el simulador', href: '/es/simulador-tsunamis?tsunami=tohoku-2011' },
      { label: 'Qué otros desastres pasaron un 11 de marzo', href: '/es/un-dia-como-hoy?fecha=03-11' }, { label: 'Qué hacer ante un tsunami', href: '/es/que-hacer#tsunami' },
    ], sources,
  },
  en: {
    slug: 'tohoku-2011', date: '2011-03-11', kicker: 'Japan · 11 March 2011', title: 'The earthquake that moved Japan',
    dek: 'A magnitude 9.1 earthquake, a tsunami that reached almost 40 metres and a nuclear accident, in one of the best-prepared countries in the world.',
    steps: build('en', [
      ['A Friday afternoon', 'On 11 March 2011, at 14:46 in Japan, the fault where the Pacific slides beneath Japan broke. The USGS gives it magnitude 9.1. It is the largest earthquake recorded in Japan and the third largest in the world since 1900.'],
      ['The sea, half an hour later', 'The tsunami reached the nearest parts of the coast in under 30 minutes and went over the seawalls. In Iwate Prefecture, where narrow bays funnel the water, it climbed to almost 40 m.'],
      ['The victims', 'In March 2026 Japanese police counted 15,901 dead and 2,519 missing. On the Sendai Plain, which is very flat, the water went in more than 5 km. More than 123,000 houses were completely destroyed.'],
      ['Fukushima', 'The tsunami left three reactors at the Fukushima Daiichi nuclear plant without power or cooling. In the first three days, all three cores largely melted.'],
      ['A wave that crossed the ocean', 'The wave was measured in more than 25 Pacific countries. There was damage in Hawaii, California, Peru and Chile, and two deaths outside Japan, one in Indonesia and one in California. They were few thanks to the warnings.'],
      ['What it left behind', 'The first alert fell short because the size of the earthquake was miscalculated in the first minutes. Since 2013, when in doubt, Japan warns for the worst case. The safest rule is still the simplest: if you are on the coast and the shaking is strong or long, go to high ground right away.'],
    ]),
    links: [
      { label: 'Simulate how it felt in Sendai', href: '/en/earthquake-simulator?sismo=tohoku-2011' }, { label: 'Watch the tsunami travel in the simulator', href: '/en/tsunami-simulator?tsunami=tohoku-2011' },
      { label: 'What to do in a tsunami', href: '/en/what-to-do#tsunami' },
    ], sources,
  },
};
