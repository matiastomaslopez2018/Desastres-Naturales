import type { VolcanoStudyData } from './types';
import { PACAYA_REFS } from './pacayaRefs';

/*
 * Pacaya por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: creció sobre el hueco de su propio derrumbe y la ladera se vuelve a mover cuando se abren bocas nuevas.
 * El bloque está girado: a la izquierda queda el nordeste y a la derecha el sudoeste, la dirección del derrumbe.
 */
export const PACAYA: VolcanoStudyData = {
  num: 342110, dataUrl: '/data/volcano/pacaya', model: 'pacaya', imageDate: '2025-12-29', photoFile: 'photo.jpg', refs: PACAYA_REFS,
  intro: { es: 'Está a 30 km de la Ciudad de Guatemala y es uno de los volcanes más activos de Centroamérica. El cono que se ve hoy es muy joven: creció desde 1961 en el hueco que dejó otro volcán al derrumbarse. En 2010 esa misma ladera se corrió unos 3 metros en dos días y se frenó. Este bloque de 16 × 16 km muestra el terreno medido por satélite, girado: la izquierda es el nordeste y la derecha, el sudoeste. La altura no está exagerada.', en: 'It is 30 km from Guatemala City and one of the most active volcanoes in Central America. The cone you see today is very young: it has grown since 1961 in the hollow left when another volcano collapsed. In 2010 that same slope slid about 3 metres in two days and then stopped. This 16 × 16 km block shows the terrain measured by satellite, turned: left is northeast and right is southwest. The height is not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [7.2, 5.6, 4.6], target: [-0.3, 1.75, 0], fit: 1.2, cut: 8, night: 0, pulse: 0.2, lake: 2.3, plumeKm: 0.5, plume: 0.35, ash: 0, fountKm: 0.05, fount: 0, swell: 0, cold: true, epoch: 2, from: [0, 2.54, 0],
      name: { es: 'Un cono nuevo en un hueco viejo', en: 'A new cone in an old hollow' },
      text: { es: 'El cono oscuro es el Mackenney, de unos 2.550 m {lp18}. Está adentro de una herradura: es la marca del derrumbe de un volcán anterior {creep22}. La línea clara a la derecha es uno de sus bordes. Las manchas negras son coladas de lava. Detrás está el Cerro Grande, cubierto de bosque.', en: 'The dark cone is Mackenney, about 2,550 m high {lp18}. It sits inside a horseshoe: the mark of the collapse of an earlier volcano {creep22}. The pale line on the right is one of its edges. The black patches are lava flows. Behind it is Cerro Grande, covered in forest.' },
    },
    {
      id: 'old', kind: 'inferred', cam: [2.2, 3.6, 10.8], target: [0.3, 1.2, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.2, lake: 1.1, plumeKm: 0.5, plume: 0, ash: 0, fountKm: 0.05, fount: 0, swell: 0, epoch: 0, from: [0, 2.54, 0],
      name: { es: 'El volcán de antes', en: 'The volcano before' },
      text: { es: 'Antes había otro cono, más ancho. No sabemos cuánto medía. El cerro Chino todavía no existía {slip15}. Lo dibujamos siguiendo la ladera sur, que quedó en pie. Todo esto se apoya en el borde de una caldera mucho más grande, la de Amatitlán {creep22}.', en: 'There used to be another, broader cone. We do not know how high it was. Cerro Chino did not exist yet {slip15}. We drew it by following the southern slope, which was left standing. All of this rests on the rim of a much larger caldera, Amatitlán {creep22}.' },
    },
    {
      id: 'collapse', kind: 'schematic', cam: [8.6, 5.4, 5.2], target: [0.8, 1.5, 0], fit: 1.2, cut: 8, night: 0.1, pulse: 0.7, lake: 1.7, plumeKm: 2.4, plume: 0.8, ash: 0.9, fountKm: 0.1, fount: 0, swell: 0, cold: true, epoch: 1, epochFrom: 0, flow: 'ash', flowSet: 'derrumbe', from: [0.1, 1.95, 0],
      name: { es: 'La ladera se viene abajo', en: 'The slope comes down' },
      text: { es: 'Hace entre 600 y 1.600 años se derrumbó la ladera sudoeste {creep22}. Bajaron más de 0,65 km³ de roca y llegaron a más de 25 km {creep22}. Quedó un hueco con forma de herradura, abierto hacia el lado que cayó. El hueco del dibujo es algo más grande que ese volumen, que es un mínimo.', en: 'Between 600 and 1,600 years ago the southwest slope collapsed {creep22}. More than 0.65 km³ of rock came down and travelled over 25 km {creep22}. It left a horseshoe-shaped hollow, open towards the side that fell. The hollow in the drawing is somewhat larger than that volume, which is a minimum.' },
    },
    {
      id: 'grow', kind: 'schematic', cam: [4.4, 3.9, 3.4], target: [0.2, 2.1, 0], fit: 1.15, cut: 8, night: 0.75, pulse: 1, lake: 2.45, plumeKm: 0.8, plume: 0.4, ash: 0.3, fountKm: 0.32, fount: 0.9, swell: 0, epoch: 2, epochFrom: 1, from: [0, 2.54, 0],
      name: { es: 'Un cono hecho en 60 años', en: 'A cone built in 60 years' },
      text: { es: 'En 1961, después de unos 200 años quieto, volvió a salir lava {cryst26}. Las explosiones chicas y seguidas tiran escoria, que cae cerca y levanta el cono. Entre 1961 y 2010 se contaron 249 coladas {map12}. Acá todo pasa en segundos.', en: 'In 1961, after about 200 quiet years, lava came out again {cryst26}. Small, frequent explosions throw out cinders that fall nearby and build the cone. Between 1961 and 2010, 249 lava flows were counted {map12}. Here it all happens in seconds.' },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.6, 0.9, 13.6], target: [0, -0.35, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.8, lake: 2.4, plumeKm: 0.7, plume: 0.4, ash: 0.1, fountKm: 0.06, fount: 0.2, swell: 0, epoch: 2, from: [0, 2.54, 0],
      name: { es: 'Dos paradas antes de salir', en: 'Two stops on the way up' },
      text: { es: 'Los cristales de la lava de 2021 guardan la historia del viaje. El magma paró primero a unos 4 km debajo de la cima y después entre 1 y 2 km {cryst26}. El radar también vio un depósito a unos 4 km, corrido hacia el noroeste {wnuk17}. Acá lo ponemos bajo el cono para que entre en el corte.', en: 'The crystals in the 2021 lava keep a record of the journey. The magma stopped first about 4 km below the summit and then between 1 and 2 km {cryst26}. Radar also saw a reservoir about 4 km down, off to the northwest {wnuk17}. Here we place it below the cone so that it fits in the cut.' },
    },
    {
      id: 'slip', kind: 'schematic', cam: [2.9, 2.7, 5.4], target: [1.0, 1.45, 0], fit: 1.15, cut: 0, night: 0.1, pulse: 1, lake: 2.45, plumeKm: 1.6, plume: 0.8, ash: 0.8, fountKm: 0.12, fount: 0.4, swell: 0, burst: 9, epoch: 2, from: [0, 2.54, 0],
      name: { es: 'La ladera que resbala', en: 'The slope that slides' },
      text: { es: 'La línea clara marca por dónde resbalaría la ladera. El 27 y 28 de mayo de 2010 se corrió unos 3 m hacia abajo y paró {slip15}. Otro cálculo da unos 4 m {pixel17}. Es el mayor movimiento medido en una sola erupción sin que la ladera se cayera {slip15}. La forma del plano es un dibujo: no está medida.', en: 'The pale line marks where the slope would slide. On 27 and 28 May 2010 it moved about 3 m downhill and stopped {slip15}. Another calculation gives about 4 m {pixel17}. It is the largest movement measured in a single eruption without the slope falling {slip15}. The shape of the surface is a drawing: it has not been measured.' },
    },
    {
      id: 'may10', kind: 'schematic', cam: [6.6, 4.9, -7.2], target: [1.0, 1.75, -0.8], fit: 1.2, cut: 8, night: 0.7, pulse: 1, lake: 2.45, plumeKm: 2.8, plume: 0.95, ash: 1, fountKm: 0.4, fount: 0.8, swell: 0, bolts: true, ashfall: 0.25, epoch: 2, flow: 'lava', flowSet: 'lava10', from: [0, 2.54, 0],
      name: { es: '27 de mayo de 2010', en: '27 May 2010' },
      text: { es: 'Fue una explosión mucho más fuerte que las de siempre. La cima se abrió en una zanja de 600 m de largo {slip15}. La lava no salió por la cima sino por abajo, fuera de la herradura, y corrió 5,4 km {insar16}. La vemos desde el sur, con el terreno de ahora.', en: 'It was a much stronger explosion than usual. The summit split open in a trench 600 m long {slip15}. The lava did not come out at the top but lower down, outside the horseshoe, and ran for 5.4 km {insar16}. We see it from the south, on today’s terrain.' },
    },
    {
      id: 'lava21', kind: 'schematic', cam: [5.6, 4.2, 6.6], target: [1.0, 1.75, 0.8], fit: 1.2, cut: 8, night: 0.55, pulse: 1, lake: 2.45, plumeKm: 1.2, plume: 0.6, ash: 0.6, fountKm: 0.1, fount: 0.8, swell: 0, epoch: 2, flow: 'lava', flowSet: 'lava21', from: [0.02, 2.28, 0.62],
      name: { es: '2021: lava entre las casas y el cono', en: '2021: lava between the homes and the cone' },
      text: { es: 'El 20 de marzo de 2021 se abrió una grieta entre el Mackenney y el cerro Chino {ucr25}. La lava avanzó por los campos, cortó un camino y frenó a unos 300 m de El Patrocinio y de El Rodeo {ucr25}. El recorrido está copiado de la foto satelital, a grandes rasgos.', en: 'On 20 March 2021 a crack opened between Mackenney and Cerro Chino {ucr25}. The lava spread over the fields, cut a road and stopped about 300 m from El Patrocinio and El Rodeo {ucr25}. The route is roughly copied from the satellite photo.' },
    },
  ],
  marks: [
    { at: [0, 2.62, 0], side: 'r', kind: 'measured', stages: [0, 3], text: { es: 'Cono Mackenney', en: 'Mackenney cone' } },
    { at: [-2.05, 2.56, -0.1], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cerro Grande', en: 'Cerro Grande' } },
    { at: [-0.1, 2.28, 1.2], side: 'l', kind: 'measured', stages: [0, 7], text: { es: 'Cerro Chino', en: 'Cerro Chino' } },
    { at: [2.0, 1.6, -2.0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Borde del derrumbe', en: 'Edge of the collapse' } },
    { at: [0.9, 2.02, 0.05], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Cono viejo', en: 'Old cone' } },
    { at: [-2.4, 1.9, 0.05], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Cerro Grande', en: 'Cerro Grande' } },
    { at: [-0.55, 2.2, 0.3], side: 'l', kind: 'schematic', stages: [2], text: { es: 'Pared del fondo', en: 'Back wall' } },
    { at: [0.45, 1.02, 0.1], side: 'r', kind: 'inferred', stages: [4], text: { es: 'Magma, 1 a 2 km', en: 'Magma, 1 to 2 km' } },
    { at: [0.7, -1.6, 0.1], side: 'r', kind: 'inferred', stages: [4], text: { es: 'Magma, unos 4 km', en: 'Magma, about 4 km' } },
    { at: [-4.4, 0.35, 0.05], side: 'l', kind: 'schematic', stages: [4], text: { es: 'Relleno de la caldera', en: 'Caldera fill' } },
    { at: [2.0, 1.03, 0.05], side: 'r', kind: 'schematic', stages: [5], text: { es: 'Por acá resbala', en: 'It slides here' } },
    { at: [0.75, 1.92, 0.05], side: 'r', kind: 'inferred', stages: [5], text: { es: 'Ladera que se movió', en: 'Slope that moved' } },
    { at: [1.05, 1.68, -1.2], side: 'r', kind: 'inferred', stages: [6], text: { es: 'Boca de 2010', en: '2010 vent' } },
    { at: [0.02, 2.34, 0.62], side: 'r', kind: 'inferred', stages: [7], text: { es: 'Grieta de 2021', en: '2021 crack' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve de hoy (Copernicus DEM, 30 m, medido antes de la lava de 2021) y la foto (Sentinel-2, 29 de diciembre de 2025).', en: 'Today’s terrain (Copernicus DEM, 30 m, measured before the 2021 lava) and the photo (Sentinel-2, 29 December 2025).' } },
    { kind: 'inferred', text: { es: 'La profundidad de las dos paradas del magma, el movimiento de la ladera en 2010 y la ubicación de las bocas de 2010 y 2021.', en: 'The depth of the two magma stops, the movement of the slope in 2010 and the position of the 2010 and 2021 vents.' } },
    { kind: 'schematic', text: { es: 'El volcán viejo y la herradura vacía, el plano por el que resbala la ladera, la forma del magma, las capas de roca, las nubes y los recorridos de la lava.', en: 'The old volcano and the empty horseshoe, the surface on which the slope slides, the shape of the magma, the rock layers, the clouds and the lava routes.' } },
  ],
  sections: [
    {
      id: 'why', h: { es: 'Por qué se mueve la ladera', en: 'Why the slope moves' },
      p: [
        { es: 'Con radares desde el espacio se siguió la ladera de 2007 a 2020. Lo raro es que no se mueve cuando el volcán está activo por la boca de siempre. Se movió en 2010 y en 2014, cuando el magma se abrió paso por lugares nuevos, a más de 600 m de la cima {creep22}.', en: 'Radars in space followed the slope from 2007 to 2020. The odd thing is that it does not move when the volcano is active through its usual vent. It moved in 2010 and 2014, when the magma forced its way through new places, more than 600 m from the summit {creep22}.' },
        { es: 'Es como un caño: si está abierto, el magma pasa sin empujar. Si tiene que romper la roca, empuja, y la ladera cede. Después siguió bajando de a poco durante años, hasta 2018 {creep22}. Por eso, que se abran bocas nuevas en fila fuera del cono es una señal para prestar atención {creep22}.', en: 'It is like a pipe: if it is open, the magma flows through without pushing. If it has to break the rock, it pushes, and the slope gives way. Afterwards it kept creeping down for years, until 2018 {creep22}. That is why new vents opening in a line away from the cone are a sign to watch {creep22}.' },
      ],
      charts: [{
        title: { es: 'Cuándo se movió la ladera', en: 'When the slope moved' }, domain: [2006, 2022],
        note: { es: 'Los puntos marcan las dos erupciones que la empujaron. Las barras, los años en que siguió bajando despacio.', en: 'The dots mark the two eruptions that pushed it. The bars show the years when it kept creeping down.' },
        ticks: [{ at: 2006, text: { es: '2006', en: '2006' } }, { at: 2010, text: { es: '2010', en: '2010' } }, { at: 2014, text: { es: '2014', en: '2014' } }, { at: 2018, text: { es: '2018', en: '2018' } }, { at: 2022, text: { es: '2022', en: '2022' } }],
        rows: [
          { name: { es: 'Activo, sin moverse {creep22}', en: 'Active, not moving {creep22}' }, from: 2007, to: 2010.3, value: { es: '2007 a 2010', en: '2007 to 2010' } },
          { name: { es: 'Erupción de 2010 {slip15}', en: '2010 eruption {slip15}' }, from: 2010.4, value: { es: 'unos 3 m', en: 'about 3 m' }, strong: true },
          { name: { es: 'Baja despacio {creep22}', en: 'Slow creep {creep22}' }, from: 2010.5, to: 2013.9, value: { es: '2010 a 2013', en: '2010 to 2013' } },
          { name: { es: 'Erupción de 2014 {creep22}', en: '2014 eruption {creep22}' }, from: 2014.1, value: { es: 'se acelera', en: 'it speeds up' }, strong: true },
          { name: { es: 'Baja despacio otra vez {creep22}', en: 'Slow creep again {creep22}' }, from: 2014.3, to: 2018, value: { es: '2014 a 2018', en: '2014 to 2018' } },
          { name: { es: 'Activo otra vez, sin moverse {creep22}', en: 'Active again, not moving {creep22}' }, from: 2018, to: 2020.8, value: { es: '2018 a 2020', en: '2018 to 2020' } },
        ],
      }],
    },
    {
      id: 'night', h: { es: 'La noche de 2010', en: 'The night of 2010' },
      p: [
        { es: 'Las piedras calientes rompieron o dañaron casi 800 casas, y más de 2.500 personas tuvieron que irse {slip15}. Murió Aníbal Archila, un periodista de televisión que cubría la erupción {ap10}. La arena negra llegó hasta la capital y cubrió más de 1.000 km² {slip15}.', en: 'Hot rocks destroyed or damaged nearly 800 homes, and more than 2,500 people had to leave {slip15}. Aníbal Archila, a television journalist covering the eruption, was killed {ap10}. Black sand reached the capital and covered more than 1,000 km² {slip15}.' },
      ],
    },
    {
      id: 'crystals', h: { es: 'Un reloj adentro de los cristales', en: 'A clock inside the crystals' },
      p: [
        { es: 'Un cristal que crece en el magma cambia de composición cuando llega magma nuevo. Ese borde se va borrando con el tiempo, y midiendo cuánto se borró se sabe cuánto pasó. En la lava de 2021 hay dos entradas de magma: una 3 o 4 meses antes de salir y otra solo 15 a 38 días antes {cryst26}.', en: 'A crystal growing in magma changes composition when new magma arrives. That edge fades over time, and measuring how much it has faded tells how long has passed. The 2021 lava records two arrivals of magma: one 3 to 4 months before it came out and another only 15 to 38 days before {cryst26}.' },
        { es: 'El gas también avisó. En los cinco meses previos, el dióxido de azufre subió de unos 2 a unos 30 kg por segundo {gas26}.', en: 'The gas gave a warning too. In the five months before, sulphur dioxide rose from about 2 to about 30 kg per second {gas26}.' },
      ],
    },
    {
      id: 'small', h: { es: 'Lo que hace casi siempre', en: 'What it does most of the time' },
      p: [
        { es: 'El Pacaya suele tener explosiones chicas, de burbujas de gas que revientan en la boca. En 2013 se registraron más de 80.000 en diez días {lp18}. Nacen muy arriba, a menos de 240 m de la cima {lp18}.', en: 'Pacaya usually has small explosions, from gas bubbles bursting at the vent. In 2013 more than 80,000 were recorded in ten days {lp18}. They start very high up, less than 240 m below the summit {lp18}.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'En diciembre de 2026 está tranquilo: larga un poco de vapor y gases, sin explosiones ni temblores que las acompañen {conred26}. Aun así, la CONRED pide no subir al cráter Mackenney {conred26}. Antes de ir, mirá el boletín oficial del día.', en: 'In December 2026 it is quiet: it gives off a little steam and gas, without explosions or the tremors that go with them {conred26}. Even so, CONRED asks people not to climb to the Mackenney crater {conred26}. Before going, check the official bulletin of the day.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace 600 a 1.600 años', en: '600 to 1,600 years ago' }, what: { es: 'Se derrumba la ladera sudoeste del volcán viejo {creep22}.', en: 'The southwest slope of the old volcano collapses {creep22}.' } },
    { date: { es: '1961', en: '1961' }, what: { es: 'Despierta después de unos 200 años y empieza a crecer el cono Mackenney {cryst26}.', en: 'It wakes after about 200 years and the Mackenney cone begins to grow {cryst26}.' } },
    { date: { es: '27 y 28 de mayo de 2010', en: '27 and 28 May 2010' }, what: { es: 'Explosión fuerte, lava de 5,4 km y la ladera se corre unos 3 m {slip15,insar16}.', en: 'Strong explosion, a 5.4 km lava flow and the slope slides about 3 m {slip15,insar16}.' } },
    { date: { es: 'Enero a marzo de 2014', en: 'January to March 2014' }, what: { es: 'Lava de más de 4 km, y la ladera se acelera otra vez {creep22}.', en: 'Lava flows more than 4 km long, and the slope speeds up again {creep22}.' } },
    { date: { es: 'Febrero a mayo de 2021', en: 'February to May 2021' }, what: { es: 'Lava cerca de El Patrocinio y El Rodeo, y la ceniza cierra el aeropuerto de la capital {ucr25,cryst26}.', en: 'Lava near El Patrocinio and El Rodeo, and ash closes the capital’s airport {ucr25,cryst26}.' } },
    { date: { es: 'Diciembre de 2026', en: 'December 2026' }, what: { es: 'Solo vapor y gases {conred26}.', en: 'Only steam and gas {conred26}.' } },
  ],
};
