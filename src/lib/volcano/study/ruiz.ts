import type { VolcanoStudyData } from './types';
import { RUIZ_REFS } from './ruizRefs';

/*
 * Nevado del Ruiz por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * Las profundidades de los trabajos se cuentan desde la cima; en el modelo, y = 5,3 − profundidad.
 */
export const RUIZ: VolcanoStudyData = {
  num: 351020, dataUrl: '/data/volcano/nevado-ruiz', model: 'ruiz', imageDate: '2026-12-15', refs: RUIZ_REFS,
  intro: {
    es: 'El 13 de noviembre de 1985 una erupción chica derritió parte del hielo de este volcán y el barro mató a más de 23.000 personas {pierson90}. Este bloque de 16 × 16 km usa su relieve real, sin exagerar la altura. Recorré las etapas para ver qué hay abajo, cómo se formaron esos ríos de barro y qué hace el volcán hoy.',
    en: 'On 13 November 1985 a small eruption melted part of this volcano’s ice, and the mud killed more than 23,000 people {pierson90}. This 16 × 16 km block uses its real relief, with no vertical exaggeration. Step through the stages to see what lies below, how those rivers of mud formed and what the volcano is doing today.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [6.2, 10.6, 13.6], target: [0, 4.1, 0.2], cut: 8, night: 0, pulse: 0.1, lake: 5.0, plumeKm: 0.8, plume: 0.4, ash: 0, fountKm: 0.03, fount: 0, swell: 0, grow: 1, ice: 0,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el norte. No es un cono: es una montaña ancha, de cima plana, con el cráter Arenas en el borde de la meseta {thouret07}. Mide unos 5.320 m {ordonez24,vargas17}. Lo blanco es el hielo que queda y lo amarillo, roca atacada por los gases. Las manchas blancas de la derecha son nubes de la foto. El relieve y la foto satelital son datos medidos.',
        en: 'You are looking from the north. It is not a cone but a broad, flat-topped mountain, with the Arenas crater at the edge of the plateau {thouret07}. It is about 5,320 m high {ordonez24,vargas17}. The white is the ice that remains and the yellow is rock attacked by gases. The white patches on the right are clouds in the photo. The relief and the satellite photo are measured data.',
      },
    },
    {
      id: 'ice', kind: 'schematic', cam: [6.2, 10.6, 13.6], target: [0, 4.1, 0.2], cut: 8, night: 0, pulse: 0.1, lake: 5.0, plumeKm: 0.7, plume: 0.3, ash: 0, fountKm: 0.03, fount: 0, swell: 0, grow: 0, ice: 1,
      name: { es: 'El hielo de 1985', en: 'The ice of 1985' },
      text: {
        es: 'Antes de la erupción el hielo cubría unos 25 km² {thouret07}. Hoy quedan alrededor de 9 {ordonez24}. En la meseta llegaba a 190 m de espesor, pero en los bordes empinados del norte y del este tenía menos de 30 {thouret07}. La superficie pintada es la publicada; el contorno exacto es un dibujo que sigue la altura.',
        en: 'Before the eruption the ice covered about 25 km² {thouret07}. Around 9 remain today {ordonez24}. On the plateau it was up to 190 m thick, but on the steep northern and eastern edges it was under 30 {thouret07}. The painted area matches the published one; the exact outline is drawn by following the altitude.',
      },
    },
    {
      id: 'deep', kind: 'inferred', cam: [4.6, 0.2, 26], target: [1.4, -2.6, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.15, lake: 5.0, plumeKm: 0.8, plume: 0.35, ash: 0, fountKm: 0.03, fount: 0, swell: 0, grow: 1,
      name: { es: 'Cámaras profundas', en: 'Deep chambers' },
      text: {
        es: 'Los sismos dibujan tres zonas de magma: a unos 10, 6 y 2 a 4 km bajo la cima {ordonez24,gonzalez15}. Hay una cuarta fuente, entre 11 y 16 km, que no está debajo del Ruiz sino del volcán vecino Santa Isabel, unos 9 km al sudoeste {ordonez24}. Se infló de 2012 a 2023 {ordonez24}. En el modelo se corrió hasta el plano de corte para que se vea.',
        en: 'Earthquakes outline three magma zones: about 10, 6 and 2 to 4 km below the summit {ordonez24,gonzalez15}. There is a fourth source, between 11 and 16 km, that is not under Ruiz but under the neighbouring volcano Santa Isabel, about 9 km to the southwest {ordonez24}. It inflated from 2012 to 2023 {ordonez24}. In the model it has been moved to the cut so you can see it.',
      },
    },
    {
      id: 'breath', kind: 'inferred', cam: [2.0, 4.3, 9.4], target: [0, 3.2, 0], cut: 0, night: 0, pulse: 0.35, lake: 5.0, plumeKm: 0.8, plume: 0.45, ash: 0, fountKm: 0.03, fount: 0, swell: 0.07, grow: 1,
      name: { es: 'El reservorio respira', en: 'The reservoir breathes' },
      text: {
        es: 'La cámara de arriba tiene el techo a unos 2 km de la superficie. Al comparar cómo la cruzaban los sismos en distintos años se vio que perdió gas entre 2011 y 2014 y se recargó en 2015 y 2016. Los autores lo llaman respiración {vargas17}. El latido que ves está muy exagerado.',
        en: 'The top chamber has its roof about 2 km below the surface. Comparing how earthquake waves crossed it in different years showed that it lost gas between 2011 and 2014 and recharged in 2015 and 2016. The authors call it breathing {vargas17}. The pulsing you see is greatly exaggerated.',
      },
    },
    {
      id: 'column', kind: 'measured', cam: [15, 20, 54], target: [-3, 15.4, 0], fit: 1.1, cut: 8, night: 0.55, pulse: 1, lake: 5.0, plumeKm: 25.7, plume: 1, ash: 1, fountKm: 0.4, fount: 0.3, swell: 0, grow: 0, ice: 1,
      name: { es: '13 de noviembre de 1985', en: '13 November 1985' },
      text: {
        es: 'A las 21:08 empezó la fase violenta {pierson90}. La columna de ceniza llegó a 31 km sobre el nivel del mar {naranjo86}, y acá está a escala. Aun así fue una erupción chica: salieron unos 35 millones de toneladas de material {naranjo86}. Otras erupciones del Ruiz sacaron hasta 15 veces más volumen {young91}. Era de noche; la escena está aclarada para que se vea.',
        en: 'The violent phase began at 21:08 {pierson90}. The ash column reached 31 km above sea level {naranjo86}, and it is shown to scale. Even so, it was a small eruption: about 35 million tonnes of material came out {naranjo86}. Other Ruiz eruptions produced up to 15 times more volume {young91}. It was night; the scene has been brightened so you can see it.',
      },
    },
    {
      id: 'melt', kind: 'schematic', cam: [2.6, 8.6, 8.2], target: [0, 4.7, 0.5], cut: 8, night: 0.35, pulse: 0.9, lake: 5.0, plumeKm: 4.5, plume: 0.8, ash: 1, fountKm: 0.3, fount: 0.25, swell: 0, grow: 0, ice: 0.97, flow: 'ash', flowKm: 3.2,
      name: { es: 'Fuego sobre hielo', en: 'Fire on ice' },
      text: {
        es: 'Nubes ardientes de gas, ceniza y pómez corrieron sobre el hielo. No alcanza con que caiga ceniza caliente encima: tiene que revolverse con la nieve para pasarle el calor rápido {pierson90,thouret07}. Así se fundieron unos 20 millones de m³ de agua {pierson90}, o entre 22 y 43 millones según otro cálculo {thouret07}, en menos de una hora y media {thouret07}. El recorrido y el tamaño de las nubes son un dibujo.',
        en: 'Searing clouds of gas, ash and pumice raced over the ice. Hot ash simply landing on top is not enough: it has to churn with the snow to pass on its heat quickly {pierson90,thouret07}. That melted about 20 million m³ of water {pierson90}, or 22 to 43 million by another estimate {thouret07}, in under an hour and a half {thouret07}. The path and size of the clouds are drawn.',
      },
    },
    {
      id: 'lahars', kind: 'schematic', cam: [-7.6, 11.6, 13.6], target: [-1.2, 3.8, 1.2], fit: 1.05, cut: 8, night: 0.2, pulse: 0.5, lake: 5.0, plumeKm: 3.2, plume: 0.6, ash: 0.8, fountKm: 0.03, fount: 0, swell: 0, grow: 0, ice: 0.93, ashfall: 0.18, flow: 'mud',
      name: { es: 'Los lahares', en: 'The lahars' },
      text: {
        es: 'El agua bajó por cinco valles: Molinos, Nereidas, Gualí, Azufrado y Lagunillas. En el camino arrancó suelo y rocas, y algunos lahares crecieron hasta cuatro veces {pierson90}. Iban a un promedio de hasta 17 m/s, unos 60 km/h, y llegaron a 104 km {pierson90}. Los cauces salen del relieve real; el ancho está exagerado y el tiempo, acelerado. No es un mapa de peligro.',
        en: 'The water ran down five valleys: Molinos, Nereidas, Gualí, Azufrado and Lagunillas. On the way it tore up soil and rock, and some lahars grew up to fourfold {pierson90}. They averaged up to 17 m/s, about 60 km/h, and reached as far as 104 km {pierson90}. The channels come from the real relief; the width is exaggerated and time is sped up. This is not a hazard map.',
      },
    },
    {
      id: 'dome', kind: 'inferred', cam: [0.2, 5.36, 0.8], target: [0, 5.06, 0], cut: 0, night: 0.25, pulse: 0.6, lake: 5.03, plumeKm: 0.5, plume: 0.25, ash: 0, fountKm: 0.03, fount: 0, swell: 0, grow: 1, growFrom: 0,
      name: { es: 'El domo de 2015', en: 'The 2015 dome' },
      text: {
        es: 'Desde 2015 salió lava muy espesa en el fondo del cráter. En diciembre de 2019 el domo medía unos 130 m de ancho y 60 de alto {ordonez22}. Es muy poco: entre 2018 y 2021 se movían abajo unos 10 m³ de magma por segundo y salía solo cerca del 0,2 % {lages24}. El resto suelta su gas y se queda. El domo está dibujado con esas medidas, porque el relieve es anterior.',
        en: 'From 2015 very thick lava came out on the crater floor. By December 2019 the dome was about 130 m wide and 60 m high {ordonez22}. That is very little: between 2018 and 2021 about 10 m³ of magma per second was on the move below, and only about 0.2 % came out {lages24}. The rest releases its gas and stays. The dome is drawn from those measurements, because the relief data are older.',
      },
    },
  ],
  marks: [
    { at: [0, 5.12, 0], side: 'r', kind: 'measured', stages: [0, 1], text: { es: 'Cráter Arenas', en: 'Arenas crater' } },
    { at: [3.95, 4.83, 0], side: 'r', kind: 'measured', stages: [0], text: { es: 'La Olleta, cono chico del flanco', en: 'La Olleta, small flank cone' } },
    { at: [0.7, 5.2, -1.6], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Meseta de hielo · 25 km²', en: 'Ice plateau · 25 km²' } },
    { at: [1.2, 2.3, 0.3], side: 'r', kind: 'inferred', stages: [2, 3], text: { es: 'Cámara de arriba · 2 a 4 km', en: 'Top chamber · 2 to 4 km' } },
    { at: [-1.2, -1.0, 0.3], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Cámara media · 6 km', en: 'Middle chamber · 6 km' } },
    { at: [-1.7, -4.9, 0.3], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Cámara principal · 10 km', en: 'Main chamber · 10 km' } },
    { at: [5.4, -8.9, 0.3], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Bajo el Santa Isabel · 11 a 16 km', en: 'Under Santa Isabel · 11 to 16 km' } },
    { at: [-4.8, 0.9, 0], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Esquistos y granitos', en: 'Schists and granites' } },
    { at: [0.62, 3.7, 0], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Falla Palestina', en: 'Palestina fault' } },
    { at: [-2.1, 4.45, 0], side: 'l', kind: 'schematic', stages: [3], text: { es: 'Lavas y cenizas apiladas', en: 'Stacked lava and ash' } },
    { at: [0.5, 18, 0], side: 'r', kind: 'measured', stages: [4], text: { es: 'Columna · 31 km sobre el mar', en: 'Column · 31 km above sea level' } },
    // Los pueblos quedan fuera del bloque: el rótulo va en el borde, en la dirección de cada uno.
    { at: [-7.95, 3.74, 2.4], side: 'r', kind: 'measured', stages: [6], text: { es: 'Hacia Armero', en: 'To Armero' } },
    { at: [7.95, 3.64, 2.45], side: 'r', kind: 'measured', stages: [6], text: { es: 'Hacia Chinchiná', en: 'To Chinchiná' } },
    { at: [0.05, 5.03, 0], side: 'r', kind: 'schematic', stages: [7], text: { es: 'Domo · 130 m de ancho', en: 'Dome · 130 m wide' } },
    { at: [-0.02, 4.86, 0], side: 'l', kind: 'schematic', stages: [7], text: { es: 'Conducto', en: 'Conduit' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve (modelo Copernicus de 30 m) y la imagen satelital (Sentinel-2, diciembre de 2026). La altura de la columna de 1985, la superficie de hielo y las medidas del domo salen de trabajos publicados.',
      en: 'The relief (Copernicus 30 m model) and the satellite image (Sentinel-2, December 2026). The height of the 1985 column, the ice area and the size of the dome come from published studies.' } },
    { kind: 'inferred', text: {
      es: 'La profundidad de las cámaras, el gas y la recarga. Se deducen de sismos, movimientos del suelo y gases: nadie las vio directamente.',
      en: 'The depth of the chambers, the gas and the recharge. They are deduced from earthquakes, ground movement and gases: nobody has seen them directly.' } },
    { kind: 'schematic', text: {
      es: 'El contorno del hielo de 1985, la forma de las cámaras, los diques, el espesor de cada capa, la forma del domo, y el ancho y la velocidad de los lahares y las nubes ardientes. La fuente bajo el Santa Isabel está corrida hasta el corte. El relieve es posterior a 1985, así que las etapas de ese año usan la montaña de hoy.',
      en: 'The outline of the 1985 ice, the shape of the chambers, the dikes, the thickness of each layer, the shape of the dome, and the width and speed of the lahars and searing clouds. The source under Santa Isabel has been moved to the cut. The relief was measured after 1985, so the stages for that year use today’s mountain.' } },
  ],
  sections: [
    { id: 'why', h: { es: 'Por qué hay un volcán ahí', en: 'Why there is a volcano there' }, p: [
      { es: 'La placa de Nazca se hunde bajo Sudamérica y de ahí viene el magma {gonzalez15}. El Ruiz es uno de doce volcanes alineados de norte a sur a lo largo de 137 km, en lo más alto de la cordillera Central de Colombia {ordonez24}. La línea sigue a la falla Palestina, una fractura de cientos de kilómetros que le facilitaría el paso al magma {gonzalez15}.',
        en: 'The Nazca plate sinks beneath South America, and that is where the magma comes from {gonzalez15}. Ruiz is one of twelve volcanoes lined up north to south over 137 km, along the crest of Colombia’s Central Cordillera {ordonez24}. The line follows the Palestina fault, a fracture hundreds of kilometres long that is thought to ease the way for magma {gonzalez15}.' },
      { es: 'Está apoyado sobre rocas mucho más viejas: sobre todo esquistos, barro marino de hace más de 200 millones de años que la presión y el calor transformaron en láminas {gonzalez15}.',
        en: 'It stands on much older rock: mostly schist, sea-floor mud more than 200 million years old that pressure and heat turned into thin sheets {gonzalez15}.' },
    ] },
    { id: 'growth', h: { es: 'Cómo se armó', en: 'How it was built' }, p: [
      { es: 'Creció por etapas en los últimos 1,8 millones de años. Primero hubo un volcán ancho que terminó hundiéndose en calderas, y encima se apilaron otros dos edificios {gonzalez15}. Dataciones nuevas encuentran además una pausa larga, entre hace unos 680.000 y 550.000 años {zuluaga25}.',
        en: 'It grew in stages over the past 1.8 million years. First came a broad volcano that ended by collapsing into calderas, and two more edifices piled up on top {gonzalez15}. New dating also finds a long pause, between about 680,000 and 550,000 years ago {zuluaga25}.' },
      { es: 'Por eso la cima es un grupo de domos de lava y una meseta, no una punta. Debajo del hielo parece haber una depresión de unos 2 km, quizás una caldera o varios cráteres juntos. En los costados hay grandes cicatrices con forma de herradura, donde la montaña se derrumbó {thouret07}.',
        en: 'That is why the summit is a cluster of lava domes and a plateau, not a peak. Under the ice there seems to be a depression about 2 km wide, perhaps a caldera or several craters together. The sides hold large horseshoe-shaped scars where the mountain collapsed {thouret07}.' },
    ] },
    { id: 'magma', h: { es: 'Qué magma tiene y dónde se guarda', en: 'What its magma is and where it is stored' }, p: [
      { es: 'Es andesita a dacita, con 62 a 66 % de sílice y entre 1 y 4 % de agua disuelta {young91}. Es un magma espeso y con bastante gas, y por eso tiende a explotar. En 1985 salieron mezclados dos magmas distintos {naranjo86}. La entrada de uno más caliente desde abajo pudo haber influido {young91}.',
        en: 'It is andesite to dacite, with 62 to 66 % silica and 1 to 4 % dissolved water {young91}. It is thick and fairly gassy, which is why it tends to explode. Two different magmas came out mixed in 1985 {naranjo86}. A hotter one arriving from below may have played a part {young91}.' },
      { es: 'Varios métodos independientes coinciden en que hay magma a poca profundidad, a menos de 5 km. Más abajo las señales son menos claras. Tampoco se sabe cómo se conecta la fuente profunda bajo el Santa Isabel con el Ruiz {ordonez24}.',
        en: 'Several independent methods agree that there is magma at shallow depth, less than 5 km down. Below that the signals are less clear. Nor is it known how the deep source under Santa Isabel connects to Ruiz {ordonez24}.' },
    ], charts: [{
      title: { es: 'A qué profundidad está el magma, según cada método', en: 'How deep the magma is, according to each method' },
      note: { es: 'Kilómetros bajo la cima o la superficie, según el trabajo. Cada método ve una parte distinta del sistema.', en: 'Kilometres below the summit or the surface, depending on the study. Each method sees a different part of the system.' },
      domain: [0, 18], ticks: [0, 5, 10, 15].map((at) => ({ at, text: { es: `${at} km`, en: `${at} km` } })),
      rows: [
        { name: { es: 'Gases del cráter, 2018 a 2021 {lages24}', en: 'Crater gases, 2018 to 2021 {lages24}' }, from: 1, to: 4, value: { es: '1 a 4', en: '1 to 4' } },
        { name: { es: 'Ondas sísmicas que se frenan en roca con gas y magma {vargas17}', en: 'Seismic waves slowed by rock with gas and magma {vargas17}' }, from: 2, to: 5, value: { es: '2 a 5', en: '2 to 5' } },
        { name: { es: 'Terreno que se inclinó en 2012 {ordonez24}', en: 'Ground tilt in 2012 {ordonez24}' }, from: 1.5, to: 3.5, value: { es: '1,5 a 3,5', en: '1.5 to 3.5' } },
        { name: { es: 'Terreno que bajó de 2010 a 2012 {ordonez24}', en: 'Ground sinking from 2010 to 2012 {ordonez24}' }, from: 3.4, to: 5.8, value: { es: '3,4 a 5,8', en: '3.4 to 5.8' } },
        { name: { es: 'Cámara media {ordonez24,gonzalez15}', en: 'Middle chamber {ordonez24,gonzalez15}' }, from: 6, value: { es: '6', en: '6' } },
        { name: { es: 'Cámara principal {ordonez24,gonzalez15}', en: 'Main chamber {ordonez24,gonzalez15}' }, from: 10, value: { es: '10', en: '10' } },
        { name: { es: 'Bajo el Santa Isabel, por GPS {ordonez24}', en: 'Under Santa Isabel, by GPS {ordonez24}' }, from: 11, to: 16, value: { es: '11 a 16', en: '11 to 16' } },
        { name: { es: 'Bajo el Santa Isabel, por satélite: más de 14 {lundgren15}', en: 'Under Santa Isabel, by satellite: more than 14 {lundgren15}' }, from: 14, to: 18, value: { es: 'más de 14', en: 'more than 14' } },
      ] }] },
    { id: 'y1985', h: { es: 'Un año de avisos', en: 'A year of warnings' }, p: [
      { es: 'El volcán no despertó de golpe. A fines de noviembre de 1984 aumentaron mucho las columnas de vapor {lages24}. El 11 de septiembre de 1985 hubo una explosión de vapor y ceniza que ya bajó un lahar chico por el río Azufrado {garcia17}. En octubre se difundió un mapa preliminar de peligro, con 87 charlas en los pueblos de la zona, entre ellos Armero {garcia17}.',
        en: 'The volcano did not wake up suddenly. In late November 1984 its steam vents grew much stronger {lages24}. On 11 September 1985 a steam and ash explosion already sent a small lahar down the Azufrado river {garcia17}. In October a preliminary hazard map was circulated, with 87 talks in the towns of the area, Armero among them {garcia17}.' },
      { es: 'La fase violenta empezó a las 21:08 del 13 de noviembre {pierson90}. El primer lahar llegó a Armero cerca de las 23:30 {driedger20}. Pasaron más de dos horas. Unas 8.000 personas de Armero sobrevivieron, muchas porque subieron a los cerros cercanos, que ya se habían marcado como puntos de encuentro {garcia17}.',
        en: 'The violent phase began at 21:08 on 13 November {pierson90}. The first lahar reached Armero at about 23:30 {driedger20}. More than two hours went by. Some 8,000 people from Armero survived, many because they went up the nearby hills, already marked as meeting points {garcia17}.' },
      { es: 'Las cifras de muertos varían: más de 23.000 {pierson90,driedger20} o unas 25.000 {naranjo86,garcia17}. También cambia el tamaño que se le asigna a la erupción en la escala de explosividad, que va de 0 a 8: 2 {thouret07}, entre 2 y 3 {vargas17} o 4 {ordonez24}.',
        en: 'Death tolls vary: more than 23,000 {pierson90,driedger20} or about 25,000 {naranjo86,garcia17}. So does the size given to the eruption on the explosivity scale, which runs from 0 to 8: 2 {thouret07}, between 2 and 3 {vargas17} or 4 {ordonez24}.' },
    ], charts: [{
      // Días contados desde el 1 de noviembre de 1984; el 13 de noviembre de 1985 es el día 377.
      title: { es: 'De la primera señal a la erupción', en: 'From the first sign to the eruption' },
      note: { es: 'De noviembre de 1984 a noviembre de 1985.', en: 'From November 1984 to November 1985.' },
      domain: [0, 385], ticks: [[0, 'nov.', 'Nov'], [92, 'feb.', 'Feb'], [181, 'mayo', 'May'], [273, 'ago.', 'Aug'], [365, 'nov.', 'Nov']].map(([at, es, en]) => ({ at: at as number, text: { es: es as string, en: en as string } })),
      rows: [
        { name: { es: 'Más vapor en la cima {lages24}', en: 'More steam at the summit {lages24}' }, from: 25, to: 377, value: { es: 'desde fines de nov.', en: 'from late Nov' } },
        { name: { es: 'Primer seminario público sobre el riesgo {garcia17}', en: 'First public seminar on the risk {garcia17}' }, from: 145, value: { es: '26 de marzo', en: '26 March' } },
        { name: { es: 'Explosión de vapor y ceniza, y un lahar chico {garcia17}', en: 'Steam and ash explosion, and a small lahar {garcia17}' }, from: 314, value: { es: '11 de sept.', en: '11 Sept' } },
        { name: { es: 'Mapa preliminar de peligro y 87 charlas {garcia17}', en: 'Preliminary hazard map and 87 talks {garcia17}' }, from: 348, to: 353, value: { es: '15 al 20 de oct.', en: '15 to 20 Oct' } },
        { name: { es: 'Erupción y lahares {pierson90}', en: 'Eruption and lahars {pierson90}' }, from: 377, value: { es: '13 de nov.', en: '13 Nov' }, strong: true },
      ] }] },
    { id: 'lahar', h: { es: 'Cómo una erupción chica hizo tanto daño', en: 'How a small eruption did so much damage' }, p: [
      { es: 'La clave no fue cuánto hielo había, sino cuánta superficie de nieve tocó el material caliente {pierson90,thouret07}. La erupción se llevó cerca del 16 % de la superficie del hielo y apenas el 9 % de su volumen {thouret07}. Con ese poco se movieron en total unos 90 millones de m³ de barro y rocas {pierson90}.',
        en: 'What mattered was not how much ice there was but how much snow surface the hot material touched {pierson90,thouret07}. The eruption removed about 16 % of the ice area and only 9 % of its volume {thouret07}. That small share set in motion about 90 million m³ of mud and rock in all {pierson90}.' },
      { es: 'En los cañones, el caudal llegó a unos 48.000 m³ por segundo, entre 10 y 20 km de la cima {pierson90}. Encajonado, el barro casi no pierde fuerza, y por eso puede arrasar un pueblo a decenas de kilómetros de un volcán que ni se ve.',
        en: 'In the canyons the flow peaked at about 48,000 m³ per second, 10 to 20 km from the summit {pierson90}. Hemmed in by the walls, the mud loses little force, so it can destroy a town tens of kilometres from a volcano that is out of sight.' },
    ] },
    { id: 'ice', h: { es: 'El hielo que queda', en: 'The ice that remains' }, p: [
      { es: 'El hielo siguió retrocediendo después de 1985, por el clima y por la ceniza oscura, que absorbe más sol {thouret07}. Hay menos agua disponible que entonces, pero el riesgo no desapareció: en enero de 1995 bajó un flujo de medio millón de m³ por el Lagunillas sin que hubiera erupción {thouret07}.',
        en: 'The ice kept retreating after 1985, because of the climate and because dark ash absorbs more sunlight {thouret07}. There is less water available than back then, but the risk has not gone: in January 1995 a flow of half a million m³ ran down the Lagunillas with no eruption at all {thouret07}.' },
    ], charts: [{
      title: { es: 'Superficie de hielo en la cima', en: 'Ice area at the summit' },
      note: { es: 'Kilómetros cuadrados. El dato de 2003 se calculó con la pérdida del 52 % que da el trabajo; el último no indica el año exacto de la medición.', en: 'Square kilometres. The 2003 figure is calculated from the 52 % loss given in the study; the last one does not state the exact year of measurement.' },
      domain: [0, 30], ticks: [0, 10, 20, 30].map((at) => ({ at, text: { es: `${at} km²`, en: `${at} km²` } })),
      rows: [
        { name: { es: 'Antes de la erupción de 1985 {thouret07}', en: 'Before the 1985 eruption {thouret07}' }, from: 0, to: 25, value: { es: '25', en: '25' }, strong: true },
        { name: { es: 'Después de la erupción {thouret07}', en: 'After the eruption {thouret07}' }, from: 0, to: 21, value: { es: '21', en: '21' } },
        { name: { es: '2003 {thouret07}', en: '2003 {thouret07}' }, from: 0, to: 12, value: { es: '12', en: '12' } },
        { name: { es: 'Dato más reciente encontrado {ordonez24}', en: 'Most recent figure found {ordonez24}' }, from: 0, to: 9, value: { es: '9', en: '9' } },
      ] }] },
    { id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' }, p: [
      { es: 'Está activo sin pausa desde 2012, con gas, ceniza ocasional, sismos y un domo {ordonez24}. Suelta mucho más gas del que corresponde a la poca lava que saca: en promedio, unas 1.500 toneladas de dióxido de azufre por día entre 2018 y 2021 {lages24}.',
        en: 'It has been continuously active since 2012, with gas, occasional ash, earthquakes and a dome {ordonez24}. It releases far more gas than its small output of lava would account for: about 1,500 tonnes of sulphur dioxide a day on average between 2018 and 2021 {lages24}.' },
      { es: 'Lo vigila el observatorio de Manizales, del Servicio Geológico Colombiano, creado después de la tragedia {garcia17}. A fines de septiembre de 2026 estaba en alerta amarilla y no emitía ceniza desde el 8 de marzo {sgc26}. Ese estado cambia: el vigente es el que publica el Servicio Geológico Colombiano.',
        en: 'It is monitored by the Manizales observatory, part of the Colombian Geological Survey, created after the tragedy {garcia17}. In late September 2026 it was on yellow alert and had emitted no ash since 8 March {sgc26}. That status changes: the current one is whatever the Colombian Geological Survey publishes.' },
    ] },
    { id: 'open', h: { es: 'Lo que todavía no se sabe', en: 'What is still unknown' }, p: [
      { es: 'No está claro por qué se reactivó en 2012. El terreno se infló bajo el Santa Isabel, que sigue tranquilo, y el que entró en actividad fue el Ruiz. Lo que salió no muestra señales de que ese magma profundo haya llegado a la cámara de arriba {ordonez24}.',
        en: 'It is not clear why it reawakened in 2012. The ground inflated under Santa Isabel, which remains quiet, yet it was Ruiz that became active. What has come out shows no sign that the deep magma has reached the top chamber {ordonez24}.' },
      { es: 'Tampoco se sabe cómo termina una etapa así, con años de gas y poca lava. Los autores advierten que, si el gas dejara de escapar y se acumulara, la actividad podría acelerarse y terminar en una erupción mayor {lages24}.',
        en: 'Nor is it known how a phase like this ends, with years of gas and little lava. The authors warn that if the gas stopped escaping and built up, activity could accelerate and lead to a major eruption {lages24}.' },
    ] },
  ],
  eruptions: [
    { date: { es: '1595', en: '1595' }, what: { es: 'Lahares que mataron a más de 600 personas donde después se levantó Armero {driedger20}.', en: 'Lahars that killed more than 600 people where Armero was later built {driedger20}.' } },
    { date: { es: '1845', en: '1845' }, what: { es: 'Lahares en el mismo lugar, con más de 1.000 muertos {driedger20}.', en: 'Lahars in the same place, with more than 1,000 deaths {driedger20}.' } },
    { date: { es: '13 nov. 1985', en: '13 Nov 1985' }, what: { es: 'Columna de 31 km sobre el nivel del mar {naranjo86} y lahares que mataron a más de 23.000 personas {pierson90}.', en: 'Column 31 km above sea level {naranjo86} and lahars that killed more than 23,000 people {pierson90}.' } },
    { date: { es: '1989', en: '1989' }, what: { es: 'Otra erupción explosiva, sin víctimas {ordonez24}.', en: 'Another explosive eruption, with no casualties {ordonez24}.' } },
    { date: { es: '29 mayo y 30 jun. 2012', en: '29 May and 30 Jun 2012' }, what: { es: 'Dos explosiones chicas y lahares que no pasaron de los alrededores. Hubo alerta roja y nadie murió {ordonez24}.', en: 'Two small explosions and lahars that stayed close to the volcano. A red alert was issued and nobody died {ordonez24}.' } },
    { date: { es: '2015 – 2019', en: '2015 – 2019' }, what: { es: 'Crece un domo de lava de 1,7 millones de m³ en el fondo del cráter {ordonez22,ordonez24}.', en: 'A lava dome of 1.7 million m³ grows on the crater floor {ordonez22,ordonez24}.' } },
  ],
};
