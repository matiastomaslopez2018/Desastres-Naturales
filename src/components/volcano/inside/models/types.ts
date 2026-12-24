/*
 * Lo propio de cada volcán en el modelo 3D: forma del cráter y del conducto, cuerpos de magma, diques y capas.
 * La escena (Scene.tsx) y los sombreadores comunes (shaders.ts) no cambian de un volcán a otro.
 * Ejes en km: x hacia el oeste, y altura sobre el mar, z hacia el norte; el cráter en x = z = 0.
 */
import type { Frames } from '../frames';
import type { Sheet } from '../sheet';

export type Crater = { /** Sin lava a la vista: el fondo no brilla y la pared es gris. */ cold?: boolean; r: number; r0: number; r1: number; floor: number; rim: number };
export type InsideModel = {
  /** Techo y piso del bloque. */ top: number; bottom: number;
  /** Cuerpos de magma: centro, brillo (0 a 1) y semiejes. Los que tienen `swell` se inflan en las etapas que lo piden. */
  bodies: { c: [number, number, number]; hot: number; s: [number, number, number]; swell?: boolean;
    /** Con `swell`: magma que solo se ve en las etapas que lo inflan. */ only?: boolean;
    /** Inclinación en grados: positivo = el lado oeste sube. */ tilt?: number }[];
  /** Diques que conectan los cuerpos: de y0 a y1, corridos dx0 y dx1 del eje del conducto, y radio. */
  dikes: { y0: number; y1: number; dx0: number; dx1: number; r: number; /** Termina en punta: una grieta que no llegó a la superficie. */ tip?: boolean }[];
  /** Desvío del conducto (x) según la altura. La misma cuenta en GLSL y en JavaScript. */
  pathX: { glsl: string; js: (y: number) => number };
  /** El modelo de 30 m no resuelve el cráter: dentro de `r` se talla un cono de `floor` a `rim`, entre los radios r0 y r1. Sin `crater` no hay lago de lava. */
  crater?: Crater;
  /** En vez de un lago de lava, el fondo del cráter lleva un domo chato: costra de bloques fríos con el interior caliente. Su nivel es `lake`; si baja (`lakeFrom` más alto que `lake`), el centro se hunde. */
  crust?: boolean;
  /** En vez de lava, el cráter tiene un lago de agua ácida: `lake` es el nivel del agua y el magma llega hasta `magma`, los dos de la etapa. */
  acid?: boolean;
  /** Paredes del cráter tallado claras, aclaradas por los gases, en vez de rojizas. */ paleWall?: boolean;
  /** Otros cráteres abiertos, cada uno en su lugar (x, z), tallados igual que el principal. */
  craters?: (Crater & { at: [number, number] })[];
  /** Lagos de otros cráteres que ya están en el relieve: lugar (x, z), radio, altura del agua y color. Se ven en las etapas con `pools`; el terreno les da la orilla. */
  pools?: { at: [number, number]; r: number; y: number; color: [number, number, number] }[];
  /**
   * Relieve que crece: usa `before.png` (volcano-block --antes). `r` = radio que cambia. La etapa decide cuánto creció con `grow`.
   * `spine` es una espina de lava sólida en x = z = 0: radio y alto. `bare` = color del suelo anterior a la erupción (la foto es posterior).
   */
  dome?: { r: number; /** Lo que crece no es lava: es un cono de ceniza y piedras, en capas, con su cráter. */ tephra?: boolean; /** Domo dibujado: la foto no lo muestra y se pinta siempre. */ drawn?: boolean; spine?: { r: number; h: number }; bare?: [number, number, number];
    /** Al revés de un domo: `before.png` tiene material suelto apoyado encima, que se va cuando `grow` pasa de 0 a 1. Solo se pinta donde queda. */ load?: boolean;
    /** Con `load`: de qué punto de la foto (corrimiento x, z en km) se copia el suelo que había antes, en vez de pintarlo de un solo color. */ ground?: [number, number] };
  /**
   * Tres relieves medidos: antes (`before.png`), pozo (`pit.png`) y hoy (`block.png`). La etapa elige con `epoch`: de 0 a 1 el piso se hunde y de 1 a 2
   * el pozo se llena de lava, con la superficie a nivel entre `fill[0]` y `fill[1]` (km). El cráter tallado y su lago solo existen en la época 0.
   */
  epochs?: { fill?: [number, number];
    /** De 1 a 2 crece un cono dentro del pozo (en vez de llenarse de lava a nivel) y las ciudades de la foto se pintan de campo en las épocas anteriores a la de hoy. */ cone?: boolean;
    /** Con `cone`: lo que crece es un domo de lava gris con grietas encendidas, y la foto queda igual fuera de la zona que cambió. */ block?: boolean;
    /** Con `block`: montaña con bosque hasta esta altura (km) antes de la erupción. El domo de hoy queda como está en la foto, sin repintarlo. */ forest?: number;
    /** Con `cone`: de 1 a 2 no crece un cono, se llena un lago entre las dos alturas de `fill`. */ lake?: boolean;
    /** De 0 a 1 el terreno se levanta y de 1 a 2 una colada avanza desde la boca hasta `r` km. `pit.png` es el terreno levantado, sin la lava. `ground` = de qué punto de la foto (corrimiento x, z en km) se copia el suelo que había donde hoy hay lava. */ lava?: { r: number; ground: [number, number] };
    /**
     * La ladera del lado −x se derrumba entre las épocas 0 y 1 (ver slide.ts). `planes` = por dónde sale a la superficie cada plano (x, y), `slope` su
     * pendiente, `region` = hasta dónde llega lo que falta (−x, +x, ±z), `toe` = pie de la ladera. `bulge` = hinchazón previa: centro, radio, alto y grieta de la cima.
     * `crypto` = magma metido dentro del cono, que crece con el bulto. De 1 a 2 crecen los domos. `mid` = en qué épocas, entre 1 y 2, van los relieves medidos m1, m2 y m3.png.
     * `bare` = montaña sin bosque: fuera de lo que cambió queda la foto.
     */
    slide?: { planes: [[number, number], [number, number]]; slope: number; region: [number, number, number]; toe: number; speed?: number; mid?: [number, number, number]; bare?: boolean;
      bulge: { x: number; r: number; h: number; graben: number }; crypto: { c: [number, number, number]; s: [number, number, number] } } };
  /** Volcán en el mar con cinco relieves guardados, de tierra y fondo (ver frames.ts): block.png y f0, f1, f3 y f4. `epoch` va de 0 a 4. */ frames?: Frames;
  /** Lámina de magma que corre bajo tierra, a la vista en las etapas con `sheet` (ver sheet.ts). */ sheet?: Sheet;
  /** Hacia dónde lleva el viento la pluma (x, z). Sin esto, hacia −x. */ wind?: [number, number];
  /** La ceniza que cae tapa mucho más el lado hacia donde va el viento (`wind`). */ ashWind?: boolean;
  /** El conducto se corre `ventX` (lo pide la etapa) hacia el oeste entre estas dos alturas. */ shift?: [number, number];
  /** Hielo de otra época, pintado sobre la foto: cubre el terreno por encima de `from` (km), menos el cráter (radio `hole`). La etapa decide con `ice`. */
  ice?: { from: number; top: number; hole: number; /** Solo hacia ese lado: dirección (x, z) y medio ángulo en grados. */ dir?: [number, number]; half?: number };
  /** Tramo del conducto dibujado: hasta dónde baja, y desde qué altura se ensancha hacia abajo. */
  conduit: { bottom: number; wide: [number, number] };
  /** Altura (km) entre la que empieza y termina de verse la nieve clara de la foto. */ snow: [number, number];
  /** Para montañas de roca pálida: brillo (0 a 1) entre el que la foto se toma por nieve, y cuánto se aclara la foto. */ snowLum?: [number, number]; photo?: number;
  /** Radio (km) alrededor del cráter en el que lo blanco de la foto es humo, no suelo: se pinta de roca gris. */ fume?: number;
  /** Recorrido de las burbujas profundas (y inicial y largo) y altura en la que empiezan las del conducto. */
  bubbles: { from: number; rise: number; conduit: number };
  /**
   * GLSL con dos funciones. Disponibles: hgt, vn, fbm, dn, joint, layers, pathX y, si hay `dome`, before(vec2) = altura anterior. Con `epochs`, además
   *   relief(vec2) = altura de hoy, de antes y del pozo, y el uniforme uEpoch.
   *   vec3 strata(vec3 p, float n1, float n2, float px, out float bump)   color de la roca en el punto p
   *   float melt(vec3 p, float n1, float n2)                              zona con cristales y algo de líquido, 0 a 1
   */
  strata: string;
  /** Si `strata` trae además `vec3 ember(vec3 p, float n1, float n2)`: brillo propio de magma dibujado en las capas (una intrusión, una colada). */ ember?: boolean;
};
