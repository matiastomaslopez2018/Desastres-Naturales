import type { VolcanoStudyData } from './types';
import { IBU_REFS } from './ibuRefs';

/*
 * Ibu por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un cráter que se está llenando de lava desde 1998 y qué puede pasar cuando ya no entre más.
 */
export const IBU: VolcanoStudyData = {
  num: 268030, dataUrl: '/data/volcano/ibu', model: 'ibu', imageDate: '2026-08-27', photoFile: 'photo.jpg', refs: IBU_REFS,
  intro: { es: 'El Ibu está en la isla de Halmahera, en Indonesia. Desde 1998 su cráter se llena de lava espesa, y ya rebalsa hacia el norte. Este bloque de 16 × 16 km está girado para que se vea ese costado: lo mirás desde el este, con el norte a la derecha. La altura y la profundidad no están exageradas.', en: 'Ibu is on the island of Halmahera, in Indonesia. Since 1998 its crater has been filling with thick lava, which now spills over to the north. This 16 × 16 km block is turned so you can see that side: you look from the east, with north on the right. Height and depth are not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [2.4, 3.5, 4.3], target: [0.35, 1.0, 0], fit: 1.2, cut: 8, night: 0, pulse: 0.4, lake: 1.2, plumeKm: 0.7, plume: 0.35, ash: 0.4, fountKm: 0.05, fount: 0, swell: 0, grow: 1, cold: true, from: [0, 1.27, 0],
      name: { es: 'Un cráter lleno de lava', en: 'A crater full of lava' },
      text: { es: 'La mancha clara es lava y ceniza. El cráter mide cerca de 1 km de ancho {metaxian17} y está abierto hacia el norte. Por ahí ya bajó una lengua de lava de 1,5 km, según un estudio con fotos de 2020 a 2022 {saepuloh24}. Hay entre decenas y cientos de explosiones chicas por día {metaxian17}.', en: 'The pale patch is lava and ash. The crater is about 1 km wide {metaxian17} and open to the north. A tongue of lava 1.5 km long has already come down that way, according to a study with images from 2020 to 2022 {saepuloh24}. There are between tens and hundreds of small explosions a day {metaxian17}.' },
    },
    {
      id: 'empty', kind: 'schematic', cam: [2.2, 3.6, 4.0], target: [0.15, 0.98, 0], fit: 1.2, cut: 8, night: 0, pulse: 0, lake: -2.6, plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0, grow: 0, cold: true, from: [0, 1.27, 0],
      name: { es: 'Antes de 1998: un pozo vacío', en: 'Before 1998: an empty pit' },
      text: { es: 'Después de una erupción de tres días en 1911, estuvo callado 87 años {saepuloh24}. El cráter de adentro ocupaba unos 0,72 km², y le entraban unos 59 millones de metros cúbicos {saepuloh24}. El tamaño del pozo que ves sale de esas cuentas. El resumen del Smithsonian, más abajo, lo describe bastante más hondo, de 400 m y con lagunas. El fondo y el bosque son un dibujo.', en: 'After a three-day eruption in 1911, it was quiet for 87 years {saepuloh24}. The inner crater covered about 0.72 km² and could hold some 59 million cubic metres {saepuloh24}. The size of the pit you see comes from those figures. The Smithsonian summary, further down, describes it as much deeper, 400 m, and with small lakes. The floor and the forest are drawn.' },
    },
    {
      id: 'fill', kind: 'schematic', cam: [2.0, 2.6, 5.2], target: [0.2, 0.85, 0], fit: 1.2, cut: 0, night: 0.45, pulse: 1, lake: 1.16, plumeKm: 0.9, plume: 0.5, ash: 0.5, fountKm: 0.1, fount: 0.35, swell: 0, grow: 1, growFrom: 0, from: [0, 1.27, 0],
      name: { es: 'La lava sube y no se va', en: 'The lava rises and stays' },
      text: { es: 'En marzo de 1999 apareció un montículo de medio millón de metros cúbicos {saepuloh24}. Es lava muy espesa, que no corre: se amontona sobre la boca y forma un domo. En 2009 ya tocaba el borde del cráter de adentro. En 2022 había llenado 70 millones de metros cúbicos {saepuloh24}. Acá ves 27 años en unos segundos.', en: 'In March 1999 a mound of half a million cubic metres appeared {saepuloh24}. It is very thick lava that does not run: it piles up over the vent and forms a dome. By 2009 it had reached the rim of the inner crater. By 2022 it had filled 70 million cubic metres {saepuloh24}. Here you see 27 years in a few seconds.' },
    },
    {
      id: 'deep', kind: 'schematic', cam: [1.4, -0.6, 17], target: [0, -2.4, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.8, lake: 1.18, plumeKm: 0.7, plume: 0.5, ash: 0.5, fountKm: 0.05, fount: 0, swell: 0.05, grow: 1, cold: true, from: [0, 1.27, 0],
      name: { es: 'De dónde viene', en: 'Where it comes from' },
      text: { es: 'Entre 2006 y 2012 los sismómetros anotaron más de 250.000 temblores. Los autores los leen como magma nuevo que llega al depósito y empuja la lava de arriba {saing14}. No encontramos ningún trabajo que diga a qué profundidad está ese depósito, así que este interior es un dibujo.', en: 'Between 2006 and 2012, seismometers logged more than 250,000 tremors. The authors read them as new magma reaching the reservoir and pushing the lava above {saing14}. We found no study saying how deep that reservoir is, so this interior is a drawing.' },
    },
    {
      id: 'jan2025', kind: 'schematic', cam: [3.2, 2.6, 8.6], target: [0.1, 2.1, 0], fit: 1.2, cut: 8, night: 0, pulse: 1, lake: 1.24, plumeKm: 4, plume: 1, ash: 0.95, fountKm: 0.5, fount: 1, swell: 0, grow: 1, ashfall: 0.2, from: [0, 1.27, 0],
      name: { es: 'Enero de 2025: alerta máxima', en: 'January 2025: highest alert' },
      text: { es: 'En las dos primeras semanas hubo 748 explosiones y casi 7.000 temblores poco profundos {liputan25}. El 15 de enero la ceniza subió 4.000 m sobre la cima, y la alerta pasó al nivel más alto {liputan25}. Una semana después había 1.214 personas evacuadas {times25}.', en: 'The first two weeks brought 748 explosions and almost 7,000 shallow tremors {liputan25}. On 15 January the ash rose 4,000 m above the summit, and the alert went to the highest level {liputan25}. A week later, 1,214 people had been evacuated {times25}.' },
    },
    {
      id: 'collapse', kind: 'schematic', cam: [6.6, 4.8, 8.6], target: [2.3, 0.35, -0.3], fit: 1.2, cut: 8, night: 0.12, pulse: 0.8, lake: 1.22, plumeKm: 1.8, plume: 0.8, ash: 0.8, fountKm: 0.2, fount: 0.4, swell: 0, grow: 1, flow: 'ash', flowSet: 'lava', flowKm: 3, flowSize: 0.55, from: [0, 1.27, 0],
      name: { es: 'Lo que preocupa: que se desmorone', en: 'The worry: that it falls apart' },
      text: { es: 'Si un pedazo del domo se cae, puede bajar como una nube de ceniza y piedras muy calientes. Saldría por la abertura del norte, y hay gente a menos de 5 km {metaxian17}. Esto es un dibujo de lo que podría pasar. No es un mapa de peligro, y nadie sabe hasta dónde llegaría.', en: 'If a piece of the dome falls, it can rush down as a cloud of very hot ash and rock. It would come out through the northern opening, and people live within 5 km {metaxian17}. This is a drawing of what could happen. It is not a hazard map, and nobody knows how far it would go.' },
    },
  ],
  marks: [
    { at: [0.02, 1.29, 0.05], side: 'l', kind: 'measured', stages: [0, 4], text: { es: 'Boca activa', en: 'Active vent' } },
    { at: [1.45, 0.86, 0.1], side: 'r', kind: 'measured', stages: [0], text: { es: 'Lengua de lava', en: 'Tongue of lava' } },
    { at: [-0.62, 1.34, 0], side: 'l', kind: 'measured', stages: [0, 1], text: { es: 'Borde del cráter', en: 'Crater rim' } },
    { at: [0.15, 1.06, 0.12], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Pozo vacío', en: 'Empty pit' } },
    { at: [0.3, 1.12, 0], side: 'r', kind: 'schematic', stages: [2], text: { es: 'Domo de lava', en: 'Lava dome' } },
    { at: [-0.05, 0.3, 0.05], side: 'l', kind: 'schematic', stages: [2], text: { es: 'Magma que sube', en: 'Rising magma' } },
    { at: [1.1, -2.9, 0.1], side: 'r', kind: 'schematic', stages: [3], text: { es: 'Magma: profundidad sin medir', en: 'Magma: depth not measured' } },
    { at: [5.5, 0.18, 1.2], side: 'r', kind: 'measured', stages: [5], text: { es: 'Pueblos', en: 'Villages' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'La montaña (Copernicus DEM, 30 m, con datos de 2010 a 2014) y la foto del 27 de agosto de 2026 (Sentinel-2), con unas nubes chicas tapadas con fotos del 2 y del 7 de agosto. El área y el volumen del cráter y del domo, que salen de un trabajo publicado.', en: 'The mountain (Copernicus DEM, 30 m, with data from 2010 to 2014) and the photo of 27 August 2026 (Sentinel-2), with a few small clouds patched with images from 2 and 7 August. The area and volume of the crater and the dome, which come from a published study.' } },
    { kind: 'inferred', text: { es: 'Que los temblores son magma nuevo que llega. Es la lectura de los autores.', en: 'That the tremors are new magma arriving. This is how the authors read them.' } },
    { kind: 'schematic', text: { es: 'El domo de hoy: el relieve satelital es de antes de 2015, así que le sumamos altura donde la foto muestra lava, hasta el borde del cráter. También el pozo vacío, el magma, las capas de roca, las nubes y el derrumbe.', en: 'Today’s dome: the satellite terrain is from before 2015, so we added height where the photo shows lava, up to the crater rim. Also the empty pit, the magma, the rock layers, the clouds and the collapse.' } },
  ],
  sections: [
    {
      id: 'filling', h: { es: '¿Cuánto le falta para llenarse?', en: 'How long until it is full?' },
      p: [
        { es: 'Hay dos bordes: uno de adentro, que la lava ya pasó, y otro de afuera. Hasta el de afuera entran unos 114 millones de metros cúbicos {saepuloh24}. Al ritmo de 2020 a 2022, se llenaría en 2037 {saepuloh24}. Los autores aclaran que la cuenta no vale si llega más magma o si hay un terremoto fuerte.', en: 'There are two rims: an inner one, which the lava has already passed, and an outer one. Up to the outer one it can hold about 114 million cubic metres {saepuloh24}. At the 2020 to 2022 pace, it would be full in 2037 {saepuloh24}. The authors point out that the sum does not hold if more magma arrives or a strong earthquake hits.' },
        { es: 'Tomalo con cuidado. Para medir el volumen de 2022 usaron un relieve satelital hecho con datos de 2010 a 2014, según sus propios créditos. Puede que ya hubiera más lava. Y 2037 no es la fecha de una erupción: el domo puede perder pedazos antes, o nunca caerse entero.', en: 'Take it with care. To measure the 2022 volume they used satellite terrain made with data from 2010 to 2014, according to its own credits. There may already have been more lava. And 2037 is not the date of an eruption: the dome can lose pieces earlier, or never fall as a whole.' },
      ],
      charts: [{
        title: { es: 'Lava en el cráter', en: 'Lava in the crater' }, domain: [0, 130],
        note: { es: 'En millones de metros cúbicos.', en: 'In millions of cubic metres.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 40, text: { es: '40', en: '40' } }, { at: 80, text: { es: '80', en: '80' } }, { at: 120, text: { es: '120', en: '120' } }],
        rows: [
          { name: { es: '1999 {saepuloh24}', en: '1999 {saepuloh24}' }, from: 0, to: 0.5, value: { es: '0,5', en: '0.5' } },
          { name: { es: '2022 {saepuloh24}', en: '2022 {saepuloh24}' }, from: 0, to: 70, value: { es: '70', en: '70' }, strong: true },
          { name: { es: 'Lleno hasta el borde de afuera {saepuloh24}', en: 'Full to the outer rim {saepuloh24}' }, from: 0, to: 114, value: { es: '114', en: '114' } },
        ],
      }],
    },
    {
      id: 'pace', h: { es: '¿Crece cada vez más rápido?', en: 'Is it growing faster and faster?' },
      p: [
        { es: 'Un estudio calculó 3.182 metros cúbicos por día hasta 2012 {saing14}. Otro calculó 7.990 por día, como promedio de 1999 a 2022 {saepuloh24}. Eso serían más de tres piletas olímpicas de lava cada día. El segundo lo toma como señal de que el domo se aceleró {saepuloh24}.', en: 'One study worked out 3,182 cubic metres a day up to 2012 {saing14}. Another worked out 7,990 a day, as an average from 1999 to 2022 {saepuloh24}. That would be more than three Olympic pools of lava every day. The second study takes it as a sign that the dome sped up {saepuloh24}.' },
        { es: 'Pero los dos números salen de métodos distintos: uno de temblores, el otro de alturas del terreno. Compararlos no alcanza para probar que se aceleró.', en: 'But the two figures come from different methods: one from tremors, the other from terrain heights. Comparing them is not enough to prove that it sped up.' },
      ],
    },
    {
      id: 'explosions', h: { es: 'Miles de explosiones, casi todas chicas', en: 'Thousands of explosions, almost all small' },
      p: [
        { es: 'Entre el 1 de enero y el 7 de septiembre de 2026 hubo 25.556 {jogja26}. Son unas cien por día. Fue el volcán de Indonesia con más explosiones en ese tiempo, y aun así estaba en el nivel 2 de 4: la alerta no depende de cuántas haya {jogja26}.', en: 'Between 1 January and 7 September 2026 there were 25,556 {jogja26}. That is about a hundred a day. No other volcano in Indonesia had more explosions in that time, and even so it was at level 2 out of 4: the alert does not depend on how many there are {jogja26}.' },
        { es: 'Con sensores a 3 km del cráter, un equipo vio que la señal cambia justo antes de cada explosión. Podría ser que el temblor sube por el conducto {metaxian17}.', en: 'With sensors 3 km from the crater, one team saw that the signal changes just before each explosion. It could be the tremor moving up the conduit {metaxian17}.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'El 7 de diciembre de 2026 tiró ceniza a unos 300 m sobre la cima {rri26}. Sigue en el nivel 2. No se puede entrar a menos de 2 km del cráter, ni a menos de 3,5 km del lado norte {rri26}.', en: 'On 7 December 2026 it sent ash about 300 m above the summit {rri26}. It is still at level 2. Nobody may go within 2 km of the crater, or within 3.5 km on the northern side {rri26}.' },
        { es: 'Desde el espacio se ve que el suelo se mueve. Un trabajo de 2026 encontró cambios que empezaron a principios de 2024 y siguieron hasta fin de ese año {agustan26}. Fue antes de la crisis de enero de 2025.', en: 'From space, the ground can be seen moving. A 2026 study found changes that began in early 2024 and went on until the end of that year {agustan26}. That was before the January 2025 crisis.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1911', en: '1911' }, what: { es: 'Erupción corta, del 30 de agosto al 1 de septiembre {saepuloh24}.', en: 'Short eruption, from 30 August to 1 September {saepuloh24}.' } },
    { date: { es: '1998 y 1999', en: '1998 and 1999' }, what: { es: 'Vuelve a despertar en diciembre de 1998. En marzo de 1999 ya hay un domo {saepuloh24}.', en: 'It wakes up again in December 1998. By March 1999 there is a dome {saepuloh24}.' } },
    { date: { es: '5 de abril de 2008', en: '5 April 2008' }, what: { es: 'Empieza la erupción que todavía seguía en 2022 {saepuloh24}.', en: 'Start of the eruption that was still going on in 2022 {saepuloh24}.' } },
    { date: { es: '15 de enero de 2025', en: '15 January 2025' }, what: { es: 'Ceniza a 4.000 m sobre la cima y alerta máxima {liputan25}. Hay 1.214 evacuados {times25}.', en: 'Ash to 4,000 m above the summit and highest alert {liputan25}. 1,214 people are evacuated {times25}.' } },
  ],
};
