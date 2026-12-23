import type { VolcanoStudyData } from './types';
import { SABANCAYA_REFS } from './sabancayaRefs';

/*
 * Sabancaya por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: el magma no está debajo del volcán, llega en diagonal desde abajo del vecino, y casi todo pierde el gas y vuelve a bajar sin salir.
 */
const QUIET = { plumeKm: 0.8, plume: 0.35, ash: 0.05, fountKm: 0.03, fount: 0, swell: 0 } as const;

export const SABANCAYA: VolcanoStudyData = {
  num: 354006, dataUrl: '/data/volcano/sabancaya', model: 'sabancaya', imageDate: '2026-10-07', photoZoom: 1.5, refs: SABANCAYA_REFS,
  intro: {
    es: 'Está en el sur de Perú, cerca del valle del Colca, y desde 2016 sigue en erupción. Lo raro es que el depósito grande de magma no está debajo de él, sino debajo del volcán de al lado. Este bloque de 16 × 16 km muestra el terreno medido por satélite. La altura no está exagerada.',
    en: 'It stands in southern Peru, near the Colca valley, and has been erupting since 2016. The odd thing is that the large magma reservoir is not below it, but below the volcano next door. This 16 × 16 km block shows the ground as measured by satellite. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-13.6, 11.2, 11.4], target: [0.2, 4.9, 0.2], fit: 1.25, cut: 8, night: 0, pulse: 0.3, lake: 5.845, ...QUIET,
      name: { es: 'El menor de tres', en: 'The youngest of three' },
      text: {
        es: 'El Sabancaya es el más joven y mide unos 5.980 m {rivera23}. Al sudoeste tiene pegado al Ampato, de unos 6.280, y al norte al Hualca Hualca, más viejo, de 6.025 {rivera23}. En el Ampato hay lavas de hace 450.000 años {rivera23}. El Sabancaya, en cambio, se armó casi por completo en los últimos 10.000 o 12.000 {coppola22}.',
        en: 'Sabancaya is the youngest, at about 5,980 m {rivera23}. Against its southwest side stands Ampato, about 6,280 m, and to the north the older Hualca Hualca, 6,025 m {rivera23}. Ampato has lavas 450,000 years old {rivera23}. Sabancaya, by contrast, was built almost entirely in the last 10,000 to 12,000 {coppola22}.',
      },
    },
    {
      id: 'neighbour', kind: 'inferred', cam: [7.4, -0.6, 38], target: [0.3, -3.6, 6], fit: 1.0, cut: 6, night: 0, pulse: 0.3, lake: 5.845, ...QUIET, swell: 0.1,
      name: { es: 'El magma está bajo el vecino', en: 'The magma is under the neighbour' },
      text: {
        es: 'Este corte no pasa por el Sabancaya, sino 6 km más al norte, por el Hualca Hualca. Ahí el suelo subió entre 35 y 50 mm por año de 2014 a 2019 {boixart20}. Los cálculos ponen lo que empuja a unos 13 km de hondo {macqueen20,boixart20}. En 2022 se midió cómo conduce la electricidad la roca y apareció una zona muy conductora entre 11 y 18 km: magma, según sus autores {torres26}. Acá la hinchazón se ve exagerada.',
        en: 'This cut does not go through Sabancaya but 6 km further north, through Hualca Hualca. There the ground rose by 35 to 50 mm a year from 2014 to 2019 {boixart20}. Calculations put whatever is pushing at about 13 km down {macqueen20,boixart20}. In 2022 the way the rock conducts electricity was measured, and a very conductive zone appeared between 11 and 18 km: magma, according to the authors {torres26}. The swelling is exaggerated here.',
      },
    },
    {
      id: 'diagonal', kind: 'schematic', cam: [-25, 3.4, 22], target: [0.2, -2.4, 2.8], fit: 1.15, cut: 6, night: 0.35, pulse: 0.5, lake: 5.845, ...QUIET, sheet: true,
      name: { es: 'Un camino en diagonal', en: 'A diagonal path' },
      text: {
        es: 'Para salir por el Sabancaya, el magma tiene que subir y además correrse unos kilómetros hacia el sur. Dos trabajos hechos con métodos distintos llegan a lo mismo: el depósito profundo alimenta al volcán de costado {boixart20,torres26}. El de 2022 ve además dónde termina el camino, en una cámara más chica y menos honda {torres26}. La lámina que ves avanzar es un dibujo de ese camino. Nadie sabe todavía qué forma tiene.',
        en: 'To come out at Sabancaya, the magma has to rise and also shift a few kilometres to the south. Two studies using different methods reach the same conclusion: the deep reservoir feeds the volcano sideways {boixart20,torres26}. The 2022 one also sees where the path ends, in a smaller, shallower chamber {torres26}. The sheet you see advancing is a drawing of that path. Nobody knows its shape yet.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [3.0, 3.4, 20.5], target: [0, 2.5, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.75, lake: 5.845, ...QUIET, swell: 0.06,
      name: { es: 'Sube, larga el gas y baja', en: 'It rises, lets out gas and sinks' },
      text: {
        es: 'Ahora el corte sí pasa por el cráter. Bajo el Sabancaya hay una cámara a entre 3 y 8 km {torres26}. El volcán larga mucho más gas del que explica la poca lava que saca. La explicación: el magma sube por el conducto, pierde el gas cerca de la superficie, se vuelve más pesado y baja otra vez {coppola22}. Fijate en el conducto: lo brillante sube por el medio y lo oscuro baja por los bordes.',
        en: 'Now the cut does go through the crater. Under Sabancaya there is a chamber between 3 and 8 km down {torres26}. The volcano gives off far more gas than its small amount of lava can explain. The explanation: magma rises up the conduit, loses its gas near the surface, becomes heavier and sinks again {coppola22}. Look at the conduit: the bright part rises through the middle and the dark part sinks along the edges.',
      },
    },
    {
      id: 'dome', kind: 'schematic', cam: [0.34, 6.42, 1.05], target: [0.02, 5.84, 0], fit: 1.2, cut: 0, night: 0.25, pulse: 0.8, lake: 5.865, lakeFrom: 5.80, plumeKm: 0.5, plume: 0.12, ash: 0.1, fountKm: 0.03, fount: 0, swell: 0,
      name: { es: 'Un domo que sube y se hunde', en: 'A dome that rises and sinks' },
      text: {
        es: 'La erupción de 2016 no usó la salida anterior, tapada por lava vieja, sino una nueva justo al lado {coppola22}. Por ahí asomó lava muy espesa que formó un domo dentro del cráter. Lo llamaron Huk, “uno” en quechua, y en octubre de 2019 medía unos 230 × 290 m {coppola22}. Creció, se hundió y en 2020 apareció otro, Iskay, “dos” {coppola22}. El tapón viejo está dibujado al costado para que se vea en el corte.',
        en: 'The 2016 eruption did not use the earlier outlet, blocked by old lava, but a new one right beside it {coppola22}. Very thick lava came up there and formed a dome inside the crater. It was named Huk, “one” in Quechua, and in October 2019 it measured about 230 × 290 m {coppola22}. It grew, it sank, and in 2020 another appeared, Iskay, “two” {coppola22}. The old plug is drawn to one side so that it shows in the cut.',
      },
    },
    {
      id: 'blasts', kind: 'schematic', cam: [-7.4, 8.2, 8.6], target: [0.2, 6.7, 0.3], fit: 1.15, cut: 8, night: 0.55, pulse: 0.7, lake: 5.86, plumeKm: 3.2, plume: 0.95, ash: 1, fountKm: 0.55, fount: 0.75, swell: 0, burst: 14, ashfall: 0.25,
      name: { es: 'Decenas de explosiones por día', en: 'Dozens of explosions a day' },
      text: {
        es: 'El domo tapa la salida, el gas junta presión y lo rompe. Entre 2016 y 2020 eso pasó de 4 a 100 veces por día, con nubes de 500 a 5.000 m sobre el cráter {coppola22}. El promedio que da otro equipo es de 50 {seis23}. En esta animación hay una cada 14 segundos; en la realidad, con 50 por día, sería una cada media hora.',
        en: 'The dome blocks the outlet, gas builds up pressure and breaks it. Between 2016 and 2020 that happened 4 to 100 times a day, with clouds 500 to 5,000 m above the crater {coppola22}. Another team gives an average of 50 {seis23}. In this animation there is one every 14 seconds; in reality, at 50 a day, it would be one every half hour.',
      },
    },
    {
      id: 'lava', kind: 'schematic', cam: [-14.5, 11.6, 6.8], target: [-1.6, 4.9, -0.4], fit: 1.25, cut: 8, night: 0.35, pulse: 0.8, lake: 5.86, plumeKm: 1.0, plume: 0.4, ash: 0.3, fountKm: 0.08, fount: 0.2, swell: 0, flow: 'lava', flowSet: 'coladas', flowKm: 8,
      name: { es: 'Así se construyó', en: 'How it was built' },
      text: {
        es: 'Hoy casi todo es ceniza, pero el volcán está hecho de lava. Las coladas de hace unos 6.000 años tienen de 40 a 80 m de espesor y llegaron hasta 8 km {rivera23}. Eran tan espesas que quedaron con bordes altos y arrugas, y todavía se ven en la foto. Los recorridos de esta animación siguen la pendiente de hoy, no las coladas reales.',
        en: 'Today it is almost all ash, but the volcano is made of lava. The flows from about 6,000 years ago are 40 to 80 m thick and reached up to 8 km {rivera23}. They were so thick that they kept high edges and wrinkles, still visible in the photo. The routes in this animation follow today’s slope, not the real flows.',
      },
    },
    {
      id: 'ash', kind: 'schematic', cam: [-9.8, 12.6, 9.0], target: [0.8, 5.3, -1.6], fit: 1.25, cut: 8, night: 0, pulse: 0.4, lake: 5.86, plumeKm: 2.2, plume: 0.8, ash: 0.95, fountKm: 0.05, fount: 0, swell: 0, ashfall: 0.7,
      name: { es: 'La ceniza que destapó a Juanita', en: 'The ash that uncovered Juanita' },
      text: {
        es: 'La ceniza de los años 90 cayó sobre el hielo del Ampato y lo fue derritiendo. En 1995 eso dejó a la vista a Juanita, una chica inca que llevaba unos 500 años en la montaña {pbs}. Hoy la misma ceniza es un problema diario: el viento vuelve a levantar la que ya cayó {teph23}.',
        en: 'Ash from the 1990s fell on Ampato’s ice and slowly melted it. In 1995 that exposed Juanita, an Inca girl who had been on the mountain for some 500 years {pbs}. Today the same ash is an everyday problem: the wind lifts what has already fallen {teph23}.',
      },
    },
  ],
  marks: [
    { at: [0, 5.98, 0], side: 'r', kind: 'measured', stages: [0], text: { es: 'Sabancaya', en: 'Sabancaya' } },
    { at: [2.57, 6.29, -3.72], side: 'l', kind: 'measured', stages: [0, 7], text: { es: 'Ampato', en: 'Ampato' } },
    { at: [0.77, 6.0, 7.6], side: 'r', kind: 'measured', stages: [0], text: { es: 'Hualca Hualca', en: 'Hualca Hualca' } },
    { at: [0.4, 5.5, 6.05], side: 'r', kind: 'measured', stages: [1], text: { es: 'Ladera del Hualca Hualca', en: 'Slope of Hualca Hualca' } },
    { at: [2.8, -7.2, 6.1], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Depósito grande, a unos 13 km', en: 'Large reservoir, about 13 km down' } },
    { at: [0.0, 5.95, 0], side: 'l', kind: 'measured', stages: [2], text: { es: 'Cráter del Sabancaya', en: 'Sabancaya crater' } },
    { at: [0.1, 0.9, 0.2], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Llega a la cámara chica', en: 'It reaches the small chamber' } },
    { at: [0.7, -7.2, 6.1], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Sale de acá', en: 'It starts here' } },
    { at: [1.4, 0.9, 0.1], side: 'l', kind: 'inferred', stages: [3], text: { es: 'Cámara chica, a 3-8 km', en: 'Small chamber, 3-8 km down' } },
    { at: [0.05, 3.8, 0.05], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Sube con gas, baja sin gas', en: 'Rises with gas, sinks without it' } },
    { at: [-4.6, 1.8, 0.05], side: 'r', kind: 'schematic', stages: [3], text: { es: 'Roca antigua', en: 'Ancient rock' } },
    { at: [0.02, 5.85, 0.02], side: 'r', kind: 'schematic', stages: [4], text: { es: 'Domo de lava', en: 'Lava dome' } },
    { at: [0.2, 5.68, 0.02], side: 'l', kind: 'schematic', stages: [4], text: { es: 'Tapón viejo', en: 'Old plug' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve (Copernicus DEM, 30 m) y la foto (Sentinel-2, 7 de octubre de 2026).', en: 'The terrain (Copernicus DEM, 30 m) and the photo (Sentinel-2, 7 October 2026).' } },
    { kind: 'inferred', text: { es: 'La profundidad y el lugar de los dos depósitos de magma, la conexión entre ellos y el magma que sube y baja por el conducto.', en: 'The depth and place of the two magma reservoirs, the link between them and the magma that rises and sinks in the conduit.' } },
    { kind: 'schematic', text: { es: 'La forma de cada depósito, el recorrido en diagonal, el fondo del cráter y el domo, las capas de roca, las explosiones y los recorridos de la lava.', en: 'The shape of each reservoir, the diagonal path, the crater floor and the dome, the rock layers, the explosions and the lava routes.' } },
  ],
  sections: [
    {
      id: 'reservoir', h: { es: 'Cómo se sabe que el magma está al lado', en: 'How we know the magma is next door' },
      p: [
        {
          es: 'Con radar desde satélites se mide si el suelo sube o baja, con precisión de milímetros. En el Sabancaya la zona que sube no está en el cráter: su centro queda 5 km al norte {boixart20}. Pasó de 1992 a 1997 y otra vez desde 2013, las dos veces cerca de una erupción {macqueen20}.',
          en: 'Radar on satellites measures whether the ground rises or falls, to within millimetres. At Sabancaya the rising area is not at the crater: its centre lies 5 km to the north {boixart20}. It happened from 1992 to 1997 and again from 2013, both times close to an eruption {macqueen20}.',
        },
        {
          es: 'Cada año entran ahí entre 0,026 y 0,05 km³ de magma, según el trabajo {boixart20,macqueen20}. Es mucho: con 0,05 km³ se podría tapar una ciudad de 50 km² con un metro de roca. La medición de 2022 agregó un detalle: además del magma, bajo las fallas del norte habría agua muy salada que viene del depósito profundo {torres26}.',
          en: 'Between 0.026 and 0.05 km³ of magma goes in there every year, depending on the study {boixart20,macqueen20}. That is a lot: 0.05 km³ could cover a 50 km² city with a metre of rock. The 2022 measurement added a detail: besides magma, there would be very salty water beneath the faults to the north, coming from the deep reservoir {torres26}.',
        },
      ],
      charts: [{
        title: { es: 'A qué profundidad está el magma', en: 'How deep the magma is' }, domain: [0, 22],
        note: { es: 'En kilómetros. Los tres métodos coinciden en un depósito hondo; la electricidad muestra además uno más cerca de la superficie.', en: 'In kilometres. All three methods agree on a deep reservoir; electricity also shows one closer to the surface.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 5, text: { es: '5', en: '5' } }, { at: 10, text: { es: '10', en: '10' } }, { at: 15, text: { es: '15 km', en: '15 km' } }],
        rows: [
          { name: { es: 'Electricidad: el de arriba {torres26}', en: 'Electricity: the upper one {torres26}' }, from: 3, to: 8, value: { es: '3 a 8', en: '3 to 8' }, strong: true },
          { name: { es: 'Electricidad: el de abajo {torres26}', en: 'Electricity: the lower one {torres26}' }, from: 11, to: 18, value: { es: '11 a 18', en: '11 to 18' }, strong: true },
          { name: { es: 'Suelo que sube, 2014-2019 {boixart20}', en: 'Rising ground, 2014-2019 {boixart20}' }, from: 12, to: 15, value: { es: '12 a 15', en: '12 to 15' } },
          { name: { es: 'Suelo que sube, 1992-2019 {macqueen20}', en: 'Rising ground, 1992-2019 {macqueen20}' }, from: 13, value: { es: '13', en: '13' } },
        ],
      }],
    },
    {
      id: 'gas', h: { es: 'Mucho gas, casi nada de lava', en: 'A lot of gas, hardly any lava' },
      p: [
        {
          es: 'Entre 2016 y 2020 el volcán largó de 700 a 7.000 toneladas de dióxido de azufre por día {coppola22}. Ese gas viene disuelto en el magma, así que se puede calcular cuánto magma lo perdió: entre 0,25 y 1,28 km³. A la superficie salió menos de 0,01 {coppola22}. O sea que más del 95 % se quedó adentro.',
          en: 'Between 2016 and 2020 the volcano gave off 700 to 7,000 tonnes of sulphur dioxide a day {coppola22}. That gas comes dissolved in the magma, so it is possible to work out how much magma lost it: between 0.25 and 1.28 km³. Less than 0.01 came out at the surface {coppola22}. In other words, more than 95% stayed inside.',
        },
        {
          es: 'Otro equipo midió la ceniza caída en el terreno y le dio más: 0,04 km³ solo hasta agosto de 2018, o 0,02 si se descuentan los huecos de aire {teph23}. Aun con esa cifra, lo que salió es una parte chica. También vieron que desde 2018 la erupción perdió mucha fuerza {teph23}.',
          en: 'Another team measured the ash fallen on the ground and got more: 0.04 km³ up to August 2018 alone, or 0.02 once the air gaps are taken out {teph23}. Even with that figure, what came out is a small part. They also saw that the eruption has lost much of its strength since 2018 {teph23}.',
        },
      ],
      charts: [{
        title: { es: 'Magma que perdió su gas y magma que salió', en: 'Magma that lost its gas and magma that came out' }, domain: [0, 1.6],
        note: { es: 'En kilómetros cúbicos. El segundo valor es un máximo. El tercero cuenta solo la ceniza y solo hasta agosto de 2018, sin los huecos de aire.', en: 'In cubic kilometres. The second value is a maximum. The third counts only ash and only up to August 2018, without the air gaps.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 0.5, text: { es: '0,5', en: '0.5' } }, { at: 1, text: { es: '1 km³', en: '1 km³' } }],
        rows: [
          { name: { es: 'Perdió el gas, 2016-2020 {coppola22}', en: 'Lost its gas, 2016-2020 {coppola22}' }, from: 0.25, to: 1.28, value: { es: '0,25 a 1,28', en: '0.25 to 1.28' }, strong: true },
          { name: { es: 'Salió, 2016-2020 {coppola22}', en: 'Came out, 2016-2020 {coppola22}' }, from: 0, to: 0.01, value: { es: 'menos de 0,01', en: 'less than 0.01' } },
          { name: { es: 'Ceniza hasta 2018, otro cálculo {teph23}', en: 'Ash up to 2018, another estimate {teph23}' }, from: 0.01, to: 0.03, value: { es: '0,02 ± 0,01', en: '0.02 ± 0.01' } },
        ],
      }],
    },
    {
      id: 'quakes', h: { es: 'Tres años y medio de aviso', en: 'Three and a half years of warning' },
      p: [
        {
          es: 'En 2013, después de 15 años de calma, hubo cuatro sismos de más de 4,5 en 24 horas {seis23}. No fueron debajo del cráter: los temblores llegaron a registrarse a 30 km {seis23}. En julio de ese año uno de magnitud 5,9 rompió una falla que nadie tenía en el mapa {jay15}. En agosto de 2014 hubo una explosión de vapor {jay15}, y la erupción de magma recién empezó el 6 de noviembre de 2016 {seis23}.',
          en: 'In 2013, after 15 years of calm, there were four quakes above 4.5 in 24 hours {seis23}. They were not under the crater: tremors were recorded up to 30 km away {seis23}. In July of that year one of magnitude 5.9 broke a fault nobody had mapped {jay15}. In August 2014 there was a steam explosion {jay15}, and the magma eruption did not begin until 6 November 2016 {seis23}.',
        },
        {
          es: '¿El magma mueve las fallas o las fallas mueven el magma? Un trabajo de 2015 explica las deformaciones solo con fallas {jay15}. Uno posterior, con más años de datos, propone que el magma que entra empuja fallas que ya estaban a punto de moverse {macqueen20}.',
          en: 'Does the magma move the faults, or do the faults move the magma? A 2015 study explains the deformation with faults alone {jay15}. A later one, with more years of data, proposes that incoming magma pushes faults that were already close to slipping {macqueen20}.',
        },
        {
          es: 'Hubo otra señal. En mayo de 2016, seis meses antes, la nube del volcán llevaba unas 250.000 toneladas de vapor de agua por día, unas diez veces más de lo esperable para ese gas {kern17}. El magma estaba subiendo y hervía el agua que había dentro de la montaña {kern17}.',
          en: 'There was another sign. In May 2016, six months earlier, the volcano’s plume carried about 250,000 tonnes of water vapour a day, some ten times more than expected for that gas {kern17}. Magma was rising and boiling away the water inside the mountain {kern17}.',
        },
      ],
    },
    {
      id: 'past', h: { es: '¿Cada cuánto despierta?', en: 'How often does it wake up?' },
      p: [
        {
          es: 'Los trabajos no coinciden. Uno de 1998, hecho en una turbera a 10 km, concluyó que antes de la erupción de 1990 el volcán llevaba al menos 8.500 años quieto {juvigne98}. Después aparecieron otras capas de ceniza: dos de hace entre 4.500 y 3.000 años y una gruesa del siglo XVII o XVIII {rivera23}. Con lo que se sabe ahora, el descanso anterior fue de unos 200 años {coppola22}.',
          en: 'The studies do not agree. One from 1998, done in a peat bog 10 km away, concluded that before the 1990 eruption the volcano had been quiet for at least 8,500 years {juvigne98}. Other ash layers turned up later: two from between 4,500 and 3,000 years ago and a thick one from the 17th or 18th century {rivera23}. By what is known now, the previous rest lasted some 200 years {coppola22}.',
        },
        {
          es: 'Las lavas también tienen fecha. Se mide cuánto helio se acumuló en la roca desde que quedó al aire, porque los rayos cósmicos lo van formando.',
          en: 'The lavas are dated too. The method measures how much helium has built up in the rock since it was exposed to the air, because cosmic rays gradually form it.',
        },
      ],
      charts: [{
        title: { es: 'Coladas del Sabancaya con fecha', en: 'Dated Sabancaya lava flows' }, domain: [0, 15],
        note: { es: 'En miles de años antes de hoy. Cada punto es una muestra.', en: 'In thousands of years before today. Each dot is one sample.' },
        ticks: [{ at: 0, text: { es: 'hoy', en: 'today' } }, { at: 5, text: { es: '5.000', en: '5,000' } }, { at: 10, text: { es: '10.000', en: '10,000' } }],
        rows: [
          { name: { es: 'Llano de Sallalli, la más vieja {rivera23}', en: 'Sallalli plain, the oldest {rivera23}' }, from: 12.34, value: { es: '12.340', en: '12,340' } },
          { name: { es: 'Llano de Sallalli {rivera23}', en: 'Sallalli plain {rivera23}' }, from: 6.65, value: { es: '6.650', en: '6,650' } },
          { name: { es: 'Base del volcán {rivera23}', en: 'Base of the volcano {rivera23}' }, from: 6.3, value: { es: '6.300', en: '6,300' }, strong: true },
          { name: { es: 'Otra muestra {rivera23}', en: 'Another sample {rivera23}' }, from: 5.2, value: { es: '5.200', en: '5,200' } },
          { name: { es: 'La más joven medida {rivera23}', en: 'The youngest measured {rivera23}' }, from: 4.1, value: { es: '4.100', en: '4,100' } },
        ],
      }],
    },
    {
      id: 'now', h: { es: 'Cómo está hoy', en: 'How it is today' },
      p: [
        {
          es: 'Sigue en erupción y en alerta naranja, pero más tranquilo. En la semana del 14 al 20 de diciembre de 2026 no hubo explosiones: solo vapor y gases hasta 500 m sobre la cumbre {igp26}. El Instituto Geofísico del Perú considera probable que vuelvan, con nubes de más de 2 km {igp26}.',
          en: 'It is still erupting and on orange alert, but calmer. In the week of 14 to 20 December 2026 there were no explosions: only steam and gases up to 500 m above the summit {igp26}. Peru’s Geophysical Institute considers it likely that they will return, with clouds more than 2 km high {igp26}.',
        },
        {
          es: 'No hace falta una erupción grande para que haga daño. En enero de 2026 la ceniza cayó sobre cultivos y ganado, y se calcula que entre 8.000 y 9.000 personas viven en las zonas expuestas del valle del Colca {info26}. Con las lluvias de verano, la ceniza suelta también puede bajar como barro {igp26}.',
          en: 'It does not take a big eruption to cause harm. In January 2026 ash fell on crops and livestock, and an estimated 8,000 to 9,000 people live in the exposed parts of the Colca valley {info26}. With the summer rains, loose ash can also come down as mud {igp26}.',
        },
        {
          es: 'Si cae ceniza, quedate adentro, cerrá puertas y ventanas y tapá el agua. Si tenés que salir, usá barbijo, anteojos y mangas largas. No te acerques al cráter ni a las quebradas cuando llueve. Los avisos oficiales son los del IGP y el INGEMMET.',
          en: 'If ash falls, stay indoors, shut doors and windows and cover your water. If you have to go out, wear a mask, glasses and long sleeves. Stay away from the crater, and from ravines when it rains. Official notices come from IGP and INGEMMET.',
        },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Hace unos 12.000 a 4.000 años', en: 'About 12,000 to 4,000 years ago' }, what: { es: 'Coladas gruesas, de hasta 8 km, que forman casi todo el volcán {rivera23}.', en: 'Thick flows, up to 8 km long, that make up almost the whole volcano {rivera23}.' } },
    { date: { es: 'Hace entre 4.500 y 3.000 años', en: 'Between 4,500 and 3,000 years ago' }, what: { es: 'Dos lluvias de ceniza que quedaron guardadas en una turbera {rivera23}.', en: 'Two ash falls preserved in a peat bog {rivera23}.' } },
    { date: { es: 'Siglo XVII o XVIII', en: '17th or 18th century' }, what: { es: 'Explosiones que dejaron de 10 a 30 cm de ceniza gruesa {rivera23}.', en: 'Explosions that left 10 to 30 cm of coarse ash {rivera23}.' } },
    { date: { es: '1986 a 1998', en: '1986 to 1998' }, what: { es: 'Gases desde 1986 y explosiones con su máximo en mayo de 1990. Unos 0,025 km³ de ceniza ese año {rivera23}.', en: 'Gas from 1986 and explosions peaking in May 1990. About 0.025 km³ of ash that year {rivera23}.' } },
    { date: { es: 'Agosto de 2014', en: 'August 2014' }, what: { es: 'Explosión de vapor, sin magma nuevo a la vista {jay15}.', en: 'Steam explosion, with no new magma in sight {jay15}.' } },
    { date: { es: 'Noviembre de 2016 a hoy', en: 'November 2016 to today' }, what: { es: 'Explosiones diarias y domos dentro del cráter {coppola22}. Sigue en diciembre de 2026 {igp26}.', en: 'Daily explosions and domes inside the crater {coppola22}. Continuing in December 2026 {igp26}.' } },
  ],
};
