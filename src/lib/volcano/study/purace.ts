import type { VolcanoStudyData } from './types';
import { PURACE_REFS } from './puraceRefs';

/*
 * Puracé por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: no es un volcán suelto, es la punta de una fila de quince, y hoy se mueven tres a la vez.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const PURACE: VolcanoStudyData = {
  num: 351060, dataUrl: '/data/volcano/purace', model: 'purace', imageDate: '2026-06-11', photoZoom: 1.3, refs: PURACE_REFS,
  intro: { es: 'Está en el sur de Colombia, cerca de Popayán, y es el más activo de una fila de quince volcanes que casi se tocan. El 26 de mayo de 1949 una explosión mató a 16 estudiantes que habían subido a conocerlo. Desde fines de 2025 larga ceniza muy seguido y el suelo se hincha de a poco. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.', en: 'It is in southern Colombia, near Popayán, and it is the most active in a row of fifteen volcanoes that almost touch one another. On 26 May 1949 an explosion killed 16 students who had climbed up to see it. Since late 2025 it has been releasing ash very often, and the ground is slowly swelling. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [4.6, 9.6, 5.2], target: [-0.9, 3.9, -1.5], fit: 1.2, cut: 8, night: 0, pulse: 0.05, lake: 3.1, plumeKm: 0.6, plume: 0.35, ash: 0.1, fountKm: 0.03, fount: 0, swell: 0, from: [0, 4.49, 0],
      name: { es: 'El primero de la fila', en: 'The first in the row' },
      text: { es: 'El Puracé es la punta noroeste de una cadena de 15 volcanes alineados, de 6,5 km de largo {monsalve99}. Tiene dos cráteres, uno adentro del otro, de 900 y 500 m de ancho {pulgarin94}. Seguí la fila hacia el fondo: se ven más cráteres redondos, uno atrás del otro. La mancha gris es ceniza y roca suelta.', en: 'Puracé is the northwest tip of a chain of 15 volcanoes in a line 6.5 km long {monsalve99}. It has two craters, one inside the other, 900 and 500 m wide {pulgarin94}. Follow the row into the distance: more round craters appear, one behind another. The grey patch is ash and loose rock.' },
    },
    {
      id: 'nested', kind: 'inferred', cam: [1.6, 6.0, 11.6], target: [0.6, 3.2, 0], fit: 1.2, cut: 0, night: 0, pulse: 0.2, lake: 3.1, plumeKm: 0.5, plume: 0.25, ash: 0.1, fountKm: 0.03, fount: 0, swell: 0, from: [0, 4.49, 0],
      name: { es: 'Un volcán encima de otro', en: 'One volcano on top of another' },
      text: { es: 'El cono de hoy es chico. Creció sobre los restos de otro, llamado Pre-Puracé, y ese sobre los de uno más grande, Chagartón {ponce24}. Todo está dentro de una caldera todavía mayor, Paletará, de unos 35 km {sgc25}. Se dedujo midiendo pequeños cambios de la gravedad y del campo magnético {ponce24}. Los límites que ves son un dibujo.', en: 'Today’s cone is small. It grew on the remains of another, called Pre-Puracé, and that one on those of a larger one, Chagartón {ponce24}. All of it lies inside an even bigger caldera, Paletará, about 35 km across {sgc25}. This was worked out by measuring small changes in gravity and in the magnetic field {ponce24}. The boundaries you see are a drawing.' },
    },
    {
      id: 'deep', kind: 'inferred', cam: [3.4, 1.2, 18.5], target: [0.1, 0.35, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.6, lake: 3.1, plumeKm: 0.6, plume: 0.3, ash: 0.15, fountKm: 0.03, fount: 0, swell: 0, from: [0, 4.49, 0],
      name: { es: 'Por dónde sube el magma', en: 'Where the magma rises' },
      text: { es: 'Al sudoeste del cráter habría una zona que lleva magma y llega hasta unos 6 km de profundidad {alpala18}. Otra fuente de temblores está entre 4 y 6 km debajo del Curiquinga, el volcán vecino {sgc25}. No encontramos una medida firme de lo que hay más abajo. Si los volcanes de la fila comparten el mismo magma, todavía no se sabe {sgc25}.', en: 'Southwest of the crater there seems to be a zone that carries magma and reaches down to about 6 km {alpala18}. Another source of tremors lies between 4 and 6 km below Curiquinga, the neighbouring volcano {sgc25}. We found no firm measurement of what lies further down. Whether the volcanoes in the row share the same magma is still not known {sgc25}.' },
    },
    {
      id: 'cracks', kind: 'inferred', cam: [1.0, 4.9, 3.5], target: [0.1, 4.0, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.8, lake: 3.1, plumeKm: 0.9, plume: 0.6, ash: 0.5, fountKm: 0.04, fount: 0, swell: 0, burst: 8, cold: true, from: [0, 4.49, 0],
      name: { es: 'Las grietas que suenan', en: 'The cracks that ring' },
      text: { es: 'Entre 300 y 900 m debajo del cráter hay grietas de unos 30 a 50 m por donde pasa gas con azufre {alpala18}. Cuando el gas las hace vibrar, el sismógrafo dibuja una señal con forma de tornillo, que se apaga de a poco, como una campana {alpala18}. En amarillo, el azufre. Las explosiones chicas de hoy salen de esta zona de arriba {sgcago26}.', en: 'Between 300 and 900 m below the crater there are cracks about 30 to 50 m long through which sulphur-bearing gas passes {alpala18}. When the gas makes them vibrate, the seismograph draws a screw-shaped signal that fades slowly, like a bell {alpala18}. Yellow marks the sulphur. Today’s small explosions come from this upper zone {sgcago26}.' },
    },
    {
      id: 'curiquinga', kind: 'schematic', cam: [-2.9, 7.7, 2.2], target: [-0.45, 4.5, -0.85], fit: 1.15, cut: 8, night: 0.15, pulse: 0.2, lake: 3.1, plumeKm: 1.4, plume: 0.9, burst: 12, ash: 0.9, fountKm: 0.05, fount: 0, swell: 0, cold: true, ashfall: 0.25, from: [-0.48, 4.36, -1.05],
      name: { es: 'El vecino también despierta', en: 'The neighbour wakes too' },
      text: { es: 'El 20 de enero de 2025 la ceniza no salió del Puracé: salió del Curiquinga {sgc25}. Una grieta abierta en la pared norte de su cráter en 2022 se alargó ese día hacia el Piocollo, el volcán del medio {sgc25}. La ceniza selló el fondo y desde entonces se junta agua: es la mancha turquesa de la foto {sgc25}.', en: 'On 20 January 2025 the ash did not come out of Puracé: it came out of Curiquinga {sgc25}. A crack that had opened in the north wall of its crater in 2022 grew longer that day towards Piocollo, the volcano in between {sgc25}. The ash sealed the floor and water has gathered there since: it is the turquoise patch in the photo {sgc25}.' },
    },
    {
      id: 'ash', kind: 'schematic', cam: [8.4, 7.9, 9.2], target: [0, 4.9, 0], fit: 1.15, cut: 8, night: 0, pulse: 0.3, lake: 3.1, plumeKm: 1.7, plume: 0.95, ash: 0.85, fountKm: 0.05, fount: 0, swell: 0, cold: true, burst: 11, ashfall: 0.3, from: [0, 4.49, 0],
      name: { es: 'Ceniza casi todos los días', en: 'Ash almost every day' },
      text: { es: 'En un mes, a fines de 2025, hubo 204 emisiones de ceniza, algunas de unos 1.700 m de alto {sgc25}. En la semana del 15 al 21 de diciembre de 2026 hubo 28 {sgc22dic26}. El viento la lleva casi siempre al noroeste, hacia los pueblos de la ladera y a veces hasta Popayán {sgc22dic26,sgcmay26}.', en: 'In one month, in late 2025, there were 204 ash emissions, some about 1,700 m high {sgc25}. In the week of 15 to 21 December 2026 there were 28 {sgc22dic26}. The wind nearly always carries it northwest, towards the villages on the slope and sometimes as far as Popayán {sgc22dic26,sgcmay26}.' },
    },
    {
      id: 'y1949', kind: 'schematic', cam: [7.2, 8.0, 8.8], target: [0, 4.9, 0], fit: 1.15, cut: 8, night: 0.1, pulse: 1, lake: 4.3, plumeKm: 2.6, plume: 1, ash: 0.95, fountKm: 0.7, fount: 0.8, swell: 0, ashfall: 0.35, from: [0, 4.49, 0], flow: 'ash', flowSet: 'pdc', flowKm: 2.6, flowSize: 0.6,
      name: { es: '26 de mayo de 1949', en: '26 May 1949' },
      text: { es: 'Un tapón de lava voló en pedazos: lanzó bloques y nubes ardientes {pulgarin94}. Un grupo de estudiantes de Popayán ya estaba en la parte alta. Murieron 16 y se salvaron dos {sgc20}. No encontramos cuánto subió la columna ni hasta dónde llegaron las nubes: el tamaño y los recorridos son un dibujo.', en: 'A plug of lava blew to pieces: it threw blocks and burning clouds {pulgarin94}. A group of students from Popayán was already high on the mountain. Sixteen died and two survived {sgc20}. We did not find how high the column rose or how far the clouds travelled: the size and the routes are a drawing.' },
    },
  ],
  marks: [
    { at: [0, 4.62, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Puracé', en: 'Puracé' } },
    { at: [-0.48, 4.5, -1.13], side: 'l', kind: 'measured', stages: [0, 4], text: { es: 'Curiquinga', en: 'Curiquinga' } },
    { at: [-3.94, 4.6, -4.81], side: 'l', kind: 'measured', stages: [0], text: { es: 'Pan de Azúcar', en: 'Pan de Azúcar' } },
    { at: [-0.05, 4.68, -0.55], side: 'r', kind: 'measured', stages: [4], text: { es: 'Piocollo', en: 'Piocollo' } },
    { at: [-0.6, 4.28, 0.05], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Cono de hoy', en: 'Today’s cone' } },
    { at: [-2.0, 3.75, 0.05], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Pre-Puracé', en: 'Pre-Puracé' } },
    { at: [4.4, 3.4, 0.05], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Chagartón', en: 'Chagartón' } },
    { at: [2.4, 1.95, 0.05], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Ceniza de la caldera Paletará', en: 'Ash of the Paletará caldera' } },
    { at: [1.6, -1.05, 0.1], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Zona que lleva magma', en: 'Zone that carries magma' } },
    { at: [-0.8, -0.55, 0.05], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Temblores bajo el Curiquinga', en: 'Tremors below Curiquinga' } },
    { at: [0.3, 3.95, 0.05], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Grietas con gas y azufre', en: 'Cracks with gas and sulphur' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 11 de junio de 2026). Una nube al norte del cráter se tapó con la foto del 20 de marzo de 2026.', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 11 June 2026). A cloud north of the crater was covered with the photo of 20 March 2026.' } },
    { kind: 'inferred', text: { es: 'Los volcanes enterrados, la zona que lleva magma, las grietas con gas y los temblores bajo el Curiquinga.', en: 'The buried volcanoes, the zone that carries magma, the cracks with gas and the tremors below Curiquinga.' } },
    { kind: 'schematic', text: { es: 'La forma del magma, los límites entre los volcanes, las capas de roca, las nubes de ceniza y los recorridos de 1949.', en: 'The shape of the magma, the boundaries between the volcanoes, the rock layers, the ash clouds and the 1949 routes.' } },
  ],
  sections: [
    {
      id: 'row', h: { es: 'Quince volcanes en fila', en: 'Fifteen volcanoes in a row' },
      p: [
        { es: 'La cadena se llama Los Coconucos. Los del lado noroeste, donde está el Puracé, tienen cráteres anchos y explotan. Los del sudeste casi no explotan: largaron coladas de lava en bloques, de hasta 50 m de espesor y 10 km de largo {monsalve99}. Están alineados porque siguen una zona débil de la corteza, ligada a la gran caldera Paletará {monsalve99,ponce24}.', en: 'The chain is called Los Coconucos. Those on the northwest side, where Puracé is, have wide craters and explode. Those to the southeast hardly explode: they poured out blocky lava flows up to 50 m thick and 10 km long {monsalve99}. They are lined up because they follow a weak zone in the crust, linked to the great Paletará caldera {monsalve99,ponce24}.' },
        { es: 'El Puracé es el que más se conoce, porque se ve desde Popayán. Se le cuentan unas 50 erupciones desde alrededor de 1500, ninguna muy grande {sgc25}. En 1966 también hubo ceniza de otro volcán de la fila, así que lo que pasa hoy no es del todo nuevo {sgc25}.', en: 'Puracé is the best known, because it can be seen from Popayán. It has had about 50 eruptions since around 1500, none of them very large {sgc25}. In 1966 there was also ash from another volcano in the row, so what is happening today is not entirely new {sgc25}.' },
      ],
    },
    {
      id: 'students', h: { es: 'La excursión de 1949', en: 'The 1949 outing' },
      p: [
        { es: 'Los estudiantes salieron de Popayán a las cuatro de la mañana, aunque los rectores se habían opuesto. Cerca del volcán, los vecinos indígenas les avisaron que estaba muy activo y no quisieron guiarlos {sgc20}. Siguieron igual. Alrededor de las 9:15 el volcán explotó, y el ruido se oyó hasta en Popayán {sgc20}.', en: 'The students left Popayán at four in the morning, although the school heads had opposed the trip. Near the volcano, local Indigenous people warned them that it was very active and refused to guide them {sgc20}. They went on anyway. At around 9:15 the volcano exploded, and the noise was heard as far away as Popayán {sgc20}.' },
        { es: 'Un vecino, Benjamín Arboleda, armó el rescate y ayudó a los dos únicos que sobrevivieron {sgc20}. Por eso hoy se pide no subir a los cráteres aunque parezcan tranquilos: la ceniza y el gas pueden salir de golpe {sgcago26}.', en: 'A local man, Benjamín Arboleda, organised the rescue and helped the only two who survived {sgc20}. That is why people are asked today not to climb to the craters even if they look calm: ash and gas can come out suddenly {sgcago26}.' },
      ],
    },
    {
      id: 'water', h: { es: 'Agua caliente y azufre', en: 'Hot water and sulphur' },
      p: [
        { es: 'El calor de abajo se mezcla con el agua de lluvia que se filtra. Alrededor del volcán hay muchas aguas termales, y la de La Mina es más ácida que el jugo de limón (pH 1,7) {gomez18}. Por la química de otras, el agua del subsuelo pasaría los 150 °C en dos zonas {gomez18}.', en: 'Heat from below mixes with rainwater that seeps in. There are many hot springs around the volcano, and the one at La Mina is more acidic than lemon juice (pH 1.7) {gomez18}. Judging by the chemistry of others, the underground water would be above 150 °C in two zones {gomez18}.' },
        { es: 'Los gases también dejan azufre en las grietas {alpala18}. La marca clara al norte del cráter, en la foto, es la zona de la vieja mina de azufre.', en: 'The gases also leave sulphur in the cracks {alpala18}. The pale mark north of the crater, in the photo, is the area of the old sulphur mine.' },
      ],
    },
    {
      id: 'unrest', h: { es: 'Tres años de sube y baja', en: 'Three years of ups and downs' },
      p: [
        { es: 'El Servicio Geológico Colombiano usa cuatro colores. Naranja es el segundo más alto y significa cambios importantes {sgcago26}. El Puracé llegó a naranja tres veces: de mayo a julio de 2024, del 29 de noviembre de 2025 al 22 de enero de 2026 y del 1 de agosto al 29 de septiembre de 2026 {sgc25,sgcene26,sgcsep26}.', en: 'The Colombian Geological Survey uses four colours. Orange is the second highest and means important changes {sgcago26}. Puracé has reached orange three times: from May to July 2024, from 29 November 2025 to 22 January 2026 and from 1 August to 29 September 2026 {sgc25,sgcene26,sgcsep26}.' },
        { es: 'En agosto de 2026 llegaron a medirse los valores más altos registrados hasta entonces {sgcago26}. El conjunto apunta a un magma profundo que calienta el agua de más arriba {sgc25}. El suelo entre el Puracé, el Piocollo y el Curiquinga se sigue hinchando despacio {sgcene26,sgc22dic26}.', en: 'In August 2026 the highest values recorded until then were measured {sgcago26}. Taken together, it points to deep magma heating the water above it {sgc25}. The ground between Puracé, Piocollo and Curiquinga is still slowly swelling {sgcene26,sgc22dic26}.' },
      ],
      charts: [{
        title: { es: 'Cuándo estuvo en alerta naranja', en: 'When it was on orange alert' }, domain: [2024, 2027],
        note: { es: 'El punto marca la ceniza del Curiquinga. El resto del tiempo la alerta fue menor.', en: 'The dot marks the ash from Curiquinga. The rest of the time the alert was lower.' },
        ticks: [{ at: 2024, text: { es: '2024', en: '2024' } }, { at: 2025, text: { es: '2025', en: '2025' } }, { at: 2026, text: { es: '2026', en: '2026' } }, { at: 2027, text: { es: '2027', en: '2027' } }],
        rows: [
          { name: { es: 'Primera vez {sgc25}', en: 'First time {sgc25}' }, from: 2024.33, to: 2024.58, value: { es: 'mayo a julio', en: 'May to July' } },
          { name: { es: 'Ceniza del Curiquinga {sgc25}', en: 'Ash from Curiquinga {sgc25}' }, from: 2025.05, value: { es: '20 de enero', en: '20 January' } },
          { name: { es: 'Segunda vez {sgc25,sgcene26}', en: 'Second time {sgc25,sgcene26}' }, from: 2025.91, to: 2026.06, value: { es: 'casi 2 meses', en: 'almost 2 months' } },
          { name: { es: 'Tercera vez {sgcsep26}', en: 'Third time {sgcsep26}' }, from: 2026.58, to: 2026.75, value: { es: '2 meses', en: '2 months' }, strong: true },
        ],
      }],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'Al 22 de diciembre de 2026 está en alerta amarilla, pero inestable {sgc22dic26}. En la última semana informada hubo 28 emisiones de ceniza, de hasta 1,5 km sobre la cima. Cayó ceniza en el norte de Popayán y afectó los vuelos. El 21 de diciembre aumentó el temblor continuo bajo la ladera sudoeste {sgc22dic26}.', en: 'As of 22 December 2026 it is on yellow alert, but unstable {sgc22dic26}. In the latest week reported there were 28 ash emissions, up to 1.5 km above the summit. Ash fell in the north of Popayán and affected flights. On 21 December the continuous tremor below the southwest slope increased {sgc22dic26}.' },
        { es: 'El Servicio Geológico Colombiano no descarta erupciones más fuertes. Pide no acercarse a los cráteres del Puracé, el Piocollo y el Curiquinga, ni a las nacientes de los ríos que bajan de ahí {sgc22dic26}. Esto cambia rápido: antes de viajar, mirá el boletín oficial del día.', en: 'The Colombian Geological Survey does not rule out stronger eruptions. It asks people not to approach the craters of Puracé, Piocollo and Curiquinga, nor the headwaters of the rivers that flow from them {sgc22dic26}. This changes quickly: before travelling, check the official bulletin of the day.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Diciembre de 1849', en: 'December 1849' }, what: { es: 'La erupción más fuerte que se le conoce: destruyó la cima {pulgarin94}.', en: 'The strongest eruption known here: it destroyed the summit {pulgarin94}.' } },
    { date: { es: '4 de octubre de 1869', en: '4 October 1869' }, what: { es: 'Nube ardiente, ceniza y barro por los ríos {pulgarin94}.', en: 'Burning cloud, ash and mud along the rivers {pulgarin94}.' } },
    { date: { es: '26 de mayo de 1949', en: '26 May 1949' }, what: { es: 'Explota el tapón de lava y mueren 16 estudiantes {pulgarin94,sgc20}.', en: 'The lava plug explodes and 16 students die {pulgarin94,sgc20}.' } },
    { date: { es: '19 de marzo de 1977', en: '19 March 1977' }, what: { es: 'Emisión chica de ceniza, la última antes de una larga calma {pulgarin94}.', en: 'A small ash emission, the last before a long calm {pulgarin94}.' } },
    { date: { es: '29 de marzo de 2022', en: '29 March 2022' }, what: { es: 'Ceniza y una grieta nueva en el cráter del Curiquinga {sgc25}.', en: 'Ash and a new crack in the crater of Curiquinga {sgc25}.' } },
    { date: { es: '20 de enero de 2025', en: '20 January 2025' }, what: { es: 'Nueva emisión de ceniza del Curiquinga {sgc25}.', en: 'Another ash emission from Curiquinga {sgc25}.' } },
    { date: { es: 'Desde noviembre de 2025', en: 'Since November 2025' }, what: { es: 'Emisiones de ceniza muy seguidas desde el cráter del Puracé {sgc25,sgcmay26,sgc22dic26}.', en: 'Very frequent ash emissions from the crater of Puracé {sgc25,sgcmay26,sgc22dic26}.' } },
  ],
};
