import type { VolcanoStudyData } from './types';
import { KANLAON_REFS } from './kanlaonRefs';

/*
 * Kanlaon por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un cráter que se tapa y revienta. Escrito el 23 de diciembre de 2026, con alerta 3: lo que cambia día a día va con fecha.
 */
export const KANLAON: VolcanoStudyData = {
  num: 272020, dataUrl: '/data/volcano/kanlaon', model: 'kanlaon', imageDate: '2026-11-09', photoFile: 'photo.jpg', refs: KANLAON_REFS,
  intro: { es: 'El Kanlaon está en la isla de Negros, en el centro de Filipinas. El 22 de diciembre de 2026 subió a alerta 3: el servicio filipino PHIVOLCS avisó que puede venir una erupción más fuerte y pidió evacuar. Esto se escribió el 23 de diciembre y no se actualiza solo. Si estás cerca, seguí los avisos del PHIVOLCS. El bloque mide 16 × 16 km y está girado: lo mirás desde el oeste, con el norte a la izquierda. La altura y la profundidad no están exageradas.', en: 'Kanlaon is on the island of Negros, in the central Philippines. On 22 December 2026 it went up to alert level 3: the Philippine service PHIVOLCS warned that a stronger eruption may come and asked people to evacuate. This was written on 23 December and does not update itself. If you are nearby, follow the notices from PHIVOLCS. The block is 16 × 16 km and is turned: you look from the west, with north on the left. Height and depth are not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [2.0, 6.0, 10.4], target: [-0.8, 1.2, 0], fit: 1.2, cut: 8, night: 0, pulse: 0.3, lake: 2.1, plumeKm: 0.7, plume: 0.5, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, cold: true, from: [0.05, 2.44, 0.05],
      name: { es: 'Un cráter activo y una fila de cráteres viejos', en: 'One active crater and a row of old ones' },
      text: { es: 'El cráter que está activo es el pozo redondo de la punta sur. Hacia el norte sigue una cresta de 5 km con otros cráteres y grietas, más viejos {neri13}. O sea que la actividad se fue corriendo hacia el sur {neri13}. Lo gris y marrón alrededor es ceniza y roca suelta de las últimas explosiones.', en: 'The active crater is the round pit at the southern end. To the north runs a 5 km ridge with other, older craters and cracks {neri13}. So activity has been moving south {neri13}. The grey and brown around it is ash and loose rock from the latest explosions.' },
    },
    {
      id: 'inside', kind: 'inferred', cam: [1.2, -2.4, 25], target: [-0.2, -3.7, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.8, lake: 2.1, plumeKm: 0.7, plume: 0.5, ash: 0.2, fountKm: 0.05, fount: 0, swell: 0, cold: true, from: [0.05, 2.44, 0.05],
      name: { es: 'El magma viene de muy abajo', en: 'The magma comes from far below' },
      text: { es: 'En 2017 y 2018 se detectaron temblores lentos entre 23 y 36 km de profundidad, mucho más abajo que este dibujo. Los atribuyen a la presión del magma {sevilla20}. En junio de 2020 hubo otros a 6 y 10 km, bajo el lado noroeste, como si el magma se abriera paso {clarito25}. El depósito está dibujado a esa altura. Su forma y su tamaño no se conocen.', en: 'In 2017 and 2018 slow tremors were detected 23 to 36 km deep, far below this drawing. They are put down to magma pressure {sevilla20}. In June 2020 there were others at 6 to 10 km, under the northwest side, as if magma were forcing its way in {clarito25}. The reservoir is drawn at that level. Its shape and size are not known.' },
    },
    {
      id: 'plug', kind: 'schematic', cam: [0.9, 2.3, 5.2], target: [0.1, 1.75, 0], fit: 1.2, cut: 0, night: 0.25, pulse: 1, lake: 1.75, plumeKm: 0.25, plume: 0.15, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, cold: true, from: [0.05, 2.44, 0.05],
      name: { es: 'El cráter se tapa', en: 'The crater gets blocked' },
      text: { es: 'A veces la mala señal es que salga menos gas. Antes de la explosión del 13 de diciembre de 2026, el gas había bajado. Para el director del PHIVOLCS, el camino se había tapado bajo el cráter {times26}. Algo parecido pasó el 9 de diciembre de 2024: ese día salía menos gas y casi no hubo sismos de aviso {phivolcs24}.', en: 'Sometimes the bad sign is that less gas comes out. Before the explosion of 13 December 2026, gas had dropped. According to the head of PHIVOLCS, the path under the crater had become blocked {times26}. Something similar happened on 9 December 2024: that day less gas was coming out and there were almost no warning earthquakes {phivolcs24}.' },
    },
    {
      id: 'blast', kind: 'schematic', cam: [10.4, 6.6, -8.6], target: [1.6, 2.7, -0.7], fit: 1.25, cut: 8, night: 0, pulse: 1, lake: 2.35, plumeKm: 4.0, plume: 1, ash: 1, fountKm: 0.3, fount: 0.6, swell: 0, ashfall: 0.4, bolts: true, flow: 'ash', flowSet: 'sur', flowKm: 3.4, flowSize: 0.8, from: [0.05, 2.44, 0.05],
      name: { es: 'Y revienta: 9 de diciembre de 2024', en: 'And it bursts: 9 December 2024' },
      text: { es: 'La explosión duró menos de cuatro minutos. La ceniza subió 4 km y varias nubes ardientes bajaron por el sudeste, hasta unos 3,4 km del cráter {phivolcs24}. El estampido se sintió a 30 km a la redonda {phivolcs24}. Acá lo mirás desde el sudeste, con el norte hacia el fondo.', en: 'The explosion lasted less than four minutes. The ash rose 4 km and several searing clouds ran down the southeast, as far as about 3.4 km from the crater {phivolcs24}. The bang was felt for 30 km around {phivolcs24}. Here you see it from the southeast, with north towards the back.' },
    },
    {
      id: 'swarm', kind: 'schematic', cam: [1.4, 0.6, 9.4], target: [0.1, 0.55, 0], fit: 1.15, cut: 0, night: 0.45, pulse: 1, lake: 1.9, plumeKm: 0.5, plume: 0.35, ash: 0.1, fountKm: 0.05, fount: 0, swell: 0.6, cold: true, from: [0.05, 2.44, 0.05],
      name: { es: 'Diciembre de 2026: la roca se rompe', en: 'December 2026: the rock is breaking' },
      text: { es: 'La noche del 22 de diciembre empezó una seguidilla de temblores, los más fuertes de magnitud 4,3 {gma26}. Al mediodía siguiente ya eran más de 200, y mucha gente durmió afuera {mangaluz26}. El PHIVOLCS lo toma como señal de una posible erupción con magma {gma26}. El magma que sube está dibujado: nadie midió todavía dónde está.', en: 'On the night of 22 December a run of tremors began, the strongest of magnitude 4.3 {gma26}. By noon the next day there had been more than 200, and many people slept outdoors {mangaluz26}. PHIVOLCS takes it as a sign of a possible eruption with magma {gma26}. The rising magma is a drawing: nobody has measured where it is yet.' },
    },
    {
      id: 'rain', kind: 'schematic', cam: [7.4, 7.6, 11.6], target: [0.8, 0.7, 0.9], fit: 1.2, cut: 8, night: 0.25, pulse: 0.2, lake: 2.1, plumeKm: 0.5, plume: 0.3, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, ashfall: 0.25, cold: true, flow: 'mud', flowSet: 'lluvia', from: [0.05, 2.44, 0.05],
      name: { es: 'La lluvia baja la ceniza hecha barro', en: 'Rain brings the ash down as mud' },
      text: { es: 'Una lluvia fuerte arrastra la ceniza suelta por los ríos, y el barro puede llegar a los pueblos. Puede pasar aunque el volcán esté quieto, y durante varios años después de una erupción {neri13}. Los caminos salen de la forma del terreno. No es un mapa de peligro.', en: 'Heavy rain washes the loose ash down the rivers, and the mud can reach the villages. It can happen even when the volcano is quiet, and for several years after an eruption {neri13}. The routes come from the shape of the terrain. This is not a hazard map.' },
    },
  ],
  marks: [
    { at: [0.05, 2.46, 0.05], side: 'r', kind: 'measured', stages: [0, 1, 3, 4], text: { es: 'Cráter activo', en: 'Active crater' } },
    { at: [-2.6, 1.9, 0.1], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cráteres viejos', en: 'Old craters' } },
    { at: [1.55, -6.4, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Sismos de 2020: de 6 a 10 km', en: '2020 quakes: 6 to 10 km' } },
    { at: [1.6, 0.42, 0.1], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Volcán viejo, derrumbado', en: 'Old volcano, collapsed' } },
    { at: [0.12, 2.2, 0.06], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Tapón de roca', en: 'Rock plug' } },
    { at: [0.1, 1.6, 0.06], side: 'l', kind: 'schematic', stages: [2], text: { es: 'Gas atrapado', en: 'Trapped gas' } },
    { at: [4.9, 0.43, -5.4], side: 'r', kind: 'measured', stages: [3], text: { es: 'Masulog', en: 'Masulog' } },
    { at: [0.4, 0.2, 0.1], side: 'r', kind: 'schematic', stages: [4], text: { es: 'Magma que sube', en: 'Rising magma' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m, con datos de 2010 a 2014, así que el cráter de hoy puede ser distinto) y la foto, del 9 de noviembre de 2026 (Sentinel-2), con las nubes tapadas con otros cinco días.', en: 'The terrain (Copernicus DEM, 30 m, with data from 2010 to 2014, so today’s crater may differ) and the photo, from 9 November 2026 (Sentinel-2), with the clouds patched from five other days.' } },
    { kind: 'inferred', text: { es: 'Que hay magma bajo el volcán y más o menos a qué profundidad: se deduce de los sismos.', en: 'That there is magma under the volcano, and roughly how deep: this is deduced from the earthquakes.' } },
    { kind: 'schematic', text: { es: 'La forma de los depósitos, los conductos, el tapón y las capas de roca. También las nubes de ceniza y los caminos del barro.', en: 'The shape of the reservoirs, the conduits, the plug and the rock layers. Also the ash clouds and the mud routes.' } },
  ],
  sections: [
    {
      id: 'reach', h: { es: '¿Por qué evacúan a 6 kilómetros?', en: 'Why evacuate to 6 kilometres?' },
      p: [
        { es: 'A menos de 4 km del cráter nunca se puede vivir ni entrar. Con la alerta 3 de diciembre de 2026, el PHIVOLCS pidió evacuar hasta los 6 km, por la lava, las rocas y las nubes ardientes {gma26}. La nube de 2024 no pasó los 4 km {phivolcs24}.', en: 'Nobody may ever live or go within 4 km of the crater. With alert level 3 in December 2026, PHIVOLCS asked for evacuation out to 6 km, because of lava, rocks and searing clouds {gma26}. The 2024 cloud did not go beyond 4 km {phivolcs24}.' },
        { es: 'Pero en el pasado hubo erupciones más grandes. En el mapa de peligro, las nubes ardientes más largas llegan a 10 o 12 km por la mitad sur {neri13}. Por eso también piden que los pueblos más lejanos estén listos {gma26}.', en: 'But there were bigger eruptions in the past. On the hazard map, the longest searing clouds reach 10 to 12 km across the southern half {neri13}. That is why villages further out are also asked to be ready {gma26}.' },
      ],
      charts: [{
        title: { es: 'Distancias desde el cráter', en: 'Distances from the crater' }, domain: [0, 16],
        note: { es: 'Kilómetros. En negrita, lo que piden evacuar al 23 de diciembre de 2026.', en: 'Kilometres. In bold, the evacuation request as of 23 December 2026.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 4, text: { es: '4', en: '4' } }, { at: 8, text: { es: '8', en: '8' } }, { at: 12, text: { es: '12', en: '12' } }],
        rows: [
          { name: { es: 'Nube ardiente de 2024 {phivolcs24}', en: '2024 searing cloud {phivolcs24}' }, from: 0, to: 3.4, value: { es: '3,4', en: '3.4' } },
          { name: { es: 'Zona prohibida siempre {phivolcs24}', en: 'Always off limits {phivolcs24}' }, from: 0, to: 4, value: { es: '4', en: '4' } },
          { name: { es: 'Evacuación con alerta 3 {gma26}', en: 'Evacuation at alert level 3 {gma26}' }, from: 0, to: 6, value: { es: '6', en: '6' }, strong: true },
          { name: { es: 'Nubes ardientes más largas del mapa {neri13}', en: 'Longest searing clouds on the map {neri13}' }, from: 0, to: 12, value: { es: '10 a 12', en: '10 to 12' } },
        ],
      }],
    },
    {
      id: 'steam', h: { es: 'Vapor o magma: por qué importa', en: 'Steam or magma: why it matters' },
      p: [
        { es: 'Desde 1866, casi todas sus erupciones fueron de vapor: el agua del subsuelo se calienta, hierve de golpe y revienta la roca. La excepción fue la de 1902, que tiró lava {gma24}. Todavía a fines de 2024, las 23 muestras de ceniza que miraron al microscopio eran solo roca vieja molida {phivolcs24}.', en: 'Since 1866, almost all its eruptions were steam-driven: underground water heats up, boils all at once and bursts the rock. The exception was 1902, which threw out lava {gma24}. Even in late 2024, the 23 ash samples checked under the microscope were nothing but old crushed rock {phivolcs24}.' },
        { es: 'Las de vapor son más chicas, pero no avisan. El 10 de agosto de 1996 una sorprendió a unos andinistas en la cima y mató a tres {gvn96}. Si llega magma nuevo, la erupción puede ser más larga y más fuerte. Eso es lo que hoy preocupa.', en: 'Steam eruptions are smaller, but give no warning. On 10 August 1996 one caught hikers at the summit and killed three {gvn96}. If new magma arrives, the eruption can be longer and stronger. That is today’s concern.' },
      ],
    },
    {
      id: 'collapse', h: { es: 'El día que se cayó media montaña', en: 'The day half the mountain fell' },
      p: [
        { es: 'Hace menos de 400.000 años, el Kanlaon de entonces se derrumbó hacia el sudoeste. Los escombros recorrieron 33 km y taparon más de 300 km² {neri13}. El volcán de hoy creció encima del hueco.', en: 'Less than 400,000 years ago, the Kanlaon of that time collapsed towards the southwest. The debris travelled 33 km and covered more than 300 km² {neri13}. Today’s volcano grew on top of the gap.' },
        { es: 'Los autores creen que es muy improbable que se repita sin señales previas, como grietas grandes en la montaña {neri13}.', en: 'The authors think it very unlikely to happen again without earlier signs, such as large cracks in the mountain {neri13}.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1902', en: '1902' }, what: { es: 'Tira lava. Es la única erupción histórica con magma confirmado antes de 2024 {gma24}.', en: 'It throws out lava. It is the only historical eruption before 2024 with confirmed magma {gma24}.' } },
    { date: { es: '10 de agosto de 1996', en: '10 August 1996' }, what: { es: 'Una explosión de vapor mata a tres andinistas en la cima {gvn96}.', en: 'A steam explosion kills three hikers at the summit {gvn96}.' } },
    { date: { es: '3 de junio de 2024', en: '3 June 2024' }, what: { es: 'Seis minutos de explosión y ceniza a 5 km de alto {gma24}. Empieza la etapa actual.', en: 'A six-minute explosion with ash 5 km high {gma24}. The current phase begins.' } },
    { date: { es: '9 de diciembre de 2024', en: '9 December 2024' }, what: { es: 'Nubes ardientes de hasta 3,4 km y ceniza a 4 km de alto {phivolcs24}.', en: 'Searing clouds up to 3.4 km long and ash 4 km high {phivolcs24}.' } },
    { date: { es: '13 de diciembre de 2026', en: '13 December 2026' }, what: { es: 'Dos explosiones seguidas: ceniza a 3 km de alto y sobre 24 comunidades {times26}.', en: 'Two explosions in a row: ash 3 km high, falling on 24 communities {times26}.' } },
    { date: { es: '22 de diciembre de 2026', en: '22 December 2026' }, what: { es: 'Sin erupción todavía. Más de 200 temblores {mangaluz26} y alerta 3 {gma26}.', en: 'No eruption yet. More than 200 tremors {mangaluz26} and alert level 3 {gma26}.' } },
  ],
};
