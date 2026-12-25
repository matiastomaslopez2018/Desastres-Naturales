import type { VolcanoStudyData } from './types';
import { COLIMA_REFS } from './colimaRefs';

/*
 * Volcán de Colima por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un tapón de lava que crece en la cima y se cae, y cada tanto una erupción enorme que lo vuela todo.
 * El bloque está girado: a la izquierda queda el norte, con el Nevado de Colima, y a la derecha el sur.
 */
export const COLIMA: VolcanoStudyData = {
  num: 341040, dataUrl: '/data/volcano/colima', model: 'colima', imageDate: '2026-03-17', photoFile: 'photo.jpg', refs: COLIMA_REFS,
  intro: { es: 'El Volcán de Colima, también llamado Volcán de Fuego, es uno de los más activos de América del Norte. Casi siempre hace lo mismo: empuja lava muy espesa que forma un tapón en la cima, y ese tapón se desarma y baja por las quebradas. Este bloque de 16 × 16 km muestra el terreno medido por satélite, girado: la izquierda es el norte y la derecha, el sur. La altura no está exagerada.', en: 'Colima Volcano, also called the Volcano of Fire, is one of the most active in North America. Most of the time it does the same thing: it pushes up very thick lava that forms a plug at the summit, and that plug breaks apart and runs down the ravines. This 16 × 16 km block shows the terrain measured by satellite, turned: left is north and right is south. The height is not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [9.6, 7.6, 7.4], target: [-1.0, 2.7, 0], fit: 1.25, cut: 8, night: 0, pulse: 0.2, lake: 3.4, plumeKm: 0.4, plume: 0.15, ash: 0, fountKm: 0.05, fount: 0, swell: 0, cold: true, epoch: 2, from: [0, 3.88, 0],
      name: { es: 'Dos volcanes, uno al lado del otro', en: 'Two volcanoes, side by side' },
      text: { es: 'El cono gris es el Volcán de Colima, de unos 3.860 m {reyes16}. A la izquierda está el Nevado de Colima, más alto pero ya extinto {tephra19}. Entre los dos hay una pared curva: es lo que quedó de un volcán anterior que se derrumbó {cortes19}. La línea clara que baja a la derecha es la barranca Montegrande.', en: 'The grey cone is Colima Volcano, about 3,860 m high {reyes16}. On the left is Nevado de Colima, higher but already extinct {tephra19}. Between them is a curved wall: what remains of an earlier volcano that collapsed {cortes19}. The pale line running down to the right is the Montegrande ravine.' },
    },
    {
      id: 'old', kind: 'inferred', cam: [2.2, 5.2, 13.2], target: [-0.6, 1.5, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.2, lake: 2.4, plumeKm: 0.4, plume: 0, ash: 0, fountKm: 0.05, fount: 0, swell: 0, epoch: 0, from: [0, 3.88, 0],
      name: { es: 'El Paleofuego', en: 'Paleofuego' },
      text: { es: 'Hace más de 97.000 años empezó a crecer otro volcán sobre la falda sur del Nevado {cortes19}. Se lo llama Paleofuego, “fuego antiguo”. Lo dibujamos uniendo las laderas que quedaron en pie: su altura verdadera no se conoce.', en: 'More than 97,000 years ago another volcano began to grow on the southern slope of Nevado {cortes19}. It is called Paleofuego, “ancient fire”. We drew it by joining the slopes that were left standing: its true height is unknown.' },
    },
    {
      id: 'collapse', kind: 'schematic', cam: [11.0, 7.4, 6.6], target: [0.6, 2.2, 0], fit: 1.2, cut: 8, night: 0.1, pulse: 0.7, lake: 2.4, plumeKm: 2.6, plume: 0.8, ash: 0.9, fountKm: 0.1, fount: 0, swell: 0, cold: true, epoch: 1, epochFrom: 0, flow: 'ash', flowSet: 'derrumbe', from: [0, 2.75, 0],
      name: { es: 'Medio volcán se cae hacia el sur', en: 'Half a volcano falls to the south' },
      text: { es: 'El Paleofuego se derrumbó varias veces. La más grande dejó un hueco de 5 km de ancho, con forma de herradura y abierto al sur {cortes19}. Un estudio la ubica hace 7.000 años {cortes19} y otros, hace unos 4.300 {nasa11}. Hoy viven unas 350.000 personas sobre los restos de esos derrumbes {cortes19}.', en: 'Paleofuego collapsed several times. The largest collapse left a hollow 5 km wide, shaped like a horseshoe and open to the south {cortes19}. One study dates it to 7,000 years ago {cortes19} and others to about 4,300 {nasa11}. Today some 350,000 people live on the remains of those collapses {cortes19}.' },
    },
    {
      id: 'grow', kind: 'schematic', cam: [6.8, 5.8, 5.4], target: [0, 3.0, 0], fit: 1.15, cut: 8, night: 0.5, pulse: 1, lake: 3.75, plumeKm: 1.0, plume: 0.5, ash: 0.4, fountKm: 0.16, fount: 0.7, swell: 0, epoch: 2, epochFrom: 1, from: [0, 3.88, 0],
      name: { es: 'Nace el cono de hoy', en: 'Today’s cone is born' },
      text: { es: 'En el medio de la herradura empezó a crecer el volcán actual {cortes19}. También se derrumbó: dos veces en los últimos miles de años, la última hace unos 2.500 {cortes19}. Acá lo vemos crecer de una sola vez, en segundos.', en: 'Today’s volcano began to grow in the middle of the horseshoe {cortes19}. It has collapsed too: twice in the last few thousand years, most recently about 2,500 years ago {cortes19}. Here we watch it grow in one go, in seconds.' },
    },
    {
      id: 'jan13', kind: 'schematic', cam: [10.6, 6.2, 7.6], target: [0.2, 4.2, 0], fit: 1.25, cut: 8, night: 0.3, pulse: 1, lake: 3.8, plumeKm: 5.5, plume: 1, ash: 1, fountKm: 0.45, fount: 1, swell: 0, bolts: true, ashfall: 0.45, epoch: 2, flow: 'ash', flowSet: 'pdc13', from: [0, 3.88, 0],
      name: { es: '20 de enero de 1913', en: '20 January 1913' },
      text: { es: 'Fue la erupción más grande que se registró acá. La columna de ceniza subió unos 23 km {ash13}; en el dibujo es mucho más baja para que entre. Nubes de ceniza y rocas calientes corrieron 15 km {capra16}. La montaña perdió unos 100 m de altura {nasa11}. La vemos sobre el terreno de ahora.', en: 'It was the largest eruption recorded here. The ash column rose about 23 km {ash13}; in the drawing it is much lower so that it fits. Clouds of ash and hot rock ran for 15 km {capra16}. The mountain lost about 100 m of height {nasa11}. We see it on today’s terrain.' },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.8, 2.6, 15.2], target: [-0.3, 0.75, 0], fit: 1.1, cut: 0, night: 0, pulse: 0.8, lake: 3.72, plumeKm: 0.5, plume: 0.35, ash: 0.1, fountKm: 0.05, fount: 0.1, swell: 0, epoch: 2, from: [0, 3.88, 0],
      name: { es: 'De dónde viene la lava', en: 'Where the lava comes from' },
      text: { es: 'Hay dos niveles. Los cristales de la lava indican que el magma se junta y se mezcla entre 12 y 18 km de profundidad {hughes21}: eso queda debajo del bloque. Otras pistas, como los sismos y las gotitas de vidrio encerradas en los cristales, marcan una parada más cerca, a pocos kilómetros {hughes21}. Esa es la que dibujamos.', en: 'There are two levels. Crystals in the lava show that magma gathers and mixes 12 to 18 km down {hughes21}: that lies below the block. Other clues, such as earthquakes and tiny drops of glass trapped in the crystals, point to a closer stop, a few kilometres down {hughes21}. That is the one we drew.' },
    },
    {
      id: 'dome', kind: 'schematic', cam: [3.7, 4.9, 3.1], target: [0.25, 3.55, 0], fit: 1.1, cut: 8, night: 0.6, pulse: 1, lake: 3.84, plumeKm: 0.6, plume: 0.35, ash: 0.2, fountKm: 0.05, fount: 0.35, swell: 0, epoch: 2, flow: 'lava', flowSet: 'lava15', from: [0, 3.88, 0],
      name: { es: 'El tapón crece y se desborda', en: 'The plug grows and spills over' },
      text: { es: 'En 2013 salían entre 100 y 200 litros de lava por segundo {reyes16}. Es tan espesa que se amontona en el cráter y forma un domo. Cuando lo llena, se desborda por las laderas. En 2015 una de esas coladas bajó hacia el sur y llegó a medir 2,7 km {reyes16}.', en: 'In 2013 between 100 and 200 litres of lava came out every second {reyes16}. It is so thick that it piles up in the crater and forms a dome. When it fills the crater, it spills down the slopes. In 2015 one of those flows ran south and reached a length of 2.7 km {reyes16}.' },
    },
    {
      id: 'jul15', kind: 'schematic', cam: [10.8, 6.6, 6.0], target: [2.0, 2.6, 0], fit: 1.25, cut: 8, night: 0.15, pulse: 0.8, lake: 3.7, plumeKm: 0.6, plume: 0.3, ash: 0.5, fountKm: 0.05, fount: 0.1, swell: 0, ashfall: 0.2, epoch: 2, flow: 'ash', flowSet: 'pdc15', flowKm: 10.3, from: [0, 3.88, 0],
      name: { es: '10 y 11 de julio de 2015', en: '10 and 11 July 2015' },
      text: { es: 'El domo se cayó en dos veces, con 16 horas de diferencia {reyes16}. Las rocas calientes y la ceniza bajaron por la barranca Montegrande y llegaron a 10,3 km {reyes16}, más allá del borde del bloque. No hubo una gran columna: la ceniza se levantaba desde la propia avalancha {reyes16}.', en: 'The dome fell in two goes, 16 hours apart {reyes16}. Hot rock and ash ran down the Montegrande ravine and reached 10.3 km {reyes16}, beyond the edge of the block. There was no great column: the ash rose from the avalanche itself {reyes16}.' },
    },
  ],
  marks: [
    { at: [0, 3.94, 0], side: 'r', kind: 'measured', stages: [0, 3], text: { es: 'Volcán de Colima', en: 'Colima Volcano' } },
    { at: [-6.0, 4.15, -0.9], side: 'l', kind: 'measured', stages: [0], text: { es: 'Nevado de Colima', en: 'Nevado de Colima' } },
    { at: [-2.35, 3.46, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Pared del derrumbe', en: 'Collapse wall' } },
    { at: [4.97, 2.15, 0.52], side: 'r', kind: 'measured', stages: [0, 7], text: { es: 'Barranca Montegrande', en: 'Montegrande ravine' } },
    { at: [0.9, 3.15, 0.05], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Paleofuego', en: 'Paleofuego' } },
    { at: [-5.0, 3.0, 0.05], side: 'l', kind: 'schematic', stages: [1, 5], text: { es: 'Nevado de Colima', en: 'Nevado de Colima' } },
    { at: [-2.2, 3.35, 0], side: 'l', kind: 'schematic', stages: [2], text: { es: 'Pared del fondo', en: 'Back wall' } },
    { at: [0.75, 0.3, 0.1], side: 'r', kind: 'inferred', stages: [5], text: { es: 'Magma cerca de la superficie', en: 'Magma near the surface' } },
    { at: [0.55, -2.9, 0.05], side: 'r', kind: 'inferred', stages: [5], text: { es: 'Viene de 12 a 18 km', en: 'Comes from 12 to 18 km' } },
    { at: [1.6, 2.1, 0.05], side: 'r', kind: 'schematic', stages: [5], text: { es: 'Restos del Paleofuego', en: 'Remains of Paleofuego' } },
    { at: [0, 3.92, 0], side: 'l', kind: 'schematic', stages: [6], text: { es: 'Domo', en: 'Dome' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve de hoy (Copernicus DEM, 30 m, medido antes del derrumbe de 2015) y la foto (Sentinel-2, 17 de marzo de 2026).', en: 'Today’s terrain (Copernicus DEM, 30 m, measured before the 2015 collapse) and the photo (Sentinel-2, 17 March 2026).' } },
    { kind: 'inferred', text: { es: 'La profundidad de los depósitos de magma y la existencia del Paleofuego.', en: 'The depth of the magma reservoirs and the existence of Paleofuego.' } },
    { kind: 'schematic', text: { es: 'La altura y la forma del Paleofuego, el fondo de la herradura, la forma del magma, las capas de roca, las nubes y los recorridos de las avalanchas.', en: 'The height and shape of Paleofuego, the floor of the horseshoe, the shape of the magma, the rock layers, the clouds and the avalanche routes.' } },
  ],
  sections: [
    {
      id: 'cycle', h: { es: '¿Una erupción grande cada cien años?', en: 'A big eruption every hundred years?' },
      p: [
        { es: 'En 1818 y en 1913 hubo erupciones enormes. En el medio, el cráter se fue llenando despacio de lava. Por eso algunos geólogos proponen que el volcán repite un ciclo de unos cien años {reyes16}.', en: 'There were enormous eruptions in 1818 and 1913. In between, the crater slowly filled with lava. That is why some geologists propose that the volcano repeats a cycle of about a hundred years {reyes16}.' },
        { es: 'Ya pasaron más de cien desde 1913. El equipo que estudió 2015 vio ahí una posible señal del final del ciclo {reyes16}. Otro estudio, con los cristales de esa lava, cree que no fue ese final {hughes21}. Con solo dos casos bien conocidos, el ciclo es una idea y no un reloj.', en: 'More than a hundred years have passed since 1913. The team that studied 2015 saw it as a possible sign of the end of the cycle {reyes16}. Another study, using crystals from that lava, thinks it was not {hughes21}. With only two well-known cases, the cycle is an idea, not a clock.' },
      ],
      charts: [{
        title: { es: 'El cráter se llena y se vacía', en: 'The crater fills and empties' }, domain: [1810, 2026],
        note: { es: 'Los puntos marcan las erupciones más fuertes. Las barras, años de lava lenta.', en: 'The dots mark the strongest eruptions. The bars show years of slow lava.' },
        ticks: [{ at: 1818, text: { es: '1818', en: '1818' } }, { at: 1870, text: { es: '1870', en: '1870' } }, { at: 1913, text: { es: '1913', en: '1913' } }, { at: 1960, text: { es: '1960', en: '1960' } }, { at: 2015, text: { es: '2015', en: '2015' } }],
        rows: [
          { name: { es: 'Erupción enorme {tephra19}', en: 'Enormous eruption {tephra19}' }, from: 1818, value: { es: '1818', en: '1818' }, strong: true },
          { name: { es: 'Domo en un costado {ash13}', en: 'Dome on one side {ash13}' }, from: 1869, to: 1873, value: { es: '1869 a 1873', en: '1869 to 1873' } },
          { name: { es: 'Lava desde la cima {ash13}', en: 'Lava from the summit {ash13}' }, from: 1880, to: 1890, value: { es: '1880 a 1890', en: '1880 to 1890' } },
          { name: { es: 'Erupción enorme {ash13}', en: 'Enormous eruption {ash13}' }, from: 1913, value: { es: '1913', en: '1913' }, strong: true },
          { name: { es: 'Lava otra vez {ash13}', en: 'Lava again {ash13}' }, from: 1961, to: 1962, value: { es: '1961 y 1962', en: '1961 and 1962' } },
          { name: { es: 'Domos y lava {hughes21}', en: 'Domes and lava {hughes21}' }, from: 2013, to: 2017, value: { es: '2013 a 2017', en: '2013 to 2017' } },
          { name: { es: 'Se cae el domo {reyes16}', en: 'The dome falls {reyes16}' }, from: 2015.5, value: { es: 'julio de 2015', en: 'July 2015' }, strong: true },
        ],
      }],
    },
    {
      id: 'ash', h: { es: 'La ceniza de 1913', en: 'The ash of 1913' },
      p: [
        { es: 'En Ciudad Guzmán cayeron entre 10 y 15 cm de ceniza y se hundieron techos {ash13}. En Guadalajara, a unos 130 km, cayó medio centímetro {ash13,tephra19}. Hoy viven cerca de medio millón de personas a menos de 30 km del volcán {tephra19}.', en: 'Between 10 and 15 cm of ash fell on Ciudad Guzmán and roofs caved in {ash13}. In Guadalajara, about 130 km away, half a centimetre fell {ash13,tephra19}. Today about half a million people live less than 30 km from the volcano {tephra19}.' },
      ],
    },
    {
      id: 'people', h: { es: 'Las barrancas', en: 'The ravines' },
      p: [
        { es: 'En 2015 las avalanchas frenaron a unos 6 km de Quesería {reyes16}. Unas 70 personas dejaron La Yerbabuena y otros pueblos cercanos {capra16}. Una semana después el depósito seguía caliente y había árboles ardiendo {capra16}.', en: 'In 2015 the avalanches stopped about 6 km from Quesería {reyes16}. Some 70 people left La Yerbabuena and other nearby villages {capra16}. A week later the deposit was still hot and trees were burning {capra16}.' },
        { es: 'El peligro no termina con la erupción. Cada temporada de lluvias, el agua arrastra ese material y baja barro con piedras por las mismas barrancas {capra16}. Eso fue lo que mató a ocho personas en 1913, meses después de la explosión {ash13}. Pocas semanas después de julio, un barro recién caído todavía estaba a 56 °C {capra16}.', en: 'The danger does not end with the eruption. Every rainy season, water picks up that material and sends mud and boulders down the same ravines {capra16}. That is what killed eight people in 1913, months after the explosion {ash13}. A few weeks after July, freshly deposited mud was still at 56 °C {capra16}.' },
      ],
    },
    {
      id: 'deep', h: { es: 'Lo que se ve muy abajo', en: 'What lies far below' },
      p: [
        { es: 'Midiendo cómo conduce la electricidad el suelo se encontró una zona extensa a unos 15 km bajo el nivel del mar. La interpretan como roca llena de cristales con algo de líquido, más parecida a una esponja que a un lago de lava {arzate23}. Coincide con lo que cuentan los cristales {hughes21}.', en: 'Measuring how the ground conducts electricity revealed a broad zone about 15 km below sea level. It is interpreted as rock full of crystals with some liquid, more like a sponge than a lake of lava {arzate23}. It matches what the crystals tell {hughes21}.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'Está en calma. Entre el 11 y el 17 de diciembre de 2026 hubo seis sismos chicos y cuatro derrumbes de rocas, y ninguna explosión {udec26}. Protección Civil lo considera de riesgo bajo {udec26}. Si vas a acercarte, mirá antes el reporte semanal de la Universidad de Colima.', en: 'It is calm. Between 11 and 17 December 2026 there were six small earthquakes and four rockfalls, and no explosions {udec26}. Civil Protection considers the risk low {udec26}. If you plan to go near it, check the weekly report from the University of Colima first.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace 7.000 años (o 4.300)', en: '7,000 years ago (or 4,300)' }, what: { es: 'Se derrumba el Paleofuego hacia el sur {cortes19,nasa11}.', en: 'Paleofuego collapses to the south {cortes19,nasa11}.' } },
    { date: { es: 'Hace unos 2.500 años', en: 'About 2,500 years ago' }, what: { es: 'Último gran derrumbe conocido {cortes19}.', en: 'Last known large collapse {cortes19}.' } },
    { date: { es: '1818', en: '1818' }, what: { es: 'Erupción enorme, con ceniza hasta Guadalajara {tephra19}.', en: 'Enormous eruption, with ash as far as Guadalajara {tephra19}.' } },
    { date: { es: 'Enero de 1913', en: 'January 1913' }, what: { es: 'La mayor registrada: columna de 23 km y avalanchas de 15 km {ash13,capra16}.', en: 'The largest on record: a 23 km column and 15 km avalanches {ash13,capra16}.' } },
    { date: { es: '10 y 11 de julio de 2015', en: '10 and 11 July 2015' }, what: { es: 'Se cae el domo y las avalanchas llegan a 10,3 km {reyes16}.', en: 'The dome falls and the avalanches reach 10.3 km {reyes16}.' } },
    { date: { es: 'Diciembre de 2026', en: 'December 2026' }, what: { es: 'En calma, sin explosiones {udec26}.', en: 'Calm, with no explosions {udec26}.' } },
  ],
};
