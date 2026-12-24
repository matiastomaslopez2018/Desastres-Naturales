import type { VolcanoStudyData } from './types';
import { SHEVELUCH_REFS } from './sheveluchRefs';

/*
 * Sheveluch por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un domo de lava que creció 42 años, voló en una mañana y ya vuelve a crecer. Los dos relieves, antes y después, son medidos.
 */
export const SHEVELUCH: VolcanoStudyData = {
  num: 300270, dataUrl: '/data/volcano/sheveluch', model: 'sheveluch', imageDate: '2026-08-16', photoFile: 'photo.jpg', refs: SHEVELUCH_REFS,
  intro: { es: 'El Sheveluch está en Kamchatka, en el extremo este de Rusia. En abril de 2023 una explosión le arrancó el domo de lava que había crecido durante 42 años. Acá podés ver la montaña medida desde satélite antes y después. El bloque mide 16 × 16 km y está girado: lo mirás desde el sur, con el oeste a la izquierda. La altura y la profundidad no están exageradas.', en: 'Sheveluch is in Kamchatka, in the far east of Russia. In April 2023 an explosion tore away the lava dome that had grown for 42 years. Here you can see the mountain measured from satellite before and after. The block is 16 × 16 km and is turned: you look from the south, with west on the left. Height and depth are not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-1.6, 8.6, 12.6], target: [-0.8, 1.3, 0.2], fit: 1.75, cut: 8, night: 0, grow: 1, pulse: 0.4, lake: 2.0, plumeKm: 1.0, plume: 0.5, ash: 0.2, fountKm: 0.05, fount: 0, swell: 0, from: [0, 2.3, 0],
      name: { es: 'Dos volcanes en uno', en: 'Two volcanoes in one' },
      text: { es: 'A la derecha está el Viejo Sheveluch, la parte más alta. En el medio, el cráter del Joven Sheveluch, el que está activo, con un domo de lava adentro {girina23}. A la izquierda se ve otro domo, que nació en 2024 en la ladera {girina24}. Todo lo que está pelado hacia tu lado lo taparon las erupciones.', en: 'On the right is Old Sheveluch, the highest part. In the middle is the crater of Young Sheveluch, the active one, with a lava dome inside {girina23}. On the left you can see another dome, born in 2024 on the slope {girina24}. All the bare ground on your side was buried by eruptions.' },
    },
    {
      id: 'inside', kind: 'inferred', cam: [1.6, -5.6, 44], target: [-0.2, -8.9, 0], fit: 1.05, cut: 0, night: 0, grow: 1, pulse: 0.8, lake: 2.0, plumeKm: 1.0, plume: 0.5, ash: 0.2, fountKm: 0.05, fount: 0, swell: 0, from: [0, 2.3, 0],
      name: { es: 'Dos depósitos, uno muy hondo', en: 'Two reservoirs, one very deep' },
      text: { es: 'Los sismos marcan un depósito chico a entre 4,5 y 6 km de profundidad y otro a entre 16 y 25 km {shakirova26}. Los cristales de la lava, que guardan la presión a la que se formaron, dan profundidades parecidas {gorbach20}. Cuando sube magma caliente del de abajo, empuja al de arriba. La forma de los dos es un dibujo.', en: 'Earthquakes point to a small reservoir between 4.5 and 6 km deep and another between 16 and 25 km {shakirova26}. Crystals in the lava, which record the pressure they formed at, give similar depths {gorbach20}. When hot magma rises from the lower one, it pushes the upper one. The shape of both is a drawing.' },
    },
    {
      id: 'dome', kind: 'measured', cam: [2.3, 3.3, 6.0], target: [0.75, 2.0, 0], fit: 1.2, cut: 0, night: 0.2, grow: 0, pulse: 1, lake: 2.45, plumeKm: 0.8, plume: 0.45, ash: 0.2, fountKm: 0.05, fount: 0, swell: 0.03, from: [0, 2.66, 0],
      name: { es: 'Un tapón que creció 42 años', en: 'A plug that grew for 42 years' },
      text: { es: 'En agosto de 1980 empezó a salir en el cráter una lava tan espesa que no corre: se amontona y forma un domo {girina23}. En abril de 2023 ya medía 650 m de alto y tenía 0,53 km³ de roca {zharinov24}. Este relieve es el de noviembre de 2022, cinco meses antes de la explosión {arcticdem}. Las capas de adentro son un dibujo.', en: 'In August 1980 lava so thick that it does not flow began to come out in the crater: it piles up and forms a dome {girina23}. By April 2023 it was 650 m high and held 0.53 km³ of rock {zharinov24}. This terrain is from November 2022, five months before the explosion {arcticdem}. The layers inside are a drawing.' },
    },
    {
      id: 'blast', kind: 'schematic', cam: [-9.6, 9.8, 30], target: [-0.6, 7.6, 0], fit: 1.15, cut: 8, night: 0.35, grow: 1, growFrom: 0, pulse: 1, lake: 2.2, plumeKm: 15.5, plume: 1, ash: 1, fountKm: 0.4, fount: 0.6, swell: 0, ashfall: 0.5, bolts: true, flow: 'ash', flowSet: 'sur', flowKm: 12, flowSize: 1.3, from: [0, 2.3, 0],
      name: { es: '11 de abril de 2023: vuela el domo', en: '11 April 2023: the dome blows up' },
      text: { es: 'Explotó de noche y siguió casi sin parar hasta el 13 {girina23}. Las explosiones más fuertes llevaron ceniza hasta unos 18 km de altura sobre el mar {girina23}. Hacia el sudeste bajó una nube ardiente enorme, que llegó a entre 25 y 30 km, mucho más allá de este bloque {zharinov24}.', en: 'It exploded at night and went on almost without a break until the 13th {girina23}. The strongest blasts carried ash to about 18 km above sea level {girina23}. A huge searing cloud ran down to the southeast and reached 25 to 30 km, far beyond this block {zharinov24}.' },
    },
    {
      id: 'again', kind: 'measured', cam: [2.3, 3.3, 6.0], target: [0.75, 2.0, 0], fit: 1.2, cut: 0, night: 0.2, grow: 1, pulse: 0.9, lake: 2.0, plumeKm: 0.8, plume: 0.45, ash: 0.1, fountKm: 0.05, fount: 0, swell: 0, from: [0, 2.3, 0],
      name: { es: 'Cinco semanas después', en: 'Five weeks later' },
      text: { es: 'El mismo corte, con el relieve del 18 de mayo de 2023 {arcticdem}. Donde estaba el domo quedó un cráter de 2 a 3 km de ancho {zharinov24}. Pero mirá el fondo: ya hay otro domo creciendo. Compará con la etapa 3. El color y las capas de la roca son un dibujo.', en: 'The same cut, with the terrain of 18 May 2023 {arcticdem}. Where the dome stood there was now a crater 2 to 3 km wide {zharinov24}. But look at the floor: another dome is already growing. Compare it with stage 3. The colour and layers of the rock are a drawing.' },
    },
    {
      id: 'second', kind: 'inferred', cam: [-5.6, 2.7, 13.2], target: [-3.0, 0.2, 0], fit: 1.15, cut: 0, night: 0.2, grow: 1, pulse: 0.9, lake: 2.0, plumeKm: 0.9, plume: 0.5, ash: 0.1, fountKm: 0.05, fount: 0, swell: 0, from: [-5.3, 1.75, 0],
      name: { es: 'El magma encuentra otra salida', en: 'The magma finds another way out' },
      text: { es: 'En abril de 2024 apareció lava en la ladera, a unos 5,5 km del cráter {shakirova26}. En seis semanas hizo un domo de 800 × 500 m y 100 m de alto {girina24}. Era otro magma, que venía de más abajo, de entre 16 y 24 km {gorbach25}. Creen que la explosión de 2023 le sacó peso al sistema y lo ayudó a subir {shakirova26}.', en: 'In April 2024 lava appeared on the slope, about 5.5 km from the crater {shakirova26}. In six weeks it built a dome 800 × 500 m wide and 100 m high {girina24}. It was a different magma, from further down, between 16 and 24 km {gorbach25}. The 2023 explosion is thought to have taken weight off the system and helped it rise {shakirova26}.' },
    },
    {
      id: 'snow', kind: 'schematic', cam: [-3.4, 9.0, 14.6], target: [0.2, 0.9, 1.6], fit: 1.2, cut: 8, night: 0.2, grow: 1, pulse: 0.4, lake: 2.0, plumeKm: 1.2, plume: 0.6, ash: 0.4, fountKm: 0.05, fount: 0, swell: 0, ashfall: 0.3, flow: 'mud', flowSet: 'lluvia', from: [0, 2.3, 0],
      name: { es: 'El barro lo hace la nieve', en: 'Snow makes the mud' },
      text: { es: 'En otros volcanes el barro baja con la lluvia. Acá no: los anillos de 126 árboles golpeados muestran que el 95 % de las avalanchas de barro fue entre octubre y mayo {salaorni16}. Es cuando hay nieve, y el material caliente la derrite de golpe {salaorni16}. Los caminos salen de la forma del terreno. No es un mapa de peligro.', en: 'At other volcanoes mud comes down with the rain. Not here: the rings of 126 damaged trees show that 95% of the mudflows came between October and May {salaorni16}. That is when there is snow, and hot material melts it all at once {salaorni16}. The routes come from the shape of the terrain. This is not a hazard map.' },
    },
  ],
  marks: [
    { at: [0, 2.3, 0], side: 'r', kind: 'measured', stages: [0, 1], text: { es: 'Cráter activo', en: 'Active crater' } },
    { at: [3.55, 3.25, -1.0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Viejo Sheveluch', en: 'Old Sheveluch' } },
    { at: [-5.3, 1.72, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Domo de 2024', en: '2024 dome' } },
    { at: [-5.3, 1.66, 0.1], side: 'r', kind: 'measured', stages: [5], text: { es: 'Domo de 2024', en: '2024 dome' } },
    { at: [1.8, -3.6, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito: de 4,5 a 6 km', en: 'Reservoir: 4.5 to 6 km' } },
    { at: [2.0, -15.4, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito: de 16 a 25 km', en: 'Reservoir: 16 to 25 km' } },
    { at: [0.5, 2.38, 0.05], side: 'r', kind: 'measured', stages: [2], text: { es: 'Domo de 1980 a 2023', en: 'Dome of 1980 to 2023' } },
    { at: [0.35, 2.12, 0.05], side: 'r', kind: 'measured', stages: [4], text: { es: 'Domo nuevo', en: 'New dome' } },
    { at: [-4.8, -2.4, 0.1], side: 'l', kind: 'schematic', stages: [5], text: { es: 'Camino nuevo del magma', en: 'New magma path' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve. Cerca del cráter, dos mediciones desde satélite: 19 de noviembre de 2022 y 18 de mayo de 2023 (ArcticDEM). Más afuera, Copernicus DEM, con datos de 2010 a 2014. Después de mayo de 2023 el domo siguió cambiando. La foto es del 16 de agosto de 2026 (Sentinel-2), con cuatro nubes chicas tapadas con otros dos días.', en: 'The terrain. Near the crater, two satellite measurements: 19 November 2022 and 18 May 2023 (ArcticDEM). Further out, Copernicus DEM, with data from 2010 to 2014. After May 2023 the dome kept changing. The photo is from 16 August 2026 (Sentinel-2), with four small clouds patched from two other days.' } },
    { kind: 'inferred', text: { es: 'Los dos depósitos y su profundidad: se deducen de los sismos y de los cristales de la lava.', en: 'The two reservoirs and their depth: deduced from earthquakes and from crystals in the lava.' } },
    { kind: 'schematic', text: { es: 'La forma de los depósitos y de los conductos, y las capas de roca. También las nubes de ceniza y los caminos del barro.', en: 'The shape of the reservoirs and conduits, and the rock layers. Also the ash clouds and the mud routes.' } },
  ],
  sections: [
    {
      id: 'reach', h: { es: '¿Llega a algún pueblo?', en: 'Does it reach any village?' },
      p: [
        { es: 'El pueblo más cercano es Kliuchí, a unos 45 km, y las nubes ardientes no llegaron tan lejos. En abril de 2023 le cayeron 7 u 8 cm de ceniza {zharinov24}.', en: 'The nearest village is Klyuchi, about 45 km away, and the searing clouds did not get that far. In April 2023, 7 to 8 cm of ash fell there {zharinov24}.' },
        { es: 'Una cuadrilla de leñadores acampaba a 18 km del volcán. A las 6 de la mañana oyeron un estruendo, juntaron sus cosas y se fueron. Cuando volvieron a la tarde, el campamento estaba quemado y enterrado {zharinov24}.', en: 'A crew of loggers was camping 18 km from the volcano. At 6 in the morning they heard a roar, packed up and left. When they came back in the evening, the camp was burnt and buried {zharinov24}.' },
      ],
      charts: [{
        title: { es: 'Hasta dónde llegaron las nubes ardientes', en: 'How far the searing clouds reached' }, domain: [0, 54],
        note: { es: 'Kilómetros desde el volcán. En negrita, el pueblo más cercano.', en: 'Kilometres from the volcano. In bold, the nearest village.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 15, text: { es: '15', en: '15' } }, { at: 30, text: { es: '30', en: '30' } }, { at: 45, text: { es: '45', en: '45' } }],
        rows: [
          { name: { es: '2010 {shevchenko21}', en: '2010 {shevchenko21}' }, from: 0, to: 16, value: { es: '16', en: '16' } },
          { name: { es: '2005 {shevchenko21}', en: '2005 {shevchenko21}' }, from: 0, to: 19, value: { es: '19', en: '19' } },
          { name: { es: '2023 {zharinov24}', en: '2023 {zharinov24}' }, from: 0, to: 30, value: { es: '25 a 30', en: '25 to 30' } },
          { name: { es: 'Pueblo de Kliuchí {zharinov24}', en: 'Klyuchi village {zharinov24}' }, from: 0, to: 45, value: { es: '45', en: '45' }, strong: true },
        ],
      }],
    },
    {
      id: 'again', h: { es: 'Se cae y vuelve a crecer', en: 'It falls and grows back' },
      p: [
        { es: 'No es la primera vez. Hace unos 30.000 años se derrumbó buena parte del Viejo Sheveluch {shevchenko21}. El 12 de noviembre de 1964 se derrumbó un grupo de domos: los escombros taparon más de 100 km² y, al quedar destapado, el volcán explotó {shevchenko21}.', en: 'This is not the first time. About 30,000 years ago much of Old Sheveluch collapsed {shevchenko21}. On 12 November 1964 a group of domes collapsed: the debris covered more than 100 km² and, once uncovered, the volcano exploded {shevchenko21}.' },
        { es: 'En 1980 empezó a crecer un domo nuevo adentro de ese hueco, el que voló en 2023 {shevchenko21,zharinov24}. Y ya hay otro. Es la vida normal de un volcán de lava espesa: crece, se cae y vuelve a empezar.', en: 'In 1980 a new dome began to grow inside that gap, the one that blew up in 2023 {shevchenko21,zharinov24}. And there is already another. This is normal life for a volcano with thick lava: it grows, falls and starts again.' },
      ],
    },
    {
      id: 'planes', h: { es: 'El problema son los aviones', en: 'The problem is planes' },
      p: [
        { es: 'En diciembre de 2026 sigue explotando. El 16 de diciembre la ceniza subió a 10 km y se dio el aviso rojo para la aviación. No había pueblos en el camino de la nube {vesti26}.', en: 'In December 2026 it is still exploding. On 16 December the ash rose to 10 km and the red alert for aviation was issued. There were no villages in the path of the cloud {vesti26}.' },
        { es: 'El color rojo avisa a los pilotos, no a los vecinos. A 10 km de altura vuelan los aviones de pasajeros, y la ceniza es un peligro para ellos {kamkray26}. El servicio que da esos avisos es el KVERT, y puede haber cambiado desde que se escribió esto.', en: 'The red colour is a warning for pilots, not for residents. Passenger planes fly at 10 km, and ash is a danger to them {kamkray26}. The service that issues these notices is KVERT, and they may have changed since this was written.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace unos 30.000 años', en: 'About 30,000 years ago' }, what: { es: 'Se derrumba el Viejo Sheveluch {shevchenko21}.', en: 'Old Sheveluch collapses {shevchenko21}.' } },
    { date: { es: '12 de noviembre de 1964', en: '12 November 1964' }, what: { es: 'Se cae un grupo de domos y el volcán explota {shevchenko21}. Queda un hueco de 1,8 × 3,5 km {shevchenko21}.', en: 'A group of domes falls and the volcano explodes {shevchenko21}. It leaves a gap of 1.8 × 3.5 km {shevchenko21}.' } },
    { date: { es: 'Agosto de 1980', en: 'August 1980' }, what: { es: 'Empieza a crecer un domo nuevo dentro del hueco {girina23}.', en: 'A new dome starts growing inside the gap {girina23}.' } },
    { date: { es: '2005 y 2010', en: '2005 and 2010' }, what: { es: 'Se derrumban dos pedazos del domo. Las nubes ardientes llegan a 19 y 16 km {shevchenko21}.', en: 'Two pieces of the dome collapse. The searing clouds reach 19 and 16 km {shevchenko21}.' } },
    { date: { es: '11 de abril de 2023', en: '11 April 2023' }, what: { es: 'Vuela el domo: más de 0,6 km³ de material en total {zharinov24}.', en: 'The dome blows up: more than 0.6 km³ of material in all {zharinov24}.' } },
    { date: { es: '26 de abril de 2024', en: '26 April 2024' }, what: { es: 'Nace otro domo en la ladera {girina24}.', en: 'Another dome is born on the slope {girina24}.' } },
    { date: { es: 'Diciembre de 2026', en: 'December 2026' }, what: { es: 'Varias explosiones, con ceniza a 10 km de altura el 4 y el 16 {kamkray26,vesti26}.', en: 'Several explosions, with ash 10 km high on the 4th and the 16th {kamkray26,vesti26}.' } },
  ],
};
