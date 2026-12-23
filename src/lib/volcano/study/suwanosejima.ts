import type { VolcanoStudyData } from './types';
import { SUWANOSEJIMA_REFS } from './suwanosejimaRefs';

/*
 * Suwanosejima por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: una isla que explota miles de veces porque el conducto se tapa y se destapa, y la erupción de 1813, que la dejó vacía setenta años.
 * El bloque está girado: se mira desde el sur, con el este a la derecha.
 */
const ROW: [number, number, number][] = [[0, 0.72, 0], [-0.1, 0.76, 0.35], [-0.5, 0.68, 0.6], [-0.75, 0.62, 0.85], [-0.95, 0.55, 1.05], [-1.35, 0.42, 1.42]];
export const SUWANOSEJIMA: VolcanoStudyData = {
  num: 282030, dataUrl: '/data/volcano/suwanosejima', model: 'suwanosejima', imageDate: '2026-11-01', photoFile: 'photo.jpg', refs: SUWANOSEJIMA_REFS,
  intro: { es: 'Suwanosejima es una isla del sur de Japón que casi nunca se queda quieta. Es la punta de un volcán apoyado en el fondo del mar, con un pueblo a tres kilómetros y medio del cráter. Este bloque de 16 × 16 km muestra la isla y el fondo del mar. La miramos desde el sur: la derecha es el este. La altura no está exagerada.', en: 'Suwanosejima is an island in southern Japan that is almost never still. It is the tip of a volcano standing on the sea floor, with a village three and a half kilometres from the crater. This 16 × 16 km block shows the island and the sea floor. We look at it from the south: right is east. The height is not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [5.2, 4.9, 8.6], target: [0.1, 0.1, 0.4], fit: 1.2, cut: 8, night: 0, pulse: 0.4, lake: 0.42, plumeKm: 0.7, plume: 0.4, ash: 0.35, fountKm: 0.05, fount: 0, swell: 0, epoch: 4, from: [0, 0.47, 0],
      name: { es: 'Una isla que es un volcán', en: 'An island that is a volcano' },
      text: { es: 'La isla mide unos 8 km de largo por 5 de ancho y su punto más alto está a 796 m {jma13}. El cráter que trabaja se llama Otake. A la derecha se abre un hueco enorme, con forma de herradura, que baja hasta el mar: se llama Sakuchi y lo dejó un derrumbe {esc25}. El pueblo está en la punta sur, a 3,5 km del cráter {esc25}.', en: 'The island is about 8 km long and 5 wide, and its highest point is 796 m up {jma13}. The working crater is called Otake. To the right opens a huge horseshoe-shaped hollow that drops to the sea: it is called Sakuchi and was left by a collapse {esc25}. The village is on the southern tip, 3.5 km from the crater {esc25}.' },
    },
    {
      id: 'inside', kind: 'inferred', cam: [-0.9, -0.6, 15.4], target: [-1.2, -2.9, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.8, lake: 0.42, plumeKm: 0.7, plume: 0.4, ash: 0.35, fountKm: 0.05, fount: 0.1, swell: 0.03, epoch: 4, from: [0, 0.47, 0],
      name: { es: 'El magma viene de costado', en: 'The magma comes in from the side' },
      text: { es: 'Antes de los años más violentos, los aparatos midieron que el suelo se estiraba y hubo sismos al oeste de la isla {comite25}. Eso indica que el magma se junta de ese lado y después sube en diagonal hasta el cráter {comite25}. Los sismos van desde la superficie hasta 5 km de profundidad, y a veces de 6 a 9 {jma23}. La profundidad exacta del depósito no está publicada en esos informes: la nuestra es aproximada.', en: 'Before the most violent years, instruments measured the ground stretching, and there were earthquakes to the west of the island {comite25}. That shows magma gathering on that side and then rising diagonally to the crater {comite25}. The earthquakes run from the surface down to 5 km, and sometimes from 6 to 9 {jma23}. Those reports do not give the exact depth of the reservoir: ours is approximate.' },
    },
    {
      id: 'cap', kind: 'schematic', cam: [0.9, 1.05, 3.1], target: [0, 0.48, 0], fit: 1.25, cut: 0, night: 0.7, pulse: 1, lake: 0.44, plumeKm: 1.3, plume: 0.9, ash: 0.85, fountKm: 0.25, fount: 0.9, swell: 0, burst: 9, bolts: true, epoch: 4, from: [0, 0.47, 0],
      name: { es: 'Se tapa, aprieta y explota', en: 'It plugs, squeezes and explodes' },
      text: { es: 'Muchas explosiones empiezan con un silencio. El cráter larga ceniza sin parar, de golpe se calla, y uno o dos minutos después explota {nishimura13}. En ese rato el suelo junto al cráter se levanta apenas. La explicación: el magma de arriba se endurece y forma una tapa, y el gas se acumula debajo {nishimura13}. Cuanto más dura el silencio, más fuerte es la explosión {nishimura13}.', en: 'Many explosions begin with a silence. The crater gives off ash without a break, suddenly falls quiet, and one or two minutes later it explodes {nishimura13}. Meanwhile the ground beside the crater rises very slightly. The explanation: the magma at the top stiffens into a cap, and gas builds up beneath it {nishimura13}. The longer the silence, the stronger the explosion {nishimura13}.' },
    },
    {
      id: 'bunka', kind: 'schematic', cam: [-5.0, 4.4, 8.2], target: [-0.3, 1.5, 0.3], fit: 1.15, cut: 8, night: 0.3, pulse: 1, lake: 0.6, plumeKm: 5.2, plume: 1, ash: 0.95, fountKm: 0.55, fount: 1, swell: 0, ashfall: 0.4, epoch: 2, epochFrom: 1, epochRun: 12, epochRest: 9, flow: 'lava', flowSet: 'lava13', fissure: ROW,
      name: { es: '1813: la isla se abre en fila', en: '1813: the island opens in a line' },
      text: { es: 'Es la erupción más antigua de la que hay registro {esc25}. Empezó en la loma Tongama, cerca del pueblo, y se fue abriendo en fila hasta la cumbre {esc25}. Las fuentes de lava juntaron hasta 80 m de escoria, tan caliente que se soldó sola {esc25}. Después, la lava bajó hasta la costa oeste {esc25}. En total salió cerca de 0,1 km³ de magma {jma13}.', en: 'It is the oldest eruption on record here {esc25}. It began on Tongama ridge, near the village, and opened in a line up to the summit {esc25}. The lava fountains piled up as much as 80 m of cinder, so hot that it welded itself together {esc25}. Then lava ran down to the west coast {esc25}. In all, about 0.1 km³ of magma came out {jma13}.' },
    },
    {
      id: 'collapse', kind: 'schematic', cam: [5.4, 3.1, 4.3], target: [0.8, 0.2, 0.0], fit: 1.2, cut: 8, night: 0.1, pulse: 0.8, lake: 0.4, plumeKm: 1.8, plume: 0.7, ash: 0.8, fountKm: 0.1, fount: 0, swell: 0, epoch: 3, epochFrom: 2, epochRun: 9, epochRest: 8, from: [0, 0.47, 0],
      name: { es: 'La cumbre se cae hacia el mar', en: 'The summit falls into the sea' },
      text: { es: 'Al final de esa erupción, parte de la montaña se desplomó hacia el este {esc25}. Las rocas llegaron a la costa y dejaron una capa de unos 10 m {esc25}. Quizás no fue de una vez: hay tres capas distintas {esc25}. Dibujamos el derrumbe alrededor del cráter, porque el hueco parece haber existido en parte antes de 1813: nubes ardientes anteriores al derrumbe ya bajaron por ahí {esc25}.', en: 'At the end of that eruption, part of the mountain slumped to the east {esc25}. The rocks reached the coast and left a layer about 10 m thick {esc25}. It may not have happened all at once: there are three distinct layers {esc25}. We drew the collapse around the crater, because part of the hollow seems to have existed before 1813: hot ash clouds had already run down it before the collapse {esc25}.' },
    },
    {
      id: 'meiji', kind: 'schematic', cam: [6.4, 3.7, 4.2], target: [0.9, 0.15, 0], fit: 1.2, cut: 8, night: 0.45, pulse: 1, lake: 0.44, plumeKm: 1.5, plume: 0.7, ash: 0.5, fountKm: 0.16, fount: 0.8, swell: 0, epoch: 4, epochFrom: 3, epochRun: 12, epochRest: 9, flow: 'lava', flowSet: 'lava84', from: [0, 0.47, 0],
      name: { es: '1884: la lava rellena el hueco', en: '1884: lava fills the hollow' },
      text: { es: 'Todos los habitantes se habían ido en 1813 y la isla quedó vacía hasta 1883 {jma13}. Al año siguiente hubo otra erupción grande. La lava salió del cráter Otake, cubrió buena parte del hueco de Sakuchi y llegó al mar por el este {esc25}. No fue un solo río: se ven decenas de coladas finas, una al lado de la otra {esc25}.', en: 'All the inhabitants had left in 1813 and the island stayed empty until 1883 {jma13}. The very next year there was another large eruption. Lava came out of Otake crater, covered much of the Sakuchi hollow and reached the sea to the east {esc25}. It was not a single river: dozens of thin flows can be seen side by side {esc25}.' },
    },
    {
      id: 'y2021', kind: 'schematic', cam: [-2.6, 2.3, 8.0], target: [-0.1, 1.5, 0], fit: 1.2, cut: 8, night: 0.35, pulse: 1, lake: 0.45, plumeKm: 4.6, plume: 1, ash: 0.9, fountKm: 0.4, fount: 1, swell: 0, burst: 7, bolts: true, ashfall: 0.15, epoch: 4, from: [0, 0.47, 0],
      name: { es: '2021: más de 2.000 explosiones', en: '2021: more than 2,000 explosions' },
      text: { es: 'Ese año se contaron 2.015 explosiones {jma23}. La ceniza llegó a subir 5,4 km sobre el cráter y algunas rocas grandes cayeron a 1,9 km {jma23}. En el pueblo cayó ceniza 47 días {jma23}. Desde fines de 2022 las explosiones bajaron mucho {comite25}.', en: 'That year 2,015 explosions were counted {jma23}. Ash rose as high as 5.4 km above the crater and some large rocks landed 1.9 km away {jma23}. Ash fell on the village on 47 days {jma23}. Since late 2022 explosions have dropped sharply {comite25}.' },
    },
  ],
  marks: [
    { at: [0, 0.62, 0], side: 'r', kind: 'measured', stages: [0, 5, 6], text: { es: 'Cráter Otake', en: 'Otake crater' } },
    { at: [1.5, 0.25, -0.2], side: 'r', kind: 'measured', stages: [0, 5], text: { es: 'Hueco de Sakuchi', en: 'Sakuchi hollow' } },
    { at: [-0.75, 0.12, 3.45], side: 'l', kind: 'measured', stages: [0, 3], text: { es: 'Pueblo', en: 'Village' } },
    { at: [-0.54, 0.62, 0.62], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cráter viejo', en: 'Old crater' } },
    { at: [-3.6, -4.2, 0.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Magma al oeste', en: 'Magma to the west' } },
    { at: [-1.15, -2.7, 0.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Sube en diagonal', en: 'Rises diagonally' } },
    { at: [4.6, -0.25, 0.05], side: 'r', kind: 'measured', stages: [1], text: { es: 'Mar', en: 'Sea' } },
    { at: [0.05, 0.36, 0.03], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Acá se forma la tapa', en: 'The cap forms here' } },
    { at: [-1.35, 0.44, 1.42], side: 'l', kind: 'schematic', stages: [3], text: { es: 'Loma Tongama', en: 'Tongama ridge' } },
    { at: [2.0, 0.12, 0], side: 'r', kind: 'schematic', stages: [4], text: { es: 'Las rocas llegan a la costa', en: 'The rocks reach the coast' } },
    { at: [-0.42, 0.68, 0.05], side: 'l', kind: 'schematic', stages: [4], text: { es: 'Borde del derrumbe', en: 'Edge of the collapse' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve de hoy en tierra (Copernicus DEM, 30 m) y en el fondo del mar (GMRT), y la foto (Sentinel-2, 1 de noviembre de 2026).', en: 'Today’s terrain on land (Copernicus DEM, 30 m) and on the sea floor (GMRT), and the photo (Sentinel-2, 1 November 2026).' } },
    { kind: 'inferred', text: { es: 'Que el magma llega desde el oeste, por la deformación del suelo y los sismos.', en: 'That magma comes from the west, from ground deformation and earthquakes.' } },
    { kind: 'schematic', text: { es: 'La montaña antes de 1813, el tamaño del derrumbe, la profundidad y la forma del magma, las capas de roca, las nubes y el recorrido de la lava.', en: 'The mountain before 1813, the size of the collapse, the depth and shape of the magma, the rock layers, the clouds and the path of the lava.' } },
  ],
  sections: [
    {
      id: 'why', h: { es: '¿Por qué no para?', en: 'Why doesn’t it stop?' },
      p: [
        { es: 'Un comité del gobierno japonés lo explicó en 2025: el camino por el que sube el magma lleva mucho tiempo abierto {comite25}. Cuando entra poco magma, hay erupciones chicas de vez en cuando. Cuando entra más rápido, el suelo se estira, tiembla y meses después se multiplican las explosiones {comite25}.', en: 'A Japanese government committee explained it in 2025: the path the magma takes has been open for a long time {comite25}. When little magma comes in, there are small eruptions now and then. When it comes in faster, the ground stretches, shakes, and months later explosions multiply {comite25}.' },
        { es: 'Así pasó la última vez. Entre 2019 y 2020 se juntó magma al oeste, y las explosiones pasaron de 15 en 2019 a 764 en 2020 y a 2.015 en 2021 {jma23}. Otro equipo encontró una señal más corta: la forma en que las vibraciones del suelo rebotan bajo el volcán cambia entre dos semanas y pocos días antes de que aumenten las explosiones {hirose22}.', en: 'That is how it went last time. Between 2019 and 2020 magma gathered in the west, and explosions went from 15 in 2019 to 764 in 2020 and 2,015 in 2021 {jma23}. Another team found a shorter-term signal: the way ground vibrations bounce around beneath the volcano changes between two weeks and a few days before explosions increase {hirose22}.' },
      ],
      charts: [{
        title: { es: 'Dos siglos de Suwanosejima', en: 'Two centuries of Suwanosejima' }, domain: [1805, 2026],
        note: { es: 'Los puntos son erupciones grandes. Las barras, épocas largas.', en: 'The dots are large eruptions. The bars are long periods.' },
        ticks: [{ at: 1813, text: { es: '1813', en: '1813' } }, { at: 1884, text: { es: '1884', en: '1884' } }, { at: 1950, text: { es: '1950', en: '1950' } }, { at: 2020, text: { es: '2020', en: '2020' } }],
        rows: [
          { name: { es: 'Gran erupción y derrumbe {esc25}', en: 'Great eruption and collapse {esc25}' }, from: 1813, value: { es: '1813', en: '1813' }, strong: true },
          { name: { es: 'Isla sin habitantes {jma13}', en: 'Island with no inhabitants {jma13}' }, from: 1813, to: 1883, value: { es: '1813 a 1883', en: '1813 to 1883' } },
          { name: { es: 'Lava hasta el mar {esc25}', en: 'Lava down to the sea {esc25}' }, from: 1884.8, value: { es: '1884 y 1885', en: '1884 and 1885' }, strong: true },
          { name: { es: 'Explosiones frecuentes {esc25}', en: 'Frequent explosions {esc25}' }, from: 1957, to: 1995, value: { es: '1957 a 1995', en: '1957 to 1995' } },
          { name: { es: 'Vuelven las explosiones {esc25}', en: 'Explosions return {esc25}' }, from: 2000, to: 2026, value: { es: 'desde 2000', en: 'since 2000' } },
          { name: { es: 'Miles de explosiones {comite25}', en: 'Thousands of explosions {comite25}' }, from: 2020.9, to: 2022.8, value: { es: '2020 a 2022', en: '2020 to 2022' }, strong: true },
        ],
      }],
    },
    {
      id: 'village', h: { es: 'Vivir a 3,5 km del cráter', en: 'Living 3.5 km from the crater' },
      p: [
        { es: 'Las rocas grandes casi siempre caen a menos de un kilómetro y medio del cráter {esc25}. Pero en 1967 o 1968 piedras del tamaño de un puño llegaron a 2,7 km {esc25}. En el pueblo, lo habitual es la ceniza.', en: 'Large rocks almost always land less than a kilometre and a half from the crater {esc25}. But in 1967 or 1968, stones the size of a fist reached 2.7 km {esc25}. In the village, the usual problem is ash.' },
        { es: 'La preocupación mayor es otra boca. En 1813 la erupción empezó en la loma Tongama, mucho más cerca de las casas. Si volviera a salir lava por ahí, aun poca podría alcanzarlas {esc25}.', en: 'The bigger worry is a different vent. In 1813 the eruption began on Tongama ridge, much closer to the houses. If lava came out there again, even a small amount could reach them {esc25}.' },
      ],
    },
    {
      id: 'wave', h: { es: '¿Hubo un tsunami?', en: 'Was there a tsunami?' },
      p: [
        { es: 'Cuando una montaña se cae al mar puede levantar olas. En 1813 no quedó ningún registro de un tsunami, pero la isla había sido abandonada. El plan oficial avisa que otro derrumbe podría provocarlo, y que hoy no se puede calcular dónde ni cuándo {esc25}.', en: 'When a mountain falls into the sea it can raise waves. No record of a tsunami survives from 1813, but the island had been abandoned. The official plan warns that another collapse could cause one, and that today it is impossible to work out where or when {esc25}.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'Sigue activo, pero tranquilo para lo que es. El 11 de diciembre de 2026 hubo una erupción chica, con humo hasta 800 m sobre el cráter, y ninguna explosión en esa semana {jma26b}. En noviembre tampoco hubo {jma26}. Desde octubre de 2024 se había vuelto a juntar magma al oeste, y eso se frenó hacia noviembre de 2025 {jma26}.', en: 'It is still active, but calm by its own standards. On 11 December 2026 there was a small eruption, with a plume 800 m above the crater, and no explosions that week {jma26b}. There were none in November either {jma26}. From October 2024 magma had been gathering in the west again, and that stalled around November 2025 {jma26}.' },
        { es: 'El nivel de alerta es 2, de 5: no se puede entrar a menos de 1,5 km del cráter {jma26b}.', en: 'The alert level is 2 out of 5: nobody may go within 1.5 km of the crater {jma26b}.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1813', en: '1813' }, what: { es: 'La más grande registrada: fila de cráteres, lava y derrumbe. Se va toda la población {esc25,jma13}.', en: 'The largest on record: a line of craters, lava and a collapse. The whole population leaves {esc25,jma13}.' } },
    { date: { es: '1884 y 1885', en: '1884 and 1885' }, what: { es: 'La lava llega al mar por el este {esc25}.', en: 'Lava reaches the sea to the east {esc25}.' } },
    { date: { es: '1967 y 1968', en: '1967 and 1968' }, what: { es: 'Columnas de 6 a 7 km {esc25}.', en: 'Columns 6 to 7 km high {esc25}.' } },
    { date: { es: '2020 a 2022', en: '2020 to 2022' }, what: { es: 'Más de 4.000 explosiones en tres años {jma23}.', en: 'More than 4,000 explosions in three years {jma23}.' } },
    { date: { es: 'Diciembre de 2026', en: 'December 2026' }, what: { es: 'Erupciones chicas, alerta 2 {jma26b}.', en: 'Small eruptions, alert level 2 {jma26b}.' } },
  ],
};
