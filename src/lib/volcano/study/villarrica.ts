import type { VolcanoStudyData } from './types';
import { VILLARRICA_REFS } from './villarricaRefs';

/*
 * Villarrica por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * Las profundidades sacadas de cristales se cuentan desde la superficie: en el modelo, y = 2,85 − profundidad.
 * La fuente del levantamiento de 2015 se publicó bajo el nivel del mar {delgado17}: y = −4,2.
 */
export const VILLARRICA: VolcanoStudyData = {
  num: 357120, dataUrl: '/data/volcano/villarrica', model: 'villarrica', imageDate: '2023-02-27', refs: VILLARRICA_REFS,
  intro: {
    es: 'El Villarrica suele tener un lago de lava en la cima y casi siempre está largando gas. Este bloque de 16 × 16 km usa su relieve real, sin exagerar la altura. Abrilo para ver qué hay abajo y seguí al magma desde 16 km de profundidad hasta la erupción de 2015.',
    en: 'Villarrica often has a lava lake at its summit and is almost always giving off gas. This 16 × 16 km block uses its real relief, with no vertical exaggeration. Open it to see what lies below, and follow the magma from 16 km deep up to the 2015 eruption.',
  },
  stages: [
    {
      id: 'outside', kind: 'measured', cam: [7.5, 7.4, 16.5], target: [0, 1.0, 0.4], cut: 8, night: 0, pulse: 0.15, lake: 2.72, plumeKm: 0.9, plume: 0.55, ash: 0, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: 'El volcán', en: 'The volcano' },
      text: {
        es: 'Un cono de 2.847 m con glaciares {gvp,brock07}. Lo mirás desde el norte, del lado de Pucón. El relieve y la foto satelital son datos medidos. Pasá a la etapa siguiente para abrirlo.',
        en: 'A 2,847 m cone with glaciers {gvp,brock07}. You are looking from the north, the Pucón side. The relief and the satellite photo are measured data. Go to the next stage to open it.',
      },
    },
    {
      id: 'deep', kind: 'inferred', cam: [5.5, -2.5, 31], target: [0, -7.2, 0], fit: 0.95, cut: 0, night: 0, pulse: 0.15, lake: 2.72, plumeKm: 0.9, plume: 0.5, ash: 0, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: 'Zona profunda', en: 'Deep zone' },
      text: {
        es: 'El magma de 2015 estuvo guardado entre 9,4 y 16,3 km de profundidad, a unos 1.140 °C {romero22}. No sería una gran cámara líquida, sino varios reservorios separados {boschetty22}. La profundidad sale de la química de los cristales; la forma de las lentes es un dibujo.',
        en: 'The 2015 magma was stored between 9.4 and 16.3 km deep, at about 1,140 °C {romero22}. It was probably not one large liquid chamber but several separate reservoirs {boschetty22}. The depth comes from crystal chemistry; the shape of the lenses is drawn.',
      },
    },
    {
      id: 'ascent', kind: 'inferred', cam: [3, -2, 16], target: [0, -4.2, 0], cut: 0, night: 0, pulse: 0.25, lake: 2.72, plumeKm: 0.9, plume: 0.5, ash: 0, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: 'Ascenso', en: 'Ascent' },
      text: {
        es: 'Al subir, la presión baja y el gas disuelto forma burbujas, como al abrir una gaseosa. La recarga rica en gas empieza a perderlo a más de 12 km {cortes24}. Las burbujas hacen más liviano al magma y lo empujan hacia arriba.',
        en: 'As magma rises, pressure drops and dissolved gas forms bubbles, like opening a fizzy drink. The gas-rich recharge starts losing it deeper than 12 km {cortes24}. The bubbles make the magma lighter and drive it upward.',
      },
    },
    {
      id: 'shallow', kind: 'inferred', cam: [0.2, 0.6, 14.5], target: [-1.3, -1.2, 0], cut: 0, night: 0, pulse: 0.3, lake: 2.72, plumeKm: 0.9, plume: 0.5, ash: 0, fountKm: 0.03, fount: 0, swell: 0.05,
      name: { es: 'Reservorio somero', en: 'Shallow reservoir' },
      text: {
        es: 'Los cristales indican que parte del magma para a unos 3 km de hondo, mezclado con cristales como un granizado {cortes24}. Hay además otro lugar que empujó: después de la erupción de 2015 el suelo subió de 4 a 6 cm a unos 5 km al sudeste {romero18}, y la fuente se calculó a 4,2 km bajo el nivel del mar {delgado17}. En el dibujo la acercamos al corte para que se vea. Que esté unida al cráter no se sabe. El latido está muy exagerado.',
        en: 'Crystals show that some of the magma pauses about 3 km down, mixed with crystals like a slush {cortes24}. Another place also pushed: after the 2015 eruption the ground rose 4 to 6 cm about 5 km to the southeast {romero18}, and the source was calculated at 4.2 km below sea level {delgado17}. In the drawing we moved it up to the cut so you can see it. Whether it connects to the crater is not known. The pulsing is greatly exaggerated.',
      },
    },
    {
      id: 'conduit', kind: 'inferred', cam: [0.45, 2.55, 2.0], target: [0, 2.3, 0], cut: 0, night: 0, pulse: 0.4, lake: 2.72, plumeKm: 0.8, plume: 0.45, ash: 0, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: 'Conducto', en: 'Conduit' },
      text: {
        es: 'El conducto funciona como una cinta: el magma con gas sube, lo suelta en el lago y, ya más denso, vuelve a bajar {richardson13,ripepe10}. Por eso el lago sigue caliente sin desbordar. Un modelo de la erupción de 2015 usa un conducto de solo 4 m de radio {guzman26}; acá está ensanchado para que se vea.',
        en: 'The conduit works like a conveyor belt: gas-rich magma rises, releases its gas in the lake and, now denser, sinks again {richardson13,ripepe10}. That is why the lake stays hot without overflowing. A model of the 2015 eruption uses a conduit only 4 m in radius {guzman26}; here it is widened so you can see it.',
      },
    },
    {
      id: 'lake', kind: 'schematic', cam: [0.12, 3.03, 0.5], target: [0, 2.73, 0], cut: 0, night: 0.3, pulse: 0.45, lake: 2.72, plumeKm: 0.5, plume: 0.3, ash: 0, fountKm: 0.035, fount: 0.12, swell: 0,
      name: { es: 'Lago de lava', en: 'Lava lake' },
      text: {
        es: 'En las épocas estudiadas, el lago midió de 30 a 60 m de diámetro {calder04} y estuvo casi siempre a más de 80 m por debajo del borde del cráter {palma08}. En 2004 reventaban unas 9 burbujas por minuto {gurioli08}, y a veces hay fuentes pequeñas de 10 a 40 m {palma08}. Sube, baja y a veces queda tapado. En el modelo está varias veces más ancho.',
        en: 'In the periods studied, the lake was 30 to 60 m across {calder04} and mostly sat more than 80 m below the crater rim {palma08}. In 2004 about 9 bubbles burst per minute {gurioli08}, and small fountains of 10 to 40 m sometimes appear {palma08}. It rises, sinks and is sometimes covered. The model shows it several times wider.',
      },
    },
    {
      id: 'paroxysm', kind: 'schematic', cam: [5, 4.2, 16.5], target: [-0.9, 5.2, 0], cut: 0, night: 1, pulse: 1, lake: 2.8, plumeKm: 6.5, plume: 0.9, ash: 1, fountKm: 1.5, fount: 1, swell: 0.02,
      name: { es: '3 de marzo de 2015', en: '3 March 2015' },
      text: {
        es: 'A las 03:08 de la madrugada empezó una fuente de lava de 1,5 km de alto. La columna de ceniza llegó a entre 6 y 8 km según las observaciones y a unos 10,8 km según el cálculo con el depósito. Esa columna se sostuvo 16 minutos {romero18}. La fuente está a escala; la nube está recortada para que entre.',
        en: 'At 03:08, in the dark, a lava fountain 1.5 km high began. The ash column reached 6 to 8 km according to observations and about 10.8 km according to the deposit-based estimate. That column was sustained for 16 minutes {romero18}. The fountain is to scale; the cloud is cropped to fit.',
      },
    },
    {
      id: 'lahars', kind: 'schematic', cam: [4.2, 7.6, 14.5], target: [0.3, 1.0, 1.6], fit: 0.95, cut: 8, night: 0, pulse: 0.3, lake: 2.72, plumeKm: 1.6, plume: 0.6, ash: 0.5, fountKm: 0.03, fount: 0, swell: 0, lahar: true,
      name: { es: 'Lahares', en: 'Lahars' },
      text: {
        es: 'La lava derrite nieve y hielo, y baja un barro con rocas y troncos: el lahar. En 2015 un lahar recorrió más de 20 km. Entre los 2 y los 12 km del cráter, su primer pulso promedió 38 m/s, unos 137 km/h {johnson15}. Acá los cauces salen del relieve real y el tiempo va unas 25 veces más rápido. El ancho del barro está exagerado, y que un cauce apunte a un pueblo no quiere decir que el lahar llegue: no es un mapa de peligro.',
        en: 'Lava melts snow and ice, and a slurry of mud, rocks and logs runs down: a lahar. In 2015 one travelled more than 20 km. Between 2 and 12 km from the crater, its first pulse averaged 38 m/s, about 137 km/h {johnson15}. Here the channels come from the real relief and time runs about 25 times faster. The width of the mud is exaggerated, and a channel pointing at a town does not mean the lahar gets there: this is not a hazard map.',
      },
    },
  ],
  marks: [
    { at: [0, 2.86, 0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Cráter · 2.847 m', en: 'Crater · 2,847 m' } },
    { at: [0.8, -10.4, 0.3], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Reservorios · 9 a 16 km', en: 'Reservoirs · 9 to 16 km' } },
    { at: [-1.1, -0.35, 0.3], side: 'l', kind: 'inferred', stages: [1, 2, 3], text: { es: 'Reservorio somero · unos 3 km', en: 'Shallow reservoir · about 3 km' } },
    { at: [-2.7, -4.2, 0.3], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Empujó en 2015', en: 'Pushed in 2015' } },
    { at: [-4.6, -2.2, 0], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Granitos y rocas antiguas', en: 'Granites and old rocks' } },
    { at: [0.25, -4.6, 0.2], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Diques: grietas con magma', en: 'Dikes: cracks filled with magma' } },
    { at: [-1.9, 1.75, 0], side: 'l', kind: 'schematic', stages: [3], text: { es: 'Capas de lava, escoria y ceniza', en: 'Layers of lava, scoria and ash' } },
    { at: [1.35, 1.1, 0], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Borde de la caldera antigua', en: 'Edge of the old caldera' } },
    { at: [0.03, 2.45, 0], side: 'r', kind: 'inferred', stages: [4], text: { es: 'Sube con gas, baja sin gas', en: 'Rises with gas, sinks without it' } },
    { at: [-0.22, 2.5, 0], side: 'l', kind: 'schematic', stages: [4], text: { es: 'Cono actual', en: 'Present cone' } },
    { at: [0.03, 2.72, 0], side: 'r', kind: 'measured', stages: [4, 5], text: { es: 'Lago de lava', en: 'Lava lake' } },
    { at: [0.35, 4.2, 0], side: 'r', kind: 'schematic', stages: [6], text: { es: 'Fuente de lava · 1,5 km', en: 'Lava fountain · 1.5 km' } },
    // Los pueblos quedan fuera del bloque: el rótulo va en el borde, en la dirección de cada uno.
    { at: [0.66, 0.98, 8], side: 'r', kind: 'measured', stages: [0, 7], text: { es: 'Hacia Pucón · 15 km del cráter', en: 'To Pucón · 15 km from the crater' } },
    { at: [2.65, 1.3, -8], side: 'r', kind: 'measured', stages: [7], text: { es: 'Hacia Coñaripe · 17 km', en: 'To Coñaripe · 17 km' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve (modelo Copernicus de 30 m) y la imagen satelital (Sentinel-2). El nivel y el tamaño del lago, y la altura de la fuente de 2015, salen de observaciones publicadas.',
      en: 'The relief (Copernicus 30 m model) and the satellite image (Sentinel-2). The level and size of the lake and the height of the 2015 fountain come from published observations.' } },
    { kind: 'inferred', text: {
      es: 'La profundidad de los reservorios, la temperatura y la circulación en el conducto. Se deducen de cristales, gases, sismos y movimientos del suelo: nadie las vio directamente.',
      en: 'The depth of the reservoirs, the temperature and the circulation in the conduit. They are deduced from crystals, gases, earthquakes and ground movement: nobody has seen them directly.' } },
    { kind: 'schematic', text: {
      es: 'La forma y la posición lateral de los cuerpos de magma, los diques, el espesor de cada capa, el fondo del cráter, las velocidades y el ancho de los lahares. Son un dibujo razonable, no una medición. El conducto está ensanchado.',
      en: 'The shape and sideways position of the magma bodies, the dikes, the thickness of each layer, the crater floor, the speeds and the width of the lahars. They are a reasonable drawing, not a measurement. The conduit is widened.' } },
  ],
  sections: [
    { id: 'why', h: { es: 'Por qué hay un volcán ahí', en: 'Why there is a volcano there' }, p: [
      { es: 'Frente a Chile, la placa de Nazca se hunde bajo Sudamérica a 7–9 cm por año y en dirección oblicua {robidoux24}. Al hundirse libera agua, el manto de arriba se funde en parte y ese magma sube.',
        en: 'Off Chile, the Nazca plate sinks beneath South America at 7–9 cm per year, at an oblique angle {robidoux24}. As it sinks it releases water, the mantle above partly melts, and that magma rises.' },
      { es: 'El Villarrica está donde se cruzan dos sistemas de fallas. Uno es la falla Liquiñe-Ofqui, de unos 1.400 km, que corre de norte a sur. El otro atraviesa la cordillera y alinea al Villarrica con el Quetrupillán y el Lanín hacia el sudeste {pavez20}. Esas zonas de roca quebrada le facilitan el paso al magma.',
        en: 'Villarrica sits where two fault systems cross. One is the Liquiñe-Ofqui fault, about 1,400 km long, running north–south. The other cuts across the range and lines Villarrica up with Quetrupillán and Lanín to the southeast {pavez20}. These zones of broken rock make it easier for magma to pass.' },
    ] },
    { id: 'growth', h: { es: 'Cómo se armó', en: 'How it was built' }, p: [
      { es: 'No es una sola montaña, sino varias superpuestas. El volcán anterior se hundió y dejó una caldera, una hoya de 7 × 4 km {romero22}. Durante años se creyó que eso pasó hace unos 95.000 años {romero22}. Las dataciones de 2026 lo cambiaron: el hundimiento habría ocurrido hace 16.800 años, durante la erupción Licán {moreno26}. Se propuso además una caldera más chica, de unos 2 km, bajo el cono de hoy {gvp}, pero ese trabajo no encontró pruebas de ella {moreno26}. En los flancos hay más de 30 conos de escoria y fisuras {gvp}.',
        en: 'It is not a single mountain but several stacked together. The earlier volcano sank and left a caldera, a basin 7 × 4 km across {romero22}. For years this was thought to have happened about 95,000 years ago {romero22}. New dating in 2026 changed that: the collapse would have come 16,800 years ago, during the Licán eruption {moreno26}. A smaller caldera, about 2 km wide, was also proposed beneath today’s cone {gvp}, but that study found no evidence for it {moreno26}. The flanks hold more than 30 scoria cones and fissures {gvp}.' },
      { es: 'Desde hace 181.000 años creció en promedio entre 1,4 y 1,7 km³ cada mil años, el ritmo más alto de esta parte de los Andes {moreno26}.',
        en: 'Over the last 181,000 years it has grown on average by 1.4 to 1.7 km³ every thousand years, the highest rate in this part of the Andes {moreno26}.' },
      { es: 'Tuvo dos erupciones enormes para un volcán de este tipo de magma: la Licán, que dejó 10 km³ de material, y la Pucón, unos 5 km³. Es material con aire: sin los huecos serían unos 6 y 3 km³ {moreno26}. Las fechas no coinciden entre trabajos: unos ponen la Licán hace 13.900 años y la Pucón hace 3.700 {romero22}; las dataciones más nuevas dan 16.800 y 4.000 {moreno26}.',
        en: 'It had two eruptions that were enormous for this kind of magma: Licán, which left 10 km³ of material, and Pucón, about 5 km³. That includes air: without the gaps it would be about 6 and 3 km³ {moreno26}. The dates differ between studies: some place Licán 13,900 years ago and Pucón 3,700 {romero22}; the newest dating gives 16,800 and 4,000 {moreno26}.' },
    ] },
    { id: 'magma', h: { es: 'Qué magma tiene y dónde se guarda', en: 'What its magma is and where it is stored' }, p: [
      { es: 'Es un basalto a andesita basáltica, con 50 a 56 % de sílice {cortes24}. Es un magma caliente y bastante fluido: se estimaron entre 100 y 1.000 pascales-segundo para el de 2015 {romero22}, parecido a la miel espesa. Por eso las burbujas suelen escapar sin grandes explosiones.',
        en: 'It is basalt to basaltic andesite, with 50 to 56 % silica {cortes24}. It is hot, fairly fluid magma: 100 to 1,000 pascal-seconds were estimated for that of 2015 {romero22}, similar to thick honey. That is why bubbles usually escape without large explosions.' },
      { es: 'Los minerales de las rocas cristalizaron en dos zonas, a 3–3,5 y a 9–12,7 km de profundidad {cortes24}. El de la erupción de 2015 vino de 9,4 a 16,3 km y después paró a menos de 0,8 km {romero22}. Otras señales apuntan a algo intermedio: un reservorio que se inflaba a 3 km {gonzalez22} y sismos agrupados, en promedio, entre 3 y 4,3 km {lazo26}.',
        en: 'The minerals in its rocks crystallised in two zones, 3–3.5 and 9–12.7 km deep {cortes24}. The magma of the 2015 eruption came from 9.4 to 16.3 km and then paused at less than 0.8 km {romero22}. Other signals point to something in between: a reservoir inflating at 3 km {gonzalez22} and earthquake swarms with mean depths of about 3 to 4.3 km {lazo26}.' },
      { es: 'Más abajo, los estudios eléctricos del subsuelo encuentran una zona conductora entre unos 8 y 20 km, compatible con roca que tiene algo de líquido {robidoux24}.',
        en: 'Further down, electrical studies of the subsurface find a conductive zone between about 8 and 20 km, consistent with rock holding some liquid {robidoux24}.' },
    ], charts: [{
      title: { es: 'A qué profundidad está el magma, según cada método', en: 'How deep the magma is, according to each method' },
      note: { es: 'Kilómetros bajo la cima. El dato del satélite se publicó bajo el nivel del mar y le sumamos la altura del volcán. Otros trabajos no aclaran desde dónde miden, así que la comparación es aproximada.', en: 'Kilometres below the summit. The satellite figure was published below sea level, so we added the height of the volcano. Other studies do not say where they measure from, so the comparison is approximate.' },
      domain: [0, 20], ticks: [0, 5, 10, 15, 20].map((at) => ({ at, text: { es: `${at} km`, en: `${at} km` } })),
      rows: [
        { name: { es: 'Ruptura final del magma de 2015 {romero22}', en: 'Final break-up of the 2015 magma {romero22}' }, from: 0, to: 0.8, value: { es: 'menos de 0,8', en: 'less than 0.8' } },
        { name: { es: 'Reservorio que se inflaba en 2015 {gonzalez22}', en: 'Reservoir inflating in 2015 {gonzalez22}' }, from: 3, value: { es: '3', en: '3' } },
        { name: { es: 'Terreno que se levantó en 2015, por satélite {delgado17}', en: 'Ground uplift in 2015, by satellite {delgado17}' }, from: 7, value: { es: '7 (4,2 bajo el mar)', en: '7 (4.2 below sea)' } },
        { name: { es: 'Terreno que se levantó en 2015, por GPS {romero18}', en: 'Ground uplift in 2015, by GPS {romero18}' }, from: 4.5, to: 5.2, value: { es: '4,5 a 5,2', en: '4.5 to 5.2' } },
        { name: { es: 'Sismos de fractura, promedio de cada enjambre {lazo26}', en: 'Rock-breaking quakes, mean of each swarm {lazo26}' }, from: 3, to: 4.3, value: { es: '3 a 4,3', en: '3 to 4.3' } },
        { name: { es: 'Cristales de varias erupciones, zona de arriba {cortes24}', en: 'Crystals from several eruptions, upper zone {cortes24}' }, from: 3, to: 3.5, value: { es: '3 a 3,5', en: '3 to 3.5' } },
        { name: { es: 'Cristales de varias erupciones, zona de abajo {cortes24}', en: 'Crystals from several eruptions, lower zone {cortes24}' }, from: 9, to: 12.7, value: { es: '9 a 12,7', en: '9 to 12.7' } },
        { name: { es: 'Cristales de la erupción de 2015 {romero22}', en: 'Crystals from the 2015 eruption {romero22}' }, from: 9.4, to: 16.3, value: { es: '9,4 a 16,3', en: '9.4 to 16.3' } },
        { name: { es: 'Zona que conduce electricidad {robidoux24}', en: 'Electrically conductive zone {robidoux24}' }, from: 8, to: 20, value: { es: '8 a 20', en: '8 to 20' } },
      ] }] },
    { id: 'lake', h: { es: 'Por qué el lago de lava no se enfría', en: 'Why the lava lake does not freeze' }, p: [
      { es: 'Un lago tan chico se taparía enseguida si no recibiera calor. Lo mantiene la circulación: sube magma con gas, revienta en la superficie y vuelve a bajar {richardson13}. La temperatura calculada fue de 1.186 °C en 1963 y de 1.149 °C en 2015, con márgenes de 19 y 28 °C {moussallam23}.',
        en: 'A lake this small would crust over quickly without fresh heat. Circulation keeps it going: gas-rich magma rises, bursts at the surface and sinks again {richardson13}. Its calculated temperature was 1,186 °C in 1963 and 1,149 °C in 2015, with margins of 19 and 28 °C {moussallam23}.' },
      { es: 'Una medición con dron encontró unas 2.850 toneladas de vapor de agua, 150 de dióxido de carbono y 142 de dióxido de azufre por día {liu19}. El cráter también suena: hace un zumbido grave de 0,5 a 1 hercio, que el oído no capta y que cambia cuando el lago sube {richardson14}.',
        en: 'A drone survey found about 2,850 tonnes of water vapour, 150 of carbon dioxide and 142 of sulphur dioxide per day {liu19}. The crater also hums: a deep tone of 0.5 to 1 hertz, below human hearing, that changes when the lake rises {richardson14}.' },
    ] },
    { id: 'y2015', h: { es: 'Cómo avisó la erupción de 2015', en: 'How the 2015 eruption gave warning' }, p: [
      { es: 'La actividad venía en aumento desde agosto de 2014 {romero22}. Entre noviembre y enero la proporción de dióxido de carbono frente al de azufre en el gas era de 0,65 a 2,7; después subió hasta cerca de 9. El carbono escapa a mayor profundidad, así que indicaba burbujas que venían de abajo {aiuppa17}.',
        en: 'Activity had been increasing since August 2014 {romero22}. From November to January the ratio of carbon dioxide to sulphur dioxide in the gas was 0.65 to 2.7; it then rose to about 9. Carbon escapes at greater depth, so this pointed to bubbles coming from below {aiuppa17}.' },
      { es: 'El 27 de febrero el lago empezó a subir, algo que se reconstruyó por el cambio en el sonido del cráter {johnson18}. El 3 de marzo, en 16 minutos, salieron unos 1.400 millones de kilos de material {romero18}. No hubo muertos {romero22}.',
        en: 'On 27 February the lake began to rise, which was reconstructed from the change in the sound of the crater {johnson18}. On 3 March about 1.4 billion kilograms of material came out in 16 minutes {romero18}. Nobody died {romero22}.' },
    ], charts: [{
      // Días contados desde el 1 de agosto de 2014; el 3 de marzo de 2015 es el día 214.
      title: { es: 'Siete meses de señales', en: 'Seven months of signs' },
      note: { es: 'De agosto de 2014 a la erupción. Donde el trabajo no da el día exacto, el límite es aproximado (~).', en: 'From August 2014 to the eruption. Where the study gives no exact day, the limit is approximate (~).' },
      domain: [0, 217], ticks: [[0, 'ago.', 'Aug'], [61, 'oct.', 'Oct'], [122, 'dic.', 'Dec'], [184, 'feb.', 'Feb']].map(([at, es, en]) => ({ at: at as number, text: { es: es as string, en: en as string } })),
      rows: [
        { name: { es: 'Desde agosto, más sismos de período largo y más dióxido de azufre {romero18}', en: 'From August, more long-period quakes and more sulphur dioxide {romero18}' }, from: 0, to: 211, value: { es: '', en: '' } },
        { name: { es: 'Gas con poco carbono frente al azufre: 0,65 a 2,7 {aiuppa17,romero18}', en: 'Gas low in carbon relative to sulphur: 0.65 to 2.7 {aiuppa17,romero18}' }, from: 92, to: 183, value: { es: 'nov. a ene.', en: 'Nov to Jan' } },
        { name: { es: 'La proporción de carbono sube, hasta 9 {aiuppa17,romero18}', en: 'The carbon ratio rises, up to 9 {aiuppa17,romero18}' }, from: 186, to: 214, value: { es: '~1 mes antes', en: '~1 month before' } },
        { name: { es: 'Más de 4.000 sismos de período largo {romero18}', en: 'More than 4,000 long-period quakes {romero18}' }, from: 184, to: 200, value: { es: '1 al 16 de feb.', en: '1 to 16 Feb' } },
        { name: { es: 'El lago de lava empieza a subir {johnson18}', en: 'The lava lake begins to rise {johnson18}' }, from: 210, to: 214, value: { es: 'desde el 27 de feb.', en: 'from 27 Feb' } },
        { name: { es: 'Erupción {romero18}', en: 'Eruption {romero18}' }, from: 214, value: { es: '3 de marzo', en: '3 March' }, strong: true },
      ] }, {
      // Minutos desde las 02:30.
      title: { es: 'La madrugada del 3 de marzo de 2015', en: 'The early hours of 3 March 2015' },
      note: { es: 'Hora local. De las primeras explosiones a la fuente de lava pasó media hora.', en: 'Local time. Half an hour passed between the first explosions and the lava fountain.' },
      domain: [0, 90], ticks: [[0, '02:30'], [30, '03:00'], [60, '03:30'], [90, '04:00']].map(([at, h]) => ({ at: at as number, text: { es: h as string, en: h as string } })),
      rows: [
        { name: { es: 'Explosiones con bombas a más de 100 m {romero18}', en: 'Explosions throwing bombs above 100 m {romero18}' }, from: 7, to: 38, value: { es: 'desde las 02:37', en: 'from 02:37' } },
        { name: { es: 'Empieza la fuente de lava de 1,5 km {romero18}', en: 'The 1.5 km lava fountain begins {romero18}' }, from: 38, value: { es: '03:08', en: '03:08' }, strong: true },
        { name: { es: 'Columna de ceniza sostenida, de 6 a 8 km {romero18}', en: 'Sustained ash column, 6 to 8 km high {romero18}' }, from: 40, to: 56, value: { es: '16 min, desde las 03:10', en: '16 min, from 03:10' } },
      ] }] },
    { id: 'hazard', h: { es: 'El peligro principal: los lahares', en: 'The main hazard: lahars' }, p: [
      { es: 'La mayoría de las víctimas y de los daños de sus erupciones históricas se deben a los lahares {rivera14}. Las muertes del siglo XX no tienen una cifra única: un trabajo habla de más de 75 {brock07} y otro de 100 {romero18}.',
        en: 'Most of the casualties and damage from its historical eruptions are due to lahars {rivera14}. There is no single figure for 20th-century deaths: one study says more than 75 {brock07} and another 100 {romero18}.' },
      { es: 'En 2012 el volcán guardaba el equivalente a 1,17 km³ de agua en nieve y hielo, el 37 % de lo que se estimó para 1961. Menos hielo no significa menos riesgo, porque ahora vive mucha más gente alrededor {rivera14}. En 2015 bajaron lahares por cuatro valles {kmetyko24}.',
        en: 'In 2012 the volcano held the equivalent of 1.17 km³ of water as snow and ice, 37 % of the 1961 estimate. Less ice does not mean less risk, because many more people now live around it {rivera14}. In 2015 lahars ran down four valleys {kmetyko24}.' },
    ] },
    { id: 'watch', h: { es: 'Cada cuánto entra en erupción y cómo se vigila', en: 'How often it erupts and how it is watched' }, p: [
      { es: 'El barro del fondo de dos lagos vecinos guarda capas anuales, como los anillos de un árbol. Ahí se contaron 112 erupciones de tamaño moderado o mayor en unos 600 años, y al menos 22 dejaron también lahares {vandaele14}.',
        en: 'The mud at the bottom of two nearby lakes keeps yearly layers, like tree rings. It records 112 eruptions of moderate size or larger in about 600 years, and at least 22 also left lahars {vandaele14}.' },
      { es: 'Lo vigila el observatorio chileno OVDAS, de SERNAGEOMIN. Entre 2014 y 2023 se analizaron 2.364 sismos de fractura de roca, con nueve enjambres. En cuatro de ellos las explosiones y el calor aumentaron uno o dos meses después del sismo mayor; en los otros no, así que sirve de indicio y no de pronóstico {lazo26}.',
        en: 'It is monitored by the Chilean observatory OVDAS, part of SERNAGEOMIN. Between 2014 and 2023, 2,364 rock-breaking earthquakes were analysed, in nine swarms. In four of them explosions and heat increased one or two months after the largest quake; in the others they did not, so it is a clue, not a forecast {lazo26}.' },
      { es: 'El 4 de septiembre de 2026 subió a alerta amarilla: había más sismos, explosiones chicas y calor en el cráter, señales de un lago de lava que asciende {sago26}. El 28 de octubre Chile cambió los colores por una escala de 0 a 5, donde 0 es calma y de 3 en adelante hay erupción {eav26}. El Villarrica quedó en 1, inestabilidad menor, y seguía ahí el 21 de diciembre {guide26}. Si vas a subir, mirá el nivel del día en el sitio de Sernageomin.',
        en: 'On 4 September 2026 it was raised to yellow alert: there were more earthquakes, small explosions and heat in the crater, signs of a rising lava lake {sago26}. On 28 October Chile replaced the colours with a scale from 0 to 5, where 0 is calm and from 3 upward there is an eruption {eav26}. Villarrica was placed at 1, minor unrest, and was still there on 21 December {guide26}. If you plan to climb, check the day’s level on the Sernageomin site.' },
    ] },
    { id: 'open', h: { es: 'Lo que todavía no se sabe', en: 'What is still unknown' }, p: [
      { es: 'No está claro qué hace que pase de estar tranquilo a una gran erupción. Un trabajo propone que la mezcla con magma nuevo impulsa las explosiones {boschetty22}. Otro encuentra la misma composición y el mismo gas en épocas tranquilas y violentas, y cree que alcanza con un cambio chico en el ritmo de la recarga o del gas {cortes24}.',
        en: 'It is not clear what takes it from quiet to a large eruption. One study proposes that mixing with new magma drives the explosions {boschetty22}. Another finds the same composition and gas in quiet and violent times, and thinks a small change in the rate of recharge or gas release is enough {cortes24}.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Oct. 1948 – feb. 1949', en: 'Oct 1948 – Feb 1949' }, what: { es: 'Fuentes de lava de cientos de metros, columnas de hasta 8 km y unos 16 millones de m³ de lava {romero22}.', en: 'Lava fountains hundreds of metres high, columns up to 8 km and about 16 million m³ of lava {romero22}.' } },
    { date: { es: '2 mar. 1964', en: '2 Mar 1964' }, what: { es: 'Fuente de 600 m. Los lahares llegaron a Coñaripe y mataron a unas 22 personas {romero22}.', en: '600 m fountain. Lahars reached Coñaripe and killed about 22 people {romero22}.' } },
    { date: { es: '29 dic. 1971', en: '29 Dec 1971' }, what: { es: 'Fisura de 2 km, fuentes de 600 m, unos 50 millones de m³ de lava y lahares destructivos {romero22}. La actividad había empezado el 29 de octubre, y la noche del 29 de diciembre llegó lo más fuerte {mtu71}.', en: '2 km fissure, 600 m fountains, about 50 million m³ of lava and destructive lahars {romero22}. Activity had begun on 29 October, and the strongest phase came on the night of 29 December {mtu71}.' } },
    { date: { es: '3 mar. 2015', en: '3 Mar 2015' }, what: { es: 'Fuente de 1,5 km, entre las 03:08 y las 03:26 {romero18}, y un lahar de más de 20 km que destruyó dos puentes {johnson15}.', en: '1.5 km fountain, from 03:08 to 03:26 {romero18}, and a lahar more than 20 km long that destroyed two bridges {johnson15}.' } },
  ],
};
