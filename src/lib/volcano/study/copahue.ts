import type { VolcanoStudyData } from './types';
import { COPAHUE_REFS } from './copahueRefs';

/*
 * Copahue por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un lago de agua ácida en el cráter que avisa lo que pasa abajo (se calienta, se congela, se seca) y un tapón de azufre y minerales.
 */
const QUIET = { fountKm: 0.03, fount: 0, swell: 0, ash: 0 } as const;

export const COPAHUE: VolcanoStudyData = {
  num: 357090, dataUrl: '/data/volcano/copahue', model: 'copahue', imageDate: '2026-02-16', photoZoom: 3, refs: COPAHUE_REFS,
  intro: {
    es: 'En la frontera entre Neuquén y Chile hay un volcán con un lago turquesa en el cráter. Es agua muy ácida, y cambia según lo que pasa abajo: se calienta, se seca y una vez hasta se congeló. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.',
    en: 'On the border between Neuquén, in Argentina, and Chile there is a volcano with a turquoise lake in its crater. It is very acid water, and it changes with what happens below: it heats up, dries out and once it even froze. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-0.98, 3.62, 0.86], target: [0.12, 2.67, -0.03], fit: 1.15, cut: 8, night: 0, pulse: 0.25, ...QUIET, lake: 2.703, plumeKm: 0.35, plume: 0.16,
      name: { es: 'El lago ácido', en: 'The acid lake' },
      text: {
        es: 'El lago del cráter mide unos 300 m de ancho {agusto16}. Su agua es muy ácida, con un pH de menos de 1, y a veces flotan manchas de azufre {agusto16}. Se llena con nieve derretida, lluvia y vapor que sube del volcán {melchor22}. La foto es de febrero de 2026. La profundidad del lago es un dibujo.',
        en: 'The crater lake is about 300 m wide {agusto16}. Its water is very acid, with a pH below 1, and patches of sulphur sometimes float on it {agusto16}. It is filled by melted snow, rain and steam rising from the volcano {melchor22}. The photo is from February 2026. The depth of the lake is drawn.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [-2.2, 0.9, 19.5], target: [-0.7, -1.7, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.55, ...QUIET, lake: 2.703, magma: 1.05, swell: 0.03, plumeKm: 0.35, plume: 0.16,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'Entre fines de 2011 y 2016 el volcán se hinchó hasta 15 cm por año {lundgren17}. Para explicarlo hacen falta dos zonas que se inflan: una a 2,5 km bajo la cima y otra a 7 km, inclinada hacia la caldera {lundgren17}. Otro equipo ubicó el depósito entre 7,5 y 9 km {agusto16}. Arriba del magma hay roca empapada de agua caliente. Las formas son un dibujo.',
        en: 'Between late 2011 and 2016 the volcano swelled by up to 15 cm a year {lundgren17}. Two inflating zones are needed to explain it: one 2.5 km below the summit and another at 7 km, sloping towards the caldera {lundgren17}. Another team placed the store between 7.5 and 9 km {agusto16}. Above the magma there is rock soaked in hot water. The shapes are drawn.',
      },
    },
    {
      id: 'seal', kind: 'inferred', cam: [-0.5, 2.92, 1.35], target: [0, 2.55, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.15, ...QUIET, lake: 2.703, magma: 1.05, plumeKm: 0.2, plume: 0, frost: 1, ice: 1,
      name: { es: 'Julio de 2004: el lago se congela', en: 'July 2004: the lake freezes' },
      text: {
        es: 'Un lago que suele estar a más de 30 °C se cubrió de hielo en un 80 % {agusto16}. No era buena señal de calma: abajo, los minerales y el azufre líquido habían tapado las grietas, y el calor no llegaba {agusto16}. Mientras tanto, las vertientes de la ladera salían a 81 °C {agusto16}. El tapón está dibujado más grueso de lo real.',
        en: 'A lake that is usually above 30 °C became 80% covered in ice {agusto16}. It was not a sign of calm: below, minerals and liquid sulphur had blocked the cracks, and the heat could not get through {agusto16}. Meanwhile, the springs on the slope were coming out at 81 °C {agusto16}. The plug is drawn thicker than it really is.',
      },
    },
    {
      id: 'drying', kind: 'schematic', cam: [-0.9, 2.75, 3.1], target: [0, 2.12, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.75, ...QUIET, lake: 2.653, lakeFrom: 2.703, magma: 2.52, magmaFrom: 1.5, plumeKm: 0.55, plume: 0.5,
      name: { es: '2012: el lago se seca', en: '2012: the lake dries up' },
      text: {
        es: 'En marzo de 2012 el agua llegó a unos 65 °C y el nivel empezó a bajar {agusto16}. En julio hubo dos explosiones, y la segunda tiró gotas de azufre que habían salido derretidas {agusto16}. Entre agosto y noviembre el lago bajó unos 20 m {melchor20}. Al final quedaba un charco hirviendo de 20 m de ancho {agusto16}. Acá pasa en segundos.',
        en: 'In March 2012 the water reached about 65 °C and the level began to drop {agusto16}. In July there were two explosions, and the second threw out drops of sulphur that had come out molten {agusto16}. Between August and November the lake went down by about 20 m {melchor20}. In the end there was a boiling pool 20 m wide {agusto16}. Here it takes seconds.',
      },
    },
    {
      id: 'eruption', kind: 'schematic', cam: [-3.4, 3.75, 2.3], target: [-0.1, 3.05, 0], fit: 1.15, cut: 8, night: 0.6, pulse: 1, lake: 2.652, magma: 2.655, plumeKm: 2.6, plume: 0.85, ash: 0.8, fountKm: 0.28, fount: 0.8, swell: 0, burst: 7,
      name: { es: '22 de diciembre de 2012', en: '22 December 2012' },
      text: {
        es: 'Primero hubo explosiones de vapor y después saltó lava {melchor20}. La columna subió entre 2 y 3 km, según el estudio {melchor20,agusto16}. El lago desapareció, y una nube baja de ceniza y gas tapó las vertientes {agusto16}. En el cráter quedaron charcos de azufre líquido {agusto16}. Dos meses después el agua empezó a volver {agusto16}.',
        en: 'First there were steam explosions and then lava jumped out {melchor20}. The column rose 2 to 3 km, depending on the study {melchor20,agusto16}. The lake disappeared, and a low cloud of ash and gas buried the springs {agusto16}. Pools of liquid sulphur were left in the crater {agusto16}. Two months later the water began to come back {agusto16}.',
      },
    },
    {
      id: 'river', kind: 'measured', cam: [-9.6, 4.9, 4.4], target: [-3.1, 1.75, 0], fit: 1.15, cut: 8, night: 0, pulse: 0.2, ...QUIET, lake: 2.703, plumeKm: 0.35, plume: 0.16, flow: 'water', flowSet: 'agrio',
      name: { es: 'El río Agrio', en: 'The Agrio river' },
      text: {
        es: 'En la ladera este, unos 200 m por debajo del borde del cráter, salen dos vertientes calientes y ácidas {agusto16}. De ahí nace el río Agrio, que baja hasta el lago Caviahue y también lo vuelve ácido {agusto16}. El recorrido sale del relieve y coincide con el cauce claro que se ve en la foto. El color y el ancho del agua están exagerados.',
        en: 'On the eastern slope, about 200 m below the crater rim, two hot, acid springs come out {agusto16}. That is where the Agrio river starts. It runs down to Lake Caviahue and makes it acid too {agusto16}. The route comes from the terrain and matches the pale channel seen in the photo. The colour and width of the water are exaggerated.',
      },
    },
  ],
  marks: [
    { at: [0, 2.71, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Lago ácido', en: 'Acid lake' } },
    { at: [2.125, 2.99, -0.225], side: 'l', kind: 'measured', stages: [5], text: { es: 'Punto más alto', en: 'Highest point' } },
    { at: [0.36, 0.5, 0.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Zona a 2,5 km de la cima', en: 'Zone 2.5 km below the summit' } },
    { at: [-3.7, -4.3, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Zona a 7 km', en: 'Zone at 7 km' } },
    { at: [-0.55, 1.95, 0.05], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Roca con agua caliente', en: 'Rock with hot water' } },
    { at: [2.6, -1.05, 0.05], side: 'l', kind: 'inferred', stages: [1], text: { es: 'La roca deja de quebrarse', en: 'Rock stops breaking' } },
    { at: [0.07, 2.635, 0.01], side: 'l', kind: 'inferred', stages: [2, 3], text: { es: 'Azufre líquido', en: 'Liquid sulphur' } },
    { at: [-0.1, 2.57, 0.01], side: 'r', kind: 'inferred', stages: [2, 3], text: { es: 'Grietas tapadas', en: 'Blocked cracks' } },
    { at: [-0.05, 2.705, 0], side: 'r', kind: 'measured', stages: [2], text: { es: 'Hielo', en: 'Ice' } },
    { at: [-0.55, 2.5, 0.1], side: 'l', kind: 'measured', stages: [5], text: { es: 'Vertientes', en: 'Springs' } },
    { at: [-5.2, 1.95, -1.5], side: 'r', kind: 'measured', stages: [5], text: { es: 'Río Agrio', en: 'Agrio river' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 16 de febrero de 2026). También el ancho del lago, las temperaturas y las fechas.', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 16 February 2026). Also the width of the lake, the temperatures and the dates.' } },
    { kind: 'inferred', text: { es: 'La posición del magma sale de cuánto se movió el suelo. El tapón de azufre se dedujo de los trozos que tiraron las erupciones y del agua.', en: 'The position of the magma comes from how much the ground moved. The sulphur plug was worked out from the pieces thrown out by the eruptions and from the water.' } },
    { kind: 'schematic', text: { es: 'La forma de los cuerpos de magma, las capas, la profundidad del lago, el tapón y las grietas con agua son un dibujo. El conducto está más ancho de lo real para que se vea.', en: 'The shape of the magma bodies, the layers, the depth of the lake, the plug and the water-filled cracks are drawn. The conduit is wider than it really is so that it can be seen.' } },
  ],
  sections: [
    {
      id: 'lake', h: { es: 'Un lago que funciona como termómetro', en: 'A lake that works like a thermometer' },
      p: [
        {
          es: 'El agua del cráter recibe por abajo gas y agua caliente del volcán, y por arriba nieve derretida {agusto16}. Por eso su temperatura dice cuánto calor está llegando. Entre 2001 y 2003 estuvo entre 43 y 50 °C, y entre fines de 2004 y 2011, entre 30 y 45 °C {candela20}.',
          en: 'The water in the crater receives gas and hot water from the volcano from below, and melted snow from above {agusto16}. That is why its temperature tells how much heat is arriving. Between 2001 and 2003 it was between 43 and 50 °C, and between late 2004 and 2011, between 30 and 45 °C {candela20}.',
        },
        {
          es: 'Lo raro es que el frío también puede ser un aviso. A principios de 2000 el agua estaba a solo 5 a 8 °C, y en julio empezó una erupción {agusto16}. La explicación propuesta es que algo tapó el paso del calor {agusto16}. Pero no siempre pasa: en 2004 el lago se congeló y no hubo erupción {agusto16}.',
          en: 'The odd thing is that cold can be a warning too. In early 2000 the water was at only 5 to 8 °C, and in July an eruption began {agusto16}. The proposed explanation is that something blocked the way for the heat {agusto16}. But it does not always happen: in 2004 the lake froze and there was no eruption {agusto16}.',
        },
      ],
      charts: [{
        title: { es: 'Temperatura del lago del cráter', en: 'Temperature of the crater lake' }, domain: [0, 70],
        ticks: [{ at: 0, text: { es: '0 °C', en: '0 °C' } }, { at: 20, text: { es: '20', en: '20' } }, { at: 40, text: { es: '40', en: '40' } }, { at: 60, text: { es: '60 °C', en: '60 °C' } }],
        rows: [
          { name: { es: 'Principios de 2000 {agusto16}', en: 'Early 2000 {agusto16}' }, from: 5, to: 8, value: { es: '5 a 8 °C', en: '5 to 8 °C' }, strong: true },
          { name: { es: '2001 a 2003 {candela20}', en: '2001 to 2003 {candela20}' }, from: 43, to: 50, value: { es: '43 a 50 °C', en: '43 to 50 °C' } },
          { name: { es: 'Mayo de 2004 {agusto16}', en: 'May 2004 {agusto16}' }, from: 13.8, value: { es: '14 °C', en: '14 °C' } },
          { name: { es: 'Fines de 2004 a 2011 {candela20}', en: 'Late 2004 to 2011 {candela20}' }, from: 30, to: 45, value: { es: '30 a 45 °C', en: '30 to 45 °C' } },
          { name: { es: 'Marzo de 2012 {agusto16}', en: 'March 2012 {agusto16}' }, from: 63, to: 65, value: { es: '63 a 65 °C', en: '63 to 65 °C' }, strong: true },
        ],
      }],
    },
    {
      id: 'sulphur', h: { es: 'Azufre que sale derretido', en: 'Sulphur that comes out molten' },
      p: [
        {
          es: 'En 1992 el volcán tiró piedritas de azufre que habían estado líquidas {agusto16}. El azufre se derrite a unos 120 °C, así que debajo del lago tiene que haber un charco caliente {agusto16}. Pasó otra vez en 2000 y en 2012 {agusto16}.',
          en: 'In 1992 the volcano threw out little stones of sulphur that had been liquid {agusto16}. Sulphur melts at about 120 °C, so there must be a hot pool under the lake {agusto16}. It happened again in 2000 and in 2012 {agusto16}.',
        },
        {
          es: 'El azufre líquido tiene una rareza: entre 150 y 250 °C se vuelve más espeso en vez de más fluido {agusto16}. Si el volcán se calienta, el azufre puede trabar las grietas {agusto16}. Entonces el gas junta presión hasta que encuentra otra salida o explota {agusto16}.',
          en: 'Liquid sulphur has an odd habit: between 150 and 250 °C it becomes thicker instead of runnier {agusto16}. If the volcano heats up, the sulphur can jam the cracks {agusto16}. Then the gas builds up pressure until it finds another way out or explodes {agusto16}.',
        },
      ],
    },
    {
      id: 'seasons', h: { es: '¿Más actividad después del invierno?', en: 'More activity after winter?' },
      p: [
        {
          es: 'Entre 2018 y 2022 el nivel del lago cambió con las estaciones, y la actividad también {ciclo25}. En los meses fríos la nieve no se derrite, entra menos agua y el lago se achica. Con menos agua, el calor se va peor y las grietas se tapan más fácil, y sube la presión {ciclo25}. En verano, con el deshielo, el lago suele volver a formarse {melchor22}.',
          en: 'Between 2018 and 2022 the level of the lake changed with the seasons, and so did the activity {ciclo25}. In the cold months the snow does not melt, less water comes in and the lake shrinks. With less water, heat escapes less easily and the cracks block more readily, and the pressure rises {ciclo25}. In summer, with the thaw, the lake usually forms again {melchor22}.',
        },
        {
          es: 'El gráfico muestra cuándo se juntaron las vibraciones largas del volcán, que suelen venir con ceniza o explosiones. Casi todas arrancaron entre fines de agosto y mediados de octubre {melchor22}. Son pocos años: sirve como pista, no como calendario.',
          en: 'The chart shows when the long vibrations of the volcano came in groups, usually together with ash or explosions. Almost all began between late August and mid-October {melchor22}. It is only a few years: useful as a hint, not as a calendar.',
        },
      ],
      charts: [{
        title: { es: 'Períodos de vibración con actividad en el cráter', en: 'Periods of vibration with activity in the crater' }, domain: [0, 153],
        note: { es: 'Cada barra va del primer al último día del período.', en: 'Each bar runs from the first to the last day of the period.' },
        ticks: [{ at: 0, text: { es: 'ago', en: 'Aug' } }, { at: 31, text: { es: 'sep', en: 'Sep' } }, { at: 61, text: { es: 'oct', en: 'Oct' } }, { at: 92, text: { es: 'nov', en: 'Nov' } }, { at: 122, text: { es: 'dic', en: 'Dec' } }],
        rows: [
          { name: { es: '2012 {melchor22}', en: '2012 {melchor22}' }, from: 139, to: 148, value: { es: '9 días', en: '9 days' }, strong: true },
          { name: { es: '2013, primero {melchor22}', en: '2013, first {melchor22}' }, from: 26, to: 40, value: { es: '14 días', en: '14 days' } },
          { name: { es: '2013, segundo {melchor22}', en: '2013, second {melchor22}' }, from: 73, to: 113, value: { es: '40 días', en: '40 days' } },
          { name: { es: '2014 {melchor22}', en: '2014 {melchor22}' }, from: 57, to: 102, value: { es: '45 días', en: '45 days' } },
          { name: { es: '2015 {melchor22}', en: '2015 {melchor22}' }, from: 58, to: 133, value: { es: '75 días', en: '75 days' } },
          { name: { es: '2016 {melchor22}', en: '2016 {melchor22}' }, from: 33, to: 37, value: { es: '4 días', en: '4 days' } },
          { name: { es: '2018 {melchor22}', en: '2018 {melchor22}' }, from: 24, to: 120, value: { es: '96 días', en: '96 days' } },
          { name: { es: '2019 {melchor22}', en: '2019 {melchor22}' }, from: 41, to: 116, value: { es: '75 días', en: '75 days' } },
        ],
      }],
    },
    {
      id: 'river', h: { es: 'Del cráter a Loncopué: cómo se va la acidez', en: 'From the crater to Loncopué: how the acid fades' },
      p: [
        {
          es: 'La acidez se mide con el pH: 7 es agua común y cada punto menos es diez veces más ácido. El agua del cráter suele tener menos de 1 {agusto16}. Río abajo se mezcla con arroyos de deshielo y se va suavizando, hasta llegar cerca de 6 en Loncopué, a más de 40 km {agusto16}. A unos 60 km de la vertiente ya es casi neutra {rio20}.',
          en: 'Acidity is measured with pH: 7 is ordinary water and each point lower is ten times more acid. The water in the crater is usually below 1 {agusto16}. Downstream it mixes with snowmelt streams and gets milder, until it is close to 6 at Loncopué, more than 40 km away {agusto16}. About 60 km from the spring it is almost neutral {rio20}.',
        },
        {
          es: 'Esa agua también come roca. Un estudio calculó que el volcán perdía entre 20.000 y 25.000 m³ de roca por año, unas ocho a diez piletas olímpicas {varekamp01}. Los huecos se rellenan con sílice y azufre, pero la montaña queda más débil. Los autores avisan que una ladera podría derrumbarse {varekamp01}.',
          en: 'That water also eats rock. One study worked out that the volcano was losing between 20,000 and 25,000 m³ of rock a year, about eight to ten Olympic pools {varekamp01}. The holes fill up with silica and sulphur, but the mountain is left weaker. The authors warn that a slope could collapse {varekamp01}.',
        },
      ],
      charts: [{
        title: { es: 'Acidez del agua (pH)', en: 'Acidity of the water (pH)' }, domain: [0, 7],
        note: { es: 'Más a la izquierda, más ácida.', en: 'Further left, more acid.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 2, text: { es: '2', en: '2' } }, { at: 4, text: { es: '4', en: '4' } }, { at: 7, text: { es: '7', en: '7' } }],
        rows: [
          { name: { es: 'Lago del cráter {agusto16}', en: 'Crater lake {agusto16}' }, from: 0, to: 1, value: { es: 'menos de 1', en: 'below 1' }, strong: true },
          { name: { es: 'Río Agrio, arriba {agusto16}', en: 'Agrio river, upper part {agusto16}' }, from: 1, to: 2, value: { es: '1 a 2', en: '1 to 2' } },
          { name: { es: 'Lago Caviahue {agusto16}', en: 'Lake Caviahue {agusto16}' }, from: 2.2, to: 3, value: { es: '2,2 a 3', en: '2.2 to 3' } },
          { name: { es: 'Cerca de Loncopué {agusto16}', en: 'Near Loncopué {agusto16}' }, from: 6, value: { es: 'cerca de 6', en: 'about 6' } },
        ],
      }],
    },
    {
      id: 'origin', h: { es: 'Un volcán dentro de una caldera', en: 'A volcano inside a caldera' },
      p: [
        {
          es: 'El terreno se abrió hace 4 a 3 millones de años y dejó una depresión de unos 20 × 15 km: la caldera de Caviahue {melnick06}. Adentro creció otro volcán, Las Mellizas, que se hundió hace unos 2,6 millones de años {melnick06}. El Copahue vino después: el grueso de la montaña se formó hace entre 1,2 millones y 700.000 años {melnick06}.',
          en: 'The ground opened 4 to 3 million years ago and left a depression of about 20 × 15 km: the Caviahue caldera {melnick06}. Another volcano, Las Mellizas, grew inside and collapsed about 2.6 million years ago {melnick06}. Copahue came later: most of the mountain formed between 1.2 million and 700,000 years ago {melnick06}.',
        },
        {
          es: 'Durante las épocas de hielo hizo erupción bajo los glaciares {melnick06}. Al nordeste hay un campo de vapor: los pozos encontraron roca a 200 a 215 °C, y más abajo, a más de 1.500 m, se calculan unos 280 °C {barcelona19}.',
          en: 'During the ice ages it erupted under the glaciers {melnick06}. To the northeast there is a steam field: wells found rock at 200 to 215 °C, and further down, below 1,500 m, about 280 °C is estimated {barcelona19}.',
        },
      ],
    },
    {
      id: 'risk', h: { es: 'Qué se vigila', en: 'What is being watched' },
      p: [
        {
          es: 'Caviahue y Copahue están a entre 5 y 9 km del cráter {agusto16}. Se reconocen 13 erupciones en los últimos 260 años, casi todas chicas {riesgo15}. A los dos pueblos hasta ahora solo les cayó ceniza, pero también se estudian las nubes ardientes, el barro que podría bajar por los valles y un derrumbe {riesgo15}.',
          en: 'Caviahue and Copahue are between 5 and 9 km from the crater {agusto16}. Thirteen eruptions are recognised in the last 260 years, almost all small {riesgo15}. So far only ash has fallen on the two villages, but burning clouds, mud that could come down the valleys and a collapse are also being studied {riesgo15}.',
        },
        {
          es: 'El suelo también avisa. Entre 2002 y 2007 la ladera nordeste bajó unos 2 cm por año, como si algo se vaciara a 4 km de profundidad {velez11}. A fines de 2011 pasó lo contrario: empezó a hincharse, y un año después vino la erupción {lundgren17}.',
          en: 'The ground gives signs too. Between 2002 and 2007 the northeastern slope sank by about 2 cm a year, as if something were emptying 4 km down {velez11}. In late 2011 the opposite happened: it began to swell, and a year later came the eruption {lundgren17}.',
        },
        {
          es: 'Antes de que hubiera registros escritos hubo erupciones más grandes, y podrían repetirse {naranjo04}. Chile vigila el volcán con sismómetros desde 2012. Hasta 2022 puso 12 veces alerta amarilla, 9 naranja y 2 roja {farias23}.',
          en: 'Before written records there were larger eruptions, and they could happen again {naranjo04}. Chile has watched the volcano with seismometers since 2012. Up to 2022 it raised the alert to yellow 12 times, to orange 9 times and to red twice {farias23}.',
        },
        {
          es: '¿Lo despiertan los terremotos? En 2015 hizo erupción 17 días después del terremoto de Illapel, y un estudio propone que el de Maule, en 2010, ayudó a que el magma se abriera paso durante años {farias23}. Es una idea razonable, pero difícil de probar con pocos casos.',
          en: 'Do earthquakes wake it up? In 2015 it erupted 17 days after the Illapel earthquake, and one study proposes that the Maule one, in 2010, helped the magma make its way for years {farias23}. It is a reasonable idea, but hard to prove with few cases.',
        },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1992 a 1995', en: '1992 to 1995' }, what: { es: 'Varias explosiones de vapor con azufre que había estado líquido {agusto16}.', en: 'Several steam explosions with sulphur that had been liquid {agusto16}.' } },
    { date: { es: 'Julio a octubre de 2000', en: 'July to October 2000' }, what: { es: 'La más larga y fuerte de las registradas hasta entonces. Voló el lago del cráter {naranjo04}.', en: 'The longest and strongest on record until then. It blew out the crater lake {naranjo04}.' } },
    { date: { es: 'Julio de 2004', en: 'July 2004' }, what: { es: 'El lago se congela en un 80 %. No hubo erupción {agusto16}.', en: 'The lake becomes 80% frozen. There was no eruption {agusto16}.' } },
    { date: { es: '22 de diciembre de 2012', en: '22 December 2012' }, what: { es: 'Explosiones y lava. El lago desaparece {agusto16,melchor20}.', en: 'Explosions and lava. The lake disappears {agusto16,melchor20}.' } },
    { date: { es: '2013 a 2022', en: '2013 to 2022' }, what: { es: 'Emisiones de ceniza y explosiones chicas, con pausas. El lago va y viene {melchor22,ciclo25}.', en: 'Ash emissions and small explosions, with pauses. The lake comes and goes {melchor22,ciclo25}.' } },
  ],
};
