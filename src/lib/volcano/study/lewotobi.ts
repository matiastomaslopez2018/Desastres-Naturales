import type { VolcanoStudyData } from './types';
import { LEWOTOBI_REFS } from './lewotobiRefs';

/*
 * Lewotobi por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: dos volcanes gemelos, y el que explotó de costado una noche de 2024.
 */
export const LEWOTOBI: VolcanoStudyData = {
  num: 264180, dataUrl: '/data/volcano/lewotobi', model: 'lewotobi', imageDate: '2026-09-26', photoFile: 'photo.jpg', refs: LEWOTOBI_REFS,
  intro: { es: 'Lewotobi son dos volcanes pegados, en la isla de Flores, en Indonesia: Laki-laki, “el hombre”, y Perempuan, “la mujer”. El que está en erupción es el hombre. Este bloque de 16 × 16 km muestra el terreno medido por satélite. Está girado para que el corte pase por los dos cráteres: lo mirás desde el nordeste, con Perempuan a la izquierda. La altura y la profundidad no están exageradas.', en: 'Lewotobi is two volcanoes joined together, on the island of Flores, in Indonesia: Laki-laki, “the man”, and Perempuan, “the woman”. The one erupting is the man. This 16 × 16 km block shows the terrain measured by satellite. It is turned so that the cut goes through both craters: you see it from the northeast, with Perempuan on the left. Height and depth are not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [1.2, 4.6, 9.4], target: [-0.9, 0.95, 0], fit: 1.2, cut: 8, night: 0, pulse: 0.2, lake: 1.2, plumeKm: 0.4, plume: 0.3, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, cold: true, from: [0, 1.44, 0],
      name: { es: 'Dos volcanes, uno despierto', en: 'Two volcanoes, one awake' },
      text: { es: 'Laki-laki mide 1.584 m y Perempuan, 1.703 m {andreastuti25}. Los separan unos 2 km. Perempuan es más alta, pero erupcionó por última vez en 1935 {andreastuti25}. Laki-laki lo hace desde 1861 cada uno a treinta años {andreastuti25}. La mancha gris es la ceniza y las rocas que tiró desde fines de 2023.', en: 'Laki-laki is 1,584 m high and Perempuan 1,703 m {andreastuti25}. They stand about 2 km apart. Perempuan is taller, but last erupted in 1935 {andreastuti25}. Laki-laki has been erupting since 1861, every one to thirty years {andreastuti25}. The grey stain is the ash and rocks it has thrown out since late 2023.' },
    },
    {
      id: 'deep', kind: 'inferred', cam: [-1.6, -4.2, 31], target: [-0.3, -6.1, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.8, lake: 1.2, plumeKm: 0.5, plume: 0.3, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0.05, cold: true, from: [0, 1.44, 0],
      name: { es: 'Una columna de magma, no una cámara', en: 'A column of magma, not a chamber' },
      text: { es: 'Los cristales de las rocas de 2024 cuentan a qué profundidad se formaron. No salieron de un solo depósito: hay magma repartido en toda una columna {naen26}. Uno, más oscuro, estaba entre 1 y 14 km. Otro, más claro y espeso, entre 4 y 16 km {naen26}. Este último era un barro de cristales: entre un cuarto y la mitad ya era sólido {naen26}.', en: 'The crystals in the 2024 rocks tell how deep they formed. They did not come from a single reservoir: there is magma spread along a whole column {naen26}. One kind, darker, lay between 1 and 14 km. Another, paler and thicker, between 4 and 16 km {naen26}. The latter was a mush of crystals: between a quarter and a half was already solid {naen26}.' },
    },
    {
      id: 'mix', kind: 'schematic', cam: [0.6, 0.4, 7.2], target: [-0.5, -0.5, 0], fit: 1.2, cut: 0, night: 0.3, pulse: 1, lake: 1.2, plumeKm: 0.5, plume: 0.4, ash: 0.2, fountKm: 0.05, fount: 0, swell: 0.12, cold: true, from: [0, 1.44, 0],
      name: { es: 'Llega magma nuevo y revuelve todo', en: 'New magma arrives and stirs it all' },
      text: { es: 'Muchos cristales están comidos por los bordes y vueltos a crecer. Eso pasa cuando entra magma nuevo, varias veces, y ablanda el que ya estaba casi duro {naen26}. En 2024 los dos salieron juntos: hay piedras con vetas claras y oscuras {naen26}. Según ese estudio, una mezcla así puede hacer que el volcán pase rápido de largar lava a explotar {naen26}.', en: 'Many crystals are eaten away at the edges and grown back. That happens when new magma comes in, several times, and softens the magma that was almost solid {naen26}. In 2024 the two came out together: there are stones with pale and dark bands {naen26}. According to that study, a mix like this can make the volcano switch quickly from pouring out lava to exploding {naen26}.' },
    },
    {
      id: 'blast', kind: 'schematic', cam: [4.6, 3.1, 6.6], target: [0.9, 1.2, 0], fit: 1.2, cut: 8, night: 0.62, pulse: 1, lake: 1.38, plumeKm: 2.4, plume: 1, ash: 0.9, fountKm: 0.7, fount: 1, swell: 0, ashfall: 0.2, flow: 'ash', flowSet: 'lateral', flowKm: 3.2, flowSize: 1, from: [0.36, 1.33, 0],
      name: { es: 'La noche en que explotó de costado', en: 'The night it blew out sideways' },
      text: { es: 'El 3 de noviembre de 2024, a las 23:57, no explotó por arriba. Reventó la parte alta de la ladera noroeste, y el golpe salió hacia ese lado {andreastuti25}. Las rocas al rojo cayeron hasta a 7 km, atravesaron techos y prendieron fuego casas {andreastuti25}. Murieron nueve personas {andreastuti25}. Algunas rocas dejaron pozos de 15 m de ancho {andreastuti25}. Los sismos habían aumentado dos días antes {andreastuti25}.', en: 'On 3 November 2024, at 11:57 pm, it did not explode upwards. The upper part of the northwest slope burst, and the blast went out to that side {andreastuti25}. Red-hot rocks fell as far as 7 km away, went through roofs and set houses on fire {andreastuti25}. Nine people died {andreastuti25}. Some rocks left pits 15 m wide {andreastuti25}. Earthquakes had increased two days earlier {andreastuti25}.' },
    },
    {
      id: 'lava', kind: 'schematic', cam: [6.2, 4.6, -6.0], target: [1.0, 0.95, -0.7], fit: 1.2, cut: 8, night: 0.55, pulse: 1, lake: 1.43, plumeKm: 0.8, plume: 0.5, ash: 0.3, fountKm: 0.12, fount: 0.5, swell: 0, ashfall: 0.3, flow: 'lava', flowSet: 'colada', from: [0, 1.44, 0],
      name: { es: 'Una semana después, lava', en: 'A week later, lava' },
      text: { es: 'El 9 y 10 de noviembre de 2024 salió lava, que bajó por el oeste y por el nordeste {andreastuti25}. Acá mirás el lado oeste. La lengua de lava todavía se ve en la foto de 2026. El cráter quedó de unos 90.000 m², como doce canchas de fútbol, y abierto hacia el norte y el noroeste {andreastuti25}.', en: 'On 9 and 10 November 2024 lava came out and ran down the west and northeast {andreastuti25}. Here you see the west side. The tongue of lava still shows in the 2026 photo. The crater ended up covering about 90,000 m², some twelve football pitches, and open to the north and northwest {andreastuti25}.' },
    },
    {
      id: 'y2025', kind: 'schematic', cam: [5.4, 5.2, 13.0], target: [-0.2, 2.9, 0.6], fit: 1.25, cut: 8, night: 0, pulse: 1, lake: 1.43, plumeKm: 6.5, plume: 1, ash: 1, fountKm: 0.3, fount: 0.6, swell: 0, ashfall: 0.45, bolts: true, flow: 'ash', flowSet: 'nube', flowKm: 5, from: [0, 1.44, 0],
      name: { es: '7 de julio de 2025: 18 km de ceniza', en: '7 July 2025: 18 km of ash' },
      text: { es: 'Un dron ya había mostrado el cráter lleno de lava {badan25}. A las 11:05 la ceniza subió 18 km y las nubes ardientes bajaron hasta 5 km, hacia el norte y el nordeste {badan25}. La columna no entra en el dibujo: para verla entera, imaginala casi tres veces más alta.', en: 'A drone had already shown the crater full of lava {badan25}. At 11:05 am the ash rose 18 km and searing clouds ran up to 5 km to the north and northeast {badan25}. The column does not fit in the drawing: to see all of it, imagine it almost three times taller.' },
    },
    {
      id: 'rain', kind: 'schematic', cam: [-3.6, 5.6, 11.4], target: [-0.2, 0.6, 1.6], fit: 1.2, cut: 8, night: 0.25, pulse: 0.2, lake: 1.2, plumeKm: 0.5, plume: 0.25, ash: 0.1, fountKm: 0.05, fount: 0, swell: 0, ashfall: 0.3, cold: true, flow: 'mud', flowSet: 'lluvia', from: [0, 1.44, 0],
      name: { es: 'Ahora el riesgo es la lluvia', en: 'Now the risk is the rain' },
      text: { es: 'Las laderas quedaron tapadas de ceniza suelta. Si llueve fuerte en la cima, esa ceniza baja hecha barro. En diciembre de 2026 el servicio volcanológico seguía avisando a ocho pueblos {antara26}. Los caminos salen de la forma del terreno. No es un mapa de peligro.', en: 'The slopes are covered in loose ash. If it rains hard on the summit, that ash comes down as mud. In December 2026 the volcano service was still warning eight villages {antara26}. The routes come from the shape of the terrain. This is not a hazard map.' },
    },
  ],
  marks: [
    { at: [0, 1.48, 0], side: 'r', kind: 'measured', stages: [0, 1, 4, 5], text: { es: 'Laki-laki, “el hombre”', en: 'Laki-laki, “the man”' } },
    { at: [-2.17, 1.62, 0], side: 'l', kind: 'measured', stages: [0, 1, 5], text: { es: 'Perempuan, “la mujer”', en: 'Perempuan, “the woman”' } },
    { at: [1.1, -3.6, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Magma oscuro: 1 a 14 km', en: 'Dark magma: 1 to 14 km' } },
    { at: [-1.6, -8.6, 0.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Barro de cristales: 4 a 16 km', en: 'Crystal mush: 4 to 16 km' } },
    { at: [-2.4, -0.9, 0.1], side: 'l', kind: 'inferred', stages: [2], text: { es: '¿Magma o agua a presión?', en: 'Magma or water under pressure?' } },
    { at: [0.35, -0.6, 0.1], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Entra magma nuevo', en: 'New magma comes in' } },
    { at: [0.42, 1.3, 0.02], side: 'r', kind: 'measured', stages: [3], text: { es: 'Reventó la ladera noroeste', en: 'The northwest slope burst' } },
    { at: [2.1, 0.62, -1.7], side: 'r', kind: 'measured', stages: [4], text: { es: 'Lava de noviembre de 2024', en: 'Lava from November 2024' } },
    { at: [-0.8, 0.3, 4.0], side: 'r', kind: 'measured', stages: [6], text: { es: 'Ceniza y rocas sueltas', en: 'Loose ash and rocks' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve en tierra (Copernicus DEM, 30 m) y en el fondo del mar (GMRT), y la foto (Sentinel-2, 26 de septiembre de 2026).', en: 'The terrain on land (Copernicus DEM, 30 m) and on the sea floor (GMRT), and the photo (Sentinel-2, 26 September 2026).' } },
    { kind: 'inferred', text: { es: 'A qué profundidad estaba cada magma, calculado con los cristales. El depósito bajo Perempuan es una de las dos explicaciones posibles de que el suelo suba.', en: 'How deep each magma was, worked out from the crystals. The reservoir under Perempuan is one of two possible explanations for the ground rising.' } },
    { kind: 'schematic', text: { es: 'El cráter de 2024, tallado con la forma de la foto porque el relieve es anterior. También la forma del magma, las capas de roca, las nubes y los caminos del barro.', en: 'The 2024 crater, carved to match the photo because the terrain data is older. Also the shape of the magma, the rock layers, the clouds and the mud routes.' } },
  ],
  sections: [
    {
      id: 'twins', h: { es: 'Ella se infla, él se hunde', en: 'She swells, he sinks' },
      p: [
        { es: 'Con radar desde satélites midieron el suelo entre 2017 y 2024. Perempuan, la dormida, se inflaba más de un centímetro por año {zorn26}. Puede ser magma que entra o agua caliente a presión: con esos datos no se puede distinguir {zorn26}.', en: 'With radar from satellites, scientists measured the ground between 2017 and 2024. Perempuan, the sleeping one, was swelling by more than a centimetre a year {zorn26}. It may be magma coming in or hot water under pressure: those data cannot tell them apart {zorn26}.' },
        { es: 'Laki-laki hacía lo contrario: bajaba y se corría hacia el oeste, casi todo el cerro junto {zorn26}. Los autores creen que se desliza sobre una falla profunda, y que por eso algún día podría derrumbarse un pedazo grande {zorn26}. No dicen cuándo, ni que sea inminente.', en: 'Laki-laki was doing the opposite: it was sinking and moving west, almost the whole mountain together {zorn26}. The authors think it is sliding on a deep fault, and that a large piece could therefore collapse one day {zorn26}. They do not say when, or that it is about to happen.' },
      ],
    },
    {
      id: 'change', h: { es: 'Un volcán que cambió de carácter', en: 'A volcano that changed character' },
      p: [
        { es: 'Durante mucho tiempo hizo domos y ríos de lava. Desde 1990 es más explosivo {andreastuti25}. La explosión de costado de 2024 fue algo nuevo, y obligó a rehacer el mapa de peligro: la zona más peligrosa pasó de 2 a 4 km de radio {andreastuti25}.', en: 'For a long time it made domes and rivers of lava. Since 1990 it has been more explosive {andreastuti25}. The sideways explosion of 2024 was something new, and forced the hazard map to be redrawn: the most dangerous zone went from a radius of 2 km to 4 km {andreastuti25}.' },
      ],
      charts: [{
        title: { es: 'Lewotobi desde 1861', en: 'Lewotobi since 1861' }, domain: [1850, 2027],
        note: { es: 'Los puntos son erupciones que dejaron muertos. Las barras, épocas.', en: 'The dots are eruptions that killed people. The bars are periods.' },
        ticks: [{ at: 1860, text: { es: '1860', en: '1860' } }, { at: 1900, text: { es: '1900', en: '1900' } }, { at: 1950, text: { es: '1950', en: '1950' } }, { at: 2000, text: { es: '2000', en: '2000' } }],
        rows: [
          { name: { es: 'Muertos en 1869 {andreastuti25}', en: 'Deaths in 1869 {andreastuti25}' }, from: 1869, value: { es: '1869', en: '1869' } },
          { name: { es: 'Muertos en 1907 {andreastuti25}', en: 'Deaths in 1907 {andreastuti25}' }, from: 1907, value: { es: '1907', en: '1907' } },
          { name: { es: 'Domo y después lava {andreastuti25}', en: 'Dome and then lava {andreastuti25}' }, from: 1932, to: 1990, value: { es: '1932 a 1990', en: '1932 to 1990' } },
          { name: { es: 'Más explosivo {andreastuti25}', en: 'More explosive {andreastuti25}' }, from: 1990, to: 2026.9, value: { es: 'desde 1990', en: 'since 1990' } },
          { name: { es: 'Explosión de costado {andreastuti25}', en: 'Sideways explosion {andreastuti25}' }, from: 2024.84, value: { es: 'noviembre de 2024', en: 'November 2024' }, strong: true },
        ],
      }],
    },
    {
      id: 'warning', h: { es: '¿Avisó?', en: 'Did it give a warning?' },
      p: [
        { es: 'En parte. En 2024 los sismos subieron dos días antes {andreastuti25}. En marzo de 2025 hubo 202 sismos profundos el mismo día de la explosión, con una columna de 8 km {andreastuti25}. Lo difícil no es solo saber cuándo, sino hacia dónde: la explosión de costado de 2024 era algo que no se le conocía a este volcán {andreastuti25}.', en: 'Partly. In 2024 earthquakes increased two days before {andreastuti25}. In March 2025 there were 202 deep earthquakes on the very day of the explosion, which sent up an 8 km column {andreastuti25}. The hard part is not only knowing when, but which way: in 2024 the sideways blast was not a style known at this volcano {andreastuti25}.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'El 2026 fue muy movido. Empezó con la alerta máxima, después de 122 sismos profundos en un día {tvri26}. A fines de agosto ya se contaban 778 erupciones en el año, de todos los tamaños {tech26}.', en: '2026 was very busy. It began at the highest alert, after 122 deep earthquakes in one day {tvri26}. By late August, 778 eruptions had been counted that year, of all sizes {tech26}.' },
        { es: 'En la segunda mitad de noviembre se calmó: hubo 29 sismos profundos, contra 54 en la quincena anterior {antara26}. La alerta bajó a 2, de 4, y no se puede entrar a menos de 4 km. El servicio volcanológico aclara que todavía puede haber erupciones {antara26}.', en: 'In the second half of November it calmed down: there were 29 deep earthquakes, against 54 in the previous fortnight {antara26}. The alert is at 2 out of 4, and nobody may go within 4 km. The volcano service makes clear that eruptions are still possible {antara26}.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1861', en: '1861' }, what: { es: 'Primera erupción de la lista del servicio indonesio {andreastuti25}.', en: 'First eruption on the Indonesian service’s list {andreastuti25}.' } },
    { date: { es: '1932', en: '1932' }, what: { es: 'Crece un domo, y después bajan nubes ardientes {andreastuti25}.', en: 'A dome grows, and then searing clouds run down {andreastuti25}.' } },
    { date: { es: '23 de diciembre de 2023', en: '23 December 2023' }, what: { es: 'Despierta después de veinte años {andreastuti25}.', en: 'It wakes after twenty years {andreastuti25}.' } },
    { date: { es: '3 de noviembre de 2024', en: '3 November 2024' }, what: { es: 'Explosión de costado: mueren nueve personas {andreastuti25}.', en: 'Sideways explosion: nine people die {andreastuti25}.' } },
    { date: { es: '20 de marzo de 2025', en: '20 March 2025' }, what: { es: 'Columna de 8 km y tres heridos {andreastuti25}.', en: 'An 8 km column and three people injured {andreastuti25}.' } },
    { date: { es: '7 de julio de 2025', en: '7 July 2025' }, what: { es: 'Columna de 18 km, con nubes ardientes de 5 km {badan25}.', en: 'An 18 km column, with searing clouds reaching 5 km {badan25}.' } },
  ],
};
