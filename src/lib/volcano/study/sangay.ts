import type { VolcanoStudyData } from './types';
import { SANGAY_REFS } from './sangayRefs';

/*
 * Sangay por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un volcán que casi nunca para y que, desde 2019, se cavó una quebrada en su propia ladera y llegó a tapar un río a 25 km.
 */
const QUIET = { plumeKm: 0.6, plume: 0.35, ash: 0.35, fountKm: 0.05, fount: 0.15, swell: 0 } as const;

export const SANGAY: VolcanoStudyData = {
  num: 352090, dataUrl: '/data/volcano/sangay', model: 'sangay', imageDate: '2026-11-18', imageMix: { days: 101, years: [2018, 2026] }, photoZoom: 1.5, refs: SANGAY_REFS,
  intro: { es: 'Está solo, entre la cordillera y la selva, y casi nunca deja de hacer erupción. Desde 2019 cambió de forma a la vista de los satélites: se abrió una quebrada enorme en su propia ladera, y el material que salió de ahí llegó a tapar un río. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.', en: 'It stands alone, between the mountains and the rainforest, and it almost never stops erupting. Since 2019 it has changed shape in full view of the satellites: a huge ravine opened in its own slope, and the material that came out of it ended up blocking a river. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-10.6, 10.2, -12.6], target: [-0.6, 3.7, -0.8], fit: 1.25, cut: 8, night: 0, pulse: 0.4, lake: 5.21, ...QUIET, grow: 1, from: [0, 5.24, 0],
      name: { es: 'Un cono con una herida', en: 'A cone with a wound' },
      text: { es: 'El Sangay mide unos 5.230 m {espin24}. El cono de hoy empezó a crecer hace unos 14.000 años {espin24}. La marca que baja por la ladera sudeste es una quebrada casi nueva: tomó este tamaño después de 2019 {vasconez26}. El resto del relieve está medido. La quebrada la dibujamos con las medidas publicadas, porque el mapa de alturas es anterior.', en: 'Sangay is about 5,230 m high {espin24}. Today’s cone began to grow about 14,000 years ago {espin24}. The mark running down the southeast slope is an almost new ravine: it reached this size after 2019 {vasconez26}. The rest of the terrain is measured. We drew the ravine from the published measurements, because the elevation map is older.' },
    },
    {
      id: 'deep', kind: 'inferred', cam: [5.6, 0.2, 31], target: [0, -2.6, 0], fit: 1.0, cut: 0, night: 0, pulse: 0.5, lake: 5.21, ...QUIET, grow: 1, from: [0, 5.24, 0],
      name: { es: 'De dónde sube el magma', en: 'Where the magma rises from' },
      text: { es: 'Los cristales de la ceniza de 2020 a 2022 apuntan a una zona con magma a entre 10 y 14 km de profundidad, a más de 1.000 °C {vizuete25r}. El resumen publicado no dice desde dónde se mide; acá contamos desde la cima. Que sean tres cuerpos, y su forma, es un dibujo.', en: 'Crystals in the ash from 2020 to 2022 point to a zone with magma between 10 and 14 km deep, at over 1,000 °C {vizuete25r}. The published abstract does not say where that is measured from; here we count from the summit. Showing three bodies, and their shape, is a drawing.' },
    },
    {
      id: 'sheet', kind: 'inferred', cam: [1.5, 5.9, 5.2], target: [0.25, 4.7, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.8, lake: 5.21, ...QUIET, swell: 0.16, grow: 1, from: [0, 5.24, 0],
      name: { es: 'El cono se hincha mientras hace erupción', en: 'The cone swells while it erupts' },
      text: { es: 'Entre 2019 y 2022 las laderas oeste y norte subieron unos 7 cm por año, medidos por radar desde el espacio {espin24}. Lo que mejor lo explica es una lámina de magma inclinada hacia el oeste, desde cerca de la cima hasta unos 4,2 km sobre el nivel del mar {espin24}. No todo el magma que sube logra salir. La hinchazón está muy exagerada y los autores avisan que otra forma también podría servir.', en: 'Between 2019 and 2022 the west and north slopes rose about 7 cm a year, measured by radar from space {espin24}. The best explanation is a sheet of magma dipping to the west, from near the summit down to about 4.2 km above sea level {espin24}. Not all the magma that rises manages to get out. The swelling is greatly exaggerated, and the authors warn that another shape could also fit.' },
    },
    {
      id: 'before', kind: 'measured', cam: [-6.6, 7.6, -8.2], target: [-0.8, 4.1, -0.8], fit: 1.25, cut: 8, night: 0.3, pulse: 0.5, lake: 5.21, plumeKm: 1.0, plume: 0.5, ash: 0.5, fountKm: 0.15, fount: 0.5, swell: 0, burst: 8, grow: 0, from: [0, 5.24, 0],
      name: { es: 'Antes de 2019', en: 'Before 2019' },
      text: { es: 'Así era la ladera sudeste, casi pareja: este relieve sí es el medido. El volcán ya trabajaba seguido, con explosiones chicas y nubes que en promedio subían cerca de 1 km {bernard24}. El peligro se quedaba casi siempre en la parte alta, para quien intentara llegar a la cima {bernard24}.', en: 'This is how the southeast slope was, almost even: this terrain is the measured one. The volcano was already active often, with small explosions and clouds rising about 1 km on average {bernard24}. The danger nearly always stayed on the upper part, for anyone trying to reach the summit {bernard24}.' },
    },
    {
      id: 'carve', kind: 'schematic', cam: [-6.6, 7.6, -8.2], target: [-0.8, 4.1, -0.8], fit: 1.25, cut: 8, night: 0.35, pulse: 0.9, lake: 5.22, plumeKm: 1.4, plume: 0.6, ash: 0.6, fountKm: 0.2, fount: 0.7, swell: 0, burst: 9, grow: 1, growFrom: 0, from: [0, 5.24, 0], flow: 'lava', flowSet: 'lava', flowKm: 2.6,
      name: { es: 'Una quebrada hecha por el volcán', en: 'A ravine made by the volcano' },
      text: { es: 'Desde 2019 sale mucha más lava. Los frentes de las coladas se rompen y ruedan como avalanchas ardientes, que se llevan el suelo flojo {bernard24}. Así se cavó una quebrada de más de 500 m de ancho y 200 m de hondo {bernard24}. En 2025 ocupaba unos 1,45 km² {vasconez26}. La animación junta años en segundos.', en: 'Since 2019 much more lava has been coming out. The fronts of the lava flows break and roll down as burning avalanches, which carry away the loose ground {bernard24}. That is how a ravine more than 500 m wide and 200 m deep was dug {bernard24}. In 2025 it covered about 1.45 km² {vasconez26}. The animation squeezes years into seconds.' },
    },
    {
      id: 'sept2020', kind: 'schematic', cam: [-17, 13.5, -24], target: [0.6, 9.4, 0], fit: 1.15, cut: 8, night: 0.45, pulse: 1, lake: 5.22, plumeKm: 9.9, plume: 1, ash: 0.85, fountKm: 0.6, fount: 0.8, swell: 0, ashfall: 0.55, grow: 1, from: [0, 5.24, 0], flow: 'ash', flowSet: 'ash', flowKm: 11,
      name: { es: '20 de septiembre de 2020', en: '20 September 2020' },
      text: { es: 'Empezó a las 4:20 de la madrugada y duró una hora y media. La columna llegó a 15,2 km sobre el nivel del mar, unos 10 km por encima del cráter {bernard22}. Arriba el viento llevó el gas hacia la selva; más abajo empujó la ceniza hacia el oeste, y cayó hasta a 280 km {bernard22}. El dibujo muestra solo la nube que fue al oeste. Por la ladera bajaron además nubes ardientes.', en: 'It began at 4:20 in the morning and lasted an hour and a half. The column reached 15.2 km above sea level, about 10 km above the crater {bernard22}. High up, the wind carried the gas towards the rainforest; lower down it pushed the ash westwards, and it fell as far as 280 km away {bernard22}. The drawing shows only the cloud that went west. Burning clouds also came down the slope.' },
    },
    {
      id: 'mud', kind: 'schematic', cam: [-13.4, 8.4, -11.6], target: [-3.4, 2.7, -3.0], fit: 1.2, cut: 8, night: 0.1, pulse: 0.4, lake: 5.21, ...QUIET, ashfall: 0.3, grow: 1, from: [0, 5.24, 0], flow: 'mud', flowSet: 'lahar', flowKm: 12,
      name: { es: 'Barro que tapa un río', en: 'Mud that blocks a river' },
      text: { es: 'La lluvia arrastra ese material suelto por el río Volcán. A unos 25 km de acá, fuera del bloque, se junta con el río Upano: ahí formó un dique y, detrás, un lago de hasta 3,4 km² {vasconez26}. Si un dique así se rompe, el barro puede dañar caminos y pueblos a más de 50 km {vasconez26}. Los recorridos siguen la pendiente y no son un mapa de peligro.', en: 'Rain carries that loose material down the Volcán river. About 25 km from here, outside the block, it meets the Upano river: there it formed a dam and, behind it, a lake of up to 3.4 km² {vasconez26}. If a dam like that breaks, the mud can damage roads and towns more than 50 km away {vasconez26}. The routes follow the slope and are not a hazard map.' },
    },
  ],
  marks: [
    { at: [0, 5.3, 0], side: 'l', kind: 'measured', stages: [0, 3], text: { es: 'Cráteres', en: 'Craters' } },
    { at: [-1.0, 4.35, -0.85], side: 'r', kind: 'schematic', stages: [0, 4], text: { es: 'Quebrada nueva', en: 'New ravine' } },
    { at: [2.2, -6.6, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Zona con magma', en: 'Magma zone' } },
    { at: [0.45, 4.42, 0.05], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Lámina de magma', en: 'Sheet of magma' } },
    { at: [-0.02, 4.0, 0.05], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Conducto', en: 'Conduit' } },
    { at: [-6.0, 2.53, -3.3], side: 'r', kind: 'measured', stages: [6], text: { es: 'Río Volcán', en: 'Volcán river' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m), que es anterior a la quebrada, y la foto (Sentinel-2, 101 días distintos entre 2018 y 2026, porque casi siempre hay nubes).', en: 'The terrain (Copernicus DEM, 30 m), which predates the ravine, and the photo (Sentinel-2, 101 different days between 2018 and 2026, because it is almost always cloudy).' } },
    { kind: 'inferred', text: { es: 'La profundidad de la zona con magma y la lámina de magma dentro del cono.', en: 'The depth of the magma zone and the sheet of magma inside the cone.' } },
    { kind: 'schematic', text: { es: 'La quebrada, con el recorrido que se ve en la foto y el ancho y la profundidad publicados. En la etapa anterior a 2019, el color de esa parte de la ladera está copiado del terreno de al lado. También la forma de los cuerpos profundos, el fondo del cráter, las capas de roca, las nubes y los recorridos de lava, ceniza y barro.', en: 'The ravine, with the route seen in the photo and the published width and depth. In the stage before 2019, the colour of that part of the slope is copied from the ground beside it. Also the shape of the deep bodies, the crater floor, the rock layers, the clouds and the routes of lava, ash and mud.' } },
  ],
  sections: [
    {
      id: 'change', h: { es: '¿Qué cambió en 2019?', en: 'What changed in 2019?' },
      p: [
        { es: 'Entre 2001 y 2013 el Sangay sacó lava de a poco, casi sin parar. De 2015 a 2018 tuvo cuatro episodios cortos, uno por año. Desde mayo de 2019 volvió a ser continuo, pero con mucha más fuerza: el cálculo más probable da más lava en ese primer año que en los trece del primer período {vasconez22}.', en: 'Between 2001 and 2013 Sangay let lava out little by little, almost without stopping. From 2015 to 2018 it had four short episodes, one a year. Since May 2019 it has been continuous again, but much stronger: the most likely estimate gives more lava in that first year than in the thirteen of the first period {vasconez22}.' },
        { es: 'La explicación propuesta es que empezó a entrar magma nuevo desde abajo {vasconez22}. La ceniza da una pista parecida: con los meses tuvo menos sílice y más magnesio, señal de un magma más caliente, con más gas, que venía de lo profundo {vizuete25}.', en: 'The proposed explanation is that new magma began to come in from below {vasconez22}. The ash gives a similar clue: over the months it had less silica and more magnesium, a sign of hotter magma, richer in gas, coming from deep down {vizuete25}.' },
      ],
      charts: [{
        title: { es: 'Cuánta lava salió en cada período', en: 'How much lava came out in each period' }, domain: [0, 270],
        note: { es: 'En millones de metros cúbicos, calculados con el calor visto por satélite. Cada barra es el rango posible.', en: 'In millions of cubic metres, calculated from the heat seen by satellite. Each bar is the possible range.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 100, text: { es: '100', en: '100' } }, { at: 200, text: { es: '200', en: '200' } }],
        rows: [
          { name: { es: '2001 a 2013 {vasconez22}', en: '2001 to 2013 {vasconez22}' }, from: 50, to: 150, value: { es: '50 a 150', en: '50 to 150' } },
          { name: { es: '2015 a 2018 {vasconez22}', en: '2015 to 2018 {vasconez22}' }, from: 27, to: 81, value: { es: '27 a 81', en: '27 to 81' } },
          { name: { es: 'Mayo de 2019 a mayo de 2020 {vasconez22}', en: 'May 2019 to May 2020 {vasconez22}' }, from: 86, to: 258, value: { es: '86 a 258', en: '86 to 258' }, strong: true },
        ],
      }],
    },
    {
      id: 'ravine', h: { es: 'Cuánto se llevó la quebrada', en: 'How much the ravine took away' },
      p: [
        { es: 'No hay un número único. Un trabajo de 2026 calcula entre 80 y 126 millones de m³ {vasconez26}. Otro, de 2024, hizo una cuenta más simple, área por profundidad, y le dio unos 510 millones {espin24}. Nuestro dibujo se queda cerca del valor alto del primero.', en: 'There is no single figure. A 2026 study calculates between 80 and 126 million m³ {vasconez26}. Another, from 2024, did a simpler sum, area times depth, and got about 510 million {espin24}. Our drawing stays close to the high end of the first one.' },
        { es: 'Lo que sí está claro es el orden en que pasan las cosas. Primero hay una erupción fuerte que llena el valle de material, y después llega el barro. De los flujos de barro registrados, el 72 % bajó dentro de los 180 días posteriores a una nube ardiente grande. Eso pesó más que cuánto había llovido {vasconez26}.', en: 'What is clear is the order in which things happen. First a strong eruption fills the valley with material, and then the mud arrives. Of the recorded mudflows, 72% came down within 180 days of a large burning cloud. That mattered more than how much it had rained {vasconez26}.' },
      ],
    },
    {
      id: 'slides', h: { es: 'El volcán ya se cayó dos veces', en: 'The volcano has already fallen twice' },
      p: [
        { es: 'El Sangay de hoy es el tercero. Los dos anteriores se derrumbaron hacia el este, en avalanchas de roca que llegaron a la llanura amazónica {espin24}. La primera fue hace entre 250.000 y 100.000 años y la segunda hace unos 29.000 {vasconez22}. La ciudad de Macas está construida sobre esos restos {vasconez22}.', en: 'Today’s Sangay is the third. The two earlier ones collapsed towards the east, in rock avalanches that reached the Amazon plain {espin24}. The first was between 250,000 and 100,000 years ago and the second about 29,000 years ago {vasconez22}. The city of Macas is built on those remains {vasconez22}.' },
        { es: 'Puede volver a pasar a medida que el cono crece {vasconez22}. El radar ve que la ladera sudeste se desliza unos 5 cm por año {espin24}. Eso sirve para vigilarla, no para poner una fecha.', en: 'It could happen again as the cone grows {vasconez22}. Radar shows the southeast slope sliding about 5 cm a year {espin24}. That is useful for watching it, not for setting a date.' },
      ],
    },
    {
      id: 'people', h: { es: 'A quién le llega', en: 'Who it reaches' },
      p: [
        { es: 'Cerca del volcán casi no vive nadie. El problema viaja: la ceniza va al oeste, hacia los campos de Chimborazo y a veces hasta Guayaquil, y el barro va al sudeste, hacia el Upano {bernard24}.', en: 'Hardly anyone lives near the volcano. The problem travels: the ash goes west, towards the farmland of Chimborazo and sometimes as far as Guayaquil, and the mud goes southeast, towards the Upano {bernard24}.' },
        { es: 'La ceniza del 20 de septiembre de 2020 cubrió más de 100.000 hectáreas de cultivos y alcanzó a unos 56.000 animales de granja, aunque no se informaron pérdidas {bernard22}. Ese día cerró el aeropuerto de Guayaquil {bernard22}. En el Upano hubo que evacuar a unas 30 personas, y el camino al puente entre Macas y Puyo se rompió varias veces {bernard24}.', en: 'The ash of 20 September 2020 affected more than 100,000 hectares of crops and some 56,000 farm animals, although no losses were reported {bernard22}. That day Guayaquil airport closed {bernard22}. On the Upano some 30 people had to be evacuated, and the road to the bridge between Macas and Puyo was destroyed several times {bernard24}.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'Sigue en erupción. En septiembre de 2026 tuvo un episodio de unas 40 horas, con ceniza hasta 3 km de altura que llegó a comunidades de Guamote {comercio26}. A fines de octubre un sobrevuelo vio dos coladas de lava en la quebrada, una de 1,5 km, y la alerta seguía en amarillo {telegrafo26}.', en: 'It is still erupting. In September 2026 it had an episode of about 40 hours, with ash up to 3 km high that reached communities in Guamote {comercio26}. In late October an overflight saw two lava flows in the ravine, one of them 1.5 km long, and the alert was still yellow {telegrafo26}.' },
        { es: 'Sobre el lago del Upano, una vulcanóloga del Instituto Geofísico contó en 2026 que había desaparecido el año anterior {comercio26}. Puede volver a formarse si otra erupción fuerte carga el valle. Los avisos oficiales son los del Instituto Geofísico y la Secretaría de Gestión de Riesgos.', en: 'As for the lake on the Upano, a volcanologist from the Geophysical Institute said in 2026 that it had disappeared the year before {comercio26}. It could form again if another strong eruption loads the valley. Official notices come from the Instituto Geofísico and the Secretaría de Gestión de Riesgos.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace entre 250.000 y 100.000 años', en: 'Between 250,000 and 100,000 years ago' }, what: { es: 'Se derrumba el primer volcán {vasconez22}.', en: 'The first volcano collapses {vasconez22}.' } },
    { date: { es: 'Hace unos 29.000 años', en: 'About 29,000 years ago' }, what: { es: 'Se derrumba el segundo {vasconez22}.', en: 'The second one collapses {vasconez22}.' } },
    { date: { es: 'Noviembre de 1628', en: 'November 1628' }, what: { es: 'Un mes de erupciones fuertes. En Riobamba la ceniza oscurece el día, y mueren animales {bernard24}.', en: 'A month of strong eruptions. In Riobamba the ash darkens the day, and livestock die {bernard24}.' } },
    { date: { es: '1738 y 1739', en: '1738 and 1739' }, what: { es: 'Mucha actividad, vista por la expedición de La Condamine. Dicen que se oía desde Guayaquil {bernard24}.', en: 'High activity, seen by the La Condamine expedition. It was said to be heard from Guayaquil {bernard24}.' } },
    { date: { es: 'Agosto de 1976', en: 'August 1976' }, what: { es: 'Una explosión alcanza a una expedición británica cerca de la cima. Mueren dos personas {bernard24,vasconez22}.', en: 'An explosion hits a British expedition near the summit. Two people die {bernard24,vasconez22}.' } },
    { date: { es: 'Mayo de 2019', en: 'May 2019' }, what: { es: 'Empieza el período más intenso de las últimas dos décadas {vasconez26}.', en: 'The most intense period of the last two decades begins {vasconez26}.' } },
    { date: { es: '20 de septiembre de 2020', en: '20 September 2020' }, what: { es: 'Columna de 15,2 km sobre el mar y ceniza hasta a 280 km {bernard22}.', en: 'Column 15.2 km above sea level and ash as far as 280 km {bernard22}.' } },
    { date: { es: 'Marzo de 2021', en: 'March 2021' }, what: { es: 'Explosiones que oscurecen Riobamba y frenan por un tiempo la hinchazón del cono {bernard24,espin24}.', en: 'Explosions that darken Riobamba and pause the swelling of the cone for a while {bernard24,espin24}.' } },
    { date: { es: 'Diciembre de 2021', en: 'December 2021' }, what: { es: 'Se abre una boca nueva al norte, con una colada que dura unos seis meses {bernard24}.', en: 'A new vent opens to the north, with a lava flow lasting about six months {bernard24}.' } },
  ],
};
