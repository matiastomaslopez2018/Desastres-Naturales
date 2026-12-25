import type { VolcanoStudyData } from './types';
import { STROMBOLI_REFS } from './stromboliRefs';

/*
 * Stromboli por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un volcán con fama de tranquilo y regular que tiene una ladera que se cae al mar. El bloque está girado 45°: x hacia el noroeste, z hacia el noreste.
 */
const QUIET = { plumeKm: 0.4, plume: 0.2, ash: 0.05, fountKm: 0.03, fount: 0, swell: 0 } as const;
const vent: [number, number, number] = [0.02, 0.775, 0];

export const STROMBOLI: VolcanoStudyData = {
  num: 211040, dataUrl: '/data/volcano/stromboli', model: 'stromboli', imageDate: '2026-07-20', photoZoom: 2, refs: STROMBOLI_REFS,
  intro: {
    es: 'Le dicen el faro del Mediterráneo porque lanza lava cada pocos minutos. Pero tiene un costado que se cae al mar: en 2002 causó dos tsunamis en menos de diez minutos. Este bloque de 16 × 16 km muestra la isla y también el fondo del mar, sin exagerar la altura.',
    en: 'It is called the lighthouse of the Mediterranean because it throws out lava every few minutes. But one of its sides falls into the sea: in 2002 it caused two tsunamis in under ten minutes. This 16 × 16 km block shows the island and the sea floor too, with no vertical exaggeration.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [4.6, 2.4, 2.9], target: [0.1, 0.25, 0.1], fit: 1.3, cut: 8, night: 0, pulse: 0.4, lake: 0.72, ...QUIET, epoch: 4, from: vent,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el mar, del lado noroeste. Mide 924 m {andronico21}. La franja gris sin plantas es la Sciara del Fuoco, el "camino del fuego". Por ahí ruedan al agua las piedras y la lava. En invierno viven menos de 500 personas. En verano llegan hasta 5.000 turistas por día {andronico21}.',
        en: 'You are looking from the sea, on the northwest side. It is 924 m high {andronico21}. The bare grey strip is the Sciara del Fuoco, the "path of fire". Rocks and lava roll down it into the water. In winter fewer than 500 people live here. In summer up to 5,000 tourists arrive a day {andronico21}.',
      },
    },
    {
      id: 'dry', kind: 'measured', cam: [11.5, 2.6, 9.5], target: [0.4, -0.75, 0.2], fit: 1.2, cut: 8, night: 0, pulse: 0.3, lake: 0.72, ...QUIET, epoch: 4, from: vent, dry: true,
      name: { es: 'Sin el agua', en: 'Without the water' },
      text: {
        es: 'Si le sacás el mar, la isla resulta ser apenas la punta. La montaña entera sube unos 2,6 km desde el fondo {tinti05}. La Sciara tampoco termina en la playa: sigue más de 1.000 m hacia abajo {ripepe24}. Los colores del fondo son un dibujo; la forma está medida.',
        en: 'Take the sea away and the island turns out to be only the tip. The whole mountain rises about 2.6 km from the sea floor {tinti05}. The Sciara does not end at the beach either: it carries on down for more than 1,000 m {ripepe24}. The colours of the sea floor are drawn; the shape is measured.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [1.6, -1.2, 23.5], target: [0, -5.4, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.4, lake: 0.72, ...QUIET, swell: 0.02, epoch: 4, from: vent,
      name: { es: 'Dos magmas', en: 'Two magmas' },
      text: {
        es: 'Tiene dos depósitos. Uno está cerca, entre 1 y 3 km de profundidad, con magma espeso que ya perdió casi todo su gas. El otro está a unos 10 a 12 km, con magma más caliente y cargado de gas {petrone22}. El de arriba alimenta las explosiones de todos los días. En las grandes salen los dos {petrone22}.',
        en: 'It has two stores. One is shallow, 1 to 3 km down, with thick magma that has already lost most of its gas. The other lies about 10 to 12 km down, with hotter magma full of gas {petrone22}. The upper one feeds the everyday explosions. In the big ones, both come out {petrone22}.',
      },
    },
    {
      id: 'daily', kind: 'schematic', cam: [1.1, 1.35, 3.6], target: [0.1, 0.62, 0], fit: 1.35, cut: 0, night: 0.8, pulse: 0.85, lake: 0.74, plumeKm: 0.45, plume: 0.45, ash: 0.35, fountKm: 0.2, fount: 1, swell: 0, burst: 6, epoch: 4, from: vent,
      name: { es: 'Cada pocos minutos', en: 'Every few minutes' },
      text: {
        es: 'Por el conducto suben burbujas de gas enormes. Se inflan de golpe a unos 220 a 300 m bajo los cráteres y revientan al llegar arriba {ripepe15}. Lanzan pedazos de lava a decenas o cientos de metros, hasta 10 a 30 veces por hora {giordano21}. En el modelo van mucho más seguidas. A este tipo de erupción se le dice "estromboliana" en todo el mundo.',
        en: 'Enormous gas bubbles rise up the conduit. They swell suddenly about 220 to 300 m below the craters and burst when they reach the top {ripepe15}. They throw out lumps of lava to tens or hundreds of metres, up to 10 to 30 times an hour {giordano21}. In the model they come much faster. This kind of eruption is called "Strombolian" all over the world.',
      },
    },
    {
      id: 'scar', kind: 'schematic', cam: [6.4, 3.3, 5.0], target: [0.7, -0.1, 0.1], fit: 1.3, cut: 8, night: 0.05, pulse: 0.5, lake: 0.6, plumeKm: 1.2, plume: 0.6, ash: 0.6, fountKm: 0.05, fount: 0, swell: 0, epoch: 1, epochFrom: 0, epochRun: 8, epochRest: 7, from: [0.02, 0.8, 0], wave: { from: [1.6, 0.2], h: 0.14, at: 2, every: 15 },
      name: { es: 'Los grandes derrumbes', en: 'The great collapses' },
      text: {
        es: 'En los últimos 5.000 años esta ladera se cayó varias veces. Cada vez pudo bajar cerca de 1 km³ de roca o más {rosi19}. Uno de esos tsunamis, en la Edad Media, puede ser la razón por la que la gente abandonó la isla de golpe {rosi19}. Acá ves uno solo, simplificado. La forma de la ladera de antes es un dibujo.',
        en: 'In the last 5,000 years this slope has fallen several times. Each time about 1 km³ of rock or more may have come down {rosi19}. One of those tsunamis, in the Middle Ages, may be why people suddenly abandoned the island {rosi19}. Here you see just one, simplified. The shape of the earlier slope is drawn.',
      },
    },
    {
      id: 'slide', kind: 'schematic', cam: [5.0, 1.5, 3.3], target: [1.5, -0.2, 0.15], fit: 1.25, cut: 8, dry: true, night: 0, pulse: 0.7, lake: 0.66, plumeKm: 0.9, plume: 0.5, ash: 0.5, fountKm: 0.06, fount: 0.2, swell: 0, epoch: 3, epochFrom: 2, epochRun: 9, epochRest: 7, from: vent,
      name: { es: '30 de diciembre de 2002', en: '30 December 2002' },
      text: {
        es: 'Dos días antes había empezado a salir lava por una grieta nueva {tinti05}. A las 13:15 cedió la parte que está bajo el agua. Unos 8 minutos después se cayó otro pedazo, casi todo de arriba {tinti05}. Los testigos vieron abrirse un tajo en el mar y retirarse el agua {tinti05}. Acá sacamos el mar para que se vea el derrumbe; su forma es un dibujo.',
        en: 'Two days earlier, lava had begun to flow from a new crack {tinti05}. At 13:15 the part under the water gave way. About 8 minutes later another piece fell, mostly from above {tinti05}. Witnesses saw a cut open in the sea and the water draw back {tinti05}. Here the sea is taken away so that the landslide can be seen; its shape is drawn.',
      },
    },
    {
      id: 'wave', kind: 'schematic', cam: [8.8, 5.2, 10.6], target: [0.7, 0, 0.6], fit: 1.25, cut: 8, night: 0, pulse: 0.6, lake: 0.66, plumeKm: 0.9, plume: 0.5, ash: 0.5, fountKm: 0.06, fount: 0.1, swell: 0, epoch: 3, from: vent, wave: { from: [1.7, 0.2], h: 0.1, at: 0.5, every: 15 },
      name: { es: 'La ola', en: 'The wave' },
      text: {
        es: 'La ola dio la vuelta a la isla y golpeó más fuerte la costa del pueblo, al noreste. Ahí el agua subió más de 9 o 10 m sobre la orilla {tinti05}. Un cálculo dice que tarda poco más de 1 minuto en llegar a las primeras playas {fornaciai19}. En el modelo la ola es más alta que la real y va más rápido.',
        en: 'The wave went round the island and hit hardest on the village side, to the northeast. There the water rose more than 9 or 10 m up the shore {tinti05}. One calculation says it takes just over 1 minute to reach the first beaches {fornaciai19}. In the model the wave is higher than the real one and moves faster.',
      },
    },
    {
      id: 'y2019', kind: 'schematic', cam: [9.0, 4.4, 9.6], target: [0.3, 2.1, 0], fit: 1.15, cut: 8, night: 0.08, pulse: 1, lake: 0.76, plumeKm: 6.2, plume: 1, ash: 0.7, fountKm: 0.5, fount: 0.8, swell: 0, epoch: 4, from: vent, flow: 'ash', flowSet: 'ash', flowKm: 2.6, wave: { from: [1.5, 0.2], h: 0.03, at: 4, every: 20 },
      name: { es: '3 de julio de 2019', en: '3 July 2019' },
      text: {
        es: 'Una explosión de otro tamaño, en plena temporada de turismo. La columna llegó a entre 6 y 8 km, según el estudio {andronico21,giordano21,ripepe24}. Una nube de ceniza y rocas bajó la Sciara a unos 160 km/h y tocó el mar a los 28 segundos {ripepe24}. Hizo un tsunami chico. Murió una persona por el humo y el calor de los incendios {giordano21}.',
        en: 'An explosion on another scale, at the height of the tourist season. The column reached 6 to 8 km, depending on the study {andronico21,giordano21,ripepe24}. A cloud of ash and rock ran down the Sciara at about 160 km/h and touched the sea after 28 seconds {ripepe24}. It made a small tsunami. One person died from the smoke and heat of the fires {giordano21}.',
      },
    },
  ],
  marks: [
    { at: [0.85, 0.28, 0.2], side: 'l', kind: 'measured', stages: [0], text: { es: 'Sciara del Fuoco', en: 'Sciara del Fuoco' } },
    { at: [0.05, 0.8, 0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Cráteres', en: 'Craters' } },
    { at: [-0.9, 0.06, 2.4], side: 'l', kind: 'measured', stages: [0, 6], text: { es: 'Pueblo de Stromboli', en: 'Stromboli village' } },
    { at: [1.2, 0.02, 0.2], side: 'r', kind: 'measured', stages: [1, 5], text: { es: 'Acá está la orilla', en: 'The shore is here' } },
    { at: [3.6, -1.25, 0.4], side: 'r', kind: 'measured', stages: [1], text: { es: 'La Sciara sigue bajo el mar', en: 'The Sciara goes on under the sea' } },
    { at: [0.85, -1.35, 0.1], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Magma con poco gas · 1 a 3 km', en: 'Magma with little gas · 1 to 3 km' } },
    { at: [2.1, -9.9, 0.1], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Magma con mucho gas · 10 a 12 km', en: 'Magma with plenty of gas · 10 to 12 km' } },
    { at: [0.0, 0.5, 0.05], side: 'l', kind: 'inferred', stages: [3], text: { es: 'Acá se infla el gas', en: 'The gas swells here' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve de la isla (modelo Copernicus de 30 m), el fondo del mar (EMODnet, una medida cada 115 m, apenas suavizada) y la imagen satelital (Sentinel-2, julio de 2026).',
      en: 'The relief of the island (Copernicus 30 m model), the sea floor (EMODnet, one value every 115 m, slightly smoothed) and the satellite image (Sentinel-2, July 2026).' } },
    { kind: 'inferred', text: {
      es: 'La profundidad de los dos depósitos de magma {petrone22} y la zona donde se expande el gas {ripepe15}.',
      en: 'The depth of the two magma stores {petrone22} and the zone where the gas expands {ripepe15}.' } },
    { kind: 'schematic', text: {
      es: 'La forma de los depósitos y las capas, la ladera anterior a los grandes derrumbes, el hueco de 2002 y los colores del fondo. Para 2002 usamos un volumen total de unos 29 millones de m³, dentro de lo que calcula un estudio {fornaciai19}. Las olas son más altas y rápidas que las reales. No es un mapa de peligro.',
      en: 'The shape of the stores and the layers, the slope before the great collapses, the hollow of 2002 and the colours of the sea floor. For 2002 we used a total volume of about 29 million m³, within what one study calculates {fornaciai19}. The waves are higher and faster than the real ones. This is not a hazard map.' } },
  ],
  sections: [
    { id: 'time', h: { es: 'Poco más de un minuto', en: 'Just over a minute' }, p: [
      { es: 'En un tsunami por terremoto lejano puede haber horas para avisar. Acá la ladera que se cae está pegada al pueblo. Según un cálculo, la ola llega a las primeras playas con gente en poco más de 1 minuto y al puerto en menos de 7 {fornaciai19}.',
        en: 'With a tsunami from a distant earthquake there may be hours to give a warning. Here the slope that falls is right next to the village. One calculation has the wave reaching the first inhabited beaches in just over 1 minute and the harbour in under 7 {fornaciai19}.' },
      { es: 'En unos 30 minutos alcanzaría todas las islas vecinas. A Capri, frente a Nápoles, llegaría en 1 hora y 20 {fornaciai19}. Desde principios del siglo XX hubo seis tsunamis causados por derrumbes de la Sciara {fornaciai19}.',
        en: 'In about 30 minutes it would reach all the neighbouring islands. It would get to Capri, off Naples, in 1 hour 20 {fornaciai19}. Since the early 20th century there have been six tsunamis caused by collapses of the Sciara {fornaciai19}.' },
    ], charts: [{
      title: { es: 'Cuánto tarda la ola en llegar', en: 'How long the wave takes to arrive' },
      note: { es: 'Minutos desde el derrumbe. Son resultados de una simulación por computadora.', en: 'Minutes after the collapse. These are results from a computer simulation.' },
      domain: [0, 118], ticks: [0, 30, 60, 90].map((at) => ({ at, text: { es: `${at} min`, en: `${at} min` } })),
      rows: [
        { name: { es: 'Primeras playas con gente {fornaciai19}', en: 'First inhabited beaches {fornaciai19}' }, from: 0, to: 1.2, value: { es: 'poco más de 1 min', en: 'just over 1 min' }, strong: true },
        { name: { es: 'Puerto de Stromboli {fornaciai19}', en: 'Stromboli harbour {fornaciai19}' }, from: 0, to: 7, value: { es: 'menos de 7 min', en: 'under 7 min' }, strong: true },
        { name: { es: 'Todas las islas Eolias {fornaciai19}', en: 'All the Aeolian islands {fornaciai19}' }, from: 0, to: 30, value: { es: 'unos 30 min', en: 'about 30 min' } },
        { name: { es: 'Capri {fornaciai19}', en: 'Capri {fornaciai19}' }, from: 0, to: 80, value: { es: '1 h 20 min', en: '1 h 20 min' } },
      ] }] },
    { id: 'big', h: { es: 'Las explosiones grandes', en: 'The big explosions' }, p: [
      { es: 'Son raras. Un estudio cuenta 34 en 140 años {andronico21}. Otro cuenta 20 en 120 años, con una pausa de 44 años hasta 2003 {giordano21}. En 2019 hubo dos en menos de dos meses: el 3 de julio y el 28 de agosto {andronico21}.',
        en: 'They are rare. One study counts 34 in 140 years {andronico21}. Another counts 20 in 120 years, with a 44-year pause until 2003 {giordano21}. In 2019 there were two in under two months: on 3 July and 28 August {andronico21}.' },
      { es: 'En julio la gente que subía de excursión llegaba a la cima unas 2 o 3 horas más tarde {giordano21}. Por poco no había grupos arriba.',
        en: 'In July the guided walkers would have reached the summit some 2 to 3 hours later {giordano21}. It was a narrow escape for those groups.' },
      { es: 'Todavía se discute qué las dispara. Los cristales de la lava muestran que llegó magma fresco de abajo hasta pocos días antes {petrone22}. Otro trabajo propone que la causa es una burbuja de gas enorme que destapa el conducto desde arriba {giordano26}.',
        en: 'What sets them off is still debated. Crystals in the lava show that fresh magma arrived from below until a few days before {petrone22}. Another study proposes that the cause is an enormous gas bubble that uncorks the conduit from above {giordano26}.' },
    ], charts: [{
      title: { es: 'Hasta dónde subió la columna en 2019', en: 'How high the column rose in 2019' },
      note: { es: 'Altura estimada en km. La isla mide menos de 1 km.', en: 'Estimated height in km. The island is less than 1 km high.' },
      domain: [0, 10], ticks: [0, 2, 4, 6, 8, 10].map((at) => ({ at, text: { es: `${at} km`, en: `${at} km` } })),
      rows: [
        { name: { es: '3 de julio, según los depósitos {giordano21}', en: '3 July, from the deposits {giordano21}' }, from: 0, to: 8.4, value: { es: '8,4 km', en: '8.4 km' }, strong: true },
        { name: { es: '3 de julio, según otro estudio {andronico21}', en: '3 July, from another study {andronico21}' }, from: 0, to: 6, value: { es: 'hasta 6 km', en: 'up to 6 km' } },
        { name: { es: '28 de agosto {giordano21}', en: '28 August {giordano21}' }, from: 0, to: 6.4, value: { es: '6,4 km', en: '6.4 km' } },
      ] }] },
    { id: 'warn', h: { es: 'Un aviso de cinco minutos', en: 'A five-minute warning' }, p: [
      { es: 'Antes de cada explosión el volcán se infla un poquito. En las grandes empieza unos 10 minutos antes {ripepe21}. Con eso se armó una alarma automática. El 28 de agosto de 2019, todavía en prueba, avisó 5 minutos antes de la explosión y unos 9 antes de que el tsunami tocara la costa {ripepe21}.',
        en: 'Before each explosion the volcano swells very slightly. In the big ones this starts about 10 minutes ahead {ripepe21}. An automatic alarm was built on that. On 28 August 2019, while still being tested, it gave warning 5 minutes before the explosion and about 9 before the tsunami touched the coast {ripepe21}.' },
      { es: 'También hay aparatos en el mar, al lado de la Sciara, que reconocen un tsunami pocos segundos después de que empieza {ripepe24}. En una isla así no alcanza el tiempo para que alguien mire los datos y decida.',
        en: 'There are also instruments in the sea, beside the Sciara, that recognise a tsunami within seconds of its start {ripepe24}. On an island like this there is no time for someone to look at the data and decide.' },
      { es: 'Si vas de visita: preguntá al llegar cuál es la salida hacia las calles altas. Si suena la sirena, si hay una explosión muy fuerte o si el mar se retira, subí enseguida. No esperes a ver la ola.',
        en: 'If you visit: ask when you arrive which way leads to the higher streets. If the siren sounds, if there is a very strong explosion or if the sea draws back, go up at once. Do not wait to see the wave.' },
    ] },
    { id: 'middle', h: { es: 'El pueblo que se fue', en: 'The village that left' }, p: [
      { es: 'Unos arqueólogos y geólogos cavaron cerca del pueblo y encontraron tres capas que dejó el mar, todas de fines de la Edad Media {rosi19}. A principios del 1300 vivía bastante gente en la isla. Después de mediados de ese siglo se fue de golpe {rosi19}.',
        en: 'Archaeologists and geologists dug near the village and found three layers left by the sea, all from the late Middle Ages {rosi19}. In the early 1300s a good number of people lived on the island. After the middle of that century they left suddenly {rosi19}.' },
      { es: 'El escritor Petrarca contó una tormenta de mar que destrozó el puerto de Nápoles en noviembre de 1343. Los autores creen que pudo ser, en realidad, el tsunami de Stromboli, a 200 km {rosi19}. Es una hipótesis, no está probado.',
        en: 'The writer Petrarch described a sea storm that wrecked the port of Naples in November 1343. The authors think it may really have been the tsunami from Stromboli, 200 km away {rosi19}. It is a hypothesis, not proven.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Hace unos 85.000 años', en: 'About 85,000 years ago' }, what: { es: 'Empieza a crecer la isla actual. Al lado ya había un volcán más viejo, del que queda el peñón Strombolicchio {francalanci13}.', en: 'The present island begins to grow. Beside it there was already an older volcano, of which the Strombolicchio rock remains {francalanci13}.' } },
    { date: { es: 'Fines de la Edad Media', en: 'Late Middle Ages' }, what: { es: 'Tres tsunamis por derrumbes de la ladera. La isla queda abandonada {rosi19}.', en: 'Three tsunamis from collapses of the slope. The island is abandoned {rosi19}.' } },
    { date: { es: '1930', en: '1930' }, what: { es: 'La explosión más fuerte del último siglo largo {giordano21}.', en: 'The strongest explosion in more than a century {giordano21}.' } },
    { date: { es: '28 de diciembre de 2002', en: '28 December 2002' }, what: { es: 'Empieza a salir lava. Dos días después se cae parte de la Sciara y hay dos tsunamis {tinti05}.', en: 'Lava begins to flow. Two days later part of the Sciara falls and there are two tsunamis {tinti05}.' } },
    { date: { es: '5 de abril de 2003', en: '5 April 2003' }, what: { es: 'Primera explosión grande después de 44 años {giordano21}.', en: 'First big explosion in 44 years {giordano21}.' } },
    { date: { es: '2007', en: '2007' }, what: { es: 'Sale lava desde febrero y el 15 de marzo hay otra explosión grande {ripepe15,giordano21}.', en: 'Lava flows from February and on 15 March there is another big explosion {ripepe15,giordano21}.' } },
    { date: { es: 'Julio y agosto de 2019', en: 'July and August 2019' }, what: { es: 'Dos explosiones grandes en menos de dos meses, con nubes ardientes que llegan al mar {giordano21,andronico21}.', en: 'Two big explosions in under two months, with searing clouds that reach the sea {giordano21,andronico21}.' } },
  ],
};
