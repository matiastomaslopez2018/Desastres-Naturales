import type { VolcanoStudyData } from './types';
import { KILAUEA_REFS } from './kilaueaRefs';

/*
 * Kīlauea por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * Las profundidades se cuentan desde la superficie de la caldera, que está a 1,1 km: en el modelo, y = 1,1 − profundidad.
 */
const calm = { plumeKm: 0.5, plume: 0.25, ash: 0, fountKm: 0.03, fount: 0, swell: 0 }, vent: [number, number, number] = [0.86, 1.05, 0];

export const KILAUEA: VolcanoStudyData = {
  num: 332010, dataUrl: '/data/volcano/kilauea', model: 'kilauea', imageDate: '2026-04-01', refs: KILAUEA_REFS,
  intro: {
    es: 'En 2018 el piso de la cima de este volcán se hundió más de 500 metros mientras la lava salía a 40 km de ahí. Después el pozo se volvió a llenar, y hoy tira fuentes de lava cada tantos días o semanas. Este bloque de 16 × 16 km usa tres relieves medidos: antes del colapso, el pozo y abril de 2026. La altura no está exagerada.',
    en: 'In 2018 the summit floor of this volcano sank more than 500 metres while lava poured out 40 km away. The pit has since filled up again, and today it throws out lava fountains every few days or weeks. This 16 × 16 km block uses three measured surfaces: before the collapse, the pit, and April 2026. There is no vertical exaggeration.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [1.6, 6.6, 9.2], target: [0, 0.75, 0.2], cut: 8, night: 0, pulse: 0.1, lake: 0.9, ...calm, from: vent, epoch: 2, ventX: 0.86,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el norte. No parece una montaña: es un escudo, un volcán muy ancho y casi plano hecho de coladas finas {anderson24}. El hueco grande es la caldera, y adentro está el cráter Halemaʻumaʻu, con piso de lava nueva. El humo sale de las bocas activas. El relieve del cráter se midió el 23 de abril de 2026 y la foto satelital es del 1 de abril.',
        en: 'You are looking from the north. It does not look like a mountain: it is a shield, a very broad and nearly flat volcano made of thin lava flows {anderson24}. The large hollow is the caldera, and inside it is Halemaʻumaʻu crater, floored with new lava. The fume comes from the active vents. The crater relief was measured on 23 April 2026 and the satellite photo is from 1 April.',
      },
    },
    {
      id: 'inside', kind: 'schematic', cam: [2.6, 0.6, 24], target: [0, -4.3, 0], fit: 1.1, cut: 0, night: 0, pulse: 0.15, lake: 1.03, ...calm, from: vent, epoch: 2, ventX: 0.86,
      name: { es: 'El volcán entero', en: 'The whole volcano' },
      text: {
        es: 'La parte que se ve sobre el mar es la punta. El volcán sigue unos 8 km más abajo, hasta el viejo fondo del océano, y esa base es un plano por el que su lado sur se desliza hacia el mar {anderson24}, entre 8 y 10 cm por año en la costa {ellis26}. La rayita oscura de abajo es ese plano. Los tipos de roca son un esquema.',
        en: 'What shows above the sea is only the tip. The volcano goes on for about 8 km further down, to the old ocean floor, and that base is a plane along which its south side slides towards the sea {anderson24}, at 8 to 10 cm per year on the coast {ellis26}. The dark line near the bottom is that plane. The rock types are schematic.',
      },
    },
    {
      id: 'chambers', kind: 'inferred', cam: [1.0, 0.1, 12.6], target: [-0.7, -1.35, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.35, lake: 1.03, ...calm, swell: 0.05, from: vent, epoch: 2, ventX: 0.86,
      name: { es: 'Dos depósitos de magma', en: 'Two magma stores' },
      text: {
        es: 'Uno está a 1 o 2 km bajo el cráter. El otro, más al sur, entre 3 y 5 km {ellis26}; en el modelo se corrió hasta el corte. De ahí sale magma hacia el este por una franja con roca a medio fundir, la zona de rift, a unos 3 km {ellis26}. El de arriba se infla antes de cada erupción y se desinfla durante ella {flinders26,ellis26}. El latido está exagerado.',
        en: 'One lies 1 to 2 km below the crater. The other, further south, is 3 to 5 km down {ellis26}; in the model it has been moved to the cut. From there magma heads east along a belt of partly molten rock, the rift zone, about 3 km down {ellis26}. The upper one inflates before each eruption and deflates during it {flinders26,ellis26}. The pulsing is exaggerated.',
      },
    },
    {
      id: 'lake', kind: 'measured', cam: [-0.75, 2.15, 1.75], target: [0.1, 0.95, -0.05], cut: 8, night: 0.42, pulse: 0.55, lake: 1.0, plumeKm: 0.9, plume: 0.45, ash: 0, fountKm: 0.02, fount: 0.1, swell: 0, epoch: 0,
      name: { es: 'El lago de lava, 2008 a 2018', en: 'The lava lake, 2008 to 2018' },
      text: {
        es: 'Durante diez años hubo acá un lago de lava de unos 280 × 200 m {patrick21}. Funcionaba como un medidor: subía y bajaba con la presión del depósito de abajo {patrick21}. En abril de 2018 subió tanto que desbordó sobre el piso del cráter {patrick20}. El relieve de alrededor es medido; el pozo del lago está dibujado redondo, con el tamaño publicado.',
        en: 'For ten years there was a lava lake here, about 280 × 200 m {patrick21}. It worked like a gauge: it rose and fell with the pressure in the store below {patrick21}. In April 2018 it rose so high that it spilled over the crater floor {patrick20}. The surrounding relief is measured; the lake pit is drawn round, at the published size.',
      },
    },
    {
      id: 'collapse', kind: 'measured', cam: [-1.3, 2.7, 5.9], target: [-0.15, 0.25, 0], cut: 0, night: 0, pulse: 0.2, lake: 0.1, plumeKm: 1.6, plume: 0.5, ash: 0.85, fountKm: 0.03, fount: 0, swell: 0, from: [0.1, 0.72, 0], epoch: 1, epochFrom: 0,
      name: { es: '2018: el piso se hunde', en: '2018: the floor sinks' },
      text: {
        es: 'En mayo de 2018 el magma se fue hacia el este y salió a 40 km {patrick20}. Sin ese apoyo, el piso cayó de a golpes: 62 hundimientos de varios metros, cada uno con la fuerza de un sismo de magnitud 5 {ellis26}. En total bajó más de 500 m y dejó un hueco de unos 825 millones de m³ {anderson24}. El antes y el después son medidos; acá ves 14 golpes en vez de 62.',
        en: 'In May 2018 the magma moved off to the east and came out 40 km away {patrick20}. With that support gone, the floor dropped in jolts: 62 collapses of several metres, each with the force of a magnitude 5 earthquake {ellis26}. In all it sank more than 500 m and left a hole of about 825 million m³ {anderson24}. The before and after are measured; here you see 14 jolts instead of 62.',
      },
    },
    {
      id: 'refill', kind: 'inferred', cam: [-1.9, 3.5, 4.2], target: [-0.1, 0.75, 0], cut: 8, night: 0.25, pulse: 0.5, lake: 0.1, plumeKm: 0.8, plume: 0.35, ash: 0, fountKm: 0.03, fount: 0, swell: 0, from: [0.75, 0.98, 0.1], epoch: 2, epochFrom: 1,
      name: { es: 'El pozo se llena', en: 'The pit fills up' },
      text: {
        es: 'En julio de 2019 apareció agua en el fondo, y el 20 de diciembre de 2020 llegó la lava: el lago de agua hirvió y desapareció enseguida {ellis26}. Esa fue la primera de seis erupciones en la cima entre 2020 y 2025 {ellis26}. Al comparar los relieves de 2019 y abril de 2026 calculamos unos 470 millones de m³ de relleno, incluidos los huecos de la lava. El nivel que sube es una animación.',
        en: 'In July 2019 water appeared at the bottom, and on 20 December 2020 the lava arrived: the water lake boiled away at once {ellis26}. That was the first of six summit eruptions between 2020 and 2025 {ellis26}. Comparing the 2019 and April 2026 surfaces, we calculate about 470 million m³ of fill, including the gas holes in the lava. The rising level is an animation.',
      },
    },
    {
      id: 'fountains', kind: 'measured', cam: [-2.3, 1.95, 3.0], target: [0.55, 1.2, 0], cut: 8, night: 0.55, pulse: 0.55, lake: 1.03, plumeKm: 2.0, plume: 0.45, ash: 0.2, fountKm: 0.36, fount: 1, flow: 'lava', flowKm: 2.6, swell: 0, from: vent, epoch: 2, ventX: 0.86,
      name: { es: 'Fuentes de lava', en: 'Lava fountains' },
      text: {
        es: 'Desde el 23 de diciembre de 2024 la lava sale en episodios de horas, separados por días o semanas {flinders26}. Los chorros van de 40 a 540 m de alto {lynn26}; acá mide unos 360. El episodio 58, del 13 al 14 de diciembre de 2026, duró casi seis horas, llegó a 150 m y cubrió la mitad del piso del cráter {hvo26}.',
        en: 'Since 23 December 2024 the lava has come out in episodes lasting hours, separated by days or weeks {flinders26}. The jets range from 40 to 540 m high {lynn26}; here it is about 360. Episode 58, on 13 and 14 December 2026, lasted almost six hours, reached 150 m and covered half of the crater floor {hvo26}.',
      },
    },
  ],
  marks: [
    { at: [-0.4, 1.0, 0.5], side: 'l', kind: 'measured', stages: [0], text: { es: 'Halemaʻumaʻu, lava desde 2020', en: 'Halemaʻumaʻu, lava since 2020' } },
    { at: [0.86, 1.07, 0], side: 'r', kind: 'measured', stages: [0, 6], text: { es: 'Bocas activas', en: 'Active vents' } },
    { at: [-1.9, 1.08, 1.6], side: 'l', kind: 'measured', stages: [0], text: { es: 'Piso de la caldera', en: 'Caldera floor' } },
    { at: [3.4, -8.15, 0], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Plano de deslizamiento · 8 km bajo el mar', en: 'Sliding plane · 8 km below sea level' } },
    { at: [4.6, -9.2, 0], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Viejo fondo del océano', en: 'Old ocean floor' } },
    { at: [4.4, -0.9, 0], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Lava enfriada bajo el mar', en: 'Lava chilled under the sea' } },
    { at: [4.4, 0.55, 0], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Coladas sobre el mar', en: 'Flows above sea level' } },
    { at: [-6.2, -2.3, 0.3], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Zona de rift este', en: 'East Rift Zone' } },
    { at: [-1.6, -9.6, 0], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Magma del manto', en: 'Magma from the mantle' } },
    { at: [0.55, -0.7, 0.3], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Depósito de Halemaʻumaʻu · 1 a 2 km', en: 'Halemaʻumaʻu store · 1 to 2 km' } },
    { at: [0.85, -3.0, 0.3], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Depósito del sur · 3 a 5 km', en: 'Southern store · 3 to 5 km' } },
    { at: [-3.4, -2.3, 0.3], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Hacia la zona de rift este', en: 'To the East Rift Zone' } },
    { at: [0, 1.0, 0], side: 'l', kind: 'measured', stages: [3], text: { es: 'Lago de lava', en: 'Lava lake' } },
    { at: [0.55, 1.03, 0.1], side: 'r', kind: 'measured', stages: [3], text: { es: 'Cráter Halemaʻumaʻu', en: 'Halemaʻumaʻu crater' } },
    { at: [1.13, 0.9, 0], side: 'r', kind: 'inferred', stages: [4], text: { es: 'Falla del borde', en: 'Edge fault' } },
    { at: [-0.95, -0.55, 0.3], side: 'l', kind: 'inferred', stages: [4], text: { es: 'Depósito que se vacía', en: 'Draining store' } },
    { at: [-0.75, 0.99, 0.4], side: 'l', kind: 'measured', stages: [5], text: { es: 'Nivel de abril de 2026', en: 'Level in April 2026' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'Los tres relieves del Servicio Geológico de Estados Unidos (antes del colapso, julio de 2019 y 23 de abril de 2026) y la imagen satelital (Sentinel-2, abril de 2026). El tamaño del lago de lava, los hundimientos y la altura de las fuentes salen de trabajos publicados.',
      en: 'The three U.S. Geological Survey surfaces (before the collapse, July 2019 and 23 April 2026) and the satellite image (Sentinel-2, April 2026). The size of the lava lake, the collapses and the fountain heights come from published studies.' } },
    { kind: 'inferred', text: {
      es: 'La profundidad de los depósitos de magma, la franja del rift y el plano de la base. Se deducen de sismos, movimientos del suelo, gravedad y cristales. El volumen de relleno es una resta nuestra entre dos relieves.',
      en: 'The depth of the magma stores, the rift belt and the plane at the base. They are deduced from earthquakes, ground movement, gravity and crystals. The fill volume is our own subtraction of two surfaces.' } },
    { kind: 'schematic', text: {
      es: 'La forma de los depósitos, los conductos, las fallas en profundidad, los tipos de roca y su espesor. El depósito del sur está corrido hasta el corte. La lava que corre en la última etapa busca el camino más fácil sobre el relieve, no copia un episodio real. Entre un relieve medido y el siguiente, el movimiento es una animación. La foto es de 2026, así que en las otras épocas la zona del cráter está pintada.',
      en: 'The shape of the stores, the conduits, the faults at depth, the rock types and their thickness. The southern store has been moved to the cut. The lava running in the last stage follows the easiest route over the surface; it does not copy a real episode. Between one measured surface and the next, the movement is an animation. The photo is from 2026, so in the other periods the crater area is painted.' } },
  ],
  sections: [
    { id: 'why', h: { es: 'Por qué hay un volcán ahí', en: 'Why there is a volcano there' }, p: [
      { es: 'Hawái está en el medio de una placa, lejos de cualquier borde. El magma viene de un punto caliente del manto, y el Kīlauea es el volcán más joven de los que ya asoman sobre el mar {anderson24}.',
        en: 'Hawaii sits in the middle of a plate, far from any edge. Its magma comes from a hot spot in the mantle, and Kīlauea is the youngest of the volcanoes that already rise above the sea {anderson24}.' },
      { es: 'Con unos 200.000 sismos ubicados uno por uno se dibujó el camino profundo: capas horizontales de magma a 36 a 43 km, a lo largo de unos 15 km, que se conectan con el Kīlauea por una franja de sismos de 25 km {wilding23}. Todo eso queda muy por debajo del bloque.',
        en: 'With about 200,000 earthquakes located one by one, researchers traced the deep route: horizontal sheets of magma at 36 to 43 km, some 15 km long, linked to Kīlauea by a 25 km belt of earthquakes {wilding23}. All of that lies far below the block.' },
    ] },
    { id: 'magma', h: { es: 'Dónde guarda el magma', en: 'Where it stores its magma' }, p: [
      { es: 'Varios métodos encuentran dos depósitos bajo la cima. El de arriba guarda varios km³ de magma {anderson19}. En 2023 se pusieron más de 1.800 sensores durante 37 días y también aparecieron dos zonas, de unos 2 km de ancho cada una, que se juntan más abajo {lin26}.',
        en: 'Several methods find two stores beneath the summit. The upper one holds several km³ of magma {anderson19}. In 2023 more than 1,800 sensors were set out for 37 days, and again two zones showed up, each about 2 km across, merging further down {lin26}.' },
      { es: 'El depósito de arriba está muy bien conectado con la zona de rift. Durante la erupción de 2018, cada hundimiento de la cima se sentía como un golpe de presión a 40 km, y la salida de lava llegaba a su máximo entre 2 y 4 horas después {anderson24}.',
        en: 'The upper store is very well connected to the rift zone. During the 2018 eruption each summit collapse was felt as a pulse of pressure 40 km away, and the outflow of lava peaked 2 to 4 hours later {anderson24}.' },
    ], charts: [{
      title: { es: 'A qué profundidad está el magma, según cada método', en: 'How deep the magma is, according to each method' },
      note: { es: 'Kilómetros bajo la superficie de la caldera, a 1,1 km de altura. Los puntos son el centro del depósito.', en: 'Kilometres below the caldera surface, which is 1.1 km above sea level. Dots mark the centre of the store.' },
      domain: [0, 6], ticks: [0, 1, 2, 3, 4, 5, 6].map((at) => ({ at, text: { es: `${at} km`, en: `${at} km` } })),
      rows: [
        { name: { es: 'Depósito de arriba, por movimientos del suelo {ellis26}', en: 'Upper store, from ground movement {ellis26}' }, from: 1, to: 2, value: { es: '1 a 2', en: '1 to 2' } },
        { name: { es: 'El mismo, al volver a inflarse después de 2018 {wang21}', en: 'The same, as it reinflated after 2018 {wang21}' }, from: 2.2, value: { es: '2,2', en: '2.2' } },
        { name: { es: 'Gotas de magma atrapadas en cristales, depósito de arriba {wieser21}', en: 'Melt trapped in crystals, upper store {wieser21}' }, from: 2, value: { es: '2', en: '2' } },
        { name: { es: 'Dos zonas vistas con ondas sísmicas en 2023 {lin26}', en: 'Two zones seen with seismic waves in 2023 {lin26}' }, from: 2.1, to: 4.1, value: { es: '2,1 a 4,1', en: '2.1 to 4.1' } },
        { name: { es: 'Depósito del sur, por movimientos del suelo {ellis26}', en: 'Southern store, from ground movement {ellis26}' }, from: 3, to: 5, value: { es: '3 a 5', en: '3 to 5' } },
        { name: { es: 'El mismo, después de 2018 {wang21}', en: 'The same, after 2018 {wang21}' }, from: 3.6, value: { es: '3,6', en: '3.6' } },
        { name: { es: 'Gotas de magma atrapadas en cristales, depósito del sur {wieser21}', en: 'Melt trapped in crystals, southern store {wieser21}' }, from: 3, to: 5, value: { es: '3 a 5', en: '3 to 5' } },
      ] }] },
    { id: 'y2018', h: { es: '2018: un problema chico que se hizo enorme', en: '2018: a small problem that became huge' }, p: [
      { es: 'Desde 1983 la lava salía casi sin parar por el Puʻuʻōʻō, un cono a 20 km de la cima. En marzo de 2018 el magma se empezó a acumular ahí y la presión subió hasta la cima, hasta que se abrió paso más abajo por la zona de rift {patrick20}.',
        en: 'Since 1983 lava had been coming out almost non-stop at Puʻuʻōʻō, a cone 20 km from the summit. In March 2018 magma began to back up there and pressure rose all the way to the summit, until it forced its way further down the rift zone {patrick20}.' },
      { es: 'El 3 de mayo se abrieron grietas en el barrio Leilani Estates. Al día siguiente hubo un sismo de magnitud 6,9, el mayor de Hawái en 43 años. La lava destruyó más de 700 construcciones {patrick20} y cubrió 35,5 km² {neal19}.',
        en: 'On 3 May cracks opened in the Leilani Estates neighbourhood. The next day there was a magnitude 6.9 earthquake, the largest in Hawaii in 43 years. The lava destroyed more than 700 structures {patrick20} and covered 35.5 km² {neal19}.' },
      { es: 'Llama la atención lo poco que hizo falta para que cediera el techo: había salido menos del 4 % del magma del depósito {anderson19}. Desde ahí el propio peso del piso que caía mantuvo la presión y empujó más magma hacia afuera. Por eso la erupción siguió durante meses {anderson24}.',
        en: 'It took strikingly little for the roof to give way: less than 4 % of the magma in the store had left {anderson19}. From then on, the weight of the sinking floor itself kept up the pressure and pushed more magma out. That is why the eruption went on for months {anderson24}.' },
      { es: 'No todos los trabajos dan el mismo volumen de lava: unos 0,8 km³ {neal19} o entre 0,9 y 1,4 {anderson24}. Más de la mitad quedó bajo el mar {anderson24}, donde cuesta medirla.',
        en: 'Not every study gives the same volume of lava: about 0.8 km³ {neal19} or between 0.9 and 1.4 {anderson24}. More than half of it ended up under the sea {anderson24}, where it is hard to measure.' },
    ] },
    { id: 'after', h: { es: 'Cómo volvió', en: 'How it came back' }, p: [
      { es: 'Después de dos años de calma hubo dos erupciones largas en la cima (2020 a 2022), tres más cortas en 2023 y, en 2024, dos en las zonas de rift {ellis26}. La del 23 de diciembre de 2024 cambió de estilo: trajo las primeras fuentes altas en la cima desde 1959 {ellis26}.',
        en: 'After two years of calm there were two long summit eruptions (2020 to 2022), three shorter ones in 2023 and, in 2024, two in the rift zones {ellis26}. The one that began on 23 December 2024 changed style: it brought the first high fountains at the summit since 1959 {ellis26}.' },
      { es: 'Entre un episodio y otro el depósito de arriba se vuelve a inflar. Las fuentes siguen de cerca ese inflado, y eso permite calcular cuándo viene la próxima {flinders26}. La altura del chorro no parece depender de un cambio en el magma, sino de qué tan espeso está y de la forma del conducto {lynn26}.',
        en: 'Between episodes the upper store inflates again. The fountains follow that inflation closely, which makes it possible to forecast when the next one is coming {flinders26}. The height of the jet does not seem to depend on a change in the magma’s make-up, but on how thick it is and on the shape of the conduit {lynn26}.' },
    ], charts: [{
      title: { es: 'Erupciones en la cima desde el colapso', en: 'Summit eruptions since the collapse' },
      note: { es: 'Entre paréntesis, los millones de m³ de lava cuando están publicados. No incluye las dos de 2024 en las zonas de rift.', en: 'In brackets, millions of m³ of lava where published. It leaves out the two of 2024 in the rift zones.' },
      domain: [2020, 2027], ticks: [2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027].map((at) => ({ at, text: { es: `${at}`, en: `${at}` } })),
      rows: [
        { name: { es: 'Diciembre de 2020 a mayo de 2021 {ellis26}', en: 'December 2020 to May 2021 {ellis26}' }, from: 2020.97, to: 2021.39, value: { es: '5 meses (41)', en: '5 months (41)' } },
        { name: { es: 'Septiembre de 2021 a diciembre de 2022 {ellis26}', en: 'September 2021 to December 2022 {ellis26}' }, from: 2021.75, to: 2022.94, value: { es: '14 meses (111)', en: '14 months (111)' } },
        { name: { es: 'Enero a marzo de 2023 {ellis26}', en: 'January to March 2023 {ellis26}' }, from: 2023.01, to: 2023.18, value: { es: '2 meses (17)', en: '2 months (17)' } },
        { name: { es: 'Junio de 2023 {ellis26}', en: 'June 2023 {ellis26}' }, from: 2023.43, to: 2023.47, value: { es: '12 días (16)', en: '12 days (16)' } },
        { name: { es: 'Septiembre de 2023 {ellis26}', en: 'September 2023 {ellis26}' }, from: 2023.69, to: 2023.71, value: { es: '6 días (19)', en: '6 days (19)' } },
        { name: { es: 'Desde diciembre de 2024, en episodios {ellis26,hvo26}', en: 'Since December 2024, in episodes {ellis26,hvo26}' }, from: 2024.98, to: 2026.95, value: { es: '58 episodios', en: '58 episodes' }, strong: true },
      ] }] },
    { id: 'danger', h: { es: 'No siempre es tranquilo', en: 'It is not always gentle' }, p: [
      { es: 'El Kīlauea tiene fama de volcán manso, pero en los últimos 2.500 años pasó el 60 % del tiempo en períodos sobre todo explosivos, de siglos cada uno {swanson14}. Coinciden con una caldera tan honda que llega al agua subterránea {swanson14}. Hubo explosiones mortales en 1790 y 1924 {anderson24}.',
        en: 'Kīlauea has a reputation as a gentle volcano, but over the past 2,500 years it spent 60 % of the time in mainly explosive periods, each lasting centuries {swanson14}. They coincide with a caldera deep enough to reach the groundwater {swanson14}. There were deadly explosions in 1790 and 1924 {anderson24}.' },
      { es: 'En 2019 el pozo también llegó al agua subterránea y se formó un lago en el fondo. Cuando llegó la lava, en 2020, lo evaporó sin explosiones importantes {ellis26}.',
        en: 'In 2019 the pit also reached the groundwater and a lake formed at the bottom. When the lava arrived, in 2020, it boiled the lake away without any significant explosion {ellis26}.' },
    ] },
    { id: 'now', h: { es: 'Cómo está ahora', en: 'How it is doing now' }, p: [
      { es: 'Al 14 de diciembre de 2026 la erupción estaba en pausa después del episodio 58, con el nivel de alerta en amarillo. Ese episodio sacó unos 5 millones de m³ de lava, todo dentro del cráter {hvo26}. Es una situación que cambia de un día para otro: antes de planear una visita, mirá el parte del observatorio.',
        en: 'As of 14 December 2026 the eruption was paused after episode 58, with the alert level at yellow. That episode produced about 5 million m³ of lava, all of it inside the crater {hvo26}. The situation changes from day to day: before planning a visit, check the observatory’s report.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Hacia 1500', en: 'Around 1500' }, what: { es: 'Se hunde la cima y se forma la caldera actual. Siguen más de 300 años sobre todo explosivos {anderson24}.', en: 'The summit sinks and today’s caldera forms. More than 300 mainly explosive years follow {anderson24}.' } },
    { date: { es: '1790', en: '1790' }, what: { es: 'Explosión mortal {anderson24}.', en: 'Deadly explosion {anderson24}.' } },
    { date: { es: '1924', en: '1924' }, what: { es: 'Explosiones, también con víctimas {anderson24}.', en: 'Explosions, also deadly {anderson24}.' } },
    { date: { es: '1983 a 2018', en: '1983 to 2018' }, what: { es: 'Erupción del Puʻuʻōʻō, en la zona de rift este: 144 km² de lava {patrick20}.', en: 'Puʻuʻōʻō eruption in the East Rift Zone: 144 km² of lava {patrick20}.' } },
    { date: { es: '2008 a 2018', en: '2008 to 2018' }, what: { es: 'Lago de lava en la cima {patrick21}.', en: 'Lava lake at the summit {patrick21}.' } },
    { date: { es: '2018', en: '2018' }, what: { es: 'Erupción en la parte baja del rift y hundimiento de la cima: lo más destructivo en 200 años {patrick20}.', en: 'Eruption on the lower rift and collapse of the summit: the most destructive event in 200 years {patrick20}.' } },
    { date: { es: 'Desde diciembre de 2024', en: 'Since December 2024' }, what: { es: 'Fuentes de lava en episodios {lynn26}. Iban 58 al 14 de diciembre de 2026 {hvo26}.', en: 'Lava fountains in episodes {lynn26}. There had been 58 by 14 December 2026 {hvo26}.' } },
  ],
};
