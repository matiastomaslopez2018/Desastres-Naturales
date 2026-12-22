import type { VolcanoStudyData } from './types';
import { NYIRAGONGO_REFS } from './nyiragongoRefs';

/*
 * Nyiragongo por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un lago de lava muy fluida colgado sobre una ciudad. En 2021 la montaña se rajó sin aviso y el magma corrió bajo tierra hasta Goma.
 */
const fis: [number, number, number][] = [[-1.05, 2.55, -3.3], [-1.3, 2.25, -3.95], [-1.6, 2.15, -4.7], [-1.85, 2.08, -5.3], [-0.69, 2.3, -4.6], [-0.57, 2.13, -6.05]];

export const NYIRAGONGO: VolcanoStudyData = {
  num: 223030, dataUrl: '/data/volcano/nyiragongo', model: 'nyiragongo', imageDate: '2023-07-21', refs: NYIRAGONGO_REFS,
  intro: {
    es: 'Durante años tuvo en la cima un lago de lava, y su lava es de las más líquidas del mundo. Abajo está Goma, una ciudad de más de un millón de personas. En 2021 la montaña se rajó casi sin aviso. Este bloque de 16 × 16 km no exagera la altura.',
    en: 'For years it held a lake of lava at its summit, and its lava is among the runniest in the world. Below lies Goma, a city of more than a million people. In 2021 the mountain cracked open with almost no warning. This 16 × 16 km block does not exaggerate the height.',
  },
  stages: [
    {
      id: 'today', kind: 'schematic', cam: [1.35, 5.9, -2.75], target: [0, 2.9, -0.05], fit: 1.1, cut: 8, night: 0, pulse: 0.1, lake: 2.66, plumeKm: 0.8, plume: 0.4, ash: 0, fountKm: 0.03, fount: 0, swell: 0, epoch: 2, from: [0, 2.75, -0.15],
      name: { es: 'El pozo', en: 'The pit' },
      text: {
        es: 'Vista desde el sudoeste, con el cráter como en la foto de 2023. En 2021 el piso se hundió entre 500 y 550 m {smittarello22}. Las terrazas de los costados son restos de pisos más viejos. La ladera es real. El fondo del pozo está dibujado con la profundidad publicada.',
        en: 'View from the southwest, with the crater as in the 2023 photo. In 2021 the floor sank by 500 to 550 m {smittarello22}. The terraces on the sides are what is left of older floors. The slope is real. The bottom of the pit is drawn from the published depth.',
      },
    },
    {
      id: 'inside', kind: 'schematic', cam: [3.6, -0.6, 31], target: [0.3, -4.7, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.3, lake: 2.66, plumeKm: 0.8, plume: 0.4, ash: 0, fountKm: 0.03, fount: 0, swell: 0.03, epoch: 2, from: [0, 2.75, -0.15],
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'África se está partiendo en dos muy despacio, y el volcán está en esa grieta. El magma viene de más de 10 km de profundidad {smittarello22}. Un caño abierto lo lleva hasta arriba. Por eso casi no se junta presión, y es difícil notar que viene una erupción {smittarello22}. Las formas son un dibujo.',
        en: 'Africa is very slowly splitting in two, and the volcano sits on that crack. The magma comes from more than 10 km down {smittarello22}. An open pipe takes it to the top. That is why hardly any pressure builds up, and why it is hard to notice that an eruption is coming {smittarello22}. The shapes are a drawing.',
      },
    },
    {
      id: 'lake', kind: 'measured', cam: [0.5, 4.35, -0.95], target: [0.0, 3.1, 0.03], fit: 1.15, cut: 8, night: 0.6, pulse: 0.75, lake: 3.075, plumeKm: 0.8, plume: 0.3, ash: 0, fountKm: 0.03, fount: 0.12, swell: 0, epoch: 0, from: [0, 3.1, 0],
      name: { es: 'El lago de lava', en: 'The lava lake' },
      text: {
        es: 'Así era el cráter antes de 2021. El lago medía de 200 a 250 m de ancho {smittarello22}. La lava caliente sube, corre por la superficie, se enfría y vuelve a bajar, como agua en una olla {valade18}. Entre 2015 y 2021 el nivel fue subiendo, con bajones de golpe {walwer23}.',
        en: 'This is what the crater was like before 2021. The lake was 200 to 250 m wide {smittarello22}. Hot lava rises, runs across the surface, cools and sinks again, like water in a pot {valade18}. Between 2015 and 2021 its level kept rising, with sudden drops {walwer23}.',
      },
    },
    {
      id: 'rupture', kind: 'schematic', cam: [1.2, 7.4, -12.6], target: [-1.0, 1.9, -3.4], fit: 1.2, cut: 8, night: 0.72, pulse: 0.8, lake: 3.075, plumeKm: 1.4, plume: 0.5, ash: 0.2, fountKm: 0.12, fount: 0.75, swell: 0, epoch: 0, flow: 'lava', flowSet: 'lava', fissure: fis,
      name: { es: '22 de mayo de 2021', en: '22 May 2021' },
      text: {
        es: 'La ladera se rajó de arriba hacia abajo. Entre el primer temblor raro y la lava pasaron menos de 40 minutos {smittarello22}. La erupción duró unas 6 horas. La lava frenó a 1,3 km de la pista del aeropuerto de Goma {smittarello22}. Hubo unas 220 personas muertas o desaparecidas {smittarello22}.',
        en: 'The slope cracked open from top to bottom. Less than 40 minutes went by between the first odd tremor and the lava {smittarello22}. The eruption lasted about 6 hours. The lava stopped 1.3 km from the runway of Goma airport {smittarello22}. About 220 people died or went missing {smittarello22}.',
      },
    },
    {
      id: 'dyke', kind: 'inferred', cam: [11.4, 6.6, -9.4], target: [-0.3, 1.5, -2.9], fit: 1.2, cut: 8, night: 0.62, pulse: 0.6, lake: 3.0, plumeKm: 3, plume: 0.8, ash: 0.9, fountKm: 0.03, fount: 0, swell: 0, epoch: 1, epochFrom: 0, sheet: true, from: [0, 2.95, -0.1],
      name: { es: 'Magma bajo la ciudad', en: 'Magma under the city' },
      text: {
        es: 'La lava ya había parado, pero el magma siguió. Corrió 25 km hacia el sur por una grieta, a unos 450 m bajo tierra {smittarello22}. Pasó por debajo de Goma y llegó al lago Kivu {smittarello22}. Mientras tanto, el cráter se vaciaba y se hundía. Acá el suelo es transparente, y el bloque termina antes de la ciudad.',
        en: 'The lava had already stopped, but the magma went on. It ran 25 km south along a crack, about 450 m below ground {smittarello22}. It passed beneath Goma and reached Lake Kivu {smittarello22}. Meanwhile the crater was emptying and sinking. Here the ground is see-through, and the block ends before the city.',
      },
    },
  ],
  marks: [
    { at: [-0.12, 3.0, -0.1], side: 'r', kind: 'schematic', stages: [0], text: { es: 'Pozo de 2021', en: '2021 pit' } },
    { at: [0.43, 3.2, -0.2], side: 'l', kind: 'measured', stages: [0], text: { es: 'Terraza', en: 'Terrace' } },
    { at: [-0.1, 3.08, 0.05], side: 'r', kind: 'measured', stages: [2], text: { es: 'Lago de lava', en: 'Lava lake' } },
    { at: [0.6, 2.3, 0.05], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Conducto abierto', en: 'Open conduit' } },
    { at: [-3.7, -5.5, 0.05], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Rocas muy viejas', en: 'Very old rocks' } },
    { at: [2.0, -11.0, 0.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Magma profundo', en: 'Deep magma' } },
    { at: [-0.35, 2.05, -8], side: 'l', kind: 'measured', stages: [3, 4], text: { es: 'Hacia Goma', en: 'Towards Goma' } },
    { at: [-0.05, 3.45, 0.0], side: 'r', kind: 'measured', stages: [4], text: { es: 'Cráter', en: 'Crater' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El relieve con el lago de lava (modelo Copernicus de 30 m, tomado entre 2010 y 2014) y la imagen satelital (Sentinel-2, julio de 2023 y agosto de 2026). Las bocas y las coladas de 2021 siguen el mapa publicado {smittarello22}.',
      en: 'The relief with the lava lake (Copernicus 30 m model, taken between 2010 and 2014) and the satellite image (Sentinel-2, July 2023 and August 2026). The vents and lava flows of 2021 follow the published map {smittarello22}.' } },
    { kind: 'inferred', text: {
      es: 'La grieta con magma bajo tierra: se calculó con radares en satélites, estaciones GPS y temblores {smittarello22}. Tuvo hasta 2,5 m de ancho; acá se ve su recorrido, no su grosor.',
      en: 'The crack with magma below ground: it was worked out from satellite radar, GPS stations and tremors {smittarello22}. It was up to 2.5 m wide; what you see here is its path, not its thickness.' } },
    { kind: 'schematic', text: {
      es: 'La forma del pozo, las capas y los cuerpos de magma. No sabemos cuánto cambió el fondo desde 2021. No es un mapa de peligro: consultá al Observatorio Volcanológico de Goma.',
      en: 'The shape of the pit, the layers and the bodies of magma. We do not know how much the bottom has changed since 2021. This is not a hazard map: check with the Goma Volcano Observatory.' } },
  ],
  sections: [
    { id: 'warning', h: { es: 'Una erupción casi sin aviso', en: 'An eruption with almost no warning' }, p: [
      { es: 'Un volcán suele avisar: tiembla, se hincha o larga más gas. Acá no se vio nada de eso, ni en meses ni en horas {smittarello22}. La explicación más probable es que la montaña se rompió sola, debilitada por años de calor y de esfuerzo {smittarello22}. El magma ya estaba arriba, así que salió enseguida.',
        en: 'A volcano usually gives warnings: it shakes, swells or lets out more gas. None of that was seen here, not for months nor for hours {smittarello22}. The most likely explanation is that the mountain broke on its own, weakened by years of heat and strain {smittarello22}. The magma was already near the top, so it came out at once.' },
      { es: 'Los vecinos sí habían notado algo. Cuando los científicos les pidieron que avisaran dónde había grietas, aparecieron 458. De esas, 16 eran de varias semanas antes de la erupción {boudoire22}. Los aparatos no las habían detectado {boudoire22}.',
        en: 'Local people had noticed something, though. When scientists asked them to report cracks, 458 turned up. Of those, 16 dated from several weeks before the eruption {boudoire22}. The instruments had not detected them {boudoire22}.' },
    ] },
    { id: 'fast', h: { es: 'Lava que corre', en: 'Lava that runs' }, p: [
      { es: 'Casi toda la lava avanza más lento que una persona caminando. La del Nyiragongo es muy líquida y puede ir a 100 km/h {muhambya26}. En 2002 cruzó Goma en dos brazos y dejó a unas 120.000 personas sin casa {tedesco07}. Murieron al menos 170 {boudoire22}.',
        en: 'Most lava moves more slowly than a person walking. That of Nyiragongo is very runny and can travel at 100 km/h {muhambya26}. In 2002 it crossed Goma in two arms and left about 120,000 people homeless {tedesco07}. At least 170 died {boudoire22}.' },
      { es: 'Las erupciones de 1977 y 2002 usaron la misma línea de grietas, y la lava bajó por lugares parecidos {smittarello22}. La de 2021 salió por la misma ladera, la del sur {smittarello22}. Un cálculo reciente dice que más de la mitad de la ciudad está muy expuesta {muhambya26}.',
        en: 'The eruptions of 1977 and 2002 used the same line of cracks, and the lava ran down through similar places {smittarello22}. The one in 2021 came out on the same side, the south {smittarello22}. A recent study found that more than half of the city is highly exposed {muhambya26}.' },
    ], charts: [{
      title: { es: 'Qué tan hondo pasó el magma', en: 'How deep the magma passed' },
      note: { es: 'Profundidad del borde de arriba de la grieta, en metros. La barra más corta es la más cercana a la superficie.', en: 'Depth of the top edge of the crack, in metres. The shorter bar is the one closer to the surface.' },
      domain: [0, 3300], ticks: [0, 1000, 2000, 3000].map((at) => ({ at, text: { es: `${at.toLocaleString('es-AR')} m`, en: `${at.toLocaleString('en-US')} m` } })),
      rows: [
        { name: { es: '2002 {smittarello22}', en: '2002 {smittarello22}' }, from: 0, to: 3000, value: { es: '3.000 m', en: '3,000 m' } },
        { name: { es: '2021 {smittarello22}', en: '2021 {smittarello22}' }, from: 0, to: 450, value: { es: '450 m', en: '450 m' }, strong: true },
      ] }] },
    { id: 'gas', h: { es: 'El otro peligro: el gas', en: 'The other danger: gas' }, p: [
      { es: 'Cerca de Goma hay pozones donde se junta dióxido de carbono. Ahí los llaman mazuku. Es un gas sin color ni olor y pesa más que el aire. Si pasa del 10 % del aire, mata en pocos minutos {boudoire22}. Por eso no hay que entrar en hondonadas, sobre todo con chicos o animales.',
        en: 'Near Goma there are hollows where carbon dioxide collects. People there call them mazuku. It is a gas with no colour or smell, and it is heavier than air. Above 10 % of the air it kills within a few minutes {boudoire22}. That is why you should not go into hollows, least of all with children or animals.' },
      { es: 'El lago Kivu también tiene mucho gas disuelto en el fondo. Si el magma saliera bajo el agua, podría liberarlo. Nadie sabe todavía qué tan probable es {smittarello22}.',
        en: 'Lake Kivu also holds a lot of gas dissolved in its depths. If magma came out underwater, it could release it. Nobody yet knows how likely that is {smittarello22}.' },
    ] },
    { id: 'do', h: { es: 'Qué hacer', en: 'What to do' }, p: [
      { es: 'Si estás cerca y ves un resplandor rojo o te avisan que hay lava, andate enseguida hacia un costado, lejos de los valles y de las coladas viejas. No esperes a verla. En 2021 muchos chicos se separaron de su familia en la huida {boudoire22}: acordá antes un punto de encuentro. Avisá si aparecen grietas nuevas.',
        en: 'If you are nearby and see a red glow, or are told there is lava, leave at once towards one side, away from valleys and old lava flows. Do not wait until you see it. In 2021 many children were separated from their families while fleeing {boudoire22}: agree on a meeting point beforehand. Report any new cracks.' },
    ] },
  ],
  eruptions: [
    { date: { es: 'Desde 1928 o antes', en: 'Since 1928 or earlier' }, what: { es: 'Lago de lava en el cráter, con pausas {smittarello22}.', en: 'A lava lake in the crater, with pauses {smittarello22}.' } },
    { date: { es: 'Enero de 1977', en: 'January 1977' }, what: { es: 'Primera erupción conocida por la ladera {smittarello22}.', en: 'First known eruption on the flank {smittarello22}.' } },
    { date: { es: '17 de enero de 2002', en: '17 January 2002' }, what: { es: 'La lava entra en Goma. Salieron entre 14 y 34 millones de m³ {tedesco07}.', en: 'Lava enters Goma. Between 14 and 34 million m³ came out {tedesco07}.' } },
    { date: { es: '22 de mayo de 2021', en: '22 May 2021' }, what: { es: 'Seis horas de lava, entre 10 y 15 millones de m³, y diez días de temblores {smittarello22}.', en: 'Six hours of lava, 10 to 15 million m³, and ten days of tremors {smittarello22}.' } },
    { date: { es: '27 de mayo de 2021', en: '27 May 2021' }, what: { es: 'Evacúan gran parte de Goma por miedo a que se abra una boca en la ciudad. Más de 300.000 personas pasan dos semanas afuera {boudoire22}.', en: 'Much of Goma is evacuated for fear that a vent might open in the city. More than 300,000 people spend two weeks away {boudoire22}.' } },
  ],
};
