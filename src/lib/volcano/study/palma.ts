import type { VolcanoStudyData } from './types';
import { PALMA_REFS } from './palmaRefs';

/*
 * La Palma (Cumbre Vieja, Tajogaite) por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: una erupción de lava lenta de parar, en medio de un lugar habitado. Relieve medido antes y después.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0, lake: -4.4 } as const;

export const PALMA: VolcanoStudyData = {
  num: 383010, dataUrl: '/data/volcano/palma', model: 'palma', imageDate: '2026-08-05', refs: PALMA_REFS,
  intro: {
    es: 'En 2021 se abrió una grieta en una ladera con casas, bananales y rutas. En 85 días nació un cono nuevo y la lava llegó hasta el mar. Este bloque de 16 × 16 km muestra el terreno medido antes y después. La altura no está exagerada.',
    en: 'In 2021 a crack opened on a slope with houses, banana farms and roads. In 85 days a new cone was born and the lava reached the sea. This 16 × 16 km block shows the ground as measured before and after. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [13.6, 5.4, 6.4], target: [2.6, 0.2, 0], fit: 1.12, cut: 8, night: 0, pulse: 0, ...QUIET, epoch: 4,
      name: { es: 'Hoy', en: 'Today' },
      text: {
        es: 'La mancha oscura es la lava de 2021. Baja desde el cono Tajogaite hasta el mar y cubre unos 12 km² {civico22}. Tiene 15 m de espesor en promedio y 65 m donde más se juntó {civico22}. Lo mirás desde el mar, hacia el sudeste.',
        en: 'The dark patch is the lava of 2021. It runs from the Tajogaite cone down to the sea and covers about 12 km² {civico22}. It is 15 m thick on average, and 65 m where most of it piled up {civico22}. You are looking from the sea, towards the southeast.',
      },
    },
    {
      id: 'before', kind: 'measured', cam: [13.6, 5.4, 6.4], target: [2.6, 0.2, 0], fit: 1.12, cut: 8, night: 0, pulse: 0, ...QUIET, epoch: 0,
      name: { es: 'Un mes antes', en: 'One month before' },
      text: {
        es: 'El mismo lugar el 21 de agosto de 2021. Se ven pueblos, caminos y cultivos. El volcán llevaba 50 años sin hacer erupción {tubos25}. Pero abajo algo ya se movía: desde 2017 había grupos de temblores muy profundos {delfresno23}.',
        en: 'The same place on 21 August 2021. You can see villages, roads and crops. The volcano had not erupted for 50 years {tubos25}. But something was already moving below: since 2017 there had been groups of very deep tremors {delfresno23}.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [3.2, -1.5, 35], target: [0, -6.4, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.8, ...QUIET, swell: 0.03, epoch: 0,
      name: { es: 'El magma sube', en: 'The magma rises' },
      text: {
        es: 'La señal clara llegó el 11 de septiembre: muchos temblores, cada vez menos profundos {przeor24}. El magma subió desde unos 10 km en menos de siete días {tomo22}. Se frenó un poco entre 6 y 8 km, y siguió por una grieta torcida {przeor24}. El suelo se levantó más de 15 cm {przeor24}. Las formas son un dibujo.',
        en: 'The clear sign came on 11 September: many tremors, less and less deep {przeor24}. The magma rose from about 10 km in less than seven days {tomo22}. It slowed down a little between 6 and 8 km, and went on along a twisted crack {przeor24}. The ground rose by more than 15 cm {przeor24}. The shapes are drawn.',
      },
    },
    {
      id: 'eruption', kind: 'schematic', cam: [11.2, 4.6, 8.2], target: [1.9, 0.9, 0.1], fit: 1.15, cut: 8, night: 0.72, pulse: 1, lake: -4.4, plumeKm: 3.6, plume: 0.85, ash: 0.8, fountKm: 0.42, fount: 0.95, swell: 0, epoch: 1, epochFrom: 0, epochRun: 16, epochRest: 8, flow: 'lava', flowSet: 'lava', from: [0, 1.0, 0],
      name: { es: '19 de septiembre', en: '19 September' },
      text: {
        es: 'La ladera se abrió a las 15:10, hora de la isla {castro22}. Cerca de las bocas la lava corría a más de 10 metros por segundo {castro22}. Es una de las lavas más líquidas que se hayan medido, aunque otro equipo cree que ese valor es demasiado bajo {castro22,gisbert23}. La erupción duró 85 días. Acá pasa en segundos.',
        en: 'The slope opened at 3:10 in the afternoon, island time {castro22}. Near the vents the lava ran at more than 10 metres per second {castro22}. It is one of the runniest lavas ever measured, although another team thinks that value is too low {castro22,gisbert23}. The eruption lasted 85 days. Here it takes seconds.',
      },
    },
    {
      id: 'delta', kind: 'measured', cam: [9.2, 1.25, 1.5], target: [5.4, 0.1, -0.45], fit: 1.15, cut: 8, night: 0, pulse: 0.2, ...QUIET, epoch: 1,
      name: { es: 'Tierra nueva en el mar', en: 'New land in the sea' },
      text: {
        es: 'La lava llegó al agua el 28 de septiembre {plank23}. Cayó por el acantilado, se enfrió y formó dos plataformas que le ganaron casi medio kilómetro cuadrado al mar {civico22}. Las olas las empezaron a comer enseguida: en los primeros días la costa retrocedía hasta 2 m por día {delta26}.',
        en: 'The lava reached the water on 28 September {plank23}. It fell down the cliff, cooled and formed two platforms that took almost half a square kilometre from the sea {civico22}. The waves began to eat into them at once: in the first days the coast was moving back by up to 2 m a day {delta26}.',
      },
    },
    {
      id: 'cone', kind: 'inferred', cam: [0.75, 1.32, 1.55], target: [-0.02, 0.9, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.15, ...QUIET, plumeKm: 0.5, plume: 0.25, epoch: 4, from: [0, 1.0, 0],
      name: { es: 'El cono, cortado', en: 'The cone, cut open' },
      text: {
        es: 'La línea clara es el suelo de antes de 2021. Todo lo de arriba es nuevo: trozos de lava que saltaron, cayeron cerca y se amontonaron. El cono tiene unos 187 m de alto {civico22}. La forma de afuera es medida. Las capas de adentro son un dibujo.',
        en: 'The pale line is the ground before 2021. Everything above it is new: bits of lava that flew up, fell close by and piled up. The cone is about 187 m high {civico22}. The outside shape is measured. The layers inside are drawn.',
      },
    },
  ],
  marks: [
    { at: [0, 1.07, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cono Tajogaite', en: 'Tajogaite cone' } },
    { at: [5.85, 0.02, -0.4], side: 'r', kind: 'measured', stages: [0, 4], text: { es: 'Lava en el mar', en: 'Lava in the sea' } },
    { at: [0, 0.9, 0], side: 'l', kind: 'measured', stages: [1], text: { es: 'Acá se va a abrir', en: 'It will open here' } },
    { at: [-0.05, 1.0, 0.01], side: 'r', kind: 'inferred', stages: [5], text: { es: 'Cono de 2021', en: '2021 cone' } },
    { at: [0.12, 0.83, 0.01], side: 'l', kind: 'measured', stages: [5], text: { es: 'Suelo de antes', en: 'Old ground' } },
    { at: [1.4, -7.1, 0.1], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Parada a 6-8 km', en: 'Stop at 6-8 km' } },
    { at: [0.6, -10.2, 0.1], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Depósito a 9-13 km', en: 'Store at 9-13 km' } },
    { at: [-5.6, -14.0, 0.1], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Manto', en: 'Mantle' } },
  ],
  basis: [
    { kind: 'measured', text: {
      es: 'El terreno de después, con 9.970 fotos tomadas desde drones en enero de 2022 {civico22}. El de antes, con el modelo satelital Copernicus de 30 m. Las fotos son del satélite Sentinel-2. El borde este de la de 2021 está completado con la de 2026.',
      en: 'The ground afterwards, from 9,970 photos taken by drones in January 2022 {civico22}. The ground before, from the 30 m Copernicus satellite model. The photos are from the Sentinel-2 satellite. The eastern edge of the 2021 one is filled in with the 2026 one.' } },
    { kind: 'inferred', text: {
      es: 'El camino del magma, por los temblores, los radares de satélites y las estaciones GPS {przeor24}. Los depósitos, por los temblores y por cristales que trajo la lava {delfresno23,dayton23}.',
      en: 'The path of the magma, from tremors, satellite radar and GPS stations {przeor24}. The stores, from tremors and from crystals that the lava brought up {delfresno23,dayton23}.' } },
    { kind: 'schematic', text: {
      es: 'Las capas de roca, los colores del magma, el pie de las plataformas bajo el agua, y la nube y las fuentes de lava. El orden en que avanza la lava está simplificado. No es un mapa de peligro: consultá al Instituto Geográfico Nacional de España.',
      en: 'The rock layers, the colours of the magma, the underwater foot of the platforms, and the cloud and lava fountains. The order in which the lava advances is simplified. This is not a hazard map: check with the National Geographic Institute of Spain.' } },
  ],
  sections: [
    { id: 'towns', h: { es: 'Lava entre las casas', en: 'Lava among the houses' }, p: [
      { es: 'La lava destruyó 2.988 edificios {tubos25}. Más de 7.000 personas tuvieron que dejar su casa {plank23}. También quedaron tapados 92 km de rutas {build24}. En general la lava da tiempo para irse, pero casi nada la frena.',
        en: 'The lava destroyed 2,988 buildings {tubos25}. More than 7,000 people had to leave their homes {plank23}. It also buried 92 km of roads {build24}. Lava usually gives people time to leave, but almost nothing stops it.' },
      { es: '¿Por qué llegó tan lejos? Al principio corría a cielo abierto. Después se formaron túneles: la parte de arriba se enfría y se endurece, y adentro la lava sigue caliente y líquida {tubos25}.',
        en: 'Why did it get so far? At first it ran in the open. Then tunnels formed: the top cools and hardens, and inside the lava stays hot and liquid {tubos25}.' },
    ] },
    { id: 'deep', h: { es: 'De dónde salió la lava', en: 'Where the lava came from' }, p: [
      { es: 'Durante la erupción hubo temblores en dos niveles: uno a 10-14 km y otro a 33-39 km. En el medio casi no hubo. Los científicos creen que ahí el magma ya tenía el camino abierto {delfresno23}. La mayor parte de esos depósitos queda por debajo de este modelo.',
        en: 'During the eruption there were tremors at two levels: one at 10-14 km and another at 33-39 km. In between there were hardly any. Scientists think that the magma already had an open path there {delfresno23}. Most of those stores lie below this model.' },
      { es: 'Otra pista son unas burbujas diminutas de gas atrapadas en cristales. Dicen a qué profundidad se formaron: entre 15 y 27 km {dayton23}.',
        en: 'Another clue is tiny bubbles of gas trapped in crystals. They tell how deep they formed: between 15 and 27 km {dayton23}.' },
    ], charts: [{
      title: { es: 'A qué profundidad estaba el magma', en: 'How deep the magma was' },
      note: { es: 'En kilómetros. Cada barra es un estudio o un nivel distinto. El modelo 3D llega hasta los 15 km.', en: 'In kilometres. Each bar is a different study or level. The 3D model goes down to 15 km.' },
      domain: [0, 40], ticks: [0, 10, 20, 30, 40].map((at) => ({ at, text: { es: `${at} km`, en: `${at} km` } })),
      rows: [
        { name: { es: 'Parada antes de salir {przeor24}', en: 'Stop before coming out {przeor24}' }, from: 6, to: 8, value: { es: '6 a 8', en: '6 to 8' } },
        { name: { es: 'Depósito de arriba {delfresno23}', en: 'Upper store {delfresno23}' }, from: 9, to: 13, value: { es: '9 a 13', en: '9 to 13' } },
        { name: { es: 'Burbujas en cristales {dayton23}', en: 'Bubbles in crystals {dayton23}' }, from: 15, to: 27, value: { es: '15 a 27', en: '15 to 27' }, strong: true },
        { name: { es: 'Depósito del medio {delfresno23}', en: 'Middle store {delfresno23}' }, from: 18, to: 32, value: { es: '18 a 32', en: '18 to 32' }, strong: true },
        { name: { es: 'Depósito de abajo {delfresno23}', en: 'Lower store {delfresno23}' }, from: 33, to: 38, value: { es: '33 a 38', en: '33 to 38' } },
      ] }] },
    { id: 'myth', h: { es: '¿Puede causar un megatsunami?', en: 'Could it cause a megatsunami?' }, p: [
      { es: 'Es una pregunta que se repite mucho. Un estudio de 2001 calculó qué pasaría si media ladera, hasta 500 km³ de roca, cayera al mar de golpe: olas de 10 a 25 m en América {ward01}. Es el caso más extremo que imaginaron. Otro estudio, de 2012, calculó derrumbes de 20 a 80 km³, basados en cuánto aguanta la ladera, además del caso extremo {abadie12}.',
        en: 'People ask this a lot. A 2001 study worked out what would happen if half the slope, up to 500 km³ of rock, fell into the sea all at once: waves of 10 to 25 m in the Americas {ward01}. It is the most extreme case they imagined. Another study, from 2012, looked at collapses of 20 to 80 km³, based on how much the slope can hold, as well as the extreme case {abadie12}.' },
      { es: 'En 2021 salieron unos 0,2 km³ de lava y ceniza {civico22}, y la ladera no se cayó. Los científicos siguen midiendo si se mueve {shallow22}.',
        en: 'In 2021 about 0.2 km³ of lava and ash came out {civico22}, and the slope did not fall. Scientists keep measuring whether it moves {shallow22}.' },
    ] },
    { id: 'do', h: { es: 'Qué hacer', en: 'What to do' }, p: [
      { es: 'Si te piden evacuar, andate enseguida y no vuelvas por tus cosas sin permiso. No te acerques a donde la lava entra al mar: ahí se forma vapor con ácido {build24}. La ceniza mojada pesa mucho más, entre 18 y 100 % más según el caso, y puede hundir un techo {build24}.',
        en: 'If you are told to evacuate, leave at once and do not go back for your things without permission. Stay away from where lava enters the sea: acidic steam forms there {build24}. Wet ash weighs much more, between 18 and 100% more depending on the case, and can bring down a roof {build24}.' },
      { es: 'El peligro sigue cuando la lava para. Seis meses después del final, la gente de Puerto Naos y La Bombilla todavía no podía volver, por los gases que salían del suelo {shallow22}. No entres a sótanos ni a lugares bajos y cerrados en una zona con gases.',
        en: 'The danger goes on after the lava stops. Six months after the end, the people of Puerto Naos and La Bombilla still could not go back, because of gases coming out of the ground {shallow22}. Do not go into basements or low, closed places in an area with gases.' },
    ] },
  ],
  eruptions: [
    { date: { es: '1712', en: '1712' }, what: { es: 'Se abren muchas bocas a lo largo de una grieta de 3 km {charco25}.', en: 'Many vents open along a crack 3 km long {charco25}.' } },
    { date: { es: '1949', en: '1949' }, what: { es: 'Erupción de San Juan, de 37 días {ubide23}.', en: 'San Juan eruption, lasting 37 days {ubide23}.' } },
    { date: { es: '1971', en: '1971' }, what: { es: 'Erupción del Teneguía, de 24 días {ubide23}.', en: 'Teneguía eruption, lasting 24 days {ubide23}.' } },
    { date: { es: '19 de septiembre de 2021', en: '19 September 2021' }, what: { es: 'Empieza la erupción más grande de la isla desde que hay registros {delfresno23}.', en: 'The largest eruption on the island since records began gets under way {delfresno23}.' } },
    { date: { es: '13 de diciembre de 2021', en: '13 December 2021' }, what: { es: 'Termina la erupción {tubos25}.', en: 'The eruption ends {tubos25}.' } },
  ],
};
