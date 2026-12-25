import type { VolcanoStudyData } from './types';
import { MARAPI_REFS } from './marapiRefs';

/*
 * Marapi por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: por qué explota sin avisar. El magma está muy abajo, y lo que revienta es la tapa de arriba.
 */
export const MARAPI: VolcanoStudyData = {
  num: 261140, dataUrl: '/data/volcano/marapi', model: 'marapi', imageDate: '2026-08-15', imageMix: { days: 60, years: [2025, 2026] }, refs: MARAPI_REFS,
  intro: { es: 'El Marapi es el volcán más activo de la isla de Sumatra, en Indonesia. No es el Merapi, que está en la isla de Java. Sus erupciones suelen ser chicas y cortas, pero casi nunca avisan, y eso lo vuelve muy peligroso para quien sube. Este bloque de 16 × 16 km muestra el terreno medido por satélite, visto desde el norte: la izquierda es el este. La altura y la profundidad no están exageradas.', en: 'Marapi is the most active volcano on the island of Sumatra, in Indonesia. It is not Merapi, which is on the island of Java. Its eruptions are usually small and short, but they almost never give a warning, and that makes it very dangerous for anyone climbing it. This 16 × 16 km block shows the terrain measured by satellite, seen from the north: left is east. Height and depth are not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [7.4, 6.8, 9.2], target: [-0.3, 1.7, 0], fit: 1.2, cut: 8, night: 0, pulse: 0.2, lake: 2.3, plumeKm: 0.6, plume: 0.3, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, cold: true, from: [0, 2.6, 0],
      name: { es: 'Una cima chata, llena de cráteres', en: 'A flat summit full of craters' },
      text: { es: 'El Marapi mide unos 2.800 m y creció junto a la gran falla que recorre Sumatra {barrington26}. Arriba no tiene punta: tiene una planicie con varios cráteres encimados {barrington26}. El que hoy explota se llama Verbeek. Casi un millón de personas viven a menos de 30 km {barrington26}.', en: 'Marapi is about 2,800 m high and grew beside the great fault that runs the length of Sumatra {barrington26}. It has no pointed top: it has a plateau with several overlapping craters {barrington26}. The one that explodes today is called Verbeek. Nearly a million people live within 30 km {barrington26}.' },
    },
    {
      id: 'row', kind: 'inferred', cam: [-0.9, 5.4, 2.9], target: [-0.65, 2.55, 0.1], fit: 1.15, cut: 8, night: 0, pulse: 0.2, lake: 2.3, plumeKm: 0.35, plume: 0.25, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0, cold: true, from: [0, 2.6, 0],
      name: { es: 'La boca se fue corriendo', en: 'The vent has been moving' },
      text: { es: 'Los cráteres de la cima están en fila, y no es casualidad: la actividad se fue mudando de este a oeste {nurfiani22}. Empezó en Bancah, siguió en Tuo y en Kebun Bungo, y terminó en Bongsu y Verbeek {nurfiani22}. En el medio también se abrieron dos bocas al pie de la montaña {nurfiani22}. La mayor parte del volcán se formó en los últimos 170.000 a 196.000 años {nurfiani22}.', en: 'The summit craters are in a line, and that is no accident: activity has been moving from east to west {nurfiani22}. It began at Bancah, went on at Tuo and Kebun Bungo, and ended at Bongsu and Verbeek {nurfiani22}. Along the way, two vents also opened at the foot of the mountain {nurfiani22}. Most of the volcano was built in the last 170,000 to 196,000 years {nurfiani22}.' },
    },
    {
      id: 'deep', kind: 'inferred', cam: [-2.4, -6.4, 38], target: [-0.5, -8.5, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.8, lake: 2.3, plumeKm: 0.6, plume: 0.3, ash: 0.05, fountKm: 0.05, fount: 0, swell: 0.03, cold: true, from: [0, 2.6, 0],
      name: { es: 'El magma está muy, muy abajo', en: 'The magma is very, very deep' },
      text: { es: 'Este dibujo respeta las distancias. El depósito principal está entre 15 y 26 km de profundidad, y la parte más floja, a unos 18,5 km {nurfiani21,nurfiani22}. Lo dicen dos pruebas distintas: los cristales de las rocas y la forma en que viajan las ondas de los sismos {nurfiani21}. No es una pileta de lava: apenas un 5 % sería líquido {nurfiani21}. Podría haber otro depósito a unos 5 km. Un estudio de 2026 lo da por hecho {barrington26}, pero la tesis que lo detectó dice que todavía no está confirmado {nurfiani22}.', en: 'This drawing keeps the real distances. The main reservoir lies between 15 and 26 km deep, and its weakest part is at about 18.5 km {nurfiani21,nurfiani22}. Two different kinds of evidence say so: the crystals in the rocks and the way earthquake waves travel {nurfiani21}. It is not a pool of lava: only about 5% would be liquid {nurfiani21}. There may be another reservoir at about 5 km. A 2026 study takes it as fact {barrington26}, but the thesis that detected it says it is not yet confirmed {nurfiani22}.' },
    },
    {
      id: 'cap', kind: 'schematic', cam: [0.8, 3.3, 3.6], target: [0, 2.36, 0], fit: 1.25, cut: 0, night: 0.45, pulse: 0.8, lake: 2.12, plumeKm: 1.5, plume: 0.95, ash: 1, fountKm: 0.1, fount: 0.15, swell: 0, burst: 9, cold: true, from: [0, 2.6, 0],
      name: { es: 'La tapa que revienta', en: 'The lid that bursts' },
      text: { es: 'En 2015 y en 2017 lo que explotó no fue lava nueva. La ceniza era roca vieja, molida {nurfiani22}. La explicación propuesta: en el conducto quedó un tapón de lava de los años ochenta y noventa, los minerales del gas lo fueron sellando y la presión se juntó debajo {nurfiani22}. Las explosiones salieron de unos 500 a 800 m bajo el cráter y duraron menos de un minuto {nurfiani22}.', en: 'In 2015 and 2017, what exploded was not new lava. The ash was old rock, ground up {nurfiani22}. The proposed explanation: a plug of lava from the eighties and nineties was left in the conduit, minerals from the gas gradually sealed it, and pressure built up beneath {nurfiani22}. The explosions came from about 500 to 800 m below the crater and lasted less than a minute {nurfiani22}.' },
    },
    {
      id: 'y2023', kind: 'schematic', cam: [4.6, 5.4, 10.4], target: [0.3, 3.0, 1.0], fit: 1.2, cut: 8, night: 0.12, pulse: 1, lake: 2.5, plumeKm: 3.0, plume: 1, ash: 1, fountKm: 0.15, fount: 0.3, swell: 0, ashfall: 0.35, cold: true, flow: 'ash', flowSet: 'nube', flowKm: 3, flowSize: 0.6, from: [0, 2.6, 0],
      name: { es: '3 de diciembre de 2023', en: '3 December 2023' },
      text: { es: 'A las 14:54 el volcán explotó con gente en la cima {esdm23}. La columna subió 3.000 m y una nube ardiente bajó 3 km hacia el norte {esdm23}. Murieron 24 montañistas y 52 sobrevivieron, muchos con heridas graves {barrington26}; otras fuentes cuentan 23 muertos {cnbc26b}. Los sismos no habían aumentado de manera clara, y el aparato de la cima mostró que la presión estaba muy cerca de la superficie {esdm23}.', en: 'At 2:54 pm the volcano exploded with people on the summit {esdm23}. The column rose 3,000 m and a searing cloud ran 3 km to the north {esdm23}. Twenty-four climbers died and 52 survived, many with serious injuries {barrington26}; other sources count 23 dead {cnbc26b}. Earthquakes had not clearly increased, and the instrument on the summit showed that the pressure was very close to the surface {esdm23}.' },
    },
    {
      id: 'rain', kind: 'schematic', cam: [-9.0, 6.6, -9.8], target: [-2.4, 1.1, -1.8], fit: 1.2, cut: 8, night: 0.3, pulse: 0.2, lake: 2.3, plumeKm: 0.5, plume: 0.25, ash: 0.1, fountKm: 0.05, fount: 0, swell: 0, ashfall: 0.3, cold: true, flow: 'mud', flowSet: 'lluvia', from: [0, 2.6, 0],
      name: { es: 'Mayo de 2024: baja el barro', en: 'May 2024: the mud comes down' },
      text: { es: 'Cinco meses después, el peligro no fue el fuego. El 11 de mayo de 2024 una lluvia muy fuerte arrastró ceniza y rocas por los ríos {barrington26}. Hubo 67 muertos y 20 desaparecidos {barrington26,cna24}. Acá lo miramos desde el sureste. El río gris y ancho de este lado se ve en la foto de 2026, y en una de julio de 2021 no se distinguía.', en: 'Five months later, fire was not the danger. On 11 May 2024 very heavy rain swept ash and rocks down the rivers {barrington26}. There were 67 dead and 20 missing {barrington26,cna24}. Here we look from the southeast. The wide grey river on this side shows in the 2026 photo, and could not be made out in one from July 2021.' },
    },
  ],
  marks: [
    { at: [0, 2.72, 0], side: 'r', kind: 'measured', stages: [0, 1, 3, 4], text: { es: 'Cráter Verbeek', en: 'Verbeek crater' } },
    { at: [-0.4, 2.67, 0.22], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Kebun Bungo', en: 'Kebun Bungo' } },
    { at: [-0.8, 2.7, 0.25], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Tuo', en: 'Tuo' } },
    { at: [-1.55, 2.72, 0.75], side: 'l', kind: 'inferred', stages: [0, 1], text: { es: 'Bancah, el más viejo', en: 'Bancah, the oldest' } },
    { at: [-2.6, -15.2, 0.1], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Depósito principal, a unos 18 km', en: 'Main reservoir, about 18 km down' } },
    { at: [0.85, -2.4, 0.1], side: 'r', kind: 'inferred', stages: [2], text: { es: '¿Otro depósito, a 5 km?', en: 'Another reservoir, at 5 km?' } },
    { at: [5.0, -1.0, 0.05], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Gran Falla de Sumatra', en: 'Great Sumatran Fault' } },
    { at: [0.05, 2.4, 0.03], side: 'r', kind: 'schematic', stages: [3], text: { es: 'Tapón de lava vieja', en: 'Plug of old lava' } },
    { at: [0.06, 2.0, 0.03], side: 'r', kind: 'inferred', stages: [3], text: { es: 'De acá salió la explosión', en: 'The explosion came from here' } },
    { at: [1.2, 1.95, 2.2], side: 'r', kind: 'measured', stages: [4], text: { es: 'La nube bajó hacia el norte', en: 'The cloud ran north' } },
    { at: [-6.16, 0.95, -3.2], side: 'l', kind: 'measured', stages: [5], text: { es: 'Río tapado de piedras y ceniza', en: 'River choked with rocks and ash' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 15 de agosto de 2026). Las nubes de ese día se taparon con otras fotos, de junio de 2025 a diciembre de 2026.', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 15 August 2026). That day’s clouds were covered with other photos, from June 2025 to December 2026.' } },
    { kind: 'inferred', text: { es: 'La profundidad del depósito principal, el posible depósito de 5 km, el lugar de donde salieron las explosiones y el nombre de cada cráter viejo, ubicado por el orden que da la tesis.', en: 'The depth of the main reservoir, the possible reservoir at 5 km, where the explosions came from, and the name of each old crater, placed by the order given in the thesis.' } },
    { kind: 'schematic', text: { es: 'El pozo del cráter Verbeek, que creció después de medido el relieve, la forma del magma, las capas de roca, las nubes y el recorrido del barro.', en: 'The pit of Verbeek crater, which grew after the terrain was measured, the shape of the magma, the rock layers, the clouds and the path of the mud.' } },
  ],
  sections: [
    {
      id: 'why', h: { es: '¿Por qué no avisa?', en: 'Why does it give no warning?' },
      p: [
        { es: 'En muchos volcanes, el magma que sube rompe roca y hace temblar el suelo. Ese temblor es el aviso. En el Marapi, lo que revienta suele ser gas y agua atrapados a pocos cientos de metros del cráter, con muy poca roca para romper en el camino {nurfiani22}.', en: 'At many volcanoes, rising magma breaks rock and shakes the ground. That shaking is the warning. At Marapi, what bursts is usually gas and water trapped a few hundred metres below the crater, with very little rock to break on the way {nurfiani22}.' },
        { es: 'Encima, el depósito grande está tan hondo que, si se hincha, el suelo casi no se mueve. Que los satélites no vean nada no quiere decir que no pase nada {nurfiani22}.', en: 'On top of that, the large reservoir is so deep that, if it swells, the ground hardly moves. Satellites seeing nothing does not mean nothing is happening {nurfiani22}.' },
        { es: 'A veces sí hay pistas. Meses antes de las explosiones de enero de 2023 hubo sismos a 4 o 5 km al noroeste del cráter, que después se acercaron y se hicieron menos profundos {hidayat24}.', en: 'Sometimes there are clues. Months before the explosions of January 2023 there were earthquakes 4 or 5 km northwest of the crater, which then moved closer and became shallower {hidayat24}.' },
      ],
      charts: [{
        title: { es: 'Marapi en dos siglos y medio', en: 'Marapi over two and a half centuries' }, domain: [1700, 2026],
        note: { es: 'Los puntos son fechas clave. Las barras, épocas largas.', en: 'The dots are key dates. The bars are long periods.' },
        ticks: [{ at: 1770, text: { es: '1770', en: '1770' } }, { at: 1850, text: { es: '1850', en: '1850' } }, { at: 1930, text: { es: '1930', en: '1930' } }, { at: 2010, text: { es: '2010', en: '2010' } }],
        rows: [
          { name: { es: 'Primera erupción anotada {barrington26}', en: 'First recorded eruption {barrington26}' }, from: 1770, value: { es: '1770', en: '1770' } },
          { name: { es: 'Lava y bombas, entre cuatro cráteres {nurfiani22}', en: 'Lava and bombs, among four craters {nurfiani22}' }, from: 1807, to: 1992, value: { es: '1807 a 1992', en: '1807 to 1992' } },
          { name: { es: 'Explosiones de gas y vapor, en Verbeek {nurfiani22}', en: 'Gas and steam explosions, at Verbeek {nurfiani22}' }, from: 2000, to: 2022, value: { es: '2000 a 2022', en: '2000 to 2022' } },
          { name: { es: 'Explosión con montañistas en la cima {esdm23}', en: 'Explosion with climbers on the summit {esdm23}' }, from: 2023.92, value: { es: 'diciembre de 2023', en: 'December 2023' }, strong: true },
          { name: { es: 'Aluvión de barro {barrington26}', en: 'Mudflow {barrington26}' }, from: 2024.36, value: { es: 'mayo de 2024', en: 'May 2024' }, strong: true },
        ],
      }],
    },
    {
      id: 'gas', h: { es: 'El gas puede ser el aviso', en: 'Gas may be the warning' },
      p: [
        { es: 'En marzo de 2018 un equipo midió el gas desde el borde del cráter. Encontró, comparado con el dióxido de carbono, unas tres veces más azufre que en 2014 {barrington26}. Un mes después el volcán explotó dos veces {barrington26}.', en: 'In March 2018 a team measured the gas from the rim of the crater. Compared with carbon dioxide, they found about three times more sulphur than in 2014 {barrington26}. A month later the volcano exploded twice {barrington26}.' },
        { es: 'Tiene lógica: el azufre se escapa del magma cuando está cerca de la superficie, y el dióxido de carbono, mucho más abajo. Más azufre sugiere magma soltando gas más arriba {barrington26}. Son solo dos mediciones, así que todavía no alcanza para una alarma. El equipo propone medir seguido, por ejemplo con drones {barrington26}.', en: 'It makes sense: sulphur escapes from magma when it is near the surface, and carbon dioxide much deeper down. More sulphur suggests magma releasing gas higher up {barrington26}. These are only two measurements, so it is not enough for an alarm yet. The team suggests measuring often, for example with drones {barrington26}.' },
      ],
    },
    {
      id: 'water', h: { es: '2018: explotó el agua', en: '2018: the water exploded' },
      p: [
        { es: 'La explosión del 2 de mayo de 2018 fue distinta. Salió de apenas unos 150 m bajo el cráter y duró casi nueve minutos {nurfiani22}. La explicación propuesta es que el calor del gas convirtió de golpe en vapor el agua que había dentro de la roca {nurfiani22}. Al año siguiente se empezó a formar un lago en el cráter {nurfiani22}.', en: 'The explosion of 2 May 2018 was different. It came from only about 150 m below the crater and lasted almost nine minutes {nurfiani22}. The proposed explanation is that heat from the gas suddenly turned the water inside the rock into steam {nurfiani22}. The following year a lake began to form in the crater {nurfiani22}.' },
      ],
    },
    {
      id: 'big', h: { es: '¿Puede hacer algo más grande?', en: 'Could it do something bigger?' },
      p: [
        { es: 'Desde 1770 no pasó de erupciones chicas {barrington26}. Pero en el fondo del mar, frente a Sumatra, hay ceniza de al menos dos erupciones mucho mayores del Marapi en los últimos 36.000 años {phua25}. Y una nube ardiente antigua llegó hasta donde hoy está Bukittinggi, una ciudad a 13 km {barrington26}.', en: 'Since 1770 it has produced nothing beyond small eruptions {barrington26}. But on the sea floor off Sumatra there is ash from at least two much larger Marapi eruptions in the last 36,000 years {phua25}. And an ancient searing cloud reached the place where Bukittinggi, a city 13 km away, now stands {barrington26}.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'Sigue activo. El 15 de diciembre de 2026 explotó durante más de cinco minutos y la ceniza subió unos 2.200 m sobre la cima {cnbc26}. El nivel de alerta es 2, de 4: nadie puede acercarse a menos de 3 km del cráter Verbeek {cnbc26}.', en: 'It is still active. On 15 December 2026 it exploded for more than five minutes and ash rose about 2,200 m above the summit {cnbc26}. The alert level is 2 out of 4: nobody may go within 3 km of Verbeek crater {cnbc26}.' },
        { es: 'También se pide cuidado cerca de los ríos que nacen en la montaña. Puede bajar barro aunque en el pueblo no esté lloviendo {cnbc26b}.', en: 'People are also asked to take care near rivers that rise on the mountain. Mud can come down even if it is not raining in the village {cnbc26b}.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1770', en: '1770' }, what: { es: 'Primera erupción con registro {barrington26}.', en: 'First eruption on record {barrington26}.' } },
    { date: { es: '1985 a 1992', en: '1985 to 1992' }, what: { es: 'Últimas erupciones con lava nueva antes de 2023, y un domo en el cráter {nurfiani22}.', en: 'Last eruptions with new lava before 2023, and a dome in the crater {nurfiani22}.' } },
    { date: { es: '2 de mayo de 2018', en: '2 May 2018' }, what: { es: 'Explosión de vapor desde unos 150 m de profundidad {nurfiani22}.', en: 'Steam explosion from about 150 m down {nurfiani22}.' } },
    { date: { es: '3 de diciembre de 2023', en: '3 December 2023' }, what: { es: 'Explosión sin aviso claro: mueren 24 montañistas {barrington26}.', en: 'Explosion with no clear warning: 24 climbers die {barrington26}.' } },
    { date: { es: '11 de mayo de 2024', en: '11 May 2024' }, what: { es: 'Aluvión de barro y ceniza: 67 muertos {cna24}.', en: 'Flood of mud and ash: 67 dead {cna24}.' } },
    { date: { es: '15 de diciembre de 2026', en: '15 December 2026' }, what: { es: 'Ceniza a 2.200 m sobre la cima, alerta 2 {cnbc26}.', en: 'Ash 2,200 m above the summit, alert level 2 {cnbc26}.' } },
  ],
};
