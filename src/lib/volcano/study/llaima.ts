import type { VolcanoStudyData } from './types';
import { LLAIMA_REFS } from './llaimaRefs';

/*
 * Llaima por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: los cristales de 2008 cuentan cómo subió el magma durante cuatro años, y un terremoto lejano que después lo dejó callado.
 */
const QUIET = { plumeKm: 0.35, plume: 0.1, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const LLAIMA: VolcanoStudyData = {
  num: 357110, dataUrl: '/data/volcano/llaima', model: 'llaima', imageDate: '2026-02-16', photoZoom: 1.2, refs: LLAIMA_REFS,
  intro: {
    es: 'Es uno de los volcanes más grandes y activos de Chile, y desde 2009 casi no se mueve. Los cristales de su erupción de 2008 guardaron el recorrido del magma, y un terremoto lejano puede explicar el silencio que vino después. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.',
    en: 'It is one of the largest and most active volcanoes in Chile, and since 2009 it has barely stirred. The crystals from its 2008 eruption recorded the magma’s journey, and a distant earthquake may explain the silence that followed. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [13.6, 6.2, -5.4], target: [0, 1.75, -0.3], fit: 1.2, cut: 8, night: 0, pulse: 0.1, lake: 2.94, ...QUIET,
      name: { es: 'Una montaña con dos cimas', en: 'A mountain with two summits' },
      text: {
        es: 'El cráter principal mide unos 350 m de ancho {tomo26}. A 1 km hacia el sudeste hay otra cima, más baja, por donde salió la lava de 1957 {tomo26}. En las laderas asoman unos 40 conos chicos de escoria, varios rojizos {tomo26}. Todo lo oscuro que baja de la cima es material volcánico sin bosque. La foto es de febrero de 2026.',
        en: 'The main crater is about 350 m wide {tomo26}. One kilometre to the southeast there is another, lower summit, where the 1957 lava came out {tomo26}. Some 40 small cinder cones dot the slopes, several of them reddish {tomo26}. Everything dark running down from the summit is volcanic material with no forest on it. The photo is from February 2026.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.6, -1.4, 27], target: [0, -5.0, 0], fit: 1.0, cut: 0, night: 0, pulse: 0.35, lake: 2.94, ...QUIET,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'El Llaima tiene dos pisos. Arriba, magma guardado hasta unos 4 km de profundidad. Abajo, una fuente más grande, que un estudio ubica entre 8 y 13 km {bishop18} y otro entre 10 y 18 km {tomo26}. En el medio, una zona de paso donde los sismógrafos no ven nada raro {tomo26}. Los tamaños y las formas son un dibujo.',
        en: 'Llaima has two floors. At the top, magma stored down to about 4 km deep. At the bottom, a larger source, which one study places between 8 and 13 km {bishop18} and another between 10 and 18 km {tomo26}. In between is a passage zone where seismometers see nothing unusual {tomo26}. The sizes and shapes are drawn.',
      },
    },
    {
      id: 'mush', kind: 'inferred', cam: [1.4, 1.6, 8.6], target: [0, 0.75, 0], fit: 1.1, cut: 0, night: 0, pulse: 0.5, lake: 2.94, ...QUIET,
      name: { es: 'Una esponja de cristales', en: 'A sponge of crystals' },
      text: {
        es: 'Cerca de la superficie no hay un gran lago de magma. Hay varios cuerpos finos y parados, como láminas, llenos de cristales {bouvet12}. Es una pasta casi sólida, con magma líquido en los huecos. La mayor parte está entre 2 y 4 km debajo de la cima {ruth18}. Dibujamos cinco láminas, pero nadie sabe cuántas son.',
        en: 'Near the surface there is no great lake of magma. There are several thin, upright bodies, like sheets, packed with crystals {bouvet12}. It is an almost solid paste, with liquid magma in the gaps. Most of it lies 2 to 4 km below the summit {ruth18}. We have drawn five sheets, but nobody knows how many there are.',
      },
    },
    {
      id: 'climb', kind: 'inferred', cam: [2.0, 0.6, 14.5], target: [0, -1.5, 0], fit: 1.05, cut: 0, night: 0.1, pulse: 1, lake: 2.94, lakeFrom: 0.9, plumeKm: 0.5, plume: 0.2, ash: 0.15, fountKm: 0.03, fount: 0, swell: 0.12,
      name: { es: '2004 a 2007: el magma sube', en: '2004 to 2007: the magma climbs' },
      text: {
        es: 'Al menos cuatro años antes de la erupción empezó a entrar magma nuevo, a unos 7 u 8 km bajo la cima {ruth18}. Un año o dos antes estaba entre 4 y 6 km. En los últimos seis meses ya se metía dentro de la montaña {ruth18}. No fue un golpe: se filtró de a poco entre los cristales {ruth18}. Acá pasa en segundos.',
        en: 'At least four years before the eruption, new magma began to arrive, some 7 or 8 km below the summit {ruth18}. A year or two before, it was at 4 to 6 km. In the last six months it was already entering the mountain itself {ruth18}. It was not one big push: it seeped gradually between the crystals {ruth18}. Here it takes seconds.',
      },
    },
    {
      id: 'paroxysm', kind: 'schematic', cam: [6.5, 4.6, 17.5], target: [-0.9, 4.9, 0], fit: 1.0, cut: 0, night: 0.45, pulse: 1, lake: 3.03, plumeKm: 7, plume: 0.95, ash: 0.95, fountKm: 0.9, fount: 1, swell: 0.05,
      name: { es: '1 de enero de 2008', en: '1 January 2008' },
      text: {
        es: 'La tarde de Año Nuevo el volcán explotó con fuerza {news17}. La ceniza pasó los 7 km de altura {bishop18} y hubo que sacar a decenas de turistas que estaban al pie {nasa08}. No se informaron heridos {nasa08}. Hubo pocas señales antes {bishop18}. El 3 de abril de 2009 tuvo otra explosión parecida {bishop18}. La fuente de lava es un dibujo.',
        en: 'On the evening of New Year’s Day the volcano erupted violently {news17}. The ash rose above 7 km {bishop18} and dozens of tourists had to be moved from its base {nasa08}. No injuries were reported {nasa08}. There were few warning signs {bishop18}. On 3 April 2009 there was another similar outburst {bishop18}. The lava fountain is drawn.',
      },
    },
    {
      id: 'lava', kind: 'schematic', cam: [7.2, 6.6, 7.8], target: [1.2, 1.9, 0.1], fit: 1.15, cut: 8, night: 0.35, pulse: 0.7, lake: 3.03, plumeKm: 1.4, plume: 0.45, ash: 0.4, fountKm: 0.2, fount: 0.5, swell: 0, flow: 'lava', flowSet: 'lava', flowKm: 3.4,
      name: { es: 'Lava entre el hielo', en: 'Lava among the ice' },
      text: {
        es: 'Las dos explosiones grandes dejaron también coladas de lava {bishop18}. En 2008, y en otras erupciones, primero salió el magma recién llegado, con mucho gas. Después vino la lava, con más cristales y menos magma nuevo {bouvet13}. La montaña tiene más de 14 km² de hielo {egu21}. El recorrido y el largo de estas coladas son un ejemplo.',
        en: 'Both large outbursts also produced lava flows {bishop18}. In 2008, and in other eruptions, the newly arrived, gas-rich magma came out first. Then came the lava, with more crystals and less new magma {bouvet13}. The mountain holds more than 14 km² of ice {egu21}. The route and length of these flows are an example.',
      },
    },
    {
      id: 'mud', kind: 'schematic', cam: [10.4, 8.6, 12.6], target: [0.4, 1.3, 0.4], fit: 1.25, cut: 8, night: 0, pulse: 0.4, lake: 2.98, plumeKm: 2.4, plume: 0.7, ash: 0.75, fountKm: 0.1, fount: 0, swell: 0, flow: 'mud', flowSet: 'barro',
      name: { es: 'Ríos de barro', en: 'Rivers of mud' },
      text: {
        es: 'Cuando la lava y la ceniza caliente tocan el hielo, el agua se lleva todo lo suelto. Así se forman los lahares, ríos de barro y piedras. Las erupciones de 2008 y 2009 los produjeron {bishop18}, y muchas de las manchas grises de las laderas son rastros de lahares y nubes ardientes {bathke11}. Los recorridos salen del relieve. No son un mapa de peligro.',
        en: 'When lava and hot ash touch the ice, the water carries off everything loose. That is how lahars form: rivers of mud and rocks. The 2008 and 2009 eruptions produced them {bishop18}, and many of the grey patches on the slopes are traces of lahars and searing clouds {bathke11}. The routes come from the terrain. They are not a hazard map.',
      },
    },
    {
      id: 'silence', kind: 'inferred', cam: [2.2, 0.6, 13.0], target: [0, -0.6, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.05, lake: 1.0, lakeFrom: 2.93, plumeKm: 0.2, plume: 0.04, ash: 0, fountKm: 0.03, fount: 0, swell: 0.1,
      name: { es: '2010: un terremoto lo calla', en: '2010: an earthquake silences it' },
      text: {
        es: 'El 27 de febrero de 2010, el terremoto del Maule, de magnitud 8,8, rompió la tierra a 305 km de acá. Las señales del magma cayeron cerca de un 90 % {franco23}. La idea es que el tirón abrió unas grietas y cerró otras: el magma pudo acomodarse abajo sin salir {franco23}. El magma que baja por el conducto es nuestra forma de mostrarlo.',
        en: 'On 27 February 2010 the magnitude 8.8 Maule earthquake broke the ground 305 km from here. The signals from the magma fell by about 90% {franco23}. The idea is that the pull opened some cracks and closed others: the magma could settle below without coming out {franco23}. The magma sinking down the conduit is our way of picturing it.',
      },
    },
    {
      id: 'ignimbrite', kind: 'schematic', cam: [11.5, 9.0, 14.5], target: [0, 2.0, 0], fit: 1.2, cut: 8, night: 0.15, pulse: 1, lake: 3.05, plumeKm: 3.2, plume: 1, ash: 1, fountKm: 0.5, fount: 0.8, swell: 0, flow: 'ash', flowSet: 'nube',
      name: { es: 'Hace 12.600 años', en: '12,600 years ago' },
      text: {
        es: 'La peor erupción conocida del Llaima no hizo una columna alta. El magma rebalsó como leche hirviendo y corrió pegado al suelo en todas direcciones {mar22}. Salieron de 6 a 9 km³ de material, en unas 15 a 17 horas según el cálculo {mar22}. El cono de hoy todavía no existía: lo mostramos sobre la montaña actual.',
        en: 'Llaima’s worst known eruption did not make a tall column. The magma boiled over like milk and raced along the ground in every direction {mar22}. Between 6 and 9 km³ of material came out, in an estimated 15 to 17 hours {mar22}. Today’s cone did not exist yet: we show it on the present mountain.',
      },
    },
  ],
  marks: [
    { at: [0, 3.1, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cráter principal', en: 'Main crater' } },
    { at: [-0.25, 2.91, -0.95], side: 'r', kind: 'measured', stages: [0], text: { es: 'Segunda cima', en: 'Second summit' } },
    { at: [0.7, -0.35, 0.1], side: 'l', kind: 'inferred', stages: [1, 2, 3], text: { es: 'Magma con muchos cristales', en: 'Crystal-rich magma' } },
    { at: [-2.0, -8.7, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Fuente profunda', en: 'Deep source' } },
    { at: [-4.6, -4.2, 0.05], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Rocas más viejas que el volcán', en: 'Rocks older than the volcano' } },
    { at: [1.9, 1.17, 0.05], side: 'l', kind: 'schematic', stages: [2, 3], text: { es: 'Capa de hace 12.600 años', en: 'Layer from 12,600 years ago' } },
    { at: [0.02, 0.5, 0.1], side: 'r', kind: 'inferred', stages: [7], text: { es: 'Magma que no llega a salir', en: 'Magma that never gets out' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 16 de febrero de 2026).', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 16 February 2026).' } },
    { kind: 'inferred', text: { es: 'Las profundidades del magma, sacadas de cristales y de cómo viajan las ondas de los sismos, y los tiempos de la subida.', en: 'The magma depths, taken from crystals and from how earthquake waves travel, and the timing of the climb.' } },
    { kind: 'schematic', text: { es: 'La forma de cada cuerpo, las capas, la profundidad del cráter, la erupción y todos los recorridos de lava, barro y nubes.', en: 'The shape of each body, the layers, the depth of the crater, the eruption and every route of lava, mud and clouds.' } },
  ],
  sections: [
    {
      id: 'diary', h: { es: 'Cristales que llevan un diario', en: 'Crystals that keep a diary' },
      p: [
        {
          es: 'El olivino es un mineral verde que crece dentro del magma. Si llega magma distinto, el borde del cristal cambia, y el cambio avanza hacia adentro a un ritmo conocido. Midiendo hasta dónde llegó se sabe cuánto tiempo pasó {ruth18}. Y las gotitas de magma atrapadas adentro dicen a qué profundidad estaba {ruth18}.',
          en: 'Olivine is a green mineral that grows inside magma. If different magma arrives, the rim of the crystal changes, and the change creeps inwards at a known pace. Measuring how far it got tells how much time went by {ruth18}. And the tiny drops of magma trapped inside tell how deep it was {ruth18}.',
        },
        {
          es: 'En los cristales de 2008 los tiempos van de 37 a 1.375 días {ruth18}. Los de más abajo marcan los tiempos más largos, los de más arriba los más cortos: es el rastro del magma subiendo {ruth18}. Algunos coinciden con los temblores de fines de mayo de 2007 y con tres salidas de ceniza en junio {ruth18}.',
          en: 'In the 2008 crystals the times range from 37 to 1,375 days {ruth18}. The deeper ones record the longest times, the shallower ones the shortest: it is the trail of magma on its way up {ruth18}. Some match the tremors of late May 2007 and three puffs of ash in June {ruth18}.',
        },
      ],
      charts: [{
        title: { es: 'Dónde estaba el magma antes de 2008', en: 'Where the magma was before 2008' }, domain: [0, 11.5],
        note: { es: 'En kilómetros debajo de la cima.', en: 'In kilometres below the summit.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 4, text: { es: '4', en: '4' } }, { at: 8, text: { es: '8 km', en: '8 km' } }],
        rows: [
          { name: { es: '4 años antes o más {ruth18}', en: '4 years before or more {ruth18}' }, from: 6.6, to: 8.6, value: { es: '6,6 a 8,6', en: '6.6 to 8.6' } },
          { name: { es: 'De 200 a 600 días antes {ruth18}', en: '200 to 600 days before {ruth18}' }, from: 3.8, to: 5.7, value: { es: '3,8 a 5,7', en: '3.8 to 5.7' } },
          { name: { es: 'De 3 a 6 meses antes {ruth18}', en: '3 to 6 months before {ruth18}' }, from: 0, to: 4, value: { es: 'menos de 4', en: 'less than 4' }, strong: true },
        ],
      }],
    },
    {
      id: 'depth', h: { es: 'Dos pisos de magma', en: 'Two floors of magma' },
      p: [
        {
          es: 'Las ondas de los sismos van más lento cuando cruzan roca muy caliente o con algo de magma. Con decenas de sismógrafos alrededor del volcán se puede armar una especie de tomografía {tomo26}. La más nueva es de fines de 2026 y todavía no pasó la revisión de otros científicos {tomo26}.',
          en: 'Earthquake waves travel more slowly through rock that is very hot or holds some magma. With dozens of seismometers around the volcano, a kind of CT scan can be built {tomo26}. The newest one is from late 2026 and has not yet been reviewed by other scientists {tomo26}.',
        },
        {
          es: 'Hay acuerdo en que existe magma a poca profundidad y otra fuente más abajo. No hay acuerdo en dónde empieza y termina la de abajo {bishop18,tomo26}.',
          en: 'There is agreement that magma exists at shallow depth and that there is another source further down. There is no agreement on where the lower one begins and ends {bishop18,tomo26}.',
        },
      ],
      charts: [{
        title: { es: 'Profundidad según cada método', en: 'Depth according to each method' }, domain: [0, 24],
        note: { es: 'En kilómetros. Cada trabajo mide desde un punto distinto (la cima, la base o el suelo), así que la comparación es aproximada.', en: 'In kilometres. Each paper measures from a different point (the summit, the base or the ground), so the comparison is approximate.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 6, text: { es: '6', en: '6' } }, { at: 12, text: { es: '12', en: '12' } }, { at: 18, text: { es: '18 km', en: '18 km' } }],
        rows: [
          { name: { es: 'Cristales, depósito principal {ruth18}', en: 'Crystals, main store {ruth18}' }, from: 2, to: 4, value: { es: '2 a 4', en: '2 to 4' }, strong: true },
          { name: { es: 'Tomografía, parte de arriba {tomo26}', en: 'Scan, upper part {tomo26}' }, from: 0, to: 4, value: { es: 'hasta 4', en: 'down to 4' } },
          { name: { es: 'Ondas de sismos lejanos {bishop18}', en: 'Waves from distant quakes {bishop18}' }, from: 8, to: 13, value: { es: '8 a 13', en: '8 to 13' } },
          { name: { es: 'Tomografía, parte de abajo {tomo26}', en: 'Scan, lower part {tomo26}' }, from: 10, to: 18, value: { es: '10 a 18', en: '10 to 18' } },
        ],
      }],
    },
    {
      id: 'debate', h: { es: '¿Se infló o no se infló?', en: 'Did it swell or not?' },
      p: [
        {
          es: 'Antes de una erupción, muchos volcanes se hinchan. En 2011 un equipo miró imágenes de radar del Llaima y vio que bajaba unos 10 cm entre 2003 y 2007, y subía unos 8 cm entre 2007 y 2008 {bathke11}. Calculó un depósito entre 4 y 12 km {bathke11}.',
          en: 'Before an eruption, many volcanoes swell. In 2011 one team looked at radar images of Llaima and saw it sink about 10 cm between 2003 and 2007, then rise about 8 cm between 2007 and 2008 {bathke11}. They worked out a store between 4 and 12 km deep {bathke11}.',
        },
        {
          es: 'En 2015 otro equipo revisó lo mismo y dijo que no: esas marcas eran vapor de agua en el aire, que también demora la señal del radar {remy15}. Según ellos, entre 2003 y 2011 el suelo no se movió de forma que se pueda medir {remy15}. Por eso acá no usamos esa profundidad en los gráficos, y la hinchazón del modelo es un dibujo.',
          en: 'In 2015 another team went over the same data and disagreed: those marks were water vapour in the air, which also delays the radar signal {remy15}. According to them, between 2003 and 2011 the ground did not move by any measurable amount {remy15}. That is why we do not use that depth in the charts, and the swelling in the model is drawn.',
        },
      ],
    },
    {
      id: 'quiet', h: { es: 'El terremoto que lo apagó', en: 'The earthquake that switched it off' },
      p: [
        {
          es: 'Se suele pensar que un gran terremoto despierta volcanes. En el Llaima parece haber pasado lo contrario {franco23}. Después del Maule, las fallas a unos 20 km al sur estuvieron más activas durante unos seis meses, pero el volcán se fue callando {franco23}.',
          en: 'A great earthquake is often thought to wake volcanoes. At Llaima the opposite seems to have happened {franco23}. After Maule, faults about 20 km to the south were more active for some six months, but the volcano went quiet {franco23}.',
        },
        {
          es: 'Es una de las pausas más largas desde 1852, en un volcán que tuvo unas 56 erupciones desde entonces {franco23}. Es un caso raro, y la explicación es una hipótesis bien armada, no una certeza {franco23}. En octubre de 2017 hubo un día con más de 600 sismos muy chicos, y no pasó nada más {news17}.',
          en: 'It is one of the longest pauses since 1852, in a volcano with some 56 eruptions since then {franco23}. It is a rare case, and the explanation is a well-built hypothesis, not a certainty {franco23}. In October 2017 there was a day with more than 600 very small quakes, and nothing more came of it {news17}.',
        },
      ],
    },
    {
      id: 'icequakes', h: { es: 'Temblores que hace el hielo', en: 'Quakes made by ice' },
      p: [
        {
          es: 'No todo temblor en un volcán es magma. En dos meses de 2015 se encontraron más de 1.000 sismos casi idénticos, repetidos en 11 grupos {ice20}. Lo más probable es que los haga el glaciar, que avanza a tirones sobre la roca {ice20}.',
          en: 'Not every tremor on a volcano is magma. In two months of 2015 more than 1,000 nearly identical quakes were found, repeating in 11 groups {ice20}. The likeliest cause is the glacier, sliding over the rock in jerks {ice20}.',
        },
        {
          es: 'En 2019 aparecieron más de 2.000, ligados a la temperatura y al agua de deshielo {ice22}. Distinguirlos importa: confundir hielo con magma puede dar una falsa alarma, o hacer que se pase por alto una de verdad {ice20}.',
          en: 'In 2019 more than 2,000 turned up, linked to temperature and meltwater {ice22}. Telling them apart matters: mistaking ice for magma can raise a false alarm, or cause a real one to be missed {ice20}.',
        },
      ],
    },
    {
      id: 'boil', h: { es: 'Por qué una lava fluida explotó así', en: 'Why such runny lava exploded like that' },
      p: [
        {
          es: 'El magma del Llaima es bastante fluido, y en general el gas se le escapa sin drama. Hace 12.600 años subió tan rápido que se llenó de cristales microscópicos y se puso espeso de golpe {vald21}. El gas quedó atrapado hasta que la presión rompió el magma en pedazos {vald21}.',
          en: 'Llaima’s magma is fairly runny, and gas usually escapes from it without drama. Some 12,600 years ago it rose so fast that it filled with microscopic crystals and suddenly thickened {vald21}. The gas was trapped until the pressure tore the magma to pieces {vald21}.',
        },
        {
          es: 'El depósito se llama ignimbrita Curacautín, como el pueblo vecino. Cerca del volcán tiene por lo menos 30 m de espesor {mar22}. Se pensaba que eran 24 km³ y el cálculo nuevo da de 6 a 9 {mar22}. También se dudaba si dejó una caldera: los autores dicen que no hay pruebas suficientes {mar22}.',
          en: 'The deposit is called the Curacautín ignimbrite, after the nearby town. Close to the volcano it is at least 30 m thick {mar22}. It was thought to be 24 km³, and the new estimate gives 6 to 9 {mar22}. It was also debated whether it left a caldera: the authors say there is not enough evidence {mar22}.',
        },
      ],
    },
    {
      id: 'cones', h: { es: 'Conos en dos lados, y en el otro no', en: 'Cones on two sides, none on the other' },
      p: [
        {
          es: 'Un estudio contó 44 conos chicos, reunidos en dos grupos, y ninguno en la ladera sudeste {sch18}. Cada uno es una salida que el magma encontró al costado del conducto principal. La explicación propuesta es que una falla aprieta la roca de ese lado y no lo deja pasar {sch18}.',
          en: 'One study counted 44 small cones, gathered in two groups, and none on the southeast slope {sch18}. Each is a way out that magma found beside the main conduit. The proposed explanation is that a fault squeezes the rock on that side and will not let it through {sch18}.',
        },
      ],
    },
    {
      id: 'risk', h: { es: 'Qué tener en cuenta', en: 'What to keep in mind' },
      p: [
        {
          es: 'Unas 20.000 personas viven a menos de 30 km, y un ranking chileno lo pone segundo en peligro {tomo26}. El hielo suma los lahares, que bajan por los valles aunque la explosión sea chica. Y en 2008 avisó poco {bishop18}: no conviene confiarse porque esté tranquilo.',
          en: 'Some 20,000 people live within 30 km, and a Chilean ranking puts it second for hazard {tomo26}. The ice adds lahars, which run down the valleys even if the explosion is small. And in 2008 it gave little warning {bishop18}: its being quiet is no reason to relax.',
        },
        {
          es: 'En marzo de 2025 hubo un sismo por rotura de roca, y el volcán siguió en alerta verde, la más baja {news25}. No encontramos noticias de una reactivación hasta diciembre de 2026. Si vas al Parque Conguillío, mirá antes el nivel en el sitio de Sernageomin. Desde el 28 de octubre de 2026 Chile ya no usa colores, sino una escala de 0 a 5 {eav26}.',
          en: 'In March 2025 there was a quake from breaking rock, and the volcano stayed on green alert, the lowest {news25}. We found no news of renewed activity up to December 2026. If you go to Conguillío Park, check the level on the Sernageomin site first. Since 28 October 2026 Chile no longer uses colours, but a scale from 0 to 5 {eav26}.',
        },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace unos 12.600 años', en: 'About 12,600 years ago' }, what: { es: 'Ignimbrita Curacautín: de 6 a 9 km³ en una sola erupción {mar22}.', en: 'Curacautín ignimbrite: 6 to 9 km³ in a single eruption {mar22}.' } },
    { date: { es: 'Hace unos 10.450 años', en: 'About 10,450 years ago' }, what: { es: 'Gran erupción con columna alta, de un magma más espeso {mar22}.', en: 'Large eruption with a tall column, from a thicker magma {mar22}.' } },
    { date: { es: '1751', en: '1751' }, what: { es: 'Mucha lava, desde una boca al sur {dungan21}.', en: 'A great deal of lava, from a vent to the south {dungan21}.' } },
    { date: { es: '1780 a 1790', en: '1780 to 1790' }, what: { es: 'Más lava por la misma zona; desde entonces cambia el tipo de magma {dungan21}.', en: 'More lava from the same area; the kind of magma changes from then on {dungan21}.' } },
    { date: { es: '1955 a 1957', en: '1955 to 1957' }, what: { es: 'Último ciclo fuerte antes del de 2007 {bishop18}, con lava por la segunda cima {tomo26}.', en: 'Last strong cycle before the 2007 one {bishop18}, with lava from the second summit {tomo26}.' } },
    { date: { es: 'Mayo de 2007 a mayo de 2009', en: 'May 2007 to May 2009' }, what: { es: 'Explosiones, lava y lahares. Las mayores, el 1 de enero de 2008 y el 3 de abril de 2009 {bishop18}.', en: 'Explosions, lava and lahars. The largest, on 1 January 2008 and 3 April 2009 {bishop18}.' } },
  ],
};
