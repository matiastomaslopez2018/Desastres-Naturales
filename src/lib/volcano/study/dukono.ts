import type { VolcanoStudyData } from './types';
import { DUKONO_REFS } from './dukonoRefs';

/*
 * Dukono por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un volcán que casi no descansa y por qué el silencio de una mañana fue una mala señal.
 */
export const DUKONO: VolcanoStudyData = {
  num: 268010, dataUrl: '/data/volcano/dukono', model: 'dukono', imageDate: '2026-08-07', imageMix: { days: 9, years: [2026, 2026] }, photoFile: 'photo.jpg', refs: DUKONO_REFS,
  intro: { es: 'El Dukono está en la isla de Halmahera, en Indonesia, y casi nunca deja de tirar ceniza. Este bloque de 16 × 16 km muestra el terreno medido por satélite. Está girado para que el corte siga la fila de cráteres: lo mirás desde el nordeste, con el sudeste a la izquierda. La altura y la profundidad no están exageradas.', en: 'Dukono is on the island of Halmahera, in Indonesia, and almost never stops throwing out ash. This 16 × 16 km block shows the terrain measured by satellite. It is turned so that the cut follows the row of craters: you see it from the northeast, with the southeast on the left. Height and depth are not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [1.9, 3.9, 6.2], target: [0.2, 1.15, 0], fit: 1.2, cut: 8, night: 0, pulse: 0.6, lake: 1.0, plumeKm: 1.3, plume: 0.9, ash: 0.75, fountKm: 0.05, fount: 0, swell: 0, cold: true, from: [0, 1.02, 0],
      name: { es: 'El volcán que casi no descansa', en: 'The volcano that hardly rests' },
      text: { es: 'Entra en erupción con regularidad desde 1933, y casi sin pausa en lo que va de este siglo {bani17}. El servicio volcanológico indonesio llama Malupang Warirang al cráter activo. Mide entre 400 y 500 m de ancho y entre 150 y 250 m de hondo {wahyudin13}. Alrededor no crece nada: la ceniza tapa todo. Más lejos sigue la selva.', en: 'It has erupted regularly since 1933, and almost without a break for much of this century {bani17}. The Indonesian volcano service calls the active crater Malupang Warirang. It is 400 to 500 m wide and 150 to 250 m deep {wahyudin13}. Nothing grows around it: ash covers everything. Farther out, the jungle goes on.' },
    },
    {
      id: 'horseshoe', kind: 'measured', cam: [2.6, 9.8, 12.2], target: [-0.3, 0.6, 0.6], fit: 1.2, cut: 8, night: 0, pulse: 0.4, lake: 1.0, plumeKm: 0.7, plume: 0.5, ash: 0.6, fountKm: 0.05, fount: 0, swell: 0, cold: true, from: [0, 1.02, 0],
      name: { es: 'Una herradura llena de volcanes', en: 'A horseshoe full of volcanoes' },
      text: { es: 'Una parte del terreno se hundió en forma de herradura, de unos 7 km de ancho, abierta hacia el nordeste {wahyudin13}. Adentro crecieron varios volcanes. La boca se fue mudando, siempre sobre una franja que va de noroeste a sudeste {wahyudin13}. El Dukono es el más joven, y el único que sigue activo {wahyudin13}.', en: 'Part of the land sank in the shape of a horseshoe, some 7 km across, open to the northeast {wahyudin13}. Several volcanoes grew inside it. The vent kept moving, always along a strip running northwest to southeast {wahyudin13}. Dukono is the youngest, and the only one still active {wahyudin13}.' },
    },
    {
      id: 'deep', kind: 'schematic', cam: [1.4, -0.6, 17], target: [0, -2.4, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.8, lake: 1.0, plumeKm: 0.8, plume: 0.6, ash: 0.6, fountKm: 0.05, fount: 0, swell: 0.05, cold: true, from: [0, 1.02, 0],
      name: { es: 'Por dentro, casi todo está por estudiar', en: 'Inside, almost everything is still to be studied' },
      text: { es: 'Es uno de los volcanes menos conocidos de Indonesia {bani17}. No encontramos ningún estudio que diga a qué profundidad está su magma, así que este interior es un dibujo. Lo que sí se sabe sale de las rocas: el magma cambió. Antes era más fluido y daba grandes ríos de lava. Ahora es más espeso y explota {bani17}.', en: 'It is one of the least known volcanoes in Indonesia {bani17}. We found no study saying how deep its magma lies, so this interior is a drawing. What is known comes from the rocks: the magma changed. It used to be runnier and fed large rivers of lava. Now it is thicker, and it explodes {bani17}.' },
    },
    {
      id: 'gas', kind: 'schematic', cam: [0.9, 0.7, 4.6], target: [0.15, 0.35, 0], fit: 1.25, cut: 0, night: 0.35, pulse: 1, lake: 1.02, plumeKm: 1.6, plume: 1, ash: 0.7, fountKm: 0.15, fount: 0.4, swell: 0, from: [0, 1.02, 0],
      name: { es: 'Mucho gas, poca lava', en: 'Lots of gas, little lava' },
      text: { es: 'Su magma no tiene tanto azufre, y sin embargo es el volcán que más larga en Indonesia {bani22}. Una explicación posible es que el magma dé vueltas: sube, suelta el gas arriba y vuelve a bajar, más pesado, mientras sube otro {bani22}. Así puede salir gas de mucho magma sin que ese magma llegue a derramarse.', en: 'Its magma is not that rich in sulphur, and yet it is the volcano that releases the most in Indonesia {bani22}. One possible explanation is that the magma circulates: it rises, lets go of its gas at the top and sinks back, heavier, while more comes up {bani22}. That way, gas can come out of a lot of magma without that magma ever spilling over.' },
    },
    {
      id: 'y1550', kind: 'schematic', cam: [6.4, 6.4, 7.6], target: [2.2, 0.5, 2.3], fit: 1.2, cut: 8, night: 0.5, pulse: 1, lake: 1.06, plumeKm: 2.6, plume: 0.9, ash: 0.7, fountKm: 0.4, fount: 1, swell: 0, flow: 'lava', flowSet: 'norte', from: [0, 1.02, 0],
      name: { es: '1550: la lava que unió dos islas', en: '1550: the lava that joined two islands' },
      text: { es: 'En 1550 la lava corrió 12 km hacia el norte y se metió en el mar. Según los relatos, tapó el estrecho que separaba Halmahera del volcán Mamuya {wahyudin13}. La costa queda afuera de este bloque. En 1933 volvió a bajar lava hacia el norte, y el barro arruinó tierras y caminos {wahyudin13}.', en: 'In 1550 lava ran 12 km north and into the sea. According to old accounts, it filled the strait that separated Halmahera from the Mamuya volcano {wahyudin13}. The coast lies outside this block. In 1933 lava ran north again, and mudflows ruined land and roads {wahyudin13}.' },
    },
    {
      id: 'may', kind: 'schematic', cam: [3.2, 2.7, 8.4], target: [0.1, 2.0, 0], fit: 1.2, cut: 8, night: 0, pulse: 1, lake: 1.05, plumeKm: 4.6, plume: 1, ash: 1, fountKm: 0.55, fount: 1, swell: 0, ashfall: 0.25, bolts: false, from: [0, 1.02, 0],
      name: { es: '8 de mayo de 2026: el silencio que engañó', en: '8 May 2026: the misleading silence' },
      text: { es: 'Un guía contó que nunca lo había visto tan callado, y que eso le pareció una mala señal {alj26}. Cerca de las 7:40 de la mañana explotó. La ceniza subió unos 10 km {cbs26} y las piedras cayeron sobre quienes estaban en el borde. Murieron tres personas {alj26}. La zona estaba cerrada desde el 17 de abril {alj26}. La columna real es más del doble de la dibujada.', en: 'One guide said he had never seen it so quiet, and that it struck him as a bad sign {alj26}. At around 7:40 in the morning it exploded. The ash rose about 10 km {cbs26} and rocks fell on the people at the rim. Three people died {alj26}. The area had been closed since 17 April {alj26}. The real column was more than twice as tall as the one drawn.' },
    },
    {
      id: 'rain', kind: 'schematic', cam: [4.6, 7.2, 11.6], target: [1.4, 0.3, 2.0], fit: 1.2, cut: 8, night: 0.2, pulse: 0.4, lake: 1.0, plumeKm: 0.8, plume: 0.5, ash: 0.6, fountKm: 0.05, fount: 0, swell: 0, ashfall: 0.25, cold: true, flow: 'mud', flowSet: 'lluvia', from: [0, 1.02, 0],
      name: { es: 'Cuando llueve, baja barro', en: 'When it rains, mud comes down' },
      text: { es: 'La ceniza suelta puede bajar hecha barro por los ríos. Los más expuestos van al norte, al nordeste y al oeste {wahyudin13}. En 2008 vivían 5.164 personas en la zona que ese barro podría alcanzar {wahyudin13}. Los caminos salen de la forma del terreno. No es un mapa de peligro.', en: 'Loose ash can come down the rivers as mud. The most exposed ones run north, northeast and west {wahyudin13}. In 2008, 5,164 people lived in the area that mud could reach {wahyudin13}. The routes come from the shape of the terrain. This is not a hazard map.' },
    },
  ],
  marks: [
    { at: [0.12, 1.17, 0.28], side: 'r', kind: 'measured', stages: [0], text: { es: 'El cráter activo', en: 'The active crater' } },
    { at: [0.25, 1.06, -0.95], side: 'l', kind: 'measured', stages: [0], text: { es: 'Otro cráter', en: 'Another crater' } },
    { at: [0.1, 1.17, 0.2], side: 'r', kind: 'measured', stages: [1, 4, 5], text: { es: 'Dukono', en: 'Dukono' } },
    { at: [-1.73, 1.26, 0.81], side: 'l', kind: 'measured', stages: [1], text: { es: 'Un vecino apagado', en: 'An extinct neighbour' } },
    { at: [1.2, -3.5, 0.1], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Magma: profundidad sin medir', en: 'Magma: depth not measured' } },
    { at: [-0.08, 0.1, 0.05], side: 'l', kind: 'schematic', stages: [3], text: { es: 'Sube con gas', en: 'Rises with gas' } },
    { at: [0.36, -0.75, 0.05], side: 'r', kind: 'schematic', stages: [3], text: { es: 'Baja ya sin gas', en: 'Sinks without gas' } },
    { at: [3.7, 0.42, 5.9], side: 'l', kind: 'schematic', stages: [4], text: { es: 'Hacia el mar, a 12 km', en: 'Towards the sea, 12 km away' } },
    { at: [2.4, 0.62, 3.4], side: 'r', kind: 'schematic', stages: [6], text: { es: 'Ríos hacia el norte', en: 'Rivers to the north' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto. Como siempre sale humo, la foto del modelo junta nueve días entre julio y septiembre de 2026 (Sentinel-2). El fondo del cráter lo tapa siempre el vapor: ese pedazo está pintado. Ojo con los nombres: el resumen del Smithsonian, más abajo, llama Malupang Wariang a otro cráter, 1 km al sudoeste.', en: 'The terrain (Copernicus DEM, 30 m) and the photo. Because it is always smoking, the photo on the model combines nine days between July and September 2026 (Sentinel-2). Steam always hides the crater floor: that patch is painted in. Beware of the names: the Smithsonian summary, further down, gives the name Malupang Wariang to another crater, 1 km to the southwest.' } },
    { kind: 'inferred', text: { es: 'Que el magma circule por el conducto. Es una de las explicaciones que dan los autores para tanto gas, y no la midieron.', en: 'That the magma circulates in the conduit. It is one of the explanations the authors give for so much gas, and they did not measure it.' } },
    { kind: 'schematic', text: { es: 'La profundidad y la forma del magma, las capas de roca, los volcanes viejos en el corte, las nubes, la lava y los caminos del barro.', en: 'The depth and shape of the magma, the rock layers, the old volcanoes in the cut, the clouds, the lava and the mud routes.' } },
  ],
  sections: [
    {
      id: 'smoke', h: { es: '¿Cuánto gas larga?', en: 'How much gas does it release?' },
      p: [
        { es: 'La primera medición de sus gases dio unas 290.000 toneladas de dióxido de azufre por año, y unos 5 millones de toneladas de vapor de agua {bani17}. Es como evaporar más de cinco piletas olímpicas por día. Con eso queda entre los diez volcanes del mundo que más azufre largan {bani17}.', en: 'The first measurement of its gases gave about 290,000 tonnes of sulphur dioxide a year, and some 5 million tonnes of water vapour {bani17}. That is like evaporating more than five Olympic pools a day. It puts Dukono among the ten volcanoes that release the most sulphur in the world {bani17}.' },
        { es: 'Es una estimación: supone que lo medido en pocos días vale para todo el año. En el gráfico, el margen de error del Dukono es enorme, pero aun así queda primero {bani22}.', en: 'It is an estimate: it assumes that what was measured over a few days holds for the whole year. In the chart, Dukono’s margin of error is huge, yet it still comes first {bani22}.' },
      ],
      charts: [{
        title: { es: 'Dióxido de azufre por día', en: 'Sulphur dioxide per day' }, domain: [0, 1300],
        note: { es: 'En toneladas. La barra va del mínimo al máximo posible de cada volcán.', en: 'In tonnes. Each bar runs from the lowest to the highest possible value.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 400, text: { es: '400', en: '400' } }, { at: 800, text: { es: '800', en: '800' } }, { at: 1200, text: { es: '1.200', en: '1,200' } }],
        rows: [
          { name: { es: 'Dukono {bani22}', en: 'Dukono {bani22}' }, from: 425, to: 1213, value: { es: 'cerca de 819', en: 'about 819' }, strong: true },
          { name: { es: 'Soputan {bani22}', en: 'Soputan {bani22}' }, from: 276, to: 476, value: { es: 'cerca de 376', en: 'about 376' } },
          { name: { es: 'Sinabung {bani22}', en: 'Sinabung {bani22}' }, from: 250, to: 300, value: { es: 'cerca de 275', en: 'about 275' } },
          { name: { es: 'Ibu, su vecino {bani22}', en: 'Ibu, its neighbour {bani22}' }, from: 27, to: 91, value: { es: 'cerca de 59', en: 'about 59' } },
          { name: { es: 'Semeru {bani22}', en: 'Semeru {bani22}' }, from: 26, to: 70, value: { es: 'cerca de 48', en: 'about 48' } },
        ],
      }],
    },
    {
      id: 'quiet', h: { es: 'Por qué el silencio puede ser peligroso', en: 'Why silence can be dangerous' },
      p: [
        { es: 'Un volcán que larga gas todo el tiempo va aliviando la presión. Si algo tapa la salida, el gas se junta abajo. Eso es lo que pensó el guía esa mañana de mayo {alj26}. Es su relato, y no encontramos un estudio que lo confirme.', en: 'A volcano that releases gas all the time keeps easing its pressure. If something blocks the way out, the gas builds up below. That is what the guide thought that May morning {alj26}. It is his account, and we found no study that confirms it.' },
        { es: 'Lo que sí está claro es que no hizo falta un cambio de alerta. El Dukono estaba en el nivel 2 de 4 {alj26}, el mismo que tiene hoy {antara26}. En este volcán, la distancia protege más que el aviso.', en: 'What is clear is that it did not take a change of alert. Dukono was at level 2 out of 4 {alj26}, the same as today {antara26}. At this volcano, distance protects more than a warning does.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'Sigue en erupción. El 20 de diciembre de 2026 tiró ceniza a 900 m sobre la cima, durante 83 segundos {antara26}. No se puede entrar a menos de 4 km del cráter {antara26}.', en: 'It is still erupting. On 20 December 2026 it sent ash 900 m above the summit, for 83 seconds {antara26}. Nobody may go within 4 km of the crater {antara26}.' },
        { es: 'Esa semana su ceniza, junto con la del Ibu, complicó los vuelos de Ternate. Hasta la noche del 22 había 15 vuelos y unos 1.744 pasajeros afectados {detik26}. El 23 el aeropuerto ya funcionaba con normalidad {detik26}.', en: 'That week its ash, together with that of Ibu, disrupted flights at Ternate. By the evening of the 22nd, 15 flights and about 1,744 passengers had been affected {detik26}. By the 23rd the airport was running normally {detik26}.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1550', en: '1550' }, what: { es: 'Lava de 12 km hacia el norte, hasta el mar {wahyudin13}.', en: 'Lava runs 12 km north, to the sea {wahyudin13}.' } },
    { date: { es: '1719', en: '1719' }, what: { es: 'Sale lava por un costado, y no por el cráter {wahyudin13}.', en: 'Lava comes out of the side instead of the crater {wahyudin13}.' } },
    { date: { es: '1901', en: '1901' }, what: { es: 'La actividad se muda a otro cráter, Tanah Lapang {wahyudin13}.', en: 'Activity moves to another crater, Tanah Lapang {wahyudin13}.' } },
    { date: { es: '13 de agosto de 1933', en: '13 August 1933' }, what: { es: 'Lava hacia el norte y barro que arruina tierras y caminos {wahyudin13}.', en: 'Lava to the north, and mudflows that ruin land and roads {wahyudin13}.' } },
    { date: { es: '8 de mayo de 2026', en: '8 May 2026' }, what: { es: 'Ceniza a unos 10 km {cbs26}. Mueren tres personas cerca del cráter {alj26}.', en: 'Ash to about 10 km {cbs26}. Three people die near the crater {alj26}.' } },
  ],
};
