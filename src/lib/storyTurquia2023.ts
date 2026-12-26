/* Historia de Turquía y Siria 2023. Formato y reglas en stories.ts. */
import type { Lang } from './types';
import type { Story, StoryStep } from './stories';

const EQ = '#e8590c', INK = '#141414';
const E1 = { lon: 37.0143, lat: 37.2256 }, E2 = { lon: 37.1962, lat: 38.0106 }, ANT = { kind: 'point', lon: 36.16, lat: 36.2, label: 'Antioquía', color: INK } as const, GAZ = { kind: 'point', lon: 37.38, lat: 37.07, label: 'Gaziantep', color: INK } as const;
const views: Pick<StoryStep, 'view' | 'marks'>[] = [
  { view: { ...E1, halfKm: 420 }, marks: [{ kind: 'point', ...E1, label: 'Epicentro (USGS)', color: EQ, big: true }, GAZ, { kind: 'point', lon: 37.16, lat: 36.2, label: 'Alepo', color: INK }] },
  { view: { lon: 37.2, lat: 37.4, halfKm: 260 }, marks: [{ kind: 'point', ...E1, label: 'Primer terremoto', color: EQ, big: true }, ANT, { kind: 'point', lon: 36.92, lat: 37.58, label: 'Kahramanmaraş', color: INK }] },
  { view: { lon: 37.2, lat: 37.7, halfKm: 220 }, marks: [{ kind: 'point', ...E2, label: 'Segundo terremoto', color: EQ, big: true }, { kind: 'point', ...E1, label: 'Primer terremoto', color: EQ }, { kind: 'point', lon: 38.32, lat: 38.35, label: 'Malatya', color: INK }] },
  { view: { lon: 36.5, lat: 36.5, halfKm: 200 }, marks: [{ ...ANT, big: true }, GAZ, { kind: 'point', lon: 37.16, lat: 36.2, label: 'Alepo', color: INK }] },
  { view: { lon: 37.4, lat: 37.3, halfKm: 330 }, marks: [ANT, GAZ, { kind: 'point', lon: 38.28, lat: 37.76, label: 'Adıyaman', color: INK }, { kind: 'point', lon: 38.32, lat: 38.35, label: 'Malatya', color: INK }] },
];
const sources = [
  { label: 'USGS · M 7.8 Pazarcık, 6 de febrero de 2023 (ComCat)', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/us6000jllz/executive' },
  { label: 'USGS · M 7.5 Elbistan, 6 de febrero de 2023 (ComCat)', url: 'https://earthquake.usgs.gov/earthquakes/eventpage/us6000jlqa/executive' },
  { label: 'Liu et al. (2023) · Las dos roturas, Nature Communications', url: 'https://doi.org/10.1038/s41467-023-41404-5' },
  { label: 'Karabacak et al. (2023) · La rotura medida en el terreno', url: 'https://doi.org/10.1144/jgs2023-020' },
  { label: 'Vuran et al. (2024) · Los edificios que cayeron', url: 'https://doi.org/10.1007/s10518-023-01843-3' },
];
const names: Record<string, string> = { 'Epicentro (USGS)': 'Epicentre (USGS)', 'Primer terremoto': 'First earthquake', 'Segundo terremoto': 'Second earthquake', Alepo: 'Aleppo', Antioquía: 'Antakya' };
const build = (lang: Lang, text: [string, string][]): StoryStep[] => text.map(([title, body], i) => ({ title, text: body, view: views[i].view, marks: views[i].marks.map((m) => (lang === 'en' && m.label ? { ...m, label: names[m.label] ?? m.label } : m)) }));

export const storyTurquia2023: Record<Lang, Story> = {
  es: {
    slug: 'turquia-2023', date: '2023-02-06', kicker: 'Turquía y Siria · 6 de febrero de 2023', title: 'Dos terremotos en nueve horas',
    dek: 'A la madrugada se rompieron 350 km de falla. Al mediodía se rompió otra, al norte. Murieron más de 58.000 personas.',
    steps: build('es', [
      ['Las 4:17 de la madrugada', 'El 6 de febrero de 2023 un terremoto de magnitud 7,8 sacudió el sur de Turquía y el norte de Siria. No empezó en la falla grande, sino en una chica que está al costado.'],
      ['Un minuto y medio', 'La rotura llegó a la falla principal y corrió para los dos lados. En unos 90 segundos se rompieron unos 350 km. El suelo se corrió de costado: en el terreno se midieron hasta 7,3 m.'],
      ['Nueve horas después', 'A las 13:24 se rompió otra falla, unos 95 km al norte, con magnitud 7,5. Es muy raro que dos terremotos así de grandes ocurran tan cerca y el mismo día. El primero probablemente ayudó a que llegara el segundo.'],
      ['La región más golpeada', 'Lo peor quedó pegado a la falla y en la provincia de Hatay, donde está Antioquía. En Siria golpeó una zona que ya venía de años de guerra.'],
      ['Los edificios', 'Murieron más de 50.000 personas en Turquía y más de 8.000 en Siria. Se derrumbaron más de 38.000 edificios, y muchos tenían materiales malos o estaban mal construidos. La lección es que lo que más salva vidas se hace antes: construir bien, y reforzar lo que ya está hecho.'],
    ]),
    links: [
      { label: 'Simular cómo se sintió en Gaziantep', href: '/es/simulador-sismos?sismo=turkiye-2023' }, { label: 'Qué otros desastres pasaron un 6 de febrero', href: '/es/un-dia-como-hoy?fecha=02-06' }, { label: 'Qué hacer ante un sismo', href: '/es/que-hacer#terremoto' },
    ], sources,
  },
  en: {
    slug: 'turquia-2023', date: '2023-02-06', kicker: 'Türkiye and Syria · 6 February 2023', title: 'Two earthquakes in nine hours',
    dek: 'Before dawn, 350 km of fault broke. At midday another one broke, to the north. More than 58,000 people died.',
    steps: build('en', [
      ['4:17 in the morning', 'On 6 February 2023 a magnitude 7.8 earthquake shook southern Türkiye and northern Syria. It did not begin on the big fault but on a small one beside it.'],
      ['A minute and a half', 'The break reached the main fault and ran both ways. In about 90 seconds some 350 km had broken. The ground shifted sideways: up to 7.3 m was measured in the field.'],
      ['Nine hours later', 'At 13:24 another fault broke, about 95 km to the north, with magnitude 7.5. It is very rare for two earthquakes this large to happen so close together on the same day. The first one probably helped bring on the second.'],
      ['The hardest-hit region', 'The worst lay right along the fault and in the province of Hatay, home to Antakya. In Syria it struck an area that had already been through years of war.'],
      ['The buildings', 'More than 50,000 people died in Türkiye and more than 8,000 in Syria. More than 38,000 buildings collapsed, and many had poor materials or were badly built. The lesson is that what saves the most lives is done beforehand: building well, and strengthening what is already built.'],
    ]),
    links: [{ label: 'Simulate how it felt in Gaziantep', href: '/en/earthquake-simulator?sismo=turkiye-2023' }, { label: 'What to do in an earthquake', href: '/en/what-to-do#terremoto' }], sources,
  },
};
