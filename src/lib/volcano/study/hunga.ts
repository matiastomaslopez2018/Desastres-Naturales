import type { VolcanoStudyData } from './types';
import { HUNGA_REFS } from './hungaRefs';

/*
 * Hunga (Tonga) por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un volcán que casi no se ve, porque está bajo el agua. Relieve medido antes y después. El bloque está girado: x hacia el sur, z hacia el oeste.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0, lake: -4.4 } as const;
const vent: [number, number, number] = [-0.95, 0.03, 0.37];

export const HUNGA: VolcanoStudyData = {
  num: 243040, dataUrl: '/data/volcano/hunga', model: 'hunga', imageDate: '2026-06-25', refs: HUNGA_REFS,
  intro: {
    es: 'Desde arriba se ven dos pedacitos de isla. El volcán está casi todo bajo el mar. En enero de 2022 lanzó la nube más alta que se haya medido y su centro se hundió unos 700 metros. Este bloque de 16 × 16 km muestra el fondo del mar medido con barcos, antes y después. La altura no está exagerada.',
    en: 'From above you can see two scraps of island. Almost all of the volcano is under the sea. In January 2022 it sent up the highest cloud ever measured, and its centre sank by about 700 metres. This 16 × 16 km block shows the sea floor as measured by ships, before and after. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [6.6, 4.4, 8.4], target: [-0.6, -0.2, 0], fit: 1.15, cut: 8, night: 0, pulse: 0, ...QUIET, epoch: 4,
      name: { es: 'Hoy, desde arriba', en: 'Today, from above' },
      text: {
        es: 'Esto es todo lo que asoma: dos restos de isla en el borde norte del volcán. Las olas los siguen gastando. Nada hace pensar que ahí abajo hay una montaña de unos 1.800 m de alto {ribo26}. Lo mirás desde el sudoeste.',
        en: 'This is all that shows: two scraps of island on the northern edge of the volcano. The waves keep wearing them down. Nothing suggests that below them is a mountain about 1,800 m high {ribo26}. You are looking from the southwest.',
      },
    },
    {
      id: 'dry', kind: 'measured', cam: [6.6, 5.4, 8.4], target: [-0.1, -0.7, 0], fit: 1.15, cut: 8, night: 0, pulse: 0, ...QUIET, epoch: 4, dry: true,
      name: { es: 'Si sacamos el agua', en: 'If we take away the water' },
      text: {
        es: 'Aparece el volcán. En la cima hay una caldera, un pozo que quedó cuando el techo se hundió. Mide más de 4 km de ancho y su fondo está a unos 850 m de profundidad {ribo26}. El relieve lo midieron barcos con sonar en 2022, uno de ellos sin tripulación. Los colores son un dibujo.',
        en: 'The volcano appears. At the top is a caldera, a pit left when the roof sank. It is more than 4 km wide and its floor is about 850 m deep {ribo26}. Ships measured this relief with sonar in 2022, one of them with no crew on board. The colours are drawn.',
      },
    },
    {
      id: 'before', kind: 'measured', cam: [3.6, 2.6, 4.9], target: [-1.0, -0.05, 0.1], fit: 1.15, cut: 8, night: 0, pulse: 0, ...QUIET, epoch: 0,
      name: { es: 'La isla de antes', en: 'The island before' },
      text: {
        es: 'Hasta 2014 había dos islas. A fines de ese año una erupción empezó a armar un cono en el medio y las unió {ribo26}. Así estaba el 28 de noviembre de 2021, en una foto satelital: con verde en las puntas y un lago en el cráter. Tres semanas después empezó la erupción {gupta22}.',
        en: 'Until 2014 there were two islands. At the end of that year an eruption began to build a cone between them, and joined them {ribo26}. This is how it looked on 28 November 2021, in a satellite photo: green at the ends, with a lake in the crater. Three weeks later the eruption began {gupta22}.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.2, 0.6, 25], target: [0, -4.7, 0], fit: 1.06, cut: 0, night: 0, pulse: 0.5, ...QUIET, swell: 0.02, epoch: 0,
      name: { es: 'Por dentro, antes', en: 'Inside, before' },
      text: {
        es: 'Había tres depósitos de magma {lemevel23}. En el corte ves dos: uno debajo de la caldera, entre 2 y 6 km, y otro más grande debajo del lado norte, a la izquierda, entre 3 y 10 km {lemevel23}. Se detectaron porque el magma pesa menos que la roca y eso cambia apenas la gravedad. Las formas son un dibujo.',
        en: 'There were three stores of magma {lemevel23}. In the cut you can see two: one beneath the caldera, between 2 and 6 km, and a larger one beneath the northern side, on the left, between 3 and 10 km {lemevel23}. They were detected because magma weighs less than rock, and that slightly changes gravity. The shapes are drawn.',
      },
    },
    {
      id: 'eruption', kind: 'schematic', cam: [-15, 6.5, 33], target: [-0.5, 7.4, 0], fit: 1.12, cut: 8, night: 0.3, pulse: 1, lake: -0.05, plumeKm: 16, plume: 1, ash: 0.45, fountKm: 0.7, fount: 0.35, swell: 0, bolts: true, epoch: 0, from: vent, wave: { from: [-0.6, 0.2], h: 0.09, at: 3, every: 20 },
      name: { es: '15 de enero de 2022', en: '15 January 2022' },
      text: {
        es: 'La nube llegó a 57 km de altura, la más alta que se haya registrado {proud22}. Acá no entra: está dibujada mucho más baja. Debajo se abrió como un paraguas que en 50 minutos cubrió 112.000 km² {gupta22}. El magma y el agua de mar se mezclaron durante unas 11 horas {ribo26}. La ola está exagerada.',
        en: 'The cloud reached 57 km, the highest ever recorded {proud22}. It does not fit here: it is drawn much lower. Below, it opened like an umbrella that covered 112,000 km² in 50 minutes {gupta22}. Magma and sea water mixed for about 11 hours {ribo26}. The wave is exaggerated.',
      },
    },
    {
      id: 'collapse', kind: 'inferred', cam: [3.4, 3.2, 13.5], target: [0, -1.0, 0], fit: 1.12, cut: 0, night: 0.1, pulse: 0.8, ...QUIET, plumeKm: 4, plume: 0.45, ash: 0.6, epoch: 1, epochFrom: 0, epochRun: 9, epochRest: 9, from: [-0.95, -0.05, 0.2], wave: { from: [0, 0], h: 0.13, at: 4, every: 18 },
      name: { es: 'Se hunde el techo', en: 'The roof sinks' },
      text: {
        es: 'Alcanzó con que saliera menos de un tercio del magma para que el techo perdiera apoyo {lemevel23,ribo26}. El centro del volcán bajó, y donde había 150 m de agua ahora hay 850 {ribo26}. El antes y el después son medidos. Cómo se movió es un dibujo, acelerado, y la ola está exagerada.',
        en: 'It was enough for less than a third of the magma to come out for the roof to lose its support {lemevel23,ribo26}. The centre of the volcano sank, and where the water was 150 m deep it is now 850 {ribo26}. The before and the after are measured. The way it moved is drawn and sped up, and the wave is exaggerated.',
      },
    },
    {
      id: 'deep', kind: 'inferred', cam: [-9.4, 5.6, 9.6], target: [-0.6, -0.9, 0.4], fit: 1.15, cut: 8, night: 0.1, pulse: 0.5, ...QUIET, epoch: 4, dry: true, flow: 'ash', flowSet: 'deep',
      name: { es: 'Avalanchas bajo el mar', en: 'Avalanches under the sea' },
      text: {
        es: 'Ceniza y roca bajaron por las laderas del volcán, bajo el agua, a 122 km/h {clare23}. Recorrieron más de 100 km y cortaron los cables de internet: Tonga quedó incomunicada {clare23}. También arrasaron con los animales del fondo {seabrook23}. Los caminos del dibujo siguen la pendiente medida.',
        en: 'Ash and rock ran down the sides of the volcano, under the water, at 122 km/h {clare23}. They travelled more than 100 km and cut the internet cables: Tonga was left without communications {clare23}. They also wiped out the animals on the sea floor {seabrook23}. The paths drawn here follow the measured slope.',
      },
    },
  ],
  marks: [
    { at: [-0.95, 0.09, 1.75], side: 'l', kind: 'measured', stages: [0], text: { es: 'Hunga Ha’apai', en: 'Hunga Ha’apai' } },
    { at: [-2.1, 0.03, -0.75], side: 'r', kind: 'measured', stages: [0], text: { es: 'Hunga Tonga', en: 'Hunga Tonga' } },
    { at: [0.0, -0.83, 0.0], side: 'r', kind: 'measured', stages: [1], text: { es: 'Caldera · 850 m de hondo', en: 'Caldera · 850 m deep' } },
    { at: [-0.95, 0.09, 1.75], side: 'l', kind: 'measured', stages: [1], text: { es: 'Lo único que asoma', en: 'All that shows above water' } },
    { at: [-0.95, 0.04, 0.37], side: 'l', kind: 'measured', stages: [2], text: { es: 'Cono de 2015', en: '2015 cone' } },
    { at: [0.9, -2.9, 0.1], side: 'l', kind: 'inferred', stages: [3], text: { es: 'Magma bajo la caldera', en: 'Magma beneath the caldera' } },
    { at: [-3.7, -6.0, 0.1], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Magma del lado norte', en: 'Magma on the northern side' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El fondo del mar, con sonar desde barcos: el de antes, de 2015 y 2016, y el de después, de abril a septiembre de 2022 {mackay22}. Las fotos son del satélite Sentinel-2.',
      en: 'The sea floor, with sonar from ships: the one before, from 2015 and 2016, and the one after, from April to September 2022 {mackay22}. The photos are from the Sentinel-2 satellite.' } },
    { kind: 'inferred', text: {
      es: 'Los depósitos de magma, por cambios muy chicos en la gravedad medidos desde satélites {lemevel23}. Las corrientes bajo el mar, por las marcas que dejaron y por la hora en que se cortaron los cables {clare23}.',
      en: 'The stores of magma, from very small changes in gravity measured by satellites {lemevel23}. The currents under the sea, from the marks they left and the time at which the cables broke {clare23}.' } },
    { kind: 'schematic', text: {
      es: 'Las capas de roca, los colores del fondo, las formas del magma, la nube y las olas. La altura de los restos de isla es estimada. No es un mapa de peligro: consultá al Servicio Geológico de Tonga.',
      en: 'The rock layers, the colours of the sea floor, the shapes of the magma, the cloud and the waves. The height of the island remains is estimated. This is not a hazard map: check with the Tonga Geological Services.' } },
  ],
  sections: [
    { id: 'wave', h: { es: 'Un tsunami con pocas víctimas', en: 'A tsunami with few victims' }, p: [
      { es: 'Las olas subieron hasta unos 19 m en el oeste de Tongatapu, la isla principal {borrero22}. En Tofua, otra isla, un equipo midió unos 20 m {borrero22} y otro estimó hasta 45 m {purkis23}. En Tonga el tsunami mató a cuatro personas {borrero22}.',
        en: 'The waves rose to about 19 m in the west of Tongatapu, the main island {borrero22}. On Tofua, another island, one team measured about 20 m {borrero22} and another estimated up to 45 m {purkis23}. In Tonga the tsunami killed four people {borrero22}.' },
      { es: '¿Por qué tan pocas? Era de día, el volcán ya estaba en las noticias y el día anterior habían avisado del peligro. Además, primero llegaron olas chicas, y la gente se fue sin esperar una orden {borrero22}. Había pocos turistas y años de charlas sobre qué hacer {borrero22}.',
        en: 'Why so few? It was daytime, the volcano was already in the news and a warning had gone out the day before. Also, small waves came first, and people left without waiting for an order {borrero22}. There were few tourists, and there had been years of talks about what to do {borrero22}.' },
    ], charts: [{
      title: { es: 'La tarde del 15 de enero', en: 'The afternoon of 15 January' },
      note: { es: 'Hora de Tonga. Las horas de las explosiones salen de lo que oyó la gente y de los medidores de marea.', en: 'Tonga time. The times of the explosions come from what people heard and from tide gauges.' },
      domain: [16.5, 18.6], ticks: [17, 17.5, 18, 18.5].map((at) => ({ at, text: { es: at % 1 ? `${at - 0.5}:30` : `${at}:00`, en: at % 1 ? `${at - 0.5}:30` : `${at}:00` } })),
      rows: [
        { name: { es: 'Empieza la fase violenta {borrero22}', en: 'The violent phase begins {borrero22}' }, from: 16.783, value: { es: '16:47', en: '16:47' } },
        { name: { es: 'Explosión que mueve el mar {purkis23}', en: 'Explosion that moves the sea {purkis23}' }, from: 17.1, value: { es: '17:06', en: '17:06' } },
        { name: { es: 'Primera ola en la capital {purkis23}', en: 'First wave in the capital {purkis23}' }, from: 17.433, value: { es: '17:26', en: '17:26' } },
        { name: { es: 'La explosión más fuerte {purkis23}', en: 'The strongest explosion {purkis23}' }, from: 17.933, value: { es: '17:56', en: '17:56' }, strong: true },
        { name: { es: 'La mayor subida en la capital {purkis23}', en: 'The largest rise in the capital {purkis23}' }, from: 18.25, value: { es: '18:15', en: '18:15' } },
      ] }] },
    { id: 'why', h: { es: 'Por qué fue tan violenta', en: 'Why it was so violent' }, p: [
      { es: 'Cuando el techo se hundió, se abrieron grietas y el mar pudo entrar hasta el magma. El agua se hace vapor de golpe y todo explota con más fuerza {ribo26}. Salieron por lo menos 8 km³ de magma, contando solo la roca, sin los huecos {ribo26}. No era la primera vez: hacia el año 1100 hubo otra erupción que hundió el techo {ribo26}.',
        en: 'When the roof sank, cracks opened and the sea could get down to the magma. The water turns to steam all at once and everything explodes with more force {ribo26}. At least 8 km³ of magma came out, counting only the rock and not the gaps in it {ribo26}. It was not the first time: around the year 1100 another eruption made the roof sink {ribo26}.' },
    ] },
    { id: 'sky', h: { es: 'Agua de mar en la estratosfera', en: 'Sea water in the stratosphere' }, p: [
      { es: 'La erupción mandó a la estratosfera, la capa del aire que está más arriba de las nubes, por lo menos 50 millones de toneladas de vapor de agua {voemel22}. Pudo aumentar más de un 5 % el agua que hay ahí en todo el planeta {voemel22}. El vapor de agua retiene calor, pero un estudio encontró que en 2022 y 2023 el hemisferio sur se enfrió un poco por la erupción {gupta25}.',
        en: 'The eruption sent at least 50 million tonnes of water vapour into the stratosphere, the layer of air above the clouds {voemel22}. It may have raised the water there by more than 5% across the whole planet {voemel22}. Water vapour holds in heat, but one study found that in 2022 and 2023 the southern hemisphere cooled slightly because of the eruption {gupta25}.' },
    ] },
    { id: 'do', h: { es: 'Qué hacer', en: 'What to do' }, p: [
      { es: 'Un tsunami de volcán puede llegar sin que antes tiemble el suelo {borrero22}. Si estás en la costa y el mar sube o baja raro, o si escuchás un estruendo que viene del mar, andá enseguida a un lugar alto, sin esperar el aviso. Si hay mucho tránsito, andá a pie. Quedate arriba: la ola más grande puede venir más de una hora después de la primera señal.',
        en: 'A volcanic tsunami can arrive with no shaking of the ground beforehand {borrero22}. If you are on the coast and the sea rises or falls strangely, or if you hear a great boom from the sea, go to high ground at once, without waiting for a warning. If there is a lot of traffic, go on foot. Stay up there: the biggest wave may come more than an hour after the first sign.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Hacia 1100', en: 'Around 1100' }, what: { es: 'Una gran erupción hunde el techo del volcán {ribo26}.', en: 'A great eruption makes the roof of the volcano sink {ribo26}.' } },
    { date: { es: '1912, 1937 y 1988', en: '1912, 1937 and 1988' }, what: { es: 'Erupciones chicas, a poca profundidad, en el borde de la caldera {ribo26}.', en: 'Small eruptions in shallow water, on the edge of the caldera {ribo26}.' } },
    { date: { es: '2009', en: '2009' }, what: { es: 'Explosiones junto a Hunga Ha’apai {ribo26}.', en: 'Explosions next to Hunga Ha’apai {ribo26}.' } },
    { date: { es: '2014 y 2015', en: '2014 and 2015' }, what: { es: 'Nace un cono de 2 km de ancho que une las dos islas {ribo26}.', en: 'A cone 2 km wide is born and joins the two islands {ribo26}.' } },
    { date: { es: '19 de diciembre de 2021', en: '19 December 2021' }, what: { es: 'Empieza la erupción. Hay otra fase fuerte el 13 de enero {gupta22}.', en: 'The eruption begins. There is another strong phase on 13 January {gupta22}.' } },
    { date: { es: '15 de enero de 2022', en: '15 January 2022' }, what: { es: 'La gran explosión: se hunde el centro del volcán y el tsunami cruza el Pacífico {ribo26,seabrook23}.', en: 'The great explosion: the centre of the volcano sinks and the tsunami crosses the Pacific {ribo26,seabrook23}.' } },
  ],
};
