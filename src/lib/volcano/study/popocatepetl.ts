import type { VolcanoStudyData } from './types';
import { POPOCATEPETL_REFS } from './popocatepetlRefs';

/*
 * Popocatépetl por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * Un volcán abierto: suelta mucho más gas que lava, y el domo del cráter sube y se hunde.
 */
const CRATER = { cut: 0, plumeKm: 0.5, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const POPOCATEPETL: VolcanoStudyData = {
  num: 341090, dataUrl: '/data/volcano/popocatepetl', model: 'popocatepetl', imageDate: '2025-04-10', refs: POPOCATEPETL_REFS,
  intro: {
    es: 'Más de 20 millones de personas viven a menos de 100 km de este volcán, activo desde diciembre de 1994. En el fondo del cráter, tapones de lava se forman, se hunden y a veces estallan. Este bloque de 16 × 16 km usa su relieve real, sin exagerar la altura. Recorré las etapas para ver por qué pasa.',
    en: 'More than 20 million people live within 100 km of this volcano, which has been active since December 1994. On the crater floor, plugs of lava form, sink and sometimes explode. This 16 × 16 km block uses its real relief, with no vertical exaggeration. Step through the stages to see why it happens.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [6.0, 10.4, 11.6], target: [0, 4.2, 0.1], cut: 8, night: 0, pulse: 0.2, lake: 4.99, plumeKm: 0.9, plume: 0.4, ash: 0, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el norte. Es un cono empinado de unos 5.450 m, con un cráter ovalado de 600 por 800 m {reyna17}. Adentro hay otro pozo más chico, de unos 350 m de ancho y 150 de profundidad a fines de 2019 {valade23}. El relieve y la foto satelital son datos medidos. El pozo interior está tallado con las medidas publicadas, porque el relieve disponible no lo muestra.',
        en: 'You are looking from the north. It is a steep cone about 5,450 m high, with an oval crater 600 by 800 m across {reyna17}. Inside it is a smaller pit, about 350 m wide and 150 m deep in late 2019 {valade23}. The relief and the satellite photo are measured data. The inner pit is carved from the published measurements, because the available relief does not show it.',
      },
    },
    {
      id: 'deep', kind: 'inferred', cam: [5, -1.0, 35], target: [0, -5.2, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.2, lake: 4.99, plumeKm: 0.9, plume: 0.35, ash: 0, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: 'De dónde viene el magma', en: 'Where the magma comes from' },
      text: {
        es: 'Los cristales de las lavas indican dos depósitos conectados: uno más caliente abajo, a más de 1.000 °C, y otro más frío y espeso arriba, a unos 970 °C {mangler20}. Otros estudios ubican intrusiones a unos 6 km de profundidad {boulesteix22}. No son cavernas llenas de lava, sino zonas con cristales y algo de líquido. Las formas son un dibujo.',
        en: 'Crystals in the lavas point to two connected stores: a hotter one below, above 1,000 °C, and a cooler, thicker one above, at about 970 °C {mangler20}. Other studies place intrusions at a depth of about 6 km {boulesteix22}. They are not caverns full of lava but zones of crystals with some liquid. The shapes are drawn.',
      },
    },
    {
      id: 'breath', kind: 'inferred', cam: [2.2, 5.6, 7.8], target: [0, 4.0, 0], cut: 0, night: 0, pulse: 0.5, lake: 4.99, plumeKm: 1.4, plume: 0.6, ash: 0, fountKm: 0.03, fount: 0, swell: 0.05,
      name: { es: 'Un volcán que respira', en: 'A volcano that breathes' },
      text: {
        es: 'Más del 95 % del tiempo solo larga gas, sin lava ni ceniza, en pulsos de unos 5 minutos {campion18}. Para juntar tanto gas tiene que llegar mucho magma: unas 45 veces más del que sale. Sube, pierde el gas, se vuelve más pesado y baja por el mismo conducto {valade23}. En el corte, lo claro sube por el centro y lo oscuro baja por los bordes. El conducto está dibujado más ancho: se calculan solo 8 a 15 m de radio {valade23}.',
        en: 'More than 95 % of the time it only releases gas, with no lava or ash, in pulses about 5 minutes apart {campion18}. That much gas requires a lot of magma: about 45 times more than comes out. It rises, loses its gas, becomes denser and sinks down the same conduit {valade23}. In the cut, the bright part rises in the centre and the dark part sinks along the edges. The conduit is drawn wider than it is: its radius is estimated at only 8 to 15 m {valade23}.',
      },
    },
    {
      id: 'dome', kind: 'inferred', cam: [0.26, 5.44, 0.78], target: [0, 5.03, 0], ...CRATER, night: 0.25, pulse: 0.8, lake: 5.045, lakeFrom: 4.985, plume: 0.14,
      name: { es: 'Crece un domo', en: 'A dome grows' },
      text: {
        es: 'Cuando la columna de magma llega al cráter, la lava es tan espesa que no corre: se aplasta como un panqueque. Estos domos miden entre 45 y 270 m de ancho y se forman en horas o días {valade23}. Hubo unos 80 entre 1996 y 2018 {pozzo24}. Acá el crecimiento está acelerado, y el espesor, exagerado: los bordes suelen medir entre 3 y 6 m {valade23}.',
        en: 'When the magma column reaches the crater, the lava is so thick that it does not run: it flattens like a pancake. These domes are 45 to 270 m wide and form within hours or days {valade23}. There were about 80 between 1996 and 2018 {pozzo24}. Growth is sped up here and the thickness is exaggerated: the edges are usually 3 to 6 m high {valade23}.',
      },
    },
    {
      id: 'sink', kind: 'inferred', cam: [-0.30, 5.44, 0.74], target: [0, 5.02, 0], ...CRATER, night: 0.25, pulse: 0.55, lake: 5.012, lakeFrom: 5.045, plume: 0.08,
      name: { es: 'El domo se hunde', en: 'The dome sinks' },
      text: {
        es: 'En unos dos días el domo empieza a bajar, y puede hundirse de 30 a 60 m en un mes. El centro cae como un pistón y se abren grietas en anillo {valade23}. Es la columna de magma que pierde gas y retrocede. Al compactarse, se cierran los poros por donde escapaba el gas {campion18,valade23}. Queda una tapa.',
        en: 'Within about two days the dome starts to drop, and it can sink 30 to 60 m in a month. The centre falls like a piston and ring-shaped cracks open {valade23}. This is the magma column losing gas and drawing back. As it compacts, the pores that let the gas escape close up {campion18,valade23}. What remains is a lid.',
      },
    },
    {
      id: 'blast', kind: 'schematic', cam: [3.4, 7.2, 5.6], target: [0, 6.0, 0], cut: 8, night: 0.8, pulse: 0.55, lake: 5.0, plumeKm: 3.2, plume: 1, ash: 1, fountKm: 1.5, fount: 0.9, swell: 0, burst: 23,
      name: { es: 'La tapa estalla', en: 'The lid explodes' },
      text: {
        es: 'Antes de las explosiones más fuertes, la salida de gas cae de golpe: queda atrapado debajo del domo {campion18}. Cuando la presión gana, la tapa vuela en pedazos. El 30 de abril de 1996 los bloques incandescentes de una explosión mataron a cinco montañistas que bajaban del cráter {reyna17}. En junio de 2019 la ceniza llegó a 9 km sobre el cráter {pozzo24}. El tamaño y la frecuencia de lo que ves son un dibujo.',
        en: 'Before the strongest explosions the gas output drops suddenly: it is trapped beneath the dome {campion18}. When the pressure wins, the lid is blown to pieces. On 30 April 1996 glowing blocks from an explosion killed five climbers on their way down from the crater {reyna17}. In June 2019 ash rose 9 km above the crater {pozzo24}. The size and frequency of what you see are drawn.',
      },
    },
    {
      id: 'y2001', kind: 'schematic', cam: [-6.4, 8.6, 12.4], target: [-1.0, 4.5, 1.6], fit: 1.05, cut: 8, night: 0.05, pulse: 0.8, lake: 5.03, plumeKm: 6.5, plume: 0.9, ash: 1, fountKm: 0.2, fount: 0.2, swell: 0, ice: 0.62, flow: 'ash', flowKm: 4.5,
      name: { es: '22 de enero de 2001', en: '22 January 2001' },
      text: {
        es: 'Hubo una columna de 8 km {caballero14} y nubes ardientes que bajaron unos 4,5 km y pasaron sobre el glaciar {reyna17}. El agua del hielo y la pómez formaron un lahar, un río de barro que recorrió 14 km y se frenó en las afueras de Santiago Xalitzintla {julio07}. El glaciar ya se achicaba: tenía 0,43 km² en 1996 y 0,20 un mes después de la erupción {julio07}. Su contorno y el ancho de las nubes son un dibujo.',
        en: 'There was a column 8 km high {caballero14}, and searing clouds that ran down about 4.5 km and crossed the glacier {reyna17}. Meltwater and pumice formed a lahar, a river of mud that travelled 14 km and stopped at the edge of Santiago Xalitzintla {julio07}. The glacier was already shrinking: it covered 0.43 km² in 1996 and 0.20 a month after the eruption {julio07}. Its outline and the width of the clouds are drawn.',
      },
    },
    {
      id: 'plinian', kind: 'schematic', cam: [15, 19, 52], target: [-3, 14.6, 0], fit: 1.1, cut: 8, night: 0.1, pulse: 1, lake: 5.06, plumeKm: 25, plume: 1, ash: 1, fountKm: 0.5, fount: 0.3, swell: 0, ashfall: 0.55,
      name: { es: 'Las erupciones gigantes', en: 'The giant eruptions' },
      text: {
        es: 'Lo de hoy es la versión chica. Cada 1.000 a 3.000 años el volcán tuvo una erupción enorme, y la última fue entre los años 675 y 1095. Cayó pómez y los lahares inundaron pueblos, entre ellos Cholula {siebe96}. La altura de la columna es un dibujo: sirve para comparar con las etapas anteriores.',
        en: 'What happens today is the small version. Every 1,000 to 3,000 years the volcano had an enormous eruption, and the last one came between the years 675 and 1095. Pumice fell and lahars flooded towns, Cholula among them {siebe96}. The height of the column is drawn: it is there to compare with the earlier stages.',
      },
    },
  ],
  marks: [
    { at: [0.42, 5.4, 0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Borde del cráter', en: 'Crater rim' } },
    { at: [1.25, -0.6, 0.3], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Magma más frío y espeso · unos 6 km', en: 'Cooler, thicker magma · about 6 km' } },
    { at: [2.5, -10.6, 0.3], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Magma más caliente, desde abajo', en: 'Hotter magma, from below' } },
    { at: [-5.0, -0.6, 0], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Rocas más viejas que el volcán', en: 'Rocks older than the volcano' } },
    { at: [-4.2, 3.0, 0], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Volcanes anteriores', en: 'Earlier volcanoes' } },
    { at: [0.02, 4.3, 0], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Sube con gas, baja sin gas', en: 'Rises with gas, sinks without' } },
    { at: [-1.0, 3.33, 0], side: 'l', kind: 'schematic', stages: [2], text: { es: 'Restos del derrumbe de hace 23.500 años', en: 'Debris of the collapse 23,500 years ago' } },
    { at: [0.05, 5.055, 0], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Domo de lava', en: 'Lava dome' } },
    { at: [-0.2, 5.13, 0], side: 'l', kind: 'measured', stages: [3, 4], text: { es: 'Piso del cráter · unos 5.120 m', en: 'Crater floor · about 5,120 m' } },
    { at: [0.0, 4.985, 0], side: 'r', kind: 'inferred', stages: [4], text: { es: 'El centro baja como un pistón', en: 'The centre drops like a piston' } },
    { at: [0.25, 4.95, 0.75], side: 'r', kind: 'schematic', stages: [6], text: { es: 'Glaciar en 2001', en: 'Glacier in 2001' } },
    { at: [-4.1, 3.05, 6.4], side: 'l', kind: 'measured', stages: [6], text: { es: 'Hacia Santiago Xalitzintla', en: 'To Santiago Xalitzintla' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve (modelo Copernicus de 30 m) y la imagen satelital (Sentinel-2, abril de 2025). El tamaño del cráter, del pozo interior, de los domos y del glaciar sale de trabajos publicados.',
      en: 'The relief (Copernicus 30 m model) and the satellite image (Sentinel-2, April 2025). The size of the crater, the inner pit, the domes and the glacier comes from published studies.' } },
    { kind: 'inferred', text: {
      es: 'Los depósitos de magma, el magma que sube y baja por el conducto, y el cierre de los poros antes de una explosión. Se deducen de cristales, gases, sismos e imágenes de radar: nadie los vio directamente.',
      en: 'The magma stores, the magma rising and sinking in the conduit, and the closing of pores before an explosion. They are deduced from crystals, gases, earthquakes and radar images: nobody has seen them directly.' } },
    { kind: 'schematic', text: {
      es: 'La forma de los depósitos y los diques, las rocas de abajo del volcán, el espesor de las capas, el espesor del domo, el contorno del glaciar, el tamaño de la explosión, la altura de la columna gigante, y el ancho y la velocidad de las nubes ardientes. No es un mapa de peligro.',
      en: 'The shape of the stores and dikes, the rocks under the volcano, the thickness of the layers, the thickness of the dome, the outline of the glacier, the size of the explosion, the height of the giant column, and the width and speed of the searing clouds. This is not a hazard map.' } },
  ],
  sections: [
    { id: 'why', h: { es: 'Por qué hay un volcán ahí', en: 'Why there is a volcano there' }, p: [
      { es: 'La placa de Cocos se hunde bajo México. Debajo del Popocatépetl está a unos 80 km de profundidad, y desde ahí cae casi a pique {mangler20}. Los fluidos que suelta esa placa ayudan a fundir la roca de encima, y ese magma alimenta una faja de volcanes que cruza el país de este a oeste.',
        en: 'The Cocos plate sinks beneath Mexico. Under Popocatépetl it lies about 80 km deep, and from there it plunges almost straight down {mangler20}. Fluids released by that plate help melt the rock above it, and that magma feeds a belt of volcanoes that crosses the country from east to west.' },
      { es: 'Está a unos 60 km de la Ciudad de México y a 45 de Puebla. Pocos volcanes activos tienen a tanta gente cerca {reyna17}.',
        en: 'It is about 60 km from Mexico City and 45 km from Puebla. Few active volcanoes have so many people nearby {reyna17}.' },
    ] },
    { id: 'growth', h: { es: 'Un volcán sobre los restos de otros', en: 'A volcano on the remains of others' }, p: [
      { es: 'El cono de hoy es joven. Está armado sobre al menos dos volcanes anteriores, que empezaron a crecer hace unos 330.000 años y terminaron derrumbándose: Nexpayantla y Ventorrillo {mangler20}.',
        en: 'Today’s cone is young. It is built on at least two earlier volcanoes, which began to grow about 330,000 years ago and ended up collapsing: Nexpayantla and Ventorrillo {mangler20}.' },
      { es: 'El último derrumbe fue hace unos 23.500 años. Al caer el flanco sudoeste, el magma quedó destapado de golpe y salió de costado, como en el Monte Santa Helena en 1980. Esa explosión cubrió unos 338 km² y llegó a 25 km del cráter {lira24}.',
        en: 'The last collapse was about 23,500 years ago. When the southwest flank fell, the magma was suddenly uncovered and burst out sideways, as at Mount St. Helens in 1980. That blast covered about 338 km² and reached 25 km from the crater {lira24}.' },
      { es: 'También sale lava por los costados. Después de una erupción gigante, entre los años 350 y 50 antes de Cristo, un campo de lava de 4,2 km³ siguió creciendo durante unos 35 años {ramirez22}.',
        en: 'Lava also comes out of the sides. After a giant eruption between 350 and 50 BC, a lava field of 4.2 km³ kept growing for about 35 years {ramirez22}.' },
    ] },
    { id: 'magma', h: { es: 'Qué lo despierta', en: 'What wakes it up' }, p: [
      { es: 'Los cristales guardan un registro del magma nuevo que entra desde abajo. Antes de las erupciones con coladas, esas entradas empezaron entre 9 y 13 años antes. Antes de las explosivas, entre 15 y 100. En las más grandes hubo una pausa de cerca de un año justo antes {mangler22}.',
        en: 'Crystals keep a record of fresh magma arriving from below. Before eruptions with lava flows, those arrivals began 9 to 13 years earlier. Before explosive ones, 15 to 100. In the largest there was a pause of about a year right before {mangler22}.' },
      { es: 'Los sismos grandes también parecen influir. Después de algunos la actividad cambió, y el pico de domos llegó poco más de un año más tarde {boulesteix22}. El terremoto de magnitud 7,1 de septiembre de 2017 además soltó laderas enteras: cerca de un millón de m³ que terminaron en flujos de barro de hasta 7,7 km {coviello21}.',
        en: 'Large earthquakes also seem to play a part. After some of them the activity changed, and the peak in domes came a little over a year later {boulesteix22}. The magnitude 7.1 earthquake of September 2017 also shook loose whole slopes: about a million m³ that ended up in mudflows as long as 7.7 km {coviello21}.' },
      { es: 'La profundidad exacta del magma sigue en discusión. La presión que registran los cristales tiene un error grande {mangler20}. Una imagen hecha con ondas sísmicas, de la que solo encontramos el resumen de un congreso, muestra dos cuerpos de roca más rígida: uno dentro de la montaña y otro entre 4 y 7 km bajo el nivel del mar, unidos por un tubo angosto {esquivel24}.',
        en: 'The exact depth of the magma is still debated. The pressure recorded by the crystals has a large error {mangler20}. An image made with seismic waves, for which we only found a conference abstract, shows two bodies of stiffer rock: one inside the mountain and another 4 to 7 km below sea level, joined by a narrow pipe {esquivel24}.' },
    ] },
    { id: 'gas', h: { es: 'Mucho gas y muy poca lava', en: 'A lot of gas and very little lava' }, p: [
      { es: 'Es uno de los volcanes que más gas suelta. Entre 1994 y 2017 promedió unas 4.800 toneladas de dióxido de azufre por día {campion18}. Llegó a 12.800 en mayo de 2012 y bajó a unas 500 en 2020 {valade23}.',
        en: 'It is one of the volcanoes that release the most gas. From 1994 to 2017 it averaged about 4,800 tonnes of sulphur dioxide a day {campion18}. It reached 12,800 in May 2012 and fell to about 500 in 2020 {valade23}.' },
      { es: 'Con esa cuenta, tienen que llegar unos 2,5 m³ de magma por segundo, pero salen solo 0,06 {valade23}. El resto suelta el gas y se queda abajo. Por eso el cráter no se llena: al contrario, el pozo interior se hizo más hondo entre 2012 y 2019 {valade23}.',
        en: 'By that reckoning about 2.5 m³ of magma must arrive per second, but only 0.06 comes out {valade23}. The rest gives up its gas and stays below. That is why the crater does not fill up: on the contrary, the inner pit grew deeper between 2012 and 2019 {valade23}.' },
    ], charts: [{
      title: { es: 'Dióxido de azufre que sale por día', en: 'Sulphur dioxide released per day' },
      note: { es: 'Toneladas por día. Son promedios y momentos distintos, medidos con métodos distintos.', en: 'Tonnes per day. These are different averages and moments, measured with different methods.' },
      domain: [0, 16000], ticks: ([[0, '0', '0'], [4000, '4.000', '4,000'], [8000, '8.000', '8,000'], [12000, '12.000', '12,000']] as [number, string, string][]).map(([at, es, en]) => ({ at, text: { es, en } })),
      rows: [
        { name: { es: 'Promedio de 1994 a 2017 {campion18}', en: 'Average, 1994 to 2017 {campion18}' }, from: 0, to: 4800, value: { es: '4.800', en: '4,800' }, strong: true },
        { name: { es: 'Mayo de 2012 {valade23}', en: 'May 2012 {valade23}' }, from: 0, to: 12800, value: { es: '12.800', en: '12,800' } },
        { name: { es: 'Promedio de 2013 a 2016 {campion18}', en: 'Average, 2013 to 2016 {campion18}' }, from: 0, to: 3900, value: { es: '3.900', en: '3,900' } },
        { name: { es: '2020 {valade23}', en: '2020 {valade23}' }, from: 0, to: 500, value: { es: '500', en: '500' } },
      ] }] },
    { id: 'watch', h: { es: '¿Se puede avisar antes?', en: 'Can it be predicted?' }, p: [
      { es: 'A veces. El campo magnético cambia un poco entre 6 y 30 días antes de que aparezca un domo {pozzo24}. En 2023 y 2024 esos cambios se vieron unos dos meses antes de las grandes emisiones de ceniza, según un resumen de congreso {pozzo26}. Pero un estudio de los sismos de fines de 2002 y principios de 2003 no encontró una señal confiable antes de las explosiones {quezada13}.',
        en: 'Sometimes. The magnetic field changes slightly 6 to 30 days before a dome appears {pozzo24}. In 2023 and 2024 those changes were seen about two months before the large ash emissions, according to a conference abstract {pozzo26}. But a study of the earthquakes of late 2002 and early 2003 found no reliable signal before the explosions {quezada13}.' },
      { es: 'Para avisar a la gente, México usa un semáforo: verde, amarillo y rojo. En diciembre de 2000 se evacuaron los pueblos a menos de 13 km {reyna17}. El color vigente es el que publica el Centro Nacional de Prevención de Desastres (Cenapred).',
        en: 'To warn the public, Mexico uses a traffic light: green, yellow and red. In December 2000 the towns within 13 km were evacuated {reyna17}. The current colour is whatever the National Centre for Disaster Prevention (Cenapred) publishes.' },
    ] },
    { id: 'big', h: { es: 'Las erupciones que preocupan', en: 'The eruptions that worry people' }, p: [
      { es: 'Las erupciones gigantes son raras, pero se repiten. Se conocen tres en los últimos 5.200 años, y afectaron a pueblos que ya vivían ahí {siebe96}. En cambio, lo que se registró desde el año 1500 son 19 episodios chicos o moderados {reyna17}.',
        en: 'Giant eruptions are rare, but they recur. Three are known in the past 5,200 years, and they affected people already living there {siebe96}. By contrast, what has been recorded since 1500 is 19 small or moderate episodes {reyna17}.' },
    ], charts: [{
      title: { es: 'Las tres últimas erupciones gigantes', en: 'The last three giant eruptions' },
      note: { es: 'Cada barra es el margen de la fecha, no lo que duró. Los años negativos son antes de Cristo.', en: 'Each bar is the uncertainty of the date, not how long it lasted. Negative years are BC.' },
      domain: [-3500, 2100], ticks: [-3000, -2000, -1000, 0, 1000, 2000].map((at) => ({ at, text: { es: String(at), en: String(at) } })),
      rows: [
        { name: { es: 'Primera {siebe96}', en: 'First {siebe96}' }, from: -3195, to: -2830, value: { es: '3195 a 2830 a. C.', en: '3195 to 2830 BC' } },
        { name: { es: 'Segunda {siebe96}', en: 'Second {siebe96}' }, from: -800, to: -215, value: { es: '800 a 215 a. C.', en: '800 to 215 BC' } },
        { name: { es: 'Tercera {siebe96}', en: 'Third {siebe96}' }, from: 675, to: 1095, value: { es: '675 a 1095', en: '675 to 1095' }, strong: true },
        { name: { es: 'Empieza la actividad actual {reyna17}', en: 'Current activity begins {reyna17}' }, from: 1994, value: { es: '1994', en: '1994' } },
      ] }] },
    { id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' }, p: [
      { es: 'Sigue activo después de más de 30 años. En 2023 la ceniza cerró dos días los aeropuertos de Ciudad de México y Puebla. En 2025 y 2026 hubo domos chicos y menos ceniza {pozzo26}.',
        en: 'It is still active after more than 30 years. In 2023 ash closed the Mexico City and Puebla airports for two days. In 2025 and 2026 there were small domes and less ash {pozzo26}.' },
    ] },
    { id: 'open', h: { es: 'Lo que todavía no se sabe', en: 'What is still unknown' }, p: [
      { es: 'No se sabe cuánto va a durar. Los episodios anteriores duraron entre 8 y 36 años, y ni su duración ni las pausas entre ellos siguen un patrón que sirva para calcular el próximo {reyna17}. Tampoco está claro qué señal permitiría distinguir a tiempo una erupción gigante de una de las muchas chicas.',
        en: 'Nobody knows how long it will last. Earlier episodes lasted between 8 and 36 years, and neither their length nor the pauses between them follow a pattern that would help work out the next one {reyna17}. Nor is it clear which signal would tell a giant eruption from one of the many small ones in time.' },
    ] },
  ],
  eruptions: [
    { date: { es: '675 – 1095', en: '675 – 1095' }, what: { es: 'Última erupción gigante, con pómez y lahares que inundaron Cholula {siebe96}.', en: 'Last giant eruption, with pumice and lahars that flooded Cholula {siebe96}.' } },
    { date: { es: '1919 – 1927', en: '1919 – 1927' }, what: { es: 'Domos y explosiones, parecido a lo de hoy. El piso del cráter subió casi 100 m {reyna17}.', en: 'Domes and explosions, much like today. The crater floor rose almost 100 m {reyna17}.' } },
    { date: { es: '21 dic. 1994', en: '21 Dec 1994' }, what: { es: 'Se reactiva después de casi 70 años. Se evacúa a unas 25.000 personas {reyna17}.', en: 'It reawakens after almost 70 years. About 25,000 people are evacuated {reyna17}.' } },
    { date: { es: '30 abr. 1996', en: '30 Apr 1996' }, what: { es: 'Una explosión mata a cinco montañistas {reyna17}.', en: 'An explosion kills five climbers {reyna17}.' } },
    { date: { es: '30 jun. 1997', en: '30 Jun 1997' }, what: { es: 'Columna de 13 km y ceniza en la Ciudad de México. El aeropuerto cierra 12 horas {reyna17}.', en: 'Column of 13 km and ash in Mexico City. The airport closes for 12 hours {reyna17}.' } },
    { date: { es: 'Dic. 2000', en: 'Dec 2000' }, what: { es: 'Alerta roja y evacuación en un radio de 13 km {reyna17}.', en: 'Red alert and evacuation within 13 km {reyna17}.' } },
    { date: { es: '22 ene. 2001', en: '22 Jan 2001' }, what: { es: 'Nubes ardientes sobre el glaciar y un lahar de 14 km {reyna17,julio07}.', en: 'Searing clouds over the glacier and a 14 km lahar {reyna17,julio07}.' } },
    { date: { es: 'Mar. – jul. 2019', en: 'Mar – Jul 2019' }, what: { es: 'Meses de explosiones repentinas, sin domo a la vista. La ceniza llega a 9 km sobre el cráter {pozzo24}.', en: 'Months of sudden explosions, with no dome in sight. Ash rises 9 km above the crater {pozzo24}.' } },
    { date: { es: '1994 – hoy', en: '1994 – today' }, what: { es: 'Unos 90 domos y 110 emisiones de ceniza con columnas de 3 a 13 km {nieto24}.', en: 'About 90 domes and 110 ash emissions with columns 3 to 13 km high {nieto24}.' } },
  ],
};
