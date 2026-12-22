import type { VolcanoStudyData } from './types';
import { FUEGO_REFS } from './fuegoRefs';

/*
 * Volcán de Fuego por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: lo que mató no fue lo que salía del cráter ese mediodía, sino material de erupciones viejas que estaba mal apoyado y se cayó cuando todo parecía calmarse.
 */
const QUIET = { plumeKm: 0.5, plume: 0.12, ash: 0.1, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const FUEGO: VolcanoStudyData = {
  num: 342090, dataUrl: '/data/volcano/fuego', model: 'fuego', imageDate: '2019-03-26', refs: FUEGO_REFS,
  intro: {
    es: 'Hace erupción casi todos los días desde hace décadas. El 3 de junio de 2018 una nube de ceniza y rocas calientes bajó por una barranca, se desbordó y enterró un pueblo. Este bloque de 16 × 16 km usa su relieve real, sin exagerar la altura.',
    en: 'It has erupted almost daily for decades. On 3 June 2018 a cloud of ash and hot rock ran down a ravine, spilled over and buried a village. This 16 × 16 km block uses its real relief, with no vertical exaggeration.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-11.4, 8.6, -15.2], target: [-1.9, 1.2, -2.6], fit: 1.3, cut: 8, night: 0, pulse: 0.2, lake: 3.72, ...QUIET, grow: 1, from: [0, 3.76, 0],
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el sudeste. Mide unos 3.763 m {naismith19}. Las franjas grises son barrancas llenas de material volcánico. La más ancha es Las Lajas, la de 2018. Atrás asoma el volcán Acatenango, su vecino. La foto es de unos meses después del desastre. El relieve se midió antes.',
        en: 'You are looking from the southeast. It is about 3,763 m high {naismith19}. The grey strips are ravines full of volcanic material. The widest is Las Lajas, the one of 2018. Behind it rises Acatenango volcano, its neighbour. The photo was taken some months after the disaster. The relief was measured before it.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.2, 0.4, 25], target: [0, -2.9, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.35, lake: 3.72, ...QUIET, swell: 0.02, grow: 0, from: [0, 3.76, 0],
      name: { es: 'Qué hay abajo', en: 'What lies beneath' },
      text: {
        es: 'En la erupción de 1974 el magma venía de unos 10 km de profundidad, y tardó apenas entre 8 y 12 minutos en subir {newcombe20}. Lo cuentan cristales que no llegaron a perder su agua. Cerca de la cima hay otra pieza: una grieta inclinada a unos 300 m bajo el cráter, donde el gas junta presión antes de cada explosión {lyons11}.',
        en: 'In the 1974 eruption the magma came from about 10 km down, and took only 8 to 12 minutes to rise {newcombe20}. Crystals that had no time to lose their water tell us so. Near the summit there is another piece: a tilted crack about 300 m below the crater, where gas builds up pressure before each explosion {lyons11}.',
      },
    },
    {
      id: 'daily', kind: 'schematic', cam: [-3.0, 4.5, -4.6], target: [0, 3.65, 0], fit: 1.3, cut: 8, night: 0.6, pulse: 0.6, lake: 3.74, plumeKm: 1.1, plume: 0.65, ash: 0.6, fountKm: 0.22, fount: 0.65, swell: 0, burst: 7, grow: 0, from: [0, 3.76, 0],
      name: { es: 'Un día común', en: 'An ordinary day' },
      text: {
        es: 'La lava de arriba se enfría y hace de tapón. El gas empuja hasta que lo rompe, y vuelta a empezar {lyons11,brill18}. En enero de 2012, con cielo limpio, se veían entre 6 y 10 estallidos por hora {brill18}. En el modelo van mucho más seguidos. Vivir al lado de algo así todos los días acostumbra a la gente, y ese es parte del problema.',
        en: 'The lava at the top cools and acts as a plug. Gas pushes until it breaks it, and it starts all over again {lyons11,brill18}. In January 2012, under clear skies, there were 6 to 10 bursts an hour {brill18}. In the model they come much faster. Living next to this every day makes it feel normal, and that is part of the problem.',
      },
    },
    {
      id: 'load', kind: 'schematic', cam: [-4.4, 5.2, -4.8], target: [-0.5, 3.15, -0.5], fit: 1.3, cut: 8, night: 0.45, pulse: 0.85, lake: 3.76, plumeKm: 2.6, plume: 0.75, ash: 0.6, fountKm: 0.35, fount: 0.9, swell: 0, grow: 0, from: [0, 3.76, 0], flow: 'lava', flowSet: 'lava', flowKm: 2.4,
      name: { es: '2015 a 2018: la carga', en: '2015 to 2018: the load' },
      text: {
        es: 'Desde 2015 las erupciones fuertes se hicieron casi mensuales {naismith24}. Cada una tiraba lava, piedras y ceniza cerca de la cima. Parte quedó apoyada en un hueco de la ladera sudeste, arriba de Las Lajas {charbonnier23}. Es la franja oscura del modelo. Se sabe dónde estaba, pero no su forma: eso es un dibujo.',
        en: 'From 2015 strong eruptions became almost monthly {naismith24}. Each one threw lava, stones and ash near the summit. Some of it came to rest in a hollow on the southeast slope, above Las Lajas {charbonnier23}. It is the dark strip in the model. We know where it was, but not its shape: that part is drawn.',
      },
    },
    {
      id: 'noon', kind: 'schematic', cam: [-15, 11, -34], target: [0, 8.8, 0], fit: 1.1, cut: 8, night: 0.05, pulse: 1, lake: 3.78, plumeKm: 13.5, plume: 1, ash: 0.75, fountKm: 0.5, fount: 0.35, swell: 0, grow: 0, ashfall: 0.25, from: [0, 3.76, 0], flow: 'ash', flowSet: 'seca', flowKm: 5,
      name: { es: '3 de junio, 13:10', en: '3 June, 13:10' },
      text: {
        es: 'Empezó a la madrugada. A las 10 ya bajaban nubes ardientes por el oeste y el sur {charbonnier23}. A las 13:10 llegó lo más fuerte, con una columna de entre 16 y 19 km {charbonnier23}. Después aflojó. Parecía que lo peor había pasado.',
        en: 'It began before dawn. By 10 o’clock searing clouds were already running down the west and the south {charbonnier23}. The strongest moment came at 13:10, with a column 16 to 19 km high {charbonnier23}. Then it eased. The worst seemed to be over.',
      },
    },
    {
      id: 'collapse', kind: 'schematic', cam: [-13.6, 6.4, -13.0], target: [-3.2, 1.3, -3.6], fit: 1.35, cut: 8, night: 0.1, pulse: 0.6, lake: 3.74, plumeKm: 4, plume: 0.8, ash: 0.8, fountKm: 0.2, fount: 0.2, swell: 0, grow: 1, growFrom: 0, ashfall: 0.45, from: [0, 3.76, 0], flow: 'ash', flowSet: 'ash', flowKm: 11.5,
      name: { es: '15:05: se cae la carga', en: '15:05: the load gives way' },
      text: {
        es: 'La carga se desprendió en varias tandas {charbonnier23}. A las 15:09 la primera nube golpeó el puente de la ruta {charbonnier23}. La barranca se fue llenando y la siguiente ya no cupo: se desbordó hacia San Miguel Los Lotes, abajo de todo en el modelo {charbonnier23}. En 11 minutos todo había cambiado.',
        en: 'The load came away in several batches {charbonnier23}. At 15:09 the first cloud struck the road bridge {charbonnier23}. The ravine kept filling up and the next one no longer fitted: it spilled over towards San Miguel Los Lotes, at the very bottom of the model {charbonnier23}. In 11 minutes everything had changed.',
      },
    },
    {
      id: 'lahars', kind: 'schematic', cam: [-8.4, 8.0, -15.0], target: [-1.2, 1.2, -2.6], fit: 1.3, cut: 8, night: 0.2, pulse: 0.3, lake: 3.72, plumeKm: 1.6, plume: 0.5, ash: 0.3, fountKm: 0.08, fount: 0.1, swell: 0, grow: 1, ashfall: 0.3, from: [0, 3.76, 0], flow: 'mud', flowSet: 'lahar', flowKm: 12,
      name: { es: 'Después: ríos de barro', en: 'Afterwards: rivers of mud' },
      text: {
        es: 'Junio es época de lluvias. El agua levantó la ceniza fresca y bajó como barro con piedras por Las Lajas, Honda y Seca {charbonnier23}. No hace falta otra erupción: alcanza con una tormenta. Los caminos están calculados con el relieve anterior a 2018; el ancho es un dibujo.',
        en: 'June is the rainy season. Water picked up the fresh ash and ran down as mud and stones along Las Lajas, Honda and Seca {charbonnier23}. It does not take another eruption: a storm is enough. The paths are worked out from the relief before 2018; the width is drawn.',
      },
    },
  ],
  marks: [
    { at: [-5.7, 1.05, -7.4], side: 'r', kind: 'measured', stages: [0, 5], text: { es: 'San Miguel Los Lotes', en: 'San Miguel Los Lotes' } },
    { at: [-2.9, 1.9, -3.0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Barranca Las Lajas', en: 'Las Lajas ravine' } },
    { at: [-0.55, 4.0, 3.0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Acatenango', en: 'Acatenango' } },
    { at: [1.8, -5.8, 0.2], side: 'r', kind: 'inferred', stages: [1], text: { es: 'De acá venía el magma de 1974', en: 'The 1974 magma came from here' } },
    { at: [0.32, 3.38, 0.05], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Grieta donde se junta el gas', en: 'Crack where gas builds up' } },
    { at: [-2.6, 1.55, 0], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Restos de La Meseta, el volcán anterior', en: 'Remains of La Meseta, the earlier volcano' } },
    { at: [-0.55, 3.35, -0.4], side: 'r', kind: 'schematic', stages: [3], text: { es: 'Material suelto, mal apoyado', en: 'Loose material, poorly supported' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve (modelo Copernicus de 30 m), anterior a 2018, y las imágenes satelitales (Sentinel-2): el sur es de marzo de 2019 y el norte, de julio de 2019. El último tramo de Las Lajas está copiado de esa foto.',
      en: 'The relief (Copernicus 30 m model), from before 2018, and the satellite images (Sentinel-2): the south is from March 2019 and the north from July 2019. The last stretch of Las Lajas is copied from that photo.' } },
    { kind: 'inferred', text: {
      es: 'La profundidad del magma, deducida de la erupción de 1974 {newcombe20}, y la grieta bajo la cima, deducida de los temblores que hace cada explosión {lyons11}.',
      en: 'The depth of the magma, deduced from the 1974 eruption {newcombe20}, and the crack under the summit, deduced from the tremors each explosion makes {lyons11}.' } },
    { kind: 'schematic', text: {
      es: 'La forma y el grosor de la carga de material suelto, los depósitos intermedios, las capas, el interior de La Meseta, los colores y el ancho de las nubes, la lava y el barro. No es un mapa de peligro.',
      en: 'The shape and thickness of the loose load, the intermediate stores, the layers, the inside of La Meseta, the colours, and the width of the clouds, the lava and the mud. This is not a hazard map.' } },
  ],
  sections: [
    { id: 'why', h: { es: 'Por qué fue tan lejos', en: 'Why it travelled so far' }, p: [
      { es: 'Los geólogos midieron a qué temperatura habían quedado los pedazos de roca. Solo el 6 % estaba muy caliente, a más de 590 °C. La mitad estaba a menos de 200 °C {risica22}. O sea: casi todo era material viejo, acumulado arriba en los dos o tres años anteriores {risica22}.',
        en: 'Geologists measured how hot the pieces of rock had been. Only 6 % were very hot, above 590 °C. Half were below 200 °C {risica22}. In other words, almost all of it was old material, piled up high on the volcano in the previous two or three years {risica22}.' },
      { es: 'Por eso el peor momento llegó cerca de una hora y media después del pico de la erupción {risica22}. La ladera, sacudida y recargada, cedió cuando la columna ya estaba bajando.',
        en: 'That is why the worst moment came about an hour and a half after the peak of the eruption {risica22}. The slope, shaken and overloaded, gave way when the column was already dying down.' },
      { es: 'En el camino la nube arrancó más material del suelo, y eso la hizo crecer y llegar más lejos {albino20}. Recorrió 12,2 km {risica22}. En Las Lajas quedaron entre 15 y 30 millones de m³ {charbonnier23}.',
        en: 'On its way the cloud tore up more material from the ground, which made it grow and travel farther {albino20}. It ran 12.2 km {risica22}. Between 15 and 30 million m³ were left in Las Lajas {charbonnier23}.' },
    ], charts: [{
      title: { es: 'Qué tan calientes estaban las rocas', en: 'How hot the rocks were' },
      note: { es: 'Porcentaje de los pedazos medidos. No suma 100: falta el resto que no entra en estos rangos.', en: 'Share of the pieces measured. It does not add up to 100: the rest falls outside these ranges.' },
      domain: [0, 64], ticks: [0, 20, 40, 60].map((at) => ({ at, text: { es: `${at} %`, en: `${at} %` } })),
      rows: [
        { name: { es: 'Menos de 200 °C: material viejo {risica22}', en: 'Below 200 °C: old material {risica22}' }, from: 0, to: 51, value: { es: '51 %', en: '51 %' }, strong: true },
        { name: { es: 'Entre 200 y 500 °C {risica22}', en: 'Between 200 and 500 °C {risica22}' }, from: 0, to: 39, value: { es: '39 %', en: '39 %' } },
        { name: { es: 'Más de 590 °C: recién salido {risica22}', en: 'Above 590 °C: freshly erupted {risica22}' }, from: 0, to: 6, value: { es: '6 %', en: '6 %' } },
      ] }] },
    { id: 'day', h: { es: 'El 3 de junio, hora por hora', en: '3 June, hour by hour' }, p: [
      { es: 'El primer boletín especial salió a las 6 de la mañana. Los Lotes quedó destruido alrededor de las 15:10. Hubo unas 9 horas en el medio {naismith24}.',
        en: 'The first special bulletin came out at 6 in the morning. Los Lotes was destroyed at around 15:10. There were about 9 hours in between {naismith24}.' },
      { es: 'A las 10:30 el club de golf La Reunión empezó a evacuar a su gente. A las 11 la oficina de emergencias decía en público que no hacía falta evacuar {naismith24}. Los pueblos recién salieron después de que la nube llegó a Los Lotes {naismith24}.',
        en: 'At 10:30 the La Reunión golf resort began to evacuate its people. At 11 the emergency office was saying publicly that there was no need to evacuate {naismith24}. The villages only left after the cloud had reached Los Lotes {naismith24}.' },
      { es: 'El número oficial es de 430 personas desaparecidas. Los sobrevivientes hablan de hasta 2.000, y hay acuerdo en que la cifra oficial se queda corta {charbonnier23}.',
        en: 'The official number is 430 people missing. Survivors speak of up to 2,000, and there is agreement that the official figure is too low {charbonnier23}.' },
    ], charts: [{
      title: { es: 'Cómo fue ese día', en: 'How that day went' },
      note: { es: 'Hora de Guatemala.', en: 'Guatemala time.' },
      domain: [2, 18], ticks: [3, 6, 9, 12, 15, 18].map((at) => ({ at, text: { es: `${at} h`, en: `${at}:00` } })),
      rows: [
        { name: { es: 'Más temblores {charbonnier23}', en: 'More tremors {charbonnier23}' }, from: 3, value: { es: '3:00', en: '3:00' } },
        { name: { es: 'Explosiones fuertes y primer boletín {charbonnier23,naismith24}', en: 'Strong explosions and first bulletin {charbonnier23,naismith24}' }, from: 6, value: { es: '6:00', en: '6:00' } },
        { name: { es: 'Lo más fuerte de la columna {charbonnier23}', en: 'The column at its strongest {charbonnier23}' }, from: 11.5, to: 13.5, value: { es: '11:30 a 13:30', en: '11:30 to 13:30' } },
        { name: { es: 'Las tres nubes que desbordaron Las Lajas {charbonnier23}', en: 'The three clouds that overflowed Las Lajas {charbonnier23}' }, from: 15, to: 15.5, value: { es: '15:00 a 15:30', en: '15:00 to 15:30' }, strong: true },
      ] }] },
    { id: 'leave', h: { es: 'Por qué cuesta tanto irse', en: 'Why it is so hard to leave' }, p: [
      { es: 'No es que la gente no sepa. Un estudio comparó varias erupciones y vio que entre decidir, avisar y salir se pasan horas. Al final muchos se van en el peor momento, cuando los caminos son más peligrosos {naismith24}.',
        en: 'It is not that people do not know. One study compared several eruptions and saw that deciding, warning and setting out take hours. In the end many leave at the worst moment, when the roads are most dangerous {naismith24}.' },
      { es: 'En algunos pueblos las mujeres contaron que el aviso oficial nunca llegó. También que suelen salir ellas primero, con los chicos y los mayores. Los hombres se quedan a cuidar la casa de los robos, dar de comer a los animales y sacar la ceniza del techo {bartel23}.',
        en: 'In some villages women said the official warning never arrived. They also said that they usually leave first, with the children and the elderly. The men stay behind to guard the house against theft, feed the animals and clear ash from the roof {bartel23}.' },
      { es: 'Si vivís cerca de un volcán así: conocé qué barrancas bajan hasta tu zona y por dónde salir sin cruzarlas. Y no te confíes cuando la columna se achica. Acá el golpe vino después.',
        en: 'If you live near a volcano like this: know which ravines run down to your area and how to get out without crossing them. And do not relax when the column shrinks. Here the blow came afterwards.' },
    ] },
    { id: 'past', h: { es: 'Una fila de volcanes', en: 'A row of volcanoes' }, p: [
      { es: 'Fuego es el más joven de una fila que va de norte a sur y empezó hace más de 200.000 años. La actividad se fue corriendo hacia el sur {vallance01}. Primero creció Acatenango, después La Meseta y al final Fuego, que pudo levantarse en unos 8.500 años {vallance01}.',
        en: 'Fuego is the youngest in a row that runs from north to south and began more than 200,000 years ago. Activity gradually shifted south {vallance01}. First Acatenango grew, then La Meseta and finally Fuego, which may have been built in about 8,500 years {vallance01}.' },
      { es: 'La Meseta perdió su lado este en un derrumbe, en algún momento entre hace 30.000 y 8.500 años. Bajaron más de 9 km³ de roca hacia el sur {naismith19}. Eso es unas 300 veces más que lo que quedó en Las Lajas en 2018.',
        en: 'La Meseta lost its eastern side in a collapse, some time between 30,000 and 8,500 years ago. More than 9 km³ of rock came down to the south {naismith19}. That is some 300 times more than what was left in Las Lajas in 2018.' },
    ] },
    { id: 'now', h: { es: 'Qué se espera', en: 'What to expect' }, p: [
      { es: 'Después de 2018 siguió activo. En marzo de 2022 se evacuó a 522 personas y en mayo de 2023, a unas 1.200 {naismith24}. Lo que hoy se acumula arriba puede volver a caerse. El peligro está en esos montones sueltos, además de en lo que sale del cráter {risica22}.',
        en: 'It has stayed active since 2018. In March 2022, 522 people were evacuated, and in May 2023 about 1,200 {naismith24}. What piles up there today can fall again. The danger lies in these loose heaps as well as in what comes out of the crater {risica22}.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Hace entre 30.000 y 8.500 años', en: 'Between 30,000 and 8,500 years ago' }, what: { es: 'Se derrumba el lado este de La Meseta, el volcán anterior {naismith19}.', en: 'The eastern side of La Meseta, the earlier volcano, collapses {naismith19}.' } },
    { date: { es: '1581, 1717, 1880 y 1932', en: '1581, 1717, 1880 and 1932' }, what: { es: 'Cuatro de las cinco erupciones más grandes desde que hay registros escritos {naismith19}.', en: 'Four of the five largest eruptions since written records began {naismith19}.' } },
    { date: { es: 'Octubre de 1974', en: 'October 1974' }, what: { es: 'La quinta: unos 0,2 km³ de ceniza y nubes ardientes de hasta 8 km {naismith19}.', en: 'The fifth: about 0.2 km³ of ash and searing clouds up to 8 km long {naismith19}.' } },
    { date: { es: 'Mayo de 1999', en: 'May 1999' }, what: { es: 'Vuelve a despertar después de dos décadas tranquilas. No paró más {naismith24,naismith19}.', en: 'It wakes again after two quiet decades. It has not stopped since {naismith24,naismith19}.' } },
    { date: { es: '2012', en: '2012' }, what: { es: 'Se evacúa a entre 5.000 y 10.000 personas del lado sudoeste {naismith24}.', en: 'Between 5,000 and 10,000 people are evacuated from the southwest side {naismith24}.' } },
    { date: { es: '2015 a 2017', en: '2015 to 2017' }, what: { es: '39 erupciones fuertes en tres años {naismith19}.', en: '39 strong eruptions in three years {naismith19}.' } },
    { date: { es: '3 de junio de 2018', en: '3 June 2018' }, what: { es: 'La nube ardiente que enterró San Miguel Los Lotes {charbonnier23}.', en: 'The searing cloud that buried San Miguel Los Lotes {charbonnier23}.' } },
  ],
};
