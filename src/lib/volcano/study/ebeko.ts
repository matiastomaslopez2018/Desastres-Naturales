import type { VolcanoStudyData } from './types';
import { EBEKO_REFS } from './ebekoRefs';

/*
 * Ebeko por dentro: etapas del modelo 3D, texto y fuentes. Cada dato lleva su cita entre llaves.
 * El hilo: un volcán bajo, sin cono, que explota miles de veces porque el magma sube en gotas y se encuentra con agua cerca de la superficie.
 */
export const EBEKO: VolcanoStudyData = {
  num: 290380, dataUrl: '/data/volcano/ebeko', model: 'ebeko', imageDate: '2026-09-18', photoFile: 'photo.jpg', refs: EBEKO_REFS,
  intro: { es: 'El Ebeko está en la isla Paramushir, en las Kuriles, al norte de Japón. Es bajo y no tiene forma de cono, pero en los últimos años explotó miles de veces. Acá podés ver por qué. El bloque mide 16 × 16 km y está girado: lo mirás desde el este, con el norte a la derecha, y el corte pasa por todos los cráteres. La altura y la profundidad no están exageradas.', en: 'Ebeko is on Paramushir Island, in the Kurils, north of Japan. It is low and has no cone shape, but in recent years it has exploded thousands of times. Here you can see why. The block is 16 × 16 km and is turned: you look at it from the east, with north on the right, and the cut runs through all the craters. Height and depth are not exaggerated.' },
  stages: [
    {
      id: 'today', kind: 'measured', cam: [-1.0, 2.55, 1.75], target: [-0.27, 1.02, -0.1], fit: 1.25, cut: 8, night: 0, grow: 1, pulse: 0.2, lake: 0.5, plumeKm: 0.35, plume: 0.25, ash: 0, fountKm: 0.03, fount: 0, swell: 0, from: [0, 1.02, 0],
      name: { es: 'Cráteres en fila', en: 'Craters in a row' },
      text: { es: 'No hay una montaña puntiaguda: hay cráteres alineados sobre una sierra. El del medio tiene un lago turquesa. La foto es del 18 de septiembre de 2026. El cráter de la derecha, el Korbut, nació en 2018 {kotenko22}. Como el relieve de satélite es anterior, lo dibujé con las medidas publicadas {walter20,kotenko22}.', en: 'There is no pointed mountain: there are craters lined up along a ridge. The middle one has a turquoise lake. The photo is from 18 September 2026. The crater on the right, Korbut, was born in 2018 {kotenko22}. Because the satellite terrain is older, I drew it from the published measurements {walter20,kotenko22}.' },
    },
    {
      id: 'inside', kind: 'inferred', cam: [1.2, -1.0, 13], target: [0, -2.1, 0], fit: 1.0, cut: 0, night: 0, grow: 1, pulse: 0.6, lake: 0.5, plumeKm: 0.35, plume: 0.25, ash: 0, fountKm: 0.03, fount: 0, swell: 0.03, from: [0, 1.02, 0],
      name: { es: 'Magma que sube en gotas', en: 'Magma that rises in drops' },
      text: { es: 'Entre 4 y 6 km de profundidad hay una zona caliente, que parece ser el depósito de magma {belovezhets23,atenuacion26}. Los que más estudiaron el volcán proponen que de ahí no sale un caño, sino gotas alargadas de magma muy espeso, una atrás de otra, como una ristra de chorizos {belousov21}. Una gota real tendría menos de 40 m de radio {belousov21}. Acá son más grandes y suben mucho más rápido, para que se vean.', en: 'Between 4 and 6 km deep there is a hot zone, which seems to be the magma reservoir {belovezhets23,atenuacion26}. Those who have studied the volcano most propose that what leaves it is not a pipe but elongated drops of very thick magma, one behind another, like a string of sausages {belousov21}. A real drop would be less than 40 m in radius {belousov21}. Here they are bigger and rise much faster, so you can see them.' },
    },
    {
      id: 'water', kind: 'inferred', cam: [0.35, 1.25, 2.3], target: [-0.12, 0.83, 0], fit: 1.2, cut: 0, night: 0, grow: 1, pulse: 0.9, lake: 0.5, plumeKm: 0.7, plume: 0.7, ash: 0.1, fountKm: 0.04, fount: 0, swell: 0, from: [0, 1.0, 0], burst: 7,
      name: { es: 'Donde el magma toca el agua', en: 'Where magma meets water' },
      text: { es: 'La cumbre es roca floja, cocida por los gases y llena de agua {belousov21}. Cuando una gota llega a unos 100 m de la superficie, esa agua hierve de golpe y explota {belousov21}. Primero salen vapor y piedras viejas; después, también magma nuevo {belousov21}. La zona celeste es la roca mojada, y su forma es un dibujo.', en: 'The summit is loose rock, cooked by gases and full of water {belousov21}. When a drop gets to about 100 m from the surface, that water suddenly boils and explodes {belousov21}. First steam and old stones come out; then new magma too {belousov21}. The light blue zone is the wet rock, and its shape is a drawing.' },
    },
    {
      id: 'before', kind: 'measured', cam: [-0.75, 1.95, 1.25], target: [-0.18, 1.0, 0.0], fit: 1.15, cut: 8, night: 0, grow: 0, pulse: 0.2, lake: 0.5, plumeKm: 0.35, plume: 0.3, ash: 0, fountKm: 0.03, fount: 0, swell: 0, from: [0.02, 1.03, 0],
      name: { es: 'Antes: tres cráteres', en: 'Before: three craters' },
      text: { es: 'Así era la cumbre antes de 2018, según el relieve de satélite, hecho con datos de 2010 a 2014. Hay tres cráteres viejos pegados, a unos 240 m uno del otro {walter20}. Están en fila porque siguen las grietas de la sierra {walter20}. El suelo oscuro alrededor del cráter Norte es un dibujo; el resto de la foto, con su lago, es de 2026.', en: 'This is how the summit looked before 2018, according to the satellite terrain, made with data from 2010 to 2014. There are three old craters side by side, about 240 m from each other {walter20}. They are in a row because they follow the cracks of the ridge {walter20}. The dark ground around the North crater is a drawing; the rest of the photo, lake included, is from 2026.' },
    },
    {
      id: 'new', kind: 'schematic', cam: [-0.75, 1.95, 1.25], target: [-0.18, 1.0, 0.0], fit: 1.15, cut: 8, night: 0, grow: 1, growFrom: 0, pulse: 0.7, lake: 0.5, plumeKm: 1.1, plume: 0.8, ash: 0.8, fountKm: 0.1, fount: 0.2, swell: 0, from: [0, 1.0, 0], burst: 5,
      name: { es: '2018: nace un cráter', en: '2018: a crater is born' },
      text: { es: 'En agosto de 2018 las explosiones abrieron una boca nueva en el borde norte, y lo que tiraron tapó la anterior {kotenko22}. Un año después medía 211 m de ancho y 70 de hondo {walter20}. En 2021 ya tenía 230 m {kotenko22}. El crecimiento es un dibujo: pasa en segundos lo que llevó años.', en: 'In August 2018 the explosions opened a new vent on the northern edge, and what they threw out buried the previous one {kotenko22}. A year later it was 211 m wide and 70 m deep {walter20}. By 2021 it was 230 m wide {kotenko22}. The growth is a drawing: what took years happens in seconds.' },
    },
    {
      id: 'explosion', kind: 'schematic', cam: [-7.2, 3.0, 9.4], target: [0, 2.35, 0], fit: 1.2, cut: 8, night: 0.3, grow: 1, pulse: 0.9, lake: 0.5, plumeKm: 3.3, plume: 1, ash: 0.95, fountKm: 0.3, fount: 0.6, swell: 0, from: [0, 1.0, 0], burst: 12, ashfall: 0.2, bolts: true,
      name: { es: 'Una explosión cada media hora', en: 'One explosion every half hour' },
      text: { es: 'En julio de 2019 los instrumentos contaron 192 explosiones en cuatro días: una cada 34 minutos, en promedio {walter20}. Son cortas, de segundos o minutos. En 2024 las más altas llegaron a 4,5 km sobre el mar {degterev25}, como en este dibujo. También caen bombas: pedazos de lava que siguen calientes por dentro.', en: 'In July 2019 instruments counted 192 explosions in four days: one every 34 minutes on average {walter20}. They are short, lasting seconds or minutes. In 2024 the highest reached 4.5 km above sea level {degterev25}, as in this drawing. Bombs fall too: pieces of lava still hot inside.' },
    },
    {
      id: 'lahar', kind: 'schematic', cam: [-3.6, 4.6, 14.2], target: [-0.7, 0.45, 3.9], fit: 1.25, cut: 8, night: 0, grow: 1, pulse: 0.4, lake: 0.5, plumeKm: 0.6, plume: 0.4, ash: 0.2, fountKm: 0.03, fount: 0, swell: 0, from: [0, 1.02, 0], flow: 'mud', flowSet: 'pueblo',
      name: { es: 'El pueblo, a 7 km', en: 'The town, 7 km away' },
      text: { es: 'Severo-Kurilsk, con unos 2.500 habitantes, está construido sobre barro y piedras que bajaron del volcán {belousov21}. Los ríos de barro grandes pasaron con siglos de diferencia {belousov21}. Los de 2024 y 2025 fueron chicos, de hasta 2 km {kotenko25}. El camino sale de la forma del terreno. No es un mapa de peligro.', en: 'Severo-Kurilsk, with about 2,500 people, is built on mud and stones that came down from the volcano {belousov21}. Those large mudflows happened centuries apart {belousov21}. The ones in 2024 and 2025 were small, up to 2 km long {kotenko25}. The route comes from the shape of the terrain. This is not a hazard map.' },
    },
  ],
  marks: [
    { at: [0, 1.1, 0.02], side: 'r', kind: 'measured', stages: [0, 4], text: { es: 'Cráter Korbut', en: 'Korbut crater' } },
    { at: [-0.3, 1.045, 0.02], side: 'r', kind: 'measured', stages: [0], text: { es: 'Lago', en: 'Lake' } },
    { at: [-0.55, 1.09, 0], side: 'l', kind: 'measured', stages: [0, 3], text: { es: 'Cráter Sur', en: 'South crater' } },
    { at: [-0.3, 1.05, 0.02], side: 'r', kind: 'measured', stages: [3], text: { es: 'Cráter Central', en: 'Middle crater' } },
    { at: [0.06, 1.05, 0], side: 'r', kind: 'measured', stages: [3], text: { es: 'Cráter Norte', en: 'North crater' } },
    { at: [1.7, -4.2, 0.1], side: 'r', kind: 'inferred', stages: [1], text: { es: 'Depósito: 4 a 6 km', en: 'Reservoir: 4 to 6 km' } },
    { at: [-0.12, -1.6, 0.05], side: 'l', kind: 'inferred', stages: [1], text: { es: 'Gotas de magma', en: 'Drops of magma' } },
    { at: [-0.62, 0.92, 0.02], side: 'l', kind: 'inferred', stages: [2], text: { es: 'Roca con agua', en: 'Rock with water' } },
    { at: [0.08, 0.66, 0.02], side: 'r', kind: 'inferred', stages: [2], text: { es: 'Magma que llega', en: 'Magma arriving' } },
    { at: [-1.7, 0.06, 7.2], side: 'l', kind: 'measured', stages: [6], text: { es: 'Severo-Kurilsk', en: 'Severo-Kurilsk' } },
  ],
  basis: [
    { kind: 'measured', text: { es: 'El relieve es de satélite (Copernicus DEM), con datos de 2010 a 2014. La foto es del 18 de septiembre de 2026 (Sentinel-2). Se ve blanca donde quedaba nieve.', en: 'The terrain is from satellite (Copernicus DEM), with data from 2010 to 2014. The photo is from 18 September 2026 (Sentinel-2). It is white where snow remained.' } },
    { kind: 'inferred', text: { es: 'El depósito de magma, la roca con gas y el agua cerca de la cumbre, que se deducen de cómo viajan las ondas de los sismos. Las gotas de magma son una propuesta de los investigadores: nadie las vio. Ellos mismos aclaran que faltan estudios para comprobarlo.', en: 'The magma reservoir, the rock with gas and the water near the summit, deduced from how earthquake waves travel. The drops of magma are the researchers’ proposal: nobody has seen them. They themselves say more studies are needed to confirm it.' } },
    { kind: 'schematic', text: { es: 'El cráter Korbut: el ancho, el fondo y la altura del borde salen de medidas de 2019 a 2022, y el resto es un dibujo. También lo son las capas de roca, las nubes y el camino del barro. No tengo medidas del cráter posteriores a la explosión de mayo de 2025.', en: 'The Korbut crater: its width, depth and rim height come from measurements made from 2019 to 2022, and the rest is a drawing. So are the rock layers, the clouds and the mud route. I have no crater measurements from after the May 2025 explosion.' } },
  ],
  sections: [
    {
      id: 'now', h: { es: 'Cómo está ahora', en: 'How it is now' },
      p: [
        { es: 'Está en calma. La serie de explosiones que había vuelto en 2022 se apagó el 16 de enero de 2025 {degterev25}. Hubo una más, fuerte, el 25 de mayo de 2025: tiró bombas a 1,5 km {kotenko25}. El 17 de diciembre de 2026 el aviso para la aviación era verde, el más bajo {kvert26}.', en: 'It is calm. The series of explosions that had returned in 2022 died out on 16 January 2025 {degterev25}. There was one more, a strong one, on 25 May 2025: it threw bombs 1.5 km {kotenko25}. On 17 December 2026 the aviation alert was green, the lowest {kvert26}.' },
        { es: 'Que esté en calma no quiere decir que se haya apagado. Entre fines de 2021 y mediados de 2022 también bajó casi a cero, y después volvió igual que antes {degterev25}.', en: 'Being calm does not mean it is extinct. Between late 2021 and mid-2022 it also dropped to almost nothing, and then came back just as before {degterev25}.' },
      ],
    },
    {
      id: 'count', h: { es: 'Cientos de explosiones por año', en: 'Hundreds of explosions a year' },
      p: [
        { es: 'Una cámara las cuenta desde el pueblo. Solo ve las que pasan de día y con buen tiempo, así que hubo más {degterev25}.', en: 'A camera counts them from the town. It only sees those that happen in daylight and good weather, so there were more {degterev25}.' },
      ],
      charts: [{
        title: { es: 'Explosiones contadas', en: 'Explosions counted' }, domain: [0, 800],
        note: { es: 'Por año. En 2022 el volcán estuvo casi quieto hasta junio.', en: 'Per year. In 2022 the volcano was almost quiet until June.' },
        ticks: [{ at: 0, text: { es: '0', en: '0' } }, { at: 200, text: { es: '200', en: '200' } }, { at: 400, text: { es: '400', en: '400' } }, { at: 600, text: { es: '600', en: '600' } }],
        rows: [
          { name: { es: '2020 {chibisova22}', en: '2020 {chibisova22}' }, from: 0, to: 558, value: { es: '558', en: '558' } },
          { name: { es: '2021 {chibisova22}', en: '2021 {chibisova22}' }, from: 0, to: 611, value: { es: '611', en: '611' } },
          { name: { es: '2022 {degterev25}', en: '2022 {degterev25}' }, from: 0, to: 600, value: { es: '600', en: '600' } },
          { name: { es: '2023 {degterev25}', en: '2023 {degterev25}' }, from: 0, to: 675, value: { es: '675', en: '675' }, strong: true },
          { name: { es: '2024 {degterev25}', en: '2024 {degterev25}' }, from: 0, to: 616, value: { es: '616', en: '616' } },
        ],
      }],
    },
    {
      id: 'nocone', h: { es: 'Por qué no tiene cono', en: 'Why it has no cone' },
      p: [
        { es: 'Otros volcanes explotan siempre por la misma boca y así van armando una montaña. Acá cada gota de magma sube por un lugar un poco distinto, y los cráteres se pisan entre sí {belousov21}. El magma además llega tan espeso y con tan poco empuje que no alcanza a formar ríos de lava ni domos altos {belousov21}.', en: 'Other volcanoes always explode through the same vent and so build up a mountain. Here each drop of magma rises in a slightly different place, and the craters overlap {belousov21}. The magma also arrives so thick and with so little push that it cannot form lava rivers or tall domes {belousov21}.' },
        { es: 'El agua sale por otros lados también. Al oeste, las fuentes Yuriev largan agua a 87 °C, muy ácida, con un pH de 1 a 2 {atenuacion26}. Debajo del volcán hay una zona con gas que se conecta con esas fuentes {koulakov24}. La mancha celeste que se ve en el mar, en la foto, puede venir de ahí.', en: 'Water comes out in other places too. To the west, the Yuriev springs release water at 87 °C, very acidic, with a pH of 1 to 2 {atenuacion26}. Beneath the volcano there is a zone with gas that connects to those springs {koulakov24}. The light blue stain in the sea in the photo may come from there.' },
      ],
    },
    {
      id: 'town', h: { es: 'Un pueblo entre el mar y el volcán', en: 'A town between the sea and the volcano' },
      p: [
        { es: 'Severo-Kurilsk estaba en la costa, a 9 km del cráter. En 1952 lo destruyó un tsunami y lo reconstruyeron más arriba, lejos del agua. Quedó más cerca del volcán: a 7 km {belousov21}.', en: 'Severo-Kurilsk used to be on the coast, 9 km from the crater. In 1952 a tsunami destroyed it and it was rebuilt higher up, away from the water. That left it closer to the volcano: 7 km {belousov21}.' },
        { es: 'Lo de todos los días es la ceniza y el gas, que traen problemas para respirar {belousov21}. Lo que más preocupa es el barro, sobre todo en invierno, si una erupción derrite la nieve {belousov21}. Por eso los autores piden obras para frenarlo y un sistema de aviso {belousov21}.', en: 'The everyday problem is ash and gas, which cause breathing trouble {belousov21}. The biggest worry is mud, above all in winter, if an eruption melts the snow {belousov21}. That is why the authors call for works to hold it back and a warning system {belousov21}.' },
      ],
    },
  ],
  eruptions: [
    { date: { es: '1934 y 1935', en: '1934 and 1935' }, what: { es: 'Explosiones en el cráter Central {walter20}. Es la única erupción del Ebeko con el magma medido: cerca de un millón de toneladas {belousov21}.', en: 'Explosions in the Middle crater {walter20}. It is the only Ebeko eruption whose magma was measured: about a million tonnes {belousov21}.' } },
    { date: { es: '1967 a 1971', en: '1967 to 1971' }, what: { es: 'Explosiones de vapor en el cráter Norte, sin magma nuevo {belousov21}.', en: 'Steam explosions in the North crater, with no new magma {belousov21}.' } },
    { date: { es: 'Octubre de 2016', en: 'October 2016' }, what: { es: 'Empieza una serie que dura cinco años {kotenko22}.', en: 'A series that lasts five years begins {kotenko22}.' } },
    { date: { es: 'Agosto de 2018', en: 'August 2018' }, what: { es: 'Toda la actividad pasa al cráter Korbut {kotenko22}.', en: 'All activity moves to the Korbut crater {kotenko22}.' } },
    { date: { es: 'Junio de 2022 a enero de 2025', en: 'June 2022 to January 2025' }, what: { es: 'Vuelven las explosiones, hasta 4,5 km de altura {degterev25}.', en: 'The explosions return, up to 4.5 km high {degterev25}.' } },
    { date: { es: '25 de mayo de 2025', en: '25 May 2025' }, what: { es: 'Una explosión fuerte tira bombas a 1,5 km y baja barro {kotenko25}.', en: 'A strong explosion throws bombs 1.5 km and mud comes down {kotenko25}.' } },
  ],
};
