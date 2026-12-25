import type { VolcanoStudyData } from './types';
import { PETEROA_REFS } from './peteroaRefs';

/*
 * Planchón-Peteroa por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: cuatro cráteres con lagos ácidos que se turnan, y la diferencia entre una explosión de vapor (2010) y una con magma nuevo (2018).
 */
const QUIET = { plumeKm: 0.35, plume: 0.12, ash: 0, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const PETEROA: VolcanoStudyData = {
  num: 357040, dataUrl: '/data/volcano/planchon-peteroa', model: 'peteroa', imageDate: '2026-03-12', photoZoom: 3, refs: PETEROA_REFS,
  intro: {
    es: 'Está justo en el límite entre Mendoza y Chile, y es de los volcanes que más se vigilan de los dos lados. Arriba no tiene una punta sino cuatro cráteres con lagos de agua ácida, que se turnan para hacer erupción. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.',
    en: 'It sits right on the border between Mendoza and Chile, and is among the most closely watched volcanoes on both sides. Instead of a peak it has four craters with lakes of acid water, which take turns erupting. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [1.9, 5.15, 2.6], target: [0.12, 3.4, 0.1], fit: 1.15, cut: 8, night: 0, pulse: 0.1, lake: 3.366, ...QUIET, plumeKm: 0.25, plume: 0.06,
      name: { es: 'Cuatro cráteres en una olla', en: 'Four craters in a bowl' },
      text: {
        es: 'Dentro de una depresión de unos 5 km hay cuatro cráteres y un cono chico de escoria {lakes21}. Los cráteres miden de 150 a 500 m de ancho y de 50 a 150 m de hondo {agu16}. Los dos más nuevos se abrieron en una sola semana, en febrero de 1991 {lakes21}. En esta foto, de marzo de 2026, el único lago que se distingue bien es el de color ocre.',
        en: 'Inside a hollow some 5 km across there are four craters and a small cinder cone {lakes21}. The craters are 150 to 500 m wide and 50 to 150 m deep {agu16}. The two newest opened in a single week, in February 1991 {lakes21}. In this photo, from March 2026, the only lake that stands out clearly is the ochre one.',
      },
    },
    {
      id: 'three', kind: 'measured', cam: [15.5, 10.6, 5.2], target: [0.2, 2.75, -0.4], fit: 1.25, cut: 8, night: 0, pulse: 0.1, lake: 3.366, ...QUIET, plumeKm: 0.25, plume: 0.06,
      name: { es: 'Tres volcanes encimados', en: 'Three volcanoes piled up' },
      text: {
        es: 'Son tres volcanes en fila, de sur a norte: Azufre, el más viejo; Peteroa, el más joven y el único con erupciones registradas; y Planchón {agu16}. Al Azufre se le midieron lavas de unos 219.000 y 178.000 años {age18}. El Peteroa tiene menos de 7.000 años y casi no tiene montaña propia: son bocas sueltas entre los otros dos {agu16}.',
        en: 'They are three volcanoes in a row, from south to north: Azufre, the oldest; Peteroa, the youngest and the only one with recorded eruptions; and Planchón {agu16}. Lavas from Azufre have been dated at about 219,000 and 178,000 years {age18}. Peteroa is less than 7,000 years old and has almost no mountain of its own: it is a set of scattered vents between the other two {agu16}.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [2.0, 0.2, 18.5], target: [0.1, -1.0, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.45, lake: 3.366, magma: 1.6, ...QUIET,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'Los gases delatan al menos dos fuentes de magma distintas: una de basalto y otra más chica, de dacita, más espesa {tassi16}. Las gotitas de magma atrapadas en cristales dan presiones de 0,5 a 2 kilobares {melt22}, que serían unos 2 a 7 km de profundidad según nuestra cuenta. Nadie sabe dónde está cada una {tassi16}: su lugar y su forma son un dibujo.',
        en: 'The gases give away at least two different magma sources: one of basalt and a smaller one of dacite, which is thicker {tassi16}. Tiny drops of magma trapped in crystals point to pressures of 0.5 to 2 kilobars {melt22}, which by our own estimate means about 2 to 7 km deep. Nobody knows where each one is {tassi16}: their position and shape are drawn.',
      },
    },
    {
      id: 'lakes', kind: 'schematic', cam: [0.75, 4.75, 1.85], target: [0.16, 3.38, 0.17], fit: 1.15, cut: 8, night: 0, pulse: 0.25, lake: 3.386, ...QUIET, plumeKm: 0.2, plume: 0.05, pools: true,
      name: { es: 'Los cuatro lagos ácidos', en: 'The four acid lakes' },
      text: {
        es: 'En febrero de 2009 los cuatro cráteres tenían agua {agu16}. Es ácida como el jugo de limón o más, con un pH de 1,5 a 2,9 {agu16}. En marzo de 2011 uno estaba a 43 °C y otro, a pocos metros, a 7 °C {agu16}. El calor pasa de un cráter a otro con los años, señal de que por abajo están comunicados {lakes21}. Los lagos están pintados sobre el relieve.',
        en: 'In February 2009 all four craters held water {agu16}. It is as acid as lemon juice or more, with a pH of 1.5 to 2.9 {agu16}. In March 2011 one was at 43 °C and another, a short walk away, at 7 °C {agu16}. Over the years the heat moves from one crater to another, a sign that they are connected below {lakes21}. The lakes are painted onto the terrain.',
      },
    },
    {
      id: 'steam', kind: 'schematic', cam: [2.6, 4.35, 2.3], target: [0.2, 3.85, 0], fit: 1.15, cut: 8, night: 0, pulse: 0.3, lake: 3.386, plumeKm: 1.7, plume: 0.8, ash: 0.45, fountKm: 0.03, fount: 0, swell: 0, burst: 9, cold: true, from: [0.52, 3.43, 0.235],
      name: { es: '2010: explota el vapor', en: '2010: the steam explodes' },
      text: {
        es: 'En enero de 2010 el lago del cráter 3 empezó a hervir a golpes: una o dos explosiones por minuto {agu16}. En septiembre salió ceniza, y en noviembre el lago ya no estaba {agu16}. Las columnas pasaron a veces de 1.000 m y llegaron a 3.000 {agu16}. Pero todo lo que cayó era roca vieja hecha polvo, sin magma nuevo {agu16,rom20}. Explotó el agua.',
        en: 'In January 2010 the lake in crater 3 began to boil in bursts: one or two explosions a minute {agu16}. In September ash came out, and by November the lake was gone {agu16}. The columns sometimes topped 1,000 m and reached 3,000 {agu16}. But everything that fell was old rock ground to dust, with no new magma {agu16,rom20}. It was the water that exploded.',
      },
    },
    {
      id: 'climb', kind: 'inferred', cam: [0.7, 3.2, 5.0], target: [0.1, 2.72, 0], fit: 1.1, cut: 0, night: 0, pulse: 0.8, lake: 3.372, lakeFrom: 3.392, magma: 3.3, magmaFrom: 1.7, plumeKm: 0.5, plume: 0.4, ash: 0.1, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: '2016 a 2018: ahora sí sube magma', en: '2016 to 2018: this time magma rises' },
      text: {
        es: 'Desde febrero de 2016 hubo tres tandas de sismos {rom20}. Los gases ácidos que larga el magma aumentaron hasta 100 veces respecto de los del agua caliente {gas23}. Era una tanda chica de magma, espesa y lenta, que subía hacia el cráter 1 {rom20}. Los satélites no vieron que el suelo se hinchara {rom20}. Las grietas con agua que van a los otros cráteres son un dibujo.',
        en: 'From February 2016 there were three bursts of earthquakes {rom20}. The acid gases given off by magma rose up to 100 times relative to those of the hot water {gas23}. It was a small batch of magma, thick and slow, rising towards crater 1 {rom20}. Satellites saw no swelling of the ground {rom20}. The water-filled cracks leading to the other craters are drawn.',
      },
    },
    {
      id: 'eruption', kind: 'schematic', cam: [4.6, 4.5, 4.4], target: [-0.35, 4.15, -0.25], fit: 1.15, cut: 8, night: 0, pulse: 0.8, lake: 3.37, magma: 3.35, plumeKm: 2, plume: 0.85, ash: 0.9, fountKm: 0.12, fount: 0.45, swell: 0, ashfall: 0.8,
      name: { es: '2018 y 2019: magma contra agua', en: '2018 and 2019: magma meets water' },
      text: {
        es: 'Salió por un agujero nuevo dentro del cráter 1, que llegó a medir 75 m {lakes21}. Al principio la ceniza era roca vieja; con los meses trajo cada vez más magma nuevo {rom20}. Los granitos tienen grietas de enfriamiento brusco: el magma tocó el agua del lago {rom20}. Las columnas subieron hasta 2 km {rom20} y el viento llevó la ceniza sobre todo al sudeste, hacia Malargüe {forte22}.',
        en: 'It came out of a new hole inside crater 1, which grew to 75 m across {lakes21}. At first the ash was old rock; over the months it carried more and more new magma {rom20}. The grains have cracks from sudden cooling: the magma touched the lake water {rom20}. The columns rose up to 2 km {rom20} and the wind carried the ash mostly southeast, towards Malargüe {forte22}.',
      },
    },
    {
      id: 'collapse', kind: 'schematic', cam: [15.5, 9.4, 11.2], target: [2.6, 2.4, 1.6], fit: 1.25, cut: 8, night: 0, pulse: 0.1, lake: 3.366, ...QUIET, plume: 0, flow: 'mud', flowSet: 'avalancha',
      name: { es: 'El día que se cayó media montaña', en: 'The day half a mountain fell' },
      text: {
        es: 'Hace unos 48.000 años todo el lado oeste del Planchón se derrumbó {nar24}. Unos 8,6 km³ de roca bajaron por el valle a cerca de 260 km/h y llegaron a 95 km {nar24}. Es de los aludes volcánicos encajonados más largos que se conocen {nar24}. Acá corre por el valle de hoy, que cambió mucho desde entonces, y sigue más allá del borde del bloque.',
        en: 'About 48,000 years ago the whole west side of Planchón collapsed {nar24}. Some 8.6 km³ of rock rushed down the valley at about 260 km/h and travelled 95 km {nar24}. It is one of the longest valley-confined volcanic avalanches known {nar24}. Here it runs down today’s valley, which has changed a great deal since, and continues beyond the edge of the block.',
      },
    },
    {
      id: 'now', kind: 'schematic', cam: [1.6, 1.4, 10.5], target: [0.1, 1.0, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.2, lake: 3.366, magma: 1.2, magmaFrom: 2.4, ...QUIET, plume: 0.08,
      name: { es: '2025 y 2026: se despierta y se calma', en: '2025 and 2026: it stirs and settles' },
      text: {
        es: 'En julio de 2025 pasó a alerta amarilla, y entre octubre y noviembre largó ceniza hasta 1.800 m {vln26}. Chile volvió a alerta verde en abril de 2026 {vln26} y Argentina en agosto {mal26}. El 16 de diciembre de 2026 hubo un sismo de magnitud 3,9 por rotura de roca, sin cambios en la superficie: sigue en verde {dic26}. El magma que baja es nuestra forma de mostrar la calma. Desde el 28 de octubre de 2026 Chile ya no usa colores, sino una escala de 0 a 5 {eav26}.',
        en: 'In July 2025 it went to yellow alert, and between October and November it sent ash up to 1,800 m {vln26}. Chile returned to green in April 2026 {vln26} and Argentina in August {mal26}. On 16 December 2026 there was a magnitude 3.9 quake from breaking rock, with no change at the surface: it remains on green {dic26}. The sinking magma is our way of showing the calm. Since 28 October 2026 Chile no longer uses colours, but a scale from 0 to 5 {eav26}.',
      },
    },
  ],
  marks: [
    { at: [0, 3.46, -0.17], side: 'r', kind: 'measured', stages: [0, 3], text: { es: 'Cráter 1 (2018)', en: 'Crater 1 (2018)' } },
    { at: [-0.12, 3.46, 0.5], side: 'l', kind: 'measured', stages: [0, 3], text: { es: 'Cráter 2', en: 'Crater 2' } },
    { at: [0.62, 3.46, 0.235], side: 'r', kind: 'measured', stages: [0, 3], text: { es: 'Cráter 3 (2010)', en: 'Crater 3 (2010)' } },
    { at: [0.27, 3.45, 0.56], side: 'l', kind: 'measured', stages: [0, 3], text: { es: 'Cráter 4', en: 'Crater 4' } },
    { at: [0.45, 3.85, 2.55], side: 'l', kind: 'measured', stages: [1, 7], text: { es: 'Planchón', en: 'Planchón' } },
    { at: [0.1, 3.62, 0.0], side: 'r', kind: 'measured', stages: [1], text: { es: 'Peteroa', en: 'Peteroa' } },
    { at: [1.0, 4.05, -3.5], side: 'r', kind: 'measured', stages: [1], text: { es: 'Azufre', en: 'Azufre' } },
    { at: [1.6, -2.6, 0.05], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Magma de basalto', en: 'Basalt magma' } },
    { at: [-1.35, 0.72, 0.05], side: 'l', kind: 'inferred', stages: [2, 8], text: { es: 'Magma de dacita', en: 'Dacite magma' } },
    { at: [3.6, 0.7, 0.05], side: 'r', kind: 'measured', stages: [2], text: { es: 'Rocas inclinadas hacia Chile', en: 'Rocks tilted towards Chile' } },
    { at: [-1.6, 1.55, 0.05], side: 'l', kind: 'schematic', stages: [2, 8], text: { es: 'Falla El Fierro', en: 'El Fierro fault' } },
    { at: [0.85, 2.7, 0.05], side: 'r', kind: 'schematic', stages: [5], text: { es: 'Roca con agua ácida', en: 'Rock with acid water' } },
    { at: [0.03, 2.5, 0.08], side: 'l', kind: 'inferred', stages: [5], text: { es: 'Magma nuevo', en: 'New magma' } },
    { at: [0.52, 3.38, 0.05], side: 'r', kind: 'schematic', stages: [5], text: { es: 'Hacia el cráter 3', en: 'To crater 3' } },
    { at: [6.4, 2.25, 3.0], side: 'l', kind: 'measured', stages: [7], text: { es: 'Valle del río Claro', en: 'Claro River valley' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m), la foto (Sentinel-2, 12 de marzo de 2026) y el lugar de los cráteres.', en: 'The terrain (Copernicus DEM, 30 m), the photo (Sentinel-2, 12 March 2026) and the position of the craters.' } },
    { kind: 'inferred', text: { es: 'Que hay al menos dos magmas, y a qué presión estaban: sale de los gases y de los cristales. La profundidad en kilómetros es una cuenta nuestra.', en: 'That there are at least two magmas, and the pressure they were under: this comes from gases and crystals. The depth in kilometres is our own estimate.' } },
    { kind: 'schematic', text: { es: 'El lugar y la forma del magma, las grietas con agua, las capas, la falla, el color y el nivel de los lagos, las erupciones y el recorrido del alud.', en: 'The position and shape of the magma, the water-filled cracks, the layers, the fault, the colour and level of the lakes, the eruptions and the path of the avalanche.' } },
  ],
  sections: [
    {
      id: 'heat', h: { es: 'El calor cambia de cráter', en: 'The heat switches craters' },
      p: [
        {
          es: 'Un equipo chileno revisó 36 años de imágenes satelitales, de 1984 a 2020, para medir cuánto calor largaba cada lago {lakes21}. Casi toda la actividad del siglo XX fue en el cráter 2. Después pasó al 3, y en 2018 al 1 {lakes21}.',
          en: 'A Chilean team went through 36 years of satellite images, from 1984 to 2020, to measure how much heat each lake gave off {lakes21}. Nearly all the activity of the 20th century was in crater 2. Then it moved to crater 3, and in 2018 to crater 1 {lakes21}.',
        },
        {
          es: 'Dos veces el calor avisó antes. En 1986 apareció una zona de vapor en el lugar donde cinco años más tarde se abrió el cráter 3 {lakes21}. Y en julio de 2018 el lago 1 se calentó por primera vez, tres meses antes de la ceniza {lakes21}.',
          en: 'Twice the heat gave advance notice. In 1986 a patch of steam appeared at the very spot where crater 3 opened five years later {lakes21}. And in July 2018 lake 1 warmed for the first time, three months before the ash {lakes21}.',
        },
      ],
      charts: [{
        title: { es: 'Máximo calor que largó cada lago', en: 'Peak heat given off by each lake' }, domain: [0, 48],
        note: { es: 'En megavatios. El del lago 1 fue al final de una erupción; los otros, en épocas sin erupción.', en: 'In megawatts. The lake 1 peak came at the end of an eruption; the others, at times with no eruption.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 20, text: { es: '20', en: '20' } }, { at: 40, text: { es: '40 MW', en: '40 MW' } }],
        rows: [
          { name: { es: 'Lago 2, marzo de 2001 {lakes21}', en: 'Lake 2, March 2001 {lakes21}' }, from: 0, to: 38, value: { es: '38', en: '38' }, strong: true },
          { name: { es: 'Lago 3, enero de 2005 {lakes21}', en: 'Lake 3, January 2005 {lakes21}' }, from: 0, to: 31, value: { es: '31', en: '31' } },
          { name: { es: 'Lago 4, marzo de 2001 {lakes21}', en: 'Lake 4, March 2001 {lakes21}' }, from: 0, to: 23, value: { es: '23', en: '23' } },
          { name: { es: 'Lago 1, abril de 2019 {lakes21}', en: 'Lake 1, April 2019 {lakes21}' }, from: 0, to: 7.1, value: { es: '7,1', en: '7.1' } },
        ],
      }],
    },
    {
      id: 'ash', h: { es: 'Cómo se sabe si explotó el agua o el magma', en: 'How to tell whether water or magma exploded' },
      p: [
        {
          es: 'Se mira la ceniza con microscopio. Si son solo pedazos de roca vieja, lo que explotó fue el agua recalentada: se llama erupción freática. Si aparecen granos de magma recién enfriado, hubo magma nuevo tocando el agua: es freatomagmática {rom20}.',
          en: 'You look at the ash under a microscope. If it is only bits of old rock, what exploded was superheated water: that is called a phreatic eruption. If there are grains of freshly cooled magma, new magma was touching the water: that is phreatomagmatic {rom20}.',
        },
        {
          es: 'La de 2018 y 2019 empezó del primer modo y terminó del segundo {rom20}. Sobre la de 2010 no hay acuerdo completo: un primer trabajo describió vidrio volcánico en la ceniza {haller11}, y dos posteriores no encontraron magma nuevo {agu16,rom20}. Acá seguimos a los dos más recientes.',
          en: 'The 2018 to 2019 one began the first way and ended the second {rom20}. On 2010 there is no full agreement: a first paper described volcanic glass in the ash {haller11}, and two later ones found no new magma {agu16,rom20}. Here we follow the two more recent ones.',
        },
      ],
      charts: [{
        title: { es: 'Hasta dónde subió la ceniza', en: 'How high the ash rose' }, domain: [0, 3.9],
        note: { es: 'En kilómetros sobre el cráter. La nota de 2025 no aclara desde dónde se midió.', en: 'In kilometres above the crater. The 2025 report does not say where it was measured from.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 1, text: { es: '1', en: '1' } }, { at: 2, text: { es: '2', en: '2' } }, { at: 3, text: { es: '3 km', en: '3 km' } }],
        rows: [
          { name: { es: 'Febrero de 1991 {agu16}', en: 'February 1991 {agu16}' }, from: 0, to: 1, value: { es: '1', en: '1' } },
          { name: { es: '2010 y 2011 {agu16}', en: '2010 and 2011 {agu16}' }, from: 0, to: 3, value: { es: '3', en: '3' }, strong: true },
          { name: { es: '2018 y 2019 {rom20}', en: '2018 and 2019 {rom20}' }, from: 0, to: 2, value: { es: '2', en: '2' } },
          { name: { es: 'Fines de 2025 {vln26}', en: 'Late 2025 {vln26}' }, from: 0, to: 1.8, value: { es: '1,8', en: '1.8' } },
        ],
      }],
    },
    {
      id: 'quake', h: { es: '¿Fue el terremoto de 2010?', en: 'Was it the 2010 earthquake?' },
      p: [
        {
          es: 'El 27 de febrero de 2010 el terremoto del Maule, de magnitud 8,8, tuvo su epicentro a unos 195 km {agu16}. Es fácil echarle la culpa, pero el volcán había empezado el 4 de enero, casi dos meses antes {agu16}. Y justo después del terremoto no se notó ningún cambio grande {agu16}.',
          en: 'On 27 February 2010 the magnitude 8.8 Maule earthquake struck with its epicentre some 195 km away {agu16}. It is easy to blame it, but the volcano had started on 4 January, almost two months earlier {agu16}. And right after the earthquake no major change was noticed {agu16}.',
        },
        {
          es: 'Lo que proponen los autores es más prudente: el sacudón pudo abrir grietas que ayudaron a que los gases subieran más tarde {agu16}. No está probado.',
          en: 'What the authors propose is more cautious: the shaking may have opened cracks that later helped the gases rise {agu16}. It is not proven.',
        },
      ],
    },
    {
      id: 'why', h: { es: 'Por qué se cayó el Planchón', en: 'Why Planchón fell' },
      p: [
        {
          es: 'Dos cosas lo prepararon. Creció muy rápido, de 0,3 a 0,48 km³ cada mil años, y estaba apoyado sobre capas de roca blanda inclinadas de 7 a 17° hacia el oeste, como una mesa coja {nar24}. En cambio, el agua caliente que ablanda la roca casi no pesó: buscaron sus señales en el depósito y la descartaron como causa importante {nar24}.',
          en: 'Two things set it up. It grew very fast, 0.3 to 0.48 km³ every thousand years, and it rested on layers of soft rock tilted 7 to 17° to the west, like a wobbly table {nar24}. Rock softened by hot water, on the other hand, hardly counted: they looked for its traces in the deposit and ruled it out as a major cause {nar24}.',
        },
        {
          es: 'Cerca de Los Queñes, en Chile, el alud llegó a trepar 270 m {nar24}. Durante años se le dio una edad de unos 11.000 años {agu16}; las lavas de arriba y de abajo del depósito la llevaron a 48.000 {nar24}. Después el volcán se reconstruyó adentro del hueco, y hace unos 7.000 años otra serie de explosiones volvió a romperlo {nar24}.',
          en: 'Near Los Queñes, in Chile, the avalanche managed to climb 270 m {nar24}. For years it was given an age of about 11,000 years {agu16}; the lavas above and below the deposit moved it back to 48,000 {nar24}. The volcano then rebuilt itself inside the gap, and about 7,000 years ago another series of explosions broke it again {nar24}.',
        },
      ],
    },
    {
      id: 'herders', h: { es: 'Los que estaban al pie', en: 'The people at its foot' },
      p: [
        {
          es: 'Cada verano, puesteros de Malargüe suben con sus cabras y vacas a los valles que rodean el volcán. Un equipo entrevistó a 19 después de la erupción de 2018 y 2019 {forte22}. Doce tuvieron molestias en ojos, nariz o garganta, y once encontraron ceniza en sus campos {forte22}.',
          en: 'Every summer, herders from Malargüe take their goats and cattle up to the valleys around the volcano. A team interviewed 19 of them after the 2018 to 2019 eruption {forte22}. Twelve had irritated eyes, noses or throats, and eleven found ash on their pastures {forte22}.',
        },
        {
          es: 'La capa era fina, de 1 mm a 1 cm, y el daño fue bajo {forte22}. Lo que falló fue el aviso: ocho se enteraron al ver la erupción desde su puesto, y la mayoría contó que la información oficial fue escasa {forte22}. La radio fue el medio que más usaron {forte22}.',
          en: 'The layer was thin, 1 mm to 1 cm, and the damage was low {forte22}. What failed was the warning: eight found out by seeing the eruption from their camp, and most said official information was scarce {forte22}. Radio was the medium they used most {forte22}.',
        },
      ],
    },
    {
      id: 'springs', h: { es: 'Gas que sale lejos del cráter', en: 'Gas that leaks far from the crater' },
      p: [
        {
          es: 'En los valles de alrededor hay aguas termales y barro que burbujea {agu16}. En febrero de 2019, con el volcán en erupción, se midió el gas en dos de ellos {co2}. Era sobre todo dióxido de carbono, de 61 a 94 % {co2}. Cada valle larga una mezcla distinta, y conocerlas puede ayudar a vigilar el volcán {co2}.',
          en: 'In the valleys around it there are hot springs and bubbling mud {agu16}. In February 2019, with the volcano erupting, the gas was measured in two of them {co2}. It was mostly carbon dioxide, 61 to 94% {co2}. Each valley gives off a different mixture, and knowing them may help to monitor the volcano {co2}.',
        },
      ],
    },
    {
      id: 'risk', h: { es: 'Qué tener en cuenta', en: 'What to keep in mind' },
      p: [
        {
          es: 'Lo peligroso acá no suele ser la lava. Son las explosiones cerca de los cráteres, la ceniza y los lahares, ríos de barro y piedras. En 1991 el agua ácida de los cráteres llegó a los ríos Teno y Claro {agu16}.',
          en: 'The danger here is not usually lava. It is explosions near the craters, ash and lahars, which are rivers of mud and rocks. In 1991 acid water from the craters reached the Teno and Claro rivers {agu16}.',
        },
        {
          es: 'Aun en alerta verde se recomienda no acercarse a menos de 1 km del cráter {mal26}, y en abril del lado chileno se anunció una zona de seguridad de hasta 5 km {vln26}. Si vas a andar por la zona, mirá antes los avisos de SEGEMAR y de Sernageomin.',
          en: 'Even on green alert, the advice is to stay at least 1 km from the crater {mal26}, and in April the Chilean side announced a safety zone of up to 5 km {vln26}. If you are travelling in the area, check the notices from SEGEMAR and Sernageomin first.',
        },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace unos 48.000 años', en: 'About 48,000 years ago' }, what: { es: 'Se derrumba el lado oeste del Planchón: 8,6 km³ de roca {nar24}.', en: 'The west side of Planchón collapses: 8.6 km³ of rock {nar24}.' } },
    { date: { es: 'Hace unos 7.000 años', en: 'About 7,000 years ago' }, what: { es: 'Explosiones de magma con agua que dejan una caldera de unos 2,5 km {nar24}.', en: 'Explosions of magma and water that leave a caldera about 2.5 km across {nar24}.' } },
    { date: { es: 'Hace 1.000 a 1.500 años', en: '1,000 to 1,500 years ago' }, what: { es: 'Los Baños: lluvia de piedra pómez con dos magmas mezclados {nar24}.', en: 'Los Baños: a fall of pumice with two magmas mixed together {nar24}.' } },
    { date: { es: '1762', en: '1762' }, what: { es: 'La mayor registrada, con derrumbe y el río Teno frenado diez días {agu16}. Dos geólogos dudan de que haya sido este volcán {forte22}.', en: 'The largest on record, with a collapse and the Teno River held back for ten days {agu16}. Two geologists doubt it was this volcano {forte22}.' } },
    { date: { es: '1937', en: '1937' }, what: { es: 'Nace el cono de escoria, con una sola colada de lava {agu16}.', en: 'The cinder cone is born, with a single lava flow {agu16}.' } },
    { date: { es: 'Febrero de 1991', en: 'February 1991' }, what: { es: 'Una semana de explosiones abre los cráteres 3 y 4 {lakes21}.', en: 'A week of explosions opens craters 3 and 4 {lakes21}.' } },
    { date: { es: 'Enero de 2010 a julio de 2011', en: 'January 2010 to July 2011' }, what: { es: 'Explosiones de vapor en el cráter 3; ceniza sobre 1.265 km² {agu16}.', en: 'Steam explosions in crater 3; ash over 1,265 km² {agu16}.' } },
    { date: { es: 'Fines de 2018 a abril de 2019', en: 'Late 2018 to April 2019' }, what: { es: 'Magma nuevo sale por el cráter 1 {rom20}.', en: 'New magma comes out of crater 1 {rom20}.' } },
    { date: { es: 'Octubre y noviembre de 2025', en: 'October and November 2025' }, what: { es: 'Salidas intermitentes de ceniza, hasta 1.800 m {vln26}.', en: 'Intermittent ash emissions, up to 1,800 m {vln26}.' } },
  ],
};
