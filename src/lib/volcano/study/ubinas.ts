import type { VolcanoStudyData } from './types';
import { UBINAS_REFS } from './ubinasRefs';

/*
 * Ubinas por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: agua caliente y magma en la misma montaña. Por eso explota seguido, y por eso su ladera sur es débil.
 */
const QUIET = { plumeKm: 0.35, plume: 0.14, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const UBINAS: VolcanoStudyData = {
  num: 354020, dataUrl: '/data/volcano/ubinas', model: 'ubinas', imageDate: '2026-10-10', photoZoom: 1.5, refs: UBINAS_REFS,
  intro: { es: 'Es el volcán más activo de Perú y tiene pueblos y chacras a pocos kilómetros, en el valle. Adentro guarda agua caliente encima del magma, y esa mezcla explica buena parte de sus explosiones. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.', en: 'It is Peru’s most active volcano, with villages and farmland a few kilometres away in the valley. Inside, hot water sits above the magma, and that mix explains many of its explosions. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-12.4, 11.4, -10.8], target: [-0.6, 4.3, -0.7], fit: 1.25, cut: 8, night: 0, pulse: 0.25, lake: 5.18, ...QUIET,
      name: { es: 'Un cráter dentro de otro', en: 'A crater inside a crater' },
      text: { es: 'La cima es una caldera, un pozo ancho de 1 × 1,5 km {samaniego20}. Sus paredes caen unos 150 m hasta un piso casi plano, y en ese piso se abre el cráter activo {nasa06}. El punto más alto está a 5.672 m {samaniego20}. Mirá la diferencia entre los lados: al oeste hay una meseta alta y seca; al sudeste, un valle profundo con cultivos.', en: 'The summit is a caldera, a wide pit of 1 × 1.5 km {samaniego20}. Its walls drop about 150 m to an almost flat floor, and the active crater opens in that floor {nasa06}. The highest point is at 5,672 m {samaniego20}. Look at the difference between the sides: to the west there is a high, dry plateau; to the southeast, a deep valley with crops.' },
    },
    {
      id: 'deep', kind: 'inferred', cam: [6.4, -1.4, 37], target: [-0.2, -4.2, 0], fit: 1.0, cut: 0, night: 0, pulse: 0.5, lake: 5.18, ...QUIET, swell: 0.08,
      name: { es: 'Dónde se junta el magma', en: 'Where the magma gathers' },
      text: { es: 'Dos métodos muy distintos apuntan a una zona parecida. Los cristales de lavas viejas se formaron a entre 8 y 15 km bajo la cima {samaniego20}. Las mediciones de cómo conduce la electricidad la roca ven una zona muy conductora de 6 a 14 km bajo el nivel del mar {igp26}. No es una bolsa llena de líquido: sería sobre todo cristales, con menos de un 30 % fundido {torres26}. La hinchazón está exagerada.', en: 'Two very different methods point to a similar zone. Crystals in old lavas formed between 8 and 15 km below the summit {samaniego20}. Measurements of how the rock conducts electricity see a very conductive zone from 6 to 14 km below sea level {igp26}. It is not a pocket full of liquid: it would be mostly crystals, with less than 30% molten {torres26}. The swelling is exaggerated.' },
    },
    {
      id: 'water', kind: 'inferred', cam: [3.4, 5.0, 15.5], target: [0.2, 3.6, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.7, lake: 5.18, ...QUIET,
      name: { es: 'Una montaña con agua caliente', en: 'A mountain full of hot water' },
      text: { es: 'La zona pálida y verdosa es roca empapada de agua muy caliente. Baja desde cerca de la superficie hasta unos 2 km sobre el nivel del mar y se estira unos 10 km de lado a lado {igp26}. El magma tiene que atravesarla para salir. La mayor parte de los temblores se ubica en la columna que une esa agua con el depósito profundo {igp26}. El color y los bordes son un dibujo.', en: 'The pale, greenish zone is rock soaked with very hot water. It goes down from near the surface to about 2 km above sea level and stretches some 10 km from side to side {igp26}. Magma has to pass through it to get out. Most of the tremors are located in the column linking that water with the deep reservoir {igp26}. The colour and the edges are drawn.' },
    },
    {
      id: 'scar', kind: 'measured', cam: [-5.6, 7.9, -9.6], target: [-0.3, 4.7, -1.3], fit: 1.15, cut: 8, night: 0, pulse: 0.25, lake: 5.18, ...QUIET,
      name: { es: 'La ladera que se cayó', en: 'The slope that fell' },
      text: { es: 'Esta es la ladera sur. Hace unos 3.670 años una parte se derrumbó y bajó hacia el valle {igp26}. Las manchas claras son roca que el agua caliente y los gases fueron ablandando. Las mediciones de 2026 ven roca muy fracturada y alterada debajo del lado sudeste, y sus autores creen que se sigue debilitando {torres26}. No significa que esté por caerse: nadie dio una fecha.', en: 'This is the south slope. About 3,670 years ago part of it collapsed and went down towards the valley {igp26}. The pale patches are rock that hot water and gases have been softening. The 2026 measurements see heavily fractured and altered rock beneath the southeast side, and the authors believe it is still weakening {torres26}. That does not mean it is about to fall: nobody has given a date.' },
    },
    {
      id: 'plinian', kind: 'schematic', cam: [-15.5, 12.8, 15.5], target: [-0.6, 9.0, -0.4], fit: 1.3, cut: 8, night: 0.25, pulse: 1, lake: 5.2, plumeKm: 9, plume: 1, ash: 0.75, fountKm: 0.9, fount: 0.6, swell: 0, ashfall: 0.75,
      name: { es: 'La última erupción grande', en: 'The last large eruption' },
      text: { es: 'Fue hace entre 1.000 y 2.000 años {samaniego20}. Un trabajo anterior la ubica entre los años 1000 y 1160: dejó 25 cm de piedra pómez a 40 km de la cima {bv19}. Desde entonces no hubo otra de ese tamaño. La columna del dibujo está recortada para que entre en el cuadro.', en: 'It happened between 1,000 and 2,000 years ago {samaniego20}. An earlier study places it between the years 1000 and 1160: it left 25 cm of pumice 40 km from the summit {bv19}. There has not been another that size since. The column in the drawing is cut short to fit the frame.' },
    },
    {
      id: 'lava2014', kind: 'schematic', cam: [0.55, 6.15, 1.15], target: [0, 5.19, 0], fit: 1.2, cut: 0, night: 0.35, pulse: 0.9, lake: 5.21, lakeFrom: 5.17, plumeKm: 0.5, plume: 0.3, ash: 0.2, fountKm: 0.05, fount: 0.1, swell: 0,
      name: { es: '2014: lava en el fondo', en: '2014: lava at the bottom' },
      text: { es: 'En marzo de 2014 apareció lava fresca en el cráter {nasa14}. A mediados de abril empezaron las explosiones, con una nube de al menos 4.000 m {nasa14}. Hubo un aviso que solo se vio al revisar los datos: antes de las explosiones del 13 al 19 de abril, las ondas sísmicas empezaron a viajar más lento dentro de la montaña {machacca19}.', en: 'In March 2014 fresh lava appeared in the crater {nasa14}. In mid-April the explosions began, with a cloud of at least 4,000 m {nasa14}. There was a warning only seen when the data were reviewed: before the explosions of 13 to 19 April, seismic waves started to travel more slowly inside the mountain {machacca19}.' },
    },
    {
      id: 'july2019', kind: 'schematic', cam: [-13.0, 11.6, 11.0], target: [-1.0, 7.6, -0.6], fit: 1.3, cut: 8, night: 0.75, pulse: 1, lake: 5.2, plumeKm: 6.5, plume: 1, ash: 1, fountKm: 0.7, fount: 0.9, swell: 0, burst: 16, ashfall: 0.6,
      name: { es: '19 de julio de 2019', en: '19 July 2019' },
      text: { es: 'A las 2:28 de la madrugada una explosión levantó una nube de 6.500 m sobre el cráter y tiró piedras hasta a 3,5 km {apaza21}. Salieron unos 4,6 millones de m³ de ceniza. En el pueblo de Ubinas cayeron hasta 4 kg por metro cuadrado, y algo llegó a Oruro, en Bolivia {apaza21}. La altura de la nube está a escala. La explosión se repite para que la puedas mirar.', en: 'At 2:28 in the morning an explosion raised a cloud 6,500 m above the crater and threw rocks up to 3.5 km away {apaza21}. About 4.6 million m³ of ash came out. In the village of Ubinas up to 4 kg fell per square metre, and some reached Oruro, in Bolivia {apaza21}. The cloud height is to scale. The explosion repeats so you can watch it.' },
    },
    {
      id: 'mud', kind: 'schematic', cam: [-9.6, 9.8, -13.6], target: [-2.0, 3.9, -3.4], fit: 1.15, cut: 8, night: 0.1, pulse: 0.25, lake: 5.18, ...QUIET, ashfall: 0.35, flow: 'mud', flowSet: 'barro', flowKm: 14,
      name: { es: 'Cuando llueve sobre la ceniza', en: 'When it rains on the ash' },
      text: { es: 'Con las lluvias de verano la ceniza suelta baja como barro, sobre todo por la quebrada Volcanmayo, hacia el río Ubinas {igplah21}. Pasa aunque el volcán esté quieto: hubo uno el 20 de enero de 2026 {andina26}. El de febrero de 2016 tapó el río Tambo con un dique de 1,5 km de largo {igplah21}. Los recorridos de la animación siguen la pendiente y no son un mapa de peligro.', en: 'With the summer rains the loose ash comes down as mud, mostly along the Volcanmayo ravine, towards the Ubinas river {igplah21}. It happens even when the volcano is quiet: there was one on 20 January 2026 {andina26}. The one in February 2016 blocked the Tambo river with a dam 1.5 km long {igplah21}. The routes in the animation follow the slope and are not a hazard map.' },
    },
  ],
  marks: [
    { at: [0.05, 5.4, 0.1], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cráter activo', en: 'Active crater' } },
    { at: [-4.49, 3.40, -4.54], side: 'r', kind: 'measured', stages: [0, 7], text: { es: 'Pueblo de Ubinas', en: 'Ubinas village' } },
    { at: [-1.58, 3.81, -3.94], side: 'l', kind: 'measured', stages: [7], text: { es: 'Querapi', en: 'Querapi' } },
    { at: [2.3, -7.0, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Zona con magma', en: 'Magma zone' } },
    { at: [3.0, 3.4, 0.1], side: 'r', kind: 'inferred', stages: [1, 2], text: { es: 'Roca con agua caliente', en: 'Rock with hot water' } },
    { at: [0.0, 1.6, 0.05], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Por acá sube el magma', en: 'Magma rises here' } },
    { at: [-0.3, 5.0, -1.1], side: 'r', kind: 'measured', stages: [3], text: { es: 'Ladera sur', en: 'South slope' } },
    { at: [0.02, 5.2, 0.02], side: 'r', kind: 'schematic', stages: [5], text: { es: 'Lava de 2014', en: '2014 lava' } },
    { at: [0.3, 5.41, 0.02], side: 'r', kind: 'measured', stages: [5], text: { es: 'Piso de la caldera', en: 'Caldera floor' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 10 de octubre de 2026).', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 10 October 2026).' } },
    { kind: 'inferred', text: { es: 'La profundidad de la zona con magma, la extensión de la roca con agua caliente y la columna que las une.', en: 'The depth of the magma zone, the extent of the rock with hot water and the column linking them.' } },
    { kind: 'schematic', text: { es: 'La forma de cada cuerpo de magma, el fondo del cráter, las capas de roca, las columnas de ceniza y los recorridos del barro.', en: 'The shape of each magma body, the crater floor, the rock layers, the ash columns and the mud routes.' } },
  ],
  sections: [
    {
      id: 'depth', h: { es: '¿A qué profundidad está el magma?', en: 'How deep is the magma?' },
      p: [
        { es: 'Los cristales guardan la presión a la que crecieron. Los de las lavas ricas en sílice del Ubinas dan entre 8 y 15 km bajo la cima {samaniego20}. El otro método, el magnetotelúrico, mide en la superficie señales eléctricas naturales: el magma y el agua salada conducen mejor que la roca seca. En 33 puntos de medición apareció una zona conductora de 6 a 14 km bajo el nivel del mar, corrida un poco al noreste {igp26}.', en: 'Crystals keep a record of the pressure at which they grew. Those in Ubinas’s silica-rich lavas give between 8 and 15 km below the summit {samaniego20}. The other method, magnetotellurics, measures natural electrical signals at the surface: magma and salty water conduct better than dry rock. At 33 measuring points a conductive zone appeared from 6 to 14 km below sea level, shifted slightly to the northeast {igp26}.' },
        { es: 'Ojo con la referencia. La cima está a casi 5,7 km sobre el mar, así que “14 km bajo el mar” son casi 20 bajo la cima. Puestos en la misma regla, los dos resultados se superponen solo en parte. El trabajo más nuevo, con más puntos, da de 5 a 13 km para esta zona y agrega dos más abajo, a 14-25 y a 32-40 km {torres26}. Esas dos quedan fuera del dibujo.', en: 'Mind the reference. The summit is almost 5.7 km above the sea, so “14 km below sea level” is almost 20 below the summit. Placed on the same ruler, the two results overlap only in part. The newest study, with more points, gives 5 to 13 km for this zone and adds two more below, at 14-25 and 32-40 km {torres26}. Those two fall outside the drawing.' },
      ],
      charts: [{
        title: { es: 'Lo que hay debajo, medido desde la cima', en: 'What lies below, measured from the summit' }, domain: [0, 21],
        note: { es: 'En kilómetros bajo la cima. Pasamos a esta regla los datos dados desde el nivel del mar, sumando los 5,7 km de altura.', en: 'In kilometres below the summit. We converted to this ruler the figures given from sea level, adding the 5.7 km of height.' },
        ticks: [{ at: 0, text: { es: 'cima', en: 'summit' } }, { at: 5.7, text: { es: 'nivel del mar', en: 'sea level' } }, { at: 15, text: { es: '15 km', en: '15 km' } }],
        rows: [
          { name: { es: 'Roca con agua caliente {igp26}', en: 'Rock with hot water {igp26}' }, from: 0.3, to: 3.7, value: { es: 'hasta 3,7', en: 'down to 3.7' } },
          { name: { es: 'Magma, según los cristales {samaniego20}', en: 'Magma, from crystals {samaniego20}' }, from: 8, to: 15, value: { es: '8 a 15', en: '8 to 15' }, strong: true },
          { name: { es: 'Zona conductora {igp26}', en: 'Conductive zone {igp26}' }, from: 11.7, to: 19.7, value: { es: '11,7 a 19,7', en: '11.7 to 19.7' }, strong: true },
        ],
      }],
    },
    {
      id: 'change', h: { es: 'Por qué ya no hace erupciones tan grandes', en: 'Why its eruptions are no longer so large' },
      p: [
        { es: 'Las erupciones más viejas de esta etapa sacaron magma con mucha sílice, espeso y a unos 800-850 °C {samaniego20}. El de ahora tiene menos sílice, sale más caliente, a cerca de 1.000 °C, y probablemente viene de más abajo {samaniego20}.', en: 'The oldest eruptions of this period brought out silica-rich magma, thick and at about 800-850 °C {samaniego20}. Today’s has less silica, comes out hotter, at around 1,000 °C, and probably comes from deeper down {samaniego20}.' },
        { es: 'Según ese trabajo, el volcán está en una etapa de recarga: entra magma nuevo desde abajo, pero no hay señales de que se haya vuelto a armar el depósito espeso que alimentaba las erupciones grandes {samaniego20}. Es una buena noticia para hoy, no una garantía para siempre.', en: 'According to that study, the volcano is in a recharge phase: new magma comes in from below, but there is no sign that the thick reservoir that fed the large eruptions has built up again {samaniego20}. That is good news for today, not a guarantee forever.' },
      ],
      charts: [{
        title: { es: 'Cuánta sílice tiene el magma', en: 'How much silica the magma has' }, domain: [50, 75],
        note: { es: 'En porcentaje del peso. Más sílice quiere decir magma más espeso, que retiene mejor el gas.', en: 'As a percentage of weight. More silica means thicker magma, which holds gas better.' },
        ticks: [{ at: 50, text: { es: '50 %', en: '50%' } }, { at: 60, text: { es: '60 %', en: '60%' } }, { at: 70, text: { es: '70 %', en: '70%' } }],
        rows: [
          { name: { es: 'La más vieja, hace más de 10.000 años {samaniego20}', en: 'The oldest, over 10,000 years ago {samaniego20}' }, from: 69, to: 71, value: { es: '69 a 71', en: '69 to 71' } },
          { name: { es: 'Varias posteriores {samaniego20}', en: 'Several later ones {samaniego20}' }, from: 62, to: 69, value: { es: '62 a 69', en: '62 to 69' } },
          { name: { es: 'Las de los últimos siglos {samaniego20}', en: 'Those of recent centuries {samaniego20}' }, from: 55, to: 57, value: { es: '55 a 57', en: '55 to 57' }, strong: true },
        ],
      }],
    },
    {
      id: 'warning', h: { es: '¿Avisa antes de explotar?', en: 'Does it give warning before exploding?' },
      p: [
        { es: 'A veces, y con poco tiempo. Entre 2006 y 2008 se estudiaron 143 explosiones: en promedio, cierto tipo de temblor se aceleraba en las 2 o 3 horas anteriores {traversa11}. Sirve, pero falla. Con alarmas prendidas el 17 % del tiempo se habría anticipado el 63 % de las explosiones, y el 58 % de las alarmas habrían sido falsas {traversa11}.', en: 'Sometimes, and at short notice. Between 2006 and 2008, 143 explosions were studied: on average, a certain type of tremor sped up in the 2 or 3 hours before {traversa11}. It helps, but it fails. With alarms on for 17% of the time, 63% of the explosions would have been anticipated, and 58% of the alarms would have been false {traversa11}.' },
        { es: 'En 2019 las señales llegaron con meses. El gas azufrado pasó de unos cientos de toneladas por día a más de 1.000 entre enero y junio, y a más de 4.000 durante junio {apaza21}. Después vinieron sismos bajo el volcán y, el 19 de julio, la explosión {apaza21}.', en: 'In 2019 the signs came months ahead. Sulphur gas went from a few hundred tonnes a day to over 1,000 between January and June, and to more than 4,000 during June {apaza21}. Then came quakes beneath the volcano and, on 19 July, the explosion {apaza21}.' },
        { es: 'El gas que sale es casi todo vapor de agua: 96 de cada 100 moléculas en noviembre de 2015 {moussallam17}.', en: 'The gas that comes out is almost all water vapour: 96 out of every 100 molecules in November 2015 {moussallam17}.' },
      ],
    },
    {
      id: 'people', h: { es: 'Vivir en el valle', en: 'Living in the valley' },
      p: [
        { es: 'Querapi está a unos 4 km del volcán. En abril de 2006 el gobierno pidió ayuda a las fuerzas armadas para sacar a 42 familias de ahí {reuters06}. Muchos no querían irse por sus animales y sus cultivos, y otros vendieron el ganado por muy poco {reuters06}. El ganado se enfermaba o moría por comer pasto con ceniza {nasa06}.', en: 'Querapi is about 4 km from the volcano. In April 2006 the government asked the armed forces to help move 42 families out {reuters06}. Many did not want to leave because of their animals and crops, and others sold their cattle for very little {reuters06}. Livestock fell ill or died from eating ash-covered grass {nasa06}.' },
        { es: 'En 2014 volvieron a evacuar a miles de personas y animales, sobre todo llamas y alpacas {nasa14}. Una revisión calcula que unas 5.000 personas viven expuestas, en el valle del río Ubinas y a menos de 15 km de la cima {bv19}.', en: 'In 2014 thousands of people and animals, mostly llamas and alpacas, were evacuated again {nasa14}. One review estimates that some 5,000 people live exposed, in the Ubinas river valley and within 15 km of the summit {bv19}.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'Está tranquilo. La última erupción empezó el 22 de junio de 2023 {carpio24} y las últimas cenizas salieron en mayo de 2024 {andina25}. En marzo de 2025 la alerta bajó a verde {andina25}, y verde seguía en el boletín del 1 de diciembre de 2026 {bol26}.', en: 'It is quiet. The last eruption began on 22 June 2023 {carpio24} and the last ash came out in May 2024 {andina25}. In March 2025 the alert was lowered to green {andina25}, and it was still green in the bulletin of 1 December 2026 {bol26}.' },
        { es: 'Tranquilo no quiere decir apagado: en 25 años tuvo cuatro erupciones {andina25}. Y en la época de lluvias, de diciembre a marzo, el barro puede bajar igual {igplah21}. Si estás en el valle y llueve fuerte, alejate de las quebradas. Los avisos oficiales son los del IGP y el INGEMMET.', en: 'Quiet does not mean extinct: it had four eruptions in 25 years {andina25}. And in the rainy season, from December to March, mud can come down all the same {igplah21}. If you are in the valley and it rains hard, stay away from the ravines. Official notices come from IGP and INGEMMET.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace unos 450.000 a 370.000 años', en: 'About 450,000 to 370,000 years ago' }, what: { es: 'Se forma el primer volcán, Ubinas I, casi todo de lava. Al final se derrumba una parte {samaniego20}.', en: 'The first volcano, Ubinas I, is built, almost all lava. At the end part of it collapses {samaniego20}.' } },
    { date: { es: 'Hace entre 25.000 y 10.000 años', en: 'Between 25,000 and 10,000 years ago' }, what: { es: 'Varias erupciones muy grandes abren la caldera de la cima {samaniego20}.', en: 'Several very large eruptions open the summit caldera {samaniego20}.' } },
    { date: { es: 'Hace unos 3.670 años', en: 'About 3,670 years ago' }, what: { es: 'Se derrumba parte de la ladera sur {igp26}.', en: 'Part of the south slope collapses {igp26}.' } },
    { date: { es: 'Hace entre 1.000 y 2.000 años', en: 'Between 1,000 and 2,000 years ago' }, what: { es: 'Última erupción muy grande {samaniego20}.', en: 'Last very large eruption {samaniego20}.' } },
    { date: { es: '1667', en: '1667' }, what: { es: 'La mayor de los últimos siglos, con nubes ardientes en la parte alta {samaniego20}.', en: 'The largest of recent centuries, with burning clouds on the upper slopes {samaniego20}.' } },
    { date: { es: '2006 a 2009', en: '2006 to 2009' }, what: { es: 'Explosiones y ceniza. Evacúan Querapi {samaniego20,reuters06}.', en: 'Explosions and ash. Querapi is evacuated {samaniego20,reuters06}.' } },
    { date: { es: '2013 a 2017', en: '2013 to 2017' }, what: { es: 'Lava en el cráter y explosiones fuertes en abril de 2014 {samaniego20,nasa14}.', en: 'Lava in the crater and strong explosions in April 2014 {samaniego20,nasa14}.' } },
    { date: { es: '2019', en: '2019' }, what: { es: 'El 19 de julio, una de las explosiones con más energía de esa década {apaza21}.', en: 'On 19 July, one of the most energetic explosions of that decade {apaza21}.' } },
    { date: { es: 'Junio de 2023 a mayo de 2024', en: 'June 2023 to May 2024' }, what: { es: 'Explosiones hasta septiembre de 2023 y ceniza hasta mayo de 2024 {carpio24,andina25}.', en: 'Explosions until September 2023 and ash until May 2024 {carpio24,andina25}.' } },
  ],
};
