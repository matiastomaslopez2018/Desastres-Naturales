import type { VolcanoStudyData } from './types';
import { REVENTADOR_REFS } from './reventadorRefs';

/*
 * Reventador por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: avisó siete horas antes, voló su propia cima en 2002 y desde entonces la rellena y la vuelve a perder.
 */
const QUIET = { plumeKm: 0.7, plume: 0.35, ash: 0.4, fountKm: 0.06, fount: 0.2, swell: 0 } as const;

export const REVENTADOR: VolcanoStudyData = {
  num: 352010, dataUrl: '/data/volcano/reventador', model: 'reventador', imageDate: '2026-11-16', imageMix: { days: 45, years: [2018, 2026] }, photoZoom: 1.5, refs: REVENTADOR_REFS,
  intro: { es: 'Está en la selva, a unos 90 km al este de Quito, metido dentro de los restos de un volcán más viejo. En 2002 despertó con apenas siete horas de aviso y voló su propia cima. Desde entonces la rellena con lava, la pierde y la vuelve a armar. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.', en: 'It sits in the rainforest, about 90 km east of Quito, inside the remains of an older volcano. In 2002 it woke with barely seven hours of warning and blew off its own summit. Since then it has filled it with lava, lost it and rebuilt it. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-8.2, 6.4, -6.6], target: [-0.5, 2.3, 0.2], fit: 1.2, cut: 8, night: 0, pulse: 0.4, lake: 3.46, ...QUIET, grow: 1, from: [0, 3.48, 0],
      name: { es: 'Un volcán dentro de otro', en: 'A volcano inside another' },
      text: { es: 'El cono mide unos 3.570 m y crece dentro de una herradura de 4 por 6 km, abierta al este {bernard26}. Esa herradura es la marca de un volcán más viejo que se derrumbó hace unos 19.000 años {vallejo24}. Las paredes que ves detrás del cono son lo que quedó en pie.', en: 'The cone is about 3,570 m high and grows inside a horseshoe of 4 by 6 km, open to the east {bernard26}. That horseshoe is the mark of an older volcano that collapsed about 19,000 years ago {vallejo24}. The walls you see behind the cone are what was left standing.' },
    },
    {
      id: 'deep', kind: 'inferred', cam: [4.6, -0.6, 27], target: [0, -2.9, 0], fit: 1.0, cut: 0, night: 0, pulse: 0.6, lake: 3.46, ...QUIET, swell: 0.12, grow: 1, from: [0, 3.48, 0],
      name: { es: 'Dónde se guarda el magma', en: 'Where the magma is stored' },
      text: { es: 'Los minerales de la lava apuntan a un depósito de magma a entre 7 y 12 km de profundidad, a unos 1.000 °C {samaniego08}. Cada tanto entra desde abajo magma más caliente y con mucha agua, y eso lo reactiva {samaniego08}. Otro cálculo le da un volumen de más de 3 km³ {arnold17}. Contamos la profundidad desde la cima. La forma es un dibujo.', en: 'Minerals in the lava point to a store of magma between 7 and 12 km deep, at about 1,000 °C {samaniego08}. Now and then hotter magma, rich in water, comes in from below and reawakens it {samaniego08}. Another calculation gives it a volume of more than 3 km³ {arnold17}. We count the depth from the summit. The shape is a drawing.' },
    },
    {
      id: 'nov2002', kind: 'schematic', cam: [-19, 11.5, -20], target: [0.4, 7.4, 0], fit: 1.15, cut: 8, night: 0.05, pulse: 1, lake: 3.2, plumeKm: 13.5, plume: 1, ash: 0.95, fountKm: 0.8, fount: 0.8, swell: 0, ashfall: 0.6, grow: 0, from: [0, 3.48, 0], flow: 'ash', flowSet: 'pdc02', flowKm: 12,
      name: { es: '3 de noviembre de 2002', en: '3 November 2002' },
      text: { es: 'A las 9:12 de la mañana empezó lo peor, después de solo siete horas de temblor continuo {hall04}. La columna llegó a 17 km de altura y cinco nubes ardientes bajaron hasta 9 km hacia el este, hasta el río Coca {hall04}. A la tarde la ceniza oscurecía Quito {hall04}. Los recorridos siguen la pendiente y no son un mapa de peligro.', en: 'The worst began at 9:12 in the morning, after only seven hours of continuous tremor {hall04}. The column reached a height of 17 km and five burning clouds ran up to 9 km to the east, as far as the Coca river {hall04}. By the afternoon the ash was darkening Quito {hall04}. The routes follow the slope and are not a hazard map.' },
    },
    {
      id: 'crater', kind: 'schematic', cam: [-3.3, 5.3, -3.9], target: [0, 3.1, 0], fit: 1.2, cut: 8, night: 0.15, pulse: 0.7, lake: 3.14, plumeKm: 0.9, plume: 0.4, ash: 0.3, fountKm: 0.06, fount: 0.3, swell: 0, grow: 0, from: [0, 3.14, 0],
      name: { es: 'Se quedó sin cima', en: 'It lost its summit' },
      text: { es: 'La explosión abrió un cráter de 914 m de largo y 367 de ancho, roto en las dos puntas {vallejo24}. El fondo quedó a 3.120 m, unos 440 m más abajo que la cima anterior {vallejo24}. Este cráter lo dibujamos con esas medidas, porque el mapa de alturas es de cuando ya estaba casi lleno.', en: 'The explosion opened a crater 914 m long and 367 m wide, broken open at both ends {vallejo24}. Its floor was left at 3,120 m, about 440 m below the earlier summit {vallejo24}. We drew this crater from those measurements, because the elevation map dates from when it was already almost full.' },
    },
    {
      id: 'refill', kind: 'schematic', cam: [-3.3, 5.3, -3.9], target: [0, 3.1, 0], fit: 1.2, cut: 8, night: 0.35, pulse: 0.9, lake: 3.46, plumeKm: 0.9, plume: 0.5, ash: 0.45, fountKm: 0.14, fount: 0.7, swell: 0, burst: 8, grow: 1, growFrom: 0, from: [0, 3.48, 0], flow: 'lava', flowSet: 'lava', flowKm: 1.6,
      name: { es: 'Quince años para rellenarlo', en: 'Fifteen years to fill it' },
      text: { es: 'Coladas, domos y ceniza fueron tapando el agujero. Entre 2014 y 2015 el volcán recuperó la altura de antes, y a principios de 2018 el cráter estaba lleno {vallejo24}. Ese mismo abril se le cayó la ladera noroeste, y volvió a empezar {vallejo24}. La animación junta esos años en segundos.', en: 'Lava flows, domes and ash gradually filled the hole. Between 2014 and 2015 the volcano regained its earlier height, and by early 2018 the crater was full {vallejo24}. That same April its northwest slope collapsed, and it started again {vallejo24}. The animation squeezes those years into seconds.' },
    },
    {
      id: 'plug', kind: 'inferred', cam: [1.0, 3.9, 2.9], target: [0, 3.1, 0], fit: 1.15, cut: 0, night: 0.15, pulse: 1, lake: 3.33, plumeKm: 1.3, plume: 0.7, ash: 0.75, fountKm: 0.16, fount: 0.8, swell: 0, burst: 7, grow: 1, from: [0, 3.48, 0],
      name: { es: 'Por qué explota tantas veces por día', en: 'Why it explodes so many times a day' },
      text: { es: 'Son normales entre 60 y 80 explosiones por día {bernard26}. Algunas pasan así: la lava de arriba se endurece y tapa el conducto, el gas se junta debajo y al final el tapón salta. Se nota porque el gas que sale baja unos minutos antes {wilkes26}. Eso se vio en 20 de 107 explosiones; muchas otras pueden ser burbujas grandes que llegan arriba {wilkes26}.', en: 'Between 60 and 80 explosions a day are normal {bernard26}. Some happen like this: the lava at the top hardens and plugs the conduit, gas gathers below and in the end the plug bursts. It shows because the gas coming out drops some minutes before {wilkes26}. That was seen in 20 of 107 explosions; many others may be large bubbles reaching the top {wilkes26}.' },
    },
    {
      id: 'oct2025', kind: 'schematic', cam: [-8.4, 5.2, -5.4], target: [-1.6, 2.7, 0.1], fit: 1.2, cut: 8, night: 0.25, pulse: 0.8, lake: 3.46, plumeKm: 1.6, plume: 0.6, ash: 0.35, fountKm: 0.06, fount: 0.25, swell: 0, ashfall: 0.12, grow: 1, from: [0, 3.48, 0], flow: 'ash', flowSet: 'pdc25', flowKm: 3.1,
      name: { es: 'Octubre de 2025: el peligro sin explosión', en: 'October 2025: danger without an explosion' },
      text: { es: 'Las explosiones casi pararon y empezó a salir lava por una boca del lado este {bernard26}. El 12 de octubre el frente de la colada se rompió durante 50 minutos y bajó como nube ardiente {bernard26}, hasta 3,1 km del volcán {ig25}. No hubo ninguna explosión que avisara {bernard26}.', en: 'The explosions almost stopped and lava began to come out of a vent on the east side {bernard26}. On 12 October the front of the flow broke up for 50 minutes and ran down as a burning cloud {bernard26}, up to 3.1 km from the volcano {ig25}. There was no explosion to give warning {bernard26}.' },
    },
  ],
  marks: [
    { at: [0, 3.55, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cráteres', en: 'Craters' } },
    { at: [-1.6, 2.82, 1.8], side: 'r', kind: 'measured', stages: [0], text: { es: 'Pared del volcán viejo', en: 'Wall of the older volcano' } },
    { at: [1.5, -6.0, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito de magma', en: 'Magma store' } },
    { at: [1.7, -8.1, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Magma nuevo', en: 'New magma' } },
    { at: [-7.4, 1.33, -2.6], side: 'r', kind: 'measured', stages: [2], text: { es: 'Hacia el río Coca', en: 'Towards the Coca river' } },
    { at: [0, 3.16, 0], side: 'r', kind: 'schematic', stages: [3], text: { es: 'Cráter de 2002', en: '2002 crater' } },
    { at: [-0.03, 3.36, 0.05], side: 'r', kind: 'inferred', stages: [5], text: { es: 'Tapón', en: 'Plug' } },
    { at: [0.0, 2.7, 0.05], side: 'l', kind: 'schematic', stages: [5], text: { es: 'Conducto', en: 'Conduit' } },
    { at: [-0.2, 3.46, 0], side: 'r', kind: 'measured', stages: [6], text: { es: 'Boca este', en: 'East vent' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 45 días distintos entre 2018 y 2026, porque casi siempre hay nubes). Cerca de la cima y al oeste hay partes que nunca se despejaron: ahí el color se completó con el de los alrededores. El relieve es anterior al derrumbe de 2018.', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 45 different days between 2018 and 2026, because it is almost always cloudy). Near the summit and to the west some parts never cleared: there the colour was filled in from the surroundings. The terrain predates the 2018 collapse.' } },
    { kind: 'inferred', text: { es: 'La profundidad del depósito de magma y el tapón del conducto.', en: 'The depth of the magma store and the plug in the conduit.' } },
    { kind: 'schematic', text: { es: 'El cráter de 2002, con el largo, el ancho y el fondo publicados. También la forma del magma, las capas de roca, el fondo del cráter de hoy, las nubes y los recorridos de lava y ceniza.', en: 'The 2002 crater, with its published length, width and floor. Also the shape of the magma, the rock layers, the floor of today’s crater, the clouds and the routes of lava and ash.' } },
  ],
  sections: [
    {
      id: 'warning', h: { es: 'Siete horas de aviso', en: 'Seven hours of warning' },
      p: [
        { es: 'Antes de noviembre de 2002 llevaba 26 años tranquilo {bernard26}. La única pista fue un sismo de magnitud 4,1 un mes antes, a 10 u 11 km de profundidad, que en ese momento se atribuyó a una falla de la zona {hall04}. Dos semanas antes, un guía subió a la cima con turistas y vio todo normal {hall04}.', en: 'Before November 2002 it had been quiet for 26 years {bernard26}. The only clue was a magnitude 4.1 earthquake a month earlier, 10 or 11 km deep, which at the time was put down to a local fault {hall04}. Two weeks before, a guide climbed to the summit with tourists and saw nothing unusual {hall04}.' },
        { es: 'Un trabajo posterior relaciona esos sismos con la entrada de magma nuevo, porque la profundidad coincide {ridolfi08}. La enseñanza de los que lo estudiaron: un magma fluido y con mucho gas puede subir rápido y casi sin temblores {hall04}.', en: 'A later study links those earthquakes to new magma coming in, because the depth matches {ridolfi08}. The lesson drawn by those who studied it: runny magma, rich in gas, can rise quickly and almost without earthquakes {hall04}.' },
      ],
    },
    {
      id: 'reach', h: { es: 'Hasta dónde llegan las nubes ardientes', en: 'How far the burning clouds reach' },
      p: [
        { es: 'Son mezclas de gas, ceniza y rocas muy calientes que bajan pegadas al suelo. En este volcán nacen de tres maneras: cuando se desploma la columna de una erupción grande, como en 2002; cuando se cae un borde del cráter, como en 2017; y cuando se rompe el frente de una colada, como en 2025 {bernard26}.', en: 'They are mixtures of gas, ash and very hot rock that run down hugging the ground. At this volcano they form in three ways: when the column of a large eruption collapses, as in 2002; when a rim of the crater falls, as in 2017; and when the front of a lava flow breaks, as in 2025 {bernard26}.' },
        { es: 'La herradura ayuda: encierra casi todo, y adentro no vive nadie {ig25}. La de 2002 fue la excepción y salió por el lado abierto.', en: 'The horseshoe helps: it holds in almost everything, and nobody lives inside it {ig25}. The 2002 one was the exception and escaped through the open side.' },
      ],
      charts: [{
        title: { es: 'Distancia recorrida', en: 'Distance travelled' }, domain: [0, 10],
        note: { es: 'En kilómetros. La de 2017 y la de 2025 se cuentan desde el volcán.', en: 'In kilometres. Those of 2017 and 2025 are counted from the volcano.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 5, text: { es: '5', en: '5' } }, { at: 10, text: { es: '10', en: '10' } }],
        rows: [
          { name: { es: 'Noviembre de 2002 {hall04}', en: 'November 2002 {hall04}' }, from: 0, to: 9, value: { es: 'hasta 9', en: 'up to 9' }, strong: true },
          { name: { es: 'Junio de 2017 {vallejo24}', en: 'June 2017 {vallejo24}' }, from: 0, to: 3.5, value: { es: '3,5', en: '3.5' } },
          { name: { es: 'Octubre de 2025 {ig25}', en: 'October 2025 {ig25}' }, from: 0, to: 3.1, value: { es: '3,1', en: '3.1' } },
        ],
      }],
    },
    {
      id: 'height', h: { es: 'Una altura que no logra pasar', en: 'A height it cannot get past' },
      p: [
        { es: 'Los derrumbes de 2017 y 2018 llegaron cuando la cima rondaba los 3.590 a 3.597 m. Los autores proponen que el cono no aguanta mucho más de 3.600 m, aunque avisan que falta confirmarlo {vallejo24}.', en: 'The collapses of 2017 and 2018 came when the summit stood at about 3,590 to 3,597 m. The authors propose that the cone cannot hold much more than 3,600 m, although they warn that this still needs confirming {vallejo24}.' },
        { es: 'En veinte años perdió unos 34 millones de m³ de cima y sumó unos 64 millones {vallejo24}. Y esa cuenta es solo de la parte alta: entre 2012 y 2016 los radares contaron 39 coladas nuevas, con casi 45 millones de m³ de lava sin contar las burbujas {arnold17}.', en: 'In twenty years it lost about 34 million m³ of its summit and added about 64 million {vallejo24}. And that covers only the upper part: between 2012 and 2016 radar counted 39 new lava flows, with almost 45 million m³ of lava not counting the bubbles {arnold17}.' },
      ],
    },
    {
      id: 'people', h: { es: 'A quién le llega', en: 'Who it reaches' },
      p: [
        { es: 'En 2002 la ceniza dejó entre 1 y 5 mm en Quito, a unos 100 km, y el aeropuerto cerró diez días {hall04}. Las nubes ardientes no mataron a nadie, pero hubo muertos y muchos heridos al limpiar los techos {hall04}. Es un peligro que se repite en muchos volcanes: la ceniza pesa, resbala y la gente se cae.', en: 'In 2002 the ash left between 1 and 5 mm in Quito, about 100 km away, and the airport closed for ten days {hall04}. The burning clouds killed no one, but there were deaths and many injuries while people cleaned roofs {hall04}. It is a danger seen at many volcanoes: ash is heavy and slippery, and people fall.' },
        { es: 'También cortaron la ruta principal hacia la zona petrolera y rompieron un oleoducto que todavía estaba vacío. Otro, lleno de petróleo, se corrió unos 100 m sin romperse {hall04}. Hoy vive más gente cerca que en 2002 {vallejo24}.', en: 'They also cut the main road to the oil region and broke a pipeline that was still empty. Another one, full of oil, was pushed about 100 m without breaking {hall04}. More people live nearby today than in 2002 {vallejo24}.' },
      ],
    },
    {
      id: 'river', h: { es: 'El río que perdió su cascada', en: 'The river that lost its waterfall' },
      p: [
        { es: 'La franja gris del ángulo sudeste de la foto es el río Coca, que se está comiendo su valle. Ahí cerca, apenas fuera del bloque, estaba la cascada más grande del Ecuador, la San Rafael {graw22}. Caía 144 m sobre un dique natural de lava, que falló el 2 de febrero de 2020 {barrera24,graw22}. No fue por una erupción: el río se abrió paso por detrás del dique {graw22}.', en: 'The grey strip in the southeast corner of the photo is the Coca river, eating away its own valley. Nearby, just outside the block, was the largest waterfall in Ecuador, San Rafael {graw22}. It dropped 144 m over a natural dam of lava, which failed on 2 February 2020 {barrera24,graw22}. It was not caused by an eruption: the river opened a way behind the dam {graw22}.' },
        { es: 'Desde entonces el río cava hacia atrás, río arriba. En tres años avanzó casi 13 km y arrastró unos 500 millones de toneladas de sedimento {barrera24}. Rompió oleoductos, y la erosión avanza hacia la toma de la central hidroeléctrica Coca Codo Sinclair {graw22}.', en: 'Since then the river has been digging backwards, upstream. In three years it advanced almost 13 km and carried away some 500 million tonnes of sediment {barrera24}. It broke oil pipelines, and the erosion is moving towards the intake of the Coca Codo Sinclair hydroelectric plant {graw22}.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'Sigue en erupción. El 20 de septiembre de 2026 se contaron 69 explosiones en un día, y rodaron rocas encendidas hasta 1.100 m por debajo del cráter {comercio26}. Con la actividad de estos años, el Instituto Geofísico no espera daños importantes lejos del volcán, pero pide no acercarse {ig25}.', en: 'It is still erupting. On 20 September 2026, 69 explosions were counted in one day, and glowing rocks rolled up to 1,100 m below the crater {comercio26}. With the activity of these years, the Geophysical Institute does not expect major damage far from the volcano, but asks people not to go near {ig25}.' },
        { es: 'La lluvia también cuenta: puede arrastrar la ceniza suelta y formar barro por los ríos que nacen en el volcán {ig25}. Los avisos oficiales son los del Instituto Geofísico y la Secretaría de Gestión de Riesgos.', en: 'Rain matters too: it can carry away loose ash and form mudflows along the rivers that start on the volcano {ig25}. Official notices come from the Instituto Geofísico and the Secretaría de Gestión de Riesgos.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace unos 19.000 años', en: 'About 19,000 years ago' }, what: { es: 'Se derrumba el volcán viejo hacia el este y queda la herradura {vallejo24}.', en: 'The older volcano collapses towards the east and leaves the horseshoe {vallejo24}.' } },
    { date: { es: 'Enero de 1976', en: 'January 1976' }, what: { es: 'Columna de ceniza, nubes ardientes de 2 o 3 km y dos coladas de unos 5 km. Es la última antes de 26 años de calma {hall04,bernard26}.', en: 'Ash column, burning clouds of 2 or 3 km and two lava flows of about 5 km. It is the last before 26 years of calm {hall04,bernard26}.' } },
    { date: { es: '3 de noviembre de 2002', en: '3 November 2002' }, what: { es: 'La mayor explosión en los Andes del norte en más de un siglo {tefra26}. Ceniza en Quito y cráter nuevo {hall04}.', en: 'The largest explosion in the northern Andes in more than a century {tefra26}. Ash in Quito and a new crater {hall04}.' } },
    { date: { es: '22 de junio de 2017', en: '22 June 2017' }, what: { es: 'Cae el borde noreste del cráter y una nube ardiente recorre 3,5 km {vallejo24}.', en: 'The northeast rim of the crater falls and a burning cloud travels 3.5 km {vallejo24}.' } },
    { date: { es: 'Abril de 2018', en: 'April 2018' }, what: { es: 'Se derrumba la ladera noroeste de la cima. La cicatriz se rellena casi por completo para noviembre de 2019 {vallejo24}.', en: 'The northwest slope of the summit collapses. The scar is almost completely filled by November 2019 {vallejo24}.' } },
    { date: { es: 'Junio de 2024', en: 'June 2024' }, what: { es: 'Se abre una boca en la ladera este, que sigue activa dos años seguidos {bernard26}.', en: 'A vent opens on the east slope and stays active for two years running {bernard26}.' } },
    { date: { es: 'Octubre de 2025', en: 'October 2025' }, what: { es: 'Una colada de 1,3 km y una nube ardiente sin explosión {bernard26}.', en: 'A 1.3 km lava flow and a burning cloud without an explosion {bernard26}.' } },
  ],
};
