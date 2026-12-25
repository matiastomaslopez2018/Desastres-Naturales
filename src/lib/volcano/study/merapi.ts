import type { VolcanoStudyData } from './types';
import { MERAPI_REFS } from './merapiRefs';

/*
 * Merapi por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: casi siempre empuja un domo que se desmorona de a poco; en 2010 el magma subió cien veces más rápido y la cumbre explotó.
 */
const top: [number, number, number] = [0, 2.8, 0], pit: [number, number, number] = [0, 2.7, 0], old: [number, number, number] = [0, 2.9, 0.05];

export const MERAPI: VolcanoStudyData = {
  num: 263250, dataUrl: '/data/volcano/merapi', model: 'merapi', imageDate: '2026-08-05', refs: MERAPI_REFS,
  intro: {
    es: 'Es el volcán que más seguido entra en erupción en Indonesia, un país lleno de volcanes. Empuja lava tan espesa que se amontona en la cima como un tapón y después se desmorona. Casi siempre es así, de a poco. En 2010 no. Este bloque de 16 × 16 km no exagera la altura.',
    en: 'It is the volcano that erupts most often in Indonesia, a country full of volcanoes. It pushes out lava so thick that it piles up on the summit like a plug and then crumbles. It nearly always works like that, little by little. In 2010 it did not. This 16 × 16 km block does not exaggerate the height.',
  },
  stages: [
    {
      id: 'today', kind: 'schematic', cam: [-1.9, 4.9, -4.1], target: [0.1, 2.45, 0.1], fit: 1.1, cut: 8, night: 0, pulse: 0.15, lake: 2.79, plumeKm: 0.6, plume: 0.35, ash: 0, fountKm: 0.03, fount: 0, swell: 0, epoch: 2, from: top,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Vista desde el sur. La cima tiene un cráter con forma de herradura, abierto hacia el sudeste {kelfoun21,gremion22}. Lo abrió la erupción de 2010 {darmawan18}. En el medio hay un domo: un montón de lava espesa y fría por fuera. La ladera es real; el cráter y el domo están dibujados con medidas publicadas.',
        en: 'View from the south. The summit has a horseshoe-shaped crater, open to the southeast {kelfoun21,gremion22}. The 2010 eruption opened it {darmawan18}. In the middle there is a dome: a heap of thick lava, cold on the outside. The slope is real; the crater and the dome are drawn from published sizes.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [3.4, -1.2, 30], target: [0.4, -4.9, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.2, lake: 2.79, plumeKm: 0.6, plume: 0.35, ash: 0, fountKm: 0.03, fount: 0, swell: 0.02, epoch: 2, from: top,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'Con 46 aparatos que miden temblores se hizo algo parecido a una tomografía {wid18}. Mostró el depósito principal de magma entre 10 y 20 km bajo el nivel del mar {wid18}. Acá se ve solo el techo. En los primeros 4 km casi no hay magma guardado: hay roca rota con agua y gas {wid18}. Las capas claras son calizas {wid18}.',
        en: 'With 46 instruments that record tremors, scientists made something like a CT scan {wid18}. It showed the main magma reservoir between 10 and 20 km below sea level {wid18}. Only its roof is seen here. In the first 4 km there is almost no stored magma: there is broken rock with water and gas {wid18}. The pale layers are limestone {wid18}.',
      },
    },
    {
      id: 'usual', kind: 'schematic', cam: [5.0, 5.6, -5.4], target: [0.9, 2.0, -0.6], fit: 1.1, cut: 8, night: 0.6, pulse: 0.8, lake: 2.88, plumeKm: 0.9, plume: 0.4, ash: 0.3, fountKm: 0.03, fount: 0, swell: 0, epoch: 0, flow: 'ash', flowSet: 'domo', flowKm: 3.2, from: old,
      name: { es: 'Lo de siempre', en: 'The usual' },
      text: {
        es: 'Antes de 2010. El domo crece y sus bordes se caen. Los pedazos se rompen y forman una nube de roca caliente, ceniza y gas que baja pegada al suelo {preece16}. Eso pasa seguido: una erupción chica más o menos cada 6 años {wid18}. Los científicos llaman a este tipo de derrumbe «tipo Merapi» {darmawan22}.',
        en: 'Before 2010. The dome grows and its edges fall off. The pieces break up and form a cloud of hot rock, ash and gas that runs down along the ground {preece16}. This happens often: a small eruption roughly every 6 years {wid18}. Scientists call this kind of collapse “Merapi-type” {darmawan22}.',
      },
    },
    {
      id: 'blast', kind: 'schematic', cam: [-3.4, 6.2, -9.2], target: [-0.2, 2.2, -1.4], fit: 1.15, cut: 8, night: 0.35, pulse: 1, lake: 2.75, plumeKm: 4, plume: 0.85, ash: 1, fountKm: 0.25, fount: 0.2, swell: 0, epoch: 0.35, flow: 'ash', flowSet: 'sur', flowKm: 6.4, from: [0, 2.78, 0],
      name: { es: '26 de octubre de 2010', en: '26 October 2010' },
      text: {
        es: 'Esta vez el magma subió rápido y chocó con un tapón de lava vieja y fría. La presión se juntó abajo hasta que explotó {preece16}. La explosión salió hacia el sur y llegó a 6,8 km de la cima {lerner22}. Murieron 35 personas que no se habían ido de sus casas {lerner22}.',
        en: 'This time the magma rose fast and ran into a plug of old, cold lava. Pressure built up beneath it until it exploded {preece16}. The blast went south and reached 6.8 km from the summit {lerner22}. It killed 35 people who had not left their homes {lerner22}.',
      },
    },
    {
      id: 'nov5', kind: 'schematic', cam: [-6.2, 8.8, -13.5], target: [-0.4, 3.2, -1.6], fit: 1.15, cut: 8, night: 0.85, pulse: 1, lake: 2.7, plumeKm: 9, plume: 1, ash: 1, fountKm: 0.6, fount: 0.6, swell: 0, epoch: 1, epochFrom: 0, flow: 'ash', flowSet: 'sur', bolts: true, from: pit,
      name: { es: '5 de noviembre: la peor noche', en: '5 November: the worst night' },
      text: {
        es: 'Pasada la medianoche, el domo nuevo explotó y se derrumbó con parte de la cima {preece16}. Las nubes ardientes corrieron 16 km hacia el sur, más del doble que en 2006 {preece16}. En Bronggang, a 13,5 km, murieron 54 personas mientras evacuaban {lerner22}. Quedó un cráter de 200 m de profundidad {darmawan18}.',
        en: 'Just after midnight the new dome exploded and collapsed along with part of the summit {preece16}. The searing clouds ran 16 km south, more than twice as far as in 2006 {preece16}. In Bronggang, 13.5 km away, 54 people died while evacuating {lerner22}. It left a crater 200 m deep {darmawan18}.',
      },
    },
    {
      id: 'regrow', kind: 'schematic', cam: [-1.5, 4.5, -3.1], target: [0.05, 2.65, 0.05], fit: 1.1, cut: 8, night: 0.7, pulse: 1, lake: 2.79, plumeKm: 1.6, plume: 0.6, ash: 0.5, fountKm: 0.05, fount: 0, swell: 0, epoch: 2, epochFrom: 1, from: top,
      name: { es: 'Un domo en medio día', en: 'A dome in half a day' },
      text: {
        es: 'El 6 de noviembre salió lava a 35 m³ por segundo. En menos de 12 horas armó un domo de 1,5 millones de m³ {preece16}. Es como llenar 600 piletas olímpicas. Después paró. En 2018 empezó otro domo, que creció muy despacio y se desmoronó de a poco {kelfoun21}. El modelo muestra uno solo.',
        en: 'On 6 November lava came out at 35 m³ per second. In less than 12 hours it built a dome of 1.5 million m³ {preece16}. That is like filling 600 Olympic pools. Then it stopped. Another dome began in 2018, which grew very slowly and crumbled little by little {kelfoun21}. The model shows only one.',
      },
    },
    {
      id: 'rain', kind: 'schematic', cam: [5.6, 8.2, -11.4], target: [0.6, 1.6, -1.6], fit: 1.15, cut: 8, night: 0.25, pulse: 0.1, lake: 2.79, plumeKm: 0.5, plume: 0.3, ash: 0, fountKm: 0.03, fount: 0, swell: 0, epoch: 2, ashfall: 0.45, flow: 'mud', flowSet: 'lluvia', from: top,
      name: { es: 'Después llueve', en: 'Then it rains' },
      text: {
        es: 'La erupción termina y el peligro sigue. La lluvia se lleva la ceniza y las piedras sueltas y arma ríos de barro. Después de 2010 hubo muchísimos {belizal13}. Llegaron a zonas bajas donde no pasaba algo así desde hacía casi 40 años {belizal13}. Los recorridos salen del relieve del modelo.',
        en: 'The eruption ends and the danger goes on. Rain carries off the ash and loose rocks and makes rivers of mud. After 2010 there were a great many {belizal13}. They reached low areas where nothing like it had happened for almost 40 years {belizal13}. The paths come from the relief of the model.',
      },
    },
  ],
  marks: [
    { at: [0.0, 2.82, -0.05], side: 'l', kind: 'schematic', stages: [0, 5], text: { es: 'Domo', en: 'Dome' } },
    { at: [-0.32, 2.45, -0.75], side: 'r', kind: 'schematic', stages: [0], text: { es: 'Abertura de 2010', en: '2010 opening' } },
    { at: [1.0, 1.6, 0.05], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Agua y gas en roca rota', en: 'Water and gas in broken rock' } },
    { at: [-3.6, -4.0, 0.05], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Calizas', en: 'Limestone' } },
    { at: [2.6, -11.2, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Techo del depósito', en: 'Roof of the reservoir' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve de las laderas (modelo Copernicus de 30 m) y la imagen satelital (Sentinel-2, agosto de 2026).',
      en: 'The relief of the slopes (Copernicus 30 m model) and the satellite image (Sentinel-2, August 2026).' } },
    { kind: 'inferred', text: {
      es: 'El depósito de magma, la zona con agua y gas y la profundidad de las calizas, según los temblores y las rocas {wid18}.',
      en: 'The magma reservoir, the zone with water and gas and the depth of the limestone, from tremors and rocks {wid18}.' } },
    { kind: 'schematic', text: {
      es: 'El relieve gratuito no trae el cráter de 2010. Se talló con medidas publicadas: unos 500 m de ancho {gremion22}, 200 m de profundidad y 146 m de pared al nordeste, con el domo adentro {darmawan18}. También son dibujo la forma del magma y los recorridos de las nubes y del barro. No es un mapa de peligro: los oficiales son los del BPPTKG, de Indonesia.',
      en: 'The free relief data do not include the 2010 crater. It was carved from published sizes: about 500 m wide {gremion22}, 200 m deep and with a 146 m wall to the northeast, with the dome inside {darmawan18}. The shape of the magma and the paths of the clouds and the mud are also drawings. This is not a hazard map: the official ones are those of BPPTKG, in Indonesia.' } },
  ],
  sections: [
    { id: 'speed', h: { es: 'Por qué 2010 fue distinto', en: 'Why 2010 was different' }, p: [
      { es: 'La clave fue la velocidad. Cuando el magma sube despacio, el gas se escapa por el camino y la lava sale tranquila. En 2010 subió rápido, desde más de 8 km de profundidad, y con el gas todavía adentro {wid18}. La lava salió cien veces más rápido que en las erupciones anteriores {wid18}.',
        en: 'The key was speed. When magma rises slowly, the gas escapes on the way and the lava comes out quietly. In 2010 it rose fast, from more than 8 km down, with the gas still inside {wid18}. The lava came out a hundred times faster than in the previous eruptions {wid18}.' },
      { es: 'Fue la erupción más grande del Merapi desde 1872 {preece16}. Una así ocurre cerca de una vez por siglo {wid18}.',
        en: 'It was the largest eruption of Merapi since 1872 {preece16}. One like it happens about once a century {wid18}.' },
    ], charts: [{
      title: { es: 'Hasta dónde llegaron', en: 'How far they reached' },
      note: { es: 'Distancia desde la cima, en km. El derrumbe chico es un cálculo por computadora hecho en 2018.', en: 'Distance from the summit, in km. The small collapse is a computer calculation made in 2018.' },
      domain: [0, 36], ticks: [0, 10, 20, 30].map((at) => ({ at, text: { es: `${at} km`, en: `${at} km` } })),
      rows: [
        { name: { es: 'Derrumbe de una parte del domo {darmawan18}', en: 'Collapse of part of the dome {darmawan18}' }, from: 0, to: 4, value: { es: 'hasta 4 km', en: 'up to 4 km' } },
        { name: { es: '26 de octubre de 2010 {lerner22}', en: '26 October 2010 {lerner22}' }, from: 0, to: 6.8, value: { es: '6,8 km', en: '6.8 km' } },
        { name: { es: '5 de noviembre de 2010 {preece16}', en: '5 November 2010 {preece16}' }, from: 0, to: 16, value: { es: '16 km', en: '16 km' }, strong: true },
        { name: { es: 'Distancia a Yogyakarta, 3 millones de personas {darmawan18}', en: 'Distance to Yogyakarta, 3 million people {darmawan18}' }, from: 29.6, to: 30.4, value: { es: '30 km', en: '30 km' } },
      ] }] },
    { id: 'evac', h: { es: 'Irse a tiempo', en: 'Leaving in time' }, p: [
      { es: 'Unas 400.000 personas fueron a refugios antes de lo peor {lerner22}. Eso salvó muchísimas vidas. La zona de peligro se agrandó a 20 km alrededor de la cima {chasanah22}, pero en los pueblos más lejanos muchos seguían en su casa {lerner22}.',
        en: 'About 400,000 people went to shelters before the worst came {lerner22}. That saved a great many lives. The danger zone was widened to 20 km around the summit {chasanah22}, but in the more distant villages many were still at home {lerner22}.' },
      { es: 'En Bronggang la nube ya venía lenta y poco densa, y no volteó las casas. Mató por el calor {lerner22}. De 59 personas que quedaron adentro sobrevivieron 5 {lerner22}. La nube tenía entre 240 y 320 °C {trolese18}. Una pared no alcanza: hay que estar lejos antes.',
        en: 'In Bronggang the cloud was already slow and thin, and did not knock the houses down. It killed with heat {lerner22}. Of 59 people caught in it, 5 survived {lerner22}. The cloud was between 240 and 320 °C {trolese18}. A wall is not enough: you have to be far away beforehand.' },
      { es: 'Entre la mitad y el 70 % de los evacuados volvió en algún momento a la zona de peligro, a pesar de la orden de evacuar {chasanah22}. En 2020, muchos volvían de día a trabajar el campo y dormían en el refugio {chasanah22}.',
        en: 'Between half and 70 % of the evacuees went back into the danger zone at some point, despite the evacuation orders {chasanah22}. In 2020, many went back by day to work the land and slept in the shelter {chasanah22}.' },
    ] },
    { id: 'weak', h: { es: 'Un domo que se pudre por dentro', en: 'A dome that rots from within' }, p: [
      { es: 'Los gases ácidos ablandan la roca. Con drones se vio una franja blanda con forma de herradura en el domo, que quedó tapada por lava nueva en 2018 {darmawan22}. El domo nuevo se fue cayendo justo por ahí {darmawan22}. Lo que no se ve desde afuera puede decidir por dónde se rompe.',
        en: 'Acid gases soften the rock. Drones showed a soft, horseshoe-shaped band in the dome, which was covered by new lava in 2018 {darmawan22}. The new dome kept falling along exactly that line {darmawan22}. What cannot be seen from outside may decide where it breaks.' },
      { es: 'Una lluvia fuerte también puede aflojarlo {darmawan18}. Entre 2012 y 2014 hubo seis explosiones de vapor que lo agrietaron {darmawan18}.',
        en: 'Heavy rain can loosen it as well {darmawan18}. Between 2012 and 2014 six steam explosions cracked it {darmawan18}.' },
    ] },
    { id: 'do', h: { es: 'Qué hacer', en: 'What to do' }, p: [
      { es: 'Si vivís o viajás cerca: mirá en el mapa oficial qué valles son peligrosos y salí apenas lo pidan, aunque el volcán parezca tranquilo. No vuelvas hasta que lo autoricen. En los meses siguientes, si llueve fuerte arriba, alejate de los ríos que bajan del volcán: el barro sale del cauce {belizal13}.',
        en: 'If you live or travel nearby: check on the official map which valleys are dangerous and leave as soon as you are asked to, even if the volcano looks quiet. Do not go back until it is allowed. In the following months, if it rains hard higher up, keep away from the rivers that come down from the volcano: the mud spills out of the channel {belizal13}.' },
    ] },
  ],
  eruptions: [
    { date: { es: '1872', en: '1872' }, what: { es: 'La última tan grande como la de 2010, o más {preece16}.', en: 'The last one as large as that of 2010, or larger {preece16}.' } },
    { date: { es: 'Siglo XX', en: '20th century' }, what: { es: 'Desde 1900 hasta 2018 se contaron 22 erupciones, casi todas con domos que crecen y se derrumban {wid18}.', en: 'From 1900 to 2018 there were 22 eruptions, nearly all with domes that grow and collapse {wid18}.' } },
    { date: { es: '2006', en: '2006' }, what: { es: 'Domo y nubes ardientes que llegaron a menos de la mitad de la distancia de 2010 {preece16}.', en: 'A dome and searing clouds that reached less than half the distance of 2010 {preece16}.' } },
    { date: { es: 'Octubre y noviembre de 2010', en: 'October and November 2010' }, what: { es: 'La más grande en más de un siglo {preece16}.', en: 'The largest in more than a century {preece16}.' } },
    { date: { es: '2012 a 2014', en: '2012 to 2014' }, what: { es: 'Seis explosiones de vapor {darmawan18}.', en: 'Six steam explosions {darmawan18}.' } },
    { date: { es: 'Agosto de 2018 a fines de 2019', en: 'August 2018 to late 2019' }, what: { es: 'Un domo nuevo, chico, que se desmorona todos los días {kelfoun21,gremion22}.', en: 'A new, small dome that crumbles every day {kelfoun21,gremion22}.' } },
    { date: { es: 'Desde 2020', en: 'Since 2020' }, what: { es: 'Nueva alerta: se dispuso evacuar 12 pueblos a menos de 5 km. En 2021 el peligro oficial llegaba a 5 km hacia el sur y el sudoeste {chasanah22}.', en: 'A new alert: 12 villages within 5 km were told to evacuate. In 2021 the official danger reached 5 km to the south and southwest {chasanah22}.' } },
  ],
};
