import type { VolcanoStudyData } from './types';
import { KLYUCHEVSKOY_REFS } from './klyuchevskoyRefs';

/*
 * Kliuchevskoi por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un cráter que se llena, explota y se hunde, alimentado casi derecho desde 30 km de profundidad. Los dos relieves de la cumbre son medidos.
 */
export const KLYUCHEVSKOY: VolcanoStudyData = {
  num: 300260, dataUrl: '/data/volcano/klyuchevskoy', model: 'klyuchevskoy', imageDate: '2026-07-24', photoFile: 'photo.jpg', refs: KLYUCHEVSKOY_REFS,
  intro: { es: 'El Kliuchevskoi está en Kamchatka, en el extremo este de Rusia, y mide unos 4.750 m. Hace erupción casi todos los años. Acá podés ver cómo se llena y se hunde su cráter, y de dónde viene el magma. El bloque mide 16 × 16 km y está girado: lo mirás desde el este, con el norte a la derecha. La altura y la profundidad no están exageradas.', en: 'Klyuchevskoy is in Kamchatka, in the far east of Russia, and is about 4,750 m high. It erupts almost every year. Here you can see how its crater fills and sinks, and where the magma comes from. The block is 16 × 16 km and is turned: you look from the east, with north on the right. Height and depth are not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [2.4, 8.4, 15.4], target: [0.2, 2.55, 0], fit: 1.7, cut: 8, night: 0, grow: 1, pulse: 0.3, lake: 4.5, plumeKm: 0.6, plume: 0.35, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, from: [0, 4.7, 0],
      name: { es: 'Un cono entre volcanes', en: 'A cone among volcanoes' },
      text: { es: 'Es una montaña hecha de capas de lava y ceniza, casi perfecta. No está sola: atrás, a la izquierda, tenés el Kamen, un volcán apagado, y más lejos el Bezimianni, que está activo {kvert26}. Los tres están tan cerca que entran en este bloque de 16 km.', en: 'It is a mountain made of layers of lava and ash, almost perfect. It is not alone: behind it, on the left, is Kamen, an extinct volcano, and further away Bezymianny, which is active {kvert26}. The three are so close that they fit in this 16 km block.' },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2, -9.5, 62], target: [0, -13.1, 0], fit: 1.0, cut: 0, night: 0, grow: 1, pulse: 0.8, lake: 4.5, plumeKm: 0.8, plume: 0.4, ash: 0.1, fountKm: 0.05, fount: 0, swell: 0, from: [0, 4.7, 0],
      name: { es: 'Un caño de casi 30 km', en: 'A pipe almost 30 km long' },
      text: { es: 'La mayoría de los volcanes guarda magma a pocos kilómetros. Acá los sismos muestran otra cosa: el depósito principal está a entre 25 y 30 km, y el magma sube por un conducto casi vertical {koulakov17}. Ahí termina la corteza y empieza el manto {shapiro26}. La forma del depósito es un dibujo.', en: 'Most volcanoes store magma a few kilometres down. Here earthquakes show something else: the main reservoir is 25 to 30 km deep, and magma rises through an almost vertical conduit {koulakov17}. That is where the crust ends and the mantle begins {shapiro26}. The shape of the reservoir is a drawing.' },
    },
    {
      id: 'full', kind: 'measured', cam: [0.35, 5.75, 1.75], target: [0.02, 4.66, -0.05], fit: 1.25, cut: 0, night: 0.25, grow: 0, pulse: 1, lake: 4.74, plumeKm: 0.4, plume: 0.4, ash: 0.1, fountKm: 0.05, fount: 0, swell: 0, from: [0, 4.79, 0],
      name: { es: 'Marzo de 2023: el cráter lleno', en: 'March 2023: the crater is full' },
      text: { es: 'Así estaba la cumbre el 30 de marzo de 2023, medida desde satélite {arcticdem}. El cráter estaba casi tapado hasta el borde por la lava y los escombros de las erupciones anteriores. Tres meses después empezó otra {manevich24}. Las capas de adentro son un dibujo.', en: 'This was the summit on 30 March 2023, measured from satellite {arcticdem}. The crater was filled almost to the rim with lava and debris from earlier eruptions. Three months later another one began {manevich24}. The layers inside are a drawing.' },
    },
    {
      id: 'blast', kind: 'schematic', cam: [-9.5, 11.2, 25], target: [-0.8, 8.6, 0], fit: 1.15, cut: 8, night: 0.45, grow: 0, pulse: 1, lake: 4.8, plumeKm: 9.2, plume: 1, ash: 0.9, fountKm: 1.0, fount: 1, swell: 0, ashfall: 0.35, bolts: true, flow: 'lava', flowSet: 'cima', from: [0, 4.79, 0],
      name: { es: 'Lo más fuerte: 31 de octubre de 2023', en: 'The peak: 31 October 2023' },
      text: { es: 'La lava saltó hasta 1 km por encima del cráter y la ceniza llegó a 14 km sobre el mar {manevich24}. Al mismo tiempo bajaban ríos de lava por canales de la ladera {manevich24}. La nube se estiró más de 3.200 km sobre el Pacífico {manevich24}.', en: 'Lava shot up to 1 km above the crater and the ash reached 14 km above sea level {manevich24}. At the same time rivers of lava ran down channels in the slope {manevich24}. The cloud stretched more than 3,200 km over the Pacific {manevich24}.' },
    },
    {
      id: 'sunk', kind: 'measured', cam: [0.35, 5.75, 1.75], target: [0.02, 4.66, -0.05], fit: 1.25, cut: 0, night: 0.25, grow: 1, growFrom: 0, pulse: 0.7, lake: 4.35, lakeFrom: 4.74, plumeKm: 0.5, plume: 0.35, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, from: [0, 4.7, 0],
      name: { es: 'El cráter se hunde', en: 'The crater sinks' },
      text: { es: 'La misma cumbre el 15 de octubre de 2024 {arcticdem}. Quedó un pozo de unos 400 m de ancho y más de 100 de hondo: faltan unos 20 millones de m³ de roca {arcticdem}. Pasa después de cada erupción de la cumbre: el magma baja por el conducto y el piso se cae detrás {zharinov24}.', en: 'The same summit on 15 October 2024 {arcticdem}. A pit about 400 m wide and more than 100 m deep was left: about 20 million m³ of rock are missing {arcticdem}. It happens after every summit eruption: magma drops down the conduit and the floor falls in behind it {zharinov24}.' },
    },
    {
      id: 'flank', kind: 'schematic', cam: [5.6, 4.6, 7.0], target: [3.0, 2.35, 0], fit: 1.25, cut: 0, night: 0.35, grow: 1, pulse: 1, lake: 4.4, plumeKm: 0.9, plume: 0.5, ash: 0.25, fountKm: 0.25, fount: 0.8, swell: 0, flow: 'lava', flowSet: 'flanco', flowKm: 1.4, from: [3.6, 2.87, 0],
      name: { es: '2021: sale por el costado', en: '2021: it comes out of the side' },
      text: { es: 'A veces el magma no llega a la cumbre: abre una grieta y sale por la ladera. En febrero de 2021 lo hizo a unos 2.800 m de altura {zharinov24}. La lava avanzó unos 1.400 m y se metió en un glaciar {zharinov24}. La boca está medida; la grieta de adentro es un dibujo.', en: 'Sometimes magma does not reach the summit: it opens a crack and comes out of the slope. In February 2021 it did so at about 2,800 m {zharinov24}. The lava advanced about 1,400 m and ran into a glacier {zharinov24}. The vent is measured; the crack inside is a drawing.' },
    },
    {
      id: 'mud', kind: 'schematic', cam: [4.8, 8.6, 16.6], target: [3.9, 1.7, 1.6], fit: 1.3, cut: 8, night: 0.15, grow: 1, pulse: 0.4, lake: 4.4, plumeKm: 0.7, plume: 0.4, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, flow: 'mud', flowSet: 'lluvia', from: [0, 4.7, 0],
      name: { es: 'Lava y hielo hacen barro', en: 'Lava and ice make mud' },
      text: { es: 'Cuando la lava toca un glaciar, lo derrite de golpe. El agua arrastra ceniza y piedras y baja como barro. En noviembre de 2023 bajó por los ríos Krutenkaia y Kirgurich, y rompió caminos {manevich24}. El recorrido sale de la forma del terreno. No es un mapa de peligro.', en: 'When lava touches a glacier, it melts it all at once. The water picks up ash and stones and runs down as mud. In November 2023 it came down the Krutenkaya and Kirgurich rivers and broke roads {manevich24}. The route comes from the shape of the terrain. This is not a hazard map.' },
    },
  ],
  marks: [
    { at: [0, 4.8, 0], side: 'r', kind: 'measured', stages: [0, 1], text: { es: 'Cráter', en: 'Crater' } },
    { at: [-2.35, 4.45, -4.75], side: 'l', kind: 'measured', stages: [0], text: { es: 'Kamen', en: 'Kamen' } },
    { at: [-6.6, 2.85, -7.1], side: 'l', kind: 'measured', stages: [0], text: { es: 'Bezimianni', en: 'Bezymianny' } },
    { at: [3.6, 2.9, 0], side: 'r', kind: 'measured', stages: [0, 5], text: { es: 'Boca de 2021', en: '2021 vent' } },
    { at: [3.6, -26.4, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito: de 25 a 30 km', en: 'Reservoir: 25 to 30 km' } },
    { at: [0.25, -12, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Conducto', en: 'Conduit' } },
    { at: [0.16, 4.79, 0.02], side: 'r', kind: 'measured', stages: [2], text: { es: 'Cráter lleno', en: 'Full crater' } },
    { at: [0.1, 4.67, 0.02], side: 'r', kind: 'measured', stages: [4], text: { es: 'Piso hundido', en: 'Sunken floor' } },
    { at: [6.1, 2.42, 0.6], side: 'r', kind: 'measured', stages: [6], text: { es: 'Glaciar Erman', en: 'Erman Glacier' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve. La montaña, medida desde satélite el 30 de marzo de 2023, y la cumbre también el 15 de octubre de 2024 (ArcticDEM). Más afuera, Copernicus DEM, con datos de 2010 a 2014. Después el cráter siguió cambiando: hubo erupciones en 2025 y 2026. La foto es del 24 de julio de 2026 (Sentinel-2). Las nubes de atrás se taparon con otros tres días y, donde ninguno estaba despejado, con el suelo de al lado.', en: 'The terrain. The mountain, measured from satellite on 30 March 2023, and the summit also on 15 October 2024 (ArcticDEM). Further out, Copernicus DEM, with data from 2010 to 2014. The crater has kept changing since: there were eruptions in 2025 and 2026. The photo is from 24 July 2026 (Sentinel-2). The clouds at the back were patched from three other days and, where none was clear, with nearby ground.' } },
    { kind: 'inferred', text: { es: 'El depósito, su profundidad y el conducto casi vertical: se deducen de los sismos.', en: 'The reservoir, its depth and the almost vertical conduit: deduced from earthquakes.' } },
    { kind: 'schematic', text: { es: 'La forma del depósito, las capas de roca, las nubes de ceniza y los caminos de la lava y el barro. La grieta de 2021 se ve encendida en todas las etapas, pero esa lava ya se enfrió.', en: 'The shape of the reservoir, the rock layers, the ash clouds and the routes of lava and mud. The 2021 crack glows in every stage, but that lava has already cooled.' } },
  ],
  sections: [
    {
      id: 'now', h: { es: 'Cómo está ahora', en: 'How it is now' },
      p: [
        { es: 'Su última erupción empezó el 15 de agosto de 2026 {iz26}. A los pocos días se cayó una parte de la pared del cráter. La lava tapó el hueco en una noche {mir26}.', en: 'Its latest eruption began on 15 August 2026 {iz26}. A few days later part of the crater wall fell. Lava filled the gap in one night {mir26}.' },
        { es: 'El 17 de diciembre de 2026 estaba en calma, con aviso verde para la aviación {kvert26}. Eso puede cambiar rápido: el aviso lo da el KVERT, el servicio ruso que vigila estos volcanes.', en: 'On 17 December 2026 it was calm, with a green alert for aviation {kvert26}. That can change quickly: the alert is issued by KVERT, the Russian service that watches these volcanoes.' },
      ],
    },
    {
      id: 'height', h: { es: 'Hasta dónde llega la ceniza', en: 'How high the ash goes' },
      p: [
        { es: 'El peligro que más lejos llega es la ceniza. Los aviones de pasajeros vuelan a unos 10 km de altura, y el volcán la pasó varias veces {girina25}.', en: 'The hazard that travels furthest is the ash. Passenger planes fly at about 10 km, and the volcano has gone past that several times {girina25}.' },
        { es: 'El barro llega a los caminos. El 1 y 2 de noviembre de 2023 cortaron más de 30 km de la ruta que va a Kliuchí, el pueblo de al lado, y se declaró la emergencia {manevich24}.', en: 'The mud reaches the roads. On 1 and 2 November 2023 more than 30 km of the road to Klyuchi, the nearby village, was closed and an emergency was declared {manevich24}.' },
      ],
      charts: [{
        title: { es: 'Altura de la ceniza en las erupciones más fuertes', en: 'Ash height in the strongest eruptions' }, domain: [0, 18],
        note: { es: 'Kilómetros sobre el mar. El cráter está a casi 5. En negrita, la de 2023.', en: 'Kilometres above sea level. The crater is at almost 5. In bold, the 2023 one.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 5, text: { es: '5', en: '5' } }, { at: 10, text: { es: '10', en: '10' } }, { at: 15, text: { es: '15', en: '15' } }],
        rows: [
          { name: { es: '1944 {girina25}', en: '1944 {girina25}' }, from: 0, to: 15, value: { es: '15', en: '15' } },
          { name: { es: '1984 {girina25}', en: '1984 {girina25}' }, from: 0, to: 15, value: { es: '15', en: '15' } },
          { name: { es: '1994 {girina25}', en: '1994 {girina25}' }, from: 0, to: 13, value: { es: '13', en: '13' } },
          { name: { es: '2013 {girina25}', en: '2013 {girina25}' }, from: 0, to: 12, value: { es: '12', en: '12' } },
          { name: { es: '2023 {girina25}', en: '2023 {girina25}' }, from: 0, to: 14, value: { es: '14', en: '14' }, strong: true },
          { name: { es: '2025 {girina26}', en: '2025 {girina26}' }, from: 0, to: 12, value: { es: '12', en: '12' } },
        ],
      }],
    },
    {
      id: 'quake', h: { es: '¿Lo despertó el terremoto de 2025?', en: 'Did the 2025 earthquake wake it up?' },
      p: [
        { es: 'El 30 de julio de 2025 hubo un terremoto de magnitud 8,8 en Kamchatka, y muchos medios contaron que el volcán entró en erupción horas después {livescience25}.', en: 'On 30 July 2025 there was a magnitude 8.8 earthquake in Kamchatka, and many media outlets said the volcano erupted hours later {livescience25}.' },
        { es: 'Pero la erupción ya había empezado el 20 de abril, tres meses antes {girina26}. Lo que sí pasó después fue la parte más fuerte, del 6 al 12 de agosto {girina26}. Que una cosa venga después de la otra no alcanza para decir que la causó.', en: 'But the eruption had already begun on 20 April, three months earlier {girina26}. What did come afterwards was the strongest part, from 6 to 12 August {girina26}. One thing coming after another is not enough to say it was the cause.' },
      ],
    },
    {
      id: 'warning', h: { es: 'El aviso viene de abajo', en: 'The warning comes from below' },
      p: [
        { es: 'Antes de algunas erupciones tiembla primero lo más hondo. En noviembre de 2015 hubo muchos sismos chicos a unos 30 km. En enero el volcán se reactivó y en abril de 2016 hizo erupción {shapiro26}.', en: 'Before some eruptions the deepest part shakes first. In November 2015 there were many small earthquakes about 30 km down. In January the volcano reawakened and in April 2016 it erupted {shapiro26}.' },
        { es: 'La señal puede subir por el conducto muy rápido, a entre 3 y 10 km por hora {journeau22}. No es el magma el que corre así: es la presión, que pasa de un tramo al otro {journeau22}. Igual no siempre avisa: las salidas laterales de 2016 y 2021 no tuvieron estos sismos antes {zharinov24}.', en: 'The signal can rise through the conduit very fast, at 3 to 10 km per hour {journeau22}. It is not the magma that moves like that: it is the pressure, passed from one section to the next {journeau22}. Still, it does not always give warning: the side eruptions of 2016 and 2021 had no such earthquakes beforehand {zharinov24}.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1697', en: '1697' }, what: { es: 'La primera erupción de la que hay noticias {girina25}.', en: 'The first eruption on record {girina25}.' } },
    { date: { es: 'Diciembre de 1944', en: 'December 1944' }, what: { es: 'La ceniza sube a 15 km {girina25}.', en: 'The ash rises to 15 km {girina25}.' } },
    { date: { es: 'Septiembre y octubre de 1994', en: 'September and October 1994' }, what: { es: 'Una de las más fuertes. Al terminar, el cráter se hunde unos 450 m {zharinov24}.', en: 'One of the strongest. When it ends, the crater sinks about 450 m {zharinov24}.' } },
    { date: { es: 'Febrero y marzo de 2021', en: 'February and March 2021' }, what: { es: 'La lava sale por la ladera noroeste, a unos 2.800 m, y toca un glaciar {zharinov24}.', en: 'Lava comes out of the northwest slope, at about 2,800 m, and touches a glacier {zharinov24}.' } },
    { date: { es: 'Junio a noviembre de 2023', en: 'June to November 2023' }, what: { es: 'Dura 137 días. La ceniza llega a 14 km y el barro corta la ruta {manevich24}.', en: 'It lasts 137 days. The ash reaches 14 km and mud cuts the road {manevich24}.' } },
    { date: { es: 'Abril a agosto de 2025', en: 'April to August 2025' }, what: { es: 'Lava y ceniza hasta 12 km {girina26}.', en: 'Lava and ash up to 12 km {girina26}.' } },
    { date: { es: 'Agosto de 2026', en: 'August 2026' }, what: { es: 'Otra erupción de la cumbre. Se cae una parte de la pared del cráter {iz26,mir26}.', en: 'Another summit eruption. Part of the crater wall falls {iz26,mir26}.' } },
  ],
};
