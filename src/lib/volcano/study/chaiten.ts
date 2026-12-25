import type { VolcanoStudyData } from './types';
import { CHAITEN_REFS } from './chaitenRefs';

/*
 * Chaitén por dentro: un domo de riolita en una caldera chica. Cada dato lleva su cita entre llaves.
 * Las profundidades de los trabajos se cuentan desde la superficie; en el modelo, y = 1,1 − profundidad.
 * El centro del bloque es el de la caldera. El relieve anterior a 2008 es de SRTM (ver scripts/volcano-block.ts).
 */
export const CHAITEN: VolcanoStudyData = {
  num: 358041, dataUrl: '/data/volcano/chaiten', model: 'chaiten', imageDate: '2023-02-17', refs: CHAITEN_REFS,
  intro: {
    es: 'El Chaitén no tiene cono: es un pozo de unos 3 km de ancho con una montaña de lava adentro. Casi toda esa montaña nació entre 2008 y 2009. Este bloque de 16 × 16 km usa su relieve real de antes y de después, sin exagerar la altura. Abrilo y seguí al magma en las cuatro horas que tardó en subir.',
    en: 'Chaitén has no cone: it is a pit about 3 km wide with a mountain of lava inside. Almost all of that mountain was born between 2008 and 2009. This 16 × 16 km block uses its real relief from before and after, with no vertical exaggeration. Open it and follow the magma through the four hours it took to rise.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [2.6, 4.5, 6.6], target: [0, 0.55, 0], cut: 8, night: 0, pulse: 0.05, lake: 0.3, plumeKm: 0.35, plume: 0.12, ash: 0, fountKm: 0.03, fount: 0, swell: 0, grow: 1,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el norte. El anillo es el borde de la caldera, un hundimiento de 2,5 a 3 km de diámetro {pallister13,bernstein13}. Lo rosado y gris del medio es un domo: lava tan espesa que no corrió, se apiló sobre la boca. El relieve y la foto satelital son datos medidos.',
        en: 'You are looking from the north. The ring is the rim of the caldera, a collapse 2.5 to 3 km across {pallister13,bernstein13}. The pink and grey mass in the middle is a dome: lava so thick that it did not run but piled up over the vent. The relief and the satellite photo are measured data.',
      },
    },
    {
      id: 'before', kind: 'measured', cam: [1.7, 3.1, 4.1], target: [0, 0.6, -0.1], cut: 8, night: 0, pulse: 0, lake: -3.95, plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0, grow: 0,
      name: { es: 'Antes de 2008', en: 'Before 2008' },
      text: {
        es: 'El mismo lugar en febrero de 2000, medido por radar desde el transbordador espacial. Había un domo más bajo y viejo, de unos 0,5 km³ {pallister13}. Se lo creía dormido hacía miles de años y no tenía instrumentos: la estación sísmica más cercana estaba a unos 300 km {major13}. El color del suelo es un dibujo; la forma es medida.',
        en: 'The same place in February 2000, measured by radar from the space shuttle. There was a lower, older dome of about 0.5 km³ {pallister13}. It was thought to have slept for thousands of years and had no instruments: the nearest seismic station was about 300 km away {major13}. The ground colour is drawn; the shape is measured.',
      },
    },
    {
      id: 'deep', kind: 'inferred', cam: [1.6, -2.2, 23.5], target: [-0.5, -5.5, 0], fit: 1.1, cut: 0, night: 0, pulse: 0.1, lake: -3.95, plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0.02, grow: 0,
      name: { es: 'De dónde vino', en: 'Where it came from' },
      text: {
        es: 'El magma estaba guardado entre unos 5 y 10 km de profundidad, a unos 800 °C {pallister13}. Los satélites vieron hundirse el terreno durante la erupción, y eso apunta a una lámina inclinada que sigue una falla y baja hacia el Michinmahuida, el volcán vecino del este {major13,wicks11}. La profundidad y la inclinación son deducidas; los bordes son un dibujo.',
        en: 'The magma was stored between about 5 and 10 km deep, at about 800 °C {pallister13}. Satellites saw the ground sink during the eruption, which points to a tilted sheet that follows a fault and dips toward Michinmahuida, the neighbouring volcano to the east {major13,wicks11}. The depth and tilt are inferred; the edges are drawn.',
      },
    },
    {
      id: 'ascent', kind: 'inferred', cam: [1.4, 0.4, 11.5], target: [-0.35, -1.5, 0], cut: 0, night: 0, pulse: 0.75, lake: 0.72, lakeFrom: -3.95, plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0, grow: 0,
      name: { es: 'Cuatro horas', en: 'Four hours' },
      text: {
        es: 'La roca se abrió en una grieta casi vertical y el magma subió más de 5 km en unas cuatro horas, a cerca de medio metro por segundo {castro09,pallister13,wicks11}. Es rapidísimo para una riolita, el magma más viscoso que hay. En el pueblo sintieron temblores apenas un día antes de que cayera ceniza {castro09}. Acá las cuatro horas pasan en nueve segundos.',
        en: 'The rock opened along a nearly vertical crack and the magma rose more than 5 km in about four hours, at close to half a metre per second {castro09,pallister13,wicks11}. That is extremely fast for rhyolite, the most viscous magma there is. People in the town felt tremors only a day before ash began to fall {castro09}. Here the four hours go by in nine seconds.',
      },
    },
    {
      id: 'plinian', kind: 'measured', cam: [13, 15.5, 43], target: [-2.2, 8.6, 0], fit: 1.1, cut: 8, night: 0, pulse: 1, lake: 0.72, plumeKm: 19, plume: 1, ash: 1, fountKm: 0.3, fount: 0, swell: 0, grow: 0, ashfall: 0.55,
      name: { es: 'La explosión', en: 'The explosion' },
      text: {
        es: 'Desde el 2 de mayo de 2008, tres grandes explosiones, los días 2, 6 y 8, levantaron columnas de ceniza de unos 20 km {major13}. El viento las llevó al este: cruzaron la Argentina hasta el Atlántico {major13}. La altura de la columna está a escala con el volcán, que es el relieve chico de abajo.',
        en: 'From 2 May 2008, three large explosions, on the 2nd, 6th and 8th, raised ash columns of about 20 km {major13}. The wind carried them east, across Argentina to the Atlantic {major13}. The height of the column is to scale with the volcano, which is the small relief below.',
      },
    },
    {
      id: 'river', kind: 'schematic', cam: [5.3, 6.0, -12.6], target: [1.8, 0, -4.5], fit: 1, cut: 8, night: 0, pulse: 0.3, lake: 0.72, plumeKm: 2.8, plume: 0.6, ash: 0.7, fountKm: 0.03, fount: 0, swell: 0, grow: 0.12, ashfall: 0.9, flow: 'mud',
      name: { es: 'La lluvia y el río', en: 'Rain and the river' },
      text: {
        es: 'Ahora mirás desde el sur, del lado del pueblo. El 11 y 12 de mayo llovieron unos 20 mm sobre la ceniza fresca. Alcanzó para que el río Chaitén bajara cargado de barro. En pocos días levantó su lecho hasta 7 m y se abrió un cauce nuevo por el medio del pueblo {pierson13}. El recorrido sale del relieve real; el ancho y la velocidad son un dibujo.',
        en: 'You are now looking from the south, the town side. On 11 and 12 May about 20 mm of rain fell on the fresh ash. That was enough for the Chaitén River to run thick with mud. Within days it raised its bed by up to 7 m and cut a new channel through the middle of the town {pierson13}. The path comes from the real relief; the width and speed are drawn.',
      },
    },
    {
      id: 'dome', kind: 'inferred', cam: [1.1, 2.0, 5.2], target: [0, 0.55, 0], cut: 0, night: 0.35, pulse: 0.8, lake: 0.74, plumeKm: 1.4, plume: 0.45, ash: 0.25, fountKm: 0.03, fount: 0, swell: 0, grow: 0.86, growFrom: 0, ashfall: 0.7,
      name: { es: 'Crece el domo', en: 'The dome grows' },
      text: {
        es: 'Con menos gas, la misma riolita dejó de explotar y empezó a salir como lava. En las dos primeras semanas brotaron 66 m³ por segundo, una pileta olímpica cada 40 segundos, uno de los ritmos más altos medidos para este tipo de lava {pallister13}. En cuatro meses tapó casi todo el domo viejo. El relieve inicial y el final son medidos; los pasos del medio y el interior, un dibujo.',
        en: 'With less gas, the same rhyolite stopped exploding and began to come out as lava. In the first two weeks 66 m³ poured out per second, an Olympic pool every 40 seconds, one of the highest rates measured for this kind of lava {pallister13}. In four months it buried most of the old dome. The initial and final relief are measured; the steps in between and the interior are drawn.',
      },
    },
    {
      id: 'collapse', kind: 'schematic', cam: [4.3, 3.0, -7.0], target: [0.95, 0.45, -1.7], fit: 1, cut: 8, night: 0, pulse: 0.5, lake: 0.74, plumeKm: 1.8, plume: 0.5, ash: 0.35, fountKm: 0.03, fount: 0, swell: 0, grow: 0.9, spine: 1, ashfall: 0.45, flow: 'ash', flowKm: 6.4,
      name: { es: 'Se derrumba', en: 'It collapses' },
      text: {
        es: 'Desde octubre de 2008 la lava ya casi sólida salió como una espina, empujada desde abajo. El 19 de febrero de 2009 se desplomó cerca del 10 % del domo y una nube ardiente de bloques y ceniza bajó por el valle hasta 3 km antes del pueblo {pallister13,pdc13}. El recorrido es de unos 6 km {pdc13}; el tamaño de la espina y de la nube son un dibujo.',
        en: 'From October 2008 the lava, now almost solid, came out as a spine pushed from below. On 19 February 2009 about 10 % of the dome collapsed, and a searing cloud of blocks and ash ran down the valley to within 3 km of the town {pallister13,pdc13}. The path is about 6 km long {pdc13}; the size of the spine and of the cloud is drawn.',
      },
    },
  ],
  marks: [
    { at: [-0.2, 1.1, 0.27], side: 'r', kind: 'measured', stages: [0], text: { es: 'Domo de 2008-2009', en: '2008-2009 dome' } },
    { at: [-1.38, 0.87, 0], side: 'l', kind: 'measured', stages: [0, 1], text: { es: 'Borde de la caldera', en: 'Caldera rim' } },
    { at: [0, 0.92, -0.4], side: 'r', kind: 'measured', stages: [1], text: { es: 'Domo viejo', en: 'Old dome' } },
    { at: [-2.4, -5.7, 0.4], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Reservorio · 5 a 10 km', en: 'Reservoir · 5 to 10 km' } },
    { at: [-6.6, -10.1, 0.2], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Baja hacia el Michinmahuida', en: 'Dips toward Michinmahuida' } },
    { at: [4.3, -3.4, 0], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Granodiorita y esquisto', en: 'Granodiorite and schist' } },
    { at: [-0.45, -2.3, 0.1], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Dique: una grieta que se abre', en: 'Dike: a crack opening' } },
    { at: [-1.2, -0.1, 0], side: 'l', kind: 'schematic', stages: [3, 6], text: { es: 'Falla del borde', en: 'Rim fault' } },
    { at: [0.55, 0.2, 0], side: 'r', kind: 'schematic', stages: [6], text: { es: 'Relleno del colapso', en: 'Collapse fill' } },
    { at: [0.35, 0.86, 0], side: 'r', kind: 'inferred', stages: [6], text: { es: 'Lava nueva', en: 'New lava' } },
    { at: [-3.2, 17.5, 0], side: 'l', kind: 'measured', stages: [4], text: { es: 'Unos 20 km de altura', en: 'About 20 km high' } },
    { at: [0, 1.0, 0], side: 'l', kind: 'schematic', stages: [7], text: { es: 'Espina de lava', en: 'Lava spine' } },
    // El pueblo queda 1 km afuera del bloque: el rótulo va donde el río cruza el borde.
    { at: [3.68, 0.06, -8], side: 'r', kind: 'measured', stages: [5, 7], text: { es: 'Hacia el pueblo de Chaitén', en: 'To Chaitén town' } },
    { at: [1.35, 0.42, -2.6], side: 'l', kind: 'measured', stages: [7], text: { es: 'Camino de la nube ardiente', en: 'Path of the searing cloud' } },
    { at: [2.2, 0.25, -4.3], side: 'l', kind: 'measured', stages: [5], text: { es: 'Río Chaitén', en: 'Chaitén River' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve de hoy (modelo Copernicus de 30 m), el de febrero de 2000 (misión SRTM de la NASA) y la imagen satelital (Sentinel-2). La altura de las columnas, las fechas y los ritmos de lava salen de observaciones publicadas.',
      en: 'Today’s relief (Copernicus 30 m model), that of February 2000 (NASA SRTM mission) and the satellite image (Sentinel-2). Column heights, dates and lava rates come from published observations.' } },
    { kind: 'inferred', text: {
      es: 'La profundidad, la temperatura y la inclinación del reservorio, la grieta por la que subió el magma y su velocidad. Se deducen de cristales, sismos y movimientos del suelo: nadie los vio directamente.',
      en: 'The depth, temperature and tilt of the reservoir, the crack the magma rose through, and its speed. They are deduced from crystals, earthquakes and ground movement: nobody has seen them directly.' } },
    { kind: 'schematic', text: {
      es: 'Los bordes del reservorio, el relleno de la caldera, las fallas, el interior del domo, los pasos intermedios de su crecimiento, la espina, la ceniza sobre el suelo y el ancho de los flujos. El conducto está ensanchado. La foto es de 2023: en las etapas anteriores el color de la caldera está pintado y el bosque de alrededor aparece como quedó después.',
      en: 'The edges of the reservoir, the caldera fill, the faults, the inside of the dome, the intermediate steps of its growth, the spine, the ash on the ground and the width of the flows. The conduit is widened. The photo is from 2023: in earlier stages the caldera colour is painted, and the surrounding forest looks as it was left afterwards.' } },
  ],
  sections: [
    { id: 'what', h: { es: 'Qué clase de volcán es', en: 'What kind of volcano it is' }, p: [
      { es: 'Una caldera se forma cuando sale mucho magma de golpe y el techo se hunde. La del Chaitén se abrió hace entre 9.000 y 10.000 años {pallister13}. Después, lava muy espesa se apiló en el fondo y armó el domo viejo. Su obsidiana ya se usaba para hacer herramientas hace 5.600 años, y apareció a cientos de kilómetros {major13}.',
        en: 'A caldera forms when a lot of magma leaves at once and the roof sinks. Chaitén’s opened between 9,000 and 10,000 years ago {pallister13}. Very thick lava then piled up on the floor and built the old dome. Its obsidian was already being made into tools 5,600 years ago, and has turned up hundreds of kilometres away {major13}.' },
      { es: 'Su magma es riolita, con un 75 % de sílice {pallister13}. La sílice forma cadenas que traban el flujo, y por eso atrapa el gas y suele explotar. Es el único volcán del sur de esta zona de los Andes que se sabe que largó mucha riolita {major13}.',
        en: 'Its magma is rhyolite, with 75 % silica {pallister13}. Silica forms chains that hinder flow, so it traps gas and tends to explode. It is the only volcano in the southern part of this stretch of the Andes known to have erupted a large volume of rhyolite {major13}.' },
      { es: 'Se apoya sobre roca mucho más vieja, granodiorita y esquisto verde, cerca de la falla Liquiñe-Ofqui, que corre 1.200 km a lo largo de la cordillera {major13}. Esas fallas parecen haber decidido dónde se guardó el magma y por dónde salió {wicks11}.',
        en: 'It rests on much older rock, granodiorite and greenschist, near the Liquiñe-Ofqui fault, which runs 1,200 km along the range {major13}. Those faults seem to have decided where the magma was stored and where it came out {wicks11}.' },
    ] },
    { id: 'depth', h: { es: 'A qué profundidad estaba el magma', en: 'How deep the magma was' }, p: [
      { es: 'Hay dos formas de saberlo: los cristales, que guardan la presión a la que crecieron, y el terreno, que se hunde cuando el reservorio se vacía. Las dos dan entre 5 y 10 km {pallister13}. Un trabajo posterior separa tres fuentes: un dique y una lámina que se vaciaron al principio y un cuerpo redondeado que lo hizo después, todos entre 3 y 12 km {delgado22}.',
        en: 'There are two ways to know: crystals, which record the pressure at which they grew, and the ground, which sinks as the reservoir empties. Both give between 5 and 10 km {pallister13}. A later study separates three sources: a dike and a sheet that drained at the start and a rounded body that drained afterwards, all between 3 and 12 km {delgado22}.' },
    ], charts: [{
      title: { es: 'Profundidad del magma según cada método', en: 'Magma depth according to each method' },
      note: { es: 'Kilómetros bajo la superficie.', en: 'Kilometres below the surface.' },
      domain: [0, 15], ticks: [0, 5, 10, 15].map((at) => ({ at, text: { es: `${at} km`, en: `${at} km` } })),
      rows: [
        { name: { es: 'Cristales y experimentos {pallister13}', en: 'Crystals and experiments {pallister13}' }, from: 5, to: 10, value: { es: '5 a 10', en: '5 to 10' } },
        { name: { es: 'Terreno visto por satélite, primer modelo {pallister13}', en: 'Ground seen by satellite, first model {pallister13}' }, from: 5, to: 9, value: { es: '5 a 9', en: '5 to 9' } },
        { name: { es: 'Terreno medido con GPS, modelo simple {pina13}', en: 'Ground measured by GPS, simple model {pina13}' }, from: 10, value: { es: '10', en: '10' } },
        { name: { es: 'Satélite y sismos lejanos, tres fuentes {delgado22}', en: 'Satellite and distant quakes, three sources {delgado22}' }, from: 3, to: 12, value: { es: '3 a 12', en: '3 to 12' } },
      ] }] },
    { id: 'fast', h: { es: 'Por qué avisó tan poco', en: 'Why it gave so little warning' }, p: [
      { es: 'Los primeros temblores se sintieron la noche del 30 de abril de 2008. La primera ceniza cayó en el pueblo la noche siguiente, y unas horas después empezó la gran columna {major13}. Los satélites no habían visto hincharse el terreno: si lo hizo, fue en las dos últimas semanas {pina13}.',
        en: 'The first tremors were felt on the night of 30 April 2008. The first ash fell in the town the following night, and a few hours later the great column began {major13}. Satellites had not seen the ground swell: if it did, it was within the last two weeks {pina13}.' },
      { es: 'La clave es que era una riolita caliente y casi sin cristales, bastante más fluida que lo habitual {pallister13}. Pudo subir rápido, sin tiempo de perder el gas en el camino, y llegó arriba lista para explotar.',
        en: 'The key is that it was a hot rhyolite with almost no crystals, considerably more fluid than usual {pallister13}. It could rise quickly, with no time to lose its gas on the way, and arrived at the top ready to explode.' },
    ], charts: [{
      // Días contados desde el 30 de abril de 2008, en hora universal.
      title: { es: 'Las primeras tres semanas', en: 'The first three weeks' },
      note: { es: 'Fechas en hora universal; en el pueblo eran cuatro horas menos.', en: 'Dates in universal time; it was four hours earlier in the town.' },
      domain: [0, 22], ticks: [[0, '30 abr.', '30 Apr'], [6, '6 may.', '6 May'], [12, '12 may.', '12 May'], [18, '18 may.', '18 May']].map(([at, es, en]) => ({ at: at as number, text: { es: es as string, en: en as string } })),
      rows: [
        { name: { es: 'Temblores en el pueblo {major13}', en: 'Tremors felt in the town {major13}' }, from: 1, to: 2.1, value: { es: 'un día antes', en: 'one day before' } },
        { name: { es: 'Explosiones con columnas de unos 20 km {major13}', en: 'Explosions with columns of about 20 km {major13}' }, from: 2.1, to: 8.3, value: { es: '2, 6 y 8 de mayo', en: '2, 6 and 8 May' }, strong: true },
        { name: { es: 'Pueblo evacuado por completo {major13}', en: 'Town fully evacuated {major13}' }, from: 6, value: { es: '6 de mayo', en: '6 May' } },
        { name: { es: 'Lava y explosiones a la vez {pallister13}', en: 'Lava and explosions together {pallister13}' }, from: 11, to: 22, value: { es: 'desde el 11', en: 'from the 11th' } },
        { name: { es: 'Barro e inundación en el pueblo {pierson13}', en: 'Mud and flooding in the town {pierson13}' }, from: 12, to: 20, value: { es: 'desde el 12', en: 'from the 12th' } },
      ] }] },
    { id: 'switch', h: { es: 'De explotar a derramar lava', en: 'From exploding to oozing lava' }, p: [
      { es: 'Durante semanas salieron ceniza y lava al mismo tiempo, por las mismas bocas {pallister13}. El magma era casi idéntico en todas las etapas; lo que cambió fue el gas: primero salió el más cargado y después el que ya había perdido una parte {pallister13}.',
        en: 'For weeks ash and lava came out at the same time, from the same vents {pallister13}. The magma was almost identical at every stage; what changed was the gas: the most charged came out first, and then magma that had already lost some of it {pallister13}.' },
      { es: 'En los bloques que voló la erupción hay grietas finas rellenas de ceniza soldada, llamadas tufisitas: caminos por los que el gas se escapaba a pulsos {saubin16}. Solas no alcanzan para desgasificar al magma: su papel sería conectar las burbujas del interior con la salida {castro12}.',
        en: 'Blocks thrown out by the eruption hold thin cracks filled with welded ash, called tuffisites: pathways through which gas escaped in pulses {saubin16}. On their own they are not enough to degas the magma: their role may be to connect the bubbles inside with the way out {castro12}.' },
    ], charts: [{
      title: { es: 'A qué ritmo salió la lava', en: 'How fast the lava came out' },
      note: { es: 'Promedios en metros cúbicos por segundo, con un margen de alrededor del 20 %.', en: 'Averages in cubic metres per second, with a margin of about 20 %.' },
      domain: [0, 80], ticks: [0, 20, 40, 60, 80].map((at) => ({ at, text: { es: String(at), en: String(at) } })),
      rows: [
        { name: { es: 'Primeras dos semanas {pallister13}', en: 'First two weeks {pallister13}' }, from: 0, to: 66, value: { es: '66', en: '66' }, strong: true },
        { name: { es: 'Primeros cuatro meses {pallister13}', en: 'First four months {pallister13}' }, from: 0, to: 45, value: { es: '45', en: '45' } },
        { name: { es: 'Toda la erupción {pallister13}', en: 'Whole eruption {pallister13}' }, from: 0, to: 16, value: { es: '16', en: '16' } },
      ] }] },
    { id: 'dome', h: { es: 'Cuánta lava salió', en: 'How much lava came out' }, p: [
      { es: 'El domo nuevo tiene unos 0,8 km³ {pallister13}. Al restar los dos relieves que usa este modelo, el de 2000 y el actual, nos da 0,79 km³: es una cuenta propia, hecha con otros datos, y coincide.',
        en: 'The new dome holds about 0.8 km³ {pallister13}. Subtracting the two reliefs used in this model, that of 2000 and today’s, gives us 0.79 km³: it is our own calculation, made with different data, and it agrees.' },
      { es: 'Creció de dos maneras. Al principio la lava salía a la superficie y formaba lóbulos nuevos; después se metía adentro e inflaba lo que ya estaba {pallister13}. Mientras la lava salía rápido el terreno de alrededor bajaba, y cuando el ritmo aflojaba, subía {pina13}. Terminó a fines de 2009 o principios de 2010 {pallister13}.',
        en: 'It grew in two ways. At first the lava reached the surface and formed new lobes; later it was injected inside and inflated what was already there {pallister13}. While lava came out quickly the surrounding ground sank, and when the pace slackened it rose {pina13}. It ended in late 2009 or early 2010 {pallister13}.' },
    ] },
    { id: 'town', h: { es: 'Lo que destruyó el pueblo fue el río', en: 'It was the river that destroyed the town' }, p: [
      { es: 'Chaitén, que tenía unos 4.600 habitantes, está a 10 km del volcán {major13}. La lava no salió de la caldera. La ceniza fina selló el suelo, la lluvia no pudo infiltrarse y arrastró entre 3 y 8 millones de m³ de sedimento al río; el barro llegó a 3 m de alto en el pueblo {pierson13}.',
        en: 'Chaitén, which had about 4,600 residents, is 10 km from the volcano {major13}. The lava never left the caldera. The fine ash sealed the ground, rain could not soak in, and it washed 3 to 8 million m³ of sediment into the river; mud stood up to 3 m deep in the town {pierson13}.' },
      { es: 'La evacuación había terminado días antes, el 6 de mayo, y eso evitó heridos y muertos en la inundación {major13}. El río siguió sacando sedimento por años: a fines de 2011 el delta tenía unos 11 millones de m³ {major16}. Se estudió mudar el pueblo, pero muchos vecinos volvieron {major13}.',
        en: 'The evacuation had been completed days earlier, on 6 May, which prevented injuries and deaths in the flood {major13}. The river went on carrying sediment for years: by late 2011 the delta held about 11 million m³ {major16}. Moving the town was studied, but many residents went back {major13}.' },
    ] },
    { id: 'history', h: { es: 'No dormía hacía 9.000 años', en: 'It had not slept for 9,000 years' }, p: [
      { es: 'En 2008 se repitió que era su primera erupción en más de 9.000 años. Después se buscaron cenizas viejas y aparecieron más: al menos cinco erupciones explosivas en los últimos 11.700 años {watt13}. Una fue en el siglo XVII, entre 1625 y 1658, y también llenó el río de sedimento {lara13}.',
        en: 'In 2008 it was widely said to be its first eruption in more than 9,000 years. Researchers then looked for old ash and found more: at least five explosive eruptions in the last 11,700 years {watt13}. One was in the 17th century, between 1625 and 1658, and it too filled the river with sediment {lara13}.' },
      { es: 'Un registro más largo, de 18.000 años, reconoce 20 capas de ceniza, y al menos 10 parecidas o mayores que la de 2008 {alloway17}. Sobre cuál fue la más grande no hay acuerdo: un trabajo señala la de hace unos 5.000 años {watt13} y otro la de hace casi 10.000 {major13}.',
        en: 'A longer record, spanning 18,000 years, recognises 20 ash layers, at least 10 of them similar to or larger than that of 2008 {alloway17}. There is no agreement on which was the largest: one study points to that of about 5,000 years ago {watt13} and another to that of almost 10,000 years ago {major13}.' },
    ] },
    { id: 'open', h: { es: 'Lo que todavía no se sabe', en: 'What is still unknown' }, p: [
      { es: 'No está claro qué puso en marcha la erupción de 2008. Para la etapa de la lava, un trabajo propone que el magma siguió subiendo por ser más liviano que la roca de alrededor, y no por un exceso de presión. En el año anterior tampoco encontró señales claras de que el terreno se moviera {delgado22}.',
        en: 'It is not clear what set off the 2008 eruption. For the lava stage, one study proposes that the magma kept rising because it was lighter than the surrounding rock, not because of excess pressure. It also found no clear sign of ground movement in the year before {delgado22}.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Hace 9.900 a 9.500 años', en: '9,900 to 9,500 years ago' }, what: { es: 'Gran explosión con nubes ardientes {amigo13}. Es la época en la que se habría abierto la caldera {pallister13}.', en: 'Large explosion with searing clouds {amigo13}. This is when the caldera is thought to have opened {pallister13}.' } },
    { date: { es: 'Hace 5.300 a 4.900 años', en: '5,300 to 4,900 years ago' }, what: { es: 'Otra gran explosión, también con nubes ardientes {amigo13}.', en: 'Another large explosion, also with searing clouds {amigo13}.' } },
    { date: { es: 'Entre 1625 y 1658', en: 'Between 1625 and 1658' }, what: { es: 'Ceniza y piedra pómez al este, y el río Chaitén lleno de sedimento, como en 2008 {lara13}.', en: 'Ash and pumice to the east, and the Chaitén River choked with sediment, as in 2008 {lara13}.' } },
    { date: { es: 'May. 2008 – fines de 2009', en: 'May 2008 – late 2009' }, what: { es: 'La mayor erupción de riolita en el mundo desde la del Katmai, en Alaska, en 1912 {major13}. Salieron unos 0,8 km³ de lava {pallister13}.', en: 'The largest rhyolite eruption in the world since Katmai, Alaska, in 1912 {major13}. About 0.8 km³ of lava came out {pallister13}.' } },
  ],
};
