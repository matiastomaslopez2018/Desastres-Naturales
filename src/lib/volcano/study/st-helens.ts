import type { VolcanoStudyData } from './types';
import { ST_HELENS_REFS } from './stHelensRefs';

/*
 * Monte Santa Helena por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El modelo está girado: se mira desde el oeste, x va hacia el SUR y z hacia el OESTE, así el corte pasa por el derrumbe de 1980 (el norte queda a la izquierda).
 * Las profundidades publicadas bajo la superficie se pasan a altura restando 2 km; las de {blundy08} ya son bajo el nivel del mar.
 */
const calm = { plumeKm: 0.4, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0 };

export const ST_HELENS: VolcanoStudyData = {
  num: 321050, dataUrl: '/data/volcano/st-helens', model: 'st-helens', imageDate: '2025-08-22', refs: ST_HELENS_REFS,
  intro: {
    es: 'El 18 de mayo de 1980 la ladera norte de esta montaña se derrumbó entera y destapó el magma que tenía adentro. Este bloque de 16 × 16 km usa tres relieves medidos: antes de 1980, octubre de 1980 y hoy. Lo mirás desde el oeste, con el norte a la izquierda. La altura no está exagerada.',
    en: 'On 18 May 1980 the whole north side of this mountain collapsed and uncovered the magma inside it. This 16 × 16 km block uses three measured surfaces: before 1980, October 1980 and today. You are looking from the west, with north on the left. There is no vertical exaggeration.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-8.6, 6.8, 4.6], target: [-0.7, 1.45, 0], cut: 8, night: 0, pulse: 0.1, lake: 1.4, ...calm, plume: 0.12, from: [0.45, 2.2, 0], epoch: 2,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el noroeste. A la montaña le falta la cima y todo un costado: queda una herradura abierta hacia el norte. Adentro hay domos de lava de 1980 a 1986 y de 2004 a 2008, y un glaciar que se formó después del derrumbe {dzurisin18,walder08}. La foto satelital es del 22 de agosto de 2025.',
        en: 'You are looking from the northwest. The mountain is missing its summit and one whole side: what remains is a horseshoe open to the north. Inside are lava domes from 1980 to 1986 and from 2004 to 2008, and a glacier that formed after the collapse {dzurisin18,walder08}. The satellite photo is from 22 August 2025.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.2, -1.4, 28], target: [0, -5.0, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.2, lake: 1.75, ...calm, swell: 0.03, epoch: 2,
      name: { es: 'De dónde viene el magma', en: 'Where the magma comes from' },
      text: {
        es: 'No es una cueva llena de lava. Es una zona de roca caliente con poco líquido entre los cristales, de unos 5 a 7 km de ancho y entre 6 y 15 km de profundidad {ulberg20}. Está corrida hacia el sur, y lo más líquido parece juntarse arriba, a 4 a 6 km {kiser18}. Los cristales de 1980 cuentan algo parecido: ese magma estaba entre 5 y 11 km bajo el nivel del mar {blundy08}.',
        en: 'It is not a cave full of lava. It is a zone of hot rock with a little liquid between the crystals, about 5 to 7 km wide and 6 to 15 km deep {ulberg20}. It is offset to the south, and the most liquid part seems to gather at the top, at 4 to 6 km {kiser18}. The crystals from 1980 tell a similar story: that magma was stored 5 to 11 km below sea level {blundy08}.',
      },
    },
    {
      id: 'bulge', kind: 'measured', cam: [-1.9, 2.9, 6.0], target: [-0.35, 2.0, 0], fit: 1.35, cut: 0, night: 0, pulse: 0.45, lake: 1.98, plumeKm: 0.9, plume: 0.35, ash: 0.6, fountKm: 0.03, fount: 0, swell: 0, from: [0.02, 2.82, 0], epoch: 0, bulge: 1, bulgeFrom: 0, ventX: -0.46,
      name: { es: 'Marzo a mayo de 1980: el bulto', en: 'March to May 1980: the bulge' },
      text: {
        es: 'El magma no salió: se metió dentro del cono y empujó la ladera norte hacia afuera. El bulto llegó a medir 1,8 km de ancho y crecía entre 1,5 y 2 metros por día {siebert23}. Para el 12 de mayo sobresalía unos 150 m {siebert23}. Adentro había cerca de 0,11 km³ de magma {siebert23}. El movimiento de dos meses pasa acá en segundos.',
        en: 'The magma did not come out: it forced its way into the cone and pushed the north side outwards. The bulge grew to 1.8 km across and moved 1.5 to 2 metres per day {siebert23}. By 12 May it stood out by about 150 m {siebert23}. Inside there was close to 0.11 km³ of magma {siebert23}. Two months of movement take a few seconds here.',
      },
    },
    {
      id: 'slide', kind: 'inferred', cam: [-4.2, 4.1, 8.4], target: [-1.5, 1.95, 0], fit: 1.4, cut: 0, night: 0, pulse: 0.5, lake: 1.75, ...calm, epoch: 1, epochFrom: 0, bulge: 1, ventX: -0.46,
      name: { es: '8:32, la ladera se cae', en: '8:32 a.m., the side falls' },
      text: {
        es: 'Un sismo de magnitud 5,1 la soltó. No cayó de una vez: primero un bloque, atrás otro, y el resto a pedazos {siebert23}. A los 26 segundos de empezar a moverse, el primero había bajado 700 m y ya iba a unos 50 m por segundo {siebert23}. Son cerca de 3 km³ en total. Las rocas al rojo que quedan a la vista son el magma que estaba escondido. El antes y el después son medidos; el camino entre uno y otro es una animación.',
        en: 'A magnitude 5.1 earthquake set it off. It did not fall all at once: first one block, then another behind it, and the rest in pieces {siebert23}. Within 26 seconds of starting to move, the first had dropped 700 m and was already moving at about 50 m per second {siebert23}. In total it was about 3 km³. The red-hot rock that comes into view is the magma that had been hidden. The before and after are measured; the path between them is an animation.',
      },
    },
    {
      id: 'blast', kind: 'schematic', cam: [-10.5, 6.6, 11.5], target: [-2.6, 1.7, 0], fit: 1.4, cut: 8, night: 0, pulse: 0.5, lake: 1.75, ...calm, epoch: 1, epochFrom: 0, bulge: 1, blast: true, ventX: -0.46,
      name: { es: 'La explosión de costado', en: 'The sideways blast' },
      text: {
        es: 'Al perder la tapa, el magma explotó como una botella que se destapa, pero hacia el norte y no hacia arriba. La primera explosión llegó unos 30 segundos después del sismo {brand23}. Una nube de ceniza y rocas calientes corrió pegada al suelo, llegó a 30 km en unos cinco minutos {brand23} y arrasó 600 km² {siebert23}. La forma de la nube es un dibujo, y acá se corta en el borde del bloque.',
        en: 'With its lid gone, the magma exploded like an uncorked bottle, but to the north instead of upwards. The first explosion came about 30 seconds after the earthquake {brand23}. A cloud of ash and hot rock raced along the ground, reached 30 km in about five minutes {brand23} and devastated 600 km² {siebert23}. The shape of the cloud is a drawing, and here it is cut off at the edge of the block.',
      },
    },
    {
      id: 'plinian', kind: 'schematic', cam: [-8.5, 5.0, 22], target: [0, 4.6, 0], fit: 1.2, cut: 0, night: 0.12, pulse: 0.95, lake: 1.9, plumeKm: 12, plume: 1, ash: 1, fountKm: 0.25, fount: 0.35, swell: 0.04, from: [0.05, 1.9, 0], epoch: 1,
      name: { es: 'La columna de ceniza', en: 'The ash column' },
      text: {
        es: 'Con el conducto abierto, el magma de más abajo salió durante horas. La boca quedó 1 km por debajo de la vieja cima y la columna llegó a 30 km de alto {siebert23}; acá está dibujada hasta 12 para que entre en la imagen. Lo más fuerte fue entre las 15:00 y las 17:15 {brand23}. A más de 200 km de distancia el día se puso oscuro {siebert23}.',
        en: 'With the conduit open, magma from further down poured out for hours. The vent was now 1 km below the old summit and the column reached 30 km high {siebert23}; here it is drawn up to 12 so that it fits in the picture. The strongest phase was from 3:00 to 5:15 p.m. {brand23}. More than 200 km away, day turned to darkness {siebert23}.',
      },
    },
    {
      id: 'domes', kind: 'inferred', cam: [-3.6, 4.1, 1.5], target: [0.25, 1.95, 0], fit: 1.35, cut: 8, night: 0.12, pulse: 0.45, lake: 1.75, plumeKm: 0.7, plume: 0.3, ash: 0.1, fountKm: 0.03, fount: 0, swell: 0, from: [0.4, 2.2, 0], epoch: 2, epochFrom: 1,
      name: { es: 'La montaña se rehace', en: 'The mountain rebuilds itself' },
      text: {
        es: 'Después de 1980 la lava salió casi sin explotar, tan espesa que se apiló. El primer domo creció hasta 1986. Tras 18 años de calma, en octubre de 2004 empezó otro, más al sur {pallister08,schilling08}. Al crecer partió el glaciar en dos y lo apretó contra las paredes {walder08}. El principio y el final son medidos; el crecimiento está simplificado.',
        en: 'After 1980 the lava came out almost without exploding, so thick that it piled up. The first dome grew until 1986. After 18 years of calm, in October 2004 another one began, further south {pallister08,schilling08}. As it grew it split the glacier in two and squeezed it against the walls {walder08}. The start and the end are measured; the growth is simplified.',
      },
    },
    {
      id: 'now', kind: 'inferred', cam: [-1.8, 1.0, 14.5], target: [0.1, -1.0, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.3, lake: 1.75, ...calm, plume: 0.12, swell: 0.05, from: [0.45, 2.2, 0], epoch: 2,
      name: { es: 'Qué pasa ahora', en: 'What is happening now' },
      text: {
        es: 'Sigue activo por dentro. Entre 2008 y 2024 se contaron 31.133 sismos chicos. La mayoría ocurre en los primeros 4 km, y desde 2016 también hay más abajo, entre 4 y 12 km {hirao25}. La explicación propuesta es que el magma larga gas y vuelve a subir la presión {hirao25}. No quiere decir que vaya a hacer erupción pronto. El latido está exagerado.',
        en: 'It is still active inside. Between 2008 and 2024, 31,133 small earthquakes were counted. Most happen in the top 4 km, and since 2016 there have also been some deeper down, between 4 and 12 km {hirao25}. The proposed explanation is that the magma gives off gas and pressure builds up again {hirao25}. This does not mean it is about to erupt. The pulsing is exaggerated.',
      },
    },
  ],
  marks: [
    { at: [1.1, 2.5, 0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Borde sur, la cima de hoy', en: 'South rim, today’s summit' } },
    { at: [0.1, 2.27, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Domos de lava', en: 'Lava domes' } },
    { at: [-4.6, 1.2, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Llanura cubierta por el derrumbe', en: 'Plain covered by the landslide' } },
    { at: [1.75, -3.2, 0.3], side: 'r', kind: 'inferred', stages: [1], text: { es: 'La parte más líquida', en: 'The most liquid part' } },
    { at: [3.2, -7.0, 0.3], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Cristales con algo de magma', en: 'Crystals with some magma' } },
    { at: [-4.6, -4.4, 0], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Roca vieja con intrusiones', en: 'Old rock with intrusions' } },
    { at: [-4.2, 0.5, 0], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Base del volcán', en: 'Base of the volcano' } },
    { at: [-0.35, 2.05, 0.05], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Magma metido en el cono', en: 'Magma inside the cone' } },
    { at: [-0.98, 2.42, 0], side: 'l', kind: 'measured', stages: [2], text: { es: 'El bulto', en: 'The bulge' } },
    { at: [0.05, 2.82, 0], side: 'r', kind: 'measured', stages: [2], text: { es: 'La cima se hunde y se agrieta', en: 'The summit sinks and cracks' } },
    { at: [1.0, 2.35, 0], side: 'r', kind: 'measured', stages: [3], text: { es: 'Esta parte no se movió', en: 'This part did not move' } },
    { at: [0.05, 1.92, 0], side: 'r', kind: 'inferred', stages: [5], text: { es: 'Boca de la erupción', en: 'Eruption vent' } },
    { at: [-0.05, 2.18, 0], side: 'l', kind: 'measured', stages: [6], text: { es: 'Domo de 1980 a 1986', en: '1980 to 1986 dome' } },
    { at: [0.5, 2.27, 0], side: 'r', kind: 'measured', stages: [6], text: { es: 'Domo de 2004 a 2008', en: '2004 to 2008 dome' } },
    { at: [-0.35, 0.0, 0], side: 'l', kind: 'inferred', stages: [7], text: { es: 'La mayoría de los sismos', en: 'Most of the earthquakes' } },
    { at: [1.6, -3.2, 0.3], side: 'r', kind: 'inferred', stages: [7], text: { es: 'Magma que larga gas', en: 'Magma giving off gas' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'Los tres relieves del Servicio Geológico de Estados Unidos (curvas de nivel de 1952, cráter del 23 de octubre de 1980 y relieve actual) y la imagen satelital (Sentinel-2, agosto de 2025). El tamaño y la velocidad del bulto y los tiempos del derrumbe salen de trabajos publicados.',
      en: 'The three U.S. Geological Survey surfaces (1952 contour lines, the crater on 23 October 1980 and today’s relief) and the satellite image (Sentinel-2, August 2025). The size and speed of the bulge and the timing of the collapse come from published studies.' } },
    { kind: 'inferred', text: {
      es: 'El tamaño y la profundidad del reservorio, el magma metido en el cono y los planos por los que resbalaron los bloques. Se deducen de ondas sísmicas, cristales, fotos y mediciones de aquel momento. El volumen que falta es una resta nuestra entre dos relieves.',
      en: 'The size and depth of the reservoir, the magma inside the cone and the planes along which the blocks slid. They are deduced from seismic waves, crystals, photos and measurements made at the time. The missing volume is our own subtraction of two surfaces.' } },
    { kind: 'schematic', text: {
      es: 'La forma de los cuerpos de magma y del conducto, los tipos de roca y su espesor, y la nube de la explosión. El derrumbe se mueve como tres bloques que se estiran, y se frena dentro de la imagen; el real siguió más allá del bloque. Alrededor del cráter, el relieve de 1980 se completó con un vuelo de 1987 y, donde no había datos, con el de hoy. La foto es de 2025: el bosque, la nieve y la ladera arrasada de 1980 están pintados.',
      en: 'The shape of the magma bodies and the conduit, the rock types and their thickness, and the blast cloud. The landslide moves as three blocks that stretch, and it stops within the picture; the real one went on beyond the block. Around the crater, the 1980 surface was completed with a 1987 aerial survey and, where there was no data, with today’s. The photo is from 2025: the forest, the snow and the devastated slope of 1980 are painted.' } },
  ],
  sections: [
    { id: 'why', h: { es: 'Por qué hay un volcán ahí', en: 'Why there is a volcano there' }, p: [
      { es: 'Es uno de los volcanes de la cordillera de las Cascadas, que existe porque el fondo del Pacífico se mete por debajo de América del Norte. Lo raro es su lugar: está unos 50 km al oeste de la línea principal de volcanes, sobre una zona fría donde no debería fundirse nada. El magma tendría que venir de más al este, del lado del monte Adams {hansen16}.',
        en: 'It is one of the volcanoes of the Cascade Range, which exists because the Pacific floor is sinking beneath North America. What is odd is its position: it lies some 50 km west of the main line of volcanoes, above a cold zone where nothing should melt. Its magma would have to come from further east, from the Mount Adams side {hansen16}.' },
      { es: 'Tiene 300.000 años de historia, pero la montaña que se cayó era muy joven. Casi todo el cono se hizo en los últimos 4.000 años, y la cima terminó de crecer recién hacia 1720 {clynne05}. Antes ya se había derrumbado: hace unos 20.000 años un derrumbe por lo menos el doble de grande que el de 1980 tapó el río Lewis, al sur {clynne05}.',
        en: 'It has a 300,000-year history, but the mountain that fell was very young. Almost the whole cone was built in the last 4,000 years, and its summit only finished growing around 1720 {clynne05}. It had collapsed before: about 20,000 years ago a landslide at least twice as large as the one in 1980 blocked the Lewis River, to the south {clynne05}.' },
    ] },
    { id: 'magma', h: { es: 'Dónde guarda el magma', en: 'Where it stores its magma' }, p: [
      { es: 'Pocos volcanes se estudiaron tanto por dentro. Aun así los métodos no coinciden del todo, porque cada uno ve una cosa distinta: las ondas sísmicas ven roca caliente, los cristales guardan la presión a la que se formaron, y la forma en que se desinfla el suelo marca el centro de lo que se vacía.',
        en: 'Few volcanoes have been studied so closely from the inside. Even so, the methods do not fully agree, because each one sees something different: seismic waves see hot rock, crystals record the pressure at which they formed, and the way the ground deflates points to the centre of whatever is emptying.' },
      { es: 'Tampoco hay acuerdo en el tamaño. Un estudio calcula entre 15 y 20 km³ de magma líquido repartido entre cristales, unas cinco veces más de lo que salió en su mayor erupción conocida {ulberg20}. Otro, que mira cómo fue la erupción de 2004, pide un depósito de más de 40 km³ {anderson13}. Más abajo, otra columna de roca caliente baja desde los 15 km hasta el manto, hacia el sudeste {kiser16}.',
        en: 'Nor is there agreement on the size. One study works out 15 to 20 km³ of liquid magma spread between crystals, about five times what came out in its largest known eruption {ulberg20}. Another, based on how the 2004 eruption behaved, calls for a store of more than 40 km³ {anderson13}. Further down, another column of hot rock runs from 15 km to the mantle, towards the southeast {kiser16}.' },
    ], charts: [{
      title: { es: 'A qué profundidad está el magma, según cada método', en: 'How deep the magma is, according to each method' },
      note: { es: 'Kilómetros bajo la superficie. El dato de los cristales se publicó bajo el nivel del mar; le sumamos 2 km para poder compararlo.', en: 'Kilometres below the surface. The crystal figure was published relative to sea level; we added 2 km so it can be compared.' },
      domain: [0, 20], ticks: [0, 5, 10, 15, 20].map((at) => ({ at, text: { es: `${at} km`, en: `${at} km` } })),
      rows: [
        { name: { es: 'Zona de roca lenta, con ondas de explosiones {kiser18}', en: 'Slow rock, from explosion waves {kiser18}' }, from: 3.5, to: 14, value: { es: '3,5 a 14', en: '3.5 to 14' } },
        { name: { es: 'Su parte más líquida {kiser18}', en: 'Its most liquid part {kiser18}' }, from: 4, to: 6, value: { es: '4 a 6', en: '4 to 6' }, strong: true },
        { name: { es: 'Roca con magma, con ondas de sismos {ulberg20}', en: 'Rock with magma, from earthquake waves {ulberg20}' }, from: 6, to: 15, value: { es: '6 a 15', en: '6 to 15' } },
        { name: { es: 'Gotas de magma atrapadas en cristales, 18 de mayo de 1980 {blundy08}', en: 'Melt trapped in crystals, 18 May 1980 {blundy08}' }, from: 7, to: 13, value: { es: '7 a 13', en: '7 to 13' } },
        { name: { es: 'Centro del depósito de 2004 a 2008 {anderson13}', en: 'Centre of the 2004 to 2008 store {anderson13}' }, from: 11, to: 18, value: { es: '11 a 18', en: '11 to 18' } },
      ] }] },
    { id: 'collapse', h: { es: 'El derrumbe, paso a paso', en: 'The collapse, step by step' }, p: [
      { es: 'Los sismos empezaron el 20 de marzo de 1980, y el 27 el vapor abrió un cráter en la cima {siebert23}. En dos meses hubo más de 10.000 {brand23}. El movimiento del bulto era tan parejo que no avisó: en las últimas mediciones, una hora y media antes, hasta se había frenado. Las hizo el vulcanólogo David Johnston {siebert23}.',
        en: 'The earthquakes began on 20 March 1980, and on the 27th steam blasted open a crater at the summit {siebert23}. In two months there were more than 10,000 {brand23}. The bulge moved so steadily that it gave no warning: in the last measurements, an hour and a half before, it had even slowed down. They were made by the volcanologist David Johnston {siebert23}.' },
      { es: 'Se sabe cómo cayó porque desde 17 km de distancia se sacaron 21 fotos en unos 45 segundos {siebert23}. Con ellas se separaron tres partes: 0,96 km³, 0,75 y 1,29 {siebert23}, unos 3 en total. Al restar el relieve de octubre de 1980 del de 1952 nos falta 2,8 km³ alrededor del cráter, parecido. En el valle se midió un depósito de unos 2,5 km³, de 45 m de espesor medio y hasta 180, que llegó a 23 km {brand23}.',
        en: 'We know how it fell because 21 photos were taken from 17 km away in about 45 seconds {siebert23}. They made it possible to separate three parts: 0.96 km³, 0.75 and 1.29 {siebert23}, about 3 in all. Subtracting the October 1980 surface from the 1952 one, we find 2.8 km³ missing around the crater, which is similar. In the valley, the deposit measured about 2.5 km³, 45 m thick on average and up to 180, and it reached 23 km {brand23}.' },
      { es: 'Una parte cayó en el lago Spirit y levantó una ola de 265 m contra la orilla de enfrente {brand23}. El barro bajó por los ríos hasta el Columbia {siebert23}. Murieron 57 personas {clynne05}.',
        en: 'Part of it fell into Spirit Lake and threw up a wave that reached 265 m on the opposite shore {brand23}. Mud ran down the rivers as far as the Columbia {siebert23}. Fifty-seven people died {clynne05}.' },
      { es: 'Lo que se aprendió ese día cambió la forma de mirar los volcanes. Desde entonces se encontraron más de mil derrumbes de este tipo, y hoy se calcula que en el mundo hay cinco o seis grandes por siglo {siebert23}.',
        en: 'What was learned that day changed the way volcanoes are looked at. Since then more than a thousand collapses of this kind have been found, and it is now estimated that there are five or six large ones per century worldwide {siebert23}.' },
    ], charts: [{
      title: { es: 'Los primeros minutos', en: 'The first minutes' },
      note: { es: 'Segundos desde el sismo de las 8:32. Los puntos son momentos; los tiempos son aproximados.', en: 'Seconds since the 8:32 a.m. earthquake. Dots are single moments; times are approximate.' },
      domain: [0, 300], ticks: [0, 60, 120, 180, 240, 300].map((at) => ({ at, text: { es: `${at} s`, en: `${at} s` } })),
      rows: [
        { name: { es: 'Primera explosión {brand23}', en: 'First explosion {brand23}' }, from: 30, value: { es: '30', en: '30' } },
        { name: { es: 'El primer bloque ya bajó 700 m {siebert23}', en: 'The first block has dropped 700 m {siebert23}' }, from: 36, value: { es: '36', en: '36' } },
        { name: { es: 'Segunda explosión, más grande {brand23}', en: 'Second, larger explosion {brand23}' }, from: 90, to: 100, value: { es: '90 a 100', en: '90 to 100' }, strong: true },
        { name: { es: 'La nube llega a 30 km {brand23}', en: 'The cloud reaches 30 km {brand23}' }, from: 300, value: { es: 'unos 300', en: 'about 300' } },
      ] }] },
    { id: 'after', h: { es: 'Lo que vino después', en: 'What came after' }, p: [
      { es: 'La erupción de 2004 a 2008 fue rara: salió roca ya casi dura, como pasta de dientes seca, en forma de espinas. Eran más de 80 millones de m³ de dacita ya en 2006 {pallister08}. Al principio salían casi 6 m³ por segundo y a los pocos meses menos de 1 {schilling08}.',
        en: 'The 2004 to 2008 eruption was strange: the rock came out almost solid, like dry toothpaste, forming spines. By 2006 there were already more than 80 million m³ of dacite {pallister08}. At first almost 6 m³ came out each second, and a few months later less than 1 {schilling08}.' },
      { es: 'Queda una pregunta incómoda. En 1980 y en 2004 el magma subió sin sismos por debajo de los 2 o 3 km y sin mover el suelo lejos del cráter. Hoy, con muchos más instrumentos, el aviso previo podría volver a ser corto {dzurisin18}.',
        en: 'An uncomfortable question remains. In 1980 and in 2004 the magma rose without earthquakes below 2 to 3 km and without moving the ground far from the crater. Today, with many more instruments, the warning could again be short {dzurisin18}.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Hace unos 3.500 años', en: 'About 3,500 years ago' }, what: { es: 'La mayor erupción conocida del volcán, unas cuatro veces la de 1980 {clynne05}.', en: 'The largest known eruption of the volcano, about four times that of 1980 {clynne05}.' } },
    { date: { es: '1479 a 1482', en: '1479 to 1482' }, what: { es: 'Dos grandes erupciones de ceniza en tres años {clynne05}.', en: 'Two large ash eruptions within three years {clynne05}.' } },
    { date: { es: '1620 a 1720', en: '1620 to 1720' }, what: { es: 'Crece el domo de la cima y la montaña toma la forma que tenía hasta 1980 {clynne05}.', en: 'The summit dome grows and the mountain takes the shape it kept until 1980 {clynne05}.' } },
    { date: { es: '1800 a 1857', en: '1800 to 1857' }, what: { es: 'Ceniza, una colada y el domo Goat Rocks, en la ladera norte {clynne05}.', en: 'Ash, a lava flow and the Goat Rocks dome, on the north side {clynne05}.' } },
    { date: { es: '18 de mayo de 1980', en: '18 May 1980' }, what: { es: 'Derrumbe, explosión de costado y columna de 30 km {siebert23}.', en: 'Collapse, sideways blast and a 30 km column {siebert23}.' } },
    { date: { es: '1980 a 1986', en: '1980 to 1986' }, what: { es: 'Más explosiones y un domo de lava dentro del cráter {dzurisin18}.', en: 'More explosions and a lava dome inside the crater {dzurisin18}.' } },
    { date: { es: '2004 a 2008', en: '2004 to 2008' }, what: { es: 'Segundo domo, casi sin explosiones {dzurisin18}.', en: 'Second dome, almost without explosions {dzurisin18}.' } },
  ],
};
