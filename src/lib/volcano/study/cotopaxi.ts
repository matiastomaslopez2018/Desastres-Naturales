import type { VolcanoStudyData } from './types';
import { COTOPAXI_REFS } from './cotopaxiRefs';

/*
 * Cotopaxi por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: el peligro no es la lava, es el hielo que se derrite. En 1877 el barro llegó a Latacunga en media hora.
 */
const vent: [number, number, number] = [0, 5.72, 0];

export const COTOPAXI: VolcanoStudyData = {
  num: 352050, dataUrl: '/data/volcano/cotopaxi', model: 'cotopaxi', imageDate: '2026-03-16', refs: COTOPAXI_REFS,
  intro: {
    es: 'Es un cono casi perfecto con un gorro de hielo. Ese hielo es el problema: si una erupción lo derrite de golpe, bajan ríos de barro y piedras por todos lados. Pasó en 1877, y hoy vive mucha más gente en el camino. Este bloque de 16 × 16 km no exagera la altura.',
    en: 'It is an almost perfect cone with a cap of ice. That ice is the problem: if an eruption melts it suddenly, rivers of mud and rock run down on every side. It happened in 1877, and today far more people live in the way. This 16 × 16 km block does not exaggerate the height.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [6.4, 9.4, 11.6], target: [0, 4.75, 0], fit: 1.1, cut: 8, night: 0, pulse: 0.1, lake: 5.59, plumeKm: 0.5, plume: 0.25, ash: 0, fountKm: 0.03, fount: 0, swell: 0, ice: 0, from: vent,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Mide 5.897 m {vasconez24}. El hielo cubre unos 10 km² y tiene 47 m de espesor promedio {vasconez24,wyk22}. Las rayas claras que bajan del hielo son barrancas. Por ellas corre el barro en una erupción. Más de 300.000 personas viven donde podría llegar {vasconez24}.',
        en: 'It is 5,897 m high {vasconez24}. Ice covers about 10 km² and is 47 m thick on average {vasconez24,wyk22}. The pale streaks coming down from the ice are ravines. Mud runs along them in an eruption. More than 300,000 people live where it could reach {vasconez24}.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [3.0, 2.2, 25.5], target: [0.9, -1.2, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.2, lake: 5.59, plumeKm: 0.5, plume: 0.25, ash: 0, fountKm: 0.03, fount: 0, swell: 0.02, ice: 0, from: vent,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'La ceniza de 2015 guarda una pista: su magma estuvo entre 2 y 7 km bajo el cráter {hidalgo18}. Más abajo y hacia el sudoeste, el suelo se movió como si entrara una lámina inclinada de magma, de 5,5 a 12 km bajo la cima {morales17}. Las capas claras son de un volcán más viejo, de hace unos 500.000 años {hall07}.',
        en: 'The ash of 2015 holds a clue: its magma had been 2 to 7 km below the crater {hidalgo18}. Deeper down and to the southwest, the ground moved as if a tilted sheet of magma were coming in, 5.5 to 12 km below the summit {morales17}. The pale layers belong to an older volcano, about 500,000 years old {hall07}.',
      },
    },
    {
      id: 'y2015', kind: 'inferred', cam: [2.6, 6.2, 10.4], target: [0.2, 4.3, 0], fit: 1.1, cut: 0, night: 0.05, pulse: 0.65, lake: 5.61, plumeKm: 3.4, plume: 0.85, ash: 0.85, fountKm: 0.05, fount: 0, swell: 0.07, ice: 0, burst: 9, from: vent,
      name: { es: 'El susto de 2015', en: 'The scare of 2015' },
      text: {
        es: 'En abril de 2015 subió magma. Calentó el agua atrapada en el cono, y el 14 de agosto hubo cuatro explosiones {hidalgo18}. La columna de ceniza llegó a 6 km sobre el cráter como máximo {hidalgo18}. Salió muy poco: quedó adentro unas 50 veces más magma que el que salió {hidalgo18}.',
        en: 'In April 2015 magma rose. It heated the water trapped in the cone, and on 14 August there were four explosions {hidalgo18}. The ash column reached 6 km above the crater at most {hidalgo18}. Very little came out: about 50 times more magma stayed inside than was erupted {hidalgo18}.',
      },
    },
    {
      id: 'boil', kind: 'schematic', cam: [6.2, 10.0, 12.4], target: [0, 5.5, 0], fit: 1.15, cut: 8, night: 0.12, pulse: 1, lake: 5.64, plumeKm: 8, plume: 1, ash: 1, fountKm: 0.4, fount: 0.5, swell: 0, ice: 0.98, flow: 'ash', flowKm: 4.2, from: vent,
      name: { es: '26 de junio de 1877', en: '26 June 1877' },
      text: {
        es: 'A las 10 de la mañana, el volcán rebalsó, contó Theodor Wolf, como una olla de arroz al fuego {vasconez24}. Nubes de roca y gas muy calientes bajaron sobre el hielo durante 15 a 30 minutos {vasconez24}. La columna subió unos 8 km sobre el cráter {vasconez24}. El hielo de esa época está dibujado, más extenso que hoy.',
        en: 'At 10 in the morning, Theodor Wolf wrote, the volcano boiled over like a pot of rice on the fire {vasconez24}. Clouds of very hot rock and gas ran down over the ice for 15 to 30 minutes {vasconez24}. The column rose about 8 km above the crater {vasconez24}. The ice of that time is drawn, wider than today.',
      },
    },
    {
      id: 'mud', kind: 'schematic', cam: [8.6, 10.2, 11.8], target: [0.4, 4.2, 0.2], fit: 1.1, cut: 8, night: 0.18, pulse: 0.5, lake: 5.61, plumeKm: 4, plume: 0.7, ash: 0.9, fountKm: 0.05, fount: 0, swell: 0, ice: 0.94, ashfall: 0.25, flow: 'mud', from: vent,
      name: { es: 'El barro', en: 'The mud' },
      text: {
        es: 'El hielo derretido arrastró ceniza, piedras y bloques de hielo por todas las barrancas {vasconez24}. A Latacunga, a 40 km, llegó en media hora: unos 80 km/h {vasconez24}. A caballo no se podía escapar {vasconez24}. Murieron más de 400 personas {vasconez24}. Los recorridos del modelo salen del relieve actual.',
        en: 'The melted ice carried ash, rocks and blocks of ice down every ravine {vasconez24}. It reached Latacunga, 40 km away, in half an hour: about 80 km/h {vasconez24}. Even on horseback there was no escaping {vasconez24}. More than 400 people died {vasconez24}. The paths in the model come from the present relief.',
      },
    },
    {
      id: 'glacier', kind: 'schematic', cam: [3.6, 9.2, 7.6], target: [0, 5.0, 0.1], fit: 1.1, cut: 8, night: 0, pulse: 0.1, lake: 5.59, plumeKm: 0.4, plume: 0.2, ash: 0, fountKm: 0.03, fount: 0, swell: 0, ice: 1, from: vent,
      name: { es: 'Cuando había más hielo', en: 'When there was more ice' },
      text: {
        es: 'Así se vería con más hielo. En 1976 cubría 19 km²; después de 2015 quedaban 10,5 {vasconez24}. Se achica por el clima y por la actividad del volcán {vasconez24}. Compará esta etapa con la primera. El borde está dibujado a una altura pareja; el real era irregular.',
        en: 'This is how it would look with more ice. In 1976 it covered 19 km²; after 2015 there were 10.5 left {vasconez24}. It is shrinking because of the climate and the activity of the volcano {vasconez24}. Compare this stage with the first one. The edge is drawn at an even height; the real one was irregular.',
      },
    },
  ],
  marks: [
    { at: [0, 5.8, 0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Cráter', en: 'Crater' } },
    { at: [0.9, 5.25, 0.9], side: 'l', kind: 'measured', stages: [0], text: { es: 'Glaciar', en: 'Glacier' } },
    { at: [1.3, 1.7, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Magma guardado', en: 'Stored magma' } },
    { at: [3.2, -4.0, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Lámina de magma de 2015', en: 'Magma sheet of 2015' } },
    { at: [-4.4, 3.25, 0.05], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Volcán viejo', en: 'Older volcano' } },
    { at: [-0.45, 4.8, 0.05], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Agua caliente atrapada', en: 'Trapped hot water' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve (modelo Copernicus de 30 m) y la imagen satelital (Sentinel-2, marzo de 2026). El fondo del cráter está tallado a mano porque el modelo no lo resuelve.',
      en: 'The relief (Copernicus 30 m model) and the satellite image (Sentinel-2, March 2026). The crater floor is carved by hand because the model does not resolve it.' } },
    { kind: 'inferred', text: {
      es: 'La profundidad del magma según los cristales y vidrios de la ceniza {hidalgo18}, la lámina inclinada según el movimiento del suelo {morales17} y el orden de las capas {hall07}.',
      en: 'The depth of the magma from the crystals and glass in the ash {hidalgo18}, the tilted sheet from the movement of the ground {morales17} and the order of the layers {hall07}.' } },
    { kind: 'schematic', text: {
      es: 'La forma de los cuerpos de magma y de las capas, el hielo de antes y los recorridos del barro. El cuerpo más hondo, de donde vendría el magma, es un supuesto. La lámina real está al sudoeste; acá se corrió hasta el corte para que se vea. No es un mapa de peligro: los oficiales son los del Instituto Geofísico de Ecuador.',
      en: 'The shape of the magma bodies and the layers, the earlier ice and the paths of the mud. The deepest body, where the magma would come from, is an assumption. The real sheet lies to the southwest; here it was moved to the cut so that it can be seen. This is not a hazard map: the official ones are those of the Geophysical Institute of Ecuador.' } },
  ],
  sections: [
    { id: 'speed', h: { es: 'Más rápido que un caballo', en: 'Faster than a horse' }, p: [
      { es: 'Dos científicos que estaban en Ecuador, Luis Sodiro y Theodor Wolf, anotaron horas y distancias. Gracias a ellos sabemos cuánto tardó el barro en 1877 {vasconez24}. Viajó 325 km y llegó al océano Pacífico en unas 18 horas {vasconez24}.',
        en: 'Two scientists who were in Ecuador, Luis Sodiro and Theodor Wolf, wrote down times and distances. Thanks to them we know how long the mud took in 1877 {vasconez24}. It travelled 325 km and reached the Pacific Ocean in about 18 hours {vasconez24}.' },
      { es: 'En las quebradas angostas el barro llegó a decenas de metros de profundidad. En los llanos de Latacunga tenía cerca de 1 m {vasconez24}. Un metro alcanza para arrastrar a una persona.',
        en: 'In the narrow ravines the mud was tens of metres deep. On the plains of Latacunga it was about 1 m {vasconez24}. One metre is enough to sweep a person away.' },
    ], charts: [{
      title: { es: 'Cuánto tardó el barro en 1877', en: 'How long the mud took in 1877' },
      note: { es: 'Minutos desde el volcán. Son datos de testigos, aproximados.', en: 'Minutes from the volcano. They come from eyewitnesses and are approximate.' },
      domain: [0, 230], ticks: [0, 60, 120, 180].map((at) => ({ at, text: { es: `${at} min`, en: `${at} min` } })),
      rows: [
        { name: { es: 'Pedregal, a 30 km al norte {vasconez24}', en: 'Pedregal, 30 km north {vasconez24}' }, from: 0, to: 30, value: { es: '30 min', en: '30 min' } },
        { name: { es: 'Latacunga, a 40 km al sur {vasconez24}', en: 'Latacunga, 40 km south {vasconez24}' }, from: 0, to: 30, value: { es: '30 min', en: '30 min' }, strong: true },
        { name: { es: 'Los Chillos, a 40 km al norte {vasconez24}', en: 'Los Chillos, 40 km north {vasconez24}' }, from: 0, to: 60, value: { es: 'menos de 1 h', en: 'under 1 h' }, strong: true },
        { name: { es: 'Puente al pie del Tungurahua, a 100 km {vasconez24}', en: 'Bridge at the foot of Tungurahua, 100 km {vasconez24}' }, from: 0, to: 180, value: { es: 'unas 3 h', en: 'about 3 h' } },
      ] }] },
    { id: 'ice', h: { es: 'Menos hielo, pero alcanza', en: 'Less ice, but still enough' }, p: [
      { es: 'El glaciar perdió casi la mitad de su superficie desde 1976 {vasconez24}. Igual le quedan unos 450 millones de m³ {wyk22}. Una simulación de algo parecido a 1877 con el hielo de hoy usa 121 millones de m³ de agua {vasconez25}.',
        en: 'The glacier has lost almost half its area since 1976 {vasconez24}. It still holds about 450 million m³ {wyk22}. A simulation of something like 1877 with today\'s ice uses 121 million m³ of water {vasconez25}.' },
      { es: 'También importa cómo baja lo caliente. En 1877 fueron lenguas angostas, que derritieron menos. De las erupciones que hubo desde 1742 con ríos de barro, la de 1877 fue la más chica {pistolesi13}.',
        en: 'How the hot material comes down matters too. In 1877 it came in narrow tongues, which melted less. Of the eruptions with rivers of mud since 1742, the one in 1877 was the smallest {pistolesi13}.' },
    ], charts: [{
      title: { es: 'Superficie del glaciar', en: 'Area of the glacier' },
      note: { es: 'En km². Medido con fotos aéreas y satélites.', en: 'In km². Measured from aerial photos and satellites.' },
      domain: [0, 25], ticks: [0, 5, 10, 15, 20].map((at) => ({ at, text: { es: `${at}`, en: `${at}` } })),
      rows: [
        { name: { es: '1976 {vasconez24}', en: '1976 {vasconez24}' }, from: 0, to: 19.19, value: { es: '19,2 km²', en: '19.2 km²' } },
        { name: { es: '1997 {vasconez24}', en: '1997 {vasconez24}' }, from: 0, to: 13.45, value: { es: '13,5 km²', en: '13.5 km²' } },
        { name: { es: '2006 {vasconez24}', en: '2006 {vasconez24}' }, from: 0, to: 11.84, value: { es: '11,8 km²', en: '11.8 km²' } },
        { name: { es: 'Después de 2015 {vasconez24}', en: 'After 2015 {vasconez24}' }, from: 0, to: 10.5, value: { es: '10,5 km²', en: '10.5 km²' }, strong: true },
      ] }] },
    { id: 'giant', h: { es: 'El barro más grande', en: 'The largest mudflow' }, p: [
      { es: 'Hace unos 4.500 años se derrumbó parte del lado nordeste y salió una nube ardiente que derritió hielo. El barro llenó el valle de Los Chillos, a 40 km, con 80 a 160 m de profundidad {mothes98}. Fueron unos 3,8 km³ {mothes98}. Hoy ese valle es parte de las afueras de Quito.',
        en: 'About 4,500 years ago part of the northeast side collapsed and a searing cloud came out and melted ice. The mud filled the Los Chillos valley, 40 km away, to a depth of 80 to 160 m {mothes98}. It amounted to some 3.8 km³ {mothes98}. Today that valley is part of the outskirts of Quito.' },
      { es: 'Esa erupción fue de riolita, un magma mucho más espeso y explosivo que el de ahora. Desde hace unos 4.400 años domina la andesita {hall07}.',
        en: 'That eruption was of rhyolite, a magma much thicker and more explosive than today\'s. For the last 4,400 years or so andesite has dominated {hall07}.' },
    ] },
    { id: 'next', h: { es: 'Qué puede pasar', en: 'What may happen' }, p: [
      { es: 'Un grupo de especialistas estimó entre 30 % y 40 % la probabilidad de una erupción como la de 1877 en los próximos 100 años. Lo más probable es que la próxima sea chica {vasconez24}. Volvió a tirar ceniza en 2022 y 2023 {vasconez24b}.',
        en: 'A group of specialists put the chance of an eruption like that of 1877 in the next 100 years at 30 % to 40 %. The next one will most likely be small {vasconez24}. It gave off ash again in 2022 and 2023 {vasconez24b}.' },
      { es: 'Si vivís o viajás cerca: buscá en el mapa oficial si estás en el camino del barro y cuál es la zona alta más cercana. Con una alerta, andá caminando hacia arriba, lejos de los ríos. No cruces puentes ni bajes a mirar el río.',
        en: 'If you live or travel nearby: look at the official map to see whether you are in the path of the mud and where the nearest high ground is. If there is an alert, walk uphill, away from the rivers. Do not cross bridges or go down to look at the river.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Hace entre 500.000 y 400.000 años', en: 'Between 500,000 and 400,000 years ago' }, what: { es: 'El volcán viejo: nubes ardientes y pómez de riolita {hall07}.', en: 'The older volcano: searing clouds and rhyolite pumice {hall07}.' } },
    { date: { es: 'Hace unos 4.500 años', en: 'About 4,500 years ago' }, what: { es: 'Derrumbe del nordeste y el río de barro gigante de Los Chillos {mothes98,hall07}.', en: 'Collapse of the northeast side and the giant Los Chillos mudflow {mothes98,hall07}.' } },
    { date: { es: '1742', en: '1742' }, what: { es: 'Empieza una serie de erupciones con ríos de barro que sigue hasta 1877 {pistolesi13}.', en: 'A series of eruptions with rivers of mud begins, lasting until 1877 {pistolesi13}.' } },
    { date: { es: '26 de junio de 1877', en: '26 June 1877' }, what: { es: 'La última grande: más de 400 muertos por el barro {vasconez24}.', en: 'The last big one: more than 400 killed by the mud {vasconez24}.' } },
    { date: { es: '2001 y 2002', en: '2001 and 2002' }, what: { es: 'Temblores y suelo que se levanta, sin erupción. Se calculó magma a 4 o 5 km bajo la cima {hickey15}.', en: 'Tremors and rising ground, without an eruption. Magma was calculated to lie 4 to 5 km below the summit {hickey15}.' } },
    { date: { es: 'Agosto a noviembre de 2015', en: 'August to November 2015' }, what: { es: 'Explosiones y ceniza después de décadas de calma {hidalgo18}.', en: 'Explosions and ash after decades of calm {hidalgo18}.' } },
    { date: { es: '2022 y 2023', en: '2022 and 2023' }, what: { es: 'Nueva etapa con salida de ceniza {vasconez24b}.', en: 'A new phase with ash emissions {vasconez24b}.' } },
  ],
};
