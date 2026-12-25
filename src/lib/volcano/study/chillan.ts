import type { VolcanoStudyData } from './types';
import { CHILLAN_REFS } from './chillanRefs';

/*
 * Nevados de Chillán por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: una erupción de siete años seguida día a día, en la que el depósito se siguió inflando mientras salía lava.
 */
const QUIET = { plumeKm: 0.35, plume: 0.1, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const CHILLAN: VolcanoStudyData = {
  num: 357070, dataUrl: '/data/volcano/nevados-chillan', model: 'chillan', imageDate: '2026-02-16', photoZoom: 1.3, refs: CHILLAN_REFS,
  intro: {
    es: 'No es un volcán sino una fila de volcanes, al lado de unas termas y un centro de esquí. Entre 2016 y 2022 tuvo una de las erupciones mejor seguidas de Chile, y en 2026 volvió a explotar. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.',
    en: 'It is not one volcano but a row of them, next to hot springs and a ski resort. Between 2016 and 2022 it had one of the most closely followed eruptions in Chile, and in 2026 it began exploding again. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [10.4, 8.6, -12.4], target: [1.1, 1.7, 1.2], fit: 1.2, cut: 8, night: 0, pulse: 0.1, lake: 3.055, ...QUIET,
      name: { es: 'Una fila de volcanes', en: 'A row of volcanoes' },
      text: {
        es: 'Son unas 17 bocas alineadas de noroeste a sudeste, en dos grupos separados por 6 km {geo26}. Al noroeste está Cerro Blanco. Al sudeste, Las Termas, donde pasó casi todo lo de los últimos 120 años {geo26}. La montaña crece desde hace unos 640.000 años {dixon99}. La foto es de febrero de 2026, antes de las explosiones de ese año.',
        en: 'There are about 17 vents lined up from northwest to southeast, in two groups 6 km apart {geo26}. Cerro Blanco is to the northwest. To the southeast is Las Termas, where almost everything in the last 120 years has happened {geo26}. The mountain has been growing for about 640,000 years {dixon99}. The photo is from February 2026, before that year’s explosions.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [1.6, 1.0, 17.0], target: [0, -0.75, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.4, lake: 3.055, ...QUIET,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'El depósito que mueve el suelo está a unos 5,4 km de profundidad. Tiene forma de cigarro acostado, casi 12 km de largo y 2 km de alto, y sigue la misma línea que los volcanes {geo26}. Ese largo sale de un cálculo, y otros trabajos lo dan bastante más corto {geo26}. Acá lo giramos y lo acortamos para que se vea en el corte. El conducto está mucho más ancho de lo real.',
        en: 'The store that moves the ground is about 5.4 km deep. It is shaped like a cigar lying on its side, almost 12 km long and 2 km tall, and follows the same line as the volcanoes {geo26}. That length comes from a calculation, and other papers make it a good deal shorter {geo26}. Here we have turned and shortened it so that it shows in the cut. The conduit is much wider than it really is.',
      },
    },
    {
      id: 'steam', kind: 'schematic', cam: [-2.2, 3.75, 2.9], target: [0, 3.25, 0], fit: 1.15, cut: 8, night: 0, pulse: 0, lake: 3.055, plumeKm: 0.9, plume: 0.8, ash: 0.55, fountKm: 0.12, fount: 0, swell: 0, burst: 10,
      name: { es: '2016: se abre camino', en: '2016: clearing a path' },
      text: {
        es: 'En enero de 2016 una explosión abrió un cráter nuevo {vol25}. Siguieron meses de explosiones, casi todas empujadas por gas {vol25}. El gas venía de magma: vapor de agua en un 98 %, con algo de dióxido de carbono y azufre {gas18}. La ceniza del primer día era roca vieja molida; después aparecieron pedazos de magma fresco {gas18}. El ritmo está dibujado.',
        en: 'In January 2016 an explosion opened a new crater {vol25}. Months of explosions followed, most of them driven by gas {vol25}. The gas came from magma: 98% water vapour, with some carbon dioxide and sulphur {gas18}. The ash from the first day was old ground-up rock; later, bits of fresh magma appeared {gas18}. The rhythm is drawn.',
      },
    },
    {
      id: 'dome', kind: 'schematic', cam: [-0.55, 3.62, 0.8], target: [0.01, 3.09, 0], fit: 1.1, cut: 8, night: 0.35, pulse: 0.8, lake: 3.125, lakeFrom: 3.055, plumeKm: 0.5, plume: 0.2, ash: 0.1, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: 'Fines de 2017: sale lava', en: 'Late 2017: lava emerges' },
      text: {
        es: 'En diciembre de 2017 asomó un domo, un montón de lava espesa que no llega a correr {vol25}. Al principio salían unos 1.170 m³ por día, como media pileta olímpica. Meses después, apenas 100 {vol25}. En julio de 2018 llenó el cráter y empezó a romperse y volver a crecer {vol25}. La forma y la velocidad son un dibujo.',
        en: 'In December 2017 a dome appeared, a heap of lava too thick to flow {vol25}. At first about 1,170 m³ came out per day, roughly half an Olympic pool. Months later, barely 100 {vol25}. In July 2018 it filled the crater and began to break up and grow again {vol25}. The shape and speed are drawn.',
      },
    },
    {
      id: 'cloud', kind: 'schematic', cam: [-3.6, 4.5, 4.4], target: [-0.1, 2.95, 0.6], fit: 1.2, cut: 8, night: 0.5, pulse: 1, lake: 3.09, plumeKm: 2.2, plume: 0.9, ash: 0.9, fountKm: 0.25, fount: 0.6, swell: 0, burst: 11, flow: 'ash', flowSet: 'nube', flowKm: 1.5, flowSize: 0.55,
      name: { es: 'Explota el domo', en: 'The dome explodes' },
      text: {
        es: 'El domo hace de tapa: cuando el gas no puede salir, junta presión hasta que la rompe {vol25}. En 2020 y 2022 hubo explosiones con columnas de ceniza, algunas de más de 2 km, y nubes ardientes cortas que bajaron por la ladera {geo26}. Los recorridos salen del relieve; el largo es un dibujo.',
        en: 'The dome acts as a lid: when gas cannot get out, pressure builds until it breaks the lid {vol25}. In 2020 and 2022 there were explosions with columns of ash, some over 2 km high, and short searing clouds that ran down the slope {geo26}. The routes come from the terrain; the length is drawn.',
      },
    },
    {
      id: 'swell', kind: 'inferred', cam: [0.8, 2.2, 14.0], target: [0, 0.1, 0], fit: 1.15, cut: 0, night: 0.15, pulse: 1, lake: 3.12, plumeKm: 0.8, plume: 0.35, ash: 0.3, fountKm: 0.05, fount: 0, swell: 0.4,
      name: { es: '2019: llega más magma', en: '2019: more magma arrives' },
      text: {
        es: 'A mediados de 2019 el suelo empezó a subir: unos 22 cm en tres años, justo arriba del depósito {geo26}. Al mes empezaron a salir coladas {vol25}. Lo raro es que el volcán se siguió inflando mientras soltaba lava: entraba más de lo que salía {geo26}. La hinchazón está exageradísima.',
        en: 'In mid-2019 the ground began to rise: about 22 cm in three years, right above the store {geo26}. Within a month lava flows began to come out {vol25}. The odd thing is that the volcano kept swelling while it released lava: more was going in than coming out {geo26}. The swelling is hugely exaggerated.',
      },
    },
    {
      id: 'lava', kind: 'schematic', cam: [-1.7, 3.95, 3.0], target: [-0.05, 2.9, 0.55], fit: 1.15, cut: 8, night: 0.35, pulse: 0.6, lake: 3.13, plumeKm: 0.7, plume: 0.25, ash: 0.15, fountKm: 0.04, fount: 0, swell: 0, flow: 'lava', flowSet: 'lava',
      name: { es: 'Las lenguas de lava', en: 'The tongues of lava' },
      text: {
        es: 'Entre 2019 y 2021 salieron ocho coladas {geo26}. En total, la erupción dejó unos 11 millones de m³ de lava, como 4.400 piletas olímpicas. Más de la mitad salió desde abril de 2021 {vol25}. El recorrido está copiado de la lengua oscura que se ve en la foto de 2026. La velocidad es un dibujo: en la realidad tardó meses.',
        en: 'Between 2019 and 2021 eight lava flows came out {geo26}. In all, the eruption left about 11 million m³ of lava, some 4,400 Olympic pools. More than half came out from April 2021 onwards {vol25}. The route is traced from the dark tongue seen in the 2026 photo. The speed is drawn: in reality it took months.',
      },
    },
    {
      id: 'mud', kind: 'schematic', cam: [12.4, 8.0, 11.6], target: [1.2, 1.5, 1.8], fit: 1.25, cut: 8, night: 0, pulse: 0.3, lake: 3.06, plumeKm: 1.4, plume: 0.6, ash: 0.6, fountKm: 0.05, fount: 0, swell: 0, flow: 'mud', flowSet: 'barro',
      name: { es: 'Si se derrite la nieve', en: 'If the snow melts' },
      text: {
        es: 'En invierno la montaña está cubierta de nieve. Si cae material caliente encima, el agua arrastra ceniza y piedras y se forman ríos de barro, los lahares. Los depósitos de lahares son comunes en los valles de alrededor {dixon99}. La erupción que terminó en 1948 también los produjo {geo26}. Es un ejemplo: los recorridos salen del relieve y no son un mapa de peligro.',
        en: 'In winter the mountain is covered in snow. If hot material falls on it, the water carries off ash and stones and makes rivers of mud, called lahars. Lahar deposits are common in the surrounding valleys {dixon99}. The eruption that ended in 1948 also produced them {geo26}. This is an example: the routes come from the terrain and are not a hazard map.',
      },
    },
  ],
  marks: [
    { at: [2.95, 3.19, 4.3], side: 'l', kind: 'measured', stages: [0, 7], text: { es: 'Cerro Blanco', en: 'Cerro Blanco' } },
    { at: [0.02, 3.15, 0], side: 'r', kind: 'measured', stages: [0, 7], text: { es: 'Cráter Nicanor', en: 'Nicanor crater' } },
    { at: [4.3, 2.0, 5.9], side: 'l', kind: 'measured', stages: [0, 7], text: { es: 'Lava oscura del noroeste', en: 'Dark lava to the northwest' } },
    { at: [2.6, -2.2, 0.1], side: 'l', kind: 'inferred', stages: [1, 5], text: { es: 'Depósito a unos 5,4 km', en: 'Store about 5.4 km deep' } },
    { at: [-2.4, -4.35, 0.1], side: 'r', kind: 'schematic', stages: [1], text: { es: 'De más abajo llega magma', en: 'Magma arrives from below' } },
    { at: [-4.2, -0.2, 0.05], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Rocas más viejas que el volcán', en: 'Rocks older than the volcano' } },
    { at: [0.01, 3.13, 0], side: 'r', kind: 'schematic', stages: [3], text: { es: 'Domo de lava', en: 'Lava dome' } },
    { at: [-0.1, 2.8, 0.85], side: 'r', kind: 'measured', stages: [6], text: { es: 'Colada que se ve en la foto', en: 'Flow seen in the photo' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 16 de febrero de 2026). También cuánto subió y bajó el suelo, y el volumen de lava.', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 16 February 2026). Also how much the ground rose and sank, and the volume of lava.' } },
    { kind: 'inferred', text: { es: 'La profundidad y la forma del depósito, calculadas a partir de cómo se movió el suelo. Los estudios coinciden en 4 a 6 km, con formas distintas.', en: 'The depth and shape of the store, worked out from how the ground moved. The studies agree on 4 to 6 km, with different shapes.' } },
    { kind: 'schematic', text: { es: 'Las capas, el magma de más abajo, el domo, las nubes y los ríos de barro. El relieve se midió antes de 2016: el cráter Nicanor está tallado a mano y las coladas nuevas se ven en la foto, pero no en el relieve.', en: 'The layers, the deeper magma, the dome, the clouds and the mudflows. The terrain was measured before 2016: the Nicanor crater is carved by hand and the new flows show in the photo but not in the relief.' } },
  ],
  sections: [
    {
      id: 'now', h: { es: 'Volvió a explotar en 2026', en: 'It began exploding again in 2026' },
      p: [
        {
          es: 'La calma duró menos de cuatro años. Desde el 15 de junio de 2026 hay una alerta preventiva para Pinto y Coihueco, las comunas vecinas {news10}. En octubre el cráter se veía encendido todo el tiempo, tiraba piedras más lejos que antes y el observatorio mantenía la alerta amarilla {news10}. La zona cerrada era de 2 km alrededor del cráter {news10}.',
          en: 'The calm lasted less than four years. Since 15 June 2026 there has been a preventive alert for Pinto and Coihueco, the neighbouring districts {news10}. In October the crater was seen glowing all the time, was throwing rocks further than before, and the observatory was keeping the yellow alert {news10}. The closed area was 2 km around the crater {news10}.',
        },
        {
          es: 'A fines de noviembre hubo dos explosiones en una misma mañana, con columnas de 2.380 y 2.080 m {news11}. El observatorio la clasificaba como una erupción menor y no descartaba otras iguales o más fuertes {news11}. Esto sale de diarios que citan los partes oficiales, y puede haber cambiado: el nivel de hoy está en el sitio de Sernageomin, con enlace más abajo.',
          en: 'In late November there were two explosions in one morning, with columns of 2,380 and 2,080 m {news11}. The observatory classed it as a minor eruption and did not rule out others as strong or stronger {news11}. This comes from newspapers quoting the official bulletins and may have changed: today’s level is on the Sernageomin site, linked further down.',
        },
      ],
    },
    {
      id: 'phases', h: { es: '2016 a 2022, en cuatro actos', en: '2016 to 2022, in four acts' },
      p: [
        {
          es: 'Primero gas y explosiones, en 2016 y 2017. Después un domo que creció cada vez más lento. En 2019, cuatro coladas. Y en 2021, el gran empujón: cuatro coladas más y otros domos {geo26,vol25}. Cada vez que volvía a salir lava, lo hacía rápido al principio y después aflojaba {vol25}.',
          en: 'First gas and explosions, in 2016 and 2017. Then a dome that grew ever more slowly. In 2019, four lava flows. And in 2021, the big push: four more flows and further domes {geo26,vol25}. Each time lava came out again, it did so quickly at first and then slackened {vol25}.',
        },
        {
          es: 'Los aparatos contaron unos 520.000 temblores entre diciembre de 2015 y enero de 2023 {geo26}. La lava fue cambiando: la última era menos rica en sílice que la primera {vol25}. Eso va con la idea de que se fue sumando magma de más abajo {vol25}.',
          en: 'Instruments counted about 520,000 tremors between December 2015 and January 2023 {geo26}. The lava changed along the way: the last was less rich in silica than the first {vol25}. That fits the idea that magma from further down was being added {vol25}.',
        },
      ],
      charts: [{
        title: { es: 'Lava acumulada', en: 'Lava built up so far' }, domain: [0, 14],
        note: { es: 'En millones de metros cúbicos, desde diciembre de 2017. Medido comparando mapas de altura.', en: 'In millions of cubic metres, since December 2017. Measured by comparing height maps.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 4, text: { es: '4', en: '4' } }, { at: 8, text: { es: '8', en: '8' } }, { at: 12, text: { es: '12', en: '12' } }],
        rows: [
          { name: { es: 'Junio de 2019, solo el domo {vol25}', en: 'June 2019, dome only {vol25}' }, from: 0, to: 0.4, value: { es: '0,4', en: '0.4' } },
          { name: { es: 'Marzo de 2021 {vol25}', en: 'March 2021 {vol25}' }, from: 0, to: 3.3, value: { es: '3,3', en: '3.3' } },
          { name: { es: 'Julio de 2021 {vol25}', en: 'July 2021 {vol25}' }, from: 0, to: 7.9, value: { es: '7,9', en: '7.9' } },
          { name: { es: 'Al final {vol25}', en: 'At the end {vol25}' }, from: 0, to: 11, value: { es: 'unos 11', en: 'about 11' }, strong: true },
        ],
      }],
    },
    {
      id: 'depth', h: { es: 'Dónde está el magma', en: 'Where the magma is' },
      p: [
        {
          es: 'Nadie lo vio: se calcula. Con satélites y antenas se mide cuánto sube el suelo y se busca qué forma, a qué profundidad, lo explicaría. Equipos distintos, con datos distintos, llegaron a valores parecidos, entre 4 y 6 km {geo26}. Los temblores de roca que se rompe también se juntan entre 3 y 6 km {geo26}.',
          en: 'Nobody has seen it: it is worked out. Satellites and antennas measure how much the ground rises, and then the task is to find what shape, at what depth, would explain it. Different teams, with different data, reached similar values, between 4 and 6 km {geo26}. The tremors from breaking rock also cluster between 3 and 6 km {geo26}.',
        },
        {
          es: 'Más abajo hay menos acuerdo. Un estudio agrega otro depósito a 15 km, pero le toca apenas el 3 % del movimiento {geo26}. Los cristales de lavas viejas apuntan a una zona amplia, de unos 2 a casi 10 km {geo26}.',
          en: 'Further down there is less agreement. One study adds another store at 15 km, but it accounts for barely 3% of the movement {geo26}. Crystals in old lavas point to a broad zone, from about 2 to almost 10 km {geo26}.',
        },
      ],
      charts: [{
        title: { es: 'Profundidad según cada estudio', en: 'Depth according to each study' }, domain: [0, 12.5],
        note: { es: 'En kilómetros bajo el suelo.', en: 'In kilometres below the ground.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 5, text: { es: '5', en: '5' } }, { at: 10, text: { es: '10 km', en: '10 km' } }],
        rows: [
          { name: { es: 'Suelo, 2019 a 2020 {astort22}', en: 'Ground, 2019 to 2020 {astort22}' }, from: 5, to: 6, value: { es: '5 a 6', en: '5 to 6' } },
          { name: { es: 'Suelo, por etapas {vol25}', en: 'Ground, stage by stage {vol25}' }, from: 4.2, to: 6.8, value: { es: '4,2 a 6,8', en: '4.2 to 6.8' } },
          { name: { es: 'Suelo, 2019 a 2022 {geo26}', en: 'Ground, 2019 to 2022 {geo26}' }, from: 5.2, to: 5.6, value: { es: '5,2 a 5,6', en: '5.2 to 5.6' }, strong: true },
          { name: { es: 'Temblores {geo26}', en: 'Tremors {geo26}' }, from: 3, to: 6, value: { es: '3 a 6', en: '3 to 6' } },
          { name: { es: 'Cristales de lavas viejas {geo26}', en: 'Crystals in old lavas {geo26}' }, from: 2.2, to: 9.7, value: { es: '2,2 a 9,7', en: '2.2 to 9.7' } },
        ],
      }],
    },
    {
      id: 'more-in', h: { es: 'Entraba más de lo que salía', en: 'More went in than came out' },
      p: [
        {
          es: 'Uno espera que un volcán se desinfle cuando larga lava. Acá pasó al revés: siguió subiendo durante la etapa de más lava {geo26}. El cálculo dice que el depósito creció unos 48 millones de m³, y lo que salió fue de 10 a 20 millones {geo26}.',
          en: 'You would expect a volcano to deflate as it releases lava. Here the opposite happened: it kept rising during the stage with the most lava {geo26}. The calculation says the store grew by about 48 million m³, while what came out was 10 to 20 million {geo26}.',
        },
        {
          es: 'Recién en 2022 el suelo empezó a bajar, hasta unos 5 cm por año {geo26}. Hacia fines de 2025 todo volvía a los valores de antes de la erupción {geo26}. Pocos meses después empezaron las explosiones de 2026 {news10}: que un volcán se calme no quiere decir que haya terminado.',
          en: 'Only in 2022 did the ground start to sink, by up to about 5 cm a year {geo26}. By late 2025 everything was returning to pre-eruption values {geo26}. A few months later the 2026 explosions began {news10}: a volcano calming down does not mean it has finished.',
        },
      ],
    },
    {
      id: 'ash', h: { es: 'Leer la ceniza', en: 'Reading the ash' },
      p: [
        {
          es: 'Mirar granitos de ceniza con lupa ayuda a saber qué pasa abajo. Si hay mucho magma fresco, algo nuevo está subiendo. Si es roca vieja, puede ser solo gas o agua caliente {ash21}.',
          en: 'Looking at grains of ash under a magnifier helps to tell what is going on below. If there is a lot of fresh magma, something new is rising. If it is old rock, it may be only gas or hot water {ash21}.',
        },
        {
          es: 'En Chillán se vieron tres momentos: cerca de un año con bastante magma fresco, unos seis meses de roca vieja y, al final, otra vez magma fresco, justo antes del domo {ash21}. Una secuencia parecida se vio en otros volcanes que terminaron sacando un domo {ash21}.',
          en: 'At Chillán three moments were seen: about a year with plenty of fresh magma, some six months of old rock and, finally, fresh magma again, just before the dome {ash21}. A similar sequence has been seen at other volcanoes that ended up producing a dome {ash21}.',
        },
      ],
    },
    {
      id: 'mix', h: { es: 'Dos magmas que se encuentran', en: 'Two magmas that meet' },
      p: [
        {
          es: 'Entre los dos grupos hay un volcán chico, Shangri-La. Su lava corrió casi 8 km por el valle hace unos 7.700 años {encl25}. Adentro tiene manchas oscuras: son gotas de otro magma, más caliente, que se metió en el depósito sin mezclarse del todo {encl25}.',
          en: 'Between the two groups there is a small volcano, Shangri-La. Its lava ran almost 8 km down the valley about 7,700 years ago {encl25}. Inside, it has dark patches: they are blobs of another, hotter magma that entered the store without mixing completely {encl25}.',
        },
        {
          es: 'El magma claro estaba a unos 950 °C y el oscuro pasaba los 1.100 °C {encl25}. La idea es que hay dos depósitos, y que las fallas que se cruzan debajo del volcán ayudan a que se conecten {encl25}.',
          en: 'The pale magma was at about 950 °C and the dark one above 1,100 °C {encl25}. The idea is that there are two stores, and that faults crossing beneath the volcano help them to connect {encl25}.',
        },
      ],
    },
    {
      id: 'quake', h: { es: 'El terremoto de 2010 lo hundió', en: 'The 2010 earthquake made it sink' },
      p: [
        {
          es: 'El terremoto de Maule, de magnitud 8,8, fue a unos 150 km. En las semanas siguientes el volcán se hundió hasta 15 cm, y a los tres días aparecieron salidas nuevas de vapor {geo26}. No hubo erupción. La explicación que dan es que el sacudón dejó escapar agua caliente guardada en la roca, no magma {geo26}.',
          en: 'The magnitude 8.8 Maule earthquake struck about 150 km away. In the following weeks the volcano sank by up to 15 cm, and three days later new steam vents appeared {geo26}. There was no eruption. The explanation given is that the shaking let out hot water stored in the rock, not magma {geo26}.',
        },
      ],
    },
    {
      id: 'springs', h: { es: 'Las termas', en: 'The hot springs' },
      p: [
        {
          es: 'El mismo calor alimenta las termas, los pozos de barro y las salidas de vapor, de hasta 95 °C {alt23}. Un pozo de 1995 encontró agua a casi 200 °C a solo 240 m de profundidad {alt23}. Más abajo, pasando los 1.000 m, se calcula que ronda los 250 °C {alt23}. El agua circula por las grietas de un granito más viejo que el volcán {alt23}.',
          en: 'The same heat feeds the hot springs, mud pools and steam vents, at up to 95 °C {alt23}. A well drilled in 1995 found water at almost 200 °C only 240 m down {alt23}. Deeper, below 1,000 m, it is estimated at around 250 °C {alt23}. The water moves through cracks in a granite older than the volcano {alt23}.',
        },
      ],
    },
    {
      id: 'ice', h: { es: 'Lava sobre la nieve', en: 'Lava on snow' },
      p: [
        {
          es: 'En el invierno de 1861 salió lava del cono Santa Gertrudis, en la ladera noroeste, con la montaña cubierta de nieve {snow05}. La base de esas coladas quedó marcada con grietas curvas, hechas por el vapor de la nieve que se derretía abajo {snow05}. Las mismas marcas aparecen en una lava de hace 90.000 años y sirven para saber que ahí hubo hielo {snow05}.',
          en: 'In the winter of 1861 lava came out of the Santa Gertrudis cone, on the northwest slope, with the mountain covered in snow {snow05}. The base of those flows was left marked with curved cracks, made by steam from the snow melting underneath {snow05}. The same marks appear in a lava 90,000 years old and serve to show that there was ice there {snow05}.',
        },
        {
          es: 'Hoy queda poco hielo. Las imágenes de 1999, 2009 y 2019 muestran que los glaciares se achican {ice20}, y las morrenas cuentan que en los últimos siglos llegaban más abajo {glac26}.',
          en: 'Little ice remains today. Images from 1999, 2009 and 2019 show the glaciers shrinking {ice20}, and the moraines tell that in recent centuries they reached further down {glac26}.',
        },
      ],
    },
    {
      id: 'risk', h: { es: 'Qué tener en cuenta', en: 'What to keep in mind' },
      p: [
        {
          es: 'Al pie hay pueblos, termas y turismo de montaña {haz26}. Los peligros principales en las partes bajas son los ríos de barro y los deslizamientos {dixon99}. Cerca del cráter, las explosiones y las nubes ardientes {geo26}. En los últimos 10.000 años hubo al menos tres erupciones con nubes ardientes {dixon99}.',
          en: 'At its foot there are villages, hot springs and mountain tourism {haz26}. The main hazards lower down are mudflows and landslides {dixon99}. Near the crater, explosions and searing clouds {geo26}. In the last 10,000 years there have been at least three eruptions with searing clouds {dixon99}.',
        },
        {
          es: 'El observatorio chileno lo vigila sin pausa desde 2012 y hasta octubre de 2026 usó un código de colores. Subió de verde a amarillo a fines de 2015, antes de la primera explosión, y volvió a verde en enero de 2023 {geo26}. En 2026 estaba otra vez en amarillo {news10}. El 28 de octubre los colores se cambiaron por una escala de 0 a 5 {eav26}, y el volcán quedó en 3, erupción menor, con lava activa en el cráter {lad26}. Si vas, mirá primero el nivel y respetá cualquier zona cerrada alrededor del cráter.',
          en: 'The Chilean observatory has watched it without a break since 2012 and until October 2026 used a colour code. It went from green to yellow in late 2015, before the first explosion, and back to green in January 2023 {geo26}. In 2026 it was at yellow again {news10}. On 28 October the colours were replaced by a scale from 0 to 5 {eav26}, and the volcano was placed at 3, minor eruption, with active lava in the crater {lad26}. If you go, check the level first and respect any closed area around the crater.',
        },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1861 a 1865', en: '1861 to 1865' }, what: { es: 'Lava del Santa Gertrudis sobre la nieve {snow05}, y ríos de barro {vol25}.', en: 'Lava from Santa Gertrudis over snow {snow05}, and mudflows {vol25}.' } },
    { date: { es: '1883', en: '1883' }, what: { es: 'Última erupción del cono Chillán {geo26}.', en: 'Last eruption of the Chillán cone {geo26}.' } },
    { date: { es: '1906 a 1948', en: '1906 to 1948' }, what: { es: 'Se forma el volcán Nuevo {geo26}.', en: 'Nuevo volcano forms {geo26}.' } },
    { date: { es: '1973 a 1987', en: '1973 to 1987' }, what: { es: 'Crece el volcán Arrau, a fuerza de domos {geo26}.', en: 'Arrau volcano grows, dome upon dome {geo26}.' } },
    { date: { es: 'Agosto y septiembre de 2003', en: 'August and September 2003' }, what: { es: 'Explosiones chicas, de 400 a 500 m de alto, entre los dos conos {small03}.', en: 'Small explosions, 400 to 500 m high, between the two cones {small03}.' } },
    { date: { es: '2008', en: '2008' }, what: { es: 'Una colada que solo se notó después, en imágenes de satélite {vol25}.', en: 'A lava flow only noticed afterwards, in satellite images {vol25}.' } },
    { date: { es: 'Enero de 2016 a octubre de 2022', en: 'January 2016 to October 2022' }, what: { es: 'Explosiones, cuatro domos y ocho coladas {geo26}.', en: 'Explosions, four domes and eight lava flows {geo26}.' } },
    { date: { es: 'Desde mediados de 2026', en: 'Since mid-2026' }, what: { es: 'Nuevas explosiones, con columnas de más de 2 km {news11}.', en: 'New explosions, with columns over 2 km high {news11}.' } },
  ],
};
