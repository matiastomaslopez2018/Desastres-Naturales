import type { VolcanoStudyData } from './types';
import { KARANGETANG_REFS } from './karangetangRefs';

/*
 * Karangetang por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: el peligro no es solo la explosión, sino la lava apilada arriba que se desmorona.
 */
export const KARANGETANG: VolcanoStudyData = {
  num: 267020, dataUrl: '/data/volcano/karangetang', model: 'karangetang', imageDate: '2026-09-09', photoFile: 'photo.jpg', refs: KARANGETANG_REFS,
  intro: { es: 'El Karangetang ocupa el norte de Siau, una isla chica de Indonesia. La gente vive alrededor, a pocos kilómetros del cráter. Este bloque de 16 × 16 km muestra la isla y el fondo del mar. Está girado: lo mirás desde el oeste, con el norte a la izquierda. La altura y la profundidad no están exageradas.', en: 'Karangetang takes up the north of Siau, a small island in Indonesia. People live all around it, a few kilometres from the crater. This 16 × 16 km block shows the island and the sea floor. It is turned: you look from the west, with north on the left. Height and depth are not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-1.2, 5.0, 9.6], target: [-0.2, 0.75, 0], fit: 1.2, cut: 8, night: 0, pulse: 0.3, lake: 1.72, plumeKm: 0.6, plume: 0.35, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, cold: true, from: [0, 1.81, 0],
      name: { es: 'Una isla, dos cráteres', en: 'One island, two craters' },
      text: { es: 'Arriba hay dos bocas: la principal, al sur, y la del norte {osu}. Las separa medio kilómetro. Las manchas oscuras son lava, y la franja clara del norte es por donde la lava llegó al mar en 2019. Desde 1675 tuvo más de 40 erupciones {plank22}.', en: 'There are two vents at the top: the main one, to the south, and the northern one {osu}. They are half a kilometre apart. The dark patches are lava, and the pale strip to the north is where lava reached the sea in 2019. It has had more than 40 eruptions since 1675 {plank22}.' },
    },
    {
      id: 'inside', kind: 'schematic', cam: [1.6, -0.2, 18.5], target: [0, -2.0, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.8, lake: 1.72, plumeKm: 0.6, plume: 0.4, ash: 0.2, fountKm: 0.05, fount: 0, swell: 0.05, cold: true, from: [0, 1.81, 0],
      name: { es: 'Qué hay abajo', en: 'What lies beneath' },
      text: { es: 'No encontramos ningún trabajo que diga a qué profundidad está su magma, así que este interior es un dibujo. Los gases sí dan una pista: más del 90 % del dióxido de carbono viene de la placa que se hunde debajo, con sedimentos y rocas del fondo del mar {jaffe04}.', en: 'We found no study saying how deep its magma is, so this interior is a drawing. The gases do give a clue: more than 90% of the carbon dioxide comes from the plate sinking below, with its sediments and rocks from the sea floor {jaffe04}.' },
    },
    {
      id: 'y2015', kind: 'schematic', cam: [7.6, 4.6, 8.4], target: [2.2, 0.7, 0.5], fit: 1.2, cut: 8, night: 0.15, pulse: 0.8, lake: 1.76, plumeKm: 1.0, plume: 0.6, ash: 0.7, fountKm: 0.12, fount: 0.3, swell: 0, flow: 'ash', flowSet: 'sur', flowKm: 3.6, flowSize: 0.6, ventX: 0.48, from: [0.48, 1.81, 0.16],
      name: { es: 'La lava apilada se cae', en: 'The piled-up lava falls' },
      text: { es: 'Entre el 7 y el 9 de mayo de 2015, parte de la lava de la cima se desmoronó. Bajó como una nube de ceniza y bloques calientes por el río Batuawang. Recorrió 3,6 km y golpeó un barrio, Kora-kora {banggur24}. Para eso no hizo falta una gran explosión.', en: 'Between 7 and 9 May 2015, part of the lava at the summit crumbled. It ran down the Batuawang river as a cloud of ash and hot blocks. It travelled 3.6 km and hit a neighbourhood, Kora-kora {banggur24}. It did not take a big explosion.' },
    },
    {
      id: 'y2019', kind: 'schematic', cam: [-8.6, 4.2, 6.6], target: [-2.1, 0.65, 0.4], fit: 1.2, cut: 8, night: 0.5, pulse: 1, lake: 1.79, plumeKm: 1.0, plume: 0.5, ash: 0.4, fountKm: 0.15, fount: 0.6, swell: 0, flow: 'lava', flowSet: 'norte', flowKm: 3.45, from: [0, 1.81, 0],
      name: { es: '2019: la lava llega al mar', en: '2019: lava reaches the sea' },
      text: { es: 'A fines de 2018 empezó a salir lava del cráter norte. Bajó unos 3,4 km por un valle, cortó la ruta de la costa y terminó en el agua {plank22}. Donde cruzó la ruta medía 140 m de ancho. Hubo que evacuar a 190 personas {plank22}. Doce chicos quedaron del otro lado, sin poder volver de la escuela {jakarta19}.', en: 'In late 2018 lava began to come out of the north crater. It ran about 3.4 km down a valley, cut the coast road and ended in the water {plank22}. Where it crossed the road it was 140 m wide. 190 people had to be evacuated {plank22}. Twelve pupils were left on the other side, unable to get home from school {jakarta19}.' },
    },
    {
      id: 'sink', kind: 'inferred', cam: [2.6, 5.4, 4.6], target: [0.3, 1.35, 0], fit: 1.2, cut: 8, night: 0, pulse: 0.3, lake: 1.72, plumeKm: 0.4, plume: 0.3, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, cold: true, from: [0, 1.81, 0],
      name: { es: 'La cumbre se hunde', en: 'The summit is sinking' },
      text: { es: 'Desde el espacio se mide que la parte alta se aleja del satélite. Hasta 2020 lo hacía a 4,3 cm por año, y desde noviembre de ese año, a 10,2 {zorn26}. No se sabe bien por qué. Puede ser magma que se fue, lava que se enfría y se achica, o una ladera que resbala despacio {zorn26}.', en: 'From space, the upper part is measured moving away from the satellite. Until 2020 it did so at 4.3 cm a year, and since November of that year, at 10.2 {zorn26}. Why is not clear. It may be magma that has left, lava cooling and shrinking, or a slope slowly slipping {zorn26}.' },
    },
    {
      id: 'dec2026', kind: 'schematic', cam: [2.6, 3.2, 6.6], target: [0.1, 2.0, 0], fit: 1.2, cut: 8, night: 0.85, pulse: 1, lake: 1.8, plumeKm: 1.0, plume: 0.8, ash: 0.7, fountKm: 0.6, fount: 1, swell: 0, bolts: true, from: [0, 1.81, 0],
      name: { es: '15 de diciembre de 2026, 23:40', en: '15 December 2026, 11:40 pm' },
      text: { es: 'El cráter norte tiró piedras al rojo hasta 500 o 700 m de alto, y la ceniza subió 1.000 m {rri26}. Aun así la alerta siguió en el nivel 2 {rri26}. Lo que más vigilan es la lava vieja: está floja y puede caerse en cualquier momento {rri26}.', en: 'The north crater threw red-hot rocks 500 to 700 m high, and the ash rose 1,000 m {rri26}. Even so, the alert stayed at level 2 {rri26}. What they watch most is the old lava: it is loose and can fall at any time {rri26}.' },
    },
    {
      id: 'rain', kind: 'schematic', cam: [2.4, 6.4, 11.6], target: [0, 0.4, 0.8], fit: 1.2, cut: 8, night: 0.25, pulse: 0.2, lake: 1.72, plumeKm: 0.4, plume: 0.25, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, cold: true, flow: 'mud', flowSet: 'lluvia', from: [0, 1.81, 0],
      name: { es: 'Cuando llueve, barro hasta la playa', en: 'When it rains, mud down to the beach' },
      text: { es: 'La lluvia arrastra la ceniza y las piedras sueltas. En una isla tan chica, ese barro puede llegar hasta la costa, y por eso avisan a los que viven junto a los ríos {rri26}. Los caminos salen de la forma del terreno. No es un mapa de peligro.', en: 'Rain carries off the loose ash and rocks. On such a small island that mud can reach the coast, which is why people living by the rivers are warned {rri26}. The routes come from the shape of the terrain. This is not a hazard map.' },
    },
  ],
  marks: [
    { at: [0.48, 1.83, 0.17], side: 'r', kind: 'measured', stages: [0, 2, 4], text: { es: 'Cráter principal', en: 'Main crater' } },
    { at: [0, 1.82, 0.02], side: 'l', kind: 'measured', stages: [0, 3, 4, 5], text: { es: 'Cráter norte', en: 'North crater' } },
    { at: [-2.9, 0.18, 0.88], side: 'l', kind: 'measured', stages: [0, 3], text: { es: 'Lava de 2019', en: '2019 lava' } },
    { at: [5.3, 0.06, -0.6], side: 'r', kind: 'measured', stages: [0, 2], text: { es: 'Pueblo de Ulu', en: 'Town of Ulu' } },
    { at: [1.45, -2.9, 0.1], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Magma: profundidad sin medir', en: 'Magma: depth not measured' } },
    { at: [-3.6, -1.75, 0.1], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Base bajo el mar', en: 'Base under the sea' } },
    { at: [4.1, 0.24, 1.3], side: 'r', kind: 'measured', stages: [2], text: { es: 'Río Batuawang', en: 'Batuawang river' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve en tierra (Copernicus DEM, 30 m, con datos de 2010 a 2014) y en el fondo del mar (GMRT). La foto es del 9 de septiembre de 2026 (Sentinel-2), con las nubes tapadas con otros diez días. La lava caída después de 2014 se ve en la foto, pero no en el relieve.', en: 'The terrain on land (Copernicus DEM, 30 m, with data from 2010 to 2014) and on the sea floor (GMRT). The photo is from 9 September 2026 (Sentinel-2), with the clouds patched from ten other days. Lava that fell after 2014 shows in the photo, but not in the terrain.' } },
    { kind: 'inferred', text: { es: 'Por qué se hunde la cumbre: los autores dan tres explicaciones posibles.', en: 'Why the summit is sinking: the authors give three possible explanations.' } },
    { kind: 'schematic', text: { es: 'Todo el interior: el magma, los conductos y las capas de roca. También las nubes, la forma en que baja la lava y los caminos del barro.', en: 'The whole interior: the magma, the conduits and the rock layers. Also the clouds, the way the lava runs and the mud routes.' } },
  ],
  sections: [
    {
      id: 'reach', h: { es: '¿Hasta dónde llega el peligro?', en: 'How far does the danger reach?' },
      p: [
        { es: 'Hoy no se puede entrar a menos de 1,5 km de los dos cráteres, ni a menos de 2,5 km hacia el sur y el sudoeste {rri26}. En 2015 la nube ardiente fue más lejos que eso. Con las mismas condiciones, un cálculo por computadora da hasta 5 km hacia el sur y el sudoeste {banggur24}.', en: 'Today nobody may go within 1.5 km of either crater, or within 2.5 km to the south and southwest {rri26}. In 2015 the searing cloud went further than that. Under the same conditions, a computer estimate gives up to 5 km to the south and southwest {banggur24}.' },
        { es: 'No quiere decir que la zona esté mal puesta: se agranda cuando sube la alerta. En febrero de 2019, por ejemplo, pedían alejarse entre 2,5 y 4 km {jakarta19}.', en: 'This does not mean the zone is wrong: it grows when the alert goes up. In February 2019, for instance, people were asked to stay 2.5 to 4 km away {jakarta19}.' },
      ],
      charts: [{
        title: { es: 'Qué tan lejos llegó', en: 'How far it went' }, domain: [0, 5.6],
        note: { es: 'Kilómetros desde el cráter.', en: 'Kilometres from the crater.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 1, text: { es: '1', en: '1' } }, { at: 2, text: { es: '2', en: '2' } }, { at: 3, text: { es: '3', en: '3' } }, { at: 4, text: { es: '4', en: '4' } }, { at: 5, text: { es: '5', en: '5' } }],
        rows: [
          { name: { es: 'Lava de 2023, hacia el Batuawang {sindo23}', en: '2023 lava, towards the Batuawang {sindo23}' }, from: 0, to: 2, value: { es: '2,0', en: '2.0' } },
          { name: { es: 'Límite actual al sudoeste {rri26}', en: 'Current limit to the southwest {rri26}' }, from: 0, to: 2.5, value: { es: '2,5', en: '2.5' }, strong: true },
          { name: { es: 'Lava de 2019, hasta el mar {plank22}', en: '2019 lava, to the sea {plank22}' }, from: 0, to: 3.4, value: { es: '3,4', en: '3.4' } },
          { name: { es: 'Nube ardiente de 2015 {banggur24}', en: '2015 searing cloud {banggur24}' }, from: 0, to: 3.6, value: { es: '3,6', en: '3.6' } },
          { name: { es: 'Cálculo por computadora {banggur24}', en: 'Computer estimate {banggur24}' }, from: 0, to: 5, value: { es: '5,0', en: '5.0' } },
        ],
      }],
    },
    {
      id: 'quiet', h: { es: 'Por qué mata sin explotar fuerte', en: 'Why it kills without a big blast' },
      p: [
        { es: 'La lava es espesa y se apila en una ladera muy empinada. Cuando el frente se rompe, los bloques calientes se deshacen y largan una nube que corre pegada al suelo. Por una de esas, el 18 de mayo de 1992, murieron seis personas {osu}.', en: 'The lava is thick and piles up on a very steep slope. When its front breaks, the hot blocks shatter and release a cloud that runs along the ground. One of those killed six people on 18 May 1992 {osu}.' },
        { es: 'En 2015 la lava siguió saliendo todo el año. Pasó de unos 4 millones de metros cúbicos en abril a casi 17 millones en diciembre {banggur24}. Cuanta más lava arriba, más hay para caer.', en: 'In 2015 lava kept coming out all year. It went from about 4 million cubic metres in April to almost 17 million in December {banggur24}. The more lava at the top, the more there is to fall.' },
      ],
    },
    {
      id: 'date', h: { es: 'Una fecha que no coincide', en: 'A date that does not match' },
      p: [
        { es: 'El estudio que mapeó la lava de 2019 dice que cruzó la ruta el 2 de marzo {plank22}. Pero un diario ya contaba el 13 de febrero que la ruta estaba cortada {jakarta19}. Creemos que la fecha del estudio está mal, quizás por leer el día como si fuera el mes. El recorrido y el ancho no cambian.', en: 'The study that mapped the 2019 lava says it crossed the road on 2 March {plank22}. But a newspaper was already reporting on 13 February that the road was cut {jakarta19}. We think the date in the study is wrong, perhaps from reading the day as the month. The route and the width do not change.' },
      ],
    },
    {
      id: 'slope', h: { es: '¿Se puede caer al mar?', en: 'Could it fall into the sea?' },
      p: [
        { es: 'Un trabajo de 2026 comparó 20 volcanes costeros del sudeste de Asia. Dice que es posible que en el Karangetang la capa de arriba de la ladera resbale, pero que sus datos no alcanzan para confirmarlo {zorn26}.', en: 'A 2026 study compared 20 coastal volcanoes in Southeast Asia. It says the top layer of the slope at Karangetang may be slipping, but that its data are not enough to confirm it {zorn26}.' },
        { es: 'Para comparar: el Anak Krakatau se movió más de un metro en unos cuatro años antes de derrumbarse en 2018. El Karangetang se movió entre 40 y 60 cm en unos siete {zorn26}. Otro equipo cree que se hunde porque la lava y la ceniza del lado oeste se enfrían {darmawan26}.', en: 'For comparison: Anak Krakatau moved more than a metre in about four years before it collapsed in 2018. Karangetang moved between 40 and 60 cm in about seven {zorn26}. Another team thinks it is sinking because the lava and ash on the west side are cooling {darmawan26}.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1974', en: '1974' }, what: { es: 'Hay que evacuar toda la isla {osu}.', en: 'The whole island has to be evacuated {osu}.' } },
    { date: { es: '18 de mayo de 1992', en: '18 May 1992' }, what: { es: 'Una nube ardiente mata a seis personas {osu}.', en: 'A searing cloud kills six people {osu}.' } },
    { date: { es: 'Mayo de 2015', en: 'May 2015' }, what: { es: 'Una nube ardiente recorre 3,6 km y golpea Kora-kora {banggur24}.', en: 'A searing cloud travels 3.6 km and hits Kora-kora {banggur24}.' } },
    { date: { es: '2018 y 2019', en: '2018 and 2019' }, what: { es: 'La lava del cráter norte llega al mar {plank22}.', en: 'Lava from the north crater reaches the sea {plank22}.' } },
    { date: { es: 'Febrero de 2023', en: 'February 2023' }, what: { es: 'La lava baja hasta 2 km hacia el río Batuawang {sindo23}.', en: 'Lava runs up to 2 km towards the Batuawang river {sindo23}.' } },
    { date: { es: '15 de diciembre de 2026', en: '15 December 2026' }, what: { es: 'Piedras al rojo y ceniza a 1.000 m sobre el cráter norte {rri26}.', en: 'Red-hot rocks and ash 1,000 m above the north crater {rri26}.' } },
  ],
};
