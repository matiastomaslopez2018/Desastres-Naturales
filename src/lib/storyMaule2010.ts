/* Historia de Maule 2010. Formato y reglas en stories.ts. */
import type { Lang } from './types';
import type { Story, StoryStep } from './stories';

const EQ = '#e8590c', TSU = '#0c8599', INK = '#141414';
const EPI = { lon: -72.898, lat: -36.122 }, CONCE = { kind: 'point', lon: -73.05, lat: -36.83, label: 'Concepción', color: INK } as const, CONST = { kind: 'point', lon: -72.42, lat: -35.33, label: 'Constitución', color: TSU, big: true } as const;
const views: Pick<StoryStep, 'view' | 'marks'>[] = [
  { view: { ...EPI, halfKm: 480 }, marks: [{ kind: 'point', ...EPI, label: 'Epicentro (USGS)', color: EQ, big: true }, CONCE, { kind: 'point', lon: -70.65, lat: -33.45, label: 'Santiago', color: INK }] },
  { view: { lon: -72.8, lat: -36, halfKm: 230 }, marks: [CONST, { kind: 'point', lon: -73.1, lat: -36.72, label: 'Talcahuano', color: TSU }, { kind: 'point', ...EPI, label: 'Epicentro', color: EQ }] },
  { view: { lon: -76, lat: -35, halfKm: 520 }, marks: [{ kind: 'point', lon: -78.85, lat: -33.64, label: 'Isla Robinson Crusoe', color: TSU, big: true }, CONST] },
  { view: { lon: -73.3, lat: -36.9, halfKm: 200 }, marks: [CONCE, { kind: 'point', lon: -73.52, lat: -37.03, label: 'Isla Santa María', color: EQ, big: true }] },
  { view: { lon: -66, lat: -35, halfKm: 1100 }, marks: [{ kind: 'point', ...EPI, label: 'Epicentro', color: EQ, big: true }, { kind: 'point', lon: -68.53, lat: -31.54, label: 'San Juan', color: INK }, { kind: 'point', lon: -58.4, lat: -34.6, label: 'Buenos Aires', color: INK }] },
];
const sources = [
  { label: 'USGS · M 8.8 Maule, Chile, 27 de febrero de 2010 (ComCat)', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/official20100227063411530_30/executive' },
  { label: 'NOAA NCEI · Base mundial de tsunamis, evento de Chile central, 2010', url: 'https://www.ngdc.noaa.gov/hazel/view/hazards/tsunami/event-more-info/4682' },
  { label: 'Contreras-López y Winckler (2013) · Pérdidas por el tsunami, Obras y Proyectos', url: 'https://doi.org/10.4067/S0718-28132013000200001' },
  { label: 'Soulé (2014) · Análisis de una alerta de tsunami ineficaz, Disasters', url: 'https://doi.org/10.1111/disa.12045' },
  { label: 'Jaramillo et al. (2012) · Cambios en las playas, PLoS ONE', url: 'https://doi.org/10.1371/journal.pone.0035348' },
];
const names: Record<string, string> = { 'Epicentro (USGS)': 'Epicentre (USGS)', Epicentro: 'Epicentre', 'Isla Robinson Crusoe': 'Robinson Crusoe Island', 'Isla Santa María': 'Santa María Island' };
const build = (lang: Lang, text: [string, string][]): StoryStep[] => text.map(([title, body], i) => ({ title, text: body, view: views[i].view, marks: views[i].marks.map((m) => (lang === 'en' && m.label ? { ...m, label: names[m.label] ?? m.label } : m)) }));

export const storyMaule2010: Record<Lang, Story> = {
  es: {
    slug: 'maule-2010', date: '2010-02-27', kicker: 'Chile · 27 de febrero de 2010', title: 'La madrugada en que no sonó la alarma',
    dek: 'Un terremoto de magnitud 8,8 en el centro de Chile, un tsunami y una alerta que no se dio a tiempo. También se sintió en buena parte de Argentina.',
    steps: build('es', [
      ['Las 3:34 de la madrugada', 'El 27 de febrero de 2010 se rompió la falla donde la placa de Nazca se mete por debajo de Sudamérica. El USGS le asigna magnitud 8,8. Desde 1835 no se rompía ese tramo, que mide unos 500 km.'],
      ['El mar', 'Las olas golpearon casi 600 km de costa. Lo más alto se midió en Constitución, donde el agua trepó hasta 29 m. En la zona más golpeada, lo más común fue entre 6 y 10 m.'],
      ['La alerta que faltó', 'No se dio una alerta completa de tsunami. En la isla Robinson Crusoe, lejos de la costa, casi no se sintió el temblor y la gente no recibió ningún aviso. De las 521 personas que murieron, 181 fueron víctimas del tsunami.'],
      ['Una costa distinta', 'En la isla Santa María y la península de Arauco el suelo subió unos 2 m, y más al norte bajó medio metro. Hubo playas que quedaron más anchas y otras que desaparecieron bajo el mar.'],
      ['Se sintió hasta en Buenos Aires', 'En Argentina se sintió con bastante fuerza en San Juan y Cutral Có, y más suave en Mendoza, Córdoba, Bariloche y Buenos Aires. Hubo unos 12.000 heridos en Chile y más de 370.000 casas dañadas o destruidas. La enseñanza es simple: si estás en la costa y el temblor es fuerte o largo, no esperes la alarma y andá a un lugar alto.'],
    ]),
    links: [
      { label: 'Simular cómo se sintió en Concepción', href: '/es/simulador-sismos?sismo=maule-2010' }, { label: 'Ver el viaje del tsunami en el simulador', href: '/es/simulador-tsunamis?tsunami=maule-2010' },
      { label: 'Qué otros desastres pasaron un 27 de febrero', href: '/es/un-dia-como-hoy?fecha=02-27' }, { label: 'Qué hacer ante un tsunami', href: '/es/que-hacer#tsunami' },
    ], sources,
  },
  en: {
    slug: 'maule-2010', date: '2010-02-27', kicker: 'Chile · 27 February 2010', title: 'The night the alarm did not sound',
    dek: 'A magnitude 8.8 earthquake in central Chile, a tsunami and an alert that was not given in time. It was also felt across much of Argentina.',
    steps: build('en', [
      ['3:34 in the morning', 'On 27 February 2010 the fault where the Nazca Plate slides beneath South America broke. The USGS gives it magnitude 8.8. That stretch, about 500 km long, had not broken since 1835.'],
      ['The sea', 'The waves struck almost 600 km of coast. The highest point was measured at Constitución, where the water climbed to 29 m. In the hardest-hit area, 6 to 10 m was most common.'],
      ['The missing alert', 'No full tsunami alert was given. On Robinson Crusoe Island, far offshore, the shaking was barely felt and people received no warning. Of the 521 people who died, 181 were victims of the tsunami.'],
      ['A different coast', 'On Santa María Island and the Arauco Peninsula the ground rose about 2 m, and farther north it sank by half a metre. Some beaches became wider and others disappeared under the sea.'],
      ['Felt as far as Buenos Aires', 'In Argentina it was felt quite strongly in San Juan and Cutral Có, and more gently in Mendoza, Córdoba, Bariloche and Buenos Aires. In Chile about 12,000 people were injured and more than 370,000 houses were damaged or destroyed. The lesson is simple: if you are on the coast and the shaking is strong or long, do not wait for the alarm, go to high ground.'],
    ]),
    links: [
      { label: 'Simulate how it felt in Concepción', href: '/en/earthquake-simulator?sismo=maule-2010' }, { label: 'Watch the tsunami travel in the simulator', href: '/en/tsunami-simulator?tsunami=maule-2010' },
      { label: 'What to do in a tsunami', href: '/en/what-to-do#tsunami' },
    ], sources,
  },
};
