import type { VolcanoStudyData } from './types';
import { LANIN_REFS } from './laninRefs';

/*
 * Lanín por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un cono casi perfecto que nadie vio en erupción. Lava espesa por la cima, que quedó tapada, y lava fluida por los costados.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const LANIN: VolcanoStudyData = {
  num: 357122, dataUrl: '/data/volcano/lanin', model: 'lanin', imageDate: '2026-04-02', photoZoom: 1.5, refs: LANIN_REFS,
  intro: {
    es: 'Está en el límite entre Neuquén y la Araucanía chilena, y es el cono que cualquiera dibujaría si le piden un volcán. No hay registro de que alguien lo haya visto en erupción, pero no está muerto. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.',
    en: 'It stands on the border between Neuquén, Argentina, and the Araucanía region of Chile, and it is the cone anyone would draw if asked for a volcano. There is no record of anyone seeing it erupt, but it is not dead. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [12.6, 6.4, 13.6], target: [0, 1.9, 0], fit: 1.2, cut: 8, night: 0, pulse: 0.05, lake: -5.7, ...QUIET,
      name: { es: 'Un cono casi perfecto', en: 'An almost perfect cone' },
      text: {
        es: 'Se levanta unos 2.500 m sobre el terreno de alrededor {lara04}. La cumbre está a 3.776 m según la cifra que se usa en Argentina {fennell14}, y a 3.747 según el estudio geológico chileno {lara04}. Es angosto y parejo porque lo armaron sobre todo coladas de lava apiladas, no grandes explosiones {lara04}. Arriba lo tapa un casquete de hielo {oavv}.',
        en: 'It rises some 2,500 m above the ground around it {lara04}. The summit is at 3,776 m by the figure used in Argentina {fennell14}, and at 3,747 by the Chilean geological study {lara04}. It is narrow and even because it was built mostly by stacked lava flows, not by great explosions {lara04}. An ice cap covers the top {oavv}.',
      },
    },
    {
      id: 'layers', kind: 'inferred', cam: [3.4, 3.4, 12.4], target: [0.1, 1.95, 0], fit: 1.35, cut: 0, night: 0, pulse: 0.05, lake: -5.7, ...QUIET,
      name: { es: 'Un volcán encima de otro', en: 'One volcano on top of another' },
      text: {
        es: 'El de hoy creció sobre los restos de uno más viejo, de más de 200.000 años, que los glaciares gastaron {lara04}. De ese quedan paredes de lava clara de hasta 300 m, partidas en columnas {lara04}. Encima vienen capas casi planas y después el cono {lara04}. Abajo de todo hay granito y rocas mucho más antiguas {lara04}. El corte es un dibujo hecho a partir de lo que asoma en las laderas.',
        en: 'Today’s volcano grew on the remains of an older one, more than 200,000 years old, worn down by glaciers {lara04}. What is left of it are walls of pale lava up to 300 m thick, split into columns {lara04}. On top come almost flat layers and then the cone {lara04}. Beneath it all lie granite and much older rocks {lara04}. The section is a drawing based on what crops out on the slopes.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.8, -2.0, 29], target: [0, -5.2, 0], fit: 1.0, cut: 0, night: 0, pulse: 0.35, lake: -5.7, ...QUIET, swell: 0.08,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'Los cristales de las lavas guardan la presión a la que se formaron. Por ellos se sabe que el magma esperó a unos 6,5 a 15 km de hondo, a entre 985 y 1.089 °C {morgan24}. No era una olla de líquido, sino algo parecido a arena mojada: muchos cristales con magma entre medio {morgan24}. Cada tanto entraba desde abajo otro magma más caliente, que aflojaba esa mezcla {morgan24}.',
        en: 'The crystals in the lavas record the pressure at which they formed. They show that magma waited some 6.5 to 15 km down, at between 985 and 1,089 °C {morgan24}. It was not a pot of liquid but something like wet sand: many crystals with magma in between {morgan24}. Now and then a hotter magma came in from below and loosened that mixture {morgan24}.',
      },
    },
    {
      id: 'collapse', kind: 'schematic', cam: [-12.0, 8.2, -10.4], target: [-1.2, 1.9, -1.0], fit: 1.25, cut: 8, night: 0, pulse: 0.2, lake: -1, plumeKm: 0.8, plume: 0.25, ash: 0.6, fountKm: 0.03, fount: 0, swell: 0, flow: 'mud', flowSet: 'avalancha', flowKm: 5,
      name: { es: 'Se cae la punta', en: 'The top falls off' },
      text: {
        es: 'Después de la última época de hielo, hace menos de 14.000 años, se hundió la parte alta del cono {fennell14}. Por la ladera argentina bajaron dos avalanchas de roca. La primera movió unos 25 millones de m³ y llegó a trepar los cerros que rodean al volcán {fennell14}. La marca sería el escalón que se nota a unos 2.600 m, aunque los glaciares también pueden dejar una forma parecida {lara04}.',
        en: 'After the last ice age, less than 14,000 years ago, the upper part of the cone sank {fennell14}. Two rock avalanches ran down the Argentine side. The first moved some 25 million m³ and even climbed the hills that surround the volcano {fennell14}. The scar would be the step visible at about 2,600 m, although glaciers can leave a similar shape {lara04}.',
      },
    },
    {
      id: 'dome', kind: 'schematic', cam: [2.6, 5.0, 8.4], target: [0, 2.75, 0], fit: 1.1, cut: 0, night: 0.12, pulse: 0.75, lake: 3.66, lakeFrom: 0.6, plumeKm: 0.9, plume: 0.4, ash: 0.5, fountKm: 0.05, fount: 0.1, swell: 0,
      name: { es: 'Hace unos 2.200 años: el tapón', en: 'Some 2,200 years ago: the plug' },
      text: {
        es: 'Por la cima salió una lava tan espesa que casi no corría. Se amontonó en un domo, que sigue ahí {lara04}. En algún momento una parte se desarmó y bajó como una nube ardiente de ceniza y bloques. La madera o los restos que quemó permiten fecharla: 2.170 años, con 70 de margen {lara04}. El domo quedó como un corcho en la salida principal.',
        en: 'Out of the summit came a lava so thick it hardly flowed. It piled up into a dome that is still there {lara04}. At some point part of it crumbled and ran down as a burning cloud of ash and blocks. The remains it burned give the date: 2,170 years, give or take 70 {lara04}. The dome was left like a cork in the main outlet.',
      },
    },
    {
      id: 'coulee', kind: 'schematic', cam: [6.4, 6.8, 14.2], target: [0.1, 1.9, 1.7], fit: 1.2, cut: 8, night: 0.35, pulse: 0.6, lake: 3.66, plumeKm: 0.9, plume: 0.35, ash: 0.35, fountKm: 0.05, fount: 0.1, swell: 0, flow: 'lava', flowSet: 'domo', flowKm: 6,
      name: { es: 'La colada gruesa del norte', en: 'The thick flow on the north side' },
      text: {
        es: 'Del domo salió una lengua de bloques hacia el norte. Tiene unos 25 m de alto y llega hasta 6 km {lara04}. Con el domo suma unos 0,45 km³ {lara04}. Todavía se ve desde el paso Mamuil Malal, y por el surco que quedó al costado bajan barro y piedras {lara04}. El recorrido de esta animación sigue la pendiente de hoy; no es un mapa de la colada.',
        en: 'A tongue of blocks came out of the dome towards the north. It is about 25 m high and reaches up to 6 km {lara04}. Together with the dome it adds up to about 0.45 km³ {lara04}. It can still be seen from the Mamuil Malal pass, and mud and stones come down the groove left beside it {lara04}. The route in this animation follows today’s slope; it is not a map of the flow.',
      },
    },
    {
      id: 'flank', kind: 'schematic', cam: [6.0, 5.4, 10.4], target: [1.1, 2.0, 0], fit: 1.15, cut: 0, night: 0.3, pulse: 0.9, lake: 2.9, lakeFrom: 0.4, ventX: 1.12, from: [1.12, 2.93, 0], plumeKm: 0.6, plume: 0.3, ash: 0.1, fountKm: 0.14, fount: 0.75, swell: 0, flow: 'lava', flowSet: 'oeste', flowKm: 5,
      name: { es: 'Si la cima está tapada, sale por el costado', en: 'If the top is blocked, it comes out the side' },
      text: {
        es: 'El basalto es más caliente y corre fácil. En el Lanín salió por los costados: al oeste y al sur, desde unos 3.000 m de altura, y al norte, desde unos 2.600 {lara04}. La idea es que la lava espesa sella la salida central y el basalto busca otra grieta {lara04}. En la ladera norte hay una prueba de que fue casi al mismo tiempo: basalto que corrió por el canal de una colada espesa anterior {lara04}.',
        en: 'Basalt is hotter and flows easily. At Lanín it came out of the sides: to the west and south from about 3,000 m up, and to the north from about 2,600 {lara04}. The idea is that the thick lava seals the central outlet and the basalt finds another crack {lara04}. The north slope holds evidence that they came almost together: basalt that ran down the channel of an earlier thick flow {lara04}.',
      },
    },
    {
      id: 'ice', kind: 'schematic', cam: [-9.6, 7.6, 12.4], target: [-0.6, 1.7, 0.6], fit: 1.25, cut: 8, night: 0, pulse: 0.05, lake: -5.7, ...QUIET, flow: 'mud', flowSet: 'barro',
      name: { es: 'El peligro de todos los días', en: 'The everyday danger' },
      text: {
        es: 'Para que baje barro del Lanín no hace falta una erupción. La ladera es muy empinada, tiene hielo y nieve arriba, y los glaciares que se achican dejan montones de piedra suelta {lara04}. Con agua, eso baja como un río de barro hacia los valles, sobre todo al norte y al sur {lara04}. Si además hubiera una erupción, el calor derretiría hielo de golpe.',
        en: 'Mud can come down Lanín without an eruption. The slope is very steep, with ice and snow on top, and shrinking glaciers leave heaps of loose rock {lara04}. Add water and it comes down as a river of mud into the valleys, mainly to the north and south {lara04}. If there were an eruption as well, the heat would melt ice all at once.',
      },
    },
  ],
  marks: [
    { at: [0, 3.75, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cumbre', en: 'Summit' } },
    { at: [0.05, 3.45, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Domo que tapa la salida', en: 'Dome plugging the outlet' } },
    { at: [3.0, 1.16, 0.05], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Restos del volcán viejo', en: 'Remains of the old volcano' } },
    { at: [-4.2, 0.4, 0.05], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Granito y rocas muy antiguas', en: 'Granite and very old rocks' } },
    { at: [1.8, -6.0, 0.1], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Mezcla de cristales y magma', en: 'Mix of crystals and magma' } },
    { at: [0.6, -13.0, 0.1], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Llega basalto de más abajo', en: 'Basalt arrives from below' } },
    { at: [0.05, 2.4, 0.1], side: 'r', kind: 'schematic', stages: [4], text: { es: 'Lava espesa', en: 'Thick lava' } },
    { at: [0.0, 3.2, 0.1], side: 'r', kind: 'schematic', stages: [6], text: { es: 'Tapón frío', en: 'Cold plug' } },
    { at: [1.12, 2.93, 0], side: 'l', kind: 'schematic', stages: [6], text: { es: 'Boca del costado', en: 'Side vent' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 2 de abril de 2026).', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 2 April 2026).' } },
    { kind: 'inferred', text: { es: 'La profundidad del magma, sacada de los cristales, y el orden de las capas, sacado de lo que asoma en las laderas.', en: 'The depth of the magma, taken from crystals, and the order of the layers, taken from what crops out on the slopes.' } },
    { kind: 'schematic', text: { es: 'La forma de cada cuerpo de magma y de cada capa, el tapón, las erupciones y todos los recorridos de lava, barro y roca.', en: 'The shape of each magma body and each layer, the plug, the eruptions and every route of lava, mud and rock.' } },
  ],
  sections: [
    {
      id: 'asleep', h: { es: '¿Está apagado?', en: 'Is it extinct?' },
      p: [
        {
          es: 'No. Está dormido, y se lo considera activo {oavv}. No hay erupciones registradas desde que hay crónicas, en el siglo XVI {lara04}, ni salidas de gas a la vista {oavv}. Un diario contó que había entrado en actividad después de un terremoto de 1906, pero un estudio de esa época lo descartó {lara04}.',
          en: 'No. It is asleep, and is considered active {oavv}. No eruptions have been recorded since written accounts began in the 16th century {lara04}, nor is any gas seen coming out {oavv}. A newspaper reported that it had become active after an earthquake in 1906, but a study from that time ruled it out {lara04}.',
        },
        {
          es: 'Lo que hizo antes se fecha con restos quemados que quedaron en la ceniza. La última fecha segura es de hace unos 1.650 años, y la lava del norte salió entre esa y la de 2.170 {lara04}. Algunos conos chicos de la ladera están tan enteros que podrían tener menos de 700 años {lara04}.',
          en: 'What it did before is dated from burned remains left in the ash. The last firm date is about 1,650 years ago, and the northern lava came out between that one and the one of 2,170 {lara04}. Some small cones on the slope are so well preserved that they could be less than 700 years old {lara04}.',
        },
      ],
      charts: [{
        title: { es: 'Nubes ardientes con fecha', en: 'Dated burning clouds' }, domain: [0, 12200],
        note: { es: 'En años antes de 1950, por carbono 14 y sin ajustar al calendario. La de 10.540 está al pie de la ladera argentina y podría ser del Lanín o de su vecino Quetrupillán.', en: 'In years before 1950, by carbon-14 and not adjusted to the calendar. The one of 10,540 lies at the foot of the Argentine slope and could be from Lanín or from its neighbour Quetrupillán.' },
        ticks: [{ at: 0, text: { es: '1950', en: '1950' } }, { at: 2500, text: { es: '2.500', en: '2,500' } }, { at: 5000, text: { es: '5.000', en: '5,000' } }, { at: 7500, text: { es: '7.500', en: '7,500' } }, { at: 10000, text: { es: '10.000', en: '10,000' } }],
        rows: [
          { name: { es: 'Sobre la lava del norte {lara04}', en: 'On top of the northern lava {lara04}' }, from: 1650, value: { es: '1.650', en: '1,650' }, strong: true },
          { name: { es: 'Caída del domo de la cima {lara04}', en: 'Crumbling of the summit dome {lara04}' }, from: 2170, value: { es: '2.170', en: '2,170' }, strong: true },
          { name: { es: 'Orilla del lago Tromen {lara04}', en: 'Shore of Lake Tromen {lara04}' }, from: 2460, value: { es: '2.460', en: '2,460' } },
          { name: { es: 'Orilla del lago Tromen, más abajo {lara04}', en: 'Shore of Lake Tromen, lower down {lara04}' }, from: 9810, value: { es: '9.810', en: '9,810' } },
          { name: { es: 'Orilla del lago Huechulafquen {lara04}', en: 'Shore of Lake Huechulafquen {lara04}' }, from: 10540, value: { es: '10.540', en: '10,540' } },
        ],
      }],
    },
    {
      id: 'two', h: { es: 'Dos lavas muy distintas', en: 'Two very different lavas' },
      p: [
        {
          es: 'El Lanín saca casi siempre una de dos: basalto, fluido, o dacita, espesa y clara. En el medio hay muy poco {lara04}. El estudio de 2004 lo explica así: queda magma quieto, se le forman cristales, y lo que sobra se vuelve espeso {lara04}. Un trabajo de 2024 agrega que entra magma nuevo y rompe la mezcla de cristales {morgan24}.',
          en: 'Lanín almost always gives one of two things: basalt, which is runny, or dacite, which is thick and pale. There is very little in between {lara04}. The 2004 study explains it this way: magma sits still, crystals form in it, and what is left over turns thick {lara04}. A 2024 paper adds that new magma comes in and breaks up the mixture of crystals {morgan24}.',
        },
        {
          es: 'Sobre la profundidad no hay una sola respuesta. Una tesis de la Universidad de Concepción encuentra dos depósitos: uno de 1,2 a 10 km y otro de 19 a 25 {contreras24}. En nuestro bloque el segundo queda más abajo del borde y no se ve.',
          en: 'There is no single answer on depth. A thesis from the University of Concepción finds two reservoirs: one at 1.2 to 10 km and another at 19 to 25 {contreras24}. In our block the second lies below the bottom edge and is not shown.',
        },
      ],
      charts: [{
        title: { es: 'Dónde esperó el magma', en: 'Where the magma waited' }, domain: [0, 29],
        note: { es: 'Profundidad en kilómetros, calculada con minerales de las lavas. Según los resúmenes de los dos trabajos.', en: 'Depth in kilometres, worked out from minerals in the lavas. As given in the abstracts of the two papers.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 5, text: { es: '5', en: '5' } }, { at: 10, text: { es: '10', en: '10' } }, { at: 15, text: { es: '15', en: '15' } }, { at: 20, text: { es: '20 km', en: '20 km' } }],
        rows: [
          { name: { es: 'Depósito con cristales {morgan24}', en: 'Crystal-rich reservoir {morgan24}' }, from: 6.5, to: 15, value: { es: '6,5 a 15', en: '6.5 to 15' }, strong: true },
          { name: { es: 'Tesis: el de arriba {contreras24}', en: 'Thesis: the upper one {contreras24}' }, from: 1.2, to: 10, value: { es: '1,2 a 10', en: '1.2 to 10' } },
          { name: { es: 'Tesis: el de abajo {contreras24}', en: 'Thesis: the lower one {contreras24}' }, from: 19, to: 25.3, value: { es: '19 a 25,3', en: '19 to 25.3' } },
        ],
      }],
    },
    {
      id: 'sides', h: { es: 'Más salidas de las que se pensaba', en: 'More outlets than was thought' },
      p: [
        {
          es: 'En 2004 parecía que las bocas laterales eran pocas {lara04}. Después se encontraron cuatro conos chicos en la ladera argentina {fennell14}, y en 2022 otro equipo describió cuatro erupciones laterales que nadie había anotado, desde basalto hasta traquita, una lava clara y espesa {balbis22}.',
          en: 'In 2004 the side vents seemed to be few {lara04}. Later, four small cones were found on the Argentine slope {fennell14}, and in 2022 another team described four side eruptions nobody had recorded, ranging from basalt to trachyte, a pale and thick lava {balbis22}.',
        },
        {
          es: 'El Lanín está en la punta de una fila de volcanes de 60 km, con el Villarrica y el Quetrupillán {lara04}. Se esperaba que la gran falla Liquiñe-Ofqui decidiera por dónde se abre, y no parece ser lo principal {balbis22}. También es más lento que su vecino: hizo entre 0,5 y 1 km³ de roca cada mil años, contra 2 a 4 del Villarrica {lara04}.',
          en: 'Lanín stands at the end of a 60 km line of volcanoes, with Villarrica and Quetrupillán {lara04}. The great Liquiñe-Ofqui fault was expected to decide where it opens, and it does not seem to be the main factor {balbis22}. It is also slower than its neighbour: it made between 0.5 and 1 km³ of rock every thousand years, against 2 to 4 for Villarrica {lara04}.',
        },
      ],
    },
    {
      id: 'glaciers', h: { es: 'El hielo se va rápido', en: 'The ice is going fast' },
      p: [
        {
          es: 'En 1985 había 14,13 km² de glaciares, y en 2022 quedaban 8,05: un 43 % menos {glac26}. El casquete de la cima aguanta mejor; los glaciares de la ladera, sobre todo los que miran al norte y reciben más sol, se achican mucho más {glac26}.',
          en: 'In 1985 there were 14.13 km² of glaciers, and in 2022 only 8.05 were left: 43% less {glac26}. The summit cap holds up better; the glaciers on the slopes, above all those facing north and getting more sun, are shrinking much more {glac26}.',
        },
        {
          es: 'Es agua que falta en los ríos y también una ladera menos firme {glac26}. Menos hielo no quiere decir menos barro: la piedra que el glaciar deja suelta es justo lo que arrastran las crecidas {lara04}.',
          en: 'That is water missing from the rivers and also a less stable slope {glac26}. Less ice does not mean less mud: the loose rock a glacier leaves behind is just what floods carry away {lara04}.',
        },
      ],
      charts: [{
        title: { es: 'Cuánto glaciar se perdió', en: 'How much glacier was lost' }, domain: [0, 64],
        note: { es: 'Parte de la superficie que tenían en 1985. Las dos medidas por altura son de otro equipo.', en: 'Share of the area they had in 1985. The two measurements by altitude are from another team.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 20, text: { es: '20 %', en: '20%' } }, { at: 40, text: { es: '40 %', en: '40%' } }],
        rows: [
          { name: { es: 'Todo el volcán, hasta 2022 {glac26}', en: 'Whole volcano, to 2022 {glac26}' }, from: 0, to: 43.02, value: { es: '43 %', en: '43%' }, strong: true },
          { name: { es: 'Arriba de 3.000 m, hasta 2023 {araos25}', en: 'Above 3,000 m, to 2023 {araos25}' }, from: 0, to: 31.46, value: { es: '31 %', en: '31%' } },
          { name: { es: 'Abajo de 3.000 m, hasta 2023 {araos25}', en: 'Below 3,000 m, to 2023 {araos25}' }, from: 0, to: 54.03, value: { es: '54 %', en: '54%' } },
        ],
      }],
    },
    {
      id: 'mountain', h: { es: 'Una montaña con dos nombres', en: 'A mountain with two names' },
      p: [
        {
          es: 'Para el pueblo mapuche es Pijan Mawiza, un lugar sagrado {ba22}. En agosto de 2022 Parques Nacionales lo reconoció así, el gobierno de Neuquén lo rechazó, y al día siguiente se anunció que la medida se dejaría sin efecto para discutir otra {ba22}.',
          en: 'For the Mapuche people it is Pijan Mawiza, a sacred place {ba22}. In August 2022 Argentina’s National Parks recognised it as such, the Neuquén government rejected the move, and the next day it was announced that the measure would be dropped and a new one discussed {ba22}.',
        },
        {
          es: 'También es una de las cumbres más buscadas de la Patagonia. Se sube en dos días, con un cupo de unas 100 personas {nac26}. Son casi 2.600 m de desnivel y a menudo hay hielo {nac26}. No es un paseo: antes de ir, consultá las condiciones y los requisitos en el Parque Nacional Lanín.',
          en: 'It is also one of the most sought-after summits in Patagonia. The climb takes two days, with a quota of about 100 people {nac26}. It means almost 2,600 m of ascent, often with ice {nac26}. It is no stroll: before going, check conditions and requirements with Lanín National Park.',
        },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        {
          es: 'Tranquilo. El último informe que encontramos es de enero de 2026: alerta verde, un solo sismo por rotura de roca en todo diciembre, dos por movimiento de fluidos y el suelo sin deformarse {anb26}. En marzo de 2025 hubo 62 sismos en cinco horas. Llamó la atención porque no es normal ahí, pero no cambió nada más y la alerta no se movió {red25}. Desde el 28 de octubre de 2026 Chile ya no usa colores, sino una escala de 0 a 5 {eav26}.',
          en: 'Quiet. The latest report we found is from January 2026: green alert, a single quake from breaking rock in the whole of December, two from moving fluids, and no ground deformation {anb26}. In March 2025 there were 62 quakes in five hours. It stood out because that is not normal there, but nothing else changed and the alert level stayed put {red25}. Since 28 October 2026 Chile no longer uses colours, but a scale from 0 to 5 {eav26}.',
        },
        {
          es: 'Lo vigilan entre los dos países, y es el tercero en la lista de volcanes con más riesgo de Argentina {oavv}. Que lleve tanto dormido no lo hace inofensivo: el domo que tapa la salida podría favorecer una explosión o un derrumbe si volviera a subir magma {lara04}.',
          en: 'The two countries watch it together, and it ranks third among Argentina’s highest-risk volcanoes {oavv}. Being asleep so long does not make it harmless: the dome plugging the outlet could favour an explosion or a collapse if magma rose again {lara04}.',
        },
        {
          es: 'Si estás cerca de un río que baja del volcán y oís un ruido fuerte y seguido, o el agua se pone espesa, subí enseguida a un lugar alto. No cruces ni te quedes mirando. Los avisos oficiales son los de SEGEMAR en Argentina y Sernageomin en Chile.',
          en: 'If you are near a river that comes down from the volcano and hear a loud, steady roar, or the water turns thick, climb to high ground at once. Do not cross or stay to watch. Official notices come from SEGEMAR in Argentina and Sernageomin in Chile.',
        },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace más de 200.000 años', en: 'More than 200,000 years ago' }, what: { es: 'Un volcán anterior, hoy gastado por los glaciares {lara04}.', en: 'An earlier volcano, now worn down by glaciers {lara04}.' } },
    { date: { es: 'Hace menos de 14.000 años', en: 'Less than 14,000 years ago' }, what: { es: 'Se hunde la parte alta y bajan dos avalanchas de roca {fennell14}.', en: 'The upper part sinks and two rock avalanches run down {fennell14}.' } },
    { date: { es: 'Hace unos 9.800 años', en: 'About 9,800 years ago' }, what: { es: 'Nube ardiente que llegó a la zona del lago Tromen {lara04}.', en: 'A burning cloud that reached the area of Lake Tromen {lara04}.' } },
    { date: { es: 'Hace unos 2.200 años', en: 'About 2,200 years ago' }, what: { es: 'Domo en la cima y colada gruesa de hasta 6 km {lara04}.', en: 'A dome at the summit and a thick flow up to 6 km long {lara04}.' } },
    { date: { es: 'Hace entre 2.170 y 1.650 años', en: 'Between 2,170 and 1,650 years ago' }, what: { es: 'Basalto por la ladera norte, unos 0,1 km³ {lara04}.', en: 'Basalt from the north slope, about 0.1 km³ {lara04}.' } },
    { date: { es: 'Hace quizás menos de 700 años', en: 'Perhaps less than 700 years ago' }, what: { es: 'Conos chicos en la ladera, sin fecha directa {lara04}.', en: 'Small cones on the slope, with no direct date {lara04}.' } },
  ],
};
