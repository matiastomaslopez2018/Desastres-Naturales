import type { VolcanoStudyData } from './types';
import { SAKURAJIMA_REFS } from './sakurajimaRefs';

/*
 * Sakurajima por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: la isla que dejó de ser isla en 1914, y las explosiones de todos los días. El relieve de antes de 1914 es una reconstrucción.
 */
const QUIET = { plumeKm: 0.5, plume: 0.35, ash: 0.15, fountKm: 0.02, fount: 0, swell: 0, lake: 0.55 } as const;
const vent: [number, number, number] = [-0.06, 0.78, 0];
/** Bocas de 1914 en las dos laderas. */
const FLANKS: [number, number, number][] = [[2.17, 0.35, 0.13], [1.95, 0.48, 0.28], [-2.0, 0.36, -0.6], [-2.2, 0.33, -0.7]];

export const SAKURAJIMA: VolcanoStudyData = {
  num: 282080, dataUrl: '/data/volcano/sakurajima', model: 'sakurajima', imageDate: '2025-10-12', refs: SAKURAJIMA_REFS,
  intro: {
    es: 'El volcán activo se llama Sakurajima; Aira es la caldera donde nació, y el nombre con que figura en los registros. Explota cientos de veces por año frente a una ciudad japonesa. Era una isla hasta que en 1914 su propia lava la unió a la costa. Este bloque de 16 × 16 km muestra el terreno y el fondo de la bahía. La altura no está exagerada.',
    en: 'The active volcano is called Sakurajima; Aira is the caldera where it was born, and the name used in the records. It explodes hundreds of times a year, facing a Japanese city. It was an island until 1914, when its own lava joined it to the coast. This 16 × 16 km block shows the land and the floor of the bay. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-8.6, 6.2, 11.6], target: [-0.4, 0, -0.3], fit: 1.15, cut: 8, night: 0, pulse: 0.3, ...QUIET, epoch: 4, from: vent,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el nordeste, sobre la bahía. A la izquierda, una franja angosta de lava de 1914 lo une a la península de Osumi {dike21}. Son dos volcanes pegados: Kitadake al norte y Minamidake al sur, que es el que está activo {nishihara22}. La ciudad de Kagoshima empieza a unos 10 km de la cima, hacia el oeste {iguchi25}.',
        en: 'You are looking from the northeast, over the bay. On the left, a narrow strip of 1914 lava joins it to the Osumi Peninsula {dike21}. It is two volcanoes side by side: Kitadake to the north and Minamidake to the south, which is the active one {nishihara22}. The city of Kagoshima begins about 10 km from the summit, to the west {iguchi25}.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [-1.3, -1.2, 21.5], target: [-0.3, -4.9, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.8, ...QUIET, swell: 0.03, epoch: 4, from: vent,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'Bajo el volcán hay magma a unos 4 o 5 km {araya19,hotta16}. Pero el depósito grande no está ahí: queda a unos 13 km de profundidad, más al nordeste, debajo de la bahía {hickey16}. Cae fuera de este bloque, así que solo ves el camino que viene de ese lado. Las formas son un dibujo.',
        en: 'Under the volcano there is magma at about 4 or 5 km {araya19,hotta16}. But the big store is not there: it lies about 13 km deep, further to the northeast, under the bay {hickey16}. It falls outside this block, so you only see the path coming from that side. The shapes are drawn.',
      },
    },
    {
      id: 'daily', kind: 'schematic', cam: [0.9, 1.75, 4.6], target: [-0.1, 0.72, 0], fit: 1.3, cut: 0, night: 0.72, pulse: 0.9, lake: 0.66, plumeKm: 1.9, plume: 0.95, ash: 0.9, fountKm: 0.32, fount: 0.8, swell: 0, burst: 8, bolts: true, epoch: 4, from: vent,
      name: { es: 'Una explosión de tantas', en: 'One of many explosions' },
      text: {
        es: 'El gas junta presión bajo la roca que tapa el conducto, entre 0,4 y 1 km de profundidad, hasta que la rompe {vulcanian24}. Sale una nube de ceniza con piedras, a veces con rayos {cimarelli16}. Pasó unas 1.000 veces en los años más movidos {iguchi25}. En el modelo van mucho más seguidas.',
        en: 'Gas builds up pressure under the rock that plugs the conduit, between 0.4 and 1 km deep, until it breaks {vulcanian24}. Out comes a cloud of ash with rocks, sometimes with lightning {cimarelli16}. It happened about 1,000 times a year in the busiest years {iguchi25}. In the model they come much faster.',
      },
    },
    {
      id: 'before', kind: 'inferred', cam: [-10.2, 4.4, 5.6], target: [-3.2, 0, -1.1], fit: 1.15, cut: 8, night: 0, pulse: 0, ...QUIET, plume: 0.12, epoch: 0, from: vent,
      name: { es: 'Cuando era una isla', en: 'When it was an island' },
      text: {
        es: 'Antes de 1914 había un brazo de mar entre el volcán y la península {dike21}. En la isla vivían más de 20.000 personas {iguchi25}. Este relieve no está medido: le sacamos la lava al terreno de hoy, con el contorno copiado a ojo de un mapa geológico {nishihara22}. La forma del canal es aproximada.',
        en: 'Before 1914 there was an arm of the sea between the volcano and the peninsula {dike21}. More than 20,000 people lived on the island {iguchi25}. This relief was not measured: we took the lava off today\'s ground, with the outline copied by eye from a geological map {nishihara22}. The shape of the channel is approximate.',
      },
    },
    {
      id: 'taisho', kind: 'schematic', cam: [-7.4, 4.8, 15.2], target: [-0.3, 2.4, 0], fit: 1.1, cut: 8, night: 0.12, pulse: 1, lake: 0.5, plumeKm: 7.5, plume: 1, ash: 1, fountKm: 0.45, fount: 0.8, swell: 0, epoch: 0, ashfall: 0.25, fissure: FLANKS,
      name: { es: '12 de enero de 1914', en: '12 January 1914' },
      text: {
        es: 'Después de unas 30 horas de temblores que se sentían, a las 10 de la mañana el volcán se abrió por los dos costados {iguchi25,ash22}. La parte explosiva duró dos días. La columna de ceniza llegó a entre 10 y 18 km de alto {ash22}. Acá está recortada para que entre. Ocho horas después del comienzo hubo un terremoto de magnitud 7 {iguchi25}.',
        en: 'After about 30 hours of tremors that people could feel, at 10 in the morning the volcano opened on both sides {iguchi25,ash22}. The explosive part lasted two days. The ash column rose to between 10 and 18 km {ash22}. Here it is cut short so that it fits. Eight hours after the start there was a magnitude 7 earthquake {iguchi25}.',
      },
    },
    {
      id: 'join', kind: 'schematic', cam: [-9.4, 3.3, 3.4], target: [-3.8, 0, -1.2], fit: 1.15, cut: 8, night: 0.3, pulse: 1, lake: 0.5, plumeKm: 2.2, plume: 0.7, ash: 0.6, fountKm: 0.25, fount: 0.8, swell: 0, epoch: 1, epochFrom: 0, epochRun: 16, epochRest: 8, flow: 'lava', flowSet: 'lava', fissure: FLANKS,
      name: { es: 'La lava tapa el mar', en: 'The lava fills the sea' },
      text: {
        es: 'Después de las explosiones salió lava: 1,34 km³ en total {iguchi25}. Tapó seis pueblos {iguchi25}. Del lado este avanzó sobre el agua hasta cerrar el canal, y la isla quedó unida a la península {dike21}. Acá pasa en segundos. El camino de la lava es un dibujo.',
        en: 'After the explosions came the lava: 1.34 km³ in all {iguchi25}. It buried six villages {iguchi25}. On the east side it moved out over the water until it closed the channel, and the island was joined to the peninsula {dike21}. Here it takes seconds. The path of the lava is drawn.',
      },
    },
  ],
  marks: [
    { at: [-0.05, 0.93, -0.3], side: 'r', kind: 'measured', stages: [0], text: { es: 'Minamidake', en: 'Minamidake' } },
    { at: [0.17, 1.1, 1.42], side: 'r', kind: 'measured', stages: [0], text: { es: 'Kitadake', en: 'Kitadake' } },
    { at: [-4.6, 0.06, -1.9], side: 'l', kind: 'measured', stages: [0, 5], text: { es: 'Unión de 1914', en: '1914 link' } },
    { at: [-4.75, 0.01, -1.6], side: 'l', kind: 'inferred', stages: [3], text: { es: 'Brazo de mar', en: 'Arm of the sea' } },
    { at: [-0.1, -3.35, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Magma a unos 4 km', en: 'Magma at about 4 km' } },
    { at: [-6.0, -9.6, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Viene de abajo de la bahía', en: 'Comes from under the bay' } },
    { at: [-3.4, -1.1, 0.01], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Relleno de la caldera', en: 'Caldera fill' } },
    { at: [-0.1, 0.66, 0.02], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Tapón de roca', en: 'Rock plug' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El terreno de hoy, con el modelo satelital Copernicus de 30 m. El fondo de la bahía, con el mapa mundial GMRT, de unos 60 m de detalle; pegado a la costa está simplificado. La foto es del satélite Sentinel-2, del 12 de octubre de 2025.',
      en: 'Today\'s ground, from the 30 m Copernicus satellite model. The floor of the bay, from the GMRT world map, with a detail of about 60 m; right by the coast it is simplified. The photo is from the Sentinel-2 satellite, taken on 12 October 2025.' } },
    { kind: 'inferred', text: {
      es: 'La profundidad del magma, por cómo se hincha el suelo {hickey16,hotta16} y por el agua atrapada en los cristales {araya19}. La isla de antes de 1914 es una reconstrucción nuestra: el contorno de la lava sale de un mapa que no separa cada erupción {nishihara22}.',
      en: 'The depth of the magma, from how the ground swells {hickey16,hotta16} and from water trapped in crystals {araya19}. The island before 1914 is our own reconstruction: the outline of the lava comes from a map that does not separate each eruption {nishihara22}.' } },
    { kind: 'schematic', text: {
      es: 'Las capas de roca, las fallas del borde de la caldera, los colores del magma, las bocas de 1914, y la nube y las fuentes de lava. No es un mapa de peligro: consultá a la Agencia Meteorológica de Japón.',
      en: 'The rock layers, the faults at the edge of the caldera, the colours of the magma, the 1914 vents, and the cloud and lava fountains. This is not a hazard map: check with the Japan Meteorological Agency.' } },
  ],
  sections: [
    { id: 'second', h: { es: 'Una explosión en menos de un segundo', en: 'An explosion in under a second' }, p: [
      { es: 'Los instrumentos muestran el orden. Primero hay un temblor a medio kilómetro bajo el cráter. Unos 0,2 segundos después, el piso del cráter empieza a hincharse. Y entre 0,3 y 0,5 segundos más tarde, revienta {vulcanian24}.',
        en: 'The instruments show the order. First there is a tremor half a kilometre below the crater. About 0.2 seconds later, the crater floor starts to swell. And 0.3 to 0.5 seconds after that, it bursts {vulcanian24}.' },
      { es: 'A este tipo de explosión se le dice vulcaniana. Se repiten en la cima desde 1955 {iguchi25}. No todos los años son iguales: hubo 489 en 1974 y cerca de 1.000 por año en el momento más movido, entre 2006 y 2017 {iguchi25}.',
        en: 'This kind of explosion is called Vulcanian. They have gone on at the summit since 1955 {iguchi25}. Not every year is the same: there were 489 in 1974 and about 1,000 a year at the busiest time, between 2006 and 2017 {iguchi25}.' },
    ], charts: [{
      title: { es: 'Qué pasa en el primer segundo', en: 'What happens in the first second' },
      note: { es: 'Segundos desde el temblor. Los tiempos son aproximados.', en: 'Seconds since the tremor. The times are approximate.' },
      domain: [0, 1], ticks: [0, 0.2, 0.4, 0.6, 0.8, 1].map((at) => ({ at, text: { es: `${String(at).replace('.', ',')} s`, en: `${at} s` } })),
      rows: [
        { name: { es: 'Tiembla abajo {vulcanian24}', en: 'Tremor below {vulcanian24}' }, from: 0, value: { es: '0', en: '0' } },
        { name: { es: 'Se hincha el piso {vulcanian24}', en: 'The floor swells {vulcanian24}' }, from: 0.2, value: { es: '0,2', en: '0.2' } },
        { name: { es: 'Explota {vulcanian24}', en: 'It explodes {vulcanian24}' }, from: 0.5, to: 0.7, value: { es: '0,5 a 0,7', en: '0.5 to 0.7' }, strong: true },
      ] }] },
    { id: 'bolts', h: { es: 'Rayos sin tormenta', en: 'Lightning without a storm' }, p: [
      { es: 'Los rayos nacen dentro de la nube de ceniza, a unos cientos de metros del cráter. Ahí el chorro sale con más fuerza y la ceniza se carga de electricidad. El hielo y el agua casi no influyen {cimarelli16}.',
        en: 'The lightning is born inside the ash cloud, a few hundred metres above the crater. There the jet is strongest and the ash becomes charged with electricity. Ice and water hardly matter {cimarelli16}.' },
      { es: 'Un equipo siguió 97 nubes en una semana de 2015. Las que salían de golpe, a más de 55 metros por segundo, eran las que más chispas daban en la boca del cráter. Los rayos más grandes aparecían en las nubes con más volumen {smith21}.',
        en: 'One team followed 97 clouds during a week in 2015. Those that came out suddenly, at more than 55 metres per second, gave the most sparks at the mouth of the crater. The larger flashes appeared in the clouds with more volume {smith21}.' },
    ] },
    { id: 'big', h: { es: 'Las grandes: 1471, 1779 y 1914', en: 'The big ones: 1471, 1779 and 1914' }, p: [
      { es: 'En los últimos 550 años hubo tres erupciones muy grandes {iguchi25}. Las tres empezaron parecido, con mucha pómez, y siguieron con mucha lava {araya19}. Poco antes de cada una, el magma ya había subido a entre 0,9 y 3,2 km del cráter, a un conducto ancho que hizo de depósito {araya19}.',
        en: 'In the last 550 years there have been three very large eruptions {iguchi25}. All three began in a similar way, with a lot of pumice, and went on with a lot of lava {araya19}. Shortly before each one, the magma had already risen to between 0.9 and 3.2 km below the crater, into a wide conduit that acted as a store {araya19}.' },
      { es: 'La de 1914 es la más grande de Japón desde que empezó el siglo XX {iguchi25}. Entre la erupción y el terremoto hubo 58 muertos o desaparecidos, y 13.000 personas tuvieron que mudarse {iguchi25}. Los temblores asustaron a muchos: temían otra erupción como la de 1779 y empezaron a irse antes de que empezara {iguchi25}.',
        en: 'The 1914 one is the largest in Japan since the start of the 20th century {iguchi25}. Between the eruption and the earthquake, 58 people died or went missing, and 13,000 had to move {iguchi25}. The tremors frightened many people: they feared another eruption like the one in 1779 and began to leave before it started {iguchi25}.' },
    ], charts: [{
      title: { es: 'Cuánta lava salió', en: 'How much lava came out' },
      note: { es: 'En kilómetros cúbicos, con la que quedó bajo el agua.', en: 'In cubic kilometres, including the lava that ended up under water.' },
      domain: [0, 2], ticks: [0, 0.5, 1, 1.5, 2].map((at) => ({ at, text: { es: `${String(at).replace('.', ',')} km³`, en: `${at} km³` } })),
      rows: [
        { name: { es: '1471 a 1476 {nishihara22}', en: '1471 to 1476 {nishihara22}' }, from: 0, to: 0.49, value: { es: '0,49', en: '0.49' } },
        { name: { es: '1779 a 1782 {nishihara22}', en: '1779 to 1782 {nishihara22}' }, from: 0, to: 1.7, value: { es: '1,7', en: '1.7' } },
        { name: { es: '1914 a 1915 {nishihara22}', en: '1914 to 1915 {nishihara22}' }, from: 0, to: 1.34, value: { es: '1,34', en: '1.34' }, strong: true },
        { name: { es: '1946 {nishihara22}', en: '1946 {nishihara22}' }, from: 0, to: 0.18, value: { es: '0,18', en: '0.18' } },
      ] }] },
    { id: 'next', h: { es: '¿Se está preparando otra?', en: 'Is another one on the way?' }, p: [
      { es: 'Después de 1914 el suelo de la zona se hundió cerca de 1 m. Desde entonces se vuelve a levantar, y ya está cerca del nivel que se calcula para antes de la erupción {hickey16}. Entra más magma del que sale con las explosiones de todos los días {hickey16}.',
        en: 'After 1914 the ground in the area sank by about 1 m. It has been rising again since, and is now close to the level worked out for before the eruption {hickey16}. More magma comes in than goes out with the everyday explosions {hickey16}.' },
      { es: 'Con ese ritmo hacen falta unos 130 años para juntar lo mismo que en 1914 {hickey16}. No es una fecha: es una cuenta que supone que todo sigue igual. Otro estudio calcula que el magma llega hoy unas diez veces más rápido que hace 500 años {supply24}.',
        en: 'At that rate it takes about 130 years to gather as much as in 1914 {hickey16}. It is not a date: it is a sum that assumes nothing changes. Another study works out that magma now arrives about ten times faster than 500 years ago {supply24}.' },
    ] },
    { id: 'ash', h: { es: 'Un metro de piedra pómez en el patio', en: 'A metre of pumice in the yard' }, p: [
      { es: 'En 1914 el viento llevó casi todo hacia el este. A 15 km cayó 1 m de pómez y ceniza {iguchi25}. Con las lluvias, ese material bajó como barro e inundaciones {iguchi25}. Hoy pasa en chico: hay más de 30 bajadas de barro por año {olah21}.',
        en: 'In 1914 the wind carried almost everything to the east. At 15 km, 1 m of pumice and ash fell {iguchi25}. When it rained, that material came down as mud and floods {iguchi25}. Today it happens on a small scale: there are more than 30 mudflows a year {olah21}.' },
      { es: 'En verano el viento puede soplar para el otro lado, hacia la ciudad de Kagoshima. Por eso la ciudad tiene un plan para llevar gente lejos {iguchi25}. En los aeropuertos alcanza con muy poco: con 0,2 mm de ceniza la pista ya se empieza a complicar {impact25}.',
        en: 'In summer the wind can blow the other way, towards the city of Kagoshima. That is why the city has a plan to take people far away {iguchi25}. At airports very little is enough: with 0.2 mm of ash the runway already starts to be a problem {impact25}.' },
    ], charts: [{
      title: { es: 'Cuánta pómez cayó en 1914', en: 'How much pumice fell in 1914' },
      note: { es: 'Espesor en metros, hacia el este del volcán.', en: 'Thickness in metres, to the east of the volcano.' },
      domain: [0, 1.5], ticks: [0, 0.5, 1, 1.5].map((at) => ({ at, text: { es: `${String(at).replace('.', ',')} m`, en: `${at} m` } })),
      rows: [
        { name: { es: 'A 7 km {iguchi25}', en: 'At 7 km {iguchi25}' }, from: 0, to: 1.2, value: { es: 'más de 1,2', en: 'over 1.2' }, strong: true },
        { name: { es: 'A 15 km {iguchi25}', en: 'At 15 km {iguchi25}' }, from: 0, to: 1, value: { es: '1', en: '1' } },
        { name: { es: 'A 30 km {iguchi25}', en: 'At 30 km {iguchi25}' }, from: 0, to: 0.3, value: { es: '0,3', en: '0.3' } },
      ] }] },
    { id: 'caldera', h: { es: 'La bahía es un volcán', en: 'The bay is a volcano' }, p: [
      { es: 'Sakurajima está en el borde sur de otro volcán mucho más grande. Hace unos 30.000 años una erupción gigante sacó unos 400 km³ de magma, y el terreno se hundió {geshi21,aira26}. Ese pozo, la caldera de Aira, hoy está lleno de mar.',
        en: 'Sakurajima stands on the southern edge of another, much larger volcano. About 30,000 years ago a giant eruption threw out some 400 km³ of magma, and the ground sank {geshi21,aira26}. That hole, the Aira caldera, is now full of sea.' },
      { es: 'Según un estudio de 2026, el magma de esa erupción pasó menos de 1.000 años listo para salir {aira26}. Para la geología es muy poco. Sakurajima nació después y sigue usando magma de la misma zona.',
        en: 'According to a 2026 study, the magma of that eruption spent less than 1,000 years ready to come out {aira26}. In geological terms that is very little. Sakurajima was born afterwards and still draws magma from the same area.' },
    ] },
    { id: 'watch', h: { es: 'Radiografías con rayos cósmicos', en: 'X-rays with cosmic rays' }, p: [
      { es: 'Del espacio llueven todo el tiempo unas partículas llamadas muones, que atraviesan la roca. Donde hay más roca, pasan menos. Con un detector al pie del volcán se puede ver cómo el cráter se va llenando de ceniza, y cómo la lluvia se la lleva {olah21}.',
        en: 'Particles called muons rain down all the time because of rays from space, and they pass through rock. Where there is more rock, fewer get through. With a detector at the foot of the volcano, scientists can see the crater filling with ash, and the rain washing it away {olah21}.' },
      { es: 'El 15 de agosto de 2015 hubo 887 temblores en un día. Una lámina de magma de 2,3 km de largo abrió la roca casi 2 m, a 1 km bajo el nivel del mar {hotta16}. Subieron la alerta y 77 personas se fueron de sus casas {hotta16}. El magma no salió: a veces se queda en el camino.',
        en: 'On 15 August 2015 there were 887 tremors in one day. A sheet of magma 2.3 km long opened the rock by almost 2 m, 1 km below sea level {hotta16}. The alert was raised and 77 people left their homes {hotta16}. The magma did not come out: sometimes it stops on the way.' },
    ] },
    { id: 'do', h: { es: 'Qué hacer', en: 'What to do' }, p: [
      { es: 'Respetá la zona cerrada alrededor del cráter. El 24 de julio de 2022 hubo piedras que cayeron a más de 2,4 km, y la alerta subió al nivel 5, el más alto {iguchi25}. Si te piden evacuar, andate enseguida. El plan prevé sacar a la gente de la isla en barco, y temprano, antes de que el mar o las nubes ardientes lo impidan {plan21}.',
        en: 'Respect the closed area around the crater. On 24 July 2022 rocks landed more than 2.4 km away, and the alert went up to level 5, the highest {iguchi25}. If you are told to evacuate, leave at once. The plan is to take people off by boat, and early, before the sea or burning clouds prevent it {plan21}.' },
      { es: 'La gente de Sakurajima hace un simulacro de evacuación desde hace más de 50 años {iguchi25}. Más lejos, donde solo caería ceniza, muchos no saben que también podrían tener que irse {iguchi25}.',
        en: 'The people of Sakurajima have held evacuation drills for more than 50 years {iguchi25}. Further away, where only ash would fall, many do not know that they might have to leave too {iguchi25}.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Hace unos 30.000 años', en: 'About 30,000 years ago' }, what: { es: 'La gran erupción que formó la caldera de Aira {geshi21}.', en: 'The great eruption that formed the Aira caldera {geshi21}.' } },
    { date: { es: '1471 a 1476', en: '1471 to 1476' }, what: { es: 'Mucha pómez y lava en las laderas {nishihara22}.', en: 'A lot of pumice, and lava on the slopes {nishihara22}.' } },
    { date: { es: '1779 a 1782', en: '1779 to 1782' }, what: { es: 'La que más lava dio de las cuatro últimas: 1,7 km³ {nishihara22}.', en: 'The one that gave most lava of the last four: 1.7 km³ {nishihara22}.' } },
    { date: { es: '12 de enero de 1914', en: '12 January 1914' }, what: { es: 'La isla queda unida a la península {dike21}.', en: 'The island is joined to the peninsula {dike21}.' } },
    { date: { es: '1946', en: '1946' }, what: { es: 'Sale lava del cráter Showa, casi sin explosiones grandes {nishihara22}.', en: 'Lava flows from the Showa crater, with almost no large explosions {nishihara22}.' } },
    { date: { es: '1955 en adelante', en: '1955 onwards' }, what: { es: 'Explosiones frecuentes en la cima {iguchi25}.', en: 'Frequent explosions at the summit {iguchi25}.' } },
  ],
};
