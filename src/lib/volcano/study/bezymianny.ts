import type { VolcanoStudyData } from './types';
import { BEZYMIANNY_REFS } from './bezymiannyRefs';

/*
 * Bezimianni por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un volcán que en 1956 perdió media montaña y que en unos 60 años se volvió a armar casi entero, medido desde el aire.
 */
export const BEZYMIANNY: VolcanoStudyData = {
  num: 300250, dataUrl: '/data/volcano/bezymianny', model: 'bezymianny', imageDate: '2026-07-24', photoFile: 'photo.jpg', refs: BEZYMIANNY_REFS,
  intro: { es: 'El Bezimianni está en Kamchatka, en el extremo este de Rusia. Su nombre quiere decir “sin nombre”. En 1956 se le cayó media montaña en un rato, y desde entonces se volvió a armar casi entera. Acá podés ver las dos cosas. El bloque mide 16 × 16 km y está girado: el corte se mira desde el norte, con el este a la izquierda. La altura y la profundidad no están exageradas.', en: 'Bezymianny is in Kamchatka, in the far east of Russia. Its name means “nameless”. In 1956 half the mountain fell away in moments, and since then it has rebuilt itself almost completely. Here you can see both things. The block is 16 × 16 km and is turned: the cut is seen from the north, with east on the left. Height and depth are not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-6.0, 6.6, -4.9], target: [-0.2, 2.35, 0.5], fit: 1.4, cut: 8, night: 0, epoch: 2, pulse: 0.4, lake: 2.8, plumeKm: 0.7, plume: 0.35, ash: 0.05, fountKm: 0.04, fount: 0, swell: 0, from: [0, 2.92, 0],
      name: { es: 'Un volcán dentro de otro', en: 'A volcano inside another' },
      text: { es: 'El cono de adelante nació adentro de una herradura enorme: lo que quedó en pie del volcán viejo. Atrás está el Kamen, mucho más alto. El relieve es del 30 de abril de 2023 {arcticdem}. Había pasado una explosión tres semanas antes, y por eso la cumbre se ve ahuecada.', en: 'The cone in front was born inside a huge horseshoe: what was left standing of the old volcano. Behind it is Kamen, much higher. The terrain is from 30 April 2023 {arcticdem}. There had been an explosion three weeks earlier, which is why the summit looks hollow.' },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.4, -5.2, 41], target: [0, -7.6, 0], fit: 1.0, cut: 0, night: 0, epoch: 2, pulse: 0.7, lake: 2.8, plumeKm: 0.7, plume: 0.35, ash: 0.05, fountKm: 0.04, fount: 0, swell: 0.03, from: [0, 2.92, 0],
      name: { es: 'Magma de un lado, gas del otro', en: 'Magma on one side, gas on the other' },
      text: { es: 'A 2 o 3 km bajo la superficie hay dos zonas distintas: magma al sudeste y roca llena de gas al noroeste, a unos 2 km una de la otra {koulakov21}. El magma haría crecer el cono de a poco; el gas, las explosiones cortas y fuertes {koulakov21}. Más abajo hay otros depósitos, a unos 8 y 18 km {mania21}. Las formas son un dibujo.', en: 'At 2 to 3 km below the surface there are two different zones: magma to the southeast and gas-filled rock to the northwest, about 2 km apart {koulakov21}. The magma would make the cone grow slowly; the gas, the short and strong explosions {koulakov21}. Further down there are other reservoirs, at about 8 and 18 km {mania21}. The shapes are a drawing.' },
    },
    {
      id: 'bulge', kind: 'inferred', cam: [-2.0, 3.7, 6.0], target: [-0.35, 2.42, 0], fit: 1.35, cut: 0, night: 0, epoch: 0, bulge: 1, bulgeFrom: 0, ventX: 0.27, pulse: 0.6, lake: 2.95, plumeKm: 0.9, plume: 0.5, ash: 0.7, fountKm: 0.04, fount: 0, swell: 0, from: [0.27, 3.06, 0],
      name: { es: '1955: el volcán se hincha', en: '1955: the volcano swells' },
      text: { es: 'Llevaba unos mil años dormido {martel25}. En septiembre de 1955 empezó a temblar y el 22 de octubre explotó {martel25}. Durante los meses siguientes el magma se metió dentro del cono sin salir, y levantó la ladera sudeste unos 100 m {martel25}. La montaña de antes es un dibujo hecho con su altura publicada, 3.113 m {shevchenko20}.', en: 'It had been asleep for about a thousand years {martel25}. In September 1955 it began to shake and on 22 October it exploded {martel25}. Over the following months magma pushed into the cone without coming out, and lifted the southeast slope about 100 m {martel25}. The earlier mountain is a drawing based on its published height, 3,113 m {shevchenko20}.' },
    },
    {
      id: 'slide', kind: 'inferred', cam: [-4.4, 4.7, 8.4], target: [-1.5, 2.2, 0], fit: 1.4, cut: 0, night: 0, epoch: 1, epochFrom: 0, bulge: 1, ventX: 0.27, pulse: 0.6, lake: 2.3, plumeKm: 0.4, plume: 0, ash: 0, fountKm: 0.04, fount: 0, swell: 0, from: [0, 2.3, 0],
      name: { es: '30 de marzo de 1956: se cae la ladera', en: '30 March 1956: the slope falls' },
      text: { es: 'La ladera hinchada no aguantó y se deslizó hacia el este. Se fueron más de 0,7 km³ de montaña {shevchenko20}. Quedó un hueco con forma de herradura, de 1,3 km de ancho y 2,7 km de largo {shevchenko20}. El movimiento es un dibujo, y se frena dentro del bloque; el verdadero siguió más allá.', en: 'The swollen slope gave way and slid to the east. More than 0.7 km³ of mountain was gone {shevchenko20}. It left a horseshoe-shaped hollow, 1.3 km wide and 2.7 km long {shevchenko20}. The movement is a drawing, and it stops inside the block; the real one went on beyond.' },
    },
    {
      id: 'blast', kind: 'schematic', cam: [-10.8, 7.4, 11.8], target: [-2.6, 2.1, 0], fit: 1.4, cut: 8, night: 0, epoch: 1, epochFrom: 0, bulge: 1, blast: true, ventX: 0.27, pulse: 0.6, lake: 2.3, plumeKm: 0.4, plume: 0, ash: 0, fountKm: 0.04, fount: 0, swell: 0, from: [0, 2.3, 0],
      name: { es: 'Explota de costado', en: 'It explodes sideways' },
      text: { es: 'Al caerse la ladera, el magma de adentro quedó destapado de golpe, como cuando abrís una botella agitada. Explotó hacia el costado y arrasó unos 500 km² {martel25}. Después se levantó una nube de 30 a 40 km de alto {martel25}. Es lo mismo que haría el monte Santa Helena 24 años más tarde.', en: 'When the slope fell, the magma inside was suddenly uncovered, like opening a shaken bottle. It exploded sideways and devastated about 500 km² {martel25}. Then a cloud 30 to 40 km high rose {martel25}. It is the same thing Mount St. Helens would do 24 years later.' },
    },
    {
      id: 'first', kind: 'measured', cam: [-3.6, 4.7, -3.4], target: [-0.15, 2.45, 0], fit: 1.3, cut: 8, night: 0, epoch: 1.17, pulse: 0.6, lake: 2.6, plumeKm: 0.6, plume: 0.3, ash: 0.1, fountKm: 0.04, fount: 0, swell: 0, from: [-0.1, 2.72, 0],
      name: { es: '1967: dos domos en el hueco', en: '1967: two domes in the hollow' },
      text: { es: 'Así estaba el 24 de octubre de 1967, medido con fotos tomadas desde un avión {relieves20}. La lava salía tan espesa que se apilaba en domos. Hubo dos, con bocas a unos 400 m una de la otra {shevchenko20}. Fue la época en la que creció más rápido: unos 56.000 m³ por día {shevchenko20}.', en: 'This is how it was on 24 October 1967, measured from photos taken from a plane {relieves20}. The lava came out so thick that it piled up in domes. There were two, with vents about 400 m apart {shevchenko20}. It was when it grew fastest: about 56,000 m³ per day {shevchenko20}.' },
    },
    {
      id: 'regrow', kind: 'measured', cam: [-3.6, 4.7, -3.4], target: [-0.15, 2.45, 0], fit: 1.3, cut: 8, night: 0, epoch: 2, epochFrom: 1, pulse: 0.7, lake: 2.7, plumeKm: 0.6, plume: 0.3, ash: 0.1, fountKm: 0.04, fount: 0, swell: 0, from: [0, 2.9, 0],
      name: { es: 'Sesenta y siete años en 18 segundos', en: 'Sixty-seven years in 18 seconds' },
      text: { es: 'El hueco se llena. Los relieves de 1967, 1994, 2017 y 2023 son medidos {relieves20,arcticdem}, y el dibujo pasa de uno al otro. Desde 1977 también salieron coladas de lava {shevchenko20}. En 2017 el cono nuevo llegó a 3.020 m: le faltaban unos 90 para la altura que tenía el viejo {shevchenko20}.', en: 'The hollow fills up. The surfaces from 1967, 1994, 2017 and 2023 are measured {relieves20,arcticdem}, and the drawing goes from one to the next. Since 1977 lava flows have come out too {shevchenko20}. In 2017 the new cone reached 3,020 m: about 90 short of the height of the old one {shevchenko20}.' },
    },
    {
      id: 'plume', kind: 'schematic', cam: [-17.5, 9.4, -13.4], target: [-0.9, 6.0, 0], fit: 1.15, cut: 8, night: 0.3, epoch: 1.917, pulse: 1, lake: 2.9, plumeKm: 11.5, plume: 1, ash: 0.95, fountKm: 0.35, fount: 0.5, swell: 0, ashfall: 0.3, bolts: true, flow: 'ash', flowSet: 'este', flowKm: 7.4, from: [0, 2.97, 0],
      name: { es: 'Ahora explota hacia arriba', en: 'Now it explodes upwards' },
      text: { es: 'El 20 de diciembre de 2017 la ceniza subió a unos 15 km {koulakov21}. Duró entre 15 y 30 minutos {koulakov21}. En estas explosiones también bajan nubes ardientes: gas, ceniza y piedras muy calientes que corren pegados al suelo. El camino sale de la forma del terreno. No es un mapa de peligro.', en: 'On 20 December 2017 the ash rose to about 15 km {koulakov21}. It lasted 15 to 30 minutes {koulakov21}. These explosions also send down glowing clouds: very hot gas, ash and rocks that run along the ground. The route comes from the shape of the terrain. This is not a hazard map.' },
    },
  ],
  marks: [
    { at: [0, 2.95, 0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Cono nuevo', en: 'New cone' } },
    { at: [0.86, 2.82, 0.1], side: 'l', kind: 'measured', stages: [0, 5], text: { es: 'Borde del volcán viejo', en: 'Rim of the old volcano' } },
    { at: [2.65, 4.5, 5.0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Kamen', en: 'Kamen' } },
    { at: [-1.5, -0.15, 0.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Magma', en: 'Magma' } },
    { at: [1.75, 0, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Roca con gas', en: 'Rock with gas' } },
    { at: [1.4, -7.4, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito: unos 8 km', en: 'Reservoir: about 8 km' } },
    { at: [2.6, -17.2, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito: unos 18 km', en: 'Reservoir: about 18 km' } },
    { at: [-0.72, 2.72, 0], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Ladera que se levanta', en: 'Slope being lifted' } },
    { at: [0.1, 2.42, 0.05], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Magma atrapado', en: 'Trapped magma' } },
    { at: [0.0, 2.74, 0], side: 'r', kind: 'measured', stages: [5], text: { es: 'Domos', en: 'Domes' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'Los relieves de 1967, 1994 y 2017, hechos con fotos aéreas y de satélite (Shevchenko y otros), y el del 30 de abril de 2023 (ArcticDEM). Más afuera, Copernicus DEM, con datos de 2010 a 2014. La foto es del 24 de julio de 2026 (Sentinel-2). El humo del cráter y las nubes se taparon con otros cinco días y, donde ninguno estaba despejado, con el suelo de al lado. Después de 2023 la cumbre siguió cambiando.', en: 'The 1967, 1994 and 2017 surfaces, made from aerial and satellite photos (Shevchenko and others), and the one from 30 April 2023 (ArcticDEM). Further out, Copernicus DEM, with data from 2010 to 2014. The photo is from 24 July 2026 (Sentinel-2). The crater’s smoke and the clouds were patched from five other days and, where none was clear, with nearby ground. The summit has kept changing since 2023.' } },
    { kind: 'inferred', text: { es: 'Los depósitos de magma y de gas y sus profundidades, que se deducen de los sismos y de los minerales. La montaña de antes de 1956 y el hueco recién abierto se dibujaron con las alturas publicadas y las paredes medidas en 1967. El volumen que se cae en el dibujo es de 0,73 km³; el publicado, 0,74.', en: 'The magma and gas reservoirs and their depths, deduced from earthquakes and minerals. The mountain before 1956 and the freshly opened hollow were drawn from the published heights and the walls measured in 1967. The volume that falls in the drawing is 0.73 km³; the published one, 0.74.' } },
    { kind: 'schematic', text: { es: 'La forma de los depósitos, las capas de roca, los bloques que se deslizan, las nubes de ceniza y los caminos de las nubes ardientes. Los colores de la montaña vieja también son un dibujo.', en: 'The shape of the reservoirs, the rock layers, the sliding blocks, the ash clouds and the routes of the glowing clouds. The colours of the old mountain are also a drawing.' } },
  ],
  sections: [
    {
      id: 'now', h: { es: 'Cómo está ahora', en: 'How it is now' },
      p: [
        { es: 'El 19 de mayo de 2026 tuvo una explosión fuerte. Un servicio de vigilancia midió 10 km de altura de ceniza y otro, 13 km {kommersant26}. Bajaron nubes ardientes por la ladera este {kommersant26}, y la nube se estiró más de 1.500 km {kvert26may}.', en: 'On 19 May 2026 it had a strong explosion. One monitoring service measured an ash height of 10 km and another 13 km {kommersant26}. Glowing clouds ran down the east slope {kommersant26}, and the ash cloud stretched more than 1,500 km {kvert26may}.' },
        { es: 'El 17 de diciembre de 2026 seguía saliendo lava, con aviso amarillo para la aviación {kvert26}. Eso puede cambiar rápido: el aviso lo da el KVERT, el servicio ruso que vigila estos volcanes.', en: 'On 17 December 2026 lava was still coming out, with a yellow alert for aviation {kvert26}. That can change quickly: the alert is issued by KVERT, the Russian service that watches these volcanoes.' },
      ],
    },
    {
      id: 'rebuild', h: { es: 'Una montaña que se rehace', en: 'A mountain that rebuilds itself' },
      p: [
        { es: 'Es uno de los pocos volcanes donde se midió esto de principio a fin. En 2017 ya había recuperado cuatro quintos de lo perdido {shevchenko20}. A ese ritmo, los autores calcularon que se completaría entre 2030 y 2035 {shevchenko20}. Es una cuenta hecha con el promedio, no un pronóstico.', en: 'It is one of the few volcanoes where this has been measured from start to finish. By 2017 it had already recovered four fifths of what it lost {shevchenko20}. At that rate, the authors worked out that it would be complete between 2030 and 2035 {shevchenko20}. It is a sum based on the average, not a forecast.' },
        { es: 'Al principio la lava salía por bocas separadas. Con los años se juntaron en una sola, casi en el lugar de la vieja {shevchenko20}. La explicación que proponen: al perder tanto peso de un lado, el camino del magma se desvió, y al llenarse el hueco volvió al centro {shevchenko20}.', en: 'At first the lava came out of separate vents. Over the years they merged into one, almost where the old one was {shevchenko20}. The explanation proposed: with so much weight lost on one side, the path of the magma was diverted, and as the hollow filled it returned to the centre {shevchenko20}.' },
      ],
      charts: [{
        title: { es: 'Cuánto volvió a crecer', en: 'How much has grown back' }, domain: [0, 0.9],
        note: { es: 'Kilómetros cúbicos de roca nueva. En negrita, lo que se perdió en 1956.', en: 'Cubic kilometres of new rock. In bold, what was lost in 1956.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 0.2, text: { es: '0,2', en: '0.2' } }, { at: 0.4, text: { es: '0,4', en: '0.4' } }, { at: 0.6, text: { es: '0,6', en: '0.6' } }],
        rows: [
          { name: { es: '1967 {shevchenko20}', en: '1967 {shevchenko20}' }, from: 0, to: 0.239, value: { es: '0,24', en: '0.24' } },
          { name: { es: '1977 {shevchenko20}', en: '1977 {shevchenko20}' }, from: 0, to: 0.359, value: { es: '0,36', en: '0.36' } },
          { name: { es: '1994 {shevchenko20}', en: '1994 {shevchenko20}' }, from: 0, to: 0.419, value: { es: '0,42', en: '0.42' } },
          { name: { es: '2006 {shevchenko20}', en: '2006 {shevchenko20}' }, from: 0, to: 0.522, value: { es: '0,52', en: '0.52' } },
          { name: { es: '2017 {shevchenko20}', en: '2017 {shevchenko20}' }, from: 0, to: 0.591, value: { es: '0,59', en: '0.59' } },
          { name: { es: 'Perdido en 1956 {shevchenko20}', en: 'Lost in 1956 {shevchenko20}' }, from: 0, to: 0.738, value: { es: '0,74', en: '0.74' }, strong: true },
        ],
      }],
    },
    {
      id: 'warning', h: { es: '¿Avisa antes de explotar?', en: 'Does it give warning?' },
      p: [
        { es: 'Antes de la explosión de 2017 hubo señales. Primero, temblores chicos y más gas, al menos 90 días antes. Después, sismos de roca que se rompe, unos 50 días antes. Y la montaña se empezó a hinchar unos 9 días antes {mania21}.', en: 'There were signs before the 2017 explosion. First, small tremors and more gas, at least 90 days ahead. Then, earthquakes from breaking rock, about 50 days ahead. And the mountain began to swell about 9 days ahead {mania21}.' },
        { es: 'Con eso, el servicio sísmico ruso alertó dos días antes {koulakov21}. La explosión del 15 de marzo de 2019 se pronosticó con seis horas y media {girina20}. Son avisos cortos, y sirven sobre todo para desviar aviones.', en: 'With that, the Russian seismic service issued an alert two days ahead {koulakov21}. The explosion of 15 March 2019 was forecast six and a half hours ahead {girina20}. These are short warnings, and are mostly useful for rerouting planes.' },
      ],
    },
    {
      id: 'before', h: { es: 'Antes de 1956', en: 'Before 1956' },
      p: [
        { es: 'Estudiando los cristales de la roca se pudo reconstruir la previa. El magma se venía moviendo desde unos 12 años antes, y estuvo dentro del cono al menos dos meses {ostorero24}. Entre lo primero que se notó arriba y el derrumbe pasaron unos seis meses {martel25}.', en: 'Studying the crystals in the rock made it possible to reconstruct the run-up. The magma had been on the move for about 12 years, and was inside the cone for at least two months {ostorero24}. Between the first thing noticed above and the collapse, about six months passed {martel25}.' },
        { es: 'Está en una zona casi deshabitada. El pueblo más cercano, Kliuchí, queda a unos 40 km {kommersant26}. La recomendación es no acercarse a menos de 10 km {kommersant26}.', en: 'It is in an almost uninhabited area. The nearest town, Klyuchi, is about 40 km away {kommersant26}. The advice is not to go closer than 10 km {kommersant26}.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '22 de octubre de 1955', en: '22 October 1955' }, what: { es: 'Despierta después de unos mil años {martel25}.', en: 'It wakes up after about a thousand years {martel25}.' } },
    { date: { es: '30 de marzo de 1956', en: '30 March 1956' }, what: { es: 'Se cae la ladera este y explota de costado. La nube llega a entre 30 y 40 km {martel25}.', en: 'The east slope falls and it explodes sideways. The cloud reaches 30 to 40 km {martel25}.' } },
    { date: { es: '1956 a 1967', en: '1956 to 1967' }, what: { es: 'Dos domos crecen en el hueco {shevchenko20}.', en: 'Two domes grow in the hollow {shevchenko20}.' } },
    { date: { es: '1977', en: '1977' }, what: { es: 'Primera colada de lava desde el derrumbe {shevchenko20}.', en: 'First lava flow since the collapse {shevchenko20}.' } },
    { date: { es: '20 de diciembre de 2017', en: '20 December 2017' }, what: { es: 'Explosión corta, con ceniza a unos 15 km {koulakov21}.', en: 'Short explosion, with ash at about 15 km {koulakov21}.' } },
    { date: { es: '15 de marzo de 2019', en: '15 March 2019' }, what: { es: 'Ceniza a 15 km. La zona con caída de ceniza mide 210.400 km², casi toda en el mar {girina20}.', en: 'Ash at 15 km. The ashfall area measures 210,400 km², almost all of it at sea {girina20}.' } },
    { date: { es: '19 de mayo de 2026', en: '19 May 2026' }, what: { es: 'Ceniza a entre 10 y 13 km y nubes ardientes al este {kommersant26}.', en: 'Ash at 10 to 13 km and glowing clouds to the east {kommersant26}.' } },
  ],
};
