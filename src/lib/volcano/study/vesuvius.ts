import type { VolcanoStudyData } from './types';
import { VESUVIUS_REFS } from './vesuviusRefs';

/*
 * Vesubio por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * Un volcán dentro de otro: la montaña vieja se hundió en cuatro erupciones grandes y adentro creció un cono nuevo, hoy tapado.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const VESUVIUS: VolcanoStudyData = {
  num: 211020, dataUrl: '/data/volcano/vesuvius', model: 'vesuvius', imageDate: '2023-07-21', refs: VESUVIUS_REFS,
  intro: {
    es: 'Es el volcán que enterró Pompeya y Herculano en el año 79. No entra en erupción desde 1944, y hoy unas 700.000 personas viven en la zona que habría que evacuar. Este bloque de 16 × 16 km usa su relieve real, sin exagerar la altura. Recorré las etapas para ver cómo se armó y por qué está callado.',
    en: 'This is the volcano that buried Pompeii and Herculaneum in the year 79. It has not erupted since 1944, and today about 700,000 people live in the area that would have to be evacuated. This 16 × 16 km block uses its real relief, with no vertical exaggeration. Step through the stages to see how it was built and why it is quiet.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [10.4, 6.2, 5.4], target: [0.3, 0.55, 0.2], fit: 1.25, cut: 8, night: 0, pulse: 0, lake: -2.6, ...QUIET, epoch: 2,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el oeste, con el mar a la derecha. Son dos volcanes en uno. El cono del medio es el Vesubio, de 1.281 m {ricco21}. La cresta curva de atrás, a la izquierda, es el monte Somma: lo que queda de una montaña más vieja y más alta. Las ciudades llegan hasta la ladera. El relieve y la foto satelital son datos medidos.',
        en: 'You are looking from the west, with the sea on the right. It is two volcanoes in one. The cone in the middle is Vesuvius, 1,281 m high {ricco21}. The curved ridge behind it, on the left, is Mount Somma: what is left of an older, taller mountain. Towns climb right up the slopes. The relief and the satellite photo are measured data.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.0, -1.0, 27], target: [0, -4.7, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.1, lake: -2.6, ...QUIET, swell: 0.02, epoch: 2,
      name: { es: 'Qué hay abajo', en: 'What lies beneath' },
      text: {
        es: 'A unos 8 km de profundidad las ondas de los sismos se frenan en una capa de al menos 400 km²: es la señal de una zona con magma, más ancha que este bloque {auger01}. Las lavas indican otra parada a unos 3 o 4 km {balcone16}, pero las imágenes sísmicas no ven ahí ningún depósito chico {delpezzo13}. Por eso la de arriba está dibujada tenue. La montaña se apoya en calizas, que empiezan a unos 2 km {ricco21}. Las formas son un dibujo.',
        en: 'About 8 km down, earthquake waves slow in a layer of at least 400 km²: the sign of a zone containing magma, wider than this block {auger01}. The lavas point to another stop at about 3 or 4 km {balcone16}, but seismic images see no small store there {delpezzo13}. That is why the upper one is drawn faintly. The mountain rests on limestone, which starts about 2 km down {ricco21}. The shapes are drawn.',
      },
    },
    {
      id: 'caldera', kind: 'schematic', cam: [3.4, 4.0, 10.6], target: [0.1, 0.55, 0], fit: 1.35, cut: 0, night: 0, pulse: 0.15, lake: -2.6, ...QUIET, epoch: 1, epochFrom: 0,
      name: { es: 'La montaña vieja se hunde', en: 'The old mountain sinks' },
      text: {
        es: 'El Somma tenía la cima entre 1.600 y 1.900 m, unos 500 m al norte del cráter actual {cioni99}. No voló por el aire: se vació por dentro y se hundió. Pasó en cuatro erupciones grandes, desde hace 18.300 años hasta la del año 79 {cioni99}. El pozo que queda se llama caldera. Acá esas cuatro caídas se ven en una sola. La montaña vieja y el pozo son una reconstrucción nuestra a partir de esos datos.',
        en: 'Somma’s summit stood at 1,600 to 1,900 m, about 500 m north of the present crater {cioni99}. It was not blown away: it emptied from within and sank. This happened in four large eruptions, from 18,300 years ago to the one in 79 {cioni99}. The hollow left behind is called a caldera. Here those four collapses are shown as one. The old mountain and the hollow are our own reconstruction from those data.',
      },
    },
    {
      id: 'column', kind: 'schematic', cam: [20, 15, 47], target: [-3, 14.0, -2], fit: 1.1, cut: 8, night: 0.05, pulse: 1, lake: 0.5, plumeKm: 26, plume: 1, ash: 0.75, fountKm: 0.5, fount: 0.3, swell: 0, epoch: 1, ashfall: 0.25, from: [0, 0.6, 0],
      name: { es: 'Año 79: la columna', en: 'Year 79: the column' },
      text: {
        es: 'Cerca de la una de la tarde apareció una nube enorme. Creció de 14 a 26 km de alto, y después llegó a 32 {giaco03}. El viento la llevó hacia Pompeya. Ahí cayeron piedras livianas, la pómez, a unos 15 cm por hora, y en seis horas empezaron a ceder los techos {giaco03}. No se conoce la forma exacta que tenía la montaña ese día: usamos la de después.',
        en: 'Around one in the afternoon a huge cloud appeared. It grew from 14 to 26 km high, and later reached 32 {giaco03}. The wind carried it towards Pompeii. Light stones called pumice fell there at about 15 cm an hour, and within six hours roofs began to give way {giaco03}. The exact shape of the mountain on that day is not known: we use the shape it had afterwards.',
      },
    },
    {
      id: 'currents', kind: 'schematic', cam: [11.5, 7.6, -12.5], target: [0.4, 0.6, -1.2], fit: 1.3, cut: 8, night: 0.35, pulse: 1, lake: 0.5, plumeKm: 9, plume: 1, ash: 1, fountKm: 0.5, fount: 0.35, swell: 0, epoch: 1, ashfall: 0.55, from: [0, 0.6, 0], flow: 'ash', flowSet: 'ad79', flowKm: 9.5,
      name: { es: 'Las nubes que mataron', en: 'The clouds that killed' },
      text: {
        es: 'Ahora mirás desde el sudoeste, desde el mar. Cuando la columna ya no pudo sostenerse, se cayó. Nubes de ceniza y gas caliente corrieron pegadas al suelo y destruyeron todo hasta 10 o 15 km {giaco03}. Herculano, más cerca, quedó enterrada por las primeras {dellino21}. A Pompeya, a unos 10 km, una llegó ya débil, pero la envolvió unos 17 minutos: suficiente para que respirar esa ceniza fuera mortal {dellino21}. El camino y el ancho de las nubes son un dibujo.',
        en: 'Now you are looking from the southwest, from the sea. When the column could no longer hold itself up, it fell. Clouds of ash and hot gas raced along the ground and destroyed everything within 10 to 15 km {giaco03}. Herculaneum, which was closer, was buried by the first ones {dellino21}. One was already weak when it reached Pompeii, about 10 km away, but it shrouded the town for about 17 minutes: long enough for breathing that ash to be deadly {dellino21}. The path and width of the clouds are drawn.',
      },
    },
    {
      id: 'cone', kind: 'schematic', cam: [2.6, 3.5, 8.6], target: [0, 0.55, 0], fit: 1.35, cut: 0, night: 0.12, pulse: 0.6, lake: 0.95, lakeFrom: 0.45, plumeKm: 0.9, plume: 0.35, ash: 0.6, fountKm: 0.25, fount: 0.35, swell: 0, epoch: 2, epochFrom: 1, from: [0, 1.0, 0],
      name: { es: 'Crece el cono nuevo', en: 'The new cone grows' },
      text: {
        es: 'Dentro del pozo empezó a apilarse otra montaña: el cono que hoy llamamos Vesubio. Entre 1631 y 1944 estuvo casi siempre activo, con pausas de siete años como mucho {scandone13}. No solo crecía: las erupciones más violentas vaciaban el conducto y le hundían la punta. En 1906 se perdieron así unos 80 millones de m³ {scandone13}. El principio es una reconstrucción, el final es medido y el camino está simplificado.',
        en: 'Inside the hollow another mountain began to pile up: the cone we now call Vesuvius. Between 1631 and 1944 it was almost constantly active, with pauses of seven years at most {scandone13}. It did not only grow: the most violent eruptions drained the conduit and made its tip cave in. In 1906 about 80 million m³ were lost that way {scandone13}. The start is a reconstruction, the end is measured and the path between them is simplified.',
      },
    },
    {
      id: 'y1944', kind: 'schematic', cam: [6.4, 4.6, 7.6], target: [1.3, 0.75, 0.7], fit: 1.3, cut: 8, night: 0.72, pulse: 0.8, lake: 1.0, plumeKm: 2.4, plume: 0.8, ash: 0.85, fountKm: 0.7, fount: 0.8, swell: 0, epoch: 2, from: [0, 1.08, 0], flow: 'lava', flowSet: 'y1944', flowKm: 5.3,
      name: { es: 'Marzo de 1944', en: 'March 1944' },
      text: {
        es: 'Es la última erupción hasta hoy, en plena guerra. La lava corrió por el valle que separa los dos volcanes y bajó hasta San Sebastiano {ricco21}. Avanzaba entre 50 y 300 metros por hora, y cubrió buena parte de ese pueblo y de Massa di Somma {natale26}. Después hubo ocho fuentes de lava, y al final una columna de ceniza de más de 10 km {pappalardo14}. Acá se ve la primera parte, acelerada. Las ciudades de la foto son las de ahora.',
        en: 'This is the most recent eruption, in the middle of the war. Lava ran along the valley between the two volcanoes and down to San Sebastiano {ricco21}. It advanced 50 to 300 metres an hour and covered much of that town and of Massa di Somma {natale26}. Then came eight lava fountains, and finally an ash column more than 10 km high {pappalardo14}. This shows the first part, sped up. The towns in the photo are today’s.',
      },
    },
    {
      id: 'sealed', kind: 'inferred', cam: [1.6, 1.6, 12.5], target: [0, -1.0, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.15, lake: -2.6, ...QUIET, plume: 0.06, plumeKm: 0.25, swell: 0.02, epoch: 2, from: [0, 1.06, 0],
      name: { es: 'Tapado', en: 'Sealed' },
      text: {
        es: 'Desde 1944 el conducto está cerrado con lava sólida, y es la pausa más larga desde 1631 {scandone13}. Lo que queda activo es agua: vapor y gases a más de 400 °C, entre 1,5 y 4 km de profundidad, manchan la roca de amarillo y naranja en el corte {delpezzo13}. A la superficie llegan a menos de 100 °C {ricco21}. Hay más de 100 sismos chicos por año {dauria13}. El tapón está dibujado más ancho para que se vea.',
        en: 'Since 1944 the conduit has been closed by solid lava, the longest pause since 1631 {scandone13}. What remains active is water: steam and gases above 400 °C, 1.5 to 4 km down, stain the rock yellow and orange in the cut {delpezzo13}. They reach the surface below 100 °C {ricco21}. There are more than 100 small earthquakes a year {dauria13}. The plug is drawn wider so that it can be seen.',
      },
    },
  ],
  marks: [
    { at: [0, 1.29, 0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Vesubio · 1.281 m', en: 'Vesuvius · 1,281 m' } },
    { at: [0.1, 1.1, 1.72], side: 'l', kind: 'measured', stages: [0, 6], text: { es: 'Monte Somma', en: 'Mount Somma' } },
    { at: [6.5, 0.04, -1.75], side: 'r', kind: 'measured', stages: [0, 4], text: { es: 'Herculano', en: 'Herculaneum' } },
    { at: [-4.95, 0.05, -7.9], side: 'r', kind: 'measured', stages: [4], text: { es: 'Pompeya, en el borde', en: 'Pompeii, at the edge' } },
    { at: [2.9, -7.8, 0.2], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Zona con magma · unos 8 km', en: 'Zone with magma · about 8 km' } },
    { at: [0.95, -3.1, 0.2], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Parada intermedia, en discusión', en: 'Middle stop, still debated' } },
    { at: [-4.6, -3.2, 0], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Calizas', en: 'Limestone' } },
    { at: [1.95, -0.1, 0], side: 'r', kind: 'schematic', stages: [2], text: { es: 'El centro baja por fallas en anillo', en: 'The centre drops along ring faults' } },
    { at: [-0.9, 0.42, 0], side: 'l', kind: 'schematic', stages: [2], text: { es: 'Restos de la montaña caída', en: 'Remains of the fallen mountain' } },
    { at: [-0.75, 0.75, 0], side: 'l', kind: 'schematic', stages: [5], text: { es: 'Cono nuevo: escoria y lava', en: 'New cone: cinders and lava' } },
    { at: [2.3, 0.72, 0], side: 'r', kind: 'schematic', stages: [5], text: { es: 'Montaña vieja', en: 'Old mountain' } },
    { at: [4.75, 0.14, 2.25], side: 'r', kind: 'measured', stages: [6], text: { es: 'San Sebastiano', en: 'San Sebastiano' } },
    { at: [0.02, 0.3, 0], side: 'r', kind: 'inferred', stages: [7], text: { es: 'Tapón de lava sólida', en: 'Plug of solid lava' } },
    { at: [-0.9, -1.6, 0], side: 'l', kind: 'inferred', stages: [7], text: { es: 'Vapor y gases calientes', en: 'Hot steam and gases' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve de hoy (modelo Copernicus de 30 m) y la imagen satelital (Sentinel-2, julio de 2023). La profundidad de la caliza sale de una perforación y de estudios sísmicos.',
      en: 'Today’s relief (Copernicus 30 m model) and the satellite image (Sentinel-2, July 2023). The depth of the limestone comes from a borehole and seismic studies.' } },
    { kind: 'inferred', text: {
      es: 'Las zonas con magma, el conducto tapado y las aguas calientes. Se deducen de ondas sísmicas, gases y minerales de las lavas: nadie los vio directamente.',
      en: 'The zones with magma, the sealed conduit and the hot water. They are deduced from seismic waves, gases and minerals in the lavas: nobody has seen them directly.' } },
    { kind: 'schematic', text: {
      es: 'La montaña vieja y la caldera, que reconstruimos a partir de la altura y la posición publicadas de la cima y de la pared norte que se conserva. También la forma de los depósitos de magma, las fallas, el espesor de las capas, el paisaje sin ciudades, y el camino y el ancho de las nubes ardientes y la lava. No es un mapa de peligro.',
      en: 'The old mountain and the caldera, which we reconstructed from the published height and position of the summit and from the north wall that survives. Also the shape of the magma stores, the faults, the thickness of the layers, the landscape without towns, and the path and width of the searing clouds and the lava. This is not a hazard map.' } },
  ],
  sections: [
    { id: 'two', h: { es: 'Un volcán dentro de otro', en: 'One volcano inside another' }, p: [
      { es: 'El Somma empezó a formarse hace unos 39.000 años. Al principio casi solo largaba coladas de lava. Desde hace unos 22.000 se volvió explosivo {dellino25}.',
        en: 'Somma began to form about 39,000 years ago. At first it mostly poured out lava flows. From about 22,000 years ago it became explosive {dellino25}.' },
      { es: 'Cada erupción grande vació parte del magma de abajo y el techo se vino abajo. Las cuatro caídas dejaron una caldera compuesta, con un pozo dentro de otro {cioni99}. La pared norte sigue en pie y es la cresta del monte Somma. Hacia el oeste el borde quedó roto y bajo {tadini21}.',
        en: 'Each large eruption emptied part of the magma below and the roof came down. The four collapses left a composite caldera, one hollow inside another {cioni99}. The north wall is still standing and forms the ridge of Mount Somma. To the west the rim was left broken and low {tadini21}.' },
    ] },
    { id: 'magma', h: { es: 'El magma, cada vez menos profundo', en: 'Magma stored at ever shallower depths' }, p: [
      { es: 'Los minerales de cada erupción guardan la presión a la que estaba el magma, y de ahí sale su profundidad. A lo largo de 20.000 años el depósito que alimentó cada erupción estuvo cada vez más arriba: de unos 16 km a unos 3 {doronzo23}.',
        en: 'The minerals from each eruption record the pressure the magma was under, and that gives its depth. Over 20,000 years the store that fed each eruption was higher and higher up: from about 16 km to about 3 {doronzo23}.' },
      { es: 'También cambió el tiempo de espera. Antes de dos de las erupciones antiguas el magma estuvo guardado unos 5.000 años. Antes de las de los años 79 y 472, unos 1.000 {wotzlaw22}.',
        en: 'The waiting time changed too. Before two of the ancient eruptions the magma was stored for about 5,000 years. Before those of 79 and 472, about 1,000 {wotzlaw22}.' },
    ], charts: [{
      title: { es: 'Profundidad del magma antes de cada erupción', en: 'Depth of the magma before each eruption' },
      note: { es: 'Kilómetros, valores aproximados. Se calculan a partir de los minerales y los gases atrapados en ellos.', en: 'Kilometres, approximate values. They are worked out from the minerals and the gases trapped in them.' },
      domain: [0, 20], ticks: [0, 4, 8, 12, 16].map((at) => ({ at, text: { es: String(at), en: String(at) } })),
      rows: [
        { name: { es: 'Hace unos 18.500 años {doronzo23}', en: 'About 18,500 years ago {doronzo23}' }, from: 0, to: 16, value: { es: '16', en: '16' } },
        { name: { es: 'Año 79 {doronzo23}', en: 'Year 79 {doronzo23}' }, from: 0, to: 7.5, value: { es: '7,5', en: '7.5' }, strong: true },
        { name: { es: '1944 {doronzo23}', en: '1944 {doronzo23}' }, from: 0, to: 3, value: { es: '3', en: '3' } },
      ] }] },
    { id: 'before79', h: { es: '¿Hubo avisos antes del año 79?', en: 'Were there warnings before 79?' }, p: [
      { es: 'Sí, pero en ese momento nadie podía entenderlos. En el año 62 un terremoto de magnitud calculada en 5,1 dañó la zona {doronzo23}.',
        en: 'Yes, but nobody at the time could have understood them. In the year 62 an earthquake with an estimated magnitude of 5.1 damaged the area {doronzo23}.' },
      { es: 'Un estudio calcula que el depósito, a unos 7,5 km, pasó de 1,1 a 4,4 km³ en unos 300 años. Al crecer levantó el suelo unos 2 m en Pompeya y 2,5 en Herculano. El mismo trabajo avisa que cuánto se levanta el suelo no alcanza para saber qué tan grande va a ser la erupción {doronzo23}.',
        en: 'One study calculates that the store, at a depth of about 7.5 km, grew from 1.1 to 4.4 km³ in about 300 years. As it grew it lifted the ground about 2 m in Pompeii and 2.5 in Herculaneum. The same work warns that how much the ground rises is not enough to tell how big the eruption will be {doronzo23}.' },
    ] },
    { id: 'pompeii', h: { es: 'Qué pasó en Pompeya', en: 'What happened in Pompeii' }, p: [
      { es: 'Fueron dos etapas. En la primera, larga, llovió pómez hasta juntar unos 3 m. En la segunda, de unas pocas horas, llegaron las nubes ardientes {giaco03}.',
        en: 'There were two phases. In the first, a long one, pumice rained down until it was about 3 m deep. In the second, which lasted a few hours, the searing clouds arrived {giaco03}.' },
      { es: 'En los dos tercios de la ciudad ya excavados aparecieron 1.044 víctimas: 394 en la capa de pómez y 650 en la de las nubes {giaco03}.',
        en: 'In the two thirds of the town excavated so far, 1,044 victims have been found: 394 in the pumice layer and 650 in the layer left by the clouds {giaco03}.' },
      { es: 'De qué murieron sigue en discusión. Unos estudios dicen que por asfixia, porque los cuerpos no muestran golpes ni quemaduras {giaco03,dellino21}. Otro sostiene que los mató el calor, de al menos 250 °C {mastro10}. Las capas que dejaron las nubes en toda la zona se depositaron entre 180 y 380 °C {cioni04}.',
        en: 'What killed them is still debated. Some studies say suffocation, because the bodies show no blows or burns {giaco03,dellino21}. Another argues that it was heat, of at least 250 °C {mastro10}. The layers the clouds left across the whole area settled at between 180 and 380 °C {cioni04}.' },
      { es: 'Tampoco hay acuerdo en la fecha. La tradicional es el 24 y 25 de agosto {giaco03}, pero trabajos más nuevos la ponen el 24 y 25 de octubre {dellino21}.',
        en: 'There is no agreement on the date either. The traditional one is 24 and 25 August {giaco03}, but more recent work puts it on 24 and 25 October {dellino21}.' },
    ], charts: [{
      title: { es: 'Dónde aparecieron las víctimas en Pompeya', en: 'Where the victims were found in Pompeii' },
      note: { es: 'Personas halladas en la parte excavada, unos dos tercios de la ciudad.', en: 'People found in the excavated part, about two thirds of the town.' },
      domain: [0, 850], ticks: [0, 200, 400, 600, 800].map((at) => ({ at, text: { es: String(at), en: String(at) } })),
      rows: [
        { name: { es: 'En la lluvia de pómez {giaco03}', en: 'In the pumice fall {giaco03}' }, from: 0, to: 394, value: { es: '394', en: '394' } },
        { name: { es: 'En las nubes ardientes {giaco03}', en: 'In the searing clouds {giaco03}' }, from: 0, to: 650, value: { es: '650', en: '650' }, strong: true },
      ] }] },
    { id: 'y1944', h: { es: '1944: diez días', en: '1944: ten days' }, p: [
      { es: 'Empezó el 18 de marzo con lava tranquila. Entre el 21 y el 22 hubo ocho fuentes de lava seguidas, y del 22 al 23 vino lo más fuerte, con ceniza que llegó hasta Albania. El 29 ya había terminado {pappalardo14}.',
        en: 'It began on 18 March with quiet lava. From the 21st to the 22nd there were eight lava fountains in a row, and the strongest part came on the 22nd and 23rd, with ash that reached Albania. By the 29th it was over {pappalardo14}.' },
      { es: 'Además, el material recién caído y todavía caliente se desmoronó por las laderas del cono en avalanchas de hasta unos 3 millones de m³, que llegaron a 1 o 1,5 km {natale26}. Al final la punta se hundió y dejó el cráter que se ve hoy: faltaron unos 25 millones de m³ {scandone13}.',
        en: 'In addition, freshly fallen material that was still hot crumbled down the sides of the cone in avalanches of up to about 3 million m³, which travelled 1 to 1.5 km {natale26}. In the end the tip caved in and left the crater seen today: about 25 million m³ were gone {scandone13}.' },
    ] },
    { id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' }, p: [
      { es: 'Tranquilo. El suelo baja de a poco, los sismos son débiles y no hay señales de magma subiendo {ricco21}. El episodio más movido fue en 1999, con más de 600 sismos en el año {dauria13} y uno de magnitud 3,6, el mayor desde 1944. Los gases del cráter cambiaron durante los tres años siguientes {caliro11}.',
        en: 'Calm. The ground is slowly sinking, the earthquakes are weak and there is no sign of rising magma {ricco21}. The liveliest episode was in 1999, with more than 600 earthquakes in the year {dauria13} and one of magnitude 3.6, the largest since 1944. The crater gases changed over the next three years {caliro11}.' },
      { es: 'Italia definió una zona roja que se evacuaría entera antes de una erupción. Viven ahí unas 700.000 personas. Un cálculo publicado da cerca de 34 % de probabilidad de una erupción, del tamaño que sea, en los próximos 50 años {dellino25}.',
        en: 'Italy has defined a red zone that would be fully evacuated before an eruption. About 700,000 people live there. One published estimate gives a chance of about 34 % of an eruption, of whatever size, in the next 50 years {dellino25}.' },
    ] },
    { id: 'open', h: { es: 'Lo que todavía no se sabe', en: 'What is still unknown' }, p: [
      { es: 'Nadie midió nunca con instrumentos modernos cómo se despierta este volcán, porque lleva callado desde antes de que existieran {ricco21}. Se espera que el magma tenga que romper roca a unos 3 a 5 km antes de subir, y que eso dé sismos {scandone13}. No se sabe con cuánta anticipación, ni si la próxima se va a parecer a la de 1944, a la de 1631 o a la del año 79.',
        en: 'Nobody has ever measured with modern instruments how this volcano wakes up, because it has been quiet since before they existed {ricco21}. The magma is expected to have to break rock some 3 to 5 km down before rising, and that should cause earthquakes {scandone13}. It is not known how far in advance, nor whether the next eruption will resemble that of 1944, that of 1631 or that of 79.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Hace 18.300 años', en: '18,300 years ago' }, what: { es: 'Primera de las cuatro erupciones que hundieron la montaña vieja {cioni99}.', en: 'First of the four eruptions that sank the old mountain {cioni99}.' } },
    { date: { es: 'Hace unos 8.900 años', en: 'About 8,900 years ago' }, what: { es: 'Erupción de Mercato, otra de las grandes {dellino25}.', en: 'Mercato eruption, another of the large ones {dellino25}.' } },
    { date: { es: 'Cerca de 1995 a. C.', en: 'About 1995 BC' }, what: { es: 'Erupción de Avellino, en la Edad del Bronce {sevink11}.', en: 'Avellino eruption, in the Bronze Age {sevink11}.' } },
    { date: { es: 'Año 79', en: 'Year 79' }, what: { es: 'Entierra Pompeya y Herculano {giaco03,dellino21}.', en: 'Buries Pompeii and Herculaneum {giaco03,dellino21}.' } },
    { date: { es: 'Año 472', en: 'Year 472' }, what: { es: 'Erupción de Pollena, explosiva pero más chica que la del 79 {balcone16,dellino25}.', en: 'Pollena eruption, explosive but smaller than that of 79 {balcone16,dellino25}.' } },
    { date: { es: 'Dic. 1631', en: 'Dec 1631' }, what: { es: 'Despierta después de siglos y mata a más de 4.000 personas {gasparini98,scandone13}.', en: 'It wakes after centuries and kills more than 4,000 people {gasparini98,scandone13}.' } },
    { date: { es: '1906', en: '1906' }, what: { es: 'La más violenta del siglo XX {ricco21}. La punta del cono se hunde {scandone13}.', en: 'The most violent of the 20th century {ricco21}. The tip of the cone caves in {scandone13}.' } },
    { date: { es: '18 – 29 mar. 1944', en: '18 – 29 Mar 1944' }, what: { es: 'La última hasta hoy: lava sobre dos pueblos y una columna de más de 10 km {pappalardo14}.', en: 'The most recent: lava over two towns and a column more than 10 km high {pappalardo14}.' } },
  ],
};
