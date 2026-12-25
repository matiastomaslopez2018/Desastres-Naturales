import type { VolcanoStudyData } from './types';
import { KRAKATAU_REFS } from './krakatauRefs';

/*
 * Krakatau y Anak Krakatau por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: dos tsunamis del mismo volcán, por dos motivos distintos. En 1883, una erupción enorme. En 2018, una ladera que se cayó.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const KRAKATAU: VolcanoStudyData = {
  num: 262000, dataUrl: '/data/volcano/krakatau', model: 'krakatau', imageDate: '2026-08-08', refs: KRAKATAU_REFS,
  intro: {
    es: 'Un volcán en medio del mar que causó dos tsunamis por motivos distintos. En 1883 fue una erupción enorme. En 2018 se cayó una ladera, y la ola llegó sin aviso. Este bloque de 16 × 16 km muestra las islas y también el fondo del mar, sin exagerar la altura.',
    en: 'A volcano in the middle of the sea that caused two tsunamis for different reasons. In 1883 it was an enormous eruption. In 2018 one side of it fell away, and the wave came without warning. This 16 × 16 km block shows the islands and the sea floor too, with no vertical exaggeration.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [5.2, 5.6, 10.4], target: [0.3, 0, -0.5], fit: 1.25, cut: 8, night: 0, pulse: 0, lake: -4.2, ...QUIET, epoch: 4, from: [0.05, 0.05, 0],
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'Lo mirás desde el noroeste. La isla del medio es Anak Krakatau, que quiere decir "hijo de Krakatau" {handley26}. Las tres de alrededor son restos del volcán viejo. La foto satelital es de agosto de 2026, antes de la erupción de septiembre. El relieve de las islas viejas es medido; el de la isla del medio, estimado.',
        en: 'You are looking from the northwest. The island in the middle is Anak Krakatau, which means "child of Krakatau" {handley26}. The three around it are remains of the old volcano. The satellite photo is from August 2026, before the September eruption. The relief of the old islands is measured; that of the middle island is estimated.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.0, -1.0, 24.5], target: [0, -5.9, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.2, lake: -3.9, ...QUIET, swell: 0.02, epoch: 4,
      name: { es: 'Qué hay abajo', en: 'What lies beneath' },
      text: {
        es: 'No hay una sola cámara de magma, sino varias bolsas. Los cristales de las rocas indican que se juntó entre 3 y 7 km y entre 7 y 12 km de profundidad {dahren12}. Hay otra zona entre 23 y 28 km, más abajo que este bloque {dahren12}. Las bolsas quedan donde cambia el tipo de roca {dahren12}. Las formas son un dibujo.',
        en: 'There is not one magma chamber but several pockets. The crystals in the rocks show that magma gathered between 3 and 7 km and between 7 and 12 km down {dahren12}. There is another zone between 23 and 28 km, deeper than this block {dahren12}. The pockets sit where the type of rock changes {dahren12}. The shapes are drawn.',
      },
    },
    {
      id: 'before', kind: 'inferred', cam: [5.6, 5.0, 10.8], target: [0.6, 0, -0.6], fit: 1.25, cut: 8, night: 0, pulse: 0, lake: -4.2, ...QUIET, epoch: 0,
      name: { es: 'La isla antes de 1883', en: 'The island before 1883' },
      text: {
        es: 'Donde hoy hay mar había una isla con tres picos: Rakata, de unos 800 m, Danan, de unos 450, y Perbuwatan, de 120 {yokoyama15}. Los mapas de esa época eran pobres {yokoyama15}. Por eso esta isla es un dibujo nuestro, hecho con esas alturas y el contorno aproximado de la costa.',
        en: 'Where there is sea today there was an island with three peaks: Rakata, about 800 m high, Danan, about 450, and Perbuwatan, 120 {yokoyama15}. The maps of the time were poor {yokoyama15}. So this island is our own drawing, made from those heights and the approximate outline of the coast.',
      },
    },
    {
      id: 'e1883', kind: 'schematic', cam: [13, 9.5, 17], target: [0, 1.2, 0], fit: 1.25, cut: 8, night: 0.35, pulse: 1, lake: 0.1, plumeKm: 14, plume: 1, ash: 1, fountKm: 0.6, fount: 0.3, swell: 0, epoch: 0, ashfall: 0.7, from: [0.2, 0.2, 0.4], flow: 'ash', flowKm: 14,
      name: { es: 'Agosto de 1883', en: 'August 1883' },
      text: {
        es: 'La fase más fuerte duró unas 23 horas y la columna llegó a unos 50 km {yokoyama15}. Acá está dibujada más baja. Nubes ardientes de ceniza y gas corrieron sobre el agua hasta 80 km, a más de 100 km/h, y quemaron a gente en la costa de Sumatra {carey96}. Los caminos sobre el mar son un dibujo.',
        en: 'The strongest phase lasted about 23 hours and the column reached about 50 km {yokoyama15}. Here it is drawn lower. Searing clouds of ash and gas ran over the water for up to 80 km, at more than 100 km/h, and burned people on the coast of Sumatra {carey96}. The paths over the sea are drawn.',
      },
    },
    {
      id: 'caldera', kind: 'schematic', cam: [6.4, 5.4, 11.4], target: [0.6, -0.2, 0], fit: 1.25, cut: 0, night: 0.25, pulse: 0.4, lake: -4.2, plumeKm: 5, plume: 0.5, ash: 0.9, fountKm: 0.1, fount: 0, swell: 0, epoch: 1, epochFrom: 0, epochRun: 9, epochRest: 9, ashfall: 0.6, from: [1.2, 0, 0.3], wave: { from: [1.2, 0.3], h: 0.16, at: 2, every: 18 },
      name: { es: 'La isla desaparece', en: 'The island disappears' },
      text: {
        es: 'Dos tercios de la isla se perdieron bajo el mar {yokoyama15}. Quedó una caldera: un pozo donde el terreno se hundió. El tsunami pasó los 40 m {choi03}. La explicación que mejor funciona en un modelo es que lo empujaron las nubes ardientes al entrar al agua {maeno11}. El hundimiento y la ola están acelerados, y la ola, más alta que la real.',
        en: 'Two thirds of the island were lost beneath the sea {yokoyama15}. What remained was a caldera: a hollow where the ground sank. The tsunami was more than 40 m high {choi03}. The explanation that works best in one model is that it was pushed by the searing clouds entering the water {maeno11}. The sinking and the wave are sped up, and the wave is higher than the real one.',
      },
    },
    {
      id: 'child', kind: 'schematic', cam: [3.4, 2.4, 6.4], target: [0, 0, 0], fit: 1.3, cut: 0, night: 0.05, pulse: 0.7, lake: 0.0, lakeFrom: -4.0, plumeKm: 0.9, plume: 0.6, ash: 0.55, fountKm: 0.12, fount: 0.35, swell: 0.02, epoch: 2, epochFrom: 1, epochRun: 16, epochRest: 6, from: [0, 0.12, 0],
      name: { es: 'Nace el hijo', en: 'The child is born' },
      text: {
        es: 'Un cono creció desde el fondo y salió del agua hacia 1927 o 1928, según el estudio {hunt21,walter19}. En 1959 ya tenía un anillo de ceniza de 150 m {walter19}. Después la actividad se corrió al suroeste, hacia el borde del pozo de 1883 {walter19}. Fueron unos 90 años, que acá pasan en segundos.',
        en: 'A cone grew from the sea floor and came out of the water around 1927 or 1928, depending on the study {hunt21,walter19}. By 1959 it had a ring of ash 150 m high {walter19}. Then the activity moved southwest, towards the edge of the 1883 hollow {walter19}. It took about 90 years, which pass here in seconds.',
      },
    },
    {
      id: 'unstable', kind: 'inferred', cam: [1.5, 0.75, 4.6], target: [0.45, -0.05, 0], fit: 1.4, cut: 0, night: 0.1, pulse: 0.9, lake: 0.24, plumeKm: 0.8, plume: 0.5, ash: 0.6, fountKm: 0.2, fount: 0.7, swell: 0.02, epoch: 2, from: [0, 0.31, 0],
      name: { es: 'Un cono al borde del precipicio', en: 'A cone on the edge of a cliff' },
      text: {
        es: 'En 2018 medía unos 330 m {hunt21,grilli19}. El lado suroeste, a la derecha, estaba apoyado sobre la pared empinada del pozo de 1883 {hunt21}. Esa ladera se movía de a poco hacia el mar desde hacía por lo menos cuatro años, unos 27 cm por año {zorn23}. La línea anaranjada marca por dónde se iba a cortar, según un estudio {grilli19}.',
        en: 'In 2018 it was about 330 m high {hunt21,grilli19}. Its southwest side, on the right, was resting on the steep wall of the 1883 hollow {hunt21}. That side had been creeping towards the sea for at least four years, about 27 cm a year {zorn23}. The orange line marks where it was going to break, according to one study {grilli19}.',
      },
    },
    {
      id: 'slide', kind: 'schematic', cam: [2.6, 2.3, 7.2], target: [1.3, -0.15, 0], fit: 1.45, cut: 0, night: 0.35, pulse: 0.9, lake: -0.1, plumeKm: 1.4, plume: 0.7, ash: 0.8, fountKm: 0.12, fount: 0.3, swell: 0, epoch: 3, epochFrom: 2, epochRun: 10, epochRest: 8, from: [0.05, 0.02, 0], wave: { from: [1.3, 0], h: 0.13, at: 1.2, every: 18, dir: 1 },
      name: { es: '22 de diciembre de 2018', en: '22 December 2018' },
      text: {
        es: 'A las 20:55 la ladera suroeste se cayó al mar, de una sola vez {hunt21,grilli19}. Bajaron entre 0,16 y 0,30 km³ de roca, según el estudio {hunt21,grilli19}. En el fondo quedaron bloques de hasta 520 m de largo {hunt21}. Era de noche; acá hay más luz para que se vea. La ola está exagerada.',
        en: 'At 20:55 the southwest side fell into the sea, all at once {hunt21,grilli19}. Between 0.16 and 0.30 km³ of rock came down, depending on the study {hunt21,grilli19}. Blocks up to 520 m long were left on the sea floor {hunt21}. It was night; here there is more light so that you can see it. The wave is exaggerated.',
      },
    },
    {
      id: 'tsunami', kind: 'schematic', cam: [12.5, 6.8, 13.5], target: [1.5, 0, 0], fit: 1.25, cut: 8, night: 0.3, pulse: 0.8, lake: -0.1, plumeKm: 3, plume: 0.8, ash: 0.7, fountKm: 0.1, fount: 0.1, swell: 0, epoch: 3, from: [0.2, 0.02, 0], wave: { from: [1.3, 0], h: 0.15, at: 0.5, every: 17, dir: 1 },
      name: { es: 'La ola', en: 'The wave' },
      text: {
        es: 'Un modelo calcula que cerca del volcán la ola tenía casi 50 m {grilli19}. Al abrirse fue bajando. Llegó a la costa en unos 30 minutos y subió hasta 13 m {grilli19}. En las islas vecinas pasó los 80 m {hunt21}. Acá la ves dos o tres veces más alta que en ese modelo, y mucho más rápida.',
        en: 'One model calculates that near the volcano the wave was almost 50 m high {grilli19}. It got lower as it spread. It reached the coast in about 30 minutes and ran up to 13 m {grilli19}. On the neighbouring islands it went above 80 m {hunt21}. Here you see it two or three times higher than in that model, and much faster.',
      },
    },
    {
      id: 'regrow', kind: 'schematic', cam: [3.0, 2.1, 5.6], target: [0.2, 0.15, 0], fit: 1.35, cut: 0, night: 0.05, pulse: 1, lake: -0.02, plumeKm: 2.6, plume: 1, ash: 0.35, fountKm: 0.3, fount: 0.15, swell: 0, burst: 3, epoch: 4, epochFrom: 3, epochRun: 14, epochRest: 7, from: [0.05, 0.03, 0],
      name: { es: 'Agua y magma', en: 'Water and magma' },
      text: {
        es: 'El derrumbe dejó la boca bajo el mar. El agua se hacía vapor de golpe y cada explosión tiraba ceniza mojada. Siguió así unos 19 días {rose21}. La isla quedó en 1,7 km² y en pocas semanas volvió a tener 3,27, algo más que antes {hunt21}. La altura no: de unos 330 m pasó a unos 120 {hunt21,walter19}.',
        en: 'The collapse left the vent under the sea. The water flashed into steam and each explosion threw out wet ash. It went on like that for about 19 days {rose21}. The island was down to 1.7 km², and within weeks it was back to 3.27, slightly more than before {hunt21}. Its height was not: it went from about 330 m to about 120 {hunt21,walter19}.',
      },
    },
    {
      id: 'sep2026', kind: 'schematic', cam: [9.5, 6.4, 15.5], target: [0.4, 2.6, 0], fit: 1.2, cut: 8, night: 0.1, pulse: 1, lake: 0.03, plumeKm: 13, plume: 1, ash: 0.95, fountKm: 0.5, fount: 0.3, swell: 0, epoch: 4, ashfall: 0.6, from: [0.05, 0.05, 0],
      name: { es: 'Septiembre de 2026', en: 'September 2026' },
      text: {
        es: 'Entre el 4 y el 6 de septiembre estuvo en erupción casi sin parar. La ceniza subió unos 14 o 15 km {wijaya26}. El viento la llevó sobre Sertung, la isla más cercana a vos, y casi toda su vegetación quedó tapada {fiantis26}. Esta vez no hubo un derrumbe como el de 2018 {handley26}. No tenemos todavía el relieve nuevo.',
        en: 'Between 4 and 6 September it erupted almost without a break. The ash rose about 14 or 15 km {wijaya26}. The wind carried it over Sertung, the island nearest to you, and almost all its vegetation was buried {fiantis26}. This time there was no collapse like that of 2018 {handley26}. We do not have the new relief yet.',
      },
    },
  ],
  marks: [
    { at: [0.1, 0.13, 0.2], side: 'r', kind: 'measured', stages: [0], text: { es: 'Anak Krakatau', en: 'Anak Krakatau' } },
    { at: [2.45, 0.8, -4.5], side: 'l', kind: 'measured', stages: [0, 2], text: { es: 'Rakata · unos 800 m', en: 'Rakata · about 800 m' } },
    { at: [1.6, -4.1, 0.2], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Bolsas de magma · 3 a 7 km', en: 'Pockets of magma · 3 to 7 km' } },
    { at: [2.6, -8.4, 0.2], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Bolsas de magma · 7 a 12 km', en: 'Pockets of magma · 7 to 12 km' } },
    { at: [-4.6, -2.6, 0], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Arena y barro del mar', en: 'Sea sand and mud' } },
    { at: [-4.8, -6.4, 0], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Granito', en: 'Granite' } },
    { at: [0.71, 0.45, -1.13], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Danan · unos 450 m', en: 'Danan · about 450 m' } },
    { at: [-0.21, 0.12, 2.14], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Perbuwatan · 120 m', en: 'Perbuwatan · 120 m' } },
    { at: [1.6, -0.5, 0], side: 'r', kind: 'schematic', stages: [4], text: { es: 'Relleno de la caldera', en: 'Caldera infill' } },
    { at: [0.0, 0.33, 0], side: 'l', kind: 'measured', stages: [6], text: { es: 'Cima · unos 330 m', en: 'Summit · about 330 m' } },
    { at: [0.75, -0.02, 0], side: 'r', kind: 'inferred', stages: [6], text: { es: 'Por acá se va a cortar', en: 'It will break along here' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'Las islas viejas (modelo Copernicus de 30 m), el fondo del mar a grandes rasgos (compilación GMRT {ryan09}) y la foto satelital (Sentinel-2, 8 de agosto de 2026). El cono de 2018 parte de datos medidos antes de esa fecha, a los que sumamos lo que creció.',
      en: 'The old islands (Copernicus 30 m model), the sea floor in broad outline (GMRT compilation {ryan09}) and the satellite photo (Sentinel-2, 8 August 2026). The 2018 cone starts from data measured before that date, to which we added its later growth.' } },
    { kind: 'inferred', text: {
      es: 'Las bolsas de magma, deducidas de los cristales de las rocas {dahren12}. También la superficie por donde se cortó la ladera en 2018, tomada del perfil de un estudio {grilli19}. Otro propone una más profunda en unas partes y menos en otras {hunt21}.',
      en: 'The pockets of magma, deduced from the crystals in the rocks {dahren12}. Also the surface along which the slope broke in 2018, taken from the profile in one study {grilli19}. Another proposes one that is deeper in some places and shallower in others {hunt21}.' } },
    { kind: 'schematic', text: {
      es: 'La isla de antes de 1883, la altura actual de Anak Krakatau, el relleno de la caldera, los bloques del fondo, las capas, los colores de otras épocas y los caminos de las nubes ardientes. Las olas están más altas y más rápidas que las reales, para que se vean. No es un mapa de peligro.',
      en: 'The island before 1883, the present height of Anak Krakatau, the caldera infill, the blocks on the sea floor, the layers, the colours of other periods and the paths of the searing clouds. The waves are higher and faster than the real ones, so that they can be seen. This is not a hazard map.' } },
  ],
  sections: [
    { id: 'two', h: { es: 'Dos tsunamis, dos motivos', en: 'Two tsunamis, two reasons' }, p: [
      { es: 'La mayoría de los tsunamis nacen de un terremoto en el fondo del mar. Los volcanes causan cerca del 5 %, pero esos se llevan más o menos una de cada cuatro muertes por actividad volcánica {walter19}.',
        en: 'Most tsunamis start with an earthquake under the sea. Volcanoes cause about 5% of them, but those account for roughly one in four deaths from volcanic activity {walter19}.' },
      { es: 'En 1883 el agua se movió por la erupción misma. Un modelo de computadora probó varias causas. La que mejor coincide con lo que se midió es más de 5 km³ de nubes ardientes entrando al mar en poco tiempo {maeno11}.',
        en: 'In 1883 the water was moved by the eruption itself. A computer model tested several causes. The one that best matches what was measured is more than 5 km³ of searing clouds entering the sea in a short time {maeno11}.' },
      { es: 'En 2018 la erupción era chica. Lo que empujó el agua fue la ladera al caer {grilli19}. No hizo falta un magma especial: un estudio de las rocas encontró que la isla cedió por haber crecido inestable durante años. El magma más profundo salió después, cuando ya no tenía ese peso encima {cutler22}.',
        en: 'In 2018 the eruption was small. What pushed the water was the slope as it fell {grilli19}. No special magma was needed: a study of the rocks found that the island gave way because it had been growing unstable for years. The deeper magma came out afterwards, once that weight was off it {cutler22}.' },
    ], charts: [{
      title: { es: 'Cuánta roca se cayó en 2018', en: 'How much rock fell in 2018' },
      note: { es: 'Kilómetros cúbicos. Los estudios no coinciden.', en: 'Cubic kilometres. The studies disagree.' },
      domain: [0, 0.4], ticks: [0, 0.1, 0.2, 0.3, 0.4].map((at) => ({ at, text: { es: String(at).replace('.', ','), en: String(at) } })),
      rows: [
        { name: { es: 'Con sonar del fondo {hunt21}', en: 'From sonar of the sea floor {hunt21}' }, from: 0.16, to: 0.19, value: { es: '0,16 a 0,19', en: '0.16 to 0.19' }, strong: true },
        { name: { es: 'Con el modelo de la ola {grilli19}', en: 'From the wave model {grilli19}' }, from: 0.22, to: 0.3, value: { es: '0,22 a 0,30', en: '0.22 to 0.30' }, strong: true },
        { name: { es: 'Supuesto en 2012 {giachetti12}', en: 'Assumed in 2012 {giachetti12}' }, from: 0.28, value: { es: '0,28', en: '0.28' } },
      ] }] },
    { id: 'warning', h: { es: 'Por qué no hubo aviso', en: 'Why there was no warning' }, p: [
      { es: 'En 2012 un equipo ya había calculado qué pasaría si se caía la ladera suroeste. La ola tardaría entre 35 y 45 minutos en llegar a Java {giachetti12}. Seis años después pasó algo muy parecido.',
        en: 'In 2012 a team had already worked out what would happen if the southwest side fell. The wave would take 35 to 45 minutes to reach Java {giachetti12}. Six years later something very similar happened.' },
      { es: 'Los sistemas de alerta buscan terremotos, y esto no lo fue. El derrumbe no dio las señales claras que usa el sistema automático, así que no lo detectó {permana23}. Murieron 437 personas y más de 14.000 quedaron heridas {hunt21}.',
        en: 'Warning systems look for earthquakes, and this was not one. The collapse did not give the clear signals that the automatic system uses, so it was not detected {permana23}. In all, 437 people died and more than 14,000 were injured {hunt21}.' },
      { es: 'Señales hubo, pero sueltas: meses de actividad más fuerte, la ladera que se movía y un sismo chico dos minutos antes {walter19}. Hoy se propone vigilar cómo crece y cómo se deforma el cono, y no solo sus erupciones {cutler22}. También se propusieron radares en la costa que vean venir la ola {grilli19}.',
        en: 'There were signs, but scattered ones: months of stronger activity, the slope on the move and a small tremor two minutes before {walter19}. It is now proposed to watch how the cone grows and changes shape, not only its eruptions {cutler22}. Coastal radars that could see the wave coming have also been suggested {grilli19}.' },
      { es: 'Si estás en la costa cerca de un volcán y el mar hace algo raro, o escuchás un rugido fuerte, andá enseguida a un lugar alto. No esperes una sirena.',
        en: 'If you are on the coast near a volcano and the sea does something strange, or you hear a loud roar, go to high ground at once. Do not wait for a siren.' },
    ] },
    { id: 'big', h: { es: 'El tamaño de 1883', en: 'The size of 1883' }, p: [
      { es: 'Murieron unas 36.000 personas, casi todas por el tsunami {choi03,handley26}. La ola se registró en el Índico, el Atlántico y el Pacífico {choi03}. La explosión se oyó cerca de Mauricio, a casi 5.000 km {handley26}.',
        en: 'About 36,000 people died, almost all of them in the tsunami {choi03,handley26}. The wave was recorded in the Indian, Atlantic and Pacific oceans {choi03}. The explosion was heard near Mauritius, almost 5,000 km away {handley26}.' },
      { es: 'Salieron entre 12 y 19 km³ de material, según cómo se cuente lo que quedó bajo el mar {yokoyama14,yokoyama15}. De la montaña desaparecieron unos 8 km³ {yokoyama15}.',
        en: 'Between 12 and 19 km³ of material came out, depending on how what lies under the sea is counted {yokoyama14,yokoyama15}. About 8 km³ of the mountain disappeared {yokoyama15}.' },
      { es: 'El planeta se enfrió unos 0,3 °C {handley26}. En Europa y el norte de Asia 1884 fue más frío: en agosto, cerca de 1,9 °C menos, según un trabajo que todavía no pasó la revisión de otros científicos {shapiro26}.',
        en: 'The planet cooled by about 0.3 °C {handley26}. In Europe and northern Asia 1884 was colder: about 1.9 °C less in August, according to a paper that has not yet been reviewed by other scientists {shapiro26}.' },
    ] },
    { id: 'now', h: { es: '¿Puede volver a pasar?', en: 'Could it happen again?' }, p: [
      { es: 'La ladera ya se había caído otras veces, en escala menor: hay un corte parecido en una foto de 1950 {hunt21}, y en 1981 una caída chica hizo una ola de unos 2 m {grilli19}. La isla crece, se cae y vuelve a crecer.',
        en: 'The slope had fallen before, on a smaller scale: there is a similar scar in a photo from 1950 {hunt21}, and in 1981 a small fall made a wave about 2 m high {grilli19}. The island grows, falls and grows again.' },
      { es: 'En septiembre de 2026 las autoridades de Indonesia dijeron que por ahora el cono no puede tener una caída que cause un tsunami así {handley26}. Hoy es mucho más bajo que en 2018. Para saber cómo está en este momento, mirá siempre los avisos oficiales.',
        en: 'In September 2026 the Indonesian authorities said that for now the cone could not have a fall that would cause such a tsunami {handley26}. It is much lower today than in 2018. To know its state right now, always check the official notices.' },
      { es: 'Esa erupción se oyó en Bandung, a unos 240 a 300 km, y no en Yakarta, que está a 150. El sonido subió, se dobló en las capas altas del aire y volvió a bajar más lejos, saltándose la ciudad {wijaya26}. Es un trabajo que todavía no pasó la revisión de otros científicos.',
        en: 'That eruption was heard in Bandung, some 240 to 300 km away, but not in Jakarta, which is 150 km away. The sound went up, bent in the high layers of the air and came down farther off, skipping the city {wijaya26}. That paper has not yet been reviewed by other scientists.' },
    ], charts: [{
      title: { es: 'Altura de Anak Krakatau', en: 'Height of Anak Krakatau' },
      note: { es: 'Metros sobre el mar.', en: 'Metres above the sea.' },
      domain: [0, 360], ticks: [0, 100, 200, 300].map((at) => ({ at, text: { es: String(at), en: String(at) } })),
      rows: [
        { name: { es: '1959 {walter19}', en: '1959 {walter19}' }, from: 0, to: 150, value: { es: '150', en: '150' } },
        { name: { es: 'Antes del derrumbe {hunt21}', en: 'Before the collapse {hunt21}' }, from: 0, to: 333, value: { es: '333', en: '333' }, strong: true },
        { name: { es: 'Después {walter19}', en: 'After {walter19}' }, from: 0, to: 120, value: { es: '120', en: '120' } },
      ] }] },
  ],
  eruptions: [
    { date: { es: 'May. 1883', en: 'May 1883' }, what: { es: 'Empieza la erupción. Sus capas muestran dos magmas mezclados {handley26}.', en: 'The eruption begins. Its layers show two magmas mixed together {handley26}.' } },
    { date: { es: '27 ago. 1883', en: '27 Aug 1883' }, what: { es: 'La fase mayor. Se hunden dos tercios de la isla {yokoyama15}.', en: 'The main phase. Two thirds of the island sink {yokoyama15}.' } },
    { date: { es: '1927 o 1928', en: '1927 or 1928' }, what: { es: 'Anak Krakatau sale del mar {hunt21,walter19}.', en: 'Anak Krakatau comes out of the sea {hunt21,walter19}.' } },
    { date: { es: 'Jun.–dic. 2018', en: 'Jun–Dec 2018' }, what: { es: 'Seis meses de erupción. Salen unos 25 millones de m³ {walter19}.', en: 'Six months of eruption. About 25 million m³ come out {walter19}.' } },
    { date: { es: '22 dic. 2018', en: '22 Dec 2018' }, what: { es: 'Se cae la ladera suroeste y hay un tsunami {hunt21}. La ceniza y el vapor suben 14 o 15 km {gouhier19}.', en: 'The southwest side falls and there is a tsunami {hunt21}. Ash and steam rise 14 or 15 km {gouhier19}.' } },
    { date: { es: '4–6 sep. 2026', en: '4–6 Sep 2026' }, what: { es: 'Erupción de unas 25 horas, con ceniza hasta unos 15 km {wijaya26}.', en: 'An eruption of about 25 hours, with ash up to about 15 km {wijaya26}.' } },
  ],
};
