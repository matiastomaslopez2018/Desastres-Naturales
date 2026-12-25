import type { VolcanoStudyData } from './types';
import { CALBUCO_REFS } from './calbucoRefs';

/*
 * Calbuco por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un volcán vigilado que avisó con apenas tres horas. Y lo que hizo más daño lejos no fue la lava, sino el hielo derretido y la ceniza.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const CALBUCO: VolcanoStudyData = {
  num: 358020, dataUrl: '/data/volcano/calbuco', model: 'calbuco', imageDate: '2023-02-17', refs: CALBUCO_REFS,
  intro: {
    es: 'En abril de 2015 entró en erupción con unas tres horas de aviso. En menos de un día lanzó dos columnas de ceniza enormes, derritió parte del hielo de su cima y tapó de ceniza el pueblo de Ensenada. Este bloque de 16 × 16 km usa su relieve real, sin exagerar la altura.',
    en: 'In April 2015 it erupted with about three hours of warning. In less than a day it sent up two enormous columns of ash, melted part of the ice on its summit and buried the village of Ensenada in ash. This 16 × 16 km block uses its real relief, with no vertical exaggeration.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-2.7, 5.0, 4.5], target: [-0.3, 1.25, 0.15], fit: 1.25, cut: 8, night: 0, pulse: 0, lake: -3.5, ...QUIET, grow: 1, from: [0, 1.73, 0],
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el nordeste, del lado de Ensenada. Mide unos 2.000 m {morgado19}. Las franjas grises que bajan son ríos llenos del material de 2015. En la cima se ve el cráter que dejó esa erupción. La foto satelital y el relieve son datos medidos. La profundidad del cráter la dibujamos nosotros.',
        en: 'You are looking from the northeast, from the Ensenada side. It is about 2,000 m high {morgado19}. The grey strips running down are rivers full of the material of 2015. On the summit you can see the crater left by that eruption. The satellite photo and the relief are measured data. The depth of the crater is our own drawing.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [1.6, -1.6, 24], target: [0, -5.0, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.15, lake: -3.45, ...QUIET, swell: 0.02, grow: 0, ice: 1,
      name: { es: 'Qué había abajo', en: 'What lay beneath' },
      text: {
        es: 'El depósito principal estaba entre unos 8 y 11 km de profundidad. Lo indican los minerales {namur20} y también el suelo, que bajó 12 cm con la erupción {delgado17}. No era una pileta de lava: cerca de la mitad eran cristales {morgado19}. Semanas o meses antes, una parte subió a una zona menos honda {namur20}. No se sabe bien dónde estaba esa zona.',
        en: 'The main store lay between about 8 and 11 km down. The minerals show this {namur20}, and so does the ground, which sank 12 cm with the eruption {delgado17}. It was not a pool of lava: about half of it was crystals {morgado19}. Weeks or months earlier, part of it rose to a shallower zone {namur20}. Exactly where that zone was is not known.',
      },
    },
    {
      id: 'warning', kind: 'schematic', cam: [2.4, 2.6, 7.6], target: [0, 0.7, 0], fit: 1.3, cut: 0, night: 0, pulse: 0.8, lake: 1.78, lakeFrom: -3.4, ...QUIET, swell: 0.03, grow: 0, ice: 1,
      name: { es: 'Tres horas de aviso', en: 'Three hours of warning' },
      text: {
        es: 'En los meses previos hubo pocos sismos. Unas tres horas antes empezó un enjambre de 140 {namur20}. Los satélites no habían visto que el volcán se hinchara, ni siquiera un día y medio antes {morgado19}. La cima tenía un glaciar chico, de unos 0,02 km³ {vaneaton16}. El magma en realidad tardó mucho más que en esta animación.',
        en: 'There were few earthquakes in the months before. About three hours ahead a swarm of 140 began {namur20}. Satellites had not seen the volcano swell, not even a day and a half before {morgado19}. The summit had a small glacier of about 0.02 km³ {vaneaton16}. The magma really took far longer than in this animation.',
      },
    },
    {
      id: 'first', kind: 'schematic', cam: [-15, 9.5, 34], target: [-1, 7.8, 0], fit: 1.1, cut: 8, night: 0.12, pulse: 1, lake: 1.72, plumeKm: 15, plume: 1, ash: 0.75, fountKm: 0.5, fount: 0.3, swell: 0, grow: 1, growFrom: 0, ice: 0.75, ashfall: 0.15, from: [0, 1.75, 0],
      name: { es: '22 de abril: la primera columna', en: '22 April: the first column' },
      text: {
        es: 'Cerca de las 6 de la tarde el volcán estalló {romero16}. La columna pasó los 15 km de altura y duró una hora y media {romero16}. Era un día claro y se vio desde muy lejos {vaneaton16}. El hielo de la cima se rompió. Las primeras nubes ardientes bajaron por el valle del río Tepu {romero23}.',
        en: 'At around 6 in the evening the volcano exploded {romero16}. The column went above 15 km and lasted an hour and a half {romero16}. The sky was clear and it was seen from very far away {vaneaton16}. The ice on the summit broke up. The first searing clouds ran down the Tepu river valley {romero23}.',
      },
    },
    {
      id: 'second', kind: 'schematic', cam: [-15, 9.5, 36], target: [-1, 8.6, 0], fit: 1.1, cut: 8, night: 1, pulse: 1, lake: 1.76, plumeKm: 17, plume: 1, ash: 0.8, fountKm: 0.9, fount: 0.8, swell: 0, grow: 1, ice: 0.45, ashfall: 0.4, bolts: true, from: [0, 1.75, 0],
      name: { es: '23 de abril: la segunda, de noche', en: '23 April: the second, at night' },
      text: {
        es: 'A la 1 de la mañana empezó la segunda, más fuerte. Duró unas seis horas y su nube llegó a unos 17 km {vaneaton16}. Los granos de ceniza y de hielo se cargan de electricidad al chocar. Una red mundial contó 1.016 rayos en esas horas, diez veces más que en la primera {vaneaton16}. Los rayos del modelo son un dibujo; los reales salían más espaciados.',
        en: 'At 1 in the morning the second one began, stronger. It lasted about six hours and its cloud reached about 17 km {vaneaton16}. Grains of ash and ice become charged with electricity as they collide. A worldwide network counted 1,016 lightning strokes in those hours, ten times more than in the first {vaneaton16}. The lightning in the model is a drawing; the real strokes were further apart.',
      },
    },
    {
      id: 'currents', kind: 'schematic', cam: [-7.4, 5.6, 10.0], target: [-0.8, 0.6, 0.6], fit: 1.3, cut: 8, night: 0.45, pulse: 1, lake: 1.76, plumeKm: 6, plume: 1, ash: 1, fountKm: 0.6, fount: 0.5, swell: 0, grow: 1, ice: 0.4, ashfall: 0.5, from: [0, 1.75, 0], flow: 'ash', flowSet: 'ash', flowKm: 7.5,
      name: { es: 'Nubes ardientes', en: 'Searing clouds' },
      text: {
        es: 'Parte de la columna se desplomó. Corrientes de ceniza, rocas y gas bajaron por los valles hasta 7 u 8 km {romero23,vaneaton16}. Iban a más de 100 km/h y dejaron material a entre 400 y 550 °C {romero23}. En el Tepu enterraron árboles bajo 4 m {romero23}. El camino está calculado con el relieve; el ancho es un dibujo.',
        en: 'Part of the column collapsed. Currents of ash, rock and gas ran down the valleys for 7 or 8 km {romero23,vaneaton16}. They moved at more than 100 km/h and left material at between 400 and 550 °C {romero23}. In the Tepu valley they buried trees under 4 m {romero23}. The path is worked out from the relief; the width is drawn.',
      },
    },
    {
      id: 'lahars', kind: 'schematic', cam: [5.6, 6.6, -10.6], target: [0, 0.5, -1.2], fit: 1.3, cut: 8, night: 0.15, pulse: 0.4, lake: 1.72, plumeKm: 3, plume: 0.6, ash: 0.7, fountKm: 0.1, fount: 0, swell: 0, grow: 1, ice: 0.25, ashfall: 0.4, from: [0, 1.75, 0], flow: 'mud', flowSet: 'lahar', flowKm: 13,
      name: { es: 'Ríos de barro', en: 'Rivers of mud' },
      text: {
        es: 'Ahora lo mirás desde el sur. Las nubes ardientes derritieron hielo y nieve, y esa agua bajó como barro con piedras y troncos. Llegó hasta 14 km y a zonas con casas {dussaillant16}. Los más grandes bajaron por este lado {dussaillant16}. Alrededor del río Blanco Sur destruyeron 26 casas {hayes19}.',
        en: 'Now you are looking from the south. The searing clouds melted ice and snow, and that water came down as mud with rocks and tree trunks. It travelled up to 14 km and reached areas with houses {dussaillant16}. The largest came down this side {dussaillant16}. Around the Blanco Sur river they destroyed 26 houses {hayes19}.',
      },
    },
    {
      id: 'ash', kind: 'schematic', cam: [-9.6, 5.2, 11.8], target: [-1.5, 0.7, 1.2], fit: 1.3, cut: 8, night: 0, pulse: 0.1, lake: -3.4, plumeKm: 1.4, plume: 0.45, ash: 0.12, fountKm: 0.03, fount: 0, swell: 0, grow: 1, ice: 0.2, ashfall: 1, from: [0, 1.75, 0],
      name: { es: 'La ceniza sobre Ensenada', en: 'The ash over Ensenada' },
      text: {
        es: 'El viento llevó la ceniza hacia el nordeste, justo hacia Ensenada {romero16}. Cayeron entre 30 y 60 cm en el pueblo y cerca {hayes19}. Algunas casas de madera se derrumbaron con mucho menos, a partir de 10 a 15 cm {hayes19}. Mojada, la ceniza pesa todavía más. En el modelo, dónde cae más ceniza es un dibujo guiado por ese viento.',
        en: 'The wind carried the ash northeast, straight towards Ensenada {romero16}. Between 30 and 60 cm fell on the village and nearby {hayes19}. Some timber houses collapsed under much less, from 10 to 15 cm {hayes19}. When wet, ash weighs even more. In the model, where more ash falls is a drawing guided by that wind.',
      },
    },
  ],
  marks: [
    { at: [0, 1.88, 0.2], side: 'r', kind: 'measured', stages: [0], text: { es: 'Cráter de 2015', en: 'Crater of 2015' } },
    { at: [-4.6, 0.4, 4.6], side: 'r', kind: 'measured', stages: [0], text: { es: 'Cauce lleno de material de 2015', en: 'River bed full of 2015 material' } },
    { at: [1.7, -8.4, 0.2], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito principal · 8 a 11 km', en: 'Main store · 8 to 11 km' } },
    { at: [-0.7, -3.4, 0.2], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Zona menos honda · lugar incierto', en: 'Shallower zone · place uncertain' } },
    { at: [-4.8, -5.6, 0], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Granito y roca vieja', en: 'Granite and old rock' } },
    { at: [0.1, 1.93, 0.05], side: 'r', kind: 'measured', stages: [2], text: { es: 'Glaciar de la cima', en: 'Summit glacier' } },
    { at: [1.9, 0.75, 0], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Restos del volcán viejo', en: 'Remains of the old volcano' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve (modelo Copernicus de 30 m), que es anterior a la erupción y muestra la cima con su glaciar, y la imagen satelital (Sentinel-2, febrero de 2023). El borde del cráter de 2015 está copiado de esa imagen.',
      en: 'The relief (Copernicus 30 m model), which predates the eruption and shows the summit with its glacier, and the satellite image (Sentinel-2, February 2023). The rim of the 2015 crater is copied from that image.' } },
    { kind: 'inferred', text: {
      es: 'El depósito principal de magma, deducido de los minerales {namur20} y de cuánto bajó el suelo {delgado17}. Un modelo ubica su centro unos 2 km al sur de la cima {delgado17}; acá lo pusimos justo debajo para que se vea en el corte.',
      en: 'The main magma store, deduced from the minerals {namur20} and from how much the ground sank {delgado17}. One model places its centre about 2 km south of the summit {delgado17}; here we put it right beneath so that it shows in the cut.' } },
    { kind: 'schematic', text: {
      es: 'La profundidad del cráter, la extensión del hielo, la zona de magma menos honda, las capas, los domos enterrados, los rayos, los colores del suelo de antes y el ancho de las nubes y del barro. No es un mapa de peligro.',
      en: 'The depth of the crater, the extent of the ice, the shallower magma zone, the layers, the buried domes, the lightning, the colours of the earlier ground, and the width of the clouds and the mud. This is not a hazard map.' } },
  ],
  sections: [
    { id: 'why', h: { es: 'Por qué estalló casi sin aviso', en: 'Why it exploded with almost no warning' }, p: [
      { es: 'Todavía se discute. Una idea es que el volcán se disparó solo. Al enfriarse, el magma forma cristales. El gas que antes estaba disuelto queda apretado en el líquido que sobra, hasta que la presión rompe la roca {arzilli19,namur20}.',
        en: 'It is still debated. One idea is that the volcano set itself off. As it cools, magma forms crystals. The gas that used to be dissolved is squeezed into the remaining liquid, until the pressure breaks the rock {arzilli19,namur20}.' },
      { es: 'La otra idea es que llegó desde abajo un magma más caliente. Un pedazo de roca de la erupción guarda señales de un calentón de entre 70 y 220 °C, menos de cuatro días antes {morgado19b}. Las demás muestras no lo tienen {morgado19b}. Puede haber sido un empujón en un rincón del depósito.',
        en: 'The other idea is that hotter magma arrived from below. One piece of rock from the eruption keeps signs of a jump of 70 to 220 °C, less than four days before {morgado19b}. The other samples do not have it {morgado19b}. It may have been a push in one corner of the store.' },
      { es: 'Sea cual sea la causa, deja una lección: un volcán puede pasar de la calma a una erupción grande en horas. Por eso el plan de evacuación tiene que estar listo de antes.',
        en: 'Whatever the cause, it leaves a lesson: a volcano can go from calm to a large eruption within hours. That is why the evacuation plan has to be ready beforehand.' },
    ] },
    { id: 'size', h: { es: 'Cuánto salió', en: 'How much came out' }, p: [
      { es: 'Los cálculos van de unos 0,27 a 0,56 km³ de ceniza y piedra suelta {romero16,vaneaton16}. La diferencia es grande porque medir ceniza repartida en dos países es difícil.',
        en: 'Estimates range from about 0.27 to 0.56 km³ of ash and loose stone {romero16,vaneaton16}. The gap is wide because measuring ash spread over two countries is hard.' },
      { es: 'La ceniza cruzó la cordillera. En Junín de los Andes, en Argentina, a unos 150 km, los vecinos contaron por lo menos 3 cm {vaneaton16}. Cerraron aeropuertos y hubo daños en el campo {vaneaton16}.',
        en: 'The ash crossed the Andes. In Junín de los Andes, in Argentina, about 150 km away, residents reported at least 3 cm {vaneaton16}. Airports closed and farmland was damaged {vaneaton16}.' },
    ], charts: [{
      title: { es: 'Las dos explosiones, en rayos', en: 'The two explosions, in lightning' },
      note: { es: 'Rayos que contó una red mundial de antenas.', en: 'Strokes counted by a worldwide network of antennas.' },
      domain: [0, 1200], ticks: [0, 250, 500, 750, 1000].map((at) => ({ at, text: { es: at === 1000 ? '1.000' : String(at), en: at === 1000 ? '1,000' : String(at) } })),
      rows: [
        { name: { es: '22 de abril, 1 hora y media {vaneaton16}', en: '22 April, 1 hour and a half {vaneaton16}' }, from: 0, to: 93, value: { es: '93', en: '93' } },
        { name: { es: '23 de abril, 6 horas {vaneaton16}', en: '23 April, 6 hours {vaneaton16}' }, from: 0, to: 1016, value: { es: '1.016', en: '1,016' }, strong: true },
      ] }] },
    { id: 'people', h: { es: 'Qué pasó con la gente', en: 'What happened to people' }, p: [
      { es: 'Se evacuó a unas 6.500 personas en 20 km a la redonda {vaneaton16,dussaillant16}. A los cuatro días los vecinos pudieron entrar de día a Ensenada a sacar la ceniza de los techos {hayes19}. Eso evita que se caigan.',
        en: 'About 6,500 people were evacuated within 20 km {vaneaton16,dussaillant16}. After four days residents were allowed into Ensenada during the day to clear ash from their roofs {hayes19}. That keeps them from falling in.' },
      { es: 'Si te toca: sacá la ceniza antes de que llueva, de a poco y sin subirte a un techo que cruje. Usá barbijo y antiparras. Y alejate de los ríos que bajan del volcán, aunque ya no haya erupción.',
        en: 'If it happens to you: clear the ash before it rains, a little at a time, and do not climb onto a roof that creaks. Wear a mask and goggles. And stay away from rivers that come down from the volcano, even once the eruption is over.' },
      { es: 'El río Blanco Este siguió cambiando mucho después. En menos de un año el agua cortó hasta 20 m en los depósitos cerca del volcán. Más abajo dejó hasta 5 m de material y tapó una central hidroeléctrica de dos pisos {russell18}.',
        en: 'The Blanco Este river kept changing long afterwards. In less than a year the water cut up to 20 m into the deposits near the volcano. Farther down it left up to 5 m of material and buried a two-storey hydroelectric plant {russell18}.' },
    ], charts: [{
      title: { es: 'Cuánta ceniza hizo falta para dañar', en: 'How much ash it took to do damage' },
      note: { es: 'Centímetros de ceniza.', en: 'Centimetres of ash.' },
      domain: [0, 64], ticks: [0, 20, 40, 60].map((at) => ({ at, text: { es: String(at), en: String(at) } })),
      rows: [
        { name: { es: 'Primeras casas derrumbadas {hayes19}', en: 'First houses to collapse {hayes19}' }, from: 10, to: 15, value: { es: '10 a 15', en: '10 to 15' }, strong: true },
        { name: { es: 'La mayoría de los derrumbes {hayes19}', en: 'Most of the collapses {hayes19}' }, from: 15, to: 30, value: { es: '15 a 30', en: '15 to 30' }, strong: true },
        { name: { es: 'Lo que cayó en Ensenada y cerca {hayes19}', en: 'What fell in and near Ensenada {hayes19}' }, from: 30, to: 60, value: { es: '30 a 60', en: '30 to 60' } },
      ] }] },
    { id: 'sky', h: { es: 'Llegó hasta el agujero de ozono', en: 'It reached the ozone hole' }, p: [
      { es: 'Casi todo el gas de azufre, unas 600.000 toneladas de dióxido de azufre, entró directo en la estratosfera, la capa que está por encima de las nubes comunes {baray25}. Ahí se convirtió en gotitas que ayudan a destruir ozono.',
        en: 'Almost all the sulphur gas, about 600,000 tonnes of sulphur dioxide, went straight into the stratosphere, the layer above ordinary clouds {baray25}. There it turned into tiny droplets that help to destroy ozone.' },
      { es: 'En octubre de 2015 el agujero de ozono de la Antártida tuvo un tamaño récord para ese mes. Un modelo calcula que el Calbuco lo agrandó unos 4,5 millones de km² {ivy17}.',
        en: 'In October 2015 the Antarctic ozone hole reached a record size for that month. One model calculates that Calbuco made it about 4.5 million km² larger {ivy17}.' },
    ] },
    { id: 'past', h: { es: 'Un volcán que se cayó dos veces', en: 'A volcano that fell twice' }, p: [
      { es: 'Tiene entre 100.000 y 300.000 años, según el estudio {sanchez24,morgado19}. En ese tiempo se le cayó un costado dos veces, hace unos 17.500 y unos 9.000 años {sanchez24}. Otro trabajo habla de una caída hace unos 14.000 años, que movió 2 o 3 km³ de roca hacia el nor-noroeste {romero16}. El cono de hoy creció dentro del hueco.',
        en: 'It is between 100,000 and 300,000 years old, depending on the study {sanchez24,morgado19}. In that time one side of it fell away twice, about 17,500 and about 9,000 years ago {sanchez24}. Another paper describes one fall about 14,000 years ago, which moved 2 or 3 km³ of rock to the north-northwest {romero16}. Today’s cone grew inside the hollow.' },
      { es: 'Los alerces, árboles que viven miles de años, guardan memoria. En la madera de sus anillos quedan marcas químicas de las erupciones. Con ellas se encontraron 11 que no figuraban en ningún registro, desde 1514 {bertin21}.',
        en: 'Alerces, trees that live for thousands of years, keep a memory. The wood of their rings holds chemical marks of the eruptions. With them scientists found 11 that were in no record, going back to 1514 {bertin21}.' },
    ] },
  ],
  eruptions: [
    { date: { es: '1893–1895', en: '1893–1895' }, what: { es: 'La más grande que se conoce por escrito, con unos 0,54 km³ de ceniza {sanchez24}.', en: 'The largest in the written record, with about 0.54 km³ of ash {sanchez24}.' } },
    { date: { es: '1917', en: '1917' }, what: { es: 'Ceniza hacia el este, lava y ríos de barro al nordeste {sanchez24}.', en: 'Ash to the east, lava and mudflows to the northeast {sanchez24}.' } },
    { date: { es: 'Ene. 1929', en: 'Jan 1929' }, what: { es: 'Nubes ardientes en el lado nordeste {sanchez24}.', en: 'Searing clouds on the northeast side {sanchez24}.' } },
    { date: { es: '1961', en: '1961' }, what: { es: 'Columna de unos 12 km, dos coladas de lava y ríos de barro {sanchez24}.', en: 'A column about 12 km high, two lava flows and mudflows {sanchez24}.' } },
    { date: { es: 'Ago. 1972', en: 'Aug 1972' }, what: { es: 'Emisión corta de ceniza {sanchez24}.', en: 'A short emission of ash {sanchez24}.' } },
    { date: { es: '22–23 abr. 2015', en: '22–23 Apr 2015' }, what: { es: 'Dos explosiones grandes en unas 13 horas {vaneaton16}.', en: 'Two large explosions in about 13 hours {vaneaton16}.' } },
    { date: { es: '30 abr. 2015', en: '30 Apr 2015' }, what: { es: 'Una tercera, más chica y sobre todo de vapor {vaneaton16}.', en: 'A third one, smaller and mostly steam {vaneaton16}.' } },
  ],
};
