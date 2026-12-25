import type { VolcanoStudyData } from './types';
import { CORDON_CAULLE_REFS } from './cordon-caulleRefs';

/*
 * Cordón Caulle por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * Un volcán sin cono: una fosa con fisuras. En 2011 la erupción metió magma bajo el suelo y lo levantó más de 200 m en un mes.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const CORDON_CAULLE: VolcanoStudyData = {
  num: 357150, dataUrl: '/data/volcano/cordon-caulle', model: 'cordon-caulle', imageDate: '2023-04-08', refs: CORDON_CAULLE_REFS,
  intro: {
    es: 'Es el volcán que en junio de 2011 tapó de ceniza Villa La Angostura y Bariloche. No tiene forma de montaña: es una fosa larga llena de grietas, al lado del volcán Puyehue. Este bloque de 16 × 16 km usa el relieve real de antes y de después de la erupción, sin exagerar la altura. Recorré las etapas para ver cómo el suelo subió más de 200 metros en un mes.',
    en: 'This is the volcano that buried Villa La Angostura and Bariloche in ash in June 2011. It is not shaped like a mountain: it is a long trough full of cracks, next to Puyehue volcano. This 16 × 16 km block uses the real relief from before and after the eruption, with no vertical exaggeration. Step through the stages to see how the ground rose more than 200 metres in a month.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [3.6, 8.2, 12.6], target: [0.1, 0.9, -1.6], fit: 1.3, cut: 8, night: 0, pulse: 0, lake: -2.8, ...QUIET, plume: 0.1, plumeKm: 0.35, from: [0, 1.57, 0], epoch: 2,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el norte. Lo negro del centro es la lava de 2011, y lo negro de la derecha, lava más vieja. El color arena es piedra pómez y ceniza. A la izquierda de la lava hay una loma pálida: no existía antes de 2011 {castro16}. Al fondo, el cráter redondo es el Puyehue. El relieve y la foto son datos medidos.',
        en: 'You are looking from the north. The black patch in the middle is the 2011 lava, and the black on the right is older lava. The sandy colour is pumice and ash. To the left of the lava there is a pale hill: it did not exist before 2011 {castro16}. The round crater in the background is Puyehue. The relief and the photo are measured data.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.4, 0.4, 26], target: [0, -4.4, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.15, lake: -2.8, ...QUIET, swell: 0.02, epoch: 2,
      name: { es: 'Qué hay abajo', en: 'What lies beneath' },
      text: {
        es: 'El magma que sale es riolita: muy viscoso y casi sin cristales. Estaba guardado a unos 4,5 km de profundidad {schipper19}; otros cálculos dan entre 3 y 7 {winslow22}. Debajo habría una masa enorme de cristales con algo de líquido entre ellos, como una esponja. De esa esponja se escurre la riolita {winslow22}. Las formas son un dibujo.',
        en: 'The magma that comes out is rhyolite: very sticky and almost free of crystals. It was stored at a depth of about 4.5 km {schipper19}; other estimates give between 3 and 7 {winslow22}. Beneath it there seems to be a huge mass of crystals with some liquid between them, like a sponge. The rhyolite drains out of that sponge {winslow22}. The shapes are a drawing.',
      },
    },
    {
      id: 'y1960', kind: 'schematic', cam: [9.6, 5.4, 6.6], target: [2.9, 1.45, -0.9], fit: 1.3, cut: 8, night: 0.62, pulse: 0.9, lake: -2.8, plumeKm: 2.6, plume: 0.85, ash: 0.85, fountKm: 0.42, fount: 0.8, swell: 0, epoch: 0, ashfall: 0.1,
      fissure: [[1.75, 1.62, -2.35], [2.35, 1.62, -1.85], [2.9, 1.62, -1.3], [3.35, 1.62, -0.6], [3.7, 1.62, 0.1], [4.0, 1.62, 0.9]], flow: 'lava', flowSet: 'y1960', flowKm: 4.8,
      name: { es: '1960: 38 horas después del terremoto', en: '1960: 38 hours after the earthquake' },
      text: {
        es: 'En mayo de 1960 el sur de Chile tuvo un terremoto de magnitud 9,5. A las 38 horas el Cordón Caulle entró en erupción {craig16}. No salió por un cráter sino por grietas: en esta erupción y en la de 1921 las fisuras llegaron a medir 5,5 km de largo {tuffen13}. La línea de bocas y el recorrido de la lava son un dibujo.',
        en: 'In May 1960 southern Chile had a magnitude 9.5 earthquake. Just 38 hours later Cordón Caulle erupted {craig16}. It did not come out of a crater but out of cracks: in this eruption and the one in 1921 the fissures reached 5.5 km in length {tuffen13}. The line of vents and the path of the lava are a drawing.',
      },
    },
    {
      id: 'warning', kind: 'inferred', cam: [2.6, 1.9, 13.2], target: [0, -0.9, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.55, lake: 0.95, lakeFrom: -2.8, ...QUIET, swell: 0.05, epoch: 0,
      name: { es: 'Los avisos de 2011', en: 'The warnings of 2011' },
      text: {
        es: 'El 27 de abril de 2011 empezó un enjambre de sismos. En los días previos los temblores fueron cada vez menos profundos, y la mañana del 4 de junio hubo 230 por hora, a entre 1 y 4 km {elissondo16}. Antes de que empezara, Chile ordenó evacuar a 710 personas; en total salieron unas 4.300 {elissondo16}. El camino del magma es un dibujo.',
        en: 'On 27 April 2011 a swarm of earthquakes began. In the final days the tremors got shallower and shallower, and on the morning of 4 June there were 230 per hour, at depths of 1 to 4 km {elissondo16}. Before it began, Chile ordered 710 people to evacuate; in all about 4,300 left {elissondo16}. The path of the magma is a drawing.',
      },
    },
    {
      id: 'column', kind: 'schematic', cam: [6, 9.5, 40], target: [-7.5, 6.6, -2], fit: 1.15, cut: 8, night: 0.05, pulse: 1, lake: 1.38, plumeKm: 11.5, plume: 1, ash: 0.8, fountKm: 0.5, fount: 0.3, swell: 0, epoch: 0, ashfall: 0.45, from: [0, 1.42, 0],
      name: { es: '4 de junio: la columna', en: '4 June: the column' },
      text: {
        es: 'A las 14:45 se abrió una sola boca y la columna subió hasta entre 10 y 14 km sobre el mar {elissondo16}. La parte más fuerte duró cerca de un día {bonadonna15}. El viento del oeste dobló la nube hacia la Argentina: esa misma tarde cayeron piedritas en Villa La Angostura, a 48 km, y se oscureció el cielo de Bariloche {elissondo16}.',
        en: 'At 14:45 a single vent opened and the column rose to between 10 and 14 km above sea level {elissondo16}. The strongest part lasted about a day {bonadonna15}. The west wind bent the cloud towards Argentina: that same afternoon small stones fell on Villa La Angostura, 48 km away, and the sky went dark over Bariloche {elissondo16}.',
      },
    },
    {
      id: 'uplift', kind: 'measured', cam: [-1.6, 3.15, 5.6], target: [-0.55, 1.3, 0], fit: 1.4, cut: 0, night: 0, pulse: 0.85, lake: 1.36, plumeKm: 2.2, plume: 0.75, ash: 0.85, fountKm: 0.15, fount: 0.2, swell: 0, epoch: 1, epochFrom: 0, ashfall: 0.35, from: [0, 1.5, 0],
      name: { es: 'El suelo sube 200 metros', en: 'The ground rises 200 metres' },
      text: {
        es: 'La boca se fue tapando: pasó de unos 400 m de ancho a 50. El magma que no podía salir se metió de costado, a entre 20 y 200 m bajo el suelo, y lo levantó más de 200 m en un mes {castro16}. Entraron unos 0,8 km³ {castro16}. Lo que ves subir es la diferencia real entre el relieve de 2000 y el actual. El magma de abajo es un dibujo.',
        en: 'The vent was clogging up: it went from about 400 m across to 50. The magma that could not get out pushed in sideways, 20 to 200 m below the surface, and lifted the ground more than 200 m in a month {castro16}. About 0.8 km³ went in {castro16}. What you see rising is the real difference between the relief in 2000 and today’s. The magma below is a drawing.',
      },
    },
    {
      id: 'obsidian', kind: 'measured', cam: [5.2, 5.6, 6.6], target: [0.75, 1.35, -0.35], fit: 1.35, cut: 8, night: 0.5, pulse: 0.9, lake: 1.5, plumeKm: 1.8, plume: 0.55, ash: 0.8, fountKm: 0.12, fount: 0.25, swell: 0, epoch: 2, epochFrom: 1, ashfall: 0.15, from: [0, 1.57, 0],
      name: { es: 'Un río de vidrio', en: 'A river of glass' },
      text: {
        es: 'A mediados de junio empezó a salir lava. Es obsidiana, o sea vidrio volcánico, con frentes de unos 35 m de alto que avanzaban entre 1 y 4 m por día {tuffen13}. La costra la mantuvo caliente: en enero de 2013 seguía moviéndose, meses después de que dejara de salir {tuffen13}. La mancha y su espesor son medidos. El orden en que avanza es un dibujo, muy acelerado.',
        en: 'In mid-June lava began to come out. It is obsidian, that is, volcanic glass, with fronts about 35 m high that advanced 1 to 4 m per day {tuffen13}. Its crust kept it hot: in January 2013 it was still moving, months after it stopped coming out {tuffen13}. The patch and its thickness are measured. The order in which it advances is a drawing, greatly sped up.',
      },
    },
    {
      id: 'now', kind: 'inferred', cam: [-2.4, 2.35, 5.4], target: [-0.45, 1.25, 0], fit: 1.4, cut: 0, night: 0, pulse: 0.3, lake: -2.8, ...QUIET, plume: 0.22, plumeKm: 0.4, swell: 0.03, epoch: 2, from: [-0.25, 1.58, 0.05],
      name: { es: 'Todavía caliente', en: 'Still hot' },
      text: {
        es: 'La loma sigue largando gases. En 2017 una de sus bocas de vapor estaba a 420 °C {schipper19}. El magma que quedó debajo tarda décadas o siglos en endurecerse del todo {schipper19}. Más abajo el depósito volvió a cargarse: el suelo de toda la fosa subió en varios episodios entre 2012 y 2018 {delgado18}. Eso no dice cuándo será la próxima erupción.',
        en: 'The hill is still giving off gases. In 2017 one of its steam vents was at 420 °C {schipper19}. The magma left underneath takes decades or centuries to harden completely {schipper19}. Deeper down, the store has been filling again: the ground of the whole trough rose in several episodes between 2012 and 2018 {delgado18}. That does not tell us when the next eruption will be.',
      },
    },
  ],
  marks: [
    { at: [0.95, 1.56, -0.4], side: 'r', kind: 'measured', stages: [0], text: { es: 'Lava de 2011', en: '2011 lava' } },
    { at: [-0.7, 1.6, 0.1], side: 'l', kind: 'measured', stages: [0], text: { es: 'Loma nueva', en: 'New hill' } },
    { at: [-2.9, 2.1, -6.6], side: 'l', kind: 'measured', stages: [0], text: { es: 'Volcán Puyehue', en: 'Puyehue volcano' } },
    { at: [3.0, -3.15, 0.2], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Riolita líquida · unos 4,5 km', en: 'Liquid rhyolite · about 4.5 km' } },
    { at: [-3.6, -5.8, 0], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Esponja de cristales', en: 'Sponge of crystals' } },
    { at: [2.9, -10.2, 0.2], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Magma basáltico nuevo', en: 'Fresh basaltic magma' } },
    { at: [3.35, 1.62, -0.6], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Fisura', en: 'Fissure' } },
    { at: [3.0, 0.4, 0], side: 'r', kind: 'schematic', stages: [3], text: { es: 'Falla del borde de la fosa', en: 'Fault at the edge of the trough' } },
    { at: [0.12, -1.0, 0], side: 'l', kind: 'inferred', stages: [3], text: { es: 'Magma que sube', en: 'Rising magma' } },
    { at: [-5, 10.2, -1.6], side: 'l', kind: 'measured', stages: [4], text: { es: 'Hacia la Argentina', en: 'Towards Argentina' } },
    { at: [-0.62, 1.6, 0], side: 'l', kind: 'measured', stages: [5], text: { es: 'Hasta 230 m más alto', en: 'Up to 230 m higher' } },
    { at: [-0.75, 1.2, 0], side: 'l', kind: 'inferred', stages: [5, 7], text: { es: 'Magma metido de costado', en: 'Magma pushed in sideways' } },
    { at: [0.95, 1.55, -0.9], side: 'r', kind: 'measured', stages: [6], text: { es: 'Colada de obsidiana', en: 'Obsidian flow' } },
    { at: [0.85, 1.53, 0], side: 'r', kind: 'measured', stages: [7], text: { es: 'Colada de 2011', en: '2011 flow' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve de febrero de 2000 (NASA, SRTM), el posterior a la erupción (modelo Copernicus de 30 m) y la imagen satelital (Sentinel-2, abril de 2023). Al restar los dos relieves nos dan 0,80 km³ de suelo levantado y 7,0 km² de lava. Los trabajos publicados dan unos 0,8 km³ {castro16} y 7,2 km² {schipper19}.',
      en: 'The relief from February 2000 (NASA, SRTM), the relief after the eruption (Copernicus 30 m model) and the satellite image (Sentinel-2, April 2023). Subtracting one relief from the other gives us 0.80 km³ of raised ground and 7.0 km² of lava. The published studies give about 0.8 km³ {castro16} and 7.2 km² {schipper19}.' } },
    { kind: 'inferred', text: {
      es: 'El depósito de riolita, la esponja de cristales y la intrusión de 2011. Se deducen de los minerales, de los pedazos de roca que trajo la lava y de cómo se movió el suelo: nadie los vio directamente.',
      en: 'The rhyolite store, the sponge of crystals and the 2011 intrusion. They are deduced from the minerals, from the pieces of rock the lava brought up and from how the ground moved: nobody has seen them directly.' } },
    { kind: 'schematic', text: {
      es: 'La forma de los cuerpos de magma, las fallas, el espesor de las capas y la roca vieja del fondo. También la fisura de 1960, el terreno que quedó debajo de la colada, y el orden y la velocidad con que avanza la lava. La foto es de 2023, así que en las etapas viejas el paisaje no es exactamente el de entonces. No es un mapa de peligro.',
      en: 'The shape of the magma bodies, the faults, the thickness of the layers and the old rock at the bottom. Also the 1960 fissure, the ground now under the lava flow, and the order and speed with which the lava advances. The photo is from 2023, so in the older stages the landscape is not exactly as it was then. This is not a hazard map.' } },
  ],
  sections: [
    { id: 'trough', h: { es: 'Un volcán sin montaña', en: 'A volcano without a mountain' }, p: [
      { es: 'El Cordón Caulle es una franja de unos 20 km de largo y 4 de ancho, que va de noroeste a sudeste {tuffen13}. El centro está hundido entre fallas: eso es una fosa tectónica, o graben {winslow22}. En una punta está el Puyehue, un volcán con forma de cono y un cráter ancho arriba {elissondo16}.',
        en: 'Cordón Caulle is a strip about 20 km long and 4 wide, running from northwest to southeast {tuffen13}. Its centre has sunk between faults: that is a tectonic trough, or graben {winslow22}. At one end stands Puyehue, a cone-shaped volcano with a wide crater on top {elissondo16}.' },
      { es: 'Tuvo tres erupciones grandes en cien años: 1921, 1960 y 2011. En las dos primeras la lava salió por muchas bocas repartidas a lo largo de las fallas. En 2011 salió por una sola {winslow22}. Las tres sacaron magma casi de la misma composición {delgado16}.',
        en: 'It has had three large eruptions in a hundred years: 1921, 1960 and 2011. In the first two the lava came out of many vents spread along the faults. In 2011 it came out of just one {winslow22}. All three brought up magma of nearly the same composition {delgado16}.' },
    ] },
    { id: 'sponge', h: { es: 'De dónde sale la riolita', en: 'Where the rhyolite comes from' }, p: [
      { es: 'Lo común es que el magma pase de a poco de basalto, que es fluido, a riolita, que es muy viscosa. Acá parece que el cambio fue directo. La lava de 2011 trajo pedazos de basalto lleno de cristales, y el líquido atrapado entre esos cristales tiene la misma composición que la riolita {winslow22}.',
        en: 'Magma usually changes little by little from basalt, which is runny, to rhyolite, which is very sticky. Here the change seems to have been direct. The 2011 lava brought up pieces of crystal-filled basalt, and the liquid trapped between those crystals has the same composition as the rhyolite {winslow22}.' },
      { es: 'La idea es que ese líquido sube desde la esponja de cristales y se junta arriba. También explicaría por qué el suelo volvió a subir después de la erupción: al vaciarse el depósito de arriba, la esponja lo empieza a rellenar. Es una hipótesis probada con cálculos, no algo observado {phelps23}.',
        en: 'The idea is that this liquid rises from the sponge of crystals and gathers on top. It would also explain why the ground rose again after the eruption: once the upper store empties, the sponge starts to refill it. This is a hypothesis tested with calculations, not something observed {phelps23}.' },
    ] },
    { id: 'laccolith', h: { es: 'Una intrusión hecha por la erupción', en: 'An intrusion made by the eruption' }, p: [
      { es: 'Siempre se pensó que el magma se mete entre las rocas antes de una erupción y la alimenta. En 2011 pasó al revés: la foto satelital del 2 de junio no muestra cambios, y el suelo empezó a deformarse el 8, cuatro días después del comienzo {castro16}.',
        en: 'It was always thought that magma pushes in between the rocks before an eruption and feeds it. In 2011 it happened the other way round: the satellite image of 2 June shows no change, and the ground began to deform on the 8th, four days after the start {castro16}.' },
      { es: 'Ese cuerpo de magma con el techo abombado se llama lacolito. Se conocían muchos antiguos, ya enfriados y a la vista por la erosión, y para uno parecido en Estados Unidos se calculaba que había tardado décadas en formarse. Este tardó un mes, con unos 300 m³ de magma por segundo {castro16}.',
        en: 'A body of magma with a domed roof like this is called a laccolith. Many old ones were known, long since cooled and exposed by erosion, and a similar one in the United States was estimated to have taken decades to form. This one took a month, with about 300 m³ of magma per second {castro16}.' },
      { es: 'Tuvo un lado bueno. Si ese magma hubiera salido al aire, el daño habría sido mucho mayor. Y un lado malo: magma caliente tan cerca de la superficie puede causar explosiones de vapor y ceniza sin aviso {castro16}. Mientras la loma subía, el resto de la fosa se hundió unos 4,5 metros {winslow22}.',
        en: 'It had a good side. If that magma had come out into the air, the damage would have been much greater. And a bad side: hot magma so close to the surface can cause steam and ash explosions without warning {castro16}. While the hill was rising, the rest of the trough sank about 4.5 metres {winslow22}.' },
    ], charts: [{
      title: { es: 'Cuánto se movió el suelo', en: 'How much the ground moved' },
      note: { es: 'Metros hacia arriba. La loma nueva es un caso aparte: los otros valores son de toda la fosa. Durante la erupción, en cambio, la fosa bajó unos 4,5 m.', en: 'Metres upwards. The new hill is a separate case: the other values are for the whole trough. During the eruption, by contrast, the trough sank about 4.5 m.' },
      domain: [0, 1], ticks: [0, 0.25, 0.5, 0.75, 1].map((at) => ({ at, text: { es: String(at).replace('.', ','), en: String(at) } })),
      rows: [
        { name: { es: 'En los años previos {winslow22}', en: 'In the years before {winslow22}' }, from: 0, to: 0.5, value: { es: '0,5', en: '0.5' } },
        { name: { es: '2012 a 2015 {delgado18}', en: '2012 to 2015 {delgado18}' }, from: 0, to: 0.77, value: { es: '0,77', en: '0.77' }, strong: true },
        { name: { es: '2016 a 2017 {delgado18}', en: '2016 to 2017 {delgado18}' }, from: 0, to: 0.12, value: { es: '0,12', en: '0.12' } },
        { name: { es: '2017 a 2018 {delgado18}', en: '2017 to 2018 {delgado18}' }, from: 0, to: 0.05, value: { es: '0,05', en: '0.05' } },
      ] }] },
    { id: 'glass', h: { es: 'Lava lenta que no se detiene', en: 'Slow lava that does not stop' }, p: [
      { es: 'Fue una de las primeras veces que se pudo ver en movimiento una colada larga de riolita. Se esperaba que una lava tan viscosa se frenara cerca de la boca, y llegó a 3,6 km {tuffen13}.',
        en: 'It was one of the first times that a long rhyolite flow could be watched in motion. Lava this sticky was expected to stop near the vent, and it reached 3.6 km {tuffen13}.' },
      { es: 'Cuando el frente se frenaba, la lava de adentro rompía el costado y salía por otro lado. En las imágenes se cuentan más de 80 de esas lenguas. Un espesor de 35 m tardaría más de 3 años en endurecerse {tuffen13}.',
        en: 'When the front stalled, the lava inside broke through the side and came out elsewhere. More than 80 of these tongues can be counted in the images. A thickness of 35 m would take more than 3 years to harden {tuffen13}.' },
    ] },
    { id: 'ash', h: { es: 'La ceniza en la Patagonia', en: 'Ash over Patagonia' }, p: [
      { es: 'Cayeron unos mil millones de toneladas de ceniza sobre 7,5 millones de hectáreas del norte de la Patagonia {panebianco17}. En Villa La Angostura, los cortes de luz y la falta de agua potable hicieron que entre 3.000 y 4.000 personas se fueran por su cuenta en las primeras semanas {elissondo16}.',
        en: 'About a billion tonnes of ash fell on 7.5 million hectares of northern Patagonia {panebianco17}. In Villa La Angostura, power cuts and the lack of drinking water led 3,000 to 4,000 people to leave on their own in the first weeks {elissondo16}.' },
      { es: 'En la estepa el pasto quedó tapado, después de años de sequía. En los departamentos más afectados de Neuquén había unos 149.000 animales entre ovejas, cabras y vacas, y se calcula que murió el 22 % {elissondo16}.',
        en: 'On the steppe the grass was buried, after years of drought. In the worst affected districts of Neuquén there were about 149,000 animals, counting sheep, goats and cattle, and an estimated 22% died {elissondo16}.' },
      { es: 'En los bosques de Chile, con 10 cm de ceniza murió cerca del 8 % de los árboles, y con 50 cm, el 54 %. A la lenga la ayudó que era invierno y no tenía hojas {swanson16}.',
        en: 'In the forests of Chile, about 8% of the trees died under 10 cm of ash, and 54% under 50 cm. The lenga beech was helped by the fact that it was winter and it had no leaves {swanson16}.' },
    ], charts: [{
      title: { es: 'Cuánta ceniza cayó', en: 'How much ash fell' },
      note: { es: 'Milímetros, y distancia al volcán. Jacobacci recibió tanto como Bariloche, o más, aunque está al doble de distancia.', en: 'Millimetres, and distance from the volcano. Jacobacci received as much as Bariloche, or more, even though it is twice as far away.' },
      domain: [0, 200], ticks: [0, 50, 100, 150, 200].map((at) => ({ at, text: { es: String(at), en: String(at) } })),
      rows: [
        { name: { es: 'Villa La Angostura, 54 km {craig16}', en: 'Villa La Angostura, 54 km {craig16}' }, from: 150, to: 170, value: { es: '150 a 170', en: '150 to 170' }, strong: true },
        { name: { es: 'Bariloche, unos 100 km {craig16}', en: 'Bariloche, about 100 km {craig16}' }, from: 30, to: 45, value: { es: '30 a 45', en: '30 to 45' } },
        { name: { es: 'Ingeniero Jacobacci, 240 km {craig16}', en: 'Ingeniero Jacobacci, 240 km {craig16}' }, from: 50, value: { es: '50', en: '50' } },
      ] }] },
    { id: 'storms', h: { es: 'La erupción terminó y la ceniza siguió', en: 'The eruption ended and the ash went on' }, p: [
      { es: 'La ceniza suelta vuelve a volar con cada viento. En la estepa se midió durante 17 meses: el viento llegó a mover más de 125 veces lo que movía antes de la erupción {panebianco17}. La mayor parte son granos de menos de un cuarto de milímetro {dominguez20}.',
        en: 'Loose ash flies again with every wind. On the steppe it was measured for 17 months: at its worst the wind moved more than 125 times what it moved before the eruption {panebianco17}. Most of it is grains smaller than a quarter of a millimetre {dominguez20}.' },
      { es: 'Por eso en octubre y noviembre de 2011, meses después de la peor parte, se volvieron a cancelar vuelos en Buenos Aires {elissondo16}. En la ruta entre Bariloche y Jacobacci hubo días de visibilidad muy baja hasta 18 meses después {craig16}.',
        en: 'That is why in October and November 2011, months after the worst was over, flights in Buenos Aires were cancelled again {elissondo16}. On the road between Bariloche and Jacobacci there were days of very low visibility up to 18 months later {craig16}.' },
    ] },
    { id: 'flights', h: { es: 'Vuelos cancelados en medio mundo', en: 'Flights cancelled across half the world' }, p: [
      { es: 'El 9 de junio cerraron los aeropuertos de Buenos Aires y Montevideo. El 11 se cancelaron vuelos a Nueva Zelanda y Tasmania. El 18, la ceniza ya había dado la vuelta al planeta y llegó de nuevo a Chile por el otro lado {elissondo16}. Los satélites pudieron seguirla por todo el hemisferio sur {kluser13}.',
        en: 'On 9 June the airports of Buenos Aires and Montevideo closed. On the 11th flights to New Zealand and Tasmania were cancelled. By the 18th the ash had circled the planet and reached Chile again from the other side {elissondo16}. Satellites were able to follow it all around the southern hemisphere {kluser13}.' },
      { es: 'Sobre el aeropuerto de Bariloche las fuentes no coinciden. Una dice que estuvo cerrado 7 meses {elissondo16}. Otra, que cerró un mes, pero varias aerolíneas no quisieron volver y el servicio completo recién se retomó el 20 de diciembre {craig16}.',
        en: 'The sources disagree about Bariloche airport. One says it was closed for 7 months {elissondo16}. Another says it closed for a month, but several airlines did not want to return and full service only resumed on 20 December {craig16}.' },
    ] },
  ],
  eruptions: [
    { date: { es: '1759, 1893 y 1990', en: '1759, 1893 and 1990' }, what: { es: 'Otras erupciones registradas en el Cordón Caulle {elissondo16}.', en: 'Other recorded eruptions at Cordón Caulle {elissondo16}.' } },
    { date: { es: '1921 y 1922', en: '1921 to 1922' }, what: { es: 'Erupción por fisuras, con pómez y lava. En esta y en la de 1960 salieron entre 0,25 y 0,3 km³ de magma {tuffen13}.', en: 'Fissure eruption, with pumice and lava. In this one and in 1960, between 0.25 and 0.3 km³ of magma came out {tuffen13}.' } },
    { date: { es: 'Mayo de 1960', en: 'May 1960' }, what: { es: 'Empieza 38 horas después del terremoto de Valdivia, de magnitud 9,5 {craig16}.', en: 'Begins 38 hours after the magnitude 9.5 Valdivia earthquake {craig16}.' } },
    { date: { es: '4 de junio de 2011', en: '4 June 2011' }, what: { es: 'Empieza la erupción, con una columna de entre 10 y 14 km sobre el mar {elissondo16}.', en: 'The eruption begins, with a column 10 to 14 km above sea level {elissondo16}.' } },
    { date: { es: '8 de junio a principios de julio de 2011', en: '8 June to early July 2011' }, what: { es: 'El suelo se levanta más de 200 m al este de la boca {castro16}.', en: 'The ground rises more than 200 m east of the vent {castro16}.' } },
    { date: { es: 'Mediados de 2012', en: 'Mid-2012' }, what: { es: 'En junio termina la salida de ceniza {tuffen13}. En agosto la alerta baja a verde {elissondo16}.', en: 'Ash emission ends in June {tuffen13}. In August the alert level is lowered to green {elissondo16}.' } },
  ],
};
