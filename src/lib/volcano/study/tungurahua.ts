import type { VolcanoStudyData } from './types';
import { TUNGURAHUA_REFS } from './tungurahuaRefs';

/*
 * Tungurahua por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: es el tercer volcán que crece en el mismo lugar, y una ciudad aprendió a vivir al lado.
 */
const QUIET = { plumeKm: 0.3, plume: 0, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const TUNGURAHUA: VolcanoStudyData = {
  num: 352080, dataUrl: '/data/volcano/tungurahua', model: 'tungurahua', imageDate: '2025-12-06', photoZoom: 1.3, refs: TUNGURAHUA_REFS,
  intro: { es: 'Se levanta más de 3.000 m sobre la ciudad de Baños, en el centro del Ecuador. Es el tercer volcán que crece en el mismo lugar: los dos anteriores se derrumbaron hacia el oeste. Entre 1999 y 2016 estuvo en erupción, y la gente de alrededor aprendió a vigilarlo. Hoy descansa. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.', en: 'It rises more than 3,000 m above the town of Baños, in central Ecuador. It is the third volcano to grow in the same place: the two before it collapsed towards the west. Between 1999 and 2016 it was erupting, and the people around it learned to watch it. Today it is resting. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [10.6, 7.6, 11.4], target: [0, 3.1, 0.6], fit: 1.2, cut: 8, night: 0, pulse: 0.05, lake: -3.4, ...QUIET, from: [0, 4.83, 0],
      name: { es: 'Una montaña de 5.023 m', en: 'A 5,023 m mountain' },
      text: { es: 'El cráter mide unos 400 m de ancho y está corrido hacia el noroeste de la cima {hall13}. Mirá la diferencia entre los lados: el oeste y el noroeste son lisos, porque son la parte joven. Hacia el este quedan los restos gastados de los volcanes anteriores {bablon18,aravena24}.', en: 'The crater is about 400 m wide and sits northwest of the summit {hall13}. Look at the difference between the sides: the west and northwest are smooth, because they are the young part. To the east are the worn remains of the earlier volcanoes {bablon18,aravena24}.' },
    },
    {
      id: 'deep', kind: 'inferred', cam: [5.4, -1.6, 33], target: [0, -3.7, 0], fit: 1.0, cut: 0, night: 0, pulse: 0.5, lake: -3.4, ...QUIET, from: [0, 4.83, 0],
      name: { es: 'Dos depósitos de magma', en: 'Two magma stores' },
      text: { es: 'Los minerales de la lava de 2006 cuentan dos paradas: una a 15 o 16 km de profundidad y otra a entre 8 y 10 km {andujar17}. En agosto de ese año entró magma nuevo de abajo en el depósito de arriba, y eso disparó la explosión {andujar17}. Contamos las profundidades desde la cima. La forma es un dibujo.', en: 'Minerals in the 2006 lava tell of two stops: one 15 or 16 km deep and another between 8 and 10 km {andujar17}. In August of that year new magma from below entered the upper store, and that set off the explosion {andujar17}. We count the depths from the summit. The shape is a drawing.' },
    },
    {
      id: 'third', kind: 'inferred', cam: [4.6, 5.6, 12.6], target: [1.2, 2.9, 0], fit: 1.2, cut: 0, night: 0, pulse: 0.2, lake: -3.4, ...QUIET, from: [0, 4.83, 0],
      name: { es: 'El tercero en el mismo lugar', en: 'The third in the same place' },
      text: { es: 'Hace unos 3.000 años se cayó el lado oeste del volcán anterior, y el actual creció adentro del hueco {bablon18}. En el corte, la capa clara inclinada es la superficie de aquel derrumbe. Lo que está encima es el cono nuevo. Dónde pasa exactamente ese límite por dentro es una estimación nuestra.', en: 'About 3,000 years ago the west side of the previous volcano fell away, and today’s grew inside the gap {bablon18}. In the cut, the pale sloping layer is the surface of that collapse. What lies on top is the new cone. Exactly where that boundary runs inside is our own estimate.' },
    },
    {
      id: 'aug2006', kind: 'schematic', cam: [20, 13.5, 21], target: [-0.4, 8.6, 0], fit: 1.15, cut: 8, night: 0.45, pulse: 1, lake: 4.8, plumeKm: 13, plume: 1, ash: 0.9, fountKm: 0.9, fount: 0.9, swell: 0, ashfall: 0.45, bolts: true, from: [0, 4.83, 0], flow: 'ash', flowSet: 'pdc', flowKm: 8.6,
      name: { es: 'La noche del 16 de agosto de 2006', en: 'The night of 16 August 2006' },
      text: { es: 'Fue la erupción más grande del período {romero17}. La columna llegó a entre 16 y 18 km de altura según un trabajo {aravena24}, y a unos 22 según otro {hall13}. Más de 30 nubes ardientes bajaron por las quebradas, y las mayores llegaron a los ríos {hall13}. Los recorridos siguen la pendiente y no son un mapa de peligro.', en: 'It was the largest eruption of the period {romero17}. The column reached between 16 and 18 km according to one study {aravena24}, and about 22 according to another {hall13}. More than 30 burning clouds ran down the ravines, and the largest reached the rivers {hall13}. The routes follow the slope and are not a hazard map.' },
    },
    {
      id: 'plug', kind: 'inferred', cam: [1.3, 5.3, 4.4], target: [0, 4.25, 0], fit: 1.15, cut: 0, night: 0.1, pulse: 1, lake: 4.55, plumeKm: 2.2, plume: 0.85, ash: 0.85, fountKm: 0.2, fount: 0.7, swell: 0, burst: 9, from: [0, 4.83, 0],
      name: { es: 'El tapón de julio de 2013', en: 'The plug of July 2013' },
      text: { es: 'Después de dos meses de calma, la lava que había quedado arriba se endureció y selló el conducto {gaunt20}. Debajo se juntó gas en una zona de varios cientos de metros, hasta que el 14 de julio el tapón no aguantó {gaunt20}. La explosión vació los dos kilómetros de arriba del conducto {gaunt20}.', en: 'After two quiet months, the lava left near the top hardened and sealed the conduit {gaunt20}. Below it gas gathered in a zone several hundred metres thick, until on 14 July the plug gave way {gaunt20}. The explosion emptied the top two kilometres of the conduit {gaunt20}.' },
    },
    {
      id: 'flank', kind: 'inferred', cam: [4.4, 4.9, 10.6], target: [1.5, 3.1, 0], fit: 1.2, cut: 0, night: 0, pulse: 0.7, lake: 4.6, plumeKm: 0.9, plume: 0.4, ash: 0.4, fountKm: 0.05, fount: 0.2, swell: 1, from: [0, 4.83, 0],
      name: { es: 'El lado que se hincha', en: 'The side that swells' },
      text: { es: 'En noviembre de 2015 la ladera oeste se levantó hasta 3,5 cm en tres semanas {hickey20}. La explicación propuesta es que el magma se metió por la superficie del viejo derrumbe, que es un punto débil {hickey20}. Eso empuja la ladera y podría ayudar a que un día vuelva a caerse {hickey20}. El movimiento está muy exagerado.', en: 'In November 2015 the west slope rose by up to 3.5 cm in three weeks {hickey20}. The proposed explanation is that magma pushed in along the surface of the old collapse, which is a weak spot {hickey20}. That presses on the slope and could one day help it fall again {hickey20}. The movement is greatly exaggerated.' },
    },
    {
      id: 'mud', kind: 'schematic', cam: [7.6, 9.2, 15.4], target: [0.6, 2.7, 2.6], fit: 1.2, cut: 8, night: 0, pulse: 0.05, lake: -3.4, ...QUIET, from: [0, 4.83, 0], flow: 'mud', flowSet: 'barro', flowKm: 10,
      name: { es: 'Lluvia y barro', en: 'Rain and mud' },
      text: { es: 'El peligro más repetido no fue la lava: fue la lluvia. Arrastra la ceniza suelta y baja como barro por las quebradas. En 15 años de erupciones se registraron más de 800 de estas bajadas, que cortan las rutas {igweb}. Al norte, la quebrada Vazcún termina en Baños. Los recorridos siguen la pendiente y no son un mapa de peligro.', en: 'The most frequent danger was not lava: it was rain. It carries away loose ash and comes down the ravines as mud. In 15 years of eruptions more than 800 of these flows were recorded, and they cut the roads {igweb}. To the north, the Vazcún ravine ends in Baños. The routes follow the slope and are not a hazard map.' },
    },
  ],
  marks: [
    { at: [0, 4.86, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Cráter', en: 'Crater' } },
    { at: [-2.2, 1.95, 7.6], side: 'l', kind: 'measured', stages: [0, 6], text: { es: 'Baños', en: 'Baños' } },
    { at: [1.7, -4.1, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito de arriba', en: 'Upper store' } },
    { at: [3.0, -10.9, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito profundo', en: 'Deep store' } },
    { at: [2.4, 2.92, 0.05], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Superficie del derrumbe', en: 'Collapse surface' } },
    { at: [0.75, 3.95, 0.05], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Cono nuevo', en: 'New cone' } },
    { at: [-2.2, 3.3, 0.05], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Volcanes anteriores', en: 'Earlier volcanoes' } },
    { at: [-0.03, 4.6, 0.05], side: 'r', kind: 'inferred', stages: [4], text: { es: 'Tapón', en: 'Plug' } },
    { at: [0, 4.2, 0.05], side: 'l', kind: 'inferred', stages: [4], text: { es: 'Gas acumulado', en: 'Trapped gas' } },
    { at: [2.4, 2.75, 0.05], side: 'r', kind: 'inferred', stages: [5], text: { es: 'Magma metido en la ladera', en: 'Magma inside the slope' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 6 de diciembre de 2025).', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 6 December 2025).' } },
    { kind: 'inferred', text: { es: 'La profundidad de los dos depósitos, el tapón de 2013 y el magma metido en la ladera oeste.', en: 'The depth of the two stores, the 2013 plug and the magma inside the west slope.' } },
    { kind: 'schematic', text: { es: 'La forma del magma, el límite entre el cono nuevo y el volcán anterior, las capas de roca, las nubes y los recorridos de ceniza y barro.', en: 'The shape of the magma, the boundary between the new cone and the previous volcano, the rock layers, the clouds and the routes of ash and mud.' } },
  ],
  sections: [
    {
      id: 'three', h: { es: 'Dos volcanes caídos y uno en pie', en: 'Two fallen volcanoes and one standing' },
      p: [
        { es: 'El primero empezó hace unos 293.000 años y se apagó hace unos 79.000 {bablon18}. Su cima estaba unos 2 km al sudeste de la actual {aravena24}. Después de unos 50.000 años de calma se le cayó el lado oeste, y ahí nació el segundo {bablon18}. El segundo también se derrumbó hacia el oeste, hace unos 3.000 años {bablon18,aravena24}.', en: 'The first began about 293,000 years ago and died out about 79,000 years ago {bablon18}. Its summit was about 2 km southeast of today’s {aravena24}. After some 50,000 years of calm its west side fell away, and the second was born there {bablon18}. The second also collapsed to the west, about 3,000 years ago {bablon18,aravena24}.' },
        { es: 'El tercero, el de hoy, crece más rápido que los otros: suma unos 2,5 km³ de roca cada mil años, contra 0,6 y 0,9 de los anteriores {bablon18}. Son estimaciones con bastante margen de error.', en: 'The third, today’s, grows faster than the others: it adds about 2.5 km³ of rock every thousand years, against 0.6 and 0.9 for the earlier ones {bablon18}. These are estimates with a fairly wide margin of error.' },
      ],
      charts: [{
        title: { es: 'Cuándo estuvo activo cada uno', en: 'When each one was active' }, domain: [0, 300],
        note: { es: 'En miles de años antes de hoy. El actual es la barra corta junto al cero.', en: 'In thousands of years before today. The current one is the short bar next to zero.' },
        ticks: [{ at: 0, text: { es: 'hoy', en: 'today' } }, { at: 100, text: { es: '100', en: '100' } }, { at: 200, text: { es: '200', en: '200' } }, { at: 300, text: { es: '300', en: '300' } }],
        rows: [
          { name: { es: 'Primer volcán {bablon18}', en: 'First volcano {bablon18}' }, from: 79, to: 293, value: { es: '293 a 79', en: '293 to 79' } },
          { name: { es: 'Segundo volcán {bablon18}', en: 'Second volcano {bablon18}' }, from: 3, to: 29, value: { es: '29 a 3', en: '29 to 3' } },
          { name: { es: 'El de hoy {bablon18}', en: 'Today’s {bablon18}' }, from: 0, to: 3, value: { es: 'desde hace 3', en: 'for the last 3' }, strong: true },
        ],
      }],
    },
    {
      id: 'town', h: { es: 'Una ciudad evacuada tres meses', en: 'A town evacuated for three months' },
      p: [
        { es: 'Cuando el volcán despertó, en octubre de 1999, el ejército sacó a unas 26.000 personas de Baños y sus alrededores {mothes15}. La gran erupción no llegó, los hoteles cerraron y la gente volvió en enero de 2000, enojada con los científicos. Algunos hoteleros llegaron a amenazarlos con machetes {mothes15}.', en: 'When the volcano woke, in October 1999, the army removed about 26,000 people from Baños and its surroundings {mothes15}. The big eruption did not come, the hotels closed and people returned in January 2000, angry with the scientists. Some hotel owners went as far as threatening them with machetes {mothes15}.' },
        { es: 'La confianza se rearmó de a poco. El Instituto Geofísico puso un observatorio cerca, habló todas las semanas por la radio local, y vecinos voluntarios, los vigías, empezaron a avisar por radio lo que veían, a toda hora {mothes15}.', en: 'Trust was rebuilt little by little. The Geophysical Institute set up an observatory nearby, spoke every week on local radio, and volunteer neighbours, the “vigías”, began reporting by radio what they saw, at any hour {mothes15}.' },
      ],
    },
    {
      id: 'night', h: { es: 'La prueba: agosto de 2006', en: 'The test: August 2006' },
      p: [
        { es: 'Esa noche varios pueblos se evacuaron antes de lo peor, que llegó pasada la medianoche. En la zona de Juive Grande las nubes ardientes taparon o quemaron unas 60 casas que ya estaban vacías {mothes15}. En Palitagua, del lado sur, murieron personas que no quisieron irse: seis según un trabajo {hall13} y cinco según otro {mothes15}.', en: 'That night several villages were evacuated before the worst, which came after midnight. In the Juive Grande area the burning clouds buried or scorched about 60 homes that were already empty {mothes15}. In Palitagua, on the south side, people who would not leave died: six according to one study {hall13} and five according to another {mothes15}.' },
        { es: 'Las nubes ardientes recorrieron entre 7,5 y 8,6 km, y taparon por un tiempo los ríos Chambo y Puela {hall13}. Las más rápidas que se midieron iban a unos 30 m por segundo, más de 100 km por hora {hall13}.', en: 'The burning clouds travelled between 7.5 and 8.6 km, and for a time dammed the Chambo and Puela rivers {hall13}. The fastest ones measured moved at about 30 m per second, more than 100 km per hour {hall13}.' },
      ],
    },
    {
      id: 'breath', h: { es: 'Un volcán que crece por fuera y por dentro', en: 'A volcano that grows outside and inside' },
      p: [
        { es: 'Entre 2003 y 2009 toda la zona se levantó unos 8 mm por año, porque a un depósito profundo entraban unos 7 millones de m³ de magma por año {champenois14}. Ese trabajo lo ubica 11,5 km por debajo del nivel del mar. Otro, con datos de 2011 a 2014, encuentra uno a unos 10 km bajo la cima, y calcula que salió a la superficie algo más de la mitad del magma que entraba {muller18}.', en: 'Between 2003 and 2009 the whole area rose by about 8 mm a year, because some 7 million m³ of magma a year were entering a deep store {champenois14}. That study places it 11.5 km below sea level. Another, with data from 2011 to 2014, finds one about 10 km below the summit, and calculates that slightly more than half of the incoming magma reached the surface {muller18}.' },
        { es: 'El resto se queda adentro. En la erupción de febrero de 2008 la ladera oeste subió hasta 17,5 cm, y el magma que se metió en el cono fue casi tanto como el que salió {biggs10}. Así también crece una montaña.', en: 'The rest stays inside. In the February 2008 eruption the west slope rose by up to 17.5 cm, and the magma that pushed into the cone was almost as much as what came out {biggs10}. That is another way a mountain grows.' },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        { es: 'Terminó su última erupción en marzo de 2016. En el sobrevuelo del 28 de octubre de 2026 solo tenía salidas de gas muy débiles, que desde el avión no se llegaban a detectar {ig26}. El Instituto Geofísico no espera que despierte en los próximos meses o años {igweb}.', en: 'Its last eruption ended in March 2016. On the overflight of 28 October 2026 it had only very weak gas vents, which could not be detected from the plane {ig26}. The Geophysical Institute does not expect it to wake in the coming months or years {igweb}.' },
        { es: 'Pero sigue activo. Más de 25.000 personas viven en zonas que una erupción podría alcanzar {aravena24}. Un cálculo de 2024 da que, si se repitiera una erupción como la de agosto de 2006, la probabilidad de que una nube ardiente llegue a Baños sería de alrededor del 13 % {aravena24}. Los avisos oficiales son los del Instituto Geofísico y la Secretaría de Gestión de Riesgos.', en: 'But it is still active. More than 25,000 people live in areas an eruption could reach {aravena24}. A 2024 calculation finds that, if an eruption like that of August 2006 happened again, the probability of a burning cloud reaching Baños would be around 13% {aravena24}. Official notices come from the Instituto Geofísico and the Secretaría de Gestión de Riesgos.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace unos 3.000 años', en: 'About 3,000 years ago' }, what: { es: 'Se derrumba el lado oeste del segundo volcán {bablon18}. Deja unos 3 km³ de escombros {aravena24}.', en: 'The west side of the second volcano collapses {bablon18}. It leaves about 3 km³ of debris {aravena24}.' } },
    { date: { es: '1773 a 1782', en: '1773 to 1782' }, what: { es: 'Nubes ardientes hasta la zona de Baños y una colada gruesa en Juive Chico {aravena24}.', en: 'Burning clouds reach the Baños area, with a thick lava flow at Juive Chico {aravena24}.' } },
    { date: { es: '1885 a 1888', en: '1885 to 1888' }, what: { es: 'Ceniza, nubes ardientes hacia el oeste, barro y una colada cerca de Cusúa {aravena24}.', en: 'Ash, burning clouds to the west, mudflows and a lava flow near Cusúa {aravena24}.' } },
    { date: { es: '1916 a 1925', en: '1916 to 1925' }, what: { es: 'Nubes ardientes, sobre todo del lado oeste, con poco efecto en Baños {aravena24}.', en: 'Burning clouds, mostly on the west side, with little effect on Baños {aravena24}.' } },
    { date: { es: 'Octubre de 1999', en: 'October 1999' }, what: { es: 'Vuelve la actividad y se evacúa Baños por tres meses {mothes15}.', en: 'Activity returns and Baños is evacuated for three months {mothes15}.' } },
    { date: { es: '16 y 17 de agosto de 2006', en: '16–17 August 2006' }, what: { es: 'La erupción más grande del período {romero17}. Arroja en total unos 0,1 km³ de material {hall13}.', en: 'The largest eruption of the period {romero17}. It throws out about 0.1 km³ of material in all {hall13}.' } },
    { date: { es: '14 de julio de 2013', en: '14 July 2013' }, what: { es: 'Salta el tapón del conducto. La columna sube 8,8 km sobre el cráter {gaunt20}.', en: 'The plug in the conduit bursts. The column rises 8.8 km above the crater {gaunt20}.' } },
    { date: { es: '1 de febrero de 2014', en: '1 February 2014' }, what: { es: 'Dos explosiones con apenas dos días de aviso en los sismógrafos {romero17}.', en: 'Two explosions with barely two days of warning on the seismographs {romero17}.' } },
    { date: { es: 'Marzo de 2016', en: 'March 2016' }, what: { es: 'Termina el período que había empezado en 1999 {ig26}.', en: 'The period that began in 1999 comes to an end {ig26}.' } },
  ],
};
