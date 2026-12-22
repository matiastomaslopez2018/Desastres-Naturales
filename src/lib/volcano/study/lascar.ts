import type { VolcanoStudyData } from './types';
import { LASCAR_REFS } from './lascarRefs';

/*
 * Láscar por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un domo de lava que sube, se hunde y tapa la salida del gas, hasta la erupción de 1993. Y la lava de 2023, que volvió a bajar por el conducto.
 */
const CRATER = { cut: 0, plumeKm: 0.5, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;
const QUIET = { plumeKm: 0.5, plume: 0.2, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const LASCAR: VolcanoStudyData = {
  num: 355100, dataUrl: '/data/volcano/lascar', model: 'lascar', imageDate: '2026-04-17', photoZoom: 3, refs: LASCAR_REFS,
  intro: {
    es: 'Un volcán en pleno desierto de Atacama, con una fila de cráteres en la cima. En 1993 tuvo la erupción más grande que se recuerda en el norte de Chile, y la ceniza cruzó toda la Argentina. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.',
    en: 'A volcano in the middle of the Atacama Desert, with a row of craters at the top. In 1993 it had the largest eruption on record in northern Chile, and the ash crossed the whole of Argentina. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-1.5, 7.3, 3.5], target: [0.15, 5.15, -0.25], fit: 1.15, cut: 8, night: 0, pulse: 0.1, lake: 5.16, ...QUIET,
      name: { es: 'Una fila de cráteres', en: 'A row of craters' },
      text: {
        es: 'El Láscar tiene 5.592 m y son dos conos pegados: el del oeste, dormido, y el del este, activo {ai25}. El cono activo tiene tres cráteres que se pisan entre sí, y hoy trabaja solo el del oeste {ai25}. Adentro hay un pozo de unos 300 m de ancho y 150 m de hondo {ai25}. La foto es de abril de 2026.',
        en: 'Láscar is 5,592 m high and is made of two joined cones: the western one, dormant, and the eastern one, active {ai25}. The active cone has three overlapping craters, and today only the western one is at work {ai25}. Inside it there is a pit about 300 m wide and 150 m deep {ai25}. The photo is from April 2026.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.4, 0.2, 27.5], target: [0, -2.7, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.4, lake: 5.16, ...QUIET,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'Los sismos dibujan un conducto casi vertical que baja unos 5 km desde la cima, y a los 3 km parece abrirse en varios caminos {gaete19}. A 1 km hay roca empapada de agua caliente, y a unos 6 km, una zona que podría guardar magma {diaz12,gaete19}. El depósito principal estaría entre 10 y 17 km {gonzalez15}. Las formas son un dibujo y el conducto está más ancho de lo real.',
        en: 'Earthquakes trace an almost vertical conduit that goes down about 5 km from the summit, and at 3 km it seems to split into several paths {gaete19}. At 1 km there is rock soaked in hot water, and at about 6 km, a zone that may hold magma {diaz12,gaete19}. The main store would be between 10 and 17 km {gonzalez15}. The shapes are drawn and the conduit is wider than it really is.',
      },
    },
    {
      id: 'dome', kind: 'schematic', cam: [0.34, 5.66, 0.86], target: [0, 5.17, 0], ...CRATER, night: 0.25, pulse: 0.85, lake: 5.21, lakeFrom: 5.15, plume: 0.5,
      name: { es: 'Crece un domo', en: 'A dome grows' },
      text: {
        es: 'Entre 1984 y 1993 el volcán repitió cuatro veces el mismo ciclo {matthews97}. Primero salía lava tan espesa que se quedaba amontonada en el cráter: un domo. Alrededor silbaban chorros de gas muy caliente, que formaban una nube de vapor permanente {matthews97}. El tamaño del domo y la velocidad son un dibujo.',
        en: 'Between 1984 and 1993 the volcano repeated the same cycle four times {matthews97}. First, lava so thick that it stayed piled up in the crater came out: a dome. Around it, jets of very hot gas formed a permanent cloud of steam {matthews97}. The size of the dome and the speed are drawn.',
      },
    },
    {
      id: 'sink', kind: 'schematic', cam: [-0.36, 5.66, 0.84], target: [0, 5.12, 0], ...CRATER, night: 0.25, pulse: 0.5, lake: 5.165, lakeFrom: 5.21, plume: 0.1,
      name: { es: 'El domo se hunde y tapa', en: 'The dome sinks and seals' },
      text: {
        es: 'Después el domo volvía a bajar por el conducto, y el piso del cráter se hundía por grietas en forma de anillo {matthews97}. Los chorros se debilitaban. No era calma: la roca se volvía más compacta, los poros se tapaban con minerales y el gas quedaba encerrado {matthews97}. El ciclo terminaba con una explosión fuerte {matthews97}.',
        en: 'Then the dome went back down the conduit, and the crater floor sank along ring-shaped cracks {matthews97}. The jets grew weaker. It was not calm: the rock became more compact, minerals filled the pores and the gas was trapped {matthews97}. The cycle ended with a strong explosion {matthews97}.',
      },
    },
    {
      id: 'column', kind: 'schematic', cam: [14, 21, 50], target: [-3, 14.8, 0], fit: 1.1, cut: 8, night: 0.08, pulse: 1, lake: 5.2, plumeKm: 22.6, plume: 1, ash: 1, fountKm: 0.5, fount: 0.3, swell: 0, ashfall: 0.95,
      name: { es: '19 y 20 de abril de 1993', en: '19 and 20 April 1993' },
      text: {
        es: 'La columna de ceniza llegó a unos 22,6 km por encima del cráter, y acá está a escala {esp26}. La erupción duró entre 24 y 32 horas, con subidas y bajadas {esp26}. El viento llevó la ceniza hacia el este y el sudeste, cruzó la Argentina y llegó al Atlántico {esp26}. La forma de la nube es un dibujo.',
        en: 'The ash column reached about 22.6 km above the crater, and here it is to scale {esp26}. The eruption lasted 24 to 32 hours, with ups and downs {esp26}. The wind carried the ash to the east and southeast, across Argentina and as far as the Atlantic {esp26}. The shape of the cloud is drawn.',
      },
    },
    {
      id: 'currents', kind: 'schematic', cam: [7.4, 9.2, 13.4], target: [1.2, 4.7, 1.6], fit: 1.15, cut: 8, night: 0.2, pulse: 1, lake: 5.2, plumeKm: 7, plume: 1, ash: 1, fountKm: 0.5, fount: 0.35, swell: 0, ashfall: 0.95, flow: 'ash', flowSet: 'ash', flowKm: 8.5,
      name: { es: 'Las nubes ardientes', en: 'The searing clouds' },
      text: {
        es: 'Cada tanto la columna se caía por su propio peso. Hubo al menos nueve caídas {pdc25}. Bajaron avalanchas de gas, ceniza y piedra pómez hacia el noroeste y el sudeste, hasta 8,5 km de la cima y a entre 29 y 41 metros por segundo, más de 100 km por hora {pdc25}. El recorrido sale del relieve; al sudeste se corta donde termina el manto claro de la foto.',
        en: 'Every so often the column fell under its own weight. It happened at least nine times {pdc25}. Avalanches of gas, ash and pumice ran to the northwest and the southeast, up to 8.5 km from the summit and at 29 to 41 metres per second, over 100 km per hour {pdc25}. The route comes from the terrain; to the southeast it stops where the pale sheet in the photo ends.',
      },
    },
    {
      id: 'drain', kind: 'schematic', cam: [0.30, 5.62, 0.80], target: [0, 5.14, 0], ...CRATER, night: 0.1, pulse: 0.35, lake: 5.15, lakeFrom: 5.19, plume: 0.12,
      name: { es: '2023: la lava se va por el desagüe', en: '2023: the lava goes down the drain' },
      text: {
        es: 'El 10 de diciembre de 2022 hubo una explosión repentina, con una columna de unos 6 km {ai25}. Salió lava en el fondo del pozo. A fines de enero empezó a irse para abajo, como agua por un desagüe: se perdió casi la mitad y quedó un embudo de 80 m de ancho y 20 m de hondo {ai25}. El movimiento está exagerado para que se vea.',
        en: 'On 10 December 2022 there was a sudden explosion, with a column of about 6 km {ai25}. Lava came out at the bottom of the pit. In late January it began to go back down, like water down a drain: almost half was lost, leaving a funnel 80 m wide and 20 m deep {ai25}. The movement is exaggerated so that it can be seen.',
      },
    },
  ],
  marks: [
    { at: [0, 5.3, 0.05], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cráter activo', en: 'Active crater' } },
    { at: [-0.75, 5.42, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cráter este', en: 'Eastern crater' } },
    { at: [1.0, 5.5, -0.75], side: 'r', kind: 'measured', stages: [0], text: { es: 'Cono dormido', en: 'Dormant cone' } },
    { at: [-0.35, 4.6, 0.05], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Roca con agua caliente', en: 'Rock with hot water' } },
    { at: [0.45, 2.55, 0.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'El conducto se abre · 3 km', en: 'The conduit splits · 3 km' } },
    { at: [1.2, -0.45, 0.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Posible magma · 6 km', en: 'Possible magma · 6 km' } },
    { at: [2.5, -8.2, 0.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Depósito · 10 a 17 km', en: 'Store · 10 to 17 km' } },
    { at: [-5.2, 3.5, 0.05], side: 'r', kind: 'schematic', stages: [1], text: { es: 'Mantos de ceniza antiguos', en: 'Old ash sheets' } },
    { at: [0.03, 5.215, 0], side: 'l', kind: 'schematic', stages: [2], text: { es: 'Domo de lava', en: 'Lava dome' } },
    { at: [0, 5.15, 0], side: 'l', kind: 'schematic', stages: [3], text: { es: 'El centro baja', en: 'The centre drops' } },
    { at: [-0.17, 5.02, 0.01], side: 'r', kind: 'inferred', stages: [2, 3], text: { es: 'Grietas en anillo', en: 'Ring cracks' } },
    { at: [3.7, 4.05, 5.0], side: 'l', kind: 'measured', stages: [5], text: { es: 'Quebrada hacia el noroeste', en: 'Ravine to the northwest' } },
    { at: [0, 5.145, 0], side: 'l', kind: 'schematic', stages: [6], text: { es: 'Embudo', en: 'Funnel' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 17 de abril de 2026). También las alturas, las fechas y las medidas del embudo.', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 17 April 2026). Also the heights, the dates and the size of the funnel.' } },
    { kind: 'inferred', text: { es: 'El conducto sale de dónde tiemblan los sismos. La roca con agua y la zona a 6 km, de cómo conduce la electricidad el suelo. El depósito hondo, del calor que se ve desde los satélites.', en: 'The conduit comes from where the earthquakes happen. The wet rock and the zone at 6 km, from how the ground conducts electricity. The deep store, from the heat seen by satellites.' } },
    { kind: 'schematic', text: { es: 'La forma de los cuerpos de magma, las capas, el fondo del pozo, el domo y el embudo son un dibujo. El cráter de 1993 no era igual al de hoy: el modelo usa el relieve actual en todas las etapas.', en: 'The shape of the magma bodies, the layers, the bottom of the pit, the dome and the funnel are drawn. The crater of 1993 was not the same as today’s: the model uses the present terrain in every stage.' } },
  ],
  sections: [
    {
      id: 'lid', h: { es: 'Cuando se calla, preocupa', en: 'When it goes quiet, worry' },
      p: [
        {
          es: 'Uno esperaría que un volcán avise con más humo. En el Láscar de los años 80 y 90 pasaba al revés: antes de cada explosión grande salía menos gas {matthews97}. La causa propuesta es que el domo, al hundirse, cerraba las salidas y la presión crecía debajo {matthews97}.',
          en: 'You would expect a volcano to give warning with more smoke. At Láscar in the 1980s and 90s it was the other way round: before each large explosion less gas came out {matthews97}. The proposed cause is that the dome, as it sank, closed the exits and the pressure grew below {matthews97}.',
        },
        {
          es: 'El último domo de esa época se destruyó en diciembre de 1993 {ai25}. Desde entonces ese ciclo no se repitió: hay gas todo el tiempo y explosiones sueltas {ai25}. El piso de los cráteres se siguió hundiendo de a poco entre 2012 y 2017 {richter18}.',
          en: 'The last dome of that time was destroyed in December 1993 {ai25}. Since then that cycle has not been repeated: there is gas all the time and occasional explosions {ai25}. The crater floors kept sinking slowly between 2012 and 2017 {richter18}.',
        },
      ],
    },
    {
      id: 'y1993', h: { es: 'La erupción de 1993 en números', en: 'The 1993 eruption in numbers' },
      p: [
        {
          es: 'Salieron unos 0,14 km³ de ceniza y piedra pómez {esp26}. Menos de la mitad cayó desde la nube; el resto bajó pegado al suelo en las avalanchas {esp26}. Fue la erupción más intensa del volcán en unos 7.000 años {esp26}.',
          en: 'About 0.14 km³ of ash and pumice came out {esp26}. Less than half fell from the cloud; the rest ran along the ground in the avalanches {esp26}. It was the volcano’s most intense eruption in about 7,000 years {esp26}.',
        },
        {
          es: 'El gráfico compara hasta dónde subió la ceniza en distintas erupciones. La de 1986 fue corta, y su nube se siguió por satélite durante unos 400 km {glaze89}.',
          en: 'The chart compares how high the ash rose in different eruptions. The 1986 one was short, and its cloud was followed by satellite for about 400 km {glaze89}.',
        },
      ],
      charts: [{
        title: { es: 'Altura de la columna sobre el cráter', en: 'Height of the column above the crater' }, domain: [0, 25],
        note: { es: 'La de 1986 se publicó como 15 km sobre el mar; acá se le restó la altura del volcán.', en: 'The 1986 figure was published as 15 km above sea level; here the height of the volcano has been subtracted.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 5, text: { es: '5', en: '5' } }, { at: 10, text: { es: '10', en: '10' } }, { at: 15, text: { es: '15', en: '15' } }, { at: 20, text: { es: '20 km', en: '20 km' } }],
        rows: [
          { name: { es: 'Septiembre de 1986 {glaze89}', en: 'September 1986 {glaze89}' }, from: 0, to: 9.4, value: { es: 'unos 9,4', en: 'about 9.4' } },
          { name: { es: 'Abril de 1993 {esp26}', en: 'April 1993 {esp26}' }, from: 0, to: 22.6, value: { es: '22,6', en: '22.6' }, strong: true },
          { name: { es: 'Abril de 2013 {gaete19}', en: 'April 2013 {gaete19}' }, from: 0, to: 0.32, value: { es: '0,3', en: '0.3' } },
          { name: { es: 'Octubre de 2015 {gaete19}', en: 'October 2015 {gaete19}' }, from: 0, to: 2.5, value: { es: '2,5', en: '2.5' } },
          { name: { es: 'Diciembre de 2022 {ai25}', en: 'December 2022 {ai25}' }, from: 0, to: 6, value: { es: 'unos 6', en: 'about 6' } },
        ],
      }],
    },
    {
      id: 'scour', h: { es: 'Avalanchas que lijaron la montaña', en: 'Avalanches that sanded the mountain' },
      p: [
        {
          es: 'Las avalanchas de 1993 arrancaron las piedras sueltas de las laderas y rayaron la roca de abajo {erosion97}. Dejaron surcos de hasta 30 cm de hondo y 2 m de separación {erosion97}. Las piedras pesadas iban abajo, como en una lija; la pómez liviana quedó en los bordes y al final del recorrido {erosion97}.',
          en: 'The 1993 avalanches stripped the loose stones from the slopes and scratched the rock below {erosion97}. They left furrows up to 30 cm deep and 2 m apart {erosion97}. The heavy stones travelled at the bottom, like sandpaper; the light pumice ended up at the edges and at the end of the route {erosion97}.',
        },
        {
          es: 'Las avalanchas taparon 18,5 km² {denniss98}, con hasta 30 m de espesor {frac12}. Al enfriarse y asentarse, ese manto se llenó de grietas, algunas de 10 m de hondo {frac12}. Y tarda: 18 años después, a un metro de profundidad seguía entre 5 y 15 °C más caliente que el terreno de al lado {frac12}.',
          en: 'The avalanches covered 18.5 km² {denniss98}, up to 30 m thick {frac12}. As it cooled and settled, that sheet filled with cracks, some of them 10 m deep {frac12}. And it is slow: 18 years later, one metre down, it was still 5 to 15 °C hotter than the ground next to it {frac12}.',
        },
      ],
    },
    {
      id: 'soncor', h: { es: 'Antes hubo una mucho más grande', en: 'There was a much bigger one before' },
      p: [
        {
          es: 'El volcán tiene menos de 43.000 años {gardeweg98}. Hace unos 26.500 tuvo su erupción más grande, llamada Soncor, que dejó un manto de ceniza y pómez {gardeweg98,matthews99}. Un trabajo calcula 15 km³ y otro, 8 {gardeweg98,matthews99}. De cualquier manera, es más de 50 veces lo de 1993. Aun así, no se formó una caldera {gardeweg98}.',
          en: 'The volcano is less than 43,000 years old {gardeweg98}. About 26,500 years ago it had its biggest eruption, called Soncor, which left a sheet of ash and pumice {gardeweg98,matthews99}. One paper estimates 15 km³ and another, 8 {gardeweg98,matthews99}. Either way, that is more than 50 times 1993. Even so, no caldera formed {gardeweg98}.',
        },
        {
          es: 'Hace 9.200 años hubo otra, llamada Tumbres, que hundió la cima {gardeweg98}. Desde entonces la actividad pasó al cono del este {gardeweg98}. Como en el desierto casi no llueve, las formas de esa época siguen casi intactas {gardeweg98}.',
          en: 'There was another 9,200 years ago, called Tumbres, which sank the summit {gardeweg98}. Since then the activity has moved to the eastern cone {gardeweg98}. As it hardly ever rains in the desert, the landforms of that time are still almost intact {gardeweg98}.',
        },
      ],
      charts: [{
        title: { es: 'Cuánto material salió', en: 'How much material came out' }, domain: [0, 16],
        note: { es: 'En kilómetros cúbicos. Para Soncor, la barra va de un cálculo al otro.', en: 'In cubic kilometres. For Soncor, the bar goes from one estimate to the other.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 5, text: { es: '5', en: '5' } }, { at: 10, text: { es: '10', en: '10' } }, { at: 15, text: { es: '15 km³', en: '15 km³' } }],
        rows: [
          { name: { es: 'Soncor, hace 26.500 años {gardeweg98,matthews99}', en: 'Soncor, 26,500 years ago {gardeweg98,matthews99}' }, from: 8, to: 15, value: { es: '8 a 15', en: '8 to 15' }, strong: true },
          { name: { es: 'Abril de 1993 {esp26}', en: 'April 1993 {esp26}' }, from: 0, to: 0.14, value: { es: '0,14', en: '0.14' } },
        ],
      }],
    },
    {
      id: 'song', h: { es: 'El volcán que tocó una nota', en: 'The volcano that played a note' },
      p: [
        {
          es: 'En 1994 un equipo dejó aparatos alrededor del volcán y registró algo raro: durante 18 horas el suelo vibró como la cuerda de un instrumento, con una nota base y hasta 30 notas más que la acompañaban {tremor99}. Eran 0,63 vibraciones por segundo, demasiado grave para oírla {tremor99}.',
          en: 'In 1994 a team left instruments around the volcano and recorded something odd: for 18 hours the ground vibrated like the string of an instrument, with a base note and up to 30 more notes along with it {tremor99}. It was 0.63 vibrations per second, too low to hear {tremor99}.',
        },
        {
          es: 'La nota cambiaba al mismo tiempo en todos los aparatos, así que el origen estaba en el volcán y no en el camino {tremor99}. Pudo ser agua o gas moviéndose a 2 o 3 km de profundidad {gaete19}.',
          en: 'The note changed at the same time on every instrument, so the source was in the volcano and not along the way {tremor99}. It may have been water or gas moving 2 or 3 km down {gaete19}.',
        },
      ],
    },
    {
      id: 'reach', h: { es: 'A quién le puede tocar', en: 'Who could be affected' },
      p: [
        {
          es: 'Vive poca gente cerca, pero la ceniza va lejos {esp26}. Casi todo el año el viento la lleva hacia la Argentina {esp26}. Entre diciembre y marzo, si la columna pasa los 25 km, puede ir hacia el oeste, donde están Talabre, Socaire, Toconao, San Pedro de Atacama y Calama {esp26}.',
          en: 'Few people live nearby, but the ash travels far {esp26}. For most of the year the wind takes it towards Argentina {esp26}. Between December and March, if the column goes above 25 km, it may go west, where Talabre, Socaire, Toconao, San Pedro de Atacama and Calama are {esp26}.',
        },
        {
          es: 'Las explosiones chicas también cuentan. La de 2022 fue repentina {ai25}, y la de 2015 duró cerca de una hora {gaete19}. Por eso subir al cráter tiene riesgo aunque el volcán parezca tranquilo. Antes de ir, mirá el nivel de alerta oficial.',
          en: 'Small explosions matter too. The one in 2022 was sudden {ai25}, and the one in 2015 lasted about an hour {gaete19}. That is why climbing to the crater is risky even if the volcano looks calm. Before going, check the official alert level.',
        },
      ],
    },
    {
      id: 'watch', h: { es: 'Cómo se lo mira', en: 'How it is watched' },
      p: [
        {
          es: 'El fondo del pozo casi no se ve desde el borde, así que se usan satélites y drones {ai25}. En 2017 y 2020 los drones encontraron que lo más caliente está en el piso, rodeado por grietas en anillo {uas23}. El gas también habla: entre 2002 y 2006 bajó el que viene directo del magma y creció la parte del agua subterránea {tassi09}.',
          en: 'The bottom of the pit can hardly be seen from the rim, so satellites and drones are used {ai25}. In 2017 and 2020 drones found that the hottest part is on the floor, surrounded by ring cracks {uas23}. The gas speaks too: between 2002 and 2006 the part that comes straight from the magma went down and the share of underground water grew {tassi09}.',
        },
        {
          es: 'Antes de la explosión de 2015 hubo unos 14 meses de temblores largos y suaves, típicos de gas o agua que se mueve {gaete19}. Para entender la lava de 2023, un equipo imprimió el pozo en 3D y le hizo subir y bajar arena desde abajo: salió el mismo embudo {ai25}.',
          en: 'Before the 2015 explosion there were about 14 months of long, gentle tremors, typical of moving gas or water {gaete19}. To understand the lava of 2023, a team 3D-printed the pit and pushed sand up and down from below: the same funnel appeared {ai25}.',
        },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace unos 26.500 años', en: 'About 26,500 years ago' }, what: { es: 'Soncor, la más grande {matthews99}.', en: 'Soncor, the largest {matthews99}.' } },
    { date: { es: 'Hace 9.200 años', en: '9,200 years ago' }, what: { es: 'Tumbres; se hunde la cima {gardeweg98}.', en: 'Tumbres; the summit collapses {gardeweg98}.' } },
    { date: { es: '16 de septiembre de 1986', en: '16 September 1986' }, what: { es: 'Explosión corta, con ceniza a 15 km de altitud {glaze89}.', en: 'Short explosion, with ash at 15 km altitude {glaze89}.' } },
    { date: { es: '19 y 20 de abril de 1993', en: '19 and 20 April 1993' }, what: { es: 'La mayor en tiempos históricos en el norte de Chile {pdc25}.', en: 'The largest in historical times in northern Chile {pdc25}.' } },
    { date: { es: '30 de octubre de 2015', en: '30 October 2015' }, what: { es: 'Una sola explosión, de cerca de una hora {gaete19}.', en: 'A single explosion, lasting about an hour {gaete19}.' } },
    { date: { es: '10 de diciembre de 2022', en: '10 December 2022' }, what: { es: 'Explosión repentina y lava en el cráter {ai25}.', en: 'Sudden explosion and lava in the crater {ai25}.' } },
  ],
};
