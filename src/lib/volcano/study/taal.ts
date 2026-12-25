import type { VolcanoStudyData } from './types';
import { TAAL_REFS } from './taalRefs';

/*
 * Taal por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: magma y agua juntos. Una isla en un lago, con otro lago arriba y agua caliente encerrada abajo. Altura 0 = nivel del lago.
 */
const QUIET = { plumeKm: 0.3, plume: 0.08, ash: 0, fountKm: 0.03, fount: 0, swell: 0, lake: -5.1 } as const;
const vent: [number, number, number] = [-0.12, 0, 0.16];

export const TAAL: VolcanoStudyData = {
  num: 273070, dataUrl: '/data/volcano/taal', model: 'taal', imageDate: '2026-11-17', refs: TAAL_REFS,
  intro: {
    es: 'Un lago con una isla, y en la isla un cráter con otro lago. Parece chico y tranquilo, pero debajo hay magma y mucha agua, y esa mezcla explota. En enero de 2020 pasó de la calma a una nube de más de 15 km en una tarde. Este bloque de 16 × 16 km no exagera la altura.',
    en: 'A lake with an island, and on the island a crater with another lake. It looks small and calm, but below it there is magma and a lot of water, and that mix explodes. In January 2020 it went from calm to a cloud more than 15 km high in a single afternoon. This 16 × 16 km block does not exaggerate the height.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [3.4, 4.6, -6.6], target: [0.1, 0.0, -0.1], fit: 1.15, cut: 8, night: 0, pulse: 0, ...QUIET, epoch: 4, from: vent,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'La isla mide unos 8 km de largo y su punto más alto está a 311 m {alanis13}. El lago grande llena una caldera, un hundimiento que dejaron al menos cuatro erupciones enormes, hace entre 500.000 y 100.000 años {alanis13}. El color turquesa del lago del cráter es el de la foto de noviembre de 2026.',
        en: 'The island is about 8 km long and its highest point is at 311 m {alanis13}. The big lake fills a caldera, a sunken area left by at least four huge eruptions between 500,000 and 100,000 years ago {alanis13}. The turquoise colour of the crater lake is the one in the photo from November 2026.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [1.6, -0.6, 20.5], target: [0, -3.5, 0], fit: 1.08, cut: 0, night: 0, pulse: 0.4, ...QUIET, swell: 0.02, epoch: 4, from: vent,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'A unos 5 km de profundidad hay un depósito de magma {bato21}. Encima, entre 1 y 4 km, hay roca quebrada llena de agua muy caliente y vapor {alanis13}. Una capa de arcilla la tapa, como la tapa de una olla a presión {alanis13}. Las celestes son grietas con agua. Las formas son un dibujo.',
        en: 'About 5 km down there is a store of magma {bato21}. Above it, between 1 and 4 km, there is broken rock full of very hot water and steam {alanis13}. A layer of clay covers it, like the lid of a pressure cooker {alanis13}. The light blue lines are cracks with water. The shapes are a drawing.',
      },
    },
    {
      id: 'eruption', kind: 'schematic', cam: [-9, 4.6, 24], target: [0.4, 5.2, 0], fit: 1.15, cut: 8, night: 0.72, pulse: 1, lake: -0.12, plumeKm: 13, plume: 1, ash: 0.85, fountKm: 0.36, fount: 0.8, swell: 0, bolts: true, epoch: 1, epochFrom: 0, epochRun: 9, epochRest: 14, from: [-0.12, -0.05, 0.16],
      name: { es: '12 de enero de 2020', en: '12 January 2020' },
      text: {
        es: 'A la una de la tarde salió vapor. A eso de las cinco, el magma tocó el agua y todo se hizo mucho más violento {balangue22}. La nube llegó a entre 17 y 21 km {lagmay21}; acá está dibujada más baja. Hubo más de 70 rayos por minuto, y miles cayeron sobre zonas pobladas {vaneaton22}.',
        en: 'At one in the afternoon steam came out. At around five, the magma met the water and everything became much more violent {balangue22}. The cloud reached between 17 and 21 km {lagmay21}; here it is drawn lower. There were more than 70 lightning flashes a minute, and thousands struck populated areas {vaneaton22}.',
      },
    },
    {
      id: 'surge', kind: 'schematic', cam: [-7.6, 3.6, -7.6], target: [-0.4, 0.25, -0.4], fit: 1.15, cut: 8, night: 0.15, pulse: 1, lake: -0.12, plumeKm: 6, plume: 1, ash: 0.8, fountKm: 0.36, fount: 0.5, swell: 0, epoch: 1, flow: 'ash', flowSet: 'surge', from: [-0.12, -0.05, 0.16],
      name: { es: 'Oleadas a ras del suelo', en: 'Surges along the ground' },
      text: {
        es: 'Además de subir, la erupción empujó ceniza y vapor hacia los costados, a unos 200 km/h {lagmay21}. Estas oleadas quemaron árboles, mataron a más de mil animales y siguieron unos 600 m sobre el lago {lagmay21}. Los vecinos de la isla ya habían empezado a irse en lanchas al ver el vapor {martinez22}.',
        en: 'As well as rising, the eruption pushed ash and steam out sideways at about 200 km/h {lagmay21}. These surges scorched trees, killed more than a thousand animals and went on for about 600 m over the lake {lagmay21}. People on the island had already begun leaving by boat when they saw the steam {martinez22}.',
      },
    },
    {
      id: 'dry', kind: 'schematic', cam: [1.5, 1.9, -1.95], target: [-0.05, -0.12, 0.03], fit: 1.15, cut: 8, night: 0, pulse: 0.2, ...QUIET, plumeKm: 0.9, plume: 0.45, ash: 0.1, epoch: 1, from: [-0.12, -0.12, 0.16],
      name: { es: 'El lago que desapareció', en: 'The lake that vanished' },
      text: {
        es: 'El lago del cráter tenía 42 millones de m³ de agua {balangue22}. A los pocos días, las imágenes de satélite mostraron que ya no estaba, y que había bocas nuevas {balangue22}. Con los años se volvió a llenar. La ceniza de la isla es la de una foto de febrero de 2020; el piso seco es un dibujo.',
        en: 'The crater lake held 42 million m³ of water {balangue22}. Within days, satellite images showed that it was gone, and that there were new vents {balangue22}. Over the years it filled up again. The ash on the island comes from a photo taken in February 2020; the dry floor is a drawing.',
      },
    },
    {
      id: 'dyke', kind: 'inferred', cam: [13.4, 7.6, 4.8], target: [2.4, -0.7, -2.4], fit: 1.15, cut: 8, night: 0.5, pulse: 0.5, ...QUIET, plumeKm: 1.2, plume: 0.5, ash: 0.3, epoch: 1, sheet: true, from: [-0.12, -0.12, 0.16],
      name: { es: 'El magma que no salió', en: 'The magma that stayed below' },
      text: {
        es: 'La mayor parte del magma no salió. Se metió de costado por una grieta: unos 0,64 km³ {bato21}, varias veces más que toda la ceniza que cayó {balangue22}. El suelo se rajó en pueblos al sudoeste del lago {tripathy20}. Acá el suelo es transparente. El recorrido y la profundidad son aproximados.',
        en: 'Most of the magma never came out. It pushed sideways into a crack: about 0.64 km³ {bato21}, several times more than all the ash that fell {balangue22}. The ground split open in towns southwest of the lake {tripathy20}. Here the ground is see-through. The path and the depth are approximate.',
      },
    },
  ],
  marks: [
    { at: [0.1, 0.0, 0.0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Lago del cráter', en: 'Crater lake' } },
    { at: [1.55, 0.12, -1.15], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cráter de 1965', en: '1965 crater' } },
    { at: [-4.6, 0.0, -2.4], side: 'r', kind: 'measured', stages: [0], text: { es: 'Lago Taal', en: 'Taal Lake' } },
    { at: [1.9, -0.85, 0.05], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Tapa de arcilla', en: 'Clay lid' } },
    { at: [-1.4, -2.5, 0.05], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Agua muy caliente', en: 'Very hot water' } },
    { at: [1.9, -5.25, 0.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Magma', en: 'Magma' } },
    { at: [-0.12, -0.12, 0.16], side: 'r', kind: 'schematic', stages: [4], text: { es: 'Boca nueva', en: 'New vent' } },
    { at: [0.0, 0.2, 0.0], side: 'r', kind: 'measured', stages: [5], text: { es: 'Cráter', en: 'Crater' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'La forma de la isla y de la costa (modelo Copernicus de 30 m, tomado entre 2010 y 2014) y las dos fotos satelitales (Sentinel-2, 22 de febrero de 2020 y 17 de noviembre de 2026).',
      en: 'The shape of the island and the shore (Copernicus 30 m model, taken between 2010 and 2014) and the two satellite photos (Sentinel-2, 22 February 2020 and 17 November 2026).' } },
    { kind: 'inferred', text: {
      es: 'El agua caliente encerrada se detectó midiendo cómo pasa la electricidad por la roca {alanis13}. El magma y la grieta, midiendo desde satélites cuánto se movió el suelo {bato21}.',
      en: 'The trapped hot water was detected by measuring how electricity passes through the rock {alanis13}. The magma and the crack, by measuring from satellites how much the ground moved {bato21}.' } },
    { kind: 'schematic', text: {
      es: 'El fondo de los dos lagos, el piso seco de 2020, las capas y el alto de la nube. No es un mapa de peligro: consultá al PHIVOLCS, el instituto que vigila los volcanes de Filipinas.',
      en: 'The bottom of both lakes, the dry floor of 2020, the layers and the height of the cloud. This is not a hazard map: check with PHIVOLCS, the institute that watches the volcanoes of the Philippines.' } },
  ],
  sections: [
    { id: 'water', h: { es: 'Por qué explota tanto', en: 'Why it explodes so much' }, p: [
      { es: 'Cuando el magma toca agua, el agua se hace vapor de golpe y ocupa muchísimo más lugar. Esa expansión rompe el magma en polvo fino y empuja para todos lados. En 2020 el agua venía del lago del cráter y de las grietas del suelo {balangue22}.',
        en: 'When magma touches water, the water turns into steam all at once and takes up far more room. That expansion shatters the magma into fine dust and pushes in every direction. In 2020 the water came from the crater lake and from cracks in the ground {balangue22}.' },
      { es: 'En 1911 murieron 1.335 personas {lagmay21}. Los científicos no están de acuerdo en qué pasó. Muchos piensan que el magma tocó agua cerca de la superficie. Otro grupo cree que reventó el depósito de agua caliente de abajo, porque hubo muy poco magma nuevo y las víctimas tenían quemaduras de ácido, no de fuego {alanis13}.',
        en: 'In 1911, 1,335 people died {lagmay21}. Scientists do not agree on what happened. Many think that magma met water near the surface. Another group believes that the store of hot water below burst, because there was very little new magma and the victims had burns from acid, not from fire {alanis13}.' },
    ], charts: [{
      title: { es: 'Una tarde, de la calma al peligro', en: 'One afternoon, from calm to danger' },
      note: { es: '12 de enero de 2020, hora local. El nivel de alerta va de 0 a 5.', en: '12 January 2020, local time. The alert level goes from 0 to 5.' },
      domain: [12.5, 20.5], ticks: [13, 15, 17, 19].map((at) => ({ at, text: { es: `${at} h`, en: `${at}:00` } })),
      rows: [
        { name: { es: 'Primeras explosiones de vapor {balangue22}', en: 'First steam explosions {balangue22}' }, from: 13, value: { es: '13:00', en: '13:00' } },
        { name: { es: 'Alerta 2 {balangue22}', en: 'Alert 2 {balangue22}' }, from: 14.5, value: { es: '14:30', en: '14:30' } },
        { name: { es: 'Alerta 3 {balangue22}', en: 'Alert 3 {balangue22}' }, from: 16, value: { es: '16:00', en: '16:00' } },
        { name: { es: 'El magma toca el agua {balangue22}', en: 'Magma meets water {balangue22}' }, from: 17, value: { es: '17:00', en: '17:00' }, strong: true },
        { name: { es: 'Alerta 4 {balangue22}', en: 'Alert 4 {balangue22}' }, from: 19.5, value: { es: '19:30', en: '19:30' } },
      ] }] },
    { id: 'signs', h: { es: '¿Había señales?', en: 'Were there signs?' }, p: [
      { es: 'Sí, pero difíciles de leer. Desde 2017 el lago del cráter largaba mucho más dióxido de carbono que lo normal {perez22}. También lo había hecho en 2011, y esa vez no hubo erupción. El suelo primero bajó durante años y después empezó a subir {bato21}.',
        en: 'Yes, but they were hard to read. From 2017 the crater lake gave off much more carbon dioxide than normal {perez22}. It had also done so in 2011, and that time there was no eruption. The ground first sank for years and then began to rise {bato21}.' },
      { es: 'Lo que salvó vidas fue la gente. En la isla sintieron los temblores desde la mañana, avisaron al observatorio y se fueron en lanchas {martinez22}. En la costa, muchos se quedaron mirando y salieron recién cuando ya había explotado {martinez22}. Hubo una muerte causada directamente por la explosión {lagmay21}.',
        en: 'What saved lives was the people. On the island they felt the tremors from the morning on, told the observatory and left in boats {martinez22}. On the shore, many stayed to watch and only left once it had exploded {martinez22}. One death was caused directly by the explosion {lagmay21}.' },
    ] },
    { id: 'ash', h: { es: 'La ceniza llegó a Manila', en: 'The ash reached Manila' }, p: [
      { es: 'La ceniza cubrió 8.605 km² y llegó a la capital, a 65 km {balangue22}. Era ceniza mojada, que se pega y pesa más: hundió techos y arruinó cosechas {balangue22}. Los vecinos ayudaron a medirla: mandaron fotos y muestras antes de que la lluvia la borrara {balangue22}.',
        en: 'The ash covered 8,605 km² and reached the capital, 65 km away {balangue22}. It was wet ash, which sticks and weighs more: it brought down roofs and ruined crops {balangue22}. Local people helped to measure it: they sent photos and samples before the rain washed it away {balangue22}.' },
    ] },
    { id: 'do', h: { es: 'Qué hacer', en: 'What to do' }, p: [
      { es: 'Si estás en la isla o en la costa y el suelo tiembla seguido, no te quedes a mirar: alejate del lago apenas te avisen, o antes. Una explosión bajo el agua puede levantar olas que cruzan el lago en menos de 10 minutos {paris19}. Si cae ceniza, tapate la nariz y la boca, quedate adentro y sacala del techo antes de que se junte mucha.',
        en: 'If you are on the island or the shore and the ground keeps shaking, do not stay to watch: move away from the lake as soon as you are told to, or sooner. An underwater explosion can raise waves that cross the lake in under 10 minutes {paris19}. If ash is falling, cover your nose and mouth, stay indoors and clear it off the roof before too much builds up.' },
    ] },
  ],
  eruptions: [
    { date: { es: '1754', en: '1754' }, what: { es: 'Una de las más grandes que se conocen, con oleadas de ceniza y vapor {lagmay21}.', en: 'One of the largest known, with surges of ash and steam {lagmay21}.' } },
    { date: { es: '30 de enero de 1911', en: '30 January 1911' }, what: { es: 'Una gran explosión de madrugada mata a 1.335 personas {lagmay21}.', en: 'A great explosion before dawn kills 1,335 people {lagmay21}.' } },
    { date: { es: 'Septiembre de 1965', en: 'September 1965' }, what: { es: 'Se abre un cráter en el costado sudoeste {alanis13}. Mueren unas 200 personas {lagmay21}.', en: 'A crater opens on the southwest side {alanis13}. About 200 people die {lagmay21}.' } },
    { date: { es: '1977', en: '1977' }, what: { es: 'Última erupción antes de 43 años de calma {balangue22}.', en: 'Last eruption before 43 years of quiet {balangue22}.' } },
    { date: { es: '12 de enero de 2020', en: '12 January 2020' }, what: { es: 'Explosión, rayos y ceniza hasta Manila. Afecta a más de 500.000 personas {bato21}.', en: 'Explosion, lightning and ash as far as Manila. It affects more than 500,000 people {bato21}.' } },
  ],
};
