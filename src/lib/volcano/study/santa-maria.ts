import type { VolcanoStudyData } from './types';
import { SANTA_MARIA_REFS } from './santa-mariaRefs';

/*
 * Santa María y Santiaguito por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: una explosión le abrió un agujero a la montaña en 1902 y desde 1922 el volcán lo está rellenando, sin parar.
 * El bloque está girado: a la izquierda queda el nordeste y a la derecha el sudoeste, para que el corte pase por la cima y por el domo.
 */
export const SANTA_MARIA: VolcanoStudyData = {
  num: 342030, dataUrl: '/data/volcano/santa-maria', model: 'santa-maria', imageDate: '2026-02-05', photoFile: 'photo.jpg', refs: SANTA_MARIA_REFS,
  intro: { es: 'Está en el oeste de Guatemala, a 11 km de Quetzaltenango. En octubre de 1902 una de las erupciones más grandes del siglo XX le abrió un agujero en la ladera. Desde 1922 crecen ahí adentro cuatro domos de lava, el Santiaguito, que hoy sigue explotando varias veces por día. Este bloque de 16 × 16 km muestra el terreno medido por satélite, girado: la izquierda es el nordeste y la derecha, el sudoeste. La altura no está exagerada.', en: 'It is in western Guatemala, 11 km from Quetzaltenango. In October 1902 one of the largest eruptions of the 20th century tore a hole in its side. Since 1922 four lava domes, called Santiaguito, have been growing in there, and today they still explode several times a day. This 16 × 16 km block shows the terrain measured by satellite, turned: left is northeast and right is southwest. The height is not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [7.4, 6.6, 6.0], target: [-0.7, 2.35, 0.2], fit: 1.2, cut: 8, night: 0, pulse: 0.3, lake: 2.42, plumeKm: 0.9, plume: 0.5, ash: 0.35, fountKm: 0.05, fount: 0, swell: 0, epoch: 2, from: [0, 2.53, 0],
      name: { es: 'Una montaña con un agujero', en: 'A mountain with a hole' },
      text: { es: 'Atrás está el Santa María, un cono de unos 3.750 m de altura (medido en este mismo relieve). Adelante, dentro del agujero que dejó 1902, hay cuatro domos en fila: Caliente, La Mitad, El Monje y El Brujo {rhodes18}. Un domo es lava tan espesa que se amontona en vez de correr. Solo el Caliente sigue activo {rhodes18}.', en: 'Behind is Santa María, a cone about 3,750 m high (measured on this same terrain). In front, inside the hole left by 1902, are four domes in a row: Caliente, La Mitad, El Monje and El Brujo {rhodes18}. A dome is lava so thick that it piles up instead of flowing. Only Caliente is still active {rhodes18}.' },
    },
    {
      id: 'cone', kind: 'inferred', cam: [2.2, 5.0, 11.2], target: [-0.7, 2.1, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.1, lake: -3.0, plumeKm: 0.5, plume: 0, ash: 0, fountKm: 0.05, fount: 0, swell: 0, epoch: 0, from: [0, 2.53, 0],
      name: { es: 'La montaña de antes', en: 'The mountain before' },
      text: { es: 'El cono empezó a crecer hace unos 103.000 años y se levantó en cuatro etapas {rhodes18}. Después estuvo callado unos 25.000 años {rhodes18}. No quedaba recuerdo de ninguna erupción {mtu}. La ladera derecha es una reconstrucción: seguimos la pendiente de lo que quedó en pie.', en: 'The cone began to grow about 103,000 years ago and was built in four stages {rhodes18}. Then it was quiet for some 25,000 years {rhodes18}. No memory of any eruption remained {mtu}. The right-hand slope is a reconstruction: we followed the slope of what was left standing.' },
    },
    {
      id: 'plinian', kind: 'schematic', cam: [10.2, 6.6, 9.6], target: [-0.6, 4.6, 0], fit: 1.15, cut: 8, night: 0.45, pulse: 1, lake: 2.0, plumeKm: 9, plume: 1, ash: 1, fountKm: 0.05, fount: 0.4, swell: 0, epoch: 1, epochFrom: 0, ashfall: 0.5, bolts: true, from: [-0.2, 2.1, 0],
      name: { es: 'Octubre de 1902', en: 'October 1902' },
      text: { es: 'El 24 de octubre, a la tarde, se oyeron explosiones en toda Guatemala y hasta en el sur de México {data21}. La erupción duró unas 36 horas {ball13}. En Tapachula, México, la ceniza dejó todo a oscuras más de 53 horas {data21}. Habría matado a varios miles de personas {berry21}. La columna real era mucho más alta que la que entra acá.', en: 'On the evening of 24 October explosions were heard all over Guatemala and even in southern Mexico {data21}. The eruption lasted about 36 hours {ball13}. In Tapachula, Mexico, the ash left everything in darkness for more than 53 hours {data21}. It may have killed several thousand people {berry21}. The real column was much taller than what fits here.' },
    },
    {
      id: 'hole', kind: 'inferred', cam: [5.4, 5.2, 4.4], target: [-0.7, 2.2, 0], fit: 1.15, cut: 8, night: 0, pulse: 0.1, lake: 1.6, plumeKm: 0.6, plume: 0.35, ash: 0, fountKm: 0.05, fount: 0, swell: 0, cold: true, epoch: 1, ashfall: 0.35, from: [-0.2, 2.03, 0],
      name: { es: 'El cráter vacío', en: 'The empty crater' },
      text: { es: 'Quedó un agujero de alrededor de medio kilómetro cúbico {ball13}. Durante unos meses tuvo un lago, chorros de agua caliente y vapor {ball13}. Después no pasó casi nada en 20 años. El fondo es un dibujo: no hay un mapa de alturas de esa época que hayamos podido usar.', en: 'It left a hole of around half a cubic kilometre {ball13}. For some months it held a lake, jets of hot water and steam {ball13}. Then almost nothing happened for 20 years. The floor is a drawing: we found no height map from that time that we could use.' },
    },
    {
      id: 'domes', kind: 'schematic', cam: [4.6, 5.0, 4.9], target: [-0.1, 2.15, 0.45], fit: 1.15, cut: 8, night: 0.65, pulse: 1, lake: 2.42, plumeKm: 1.0, plume: 0.5, ash: 0.4, fountKm: 0.05, fount: 0, swell: 0, epoch: 2, epochFrom: 1, from: [0, 2.53, 0],
      name: { es: 'Cuatro domos en fila', en: 'Four domes in a row' },
      text: { es: 'En junio de 1922 empezó a salir lava en el fondo del cráter {ball13}. Primero creció el Caliente, después La Mitad, El Monje y El Brujo, cada vez más al oeste {rhodes18}. Desde 1977 solo trabaja el Caliente {mtu}. Entre todos suman cerca de 1 km³ {rhodes18,ball13}. Acá crecen los cuatro juntos, en segundos.', en: 'In June 1922 lava began to come out on the crater floor {ball13}. Caliente grew first, then La Mitad, El Monje and El Brujo, further west each time {rhodes18}. Since 1977 only Caliente has been at work {mtu}. Together they add up to about 1 km³ {rhodes18,ball13}. Here all four grow at once, in seconds.' },
    },
    {
      id: 'inside', kind: 'inferred', cam: [3.0, 1.0, 19.5], target: [-0.2, -0.55, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.7, lake: 2.42, plumeKm: 0.9, plume: 0.5, ash: 0.35, fountKm: 0.05, fount: 0, swell: 0, epoch: 2, from: [0, 2.53, 0],
      name: { es: 'De dónde viene la lava', en: 'Where the lava comes from' },
      text: { es: 'El magma de 1902 se juntaba a una presión que corresponde a unos 6 km de profundidad {hartung20}. La cuenta en kilómetros es nuestra. El de hoy viene de más abajo, entre 25 y 12 km, y no entra en este bloque {scott12}. En su tramo más rápido sube de 27 a 84 metros por hora {scott12}. El tamaño y la forma del depósito son un dibujo.', en: 'The 1902 magma gathered at a pressure that corresponds to a depth of about 6 km {hartung20}. The conversion to kilometres is ours. Today’s comes from further down, between 25 and 12 km, and does not fit in this block {scott12}. At its fastest it rises 27 to 84 metres per hour {scott12}. The size and shape of the reservoir are a drawing.' },
    },
    {
      id: 'plug', kind: 'inferred', cam: [1.3, 2.75, 3.1], target: [0.05, 2.12, 0], fit: 1.15, cut: 0, night: 0.2, pulse: 1, lake: 2.3, plumeKm: 1.0, plume: 0.8, ash: 0.7, fountKm: 0.05, fount: 0.2, swell: 0, burst: 9, epoch: 2, from: [0, 2.53, 0],
      name: { es: 'Un tapón que salta', en: 'A plug that pops' },
      text: { es: 'Cerca de la superficie la lava pierde gas, se endurece y tapa el conducto {scott12}. El gas se junta a unos 600 m debajo del cráter e infla el domo. Se abren grietas hacia arriba, la lava se rompe a unos 200 m y segundos después sale la explosión {rohnacher21}. En rojizo, la zona de grietas. Después todo se vuelve a sellar.', en: 'Near the surface the lava loses gas, hardens and blocks the conduit {scott12}. The gas gathers about 600 m below the crater and inflates the dome. Cracks open upwards, the lava breaks at about 200 m, and seconds later the explosion comes out {rohnacher21}. The cracked zone is shown in reddish tones. Then it all seals up again.' },
    },
    {
      id: 'collapse', kind: 'schematic', cam: [9.6, 6.6, 6.4], target: [1.9, 1.7, -0.2], fit: 1.2, cut: 8, night: 0.8, pulse: 1, lake: 2.4, plumeKm: 1.6, plume: 0.8, ash: 0.9, fountKm: 0.05, fount: 0.2, swell: 0, epoch: 2, flow: 'ash', flowSet: 'pdc', from: [0, 2.53, 0],
      name: { es: 'La noche del 2 de noviembre de 1929', en: 'The night of 2 November 1929' },
      text: { es: 'A las 21:30 se derrumbó parte del domo. La lava rota y el gas caliente bajaron en una nube ardiente más de 10 km por los valles {mtu}. Las cuentas de muertos van de varios cientos a 5.000 {mtu}. El relieve es el de hoy, porque no hay uno de 1929, y el recorrido es un cálculo nuestro.', en: 'At 9:30 pm part of the dome collapsed. Broken lava and hot gas rushed down the valleys in a burning cloud for more than 10 km {mtu}. Death counts range from several hundred to 5,000 {mtu}. The terrain is today’s, because there is none from 1929, and the route is our own calculation.' },
    },
  ],
  marks: [
    { at: [-2.68, 3.85, -0.1], side: 'l', kind: 'measured', stages: [0, 3], text: { es: 'Cima del Santa María', en: 'Summit of Santa María' } },
    { at: [0, 2.62, 0], side: 'r', kind: 'measured', stages: [0, 4], text: { es: 'Caliente', en: 'Caliente' } },
    { at: [0.15, 2.47, 0.83], side: 'r', kind: 'measured', stages: [0, 4], text: { es: 'La Mitad', en: 'La Mitad' } },
    { at: [0.45, 2.36, 1.05], side: 'r', kind: 'measured', stages: [4], text: { es: 'El Monje', en: 'El Monje' } },
    { at: [0.70, 2.38, 1.28], side: 'r', kind: 'measured', stages: [0, 4], text: { es: 'El Brujo', en: 'El Brujo' } },
    { at: [-1.4, 2.72, 0.05], side: 'l', kind: 'measured', stages: [3], text: { es: 'Pared que quedó', en: 'Wall left standing' } },
    { at: [-2.68, 2.6, 0.05], side: 'l', kind: 'schematic', stages: [1], text: { es: 'Garganta vieja', en: 'Old throat' } },
    { at: [0.3, 1.95, 0.05], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Ladera que ya no está', en: 'Slope that is gone' } },
    { at: [-3.6, 0.3, 0.05], side: 'l', kind: 'schematic', stages: [5], text: { es: 'Volcanes más viejos', en: 'Older volcanoes' } },
    { at: [0.45, -3.75, 0.1], side: 'r', kind: 'inferred', stages: [5], text: { es: 'Magma, unos 6 km', en: 'Magma, about 6 km' } },
    { at: [0.12, 2.32, 0.05], side: 'r', kind: 'inferred', stages: [6], text: { es: 'Acá se rompe, 200 m', en: 'It breaks here, 200 m' } },
    { at: [0.05, 1.9, 0.05], side: 'r', kind: 'inferred', stages: [6], text: { es: 'Se junta gas, 600 m', en: 'Gas gathers, 600 m' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve de hoy (Copernicus DEM, 30 m) y la foto (Sentinel-2, 5 de febrero de 2026).', en: 'Today’s terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 5 February 2026).' } },
    { kind: 'inferred', text: { es: 'La montaña de antes de 1902, el volumen aproximado del cráter, la profundidad del magma y la zona donde nacen las explosiones.', en: 'The mountain before 1902, the approximate volume of the crater, the depth of the magma and the zone where the explosions start.' } },
    { kind: 'schematic', text: { es: 'El fondo del cráter vacío, la forma del magma, las capas de roca, el crecimiento de los domos, las nubes y el recorrido de 1929.', en: 'The floor of the empty crater, the shape of the magma, the rock layers, the growth of the domes, the clouds and the 1929 route.' } },
  ],
  sections: [
    {
      id: 'forgotten', h: { es: 'La erupción que se quiso tapar', en: 'The eruption they tried to hide' },
      p: [
        { es: 'La capa de ceniza y piedra pómez de 1902 suma al menos 11,4 km³: más que la del Pinatubo en 1991 y menos que la de Katmai, en Alaska, en 1912 {berry21}. La ceniza viajó miles de kilómetros. Aun así es poco conocida, y hay pruebas de que el gobierno de entonces ocultó el daño a propósito {berry21}.', en: 'The 1902 layer of ash and pumice adds up to at least 11.4 km³: more than that of Pinatubo in 1991 and less than that of Katmai, in Alaska, in 1912 {berry21}. The ash travelled thousands of kilometres. Even so it is little known, and there is evidence that the government of the day hid the damage on purpose {berry21}.' },
        { es: 'Hubo avisos: los temblores se hicieron casi continuos a medida que se acercaba el 24 de octubre {data21}. Pero no quedaba memoria de otra erupción, y nadie los relacionó con la montaña {mtu}.', en: 'There were warnings: the tremors became almost constant as 24 October approached {data21}. But no other eruption was remembered, and nobody linked them to the mountain {mtu}.' },
      ],
    },
    {
      id: 'century', h: { es: 'Un siglo de lava, por tandas', en: 'A century of lava, in bursts' },
      p: [
        { es: 'El Santiaguito no para, pero cambia de ritmo. Durante 3 a 6 años sale mucha lava y después, durante 3 a 11 años, sale poca {rhodes18}. En las épocas de mucha lava las coladas son más largas, y también son más probables los derrumbes grandes, como el de 1929 {rhodes18}.', en: 'Santiaguito never stops, but it changes pace. For 3 to 6 years a lot of lava comes out and then, for 3 to 11 years, only a little {rhodes18}. In the busy periods the flows are longer, and large collapses such as that of 1929 are also more likely {rhodes18}.' },
        { es: 'Las coladas son lentas y muy gruesas: una de las del Caliente llegó a unos 140 m de espesor cerca de la boca {ebmeier12}. En la foto son las lenguas grises que bajan hacia el sudoeste.', en: 'The flows are slow and very thick: one of those from Caliente reached about 140 m thick near the vent {ebmeier12}. In the photo they are the grey tongues running down to the southwest.' },
      ],
      charts: [{
        title: { es: 'Cuándo creció cada domo', en: 'When each dome grew' }, domain: [1900, 2030],
        note: { es: 'El Caliente tuvo dos épocas. El punto marca la erupción de 1902.', en: 'Caliente had two periods. The dot marks the 1902 eruption.' },
        ticks: [{ at: 1900, text: { es: '1900', en: '1900' } }, { at: 1930, text: { es: '1930', en: '1930' } }, { at: 1960, text: { es: '1960', en: '1960' } }, { at: 1990, text: { es: '1990', en: '1990' } }, { at: 2020, text: { es: '2020', en: '2020' } }],
        rows: [
          { name: { es: 'Erupción grande {ball13}', en: 'Great eruption {ball13}' }, from: 1902.8, value: { es: '36 horas', en: '36 hours' }, strong: true },
          { name: { es: 'Caliente {rhodes18}', en: 'Caliente {rhodes18}' }, from: 1922, to: 1939, value: { es: '1922 a 1939', en: '1922 to 1939' } },
          { name: { es: 'La Mitad {rhodes18}', en: 'La Mitad {rhodes18}' }, from: 1939, to: 1949, value: { es: '1939 a 1949', en: '1939 to 1949' } },
          { name: { es: 'El Monje {rhodes18}', en: 'El Monje {rhodes18}' }, from: 1949, to: 1958, value: { es: '1949 a 1958', en: '1949 to 1958' } },
          { name: { es: 'El Brujo {rhodes18}', en: 'El Brujo {rhodes18}' }, from: 1958, to: 1986, value: { es: '1958 a 1986', en: '1958 to 1986' } },
          { name: { es: 'Caliente otra vez {rhodes18,lahora26}', en: 'Caliente again {rhodes18,lahora26}' }, from: 1972, to: 2026, value: { es: '1972 a hoy', en: '1972 to today' }, strong: true },
        ],
      }],
    },
    {
      id: 'y2016', h: { es: '2016: el año que se puso violento', en: '2016: the year it turned violent' },
      p: [
        { es: 'Lo normal es que las explosiones sean chicas. Pero en abril y mayo de 2016 tiraron bloques de 2 a 3 m hasta 3 km de distancia y excavaron un cráter de unos 300 m de ancho y 175 de profundidad {lamb19}. Desde octubre de ese año la lava lo fue rellenando {lamb19}. Medido desde satélites con radar, para 2019 había vuelto cerca de dos tercios de lo perdido {edrich25}.', en: 'Explosions are normally small. But in April and May 2016 they threw blocks 2 to 3 m across as far as 3 km and dug out a crater about 300 m wide and 175 m deep {lamb19}. From October of that year lava gradually filled it {lamb19}. Measured by radar satellites, by 2019 about two thirds of what was lost had come back {edrich25}.' },
        { es: 'Los temblores de esas explosiones y del gas que circula nacen a unos 500 a 750 m debajo del cráter {gottsch21}. También hubo unos pocos sismos más hondos, entre 1,3 y 2,3 km {gottsch21}.', en: 'The tremor from those explosions and from circulating gas starts about 500 to 750 m below the crater {gottsch21}. There were also a few deeper earthquakes, between 1.3 and 2.3 km {gottsch21}.' },
      ],
    },
    {
      id: 'mud', h: { es: 'El otro peligro: el barro', en: 'The other danger: mud' },
      p: [
        { es: 'Los domos dejan siempre roca suelta, y ahí llueven de 3.000 a 4.000 mm por año {ball13}. La lluvia arrastra todo por los ríos y baja como barro espeso, a más de 10 km del domo {mtu}. Los cauces se rellenan, y con el tiempo los ríos se desbordan sobre campos y pueblos {mtu}.', en: 'The domes constantly leave loose rock, and 3,000 to 4,000 mm of rain falls there each year {ball13}. The rain sweeps it all along the rivers, and it comes down as thick mud, more than 10 km from the dome {mtu}. The channels fill up, and over time the rivers spill over fields and towns {mtu}.' },
        { es: 'Solo en septiembre de 2016 hubo diez crecidas de barro {lamb19}. Por eso el peligro sigue aunque el volcán pase una semana tranquila.', en: 'In September 2016 alone there were ten mudflows {lamb19}. That is why the danger remains even if the volcano has a quiet week.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'Al 21 de diciembre de 2026 sigue activo: hasta tres explosiones por hora, con ceniza que llega a 3.400 m sobre el nivel del mar, y bloques calientes que ruedan por las laderas {lahora26}. A principios de mes la lava avanzaba por dos lados del domo {infobae26}.', en: 'As of 21 December 2026 it is still active: up to three explosions an hour, with ash reaching 3,400 m above sea level, and hot blocks rolling down the slopes {lahora26}. At the start of the month lava was advancing on two sides of the dome {infobae26}.' },
        { es: 'Está prohibido entrar o acampar a menos de 5 km de los domos {conred26}. El 28 de noviembre frenaron a 95 turistas que querían subir igual {infobae26}. En 1990 una explosión de costado mató a cuatro caminantes {mtu}. Antes de viajar, mirá el aviso oficial del día.', en: 'Entering or camping within 5 km of the domes is forbidden {conred26}. On 28 November, 95 tourists who wanted to climb anyway were stopped {infobae26}. In 1990 a sideways explosion killed four hikers {mtu}. Before travelling, check the official notice of the day.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '24 y 25 de octubre de 1902', en: '24 and 25 October 1902' }, what: { es: 'Una de las erupciones más grandes del siglo XX abre el cráter {ball13,lamb19}.', en: 'One of the largest eruptions of the 20th century opens the crater {ball13,lamb19}.' } },
    { date: { es: 'Junio de 1922', en: 'June 1922' }, what: { es: 'Empieza a crecer el primer domo, el Caliente {ball13}.', en: 'The first dome, Caliente, begins to grow {ball13}.' } },
    { date: { es: '2 de noviembre de 1929', en: '2 November 1929' }, what: { es: 'Se derrumba parte del domo: entre cientos y 5.000 muertos {mtu}.', en: 'Part of the dome collapses: between hundreds and 5,000 dead {mtu}.' } },
    { date: { es: '19 de julio de 1990', en: '19 July 1990' }, what: { es: 'Una explosión de costado mata a cuatro caminantes {mtu}.', en: 'A sideways explosion kills four hikers {mtu}.' } },
    { date: { es: '9 de mayo de 2014', en: '9 May 2014' }, what: { es: 'Otro derrumbe: la nube ardiente baja unos 7 km hacia el sur {lamb19}.', en: 'Another collapse: the burning cloud runs about 7 km south {lamb19}.' } },
    { date: { es: 'Abril y mayo de 2016', en: 'April and May 2016' }, what: { es: 'Las explosiones más fuertes en años tiran bloques a 3 km {lamb19}.', en: 'The strongest explosions in years throw blocks 3 km {lamb19}.' } },
    { date: { es: 'Diciembre de 2026', en: 'December 2026' }, what: { es: 'Sigue con explosiones diarias y lava en dos laderas {lahora26,infobae26}.', en: 'It continues with daily explosions and lava on two slopes {lahora26,infobae26}.' } },
  ],
};
