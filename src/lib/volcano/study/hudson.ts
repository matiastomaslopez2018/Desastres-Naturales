import type { VolcanoStudyData } from './types';
import { HUDSON_REFS } from './hudsonRefs';

/*
 * Hudson por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un volcán escondido bajo el hielo, dos magmas que se encontraron en 1991, y una ceniza que siguió haciendo daño durante años por el viento.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const HUDSON: VolcanoStudyData = {
  num: 358057, dataUrl: '/data/volcano/hudson', model: 'hudson', imageDate: '2025-03-25', photoZoom: 1.25, refs: HUDSON_REFS,
  intro: {
    es: 'Está en Aysén, en el sur de Chile, y no parece un volcán: no tiene punta, sino un hueco de unos 10 km lleno de hielo. En agosto de 1991 tuvo una de las erupciones más grandes del siglo XX, y su ceniza cambió la vida en Santa Cruz. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.',
    en: 'It lies in Aysén, in southern Chile, and does not look like a volcano: instead of a peak it has a hollow some 10 km wide, filled with ice. In August 1991 it had one of the largest eruptions of the 20th century, and its ash changed life in Santa Cruz, Argentina. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [7.6, 10.2, 11.6], target: [-0.6, 0.9, 0.2], fit: 1.3, cut: 8, night: 0, pulse: 0.1, lake: -0.8, ...QUIET,
      name: { es: 'Un volcán escondido bajo el hielo', en: 'A volcano hidden under ice' },
      text: {
        es: 'El hueco es una caldera: el techo del volcán se hundió cuando se vació por abajo. Mide unos 10 km y la llena un glaciar de al menos 2,5 km³ {ori04}. Lo marrón del medio es ceniza y escombros sobre el hielo. El glaciar sale sobre todo hacia el noroeste, por el valle del río Huemules {ori04}.',
        en: 'The hollow is a caldera: the roof of the volcano sank when it emptied from below. It is about 10 km wide and filled by a glacier of at least 2.5 km³ {ori04}. The brown area in the middle is ash and debris on top of the ice. The glacier drains mostly to the northwest, down the Huemules River valley {ori04}.',
      },
    },
    {
      id: 'giant', kind: 'schematic', cam: [13, 15, 35], target: [-1.8, 7.2, 0], fit: 1.1, cut: 8, night: 0, pulse: 1, lake: 1.1, plumeKm: 16, plume: 1, ash: 1, fountKm: 0.5, fount: 0, swell: 0, ashfall: 1, from: [-1.2, 1.2, -0.2],
      fissure: [[2.0, 1.3, 0.6], [0.4, 1.1, 2.4], [-2.6, 1.35, 2.4], [-4.6, 1.45, -0.4], [-2.4, 1.4, -2.9], [0.8, 1.35, -2.6]],
      name: { es: 'Las erupciones gigantes', en: 'The giant eruptions' },
      text: {
        es: 'La de 1991 no fue la mayor. Hace unos 17.400 años tiró más de 20 km³ de ceniza y piedra pómez, y hubo otras dos muy grandes hace unos 7.750 y 3.900 años {ho14}. La primera es la mayor que se conoce en los Andes del sur desde que terminó la era del hielo {ho14}. La altura, la forma y las bocas de esta columna son un dibujo.',
        en: 'The 1991 eruption was not the largest. About 17,400 years ago it threw out more than 20 km³ of ash and pumice, and there were two other very large ones about 7,750 and 3,900 years ago {ho14}. The first is the largest known in the southern Andes since the ice age ended {ho14}. The height, shape and vents of this column are drawn.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.2, -1.2, 26], target: [0, -4.6, 0], fit: 1.0, cut: 0, night: 0, pulse: 0.4, lake: -0.8, ...QUIET,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'Se le conocen tres profundidades con magma. La de 1991 estaba cerca: su base, a 2 o 3 km {kratz09}. Entre 1993 y 1999 algo empujó desde unos 5 km bajo el mar {prit04}, y entre 2004 y 2010 desde unos 10 km, debajo del sudoeste de la caldera {del14}. Lo que se midió es la profundidad. El tamaño y la forma son un dibujo.',
        en: 'Magma has been located at three depths. That of 1991 was close: its base lay 2 to 3 km down {kratz09}. Between 1993 and 1999 something pushed from about 5 km below sea level {prit04}, and between 2004 and 2010 from about 10 km, beneath the southwest of the caldera {del14}. What was worked out is the depth. The size and shape are drawn.',
      },
    },
    {
      id: 'basalt', kind: 'schematic', cam: [9.5, 5.6, 12.5], target: [0.6, 2.9, 2.6], fit: 1.25, cut: 8, night: 0.45, pulse: 0.9, lake: -0.6, plumeKm: 6, plume: 0.9, ash: 0.75, fountKm: 0.35, fount: 0.9, swell: 0, ashfall: 0.25, from: [1.45, 1.03, 3.1], fissure: [[1.2, 1.05, 2.85], [1.35, 1.04, 2.98], [1.5, 1.03, 3.1], [1.65, 1.03, 3.22]],
      name: { es: '8 de agosto de 1991: se abre una grieta', en: '8 August 1991: a crack opens' },
      text: {
        es: 'A las 18:20 empezó la erupción {mtu} por una grieta en la esquina noroeste {kratz09}. Salió basalto, un magma oscuro y fluido, que hizo coladas de lava y explotó al tocar el agua del hielo {kratz09}. La columna llegó a 12 km sobre el mar {kratz10}. Acá la dibujamos a la mitad para que se vea la grieta.',
        en: 'At 18:20 the eruption began {mtu} through a crack in the northwest corner {kratz09}. Basalt came out, a dark and runny magma, which made lava flows and exploded on touching water from the ice {kratz09}. The column reached 12 km above sea level {kratz10}. Here it is drawn at half that height so the crack can be seen.',
      },
    },
    {
      id: 'meet', kind: 'inferred', cam: [1.6, 0.4, 9.2], target: [0.4, -0.45, 0], fit: 1.1, cut: 0, night: 0, pulse: 0.8, lake: 1.05, lakeFrom: -0.75, plumeKm: 0.5, plume: 0.25, ash: 0.2, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: 'Dos magmas se encuentran', en: 'Two magmas meet' },
      text: {
        es: 'Al subir, el basalto cortó la parte de abajo de otro depósito, de un magma más espeso, y se mezclaron {kratz09}. Ese empujón y los sismos pudieron abrirle camino al segundo {kratz09}. Cuatro días después salió por otra boca, a 4 km {kratz09}. La grieta del basalto quedó al norte de este corte: la dibujamos acá para que se entienda.',
        en: 'On its way up, the basalt cut through the lower part of another reservoir, holding a thicker magma, and the two mixed {kratz09}. That push and the earthquakes may have opened a path for the second one {kratz09}. Four days later it came out of another vent, 4 km away {kratz09}. The basalt crack lies north of this section: it is drawn here to make the idea clear.',
      },
    },
    {
      id: 'climax', kind: 'schematic', cam: [12, 9, 37], target: [-2.6, 8.2, 0], fit: 1.1, cut: 8, night: 0, pulse: 1, lake: 1.1, plumeKm: 16.8, plume: 1, ash: 0.7, fountKm: 0.5, fount: 0.1, swell: 0, ashfall: 0.85, from: [0, 1.15, 0],
      name: { es: '12 al 15 de agosto: la grande', en: '12 to 15 August: the big one' },
      text: {
        es: 'Hubo al menos tres explosiones largas, con una columna de hasta 18 km sobre el mar {kratz10}. El primer día el viento llevó la ceniza al sur; después giró y la dejó fija hacia el sudeste, sobre Santa Cruz {kratz10}. Cayó sobre más de 100.000 km² {wilson12} y hasta en las islas Malvinas, a unos 1.000 km {mtu}.',
        en: 'There were at least three long explosions, with a column up to 18 km above sea level {kratz10}. On the first day the wind carried the ash south; then it turned and settled towards the southeast, over Santa Cruz {kratz10}. It fell on more than 100,000 km² {wilson12} and as far as the Falkland Islands, some 1,000 km away {mtu}.',
      },
    },
    {
      id: 'lahars', kind: 'schematic', cam: [13.2, 6.2, 11.4], target: [4.2, 0.6, 4.0], fit: 1.25, cut: 8, night: 0, pulse: 0.3, lake: -0.6, plumeKm: 2.5, plume: 0.45, ash: 0.6, fountKm: 0.05, fount: 0, swell: 0, ashfall: 0.5, from: [1.45, 1.03, 3.1], flow: 'mud', flowSet: 'huemules',
      name: { es: 'El hielo se vuelve barro', en: 'Ice turns to mud' },
      text: {
        es: 'El calor derrite el glaciar y baja un lahar, un río de barro y rocas, por el valle del Huemules. En 1991 llevó bloques de un metro hasta 20 km {mtu}. En agosto de 1971 había sido peor: murieron muchas personas y mucho ganado, y se perdió el 80 % de la tierra de cultivo del valle {mtu}.',
        en: 'The heat melts the glacier and a lahar, a river of mud and rocks, comes down the Huemules valley. In 1991 it carried metre-sized blocks up to 20 km {mtu}. August 1971 had been worse: many people and much livestock died, and 80% of the valley’s farmland was lost {mtu}.',
      },
    },
    {
      id: 'refill', kind: 'inferred', cam: [2.2, -1.6, 24], target: [0.3, -5.2, 0], fit: 1.0, cut: 0, night: 0, pulse: 0.7, lake: -0.8, ...QUIET, swell: 0.35,
      name: { es: 'Se vuelve a cargar', en: 'It loads up again' },
      text: {
        es: 'Después de 1991 el suelo empezó a subir. Los satélites midieron unos 5 cm por año entre 1993 y 1999, y en el centro pudo pasar de 10 {prit04}. Entre 2004 y 2010 subió de 2 a 3 cm por año, empujado desde más abajo {del14}. Es lo que se espera si entra magma nuevo. Acá la hinchazón está muy exagerada.',
        en: 'After 1991 the ground began to rise. Satellites measured about 5 cm a year between 1993 and 1999, and in the centre it may have exceeded 10 {prit04}. Between 2004 and 2010 it rose 2 to 3 cm a year, pushed from deeper down {del14}. That is what you would expect if new magma were arriving. The swelling is greatly exaggerated here.',
      },
    },
    {
      id: 'y2011', kind: 'schematic', cam: [1.6, 4.3, 3.6], target: [-2.4, 1.9, -2.5], fit: 1.2, cut: 8, night: 0, pulse: 0.3, lake: -0.6, plumeKm: 2.6, plume: 0.7, ash: 0.3, fountKm: 0.05, fount: 0, swell: 0, ashfall: 0.3, cold: true, from: [-2.4, 1.42, -2.5], fissure: [[-2.0, 1.42, -2.85], [-2.4, 1.42, -2.5], [-2.75, 1.44, -2.05]],
      name: { es: '2011: tres agujeros en el hielo', en: '2011: three holes in the ice' },
      text: {
        es: 'El 26 de octubre de 2011 se abrieron tres cráteres en el borde sur-sudeste, de unos 200, 300 y 500 m {gvp}. Las columnas llegaron a 7,5 km sobre el volcán, casi todo vapor con algo de ceniza {nasa11}. Se evacuó a unas 140 personas, que volvieron a los pocos días {gvp}. El lugar exacto de las bocas es aproximado y la columna está achicada.',
        en: 'On 26 October 2011 three craters opened on the south-southeast edge, about 200, 300 and 500 m wide {gvp}. The plumes rose up to 7.5 km above the volcano, mostly steam with some ash {nasa11}. About 140 people were evacuated and went home within days {gvp}. The exact position of the vents is approximate and the plume is scaled down.',
      },
    },
  ],
  marks: [
    { at: [3.3, 1.75, 0.2], side: 'r', kind: 'measured', stages: [0], text: { es: 'Borde de la caldera', en: 'Caldera rim' } },
    { at: [2.4, 0.95, 4.2], side: 'r', kind: 'measured', stages: [0], text: { es: 'Salida del glaciar', en: 'Glacier outlet' } },
    { at: [0.1, 1.3, -0.5], side: 'l', kind: 'measured', stages: [0], text: { es: 'Hielo con ceniza', en: 'Ash-covered ice' } },
    { at: [1.65, -1.05, 0.05], side: 'r', kind: 'inferred', stages: [2, 4], text: { es: 'Magma de 1991', en: 'Magma of 1991' } },
    { at: [2.05, -5, 0.05], side: 'r', kind: 'inferred', stages: [2, 7], text: { es: 'Fuente de 1993 a 1999', en: '1993 to 1999 source' } },
    { at: [3.4, -9.0, 0.05], side: 'r', kind: 'inferred', stages: [2, 7], text: { es: 'Fuente de 2004 a 2010', en: '2004 to 2010 source' } },
    { at: [-6.2, 0.2, 0.05], side: 'l', kind: 'schematic', stages: [2], text: { es: 'Falla del hundimiento', en: 'Collapse fault' } },
    { at: [-3.4, 1.38, 0.05], side: 'l', kind: 'schematic', stages: [2, 4], text: { es: 'Hielo', en: 'Ice' } },
    { at: [1.65, 1.15, 3.2], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Grieta del 8 de agosto', en: 'Crack of 8 August' } },
    { at: [1.45, 0.3, 0.05], side: 'r', kind: 'schematic', stages: [4], text: { es: 'Basalto hacia la grieta', en: 'Basalt to the crack' } },
    { at: [0.05, 0.75, 0.05], side: 'l', kind: 'inferred', stages: [4], text: { es: 'Camino del 12 de agosto', en: 'Path of 12 August' } },
    { at: [5.6, 0.55, 5.4], side: 'r', kind: 'measured', stages: [6], text: { es: 'Valle del Huemules', en: 'Huemules valley' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 25 de marzo de 2025, a fin del verano).', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 25 March 2025, at the end of summer).' } },
    { kind: 'inferred', text: { es: 'La profundidad de los tres depósitos: el de 1991 sale de los minerales de la piedra pómez y los otros dos, de cómo se levantó el suelo.', en: 'The depth of the three reservoirs: the 1991 one comes from minerals in the pumice and the other two from how the ground rose.' } },
    { kind: 'schematic', text: { es: 'La forma y el tamaño del magma, las capas, las fallas, el espesor del hielo, el lugar exacto de las bocas de 1991 y 2011, las columnas y el recorrido del barro.', en: 'The shape and size of the magma, the layers, the faults, the thickness of the ice, the exact position of the 1991 and 2011 vents, the columns and the path of the mud.' } },
  ],
  sections: [
    {
      id: 'wind', h: { es: 'La ceniza que no se iba', en: 'The ash that would not leave' },
      p: [
        {
          es: 'La erupción fuerte duró días, pero el daño siguió meses y años. El viento de la Patagonia levantaba la ceniza una y otra vez, en tormentas que obligaron a evacuar en parte pueblos como Chile Chico y Los Antiguos entre septiembre y diciembre de 1991 {storm11}. En Puerto Deseado y San Julián, sobre el Atlántico, se veía apenas a unos cientos de metros {mtu}.',
          en: 'The violent eruption lasted days, but the damage went on for months and years. The Patagonian wind lifted the ash again and again, in storms that forced towns such as Chile Chico and Los Antiguos to be partly evacuated between September and December 1991 {storm11}. In Puerto Deseado and San Julián, on the Atlantic, visibility fell to a few hundred metres {mtu}.',
        },
        {
          es: 'Se llegó a creer que el volcán había vuelto a explotar, y era ceniza vieja en el aire {mtu}. Por eso, cuando un volcán de la cordillera tira mucha ceniza, el problema no termina con la erupción.',
          en: 'People came to believe the volcano had erupted again, when it was old ash in the air {mtu}. That is why, when an Andean volcano throws out a lot of ash, the problem does not end with the eruption.',
        },
      ],
    },
    {
      id: 'farms', h: { es: 'Un millón de ovejas', en: 'A million sheep' },
      p: [
        {
          es: 'En el valle del Ibáñez, en Chile, cayeron de medio metro a más de dos metros de ceniza, y se hundieron techos {wilson12}. En la estepa de Santa Cruz fue mucho menos, casi siempre de 1 a 50 mm, pero alcanzó para tapar el poco pasto y llenar las aguadas {wilson12}. Se calcula que murieron más de un millón de ovejas y miles de vacas entre los dos países {wilson12}.',
          en: 'In the Ibáñez valley, in Chile, half a metre to more than two metres of ash fell, and roofs collapsed {wilson12}. On the Santa Cruz steppe it was far less, mostly 1 to 50 mm, but enough to bury the sparse grass and fill the watering holes {wilson12}. More than a million sheep and thousands of cattle are estimated to have died across the two countries {wilson12}.',
        },
        {
          es: 'Los campos ya venían mal: sequía, lana barata y demasiados animales {wilson12}. Mover el ganado casi no sirvió, porque estaba débil, no había camiones que pudieran pasar ni a dónde llevarlo {wilson12}. Mucha gente se fue “por unas semanas” y no volvió. Un técnico de Perito Moreno estimó que dejó su campo hasta el 80 % de los ganaderos de la estepa {wilson12}.',
          en: 'The farms were already struggling: drought, cheap wool and too many animals {wilson12}. Moving the livestock hardly helped, because the animals were weak, trucks could not get through and there was nowhere to take them {wilson12}. Many people left “for a few weeks” and never came back. An agricultural officer from Perito Moreno estimated that up to 80% of the steppe’s ranchers abandoned their land {wilson12}.',
        },
      ],
    },
    {
      id: 'size', h: { es: '¿Qué tan grande fue 1991?', en: 'How big was 1991?' },
      p: [
        {
          es: 'Depende de cómo se cuente. La ceniza suelta ocupó unos 4,3 km³ {wilson12}; otro trabajo da hasta 7,6 {prit04}. Si se la aprieta hasta volverla roca maciza, quedan 2,7 km³ {kratz10}. Aun así, la de hace unos 17.400 años fue varias veces mayor {ho14}.',
          en: 'It depends on how you count. The loose ash took up about 4.3 km³ {wilson12}; another paper gives up to 7.6 {prit04}. Squeezed back into solid rock, it comes to 2.7 km³ {kratz10}. Even so, the one of about 17,400 years ago was several times larger {ho14}.',
        },
        {
          es: 'La nube de gas de azufre dio dos vueltas al mundo en dos semanas {mtu}. Y en la Antártida quedó tan marcada que en el hielo de la península se nota más que la del Pinatubo, que había explotado dos meses antes {ant22}.',
          en: 'The cloud of sulphur gas circled the world twice in two weeks {mtu}. And it left such a mark in Antarctica that in the ice of the Peninsula it shows up more than that of Pinatubo, which had erupted two months earlier {ant22}.',
        },
      ],
      charts: [{
        title: { es: 'Hasta dónde subió la columna', en: 'How high the column rose' }, domain: [0, 23],
        note: { es: 'En kilómetros. Las de 1991 se cuentan desde el nivel del mar; la de 2011, desde el volcán; la fuente de 1971 no lo aclara.', en: 'In kilometres. Those of 1991 are counted from sea level; that of 2011 from the volcano; the 1971 source does not say.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 5, text: { es: '5', en: '5' } }, { at: 10, text: { es: '10', en: '10' } }, { at: 15, text: { es: '15 km', en: '15 km' } }],
        rows: [
          { name: { es: 'Agosto de 1971 {mtu}', en: 'August 1971 {mtu}' }, from: 7, to: 14, value: { es: '7 a 14', en: '7 to 14' } },
          { name: { es: '8 y 9 de agosto de 1991 {kratz10}', en: '8 and 9 August 1991 {kratz10}' }, from: 0, to: 12, value: { es: '12', en: '12' } },
          { name: { es: '12 al 15 de agosto de 1991 {kratz10}', en: '12 to 15 August 1991 {kratz10}' }, from: 0, to: 18, value: { es: '18', en: '18' }, strong: true },
          { name: { es: 'Octubre de 2011 {nasa11}', en: 'October 2011 {nasa11}' }, from: 0, to: 7.5, value: { es: '7,5', en: '7.5' } },
        ],
      }],
    },
    {
      id: 'depth', h: { es: 'De dónde viene el magma', en: 'Where the magma comes from' },
      p: [
        {
          es: 'Las tres medidas no usan la misma vara. La de 1991 sale de la presión que guardaron los minerales, y se cuenta desde el suelo {kratz09}. Las otras salen de cómo se levantó el terreno, visto por radar desde satélites. El primer trabajo cuenta desde el nivel del mar y admite de 4 a 8 km {prit04}.',
          en: 'The three measurements do not use the same yardstick. The 1991 one comes from the pressure recorded by the minerals, counted from the ground {kratz09}. The others come from how the ground rose, as seen by satellite radar. The first paper counts from sea level and allows 4 to 8 km {prit04}.',
        },
        {
          es: 'Que en 2010 el empuje viniera de más abajo sugiere que el sistema se carga por partes, no que haya una sola olla de magma. En los meses justo antes de octubre de 2011 no hay imágenes de radar, así que no se sabe qué hizo el suelo al final {agu13}.',
          en: 'That the push came from deeper by 2010 suggests the system fills up in parts, rather than there being a single pot of magma. There are no radar images from the months just before October 2011, so nobody knows what the ground did at the end {agu13}.',
        },
      ],
      charts: [{
        title: { es: 'A qué profundidad se ubicó el magma', en: 'How deep the magma was placed' }, domain: [0, 12.5],
        note: { es: 'En kilómetros. La primera y la tercera, según los resúmenes; la segunda cuenta desde el nivel del mar.', en: 'In kilometres. The first and third as given in the abstracts; the second counts from sea level.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 2, text: { es: '2', en: '2' } }, { at: 4, text: { es: '4', en: '4' } }, { at: 6, text: { es: '6', en: '6' } }, { at: 8, text: { es: '8', en: '8' } }, { at: 10, text: { es: '10 km', en: '10 km' } }],
        rows: [
          { name: { es: '1991, base del depósito {kratz09}', en: '1991, base of the reservoir {kratz09}' }, from: 2, to: 3, value: { es: '2 a 3', en: '2 to 3' } },
          { name: { es: '1993 a 1999 {prit04}', en: '1993 to 1999 {prit04}' }, from: 4, to: 8, value: { es: '4 a 8', en: '4 to 8' } },
          { name: { es: '2004 a 2010 {del14}', en: '2004 to 2010 {del14}' }, from: 10, value: { es: '10', en: '10' }, strong: true },
        ],
      }],
    },
    {
      id: 'caldera', h: { es: '¿Cuándo se hundió la caldera?', en: 'When did the caldera sink?' },
      p: [
        {
          es: 'No hay acuerdo. Primero se pensó que se formó de una vez, en la gran erupción de hace unos 7.750 años {ns98}. Otros la relacionan con la de hace unos 17.400 {ho14}. Y las fotos aéreas muestran dos o quizás tres bordes, uno encimado con otro: serían varios hundimientos en distintas épocas {ori04}.',
          en: 'There is no agreement. At first it was thought to have formed all at once, in the great eruption of about 7,750 years ago {ns98}. Others link it to the one of about 17,400 years ago {ho14}. And aerial photos show two or perhaps three rims, one overlapping another: that would mean several collapses at different times {ori04}.',
        },
        {
          es: 'El volcán es mucho más viejo que su hueco: hace erupción desde hace cerca de un millón de años {ori04}. En nuestro corte dibujamos dos bordes.',
          en: 'The volcano is much older than its hollow: it has been erupting for about a million years {ori04}. Our section shows two rims.',
        },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        {
          es: 'Tiembla de a ratos. En octubre de 2024 hubo 160 sismos en un día {oct24}, y en agosto de 2025 más de 40 {tsur25}, con uno de magnitud 2,5 a 7,4 km de hondo {ago25}. Siempre siguió en alerta verde {oct24,ago25}. El 20 de octubre de 2026 en Chile había dos volcanes en amarilla, y el Hudson no era uno de ellos {rank26}. Desde el 28 de octubre de 2026 Chile ya no usa colores, sino una escala de 0 a 5 {eav26}.',
          en: 'It shakes now and then. In October 2024 there were 160 quakes in one day {oct24}, and in August 2025 more than 40 {tsur25}, with one of magnitude 2.5 at a depth of 7.4 km {ago25}. It stayed on green alert throughout {oct24,ago25}. On 20 October 2026 two volcanoes in Chile were on yellow, and Hudson was not one of them {rank26}. Since 28 October 2026 Chile no longer uses colours, but a scale from 0 to 5 {eav26}.',
        },
        {
          es: 'Verde no quiere decir sin peligro. Las autoridades avisan que puede haber explosiones chicas de golpe, sin señales antes {oct24}. Es el número 12 en la lista de volcanes con más riesgo de Chile {rank26}. En 1991 el país no tenía un observatorio de volcanes; hoy lo vigilan todo el tiempo {innova26}.',
          en: 'Green does not mean safe. The authorities warn that small explosions can happen suddenly, with no signs beforehand {oct24}. It ranks 12th among Chile’s highest-risk volcanoes {rank26}. In 1991 the country had no volcano observatory; today it is watched all the time {innova26}.',
        },
        {
          es: 'Si cae ceniza cerca tuyo, quedate adentro, tapá las rendijas y cubrite la nariz y la boca. Sacala del techo en seco y de a poco: mojada pesa como cemento {wilson12}. Los avisos oficiales son los de Sernageomin en Chile y SEGEMAR en Argentina.',
          en: 'If ash falls near you, stay indoors, seal gaps and cover your nose and mouth. Clear it off the roof while dry and little by little: wet, it is as heavy as cement {wilson12}. Official notices come from Sernageomin in Chile and SEGEMAR in Argentina.',
        },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace unos 17.400 años', en: 'About 17,400 years ago' }, what: { es: 'La mayor que se le conoce: más de 20 km³ {ho14}.', en: 'The largest known: over 20 km³ {ho14}.' } },
    { date: { es: 'Hace unos 7.750 años', en: 'About 7,750 years ago' }, what: { es: 'Explosión muy violenta de magma con agua {ns98}. Otro trabajo la ubica hace 7.900 a 8.400 años {coch16}.', en: 'A very violent explosion of magma and water {ns98}. Another paper places it 7,900 to 8,400 years ago {coch16}.' } },
    { date: { es: 'Hace unos 3.900 años', en: 'About 3,900 years ago' }, what: { es: 'Otra grande {ho14}: su ceniza aparece en Chubut {raga25} y en las islas Malvinas, a 1.280 km {falk21}.', en: 'Another large one {ho14}: its ash is found in Chubut, Argentina {raga25}, and in the Falkland Islands, 1,280 km away {falk21}.' } },
    { date: { es: 'Agosto de 1971', en: 'August 1971' }, what: { es: 'Columna de 7 a 14 km y lahares mortales en el valle del Huemules {mtu}.', en: 'A column of 7 to 14 km and deadly lahars in the Huemules valley {mtu}.' } },
    { date: { es: '8 y 9 de agosto de 1991', en: '8 and 9 August 1991' }, what: { es: 'Basalto por una grieta; columna de 12 km {kratz10}.', en: 'Basalt from a crack; a 12 km column {kratz10}.' } },
    { date: { es: '12 al 15 de agosto de 1991', en: '12 to 15 August 1991' }, what: { es: 'La fase mayor: columna de 18 km y ceniza hasta el Atlántico {kratz10,mtu}.', en: 'The main phase: an 18 km column and ash as far as the Atlantic {kratz10,mtu}.' } },
    { date: { es: '26 de octubre a principios de noviembre de 2011', en: '26 October to early November 2011' }, what: { es: 'Tres cráteres nuevos, vapor y algo de ceniza {gvp}.', en: 'Three new craters, steam and some ash {gvp}.' } },
  ],
};
