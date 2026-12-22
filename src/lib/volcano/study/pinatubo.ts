import type { VolcanoStudyData } from './types';
import { PINATUBO_REFS } from './pinatuboRefs';

/*
 * Pinatubo por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * Una montaña callada unos 500 años que en nueve horas perdió la cima. Se la vio venir, y por eso hubo tiempo de evacuar.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const PINATUBO: VolcanoStudyData = {
  num: 273083, dataUrl: '/data/volcano/pinatubo', model: 'pinatubo', imageDate: '2025-12-27', refs: PINATUBO_REFS,
  intro: {
    es: 'Llevaba unos 500 años callado. En junio de 1991 perdió la cima en unas nueve horas y su gas enfrió el planeta entero. También fue un éxito: los avisos permitieron evacuar a tiempo. Este bloque de 16 × 16 km usa su relieve real, sin exagerar la altura.',
    en: 'It had been silent for about 500 years. In June 1991 it lost its summit in about nine hours, and its gas cooled the whole planet. It was also a success: the warnings gave people time to leave. This 16 × 16 km block uses its real relief, with no vertical exaggeration.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [4.6, 5.4, 8.6], target: [0, 0.7, 0], fit: 1.25, cut: 8, night: 0, pulse: 0, lake: -6.6, ...QUIET, epoch: 2,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el noroeste. Donde estaba la cima hay un pozo de unos 2,5 km de ancho con un lago adentro {lagmay07}. Ese pozo se llama caldera. Las franjas claras son cauces llenos de la ceniza y la pómez de 1991, que la lluvia fue arrastrando. El relieve y la foto satelital son datos medidos.',
        en: 'You are looking from the northwest. Where the summit used to be there is a hollow about 2.5 km wide with a lake inside {lagmay07}. That hollow is called a caldera. The pale strips are river beds full of the ash and pumice of 1991, which the rain has been carrying away. The relief and the satellite photo are measured data.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.0, -1.5, 28], target: [0, -6.0, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.15, lake: -6.6, ...QUIET, swell: 0.02, epoch: 0,
      name: { es: 'Qué había abajo', en: 'What lay beneath' },
      text: {
        es: 'Así pudo ser antes de la erupción. El depósito de magma estaba entre unos 6 y 14 km de profundidad {tamura21}. No era una pileta de lava: gran parte era una masa de cristales con bolsas de líquido, casi sólida en la parte de arriba {tamura21}. Desde abajo llegó otro magma, más caliente, llamado basalto {tamura23}. Las formas son un dibujo.',
        en: 'This is how it may have been before the eruption. The magma store lay between about 6 and 14 km down {tamura21}. It was not a pool of lava: much of it was a mass of crystals with pockets of liquid, almost solid in its upper part {tamura21}. Another, hotter magma, called basalt, arrived from below {tamura23}. The shapes are drawn.',
      },
    },
    {
      id: 'warnings', kind: 'schematic', cam: [4.6, 3.5, 7.4], target: [0.2, 1.1, 0], fit: 1.3, cut: 0, night: 0.05, pulse: 0.55, lake: 1.35, lakeFrom: -5.5, plumeKm: 1.6, plume: 0.4, ash: 0.35, fountKm: 0.05, fount: 0, swell: 0.03, epoch: 0, from: [0.35, 1.55, 0.35],
      name: { es: 'Dos meses de avisos', en: 'Two months of warnings' },
      text: {
        es: 'La montaña medía 1.745 m {manville00}. A principios de abril de 1991 hubo explosiones de vapor y enseguida cientos de sismos chicos por día {manville00}. Del 8 al 12 de junio asomó lava cerca de la cima {manville00}. La montaña de antes es una reconstrucción nuestra. El magma en realidad tardó mucho más que en esta animación.',
        en: 'The mountain was 1,745 m high {manville00}. In early April 1991 there were steam explosions, soon followed by hundreds of small earthquakes a day {manville00}. From 8 to 12 June lava came out near the summit {manville00}. The earlier mountain is our own reconstruction. The magma really took far longer than in this animation.',
      },
    },
    {
      id: 'column', kind: 'schematic', cam: [17, 13, 42], target: [-1, 11.0, 0], fit: 1.1, cut: 8, night: 0, pulse: 1, lake: 1.6, plumeKm: 20, plume: 1, ash: 0.7, fountKm: 0.5, fount: 0.25, swell: 0, epoch: 0, ashfall: 0.2, from: [0, 1.7, 0],
      name: { es: '12 de junio: la primera columna', en: '12 June: the first column' },
      text: {
        es: 'A las 8:51 de la mañana una columna de ceniza subió unos 20 km {manville00}. Hasta el 14 hubo cuatro erupciones así, de 19 a 24 km {harris24}. El magma de la primera hizo su último tramo en un lapso de entre dos horas y dos días {harris24}. La zona de evacuación pasó a 30 km y ya había más de 58.000 personas afuera {manville00}.',
        en: 'At 8:51 in the morning a column of ash rose about 20 km {manville00}. By the 14th there had been four eruptions like it, 19 to 24 km high {harris24}. The magma of the first one made its final climb in somewhere between two hours and two days {harris24}. The evacuation zone was widened to 30 km, and more than 58,000 people had already left {manville00}.',
      },
    },
    {
      id: 'climax', kind: 'schematic', cam: [24, 26, 78], target: [-3, 20.5, 0], fit: 1.1, cut: 8, night: 0.45, pulse: 1, lake: 1.6, plumeKm: 38, plume: 1, ash: 0.9, fountKm: 0.7, fount: 0.35, swell: 0, epoch: 0, ashfall: 0.6, from: [0, 1.7, 0],
      name: { es: '15 de junio: la grande', en: '15 June: the big one' },
      text: {
        es: 'La fase más fuerte empezó a las 13:42 y duró unas nueve horas {manville00}. La columna llegó a unos 40 km {holasek96}. La nube se abrió como un paraguas de 400 km de ancho en dos horas {manville00}. A la vez pasaba un tifón, el Yunya. La lluvia mojó la ceniza, y mojada pesa más: por eso cayeron tantos techos {manville00}.',
        en: 'The strongest phase began at 13:42 and lasted about nine hours {manville00}. The column reached about 40 km {holasek96}. The cloud opened like an umbrella 400 km wide within two hours {manville00}. A typhoon, Yunya, was passing over at the same time. The rain soaked the ash, and wet ash weighs more: that is why so many roofs fell {manville00}.',
      },
    },
    {
      id: 'currents', kind: 'schematic', cam: [9.6, 7.2, 11.2], target: [0, 0.6, 0], fit: 1.3, cut: 8, night: 0.4, pulse: 1, lake: 1.6, plumeKm: 6, plume: 1, ash: 1, fountKm: 0.5, fount: 0.35, swell: 0, epoch: 0, ashfall: 0.6, from: [0, 1.7, 0], flow: 'ash', flowSet: 'ash', flowKm: 12,
      name: { es: 'Nubes ardientes', en: 'Searing clouds' },
      text: {
        es: 'Parte de la columna se desplomó. Corrientes de pómez, ceniza y gas muy calientes bajaron por todos los lados hasta 12 o 14 km, más allá de este bloque {manville00}. Taparon unos 400 km² y en algunos lugares dejaron hasta 200 m de material {manville00}. La mayor parte llegó cuando ya dejaba de llover pómez {rosi01}. El camino está calculado con el relieve; el ancho es un dibujo.',
        en: 'Part of the column collapsed. Very hot currents of pumice, ash and gas ran down every side for 12 to 14 km, beyond the edge of this block {manville00}. They covered about 400 km² and in some places left up to 200 m of material {manville00}. Most of it came as the fall of pumice was ending {rosi01}. The path is worked out from the relief; the width is drawn.',
      },
    },
    {
      id: 'collapse', kind: 'schematic', cam: [3.2, 3.9, 9.4], target: [0, 0.3, 0], fit: 1.35, cut: 0, night: 0.2, pulse: 0.3, lake: -6.6, plumeKm: 3, plume: 0.35, ash: 0.8, fountKm: 0.05, fount: 0, swell: 0, epoch: 1, epochFrom: 0, ashfall: 0.6, from: [0, 0.85, 0],
      name: { es: 'La cima se hunde', en: 'The summit sinks' },
      text: {
        es: 'La cima se cayó hacia adentro. Al salir tanto magma, el techo del depósito quedó sin apoyo y bajó por fallas. El hundimiento final fue cerca de las 19:11, cuando casi toda la pómez ya había salido {rosi01}. Quedó una caldera de unos 2,5 km {lagmay07}. Las fallas y el relleno son un dibujo.',
        en: 'The summit fell inwards. With so much magma gone, the roof of the store lost its support and dropped along faults. The final collapse came at about 19:11, when almost all the pumice was already out {rosi01}. It left a caldera about 2.5 km wide {lagmay07}. The faults and the infill are drawn.',
      },
    },
    {
      id: 'lahars', kind: 'schematic', cam: [10.4, 7.0, 9.4], target: [0.6, 0.5, 0], fit: 1.3, cut: 8, night: 0.1, pulse: 0, lake: -6.6, ...QUIET, epoch: 1, ashfall: 0.75, from: [0, 0.85, 0], flow: 'mud', flowSet: 'lahar', flowKm: 12,
      name: { es: 'Años de barro', en: 'Years of mud' },
      text: {
        es: 'Cada temporada de lluvias el agua arrastró ese material suelto en ríos de barro, llamados lahares. Llegaron hasta 60 o 70 km {manville00}. Solo hasta octubre de 1991 movieron 0,9 km³ y taparon unos 300 km² {manville00}. A fines de 1993 había 50.000 personas sin casa {manville00}. Los caminos salen del relieve de hoy.',
        en: 'Every rainy season the water dragged that loose material away in rivers of mud, called lahars. They reached 60 to 70 km {manville00}. By October 1991 alone they had moved 0.9 km³ and buried about 300 km² {manville00}. By the end of 1993, 50,000 people were homeless {manville00}. The paths come from today’s relief.',
      },
    },
    {
      id: 'lake', kind: 'schematic', cam: [2.8, 3.2, 7.0], target: [0, 0.75, 0], fit: 1.35, cut: 0, night: 0, pulse: 0, lake: -6.6, ...QUIET, epoch: 2, epochFrom: 1,
      name: { es: 'Nace un lago', en: 'A lake is born' },
      text: {
        es: 'El pozo juntó lluvia y agua caliente de abajo desde septiembre de 1991, y subió cerca de 1 m por mes {stimac04}. En 2001 llegó al punto más bajo del borde. En julio de 2002, con lluvias fuertes, el agua cortó 23 m de ese borde y salieron unos 65 millones de m³ {lagmay07}. La forma del fondo es un dibujo.',
        en: 'From September 1991 the hollow gathered rain and hot water from below, rising about 1 m a month {stimac04}. In 2001 it reached the lowest point of the rim. In July 2002, during heavy rain, the water cut 23 m down into that rim and about 65 million m³ poured out {lagmay07}. The shape of the lake bed is drawn.',
      },
    },
  ],
  marks: [
    { at: [0.05, 0.93, 0.15], side: 'r', kind: 'measured', stages: [0], text: { es: 'Lago de la caldera', en: 'Caldera lake' } },
    { at: [0, 1.4, -1.5], side: 'l', kind: 'measured', stages: [0], text: { es: 'Borde sur · unos 1.400 m', en: 'South rim · about 1,400 m' } },
    { at: [3.6, -8.0, 0.2], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito de magma · 6 a 14 km', en: 'Magma store · 6 to 14 km' } },
    { at: [-4.9, -7.4, 0], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Masa de cristales', en: 'Mass of crystals' } },
    { at: [2.3, -13.2, 0.2], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Entra basalto', en: 'Basalt comes in' } },
    { at: [0, 1.75, 0], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Cima de antes · 1.745 m', en: 'Former summit · 1,745 m' } },
    { at: [1.2, 0.2, 0], side: 'r', kind: 'schematic', stages: [6], text: { es: 'El centro baja por fallas', en: 'The centre drops along faults' } },
    { at: [-0.6, 0.6, 0], side: 'l', kind: 'schematic', stages: [6, 8], text: { es: 'Restos de la cima caída', en: 'Remains of the fallen summit' } },
    { at: [0.3, 0.86, 0], side: 'r', kind: 'schematic', stages: [8], text: { es: 'Lago', en: 'Lake' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve de hoy (modelo Copernicus de 30 m) y la imagen satelital (Sentinel-2, diciembre de 2025).',
      en: 'Today’s relief (Copernicus 30 m model) and the satellite image (Sentinel-2, December 2025).' } },
    { kind: 'inferred', text: {
      es: 'El depósito de magma, la masa de cristales y la llegada del basalto. Se deducen de los minerales de las rocas y de los sismos: nadie los vio directamente.',
      en: 'The magma store, the mass of crystals and the arrival of the basalt. They are deduced from the minerals in the rocks and from earthquakes: nobody has seen them directly.' } },
    { kind: 'schematic', text: {
      es: 'La montaña de antes de 1991. La reconstruimos con la altura publicada de la cima {manville00} y las laderas de hoy, así que los detalles no son exactos y falta el domo de lava de junio. También el fondo del lago, que ajustamos al volumen de agua publicado {lagmay07}, la forma de los depósitos, las fallas, las capas, los colores de las otras épocas y el ancho de las nubes y el barro. No es un mapa de peligro.',
      en: 'The mountain as it was before 1991. We reconstructed it from the published height of the summit {manville00} and today’s slopes, so the details are not exact and the lava dome of June is missing. Also the lake bed, which we fitted to the published volume of water {lagmay07}, the shape of the magma stores, the faults, the layers, the colours of the other periods, and the width of the clouds and the mud. This is not a hazard map.' } },
  ],
  sections: [
    { id: 'why', h: { es: 'Por qué despertó', en: 'Why it woke up' }, p: [
      { es: 'Filipinas está sobre un borde donde una placa del fondo del mar se mete debajo de otra, en la fosa de Manila {manville00}. Eso alimenta de magma a este volcán.',
        en: 'The Philippines sits on an edge where a plate of sea floor slides under another, at the Manila trench {manville00}. That supplies this volcano with magma.' },
      { es: 'El magma principal, llamado dacita, se juntó durante siglos. Después llegó desde abajo un basalto más caliente, por lo menos 50 días antes de la erupción {tamura21}. La mezcla de los dos, cargada de gas, subió primero y abrió el camino. Unos días después salió la dacita {tamura23}.',
        en: 'The main magma, called dacite, gathered over centuries. Then hotter basalt arrived from below, at least 50 days before the eruption {tamura21}. The mixture of the two, full of gas, rose first and opened the way. A few days later the dacite came out {tamura23}.' },
      { es: '¿Tuvo que ver el terremoto de magnitud 7,8 de julio de 1990, a unos 100 km {manville00}? Un cálculo dice que por sí solo no alcanza para explicar tanto magma, aunque pudo haber dado un empujón {ohkura94}. No está probado.',
        en: 'Did the magnitude 7.8 earthquake of July 1990, about 100 km away, play a part {manville00}? One calculation says that on its own it is not enough to explain so much magma, although it may have given it a push {ohkura94}. It has not been proved.' },
    ] },
    { id: 'saved', h: { es: 'Cómo se salvaron miles de personas', en: 'How thousands of people were saved' }, p: [
      { es: 'Más de 30.000 personas vivían en las laderas y unas 500.000 en la llanura de alrededor {manville00}. Científicos filipinos y de Estados Unidos instalaron sensores, midieron el gas y armaron una escala de alerta {manville00}.',
        en: 'More than 30,000 people lived on the slopes and about 500,000 on the surrounding plain {manville00}. Scientists from the Philippines and the United States installed sensors, measured the gas and set up an alert scale {manville00}.' },
      { es: 'La alerta subió a 3 el 5 de junio, a 4 el 7 y a 5, la más alta, el 9 {manville00}. La erupción mayor fue seis días después. Para entonces la zona a evacuar llegaba a 30 km.',
        en: 'The alert went up to 3 on 5 June, to 4 on the 7th and to 5, the highest, on the 9th {manville00}. The main eruption came six days later. By then the evacuation zone reached 30 km.' },
      { es: 'Murieron 932 personas, contando las que después enfermaron o pasaron hambre. Sin los avisos podrían haber sido más de 20.000 {manville00}. Unas 360 murieron por techos y edificios que cedieron con el peso de la ceniza, y entre 50 y 100 por las nubes ardientes y los primeros barros {manville00}.',
        en: 'In all, 932 people died, counting those who later fell ill or went hungry. Without the warnings it could have been more than 20,000 {manville00}. About 360 were killed by roofs and buildings that gave way under the weight of the ash, and between 50 and 100 by the searing clouds and the first mudflows {manville00}.' },
    ], charts: [{
      title: { es: 'La zona de evacuación se fue agrandando', en: 'The evacuation zone kept growing' },
      note: { es: 'Kilómetros desde la cima.', en: 'Kilometres from the summit.' },
      domain: [0, 34], ticks: [0, 10, 20, 30].map((at) => ({ at, text: { es: String(at), en: String(at) } })),
      rows: [
        { name: { es: 'Abril {manville00}', en: 'April {manville00}' }, from: 0, to: 10, value: { es: '10', en: '10' } },
        { name: { es: '9 de junio {manville00}', en: '9 June {manville00}' }, from: 0, to: 20, value: { es: '20', en: '20' } },
        { name: { es: '12 de junio {manville00}', en: '12 June {manville00}' }, from: 0, to: 30, value: { es: '30', en: '30' }, strong: true },
      ] }] },
    { id: 'size', h: { es: 'El tamaño de la erupción', en: 'The size of the eruption' }, p: [
      { es: 'Salieron entre 8,4 y 10,4 km³ de material suelto, que equivalen a entre 3,7 y 5,3 km³ de magma {manville00}. Con imágenes satelitales otro cálculo da unos 5,5 {holasek96}.',
        en: 'Between 8.4 and 10.4 km³ of loose material came out, equal to between 3.7 and 5.3 km³ of magma {manville00}. Another calculation, from satellite images, gives about 5.5 {holasek96}.' },
      { es: 'Más de 1 cm de ceniza tapó unos 7.500 km² de tierra, y más de 10 cm, unos 2.000 km² muy poblados {manville00}. En la base Clark, a 25 km, cayeron entre 30 y 40 cm. En Manila, a 110 km, medio centímetro {manville00}.',
        en: 'More than 1 cm of ash covered about 7,500 km² of land, and more than 10 cm covered about 2,000 densely populated km² {manville00}. At Clark air base, 25 km away, 30 to 40 cm fell. In Manila, 110 km away, half a centimetre {manville00}.' },
      { es: 'Antes de la fase mayor hubo 13 explosiones que lanzaron nubes ardientes, con pausas de entre 28 y 262 minutos. En cada pausa el magma del conducto perdía gas y formaba un tapón, que la explosión siguiente rompía {hammer99}.',
        en: 'Before the main phase there were 13 explosions that sent out searing clouds, with pauses of 28 to 262 minutes. In each pause the magma in the conduit lost gas and formed a plug, which the next explosion broke {hammer99}.' },
    ], charts: [{
      title: { es: 'Altura de las columnas de ceniza', en: 'Height of the ash columns' },
      note: { es: 'Kilómetros sobre el nivel del mar, valores aproximados.', en: 'Kilometres above sea level, approximate values.' },
      domain: [0, 46], ticks: [0, 10, 20, 30, 40].map((at) => ({ at, text: { es: String(at), en: String(at) } })),
      rows: [
        { name: { es: '12 al 14 de junio {harris24}', en: '12 to 14 June {harris24}' }, from: 19, to: 24, value: { es: '19 a 24', en: '19 to 24' } },
        { name: { es: '15 de junio, por satélite {holasek96}', en: '15 June, from satellites {holasek96}' }, from: 40, value: { es: '40', en: '40' }, strong: true },
        { name: { es: '15 de junio, por la pómez {rosi01}', en: '15 June, from the pumice {rosi01}' }, from: 42, value: { es: '42', en: '42' }, strong: true },
      ] }] },
    { id: 'climate', h: { es: 'Enfrió el planeta', en: 'It cooled the planet' }, p: [
      { es: 'La erupción largó unos 18 o 19 millones de toneladas de dióxido de azufre, con un margen de 4 {guo04}. A tanta altura no hay lluvia que lave ese gas enseguida. Se convirtió en gotitas que reflejan la luz del Sol y dieron la vuelta al mundo.',
        en: 'The eruption released about 18 or 19 million tonnes of sulphur dioxide, give or take 4 {guo04}. That high up there is no rain to wash the gas out quickly. It turned into tiny droplets that reflect sunlight and spread around the world.' },
      { es: 'La superficie del planeta se enfrió cerca de 0,5 °C, y unos 0,7 en el hemisferio norte {polvani19}. También se le atribuyó un invierno templado en los continentes del norte. Un estudio con muchas simulaciones encontró que eso se explica por la variación normal del clima {polvani19}.',
        en: 'The surface of the planet cooled by about 0.5 °C, and by about 0.7 in the northern hemisphere {polvani19}. It was also blamed for a mild winter on the northern continents. A study with many simulations found that this is explained by the normal variation of the climate {polvani19}.' },
      { es: 'Salió mucho más azufre del que podía estar disuelto en el magma. La explicación propuesta es que ya había gas separado en el depósito antes de la erupción {wallace94}.',
        en: 'Far more sulphur came out than could have been dissolved in the magma. The proposed explanation is that there was already separate gas in the store before the eruption {wallace94}.' },
    ] },
    { id: 'mud', h: { es: 'El problema que duró más que la erupción', en: 'The problem that outlasted the eruption' }, p: [
      { es: 'En las laderas quedaron entre 5 y 6 km³ de material suelto {lagmay07}. Las lluvias lo bajaron durante años. El municipio de Bacolor quedó tapado por 5 o 6 m de barro en 1995 y 1996 {manville00}.',
        en: 'Between 5 and 6 km³ of loose material was left on the slopes {lagmay07}. The rains brought it down for years. The town of Bacolor was buried under 5 to 6 m of mud in 1995 and 1996 {manville00}.' },
      { es: 'Además ese material seguía caliente, y al mojarse explotaba {manville00}. En septiembre de 1991, tres meses después, esas explosiones todavía levantaban ceniza hasta 19 km {holasek96}.',
        en: 'That material was also still hot, and it exploded when it got wet {manville00}. In September 1991, three months later, those explosions were still sending ash up to 19 km {holasek96}.' },
      { es: 'Unos dos millones de personas sufrieron las consecuencias de algún modo {manville00}. Para los aetas, el pueblo originario que vivía en la montaña, fue peor: unos 12.000 fueron reubicados lejos y perdieron su forma de vida {manville00}.',
        en: 'About two million people were affected in some way {manville00}. For the Aetas, the indigenous people who lived on the mountain, it was worse: about 12,000 were resettled far away and lost their way of life {manville00}.' },
    ] },
    { id: 'lake', h: { es: 'El lago que se desbordó', en: 'The lake that overflowed' }, p: [
      { es: 'Al principio era chico, y a fines de 1992 fue muy ácido, después de que saliera un domo de lava en el fondo. Con los años lo fue llenando la lluvia: pasó de 40 a 26 °C y perdió acidez {stimac04}.',
        en: 'At first it was small, and in late 1992 it was very acid, after a lava dome came up on its floor. Over the years rain filled it: it went from 40 to 26 °C and became less acid {stimac04}.' },
      { es: 'En 2001 se cavó un canal para provocar una salida controlada, pero no funcionó. El 10 de julio de 2002 una tormenta rompió el borde y el barro bajó por el río Bucao {lagmay07,yang05}. Murieron dos personas {yang05}.',
        en: 'In 2001 a canal was dug to bring about a controlled outflow, but it did not work. On 10 July 2002 a storm broke through the rim and mud ran down the Bucao river {lagmay07,yang05}. Two people died {yang05}.' },
      { es: 'Hoy otra rotura así es mucho menos probable, porque el agua se llevó la roca floja y dejó roca más firme. Pero quedaron unos 95 millones de m³, y un derrumbe podría tapar la salida y hacer subir el lago otra vez {lagmay07}.',
        en: 'Another break like that is much less likely today, because the water carried off the weak rock and left firmer rock. But about 95 million m³ remained, and a landslide could block the outlet and make the lake rise again {lagmay07}.' },
    ] },
    { id: 'open', h: { es: 'Lo que todavía no se sabe', en: 'What is still unknown' }, p: [
      { es: 'De dónde salió la dacita sigue en estudio. Un trabajo reciente dice que no fue un solo magma, sino por lo menos dos, nacidos de roca de la corteza que se derritió con el calor del basalto {tamura23}.',
        en: 'Where the dacite came from is still being studied. Recent work says it was not a single magma but at least two, born from rock in the crust melted by the heat of the basalt {tamura23}.' },
      { es: 'Tampoco hay acuerdo sobre por qué la columna fue bajando durante la tarde del 15. Una idea es que salía menos magma. Otra, que la columna alta fue reemplazada por la nube que levantaban las corrientes del suelo {rosi01}.',
        en: 'Nor is there agreement on why the column gradually dropped during the afternoon of the 15th. One idea is that less magma was coming out. Another is that the tall column was replaced by the cloud rising from the currents on the ground {rosi01}.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Hace unos 35.000 años', en: 'About 35,000 years ago' }, what: { es: 'Empieza el Pinatubo moderno, sobre un volcán más viejo {manville00}.', en: 'The modern Pinatubo begins, on top of an older volcano {manville00}.' } },
    { date: { es: 'Hace unos 500 años', en: 'About 500 years ago' }, what: { es: 'Última etapa de erupciones antes de la de 1991 {tamura21}.', en: 'Last period of eruptions before that of 1991 {tamura21}.' } },
    { date: { es: 'Abr. 1991', en: 'Apr 1991' }, what: { es: 'Explosiones de vapor y primera evacuación, de 5.000 personas {manville00}.', en: 'Steam explosions and first evacuation, of 5,000 people {manville00}.' } },
    { date: { es: '12 jun. 1991', en: '12 Jun 1991' }, what: { es: 'Primera gran columna, de unos 20 km {manville00}.', en: 'First great column, about 20 km high {manville00}.' } },
    { date: { es: '15 jun. 1991', en: '15 Jun 1991' }, what: { es: 'La erupción mayor. Se hunde la cima {manville00,rosi01}.', en: 'The main eruption. The summit sinks {manville00,rosi01}.' } },
    { date: { es: 'Jul.–oct. 1992', en: 'Jul–Oct 1992' }, what: { es: 'Sale un domo de lava chico dentro de la caldera {manville00}.', en: 'A small lava dome comes up inside the caldera {manville00}.' } },
    { date: { es: 'Jul. 2002', en: 'Jul 2002' }, what: { es: 'Se rompe el borde del lago. No fue una erupción {lagmay07,yang05}.', en: 'The rim of the lake breaks. It was not an eruption {lagmay07,yang05}.' } },
    { date: { es: '2021', en: '2021' }, what: { es: 'Última erupción que registra el catálogo del Smithsonian, el mismo que usa la ficha de arriba {gvp}.', en: 'Last eruption recorded in the Smithsonian catalogue, the same one used in the summary above {gvp}.' } },
  ],
};
