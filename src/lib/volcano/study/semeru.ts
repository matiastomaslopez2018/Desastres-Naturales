import type { VolcanoStudyData } from './types';
import { SEMERU_REFS } from './semeruRefs';

/*
 * Semeru por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un volcán que explota todos los días sin hacer daño, junta material en la cima y en los valles, y un día lo suelta todo (4 de diciembre de 2021).
 */
const QUIET = { plumeKm: 0.5, plume: 0.25, ash: 0.1, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const SEMERU: VolcanoStudyData = {
  num: 263300, dataUrl: '/data/volcano/semeru', model: 'semeru', imageDate: '2026-08-12', photoZoom: 2, refs: SEMERU_REFS,
  intro: {
    es: 'La montaña más alta de Java explota varias veces por día desde hace décadas, y casi siempre no pasa nada. El problema es lo que se va juntando. En diciembre de 2021 se soltó de golpe y arrasó un valle. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.',
    en: 'The highest mountain on Java has been exploding several times a day for decades, and almost always nothing happens. The trouble is what keeps piling up. In December 2021 it was all let loose at once and swept through a valley. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-10.6, 6.6, -13.2], target: [-3.1, 1.35, -3.4], fit: 1.2, cut: 8, night: 0, pulse: 0.2, lake: 3.47, ...QUIET,
      name: { es: 'La montaña más alta de Java', en: 'The highest mountain on Java' },
      text: {
        es: 'El Semeru tiene 3.676 m y son dos conos: el viejo, Mahameru, que es la cumbre, y el joven, Seloko, donde está el cráter activo {thouret07}. Del cráter baja una canaleta hacia el sudeste. Por ahí se va casi todo lo que cae {thouret07}. La franja gris que llega a los pueblos es el valle de Kobokan. La foto es de agosto de 2026.',
        en: 'Semeru is 3,676 m high and is made of two cones: the old one, Mahameru, which is the summit, and the young one, Seloko, which holds the active crater {thouret07}. A chute runs down from the crater to the southeast. Almost everything that falls goes that way {thouret07}. The grey strip that reaches the villages is the Kobokan valley. The photo is from August 2026.',
      },
    },
    {
      id: 'inside', kind: 'schematic', cam: [1.4, 1.0, 17.2], target: [0, -0.62, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.5, lake: 3.47, ...QUIET,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'Lo que mejor se conoce es la parte de arriba. La cima se hincha y se deshincha, y eso señala hacia el conducto, muy cerca del cráter {nishi07}. Lo de abajo es un dibujo: no encontramos un trabajo que diga a qué profundidad guarda el magma. El conducto está mucho más ancho de lo real.',
        en: 'The best known part is the top. The summit swells and shrinks, and that points to the conduit, very close to the crater {nishi07}. What lies below is drawn: we found no paper that says how deep the magma is stored. The conduit is much wider than it really is.',
      },
    },
    {
      id: 'breath', kind: 'inferred', cam: [0.5, 3.5, 3.1], target: [0, 2.85, 0], fit: 1.1, cut: 0, night: 0.15, pulse: 0.9, lake: 3.475, plumeKm: 0.5, plume: 0.12, ash: 0.1, fountKm: 0.03, fount: 0, swell: 1,
      name: { es: 'El volcán toma aire', en: 'The volcano breathes in' },
      text: {
        es: 'La lava que toca el aire se enfría y hace de tapa. Abajo, el gas sale del magma, forma burbujas y empuja {nishi07}. Entre 200 y 300 segundos antes de una explosión con ceniza, la cima se inclina cada vez más rápido {nishimura12}. Es muy poquito: como levantar una décima de milímetro la punta de una regla de un kilómetro {nishi07}. Acá está exageradísimo.',
        en: 'The lava that touches the air cools and acts as a lid. Below, gas leaves the magma, forms bubbles and pushes {nishi07}. Between 200 and 300 seconds before an explosion with ash, the summit tilts faster and faster {nishimura12}. It is tiny: like lifting one end of a one-kilometre ruler by a tenth of a millimetre {nishi07}. Here it is hugely exaggerated.',
      },
    },
    {
      id: 'daily', kind: 'schematic', cam: [-2.5, 4.3, -3.5], target: [-0.1, 3.7, 0], fit: 1.15, cut: 8, night: 0.45, pulse: 1, lake: 3.475, plumeKm: 0.9, plume: 0.85, ash: 0.85, fountKm: 0.2, fount: 0.6, swell: 0, burst: 9,
      name: { es: 'La explosión de cada día', en: 'The daily explosion' },
      text: {
        es: 'La tapa se rompe y sale una nube de ceniza de 400 a 1.000 m de alto {nishi07}. En 2005 pasaba unas 100 veces por día {nishi07}. Enseguida la cima empieza a hincharse de nuevo {nishi07}. Acá explota cada 9 segundos; en la realidad pasan de varios minutos a algunas decenas {nishi07}.',
        en: 'The lid breaks and a cloud of ash 400 to 1,000 m high comes out {nishi07}. In 2005 it happened about 100 times a day {nishi07}. Straight away the summit starts to swell again {nishi07}. Here it explodes every 9 seconds; in reality several minutes to a few tens of minutes go by {nishi07}.',
      },
    },
    {
      id: 'load', kind: 'schematic', cam: [-0.75, 4.25, -1.25], target: [-0.05, 3.5, -0.03], fit: 1.1, cut: 8, night: 0.35, pulse: 0.8, lake: 3.53, lakeFrom: 3.46, plumeKm: 0.6, plume: 0.3, ash: 0.15, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: '2009 a 2021: se va cargando', en: '2009 to 2021: loading up' },
      text: {
        es: 'Desde 2009 creció en el cráter un domo, un montón de lava espesa que no llega a correr {albino26}. En julio de 2021 tenía 1,35 millones de m³, unas 540 piletas olímpicas {albino26}. Mientras tanto, el material que caía rellenó las canaletas de la ladera, en partes con más de 75 m {albino26}. La forma y la velocidad son un dibujo.',
        en: 'From 2009 a dome grew in the crater, a heap of lava too thick to flow {albino26}. In July 2021 it held 1.35 million m³, about 540 Olympic pools {albino26}. Meanwhile, the falling material filled the chutes on the slope, in places by more than 75 m {albino26}. The shape and speed are drawn.',
      },
    },
    {
      id: 'dec4', kind: 'schematic', cam: [-13.6, 7.6, -14.6], target: [-2.4, 3.0, -2.6], fit: 1.25, cut: 8, night: 0.12, pulse: 1, lake: 3.45, plumeKm: 8, plume: 1, ash: 1, fountKm: 0.3, fount: 0.25, swell: 0, ashfall: 0.55, flow: 'ash', flowSet: 'ash',
      name: { es: '4 de diciembre de 2021', en: '4 December 2021' },
      text: {
        es: 'El domo se desarmó y una nube ardiente, mezcla de gas, ceniza y bloques calientes, bajó por el valle de Kobokan {albino26}. Movió 29,1 millones de m³: más de 20 veces el domo {albino26}. Murieron 51 personas {natech26}. El recorrido sale del relieve y de la foto, y sigue más allá del borde del bloque. La nube está dibujada.',
        en: 'The dome fell apart and a searing cloud, a mix of gas, ash and hot blocks, ran down the Kobokan valley {albino26}. It moved 29.1 million m³: more than 20 times the dome {albino26}. 51 people died {natech26}. The route comes from the terrain and the photo, and goes on beyond the edge of the block. The cloud is drawn.',
      },
    },
    {
      id: 'rain', kind: 'schematic', cam: [-10.6, 5.4, -12.4], target: [-3.7, 0.9, -4.1], fit: 1.25, cut: 8, night: 0.25, pulse: 0.3, lake: 3.46, plumeKm: 0.6, plume: 0.3, ash: 0.2, fountKm: 0.03, fount: 0, swell: 0, ashfall: 0.25, flow: 'mud', flowSet: 'lluvia',
      name: { es: 'Llueve y baja el barro', en: 'It rains and the mud comes down' },
      text: {
        es: 'En esa ladera caen unos 3.700 mm de lluvia por año {gomez10}. El agua junta la ceniza y las piedras sueltas y arma ríos de barro, los lahares. Son decenas por año, en los valles del sur y del sudeste, hasta a 20 km {thouret07}. Los recorridos salen del relieve.',
        en: 'About 3,700 mm of rain a year fall on that slope {gomez10}. The water picks up ash and loose stones and makes rivers of mud, called lahars. There are tens of them each year, in the southern and southeastern valleys, as far as 20 km away {thouret07}. The routes come from the terrain.',
      },
    },
  ],
  marks: [
    { at: [0.25, 3.68, 0.45], side: 'l', kind: 'measured', stages: [0], text: { es: 'Mahameru, la cumbre', en: 'Mahameru, the summit' } },
    { at: [0, 3.52, -0.05], side: 'r', kind: 'measured', stages: [0], text: { es: 'Cráter activo', en: 'Active crater' } },
    { at: [-4.4, 1.35, -3.5], side: 'r', kind: 'measured', stages: [0, 5, 6], text: { es: 'Valle de Kobokan', en: 'Kobokan valley' } },
    { at: [-2.5, 1.6, 0.05], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Cono viejo', en: 'Old cone' } },
    { at: [0.95, 2.65, 0.05], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Cono joven', en: 'Young cone' } },
    { at: [0.1, 2.4, 0.1], side: 'l', kind: 'inferred', stages: [1, 2], text: { es: 'Acá se junta la presión', en: 'Pressure builds here' } },
    { at: [1.75, -3.1, 0.1], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Depósito · profundidad desconocida', en: 'Store · unknown depth' } },
    { at: [0, 3.48, 0], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Tapa de lava fría', en: 'Lid of cold lava' } },
    { at: [0, 3.54, 0], side: 'r', kind: 'schematic', stages: [4], text: { es: 'Domo de lava', en: 'Lava dome' } },
    { at: [-7.0, 0.85, -7.5], side: 'r', kind: 'measured', stages: [0, 5, 6], text: { es: 'Pueblos', en: 'Villages' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 12 de agosto de 2026). El humo del cráter y unas nubes se taparon con fotos de agosto y septiembre del mismo año. También las inclinaciones de la cima y los volúmenes.', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 12 August 2026). The smoke from the crater and a few clouds were covered with photos from August and September of the same year. Also the tilts of the summit and the volumes.' } },
    { kind: 'inferred', text: { es: 'El lugar donde se junta la presión sale de cómo se inclina la cima antes de cada explosión.', en: 'The place where pressure builds comes from how the summit tilts before each explosion.' } },
    { kind: 'schematic', text: { es: 'Las capas, el contacto entre los dos conos, el domo y todo lo que hay bajo la montaña son un dibujo. El relieve se midió antes de 2021, así que el cráter y la canaleta de hoy no son iguales, y el modelo usa el mismo terreno en todas las etapas.', en: 'The layers, the contact between the two cones, the dome and everything below the mountain are drawn. The terrain was measured before 2021, so today’s crater and chute are not the same, and the model uses the same ground in every stage.' } },
  ],
  sections: [
    {
      id: 'clock', h: { es: 'Explota como un reloj', en: 'It explodes like clockwork' },
      p: [
        {
          es: 'Explotar varias veces por día es lo normal en el Semeru {thouret07}. Un trabajo cuenta una explosión cada 15 minutos, en promedio, desde 1967 {gomez10}. Eso no quiere decir que sea más fuerte que otros: la mayoría de esas explosiones es chica.',
          en: 'Exploding several times a day is normal for Semeru {thouret07}. One paper counts an explosion every 15 minutes, on average, since 1967 {gomez10}. That does not mean it is stronger than others: most of those explosions are small.',
        },
        {
          es: 'Hay dos tipos. Las que tiran ceniza se preparan durante varios minutos y la hinchazón se acelera al final. Las que solo tiran vapor, con un ruido fuerte, se preparan en 20 segundos y sin acelerar {nishimura12}. En las dos, cuanto más se hincha la cima, más grande es lo que viene {nishimura12}.',
          en: 'There are two kinds. Those that throw out ash take several minutes to prepare, and the swelling speeds up at the end. Those that only throw out steam, with a loud noise, prepare in 20 seconds and without speeding up {nishimura12}. In both, the more the summit swells, the bigger what comes next {nishimura12}.',
        },
      ],
      charts: [{
        title: { es: 'Cuánto antes empieza a hincharse la cima', en: 'How long before it the summit starts to swell' }, domain: [0, 330],
        note: { es: 'En segundos antes de la explosión. Para las de ceniza, la barra va del valor menor al mayor.', en: 'In seconds before the explosion. For the ones with ash, the bar goes from the lowest to the highest value.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 100, text: { es: '100', en: '100' } }, { at: 200, text: { es: '200', en: '200' } }, { at: 300, text: { es: '300 s', en: '300 s' } }],
        rows: [
          { name: { es: 'Solo vapor {nishimura12}', en: 'Steam only {nishimura12}' }, from: 0, to: 20, value: { es: '20', en: '20' } },
          { name: { es: 'Con ceniza {nishimura12}', en: 'With ash {nishimura12}' }, from: 200, to: 300, value: { es: '200 a 300', en: '200 to 300' }, strong: true },
        ],
      }],
    },
    {
      id: 'slow', h: { es: 'La señal lenta', en: 'The slow signal' },
      p: [
        {
          es: 'Debajo del vaivén de cada explosión hay otro movimiento, más lento. En diciembre de 2005 la cima se fue inclinando durante 13 días seguidos, y el 22 bajaron tres nubes ardientes, de hasta 2,5 km {nishi07}. La idea es que cada explosión no descarga todo: algo de presión queda y se acumula más abajo en el conducto {nishi07}.',
          en: 'Beneath the back and forth of each explosion there is another, slower movement. In December 2005 the summit kept tilting for 13 days in a row, and on the 22nd three searing clouds came down, up to 2.5 km {nishi07}. The idea is that each explosion does not release everything: some pressure stays and builds up lower in the conduit {nishi07}.',
        },
        {
          es: 'Por eso los autores recomiendan cuidado con subir a la cima cuando la hinchazón lenta sigue y sigue {nishi07}. Es una pista, no una fecha.',
          en: 'That is why the authors advise caution about climbing to the summit when the slow swelling goes on and on {nishi07}. It is a clue, not a date.',
        },
      ],
    },
    {
      id: 'y2021', h: { es: 'Lo que pasó en 2021', en: 'What happened in 2021' },
      p: [
        {
          es: 'Desde 2018 el material empezó a irse más hacia el este, porque las canaletas de siempre se habían llenado {albino26}. El 4 de diciembre de 2021 se soltó el domo y también mucho de lo que estaba apoyado en la ladera: lo que se movió fue más de 20 veces el volumen del domo {albino26}.',
          en: 'From 2018 the material began to go further east, because the usual chutes had filled up {albino26}. On 4 December 2021 the dome let go, and so did much of what was resting on the slope: what moved was more than 20 times the volume of the dome {albino26}.',
        },
        {
          es: 'La ceniza subió hasta 15 km {tec26}. En el distrito de Lumajang quedaron destruidas unas 1.600 hectáreas de bosque, casi 890 de arroz y otros cultivos, y 91 de zonas habitadas {area23}. Parte de esas casas estaba en suelo que el plan oficial reservaba para conservación {area23}. Exactamente un año después, el 4 de diciembre de 2022, volvió a pasar y hubo que evacuar a miles de personas {comm25}.',
          en: 'The ash rose as high as 15 km {tec26}. In Lumajang district about 1,600 hectares of forest were destroyed, along with almost 890 of rice and other crops and 91 of inhabited areas {area23}. Some of those homes stood on land that the official plan set aside for conservation {area23}. Exactly a year later, on 4 December 2022, it happened again and thousands of people had to be evacuated {comm25}.',
        },
      ],
      charts: [{
        title: { es: 'Volúmenes para comparar', en: 'Volumes to compare' }, domain: [0, 32],
        note: { es: 'En millones de metros cúbicos. El de los ríos de barro es un mínimo: cada uno de los grandes pasó de 5.', en: 'In millions of cubic metres. The figure for the mudflows is a minimum: each of the large ones exceeded 5.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 10, text: { es: '10', en: '10' } }, { at: 20, text: { es: '20', en: '20' } }, { at: 30, text: { es: '30', en: '30' } }],
        rows: [
          { name: { es: 'El domo, julio de 2021 {albino26}', en: 'The dome, July 2021 {albino26}' }, from: 0, to: 1.35, value: { es: '1,35', en: '1.35' } },
          { name: { es: 'Un río de barro grande {thouret07}', en: 'One large mudflow {thouret07}' }, from: 0, to: 5, value: { es: 'más de 5', en: 'over 5' } },
          { name: { es: 'Lo que se movió en diciembre de 2021 {albino26}', en: 'What moved in December 2021 {albino26}' }, from: 0, to: 29.1, value: { es: '29,1', en: '29.1' }, strong: true },
        ],
      }],
    },
    {
      id: 'mud', h: { es: 'La montaña se deshace todos los años', en: 'The mountain crumbles every year' },
      p: [
        {
          es: 'En otros volcanes, los ríos de barro van aflojando después de una erupción grande. En el Semeru no: como explota todos los días, siempre hay ceniza nueva para llevar {thouret07}. En 2000, en un solo valle, el agua se llevó el equivalente a una capa de 27 cm de toda la cuenca en un año {thouret07}.',
          en: 'At other volcanoes, mudflows ease off after a large eruption. Not at Semeru: because it explodes every day, there is always new ash to carry away {thouret07}. In 2000, in a single valley, the water carried off the equivalent of a 27 cm layer over the whole basin in one year {thouret07}.',
        },
        {
          es: 'Después de cada nube ardiente, los ríos se llenan y se vacían de material durante más de 15 años {thouret14}. Desde 1884 hubo al menos cinco ríos de barro gigantes, y el de 1909 arrasó la ciudad de Lumajang, a 35 km {thouret07}.',
          en: 'After each searing cloud, the rivers fill up with material and empty out again for more than 15 years {thouret14}. Since 1884 there have been at least five giant mudflows, and the one in 1909 devastated the city of Lumajang, 35 km away {thouret07}.',
        },
      ],
    },
    {
      id: 'flute', h: { es: 'Un volcán que suena como una flauta', en: 'A volcano that sounds like a flute' },
      p: [
        {
          es: 'En 1992 los aparatos registraron un temblor muy ordenado: una nota base y hasta 11 notas que la acompañaban {schlindwein95}. Una explicación es que el gas vibra dentro de un hueco, como el aire en una flauta dulce {schlindwein95}.',
          en: 'In 1992 instruments recorded a very orderly tremor: a base note and up to 11 notes along with it {schlindwein95}. One explanation is that gas vibrates inside a cavity, like the air in a recorder {schlindwein95}.',
        },
        {
          es: 'En 2009, con el cráter tapado por lava dura, se midieron 25 temblores parecidos. La nota base era de 0,5 a 2 vibraciones por segundo, demasiado grave para oírla {konst13}. Muchos empezaban justo después de una explosión {konst13}.',
          en: 'In 2009, with the crater plugged by hard lava, 25 similar tremors were measured. The base note was 0.5 to 2 vibrations per second, too low to hear {konst13}. Many began right after an explosion {konst13}.',
        },
      ],
    },
    {
      id: 'people', h: { es: 'Vivir al pie', en: 'Living at its foot' },
      p: [
        {
          es: 'En las laderas y la llanura del este, el sur y el sudeste viven unas 950.000 personas, y al menos 50.000 están expuestas a la actividad de todos los días {thouret23}. Los vecinos conocen al volcán y están acostumbrados a que explote {comm25}. Eso ayuda, pero también puede jugar en contra el día que es distinto.',
          en: 'About 950,000 people live on the slopes and plain to the east, south and southeast, and at least 50,000 are exposed to the everyday activity {thouret23}. Local people know the volcano and are used to its explosions {comm25}. That helps, but it can also work against them on the day it is different.',
        },
        {
          es: 'Después de 2021 se encuestó a 100 afectados: 7 de cada 10 se enteraron por un vecino y 8 de cada 10 sintieron pánico {evac25}. Lo que más demoró la salida fue la falta de información, no tener un plan, los malos accesos y no querer dejar la casa o a la familia {evac25}. Los jóvenes de dos pueblos pusieron sus propias cámaras para vigilar el valle {comm25}.',
          en: 'After 2021, 100 affected people were surveyed: 7 in 10 heard about it from a neighbour and 8 in 10 felt panic {evac25}. What delayed leaving the most was lack of information, not having a plan, poor access and not wanting to leave home or family {evac25}. Young people from two villages set up their own cameras to watch the valley {comm25}.',
        },
      ],
    },
    {
      id: 'watch', h: { es: 'Dónde está el peligro', en: 'Where the danger is' },
      p: [
        {
          es: 'Hay tres zonas {thouret07}. Un triángulo abierto hacia el sudeste, por donde bajan las nubes ardientes, que llegaron hasta a 11 km de la cima. Los valles del sur y del sudeste, hasta 20 km, por el barro. Y los valles más lejanos, hasta 35 km, si algún día se cae un pedazo de la montaña {thouret07}.',
          en: 'There are three zones {thouret07}. A triangle open to the southeast, where the searing clouds come down, which have reached as far as 11 km from the summit. The southern and southeastern valleys, up to 20 km, because of the mud. And the more distant valleys, up to 35 km, if a piece of the mountain ever falls {thouret07}.',
        },
        {
          es: 'La regla práctica es no quedarse en el fondo de un valle si llueve arriba, aunque donde estés no caiga una gota. Y mirar siempre el nivel de alerta oficial. Los satélites muestran que el material viejo del sudeste todavía se asienta unos 5 cm por año {albino26}.',
          en: 'The practical rule is not to stay on a valley floor if it is raining higher up, even if not a drop falls where you are. And always check the official alert level. Satellites show that the old material in the southeast is still settling by about 5 cm a year {albino26}.',
        },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1818', en: '1818' }, what: { es: 'Empieza el registro escrito de sus erupciones {thouret07}.', en: 'The written record of its eruptions begins {thouret07}.' } },
    { date: { es: '1895', en: '1895' }, what: { es: 'Lava por la parte baja de la ladera {thouret07}.', en: 'Lava from the lower slope {thouret07}.' } },
    { date: { es: '1909', en: '1909' }, what: { es: 'Los ríos de barro arrasan Lumajang {thouret07}.', en: 'Mudflows devastate Lumajang {thouret07}.' } },
    { date: { es: '1941 y 1942', en: '1941 and 1942' }, what: { es: 'Otra vez lava por la ladera baja {thouret07}.', en: 'Lava from the lower slope again {thouret07}.' } },
    { date: { es: 'Desde 1967', en: 'Since 1967' }, what: { es: 'Explosiones casi sin pausa {gomez10}.', en: 'Explosions almost without a break {gomez10}.' } },
    { date: { es: '22 de diciembre de 2005', en: '22 December 2005' }, what: { es: 'Tres nubes ardientes, después de 13 días de hinchazón {nishi07}.', en: 'Three searing clouds, after 13 days of swelling {nishi07}.' } },
    { date: { es: '4 de diciembre de 2021', en: '4 December 2021' }, what: { es: 'Se derrumba el domo; 51 muertos {natech26}.', en: 'The dome collapses; 51 deaths {natech26}.' } },
    { date: { es: '4 de diciembre de 2022', en: '4 December 2022' }, what: { es: 'Nueva erupción y miles de evacuados {comm25}.', en: 'New eruption and thousands evacuated {comm25}.' } },
  ],
};
