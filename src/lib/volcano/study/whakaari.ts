import type { VolcanoStudyData } from './types';
import { WHAKAARI_REFS } from './whakaariRefs';

/*
 * Whakaari (isla White) por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: una olla a presión. Los minerales tapan el conducto, el vapor se junta abajo y un día el tapón se rompe sin que haga falta magma nuevo en la superficie.
 * El bloque está girado 30°: x va hacia el oeste-noroeste y z hacia el norte-nordeste. `epoch` se usa como presión bajo el tapón: 4 = suelta, 3 = al límite.
 */
const QUIET = { fountKm: 0.03, fount: 0, swell: 0, ash: 0 } as const;

export const WHAKAARI: VolcanoStudyData = {
  num: 241040, dataUrl: '/data/volcano/whakaari', model: 'whakaari', imageDate: '2024-12-05', photoZoom: 4, refs: WHAKAARI_REFS,
  intro: {
    es: 'A unos 50 km de la costa de Nueva Zelanda asoma la punta de un volcán. En su cráter se podía caminar casi al nivel del mar, entre chorros de vapor, hasta que el 9 de diciembre de 2019 explotó con gente adentro. Este bloque de 16 × 16 km muestra la isla y el fondo del mar. La altura no está exagerada.',
    en: 'About 50 km off the coast of New Zealand the tip of a volcano sticks out of the sea. People could walk in its crater, almost at sea level, among jets of steam, until 9 December 2019, when it exploded with people inside. This 16 × 16 km block shows the island and the sea floor. The height is not exaggerated.',
  },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-3.1, 1.55, 2.0], target: [0.05, 0.06, 0], fit: 1.25, cut: 8, night: 0, pulse: 0.2, ...QUIET, lake: 0.016, plumeKm: 0.55, plume: 0.3, epoch: 4,
      name: { es: 'La isla', en: 'The island' },
      text: {
        es: 'La isla mide apenas 3,3 km² y llega a unos 300 m de altura {christ18,kilgour19}. Está abierta hacia el este, así que el piso del cráter termina en el mar. El lago ácido ocupa un pozo que está de 20 a 25 m más abajo que ese piso {kilgour19}. La foto es de diciembre de 2024. El pozo y el lago están dibujados.',
        en: 'The island covers only 3.3 km² and is about 300 m high {christ18,kilgour19}. It is open towards the east, so the crater floor ends in the sea. The acid lake fills a pit that is 20 to 25 m lower than that floor {kilgour19}. The photo is from December 2024. The pit and the lake are drawn.',
      },
    },
    {
      id: 'dry', kind: 'measured', cam: [-9.6, 2.4, 7.4], target: [0.1, -0.5, 0], fit: 1.2, cut: 8, night: 0, pulse: 0.2, ...QUIET, lake: 0.016, plumeKm: 0.55, plume: 0.3, epoch: 4, dry: true,
      name: { es: 'Sin el mar', en: 'Without the sea' },
      text: {
        es: 'Si se saca el agua, la isla es solo la punta. El volcán entero mide unos 16 por 18 km, y casi todo está sumergido {kilgour19}. En este bloque el fondo baja a más de 1.300 m hacia el este. El fondo viene de mediciones de barcos y tiene zonas con poco detalle: por eso se ven franjas lisas y otras rugosas.',
        en: 'Take the water away and the island is only the tip. The whole volcano is about 16 by 18 km, and almost all of it is under water {kilgour19}. In this block the sea floor drops to more than 1,300 m towards the east. The sea floor comes from ship surveys and some areas have little detail: that is why some strips look smooth and others rough.',
      },
    },
    {
      id: 'inside', kind: 'inferred', cam: [-1.2, -1.4, 21.5], target: [0, -4.4, 0], fit: 1.05, cut: 0, night: 0, pulse: 0.45, ...QUIET, lake: 0.016, magma: -0.95, swell: 0.02, plumeKm: 0.55, plume: 0.3, epoch: 4,
      name: { es: 'Por dentro', en: 'Inside' },
      text: {
        es: 'Hay magma parado muy cerca de la superficie, a 1 o 2 km {phre25,kilgour21}. Cada tanto recibe magma nuevo de otro depósito más hondo, que un trabajo ubica entre 4 y 9 km {phre25} y otro entre 4 y 7 km {christ18}. El de arriba no necesita salir para ser peligroso: su calor y su gas suben y cocinan el agua que empapa la roca. Las formas son un dibujo.',
        en: 'There is magma sitting very close to the surface, at 1 to 2 km {phre25,kilgour21}. From time to time it receives new magma from a deeper store, which one study places between 4 and 9 km {phre25} and another between 4 and 7 km {christ18}. The upper one does not need to come out to be dangerous: its heat and gas rise and cook the water that soaks the rock. The shapes are drawn.',
      },
    },
    {
      id: 'seal', kind: 'schematic', cam: [-0.28, 0.12, 1.75], target: [-0.05, -0.2, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.4, ...QUIET, lake: 0.016, magma: -0.95, plumeKm: 0.3, plume: 0.1, epoch: 3, epochFrom: 4, epochRun: 11, epochRest: 5,
      name: { es: 'El tapón', en: 'The plug' },
      text: {
        es: 'El agua caliente deja minerales en los poros de la roca, y esos minerales van tapando el conducto {phre25}. El vapor y el gas siguen llegando desde abajo y se juntan {phre25}. En un modelo por computadora, si el tapón cierra bien y entra mucho gas, la presión alcanza para romper la roca en unos nueve días {phre25}. A un costado, otra salida de vapor sigue abierta. Acá pasa en segundos.',
        en: 'Hot water leaves minerals in the pores of the rock, and those minerals gradually block the conduit {phre25}. Steam and gas keep arriving from below and build up {phre25}. In a computer model, if the plug closes well and a lot of gas comes in, the pressure is enough to break the rock in about nine days {phre25}. To one side, another steam outlet stays open. Here it takes seconds.',
      },
    },
    {
      id: 'dome', kind: 'inferred', cam: [-0.55, 0.42, 1.35], target: [0, -0.1, 0], fit: 1.15, cut: 0, night: 0, pulse: 0.7, ...QUIET, lake: 0.0075, lakeFrom: 0.016, magma: -0.018, magmaFrom: -0.8, plumeKm: 0.45, plume: 0.45, epoch: 4,
      name: { es: '2012: lava en silencio', en: '2012: lava in silence' },
      text: {
        es: 'En noviembre de 2012 se vio un montículo de lava nuevo al fondo del lago. Nadie lo había notado, porque el vapor lo tapaba y casi no hubo temblores {jolly20}. Medía entre 20 y 30 m de ancho {jolly20}. Se calcula que el magma, ya casi sin gas, subió despacio desde fines de septiembre {jolly20}. El lago se fue secando y quedaron charcos {jolly20}.',
        en: 'In November 2012 a new mound of lava was seen at the back of the lake. Nobody had noticed it, because steam hid it and there were hardly any earthquakes {jolly20}. It was 20 to 30 m wide {jolly20}. The magma, with almost no gas left, is thought to have risen slowly from late September {jolly20}. The lake gradually dried up and only pools were left {jolly20}.',
      },
    },
    {
      id: 'y2016', kind: 'schematic', cam: [-1.7, 0.78, 1.25], target: [-0.12, 0.09, 0], fit: 1.2, cut: 8, night: 0.6, cold: true, pulse: 0.1, lake: 0.009, lakeFrom: 0.016, plumeKm: 0.8, plume: 0.8, ash: 0.35, fountKm: 0.1, fount: 0, swell: 0, burst: 7, flow: 'ash', flowSet: 'surge', flowKm: 0.85, flowSize: 0.42, epoch: 4,
      name: { es: '27 de abril de 2016', en: '27 April 2016' },
      text: {
        es: 'Seis explosiones en unos 35 minutos, de noche y sin nadie en la isla {burton21,walsh19}. Un trozo del borde del lago se cayó y el agua bajó de golpe {kilgour19,hamling17}. Una nube de vapor y ceniza pasó por encima de la pared de 20 m y dejó una capa hasta unos 700 m de ese borde {kilgour19}. El lugar por donde caminaban los turistas quedó tapado de ceniza {burton21}.',
        en: 'Six explosions in about 35 minutes, at night and with nobody on the island {burton21,walsh19}. A piece of the lake edge fell in and the water dropped suddenly {kilgour19,hamling17}. A cloud of steam and ash went over the 20 m wall and left a layer as far as about 700 m from that edge {kilgour19}. The place where tourists used to walk was covered in ash {burton21}.',
      },
    },
    {
      id: 'dec9', kind: 'schematic', cam: [-5.6, 1.9, 4.2], target: [-0.1, 1.25, 0], fit: 1.15, cut: 8, night: 0, pulse: 1, lake: 0.012, plumeKm: 3.7, plume: 1, ash: 0.35, fountKm: 0.25, fount: 0, swell: 0, burst: 14, flow: 'ash', flowSet: 'surge', flowKm: 1.2, flowSize: 0.6, epoch: 4,
      name: { es: '9 de diciembre de 2019', en: '9 December 2019' },
      text: {
        es: 'A las 14:11 el volcán explotó durante uno o dos minutos y la columna subió unos 4 km {burton21}. Había 47 personas en la isla: murieron 22 y muchas otras quedaron con heridas graves {burton21}. Fue una explosión chica para un volcán, pero no había dónde refugiarse. El camino de la nube por el piso del cráter sale del relieve. Hasta dónde llega es un dibujo.',
        en: 'At 14:11 the volcano exploded for one or two minutes and the column rose about 4 km {burton21}. There were 47 people on the island: 22 died and many others were badly injured {burton21}. It was a small explosion for a volcano, but there was nowhere to shelter. The route of the cloud along the crater floor comes from the terrain. How far it reaches is drawn.',
      },
    },
  ],
  marks: [
    { at: [0, 0.02, 0], side: 'l', kind: 'measured', stages: [0], text: { es: 'Lago ácido', en: 'Acid lake' } },
    { at: [0.88, 0.3, 0.22], side: 'r', kind: 'measured', stages: [0], text: { es: 'Punto más alto', en: 'Highest point' } },
    { at: [-0.75, 0.02, 0.05], side: 'l', kind: 'measured', stages: [0, 5], text: { es: 'Piso del cráter', en: 'Crater floor' } },
    { at: [0.5, 0.25, 0.1], side: 'l', kind: 'measured', stages: [1], text: { es: 'Lo que asoma del mar', en: 'What shows above the sea' } },
    { at: [0.55, -1.45, 0.05], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Magma a 1 o 2 km', en: 'Magma at 1 to 2 km' } },
    { at: [1.4, -5.1, 0.05], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Depósito más hondo', en: 'Deeper store' } },
    { at: [-4.5, 0, 0.05], side: 'l', kind: 'measured', stages: [2], text: { es: 'Nivel del mar', en: 'Sea level' } },
    { at: [0.07, -0.05, 0.01], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Tapón de minerales', en: 'Mineral plug' } },
    { at: [0.03, -0.19, 0.01], side: 'r', kind: 'inferred', stages: [3], text: { es: 'Vapor atrapado', en: 'Trapped steam' } },
    { at: [-0.23, -0.12, 0.01], side: 'l', kind: 'inferred', stages: [3], text: { es: 'Salida que sigue abierta', en: 'Outlet that stays open' } },
    { at: [0.0, -0.1, 0.01], side: 'r', kind: 'inferred', stages: [4], text: { es: 'Magma que sube', en: 'Rising magma' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve de la isla (Copernicus DEM, 30 m), el fondo del mar (GMRT, con detalle desparejo) y la foto (Sentinel-2, 5 de diciembre de 2024). También las fechas, los horarios y el tamaño del pozo del lago.', en: 'The relief of the island (Copernicus DEM, 30 m), the sea floor (GMRT, with uneven detail) and the photo (Sentinel-2, 5 December 2024). Also the dates, the times and the size of the lake pit.' } },
    { kind: 'inferred', text: { es: 'La profundidad del magma sale de los cristales de la roca, los gases y los temblores. El tapón se dedujo de las rocas que tiraron las explosiones y de mediciones eléctricas del suelo.', en: 'The depth of the magma comes from crystals in the rock, gases and earthquakes. The plug was worked out from the rocks thrown out by the explosions and from electrical measurements of the ground.' } },
    { kind: 'schematic', text: { es: 'La forma de los cuerpos de magma, las capas, las fallas, el pozo y el lago son un dibujo. Los conductos y el tapón están más anchos de lo real para que se vean. Los relieves de antes de cada explosión no están: se usa siempre el mismo.', en: 'The shape of the magma bodies, the layers, the faults, the pit and the lake are drawn. The conduits and the plug are wider than they really are so that they can be seen. The relief before each explosion is not available: the same one is always used.' } },
  ],
  sections: [
    {
      id: 'cooker', h: { es: 'Una olla a presión', en: 'A pressure cooker' },
      p: [
        {
          es: 'En una explosión de vapor no hace falta que salga lava. Alcanza con que se junte gas o agua muy caliente bajo una roca que no los deja pasar {phre25,ardid22}. Cuando la presión supera lo que la roca aguanta, se rompe, y todo sale de golpe {phre25}.',
          en: 'In a steam explosion no lava needs to come out. It is enough for gas or very hot water to build up under rock that does not let them through {phre25,ardid22}. When the pressure is more than the rock can take, it breaks, and everything comes out at once {phre25}.',
        },
        {
          es: 'En Whakaari el tapón está hecho sobre todo de alunita, sílice y arcillas {phre25}. Son minerales que se forman cuando el agua ácida ataca la roca. También se propuso que ayude el azufre, al meterse en los poros {ardid22}. En el modelo por computadora se le dio un espesor de 100 m, según mediciones hechas en la isla {phre25}.',
          en: 'At Whakaari the plug is made mainly of alunite, silica and clays {phre25}. These minerals form when acid water attacks the rock. It has also been proposed that sulphur helps, by getting into the pores {ardid22}. In the computer model it was given a thickness of 100 m, based on measurements made on the island {phre25}.',
        },
        {
          es: 'Lo que tarda en romperse depende de dos cosas: cuánto gas entra y qué tan bien cierra el tapón. Los autores aclaran que son tiempos orientativos, porque se sabe poco del subsuelo {phre25}.',
          en: 'How long it takes to break depends on two things: how much gas comes in and how well the plug closes. The authors point out that these times are only a guide, because little is known about what lies underground {phre25}.',
        },
      ],
      charts: [{
        title: { es: 'Días hasta que el tapón se rompe, en el modelo', en: 'Days until the plug breaks, in the model' }, domain: [0, 30],
        note: { es: 'Resultados de una simulación, no mediciones.', en: 'Results of a simulation, not measurements.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 10, text: { es: '10 días', en: '10 days' } }, { at: 20, text: { es: '20', en: '20' } }, { at: 30, text: { es: '30 días', en: '30 days' } }],
        rows: [
          { name: { es: 'Todo cerrado, mucho gas {phre25}', en: 'All closed, a lot of gas {phre25}' }, from: 0, to: 9, value: { es: '9 días', en: '9 days' }, strong: true },
          { name: { es: 'Todo cerrado, algo más de gas {phre25}', en: 'All closed, somewhat more gas {phre25}' }, from: 0, to: 21, value: { es: '21 días', en: '21 days' }, strong: true },
          { name: { es: 'Costados cerrados y tapa a medias, mucho gas {phre25}', en: 'Sides closed and top half closed, a lot of gas {phre25}' }, from: 0, to: 10, value: { es: '10 días', en: '10 days' } },
          { name: { es: 'Costados cerrados y tapa a medias, algo más de gas {phre25}', en: 'Sides closed and top half closed, somewhat more gas {phre25}' }, from: 0, to: 28, value: { es: '28 días', en: '28 days' } },
        ],
      }],
    },
    {
      id: 'below', h: { es: 'Qué hay debajo', en: 'What lies below' },
      p: [
        {
          es: 'Las erupciones de 1976 a 2000 dejaron cristales que cuentan la historia. El magma se frenaba a 1 o 2 km antes de salir, y cada tanto lo empujaba otro más caliente que venía de abajo {kilgour21}. El sistema llega por lo menos hasta los 9 km {kilgour21}.',
          en: 'The eruptions from 1976 to 2000 left crystals that tell the story. The magma stalled at 1 to 2 km before coming out, and from time to time it was pushed by hotter magma coming from below {kilgour21}. The system goes down to at least 9 km {kilgour21}.',
        },
        {
          es: 'Más arriba manda el agua. A unos 125 m de profundidad hay una capa empapada de líquido muy ácido, que conduce la electricidad mucho mejor que el agua de mar {ert20}. Esa zona de agua caliente existe desde hace por lo menos 10.000 años {christ18}. Algunas salidas de gas llegan a unos 700 °C {burton21}.',
          en: 'Higher up, water is in charge. At a depth of about 125 m there is a layer soaked in very acid liquid, which conducts electricity much better than sea water {ert20}. This zone of hot water has existed for at least 10,000 years {christ18}. Some gas outlets reach about 700 °C {burton21}.',
        },
      ],
      charts: [{
        title: { es: 'Profundidad de cada cosa', en: 'How deep each thing is' }, domain: [0, 10],
        ticks: [{ at: 0, text: { es: 'Superficie', en: 'Surface' } }, { at: 2, text: { es: '2 km', en: '2 km' } }, { at: 5, text: { es: '5', en: '5' } }, { at: 10, text: { es: '10 km', en: '10 km' } }],
        rows: [
          { name: { es: 'Zona que se infló antes de abril de 2016 {hamling17}', en: 'Zone that swelled before April 2016 {hamling17}' }, from: 0.1, value: { es: 'unos 100 m', en: 'about 100 m' } },
          { name: { es: 'Capa con agua muy ácida {ert20}', en: 'Layer with very acid water {ert20}' }, from: 0.125, value: { es: 'unos 125 m', en: 'about 125 m' } },
          { name: { es: 'Temblores lentos {jolly18}', en: 'Slow earthquakes {jolly18}' }, from: 1, value: { es: 'cerca de 1 km', en: 'around 1 km' } },
          { name: { es: 'Magma de arriba {kilgour21,phre25}', en: 'Upper magma {kilgour21,phre25}' }, from: 1, to: 2, value: { es: '1 a 2 km', en: '1 to 2 km' }, strong: true },
          { name: { es: 'Magma de abajo {phre25}', en: 'Lower magma {phre25}' }, from: 4, to: 9, value: { es: '4 a 9 km', en: '4 to 9 km' }, strong: true },
        ],
      }],
    },
    {
      id: 'weeks', h: { es: 'Las semanas antes de diciembre de 2019', en: 'The weeks before December 2019' },
      p: [
        {
          es: 'Entre el 10 y el 23 de noviembre hubo una vibración continua, empezaron chorros de agua y el lago subió {ardid22}. El 18 de noviembre el nivel de alerta pasó de 1 a 2 {ardid22}. Es el más alto que se usa cuando el volcán no está en erupción, y describe cómo está, no lo que va a pasar {dempsey20}.',
          en: 'Between 10 and 23 November there was a continuous vibration, jets of water began and the lake rose {ardid22}. On 18 November the alert level went from 1 to 2 {ardid22}. It is the highest one used when the volcano is not erupting, and it describes how it is, not what will happen {dempsey20}.',
        },
        {
          es: 'Después del 3 de diciembre la superficie pareció calmarse. Un estudio posterior cree que era al revés: el tapón se estaba cerrando mejor y la presión subía {ardid22}. Unas 16 horas antes hubo un salto en las vibraciones, que podría ser el tapón empezando a rajarse {ardid22}.',
          en: 'After 3 December the surface seemed to calm down. A later study thinks it was the opposite: the plug was closing better and the pressure was rising {ardid22}. About 16 hours before, there was a jump in the vibrations, which could be the plug starting to crack {ardid22}.',
        },
        {
          es: 'En los últimos 40 minutos el gas que salía pasó de 10 a 45 kg por segundo, visto desde un satélite {burton21}. Ese dato se calculó después, no se tenía en el momento. En los meses siguientes a la explosión se vio lava nueva en el cráter, así que había magma muy cerca {burton21}.',
          en: 'In the last 40 minutes the gas coming out went from 10 to 45 kg per second, as seen by a satellite {burton21}. That figure was worked out afterwards; nobody had it at the time. New lava was seen in the crater in the months after the explosion, so there was magma very close {burton21}.',
        },
      ],
    },
    {
      id: 'forecast', h: { es: '¿Se podía avisar?', en: 'Could there have been a warning?' },
      p: [
        {
          es: 'Un grupo entrenó una computadora para reconocer las vibraciones que aparecen antes de una explosión. Probada con el pasado, habría avisado cuatro de cinco erupciones, y la de 2019 con al menos cuatro horas {dempsey20}.',
          en: 'One group trained a computer to recognise the vibrations that appear before an explosion. Tested on the past, it would have warned of four out of five eruptions, and of the 2019 one at least four hours ahead {dempsey20}.',
        },
        {
          es: 'El problema son las falsas alarmas. Entre febrero de 2020 y agosto de 2021 el sistema dio tres avisos y no pasó nada {dempsey22}. En una versión mejorada, con el aviso encendido, la probabilidad de erupción en dos días era de 8 % {dempsey22}. O sea que la mayoría de las veces no explota.',
          en: 'The problem is false alarms. Between February 2020 and August 2021 the system gave three warnings and nothing happened {dempsey22}. In an improved version, with the warning on, the chance of an eruption within two days was 8% {dempsey22}. In other words, most of the time it does not explode.',
        },
        {
          es: 'Por eso el debate no es solo técnico. Un repaso del desastre apunta a que los turistas no recibieron información suficiente sobre el peligro, y a fallas de varios organismos y empresas {disaster25}.',
          en: 'That is why the debate is not only technical. A review of the disaster points out that tourists were not given enough information about the danger, and to failures by several agencies and companies {disaster25}.',
        },
      ],
    },
    {
      id: 'burns', h: { es: 'Por qué una explosión chica hizo tanto daño', en: 'Why a small explosion did so much harm' },
      p: [
        {
          es: 'El cráter es un anfiteatro con paredes altas y una sola salida hacia el mar, y los grupos caminaban hasta el borde del lago {disaster25}. La gente recibió golpes de piedras, calor y ácido a la vez. Los médicos que atendieron a los heridos cuentan que lo más urgente fue el ácido, porque las quemaduras seguían empeorando {burn21}.',
          en: 'The crater is an amphitheatre with high walls and a single way out to the sea, and the groups walked right up to the edge of the lake {disaster25}. People were hit by stones, heat and acid at the same time. The doctors who treated the injured say the acid was the most urgent problem, because the burns kept getting worse {burn21}.',
        },
      ],
    },
    {
      id: 'collapse', h: { es: 'El otro peligro: que se caiga la pared', en: 'The other danger: the wall falling down' },
      p: [
        {
          es: 'En septiembre de 1914 se derrumbó parte de la pared sudoeste del cráter, y una avalancha de barro y rocas arrasó el campamento de una mina de azufre {herald17}. No quedó nadie vivo para contarlo, y la cantidad de muertos no está clara: 10 u 11 {herald17}.',
          en: 'In September 1914 part of the south-western crater wall collapsed, and an avalanche of mud and rock swept away the camp of a sulphur mine {herald17}. Nobody was left alive to tell the story, and the number of dead is not clear: 10 or 11 {herald17}.',
        },
        {
          es: 'El agua ácida ablanda la roca de a poco. Un estudio reciente encontró dos zonas muy alteradas o quebradas, al oeste y al norte de la isla, de 0,05 a 0,1 km³ {facies25}. Si una cayera al mar podría levantar un tsunami, y por eso se están calculando casos posibles {facies25}. Después de 2016, cuando el lago casi desapareció, partes de la pared bajaban hasta 40 cm por año {hamling17}.',
          en: 'Acid water slowly softens the rock. A recent study found two very altered or broken zones, in the west and north of the island, of 0.05 to 0.1 km³ {facies25}. If one fell into the sea it could raise a tsunami, and that is why possible cases are being calculated {facies25}. After 2016, when the lake almost disappeared, parts of the wall were moving down by up to 40 cm a year {hamling17}.',
        },
      ],
    },
    {
      id: 'now', h: { es: 'Cómo sigue', en: 'What has happened since' },
      p: [
        {
          es: 'Entre 2014 y 2024 los satélites vieron que el suelo alrededor del lago se infla y se desinfla, y que no siempre lo hace igual antes de una erupción {insar25}. En 2024 volvió a tener erupciones {insar25}. Entre 2006 y 2020 el gas también subió y bajó en ciclos, de unos 565 y 1.275 días {so2long}. El más corto se parece al ritmo de unos deslizamientos lentos entre placas en la región, pero la relación es solo una posibilidad {so2long}.',
          en: 'Between 2014 and 2024 satellites saw that the ground around the lake swells and sinks, and that it does not always do so in the same way before an eruption {insar25}. In 2024 it erupted again {insar25}. Between 2006 and 2020 the gas also rose and fell in cycles, of about 565 and 1,275 days {so2long}. The shorter one resembles the rhythm of slow slips between plates in the region, but the link is only a possibility {so2long}.',
        },
      ],
    },
  ],
  eruptions: [
    { date: { es: 'Septiembre de 1914', en: 'September 1914' }, what: { es: 'Se derrumba parte de la pared del cráter y destruye una mina de azufre. Mueren todos los que estaban, 10 u 11 personas {herald17}.', en: 'Part of the crater wall collapses and destroys a sulphur mine. Everyone there dies, 10 or 11 people {herald17}.' } },
    { date: { es: '1976 a 2000', en: '1976 to 2000' }, what: { es: 'Etapa larga de actividad, con al menos 250 erupciones. Se forma el cráter actual {christ18}.', en: 'A long active period, with at least 250 eruptions. The present crater forms {christ18}.' } },
    { date: { es: '5 de agosto de 2012', en: '5 August 2012' }, what: { es: 'Vuelve a explotar después de más de diez años tranquilo {burton21,kilgour19}.', en: 'It explodes again after more than ten quiet years {burton21,kilgour19}.' } },
    { date: { es: 'Fines de 2012', en: 'Late 2012' }, what: { es: 'Sale un poco de lava sin explosiones y el lago se seca {jolly20}.', en: 'A little lava comes out without explosions and the lake dries up {jolly20}.' } },
    { date: { es: '11 y 20 de octubre de 2013', en: '11 and 20 October 2013' }, what: { es: 'Dos explosiones. En la primera, una nube de ceniza pasa la pared y llega a unos 500 m {kilgour19}.', en: 'Two explosions. In the first, an ash cloud gets over the wall and reaches about 500 m {kilgour19}.' } },
    { date: { es: '27 de abril de 2016', en: '27 April 2016' }, what: { es: 'Seis explosiones de noche, sin gente en la isla {burton21}.', en: 'Six explosions at night, with nobody on the island {burton21}.' } },
    { date: { es: '9 de diciembre de 2019', en: '9 December 2019' }, what: { es: 'Explosión de uno o dos minutos con 47 personas en la isla. Mueren 22 {burton21}.', en: 'An explosion of one or two minutes with 47 people on the island. 22 die {burton21}.' } },
    { date: { es: '2024', en: '2024' }, what: { es: 'Nueva etapa de erupciones, medida con satélites {insar25}.', en: 'A new eruptive period, measured with satellites {insar25}.' } },
  ],
};
