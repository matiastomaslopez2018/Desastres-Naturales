# Estudio de un volcán: contrato común

Cómo se agrega un volcán con texto científico y modelo 3D del interior. Vale para cualquiera que trabaje en el repo. El ejemplo completo es el Villarrica.

## Archivos de cada volcán

| Archivo | Qué es |
|---|---|
| `src/lib/volcano/study/<id>.ts` | Texto en español e inglés, etapas del modelo, rótulos, gráficos y erupciones. Tipo `VolcanoStudyData`. |
| `src/lib/volcano/study/<id>Refs.ts` | Lista de fuentes. Tipo `Record<string, StudyRef>`. |
| `src/components/volcano/inside/models/<id>.ts` | Geometría del interior. Tipo `InsideModel`; cada campo está explicado en `models/types.ts`. |
| `public/data/volcano/<id>/block.{png,jpg,json}` | Relieve e imagen. Se generan con `npm run volcano-block -- <id>`. Con `--centro=lon,lat` el centro es ese punto y no el más alto (calderas, domos, escudos). |
| `public/data/volcano/<id>/before.png` | Relieve de febrero de 2000 (SRTM), solo para volcanes con `dome`. Se genera agregando `--antes`. |
| `public/data/volcano/<id>/pit.png` | Con `epochs`: relieve medido justo después del colapso. Junto con `before.png` y `block.png` da tres épocas; `before.half` en `block.json` dice cuántas celdas cambian a cada lado del centro. Ejemplos: `scripts/kilauea-relief.ts` y `scripts/st-helens-relief.ts`. |
| `public/data/volcano/<id>/flows.json` | Cauces, solo si una etapa usa `lahar` o `flow`. `npm run volcano-flows -- <id> [radio de salida]`, o `"--desde=x,z;x,z"` para bocas en el flanco. `"--hasta=x,z;x,z"` busca el camino con menos subida hasta esos puntos, para un cráter cerrado. Puede haber varios juegos con nombre (`--juego=`). |

`<id>` es el de `src/lib/volcano/presets.ts`. Un archivo que exporta `null` está reservado: la ficha sigue igual hasta que se completa.

**Son comunes y los toca solo quien integra:** `Scene.tsx`, `shaders.ts`, `InsideViewer.tsx`, `VolcanoStudy.tsx`, `RangeChart.tsx`, `volcano-inside.css`, los `index.ts`, los `types.ts` y `package.json`. Si a un volcán le falta algo de la base, se pide; no se modifica por cuenta propia.

## Ejes y unidades

- Kilómetros. `x` hacia el **oeste**, `y` altura sobre el nivel del mar, `z` hacia el norte. Cráter en `x = z = 0`.
- El bloque mide 16 × 16 km (de -8 a 8). La cámara mira por defecto desde el norte, por eso `x` crece hacia el oeste.
- Las profundidades de los trabajos se cuentan casi siempre desde la superficie: `y = altura de la cima − profundidad`. Si un trabajo usa el nivel del mar como referencia, `y = −profundidad`. Hay que fijarse en cada uno. El texto tiene que decir desde dónde se mide cuando el trabajo lo aclara, y si un gráfico mezcla referencias, la nota lo avisa. Pasó en el Villarrica: 4,2 km bajo el mar estaban dibujados como 4,2 km bajo la cima.

## Qué permite la base

En el modelo (`InsideModel`):

- `crater`: el cráter central, opcional. Con él, `lake` va entre `floor` y `rim`; sin él, es la altura del magma en el conducto.
- `craters`: otros cráteres, cada uno con su lugar `at: [x, z]`.
- `bodies[].tilt`: inclinación en grados; positivo levanta el lado oeste.
- `dome`: relieve que crece de `before.png` al actual, con espina opcional. En `strata`, `before(vec2)` da la altura anterior. Con `load: true` es al revés: `before.png` tiene material suelto apoyado encima, que se va cuando `grow` pasa de 0 a 1 (ver Fuego y `scripts/fuego-relief.ts`).
- `volcano-block --fundir=km` funde el corte entre dos escenas (la primera, al sur). `volcano-flows --traza=x,z;x,z|…` suma cauces copiados de la foto, para lo que se desbordó.
- `epochs`: tres relieves medidos. La etapa elige con `epoch` (0 antes, 1 después del colapso, 2 hoy) y anima con `epochFrom`. Con `fill`, el piso se hunde a golpes y el pozo se llena de lava (Kīlauea).
- `epochs.slide`: en vez de hundirse, la ladera del lado −x se derrumba en tres bloques (Santa Helena, `slide.ts`). La etapa suma `bulge` y `bulgeFrom` (hinchazón previa) y `blast` (explosión de costado).
- `epochs.cone`: de la época 1 a la 2 crece un cono dentro del pozo, y las ciudades de la foto se pintan de campo en las épocas anteriores (Vesubio). Si los relieves anteriores son una reconstrucción y no una medición, se dice en la etapa y en `basis` (`scripts/vesuvius-relief.ts`).
- `epochs.lava`: de 0 a 1 el terreno se levanta y de 1 a 2 una colada avanza desde la boca (Cordón Caulle, `scripts/cordon-caulle-relief.ts`). `pit.png` es el terreno ya levantado, sin lava.
- `frames`: volcán en el mar con cinco relieves de tierra y fondo (Krakatau, `frames.ts` y `scripts/krakatau-relief.ts`). `block.png` es el cuadro 2 y `f0`, `f1`, `f3`, `f4` guardan la diferencia con él; en `block.json`, `offset` son los metros sumados para poder guardar alturas negativas. `epoch` va de 0 a 4, y `epochRun` y `epochRest` marcan los tiempos. La etapa suma `wave` para el tsunami, con la altura exagerada: hay que decirlo en el texto.
  Con `frames.photo: true` la isla usa la foto y solo se pinta lo que cambió de forma (Stromboli, `scripts/stromboli-relief.ts`, fondo de EMODnet); `frames.deep` es la profundidad del mar en los bordes. En una etapa, `dry: true` saca el agua.
- `ember: true`: `strata` trae también `ember(p, n1, n2)`, el brillo de un magma dibujado en las capas.
- `shift` en el modelo y `ventX` en la etapa: corren la parte alta del conducto. `wind`: hacia dónde va la pluma.
- Un cuerpo de magma puede estar fuera del corte del cráter: con `c: [x, y, 6]` se ve en las etapas con `cut: 6`. `sheet.dive` hace que la lámina suba en diagonal desde un depósito corrido (ver Sabancaya).
- Si el corte tiene que mirar para otro lado, se gira el relieve al generarlo y se aclara en `intro` y en el modelo. En Santa Helena x va hacia el sur y z hacia el oeste.

En cada etapa (`InsideStage`):

- `flow: 'mud' | 'lava' | 'ash'`: qué baja por los cauces. `flowKm` corta el recorrido. `lahar: true` es lo mismo que `'mud'`.
- `flowSet`: si `flows.json` tiene varios juegos de cauces, cuál usa la etapa. Se generan con `--juego=nombre`, y `--ancho=5` los dibuja más anchos (nubes ardientes que tapan la ladera).
- `flowSize` (0,4 a 1): tamaño de la nube ardiente, para explosiones chicas. `cold: true`: de noche la pluma no brilla abajo, para explosiones de vapor sin lava.
- `lakeFrom`: el magma sube desde ahí hasta `lake`, y se repite. Si `lake` queda más abajo, el conducto se vacía (Llaima, 2010).
- `burst`: explosiones sueltas cada tantos segundos; la pluma y la fuente salen de golpe en vez de sin pausa.
- `crust: true` en el modelo: en vez de lago de lava, el fondo del cráter lleva un domo chato. Su nivel es `lake`; si `lakeFrom` está más arriba que `lake`, el centro se hunde como un pistón.
- `ice.dir` y `ice.half`: el hielo cubre solo ese lado de la montaña. `fume`: radio en el que lo blanco de la foto es humo y se pinta de roca.
- `grow` (0 antes, 1 hoy), `growFrom` y `spine`: crecimiento del domo.
- `ashfall` (0 a 1): ceniza caída sobre el terreno.
- `bolts`: rayos al azar en la columna (ver `bolts.ts`). Salen como mucho uno por segundo y sin iluminar todo el cuadro.
- En el modelo, `ashWind: true` carga la ceniza hacia el lado de `wind`.
- `fissure: [[x, y, z], …]`: hasta seis bocas en línea que largan pluma y fuente a la vez.
- `from: [x, y, z]`: boca de la que salen la pluma y la fuente, si no es la central.

## Límites actuales

- Solo el cráter central tiene lago de lava; los demás se ven tallados y con resplandor.
- El conducto que se anima es uno. Los otros se dibujan con `dikes` o en `strata`.
- El bloque es siempre de 16 × 16 km. La imagen satelital es una sola: en las etapas viejas, lo que cambió se pinta y se aclara en `basis`.

## Reglas del texto

- Cada dato lleva su cita con la clave de la fuente: `'… a 4,2 km {romero18}.'`. Las mismas citas en los dos idiomas.
- Se escribe para alguien sin formación en geología: frases cortas, términos técnicos explicados en la misma frase. Español rioplatense neutro (vos), sin emojis.
- Paráfrasis, nunca párrafos copiados. Sin datos de memoria: si no se encontró la fuente, no va.
- `read: 'full'` solo si se leyó el texto completo; `'part'` si se leyeron secciones; si no, `'abstract'`. La página lo muestra.
- Si dos trabajos se contradicen, se dicen los dos valores.
- Cada etapa declara `kind`: `measured` (observado), `inferred` (deducido) o `schematic` (dibujo). `basis` explica qué parte es cada cosa. Lo exagerado se aclara en el texto.
- Fuentes: trabajos con revisión de pares, servicios geológicos y observatorios. Preprints y resúmenes de congreso, solo si se aclara.
- Antes de cerrar un volcán, buscar qué hizo en los últimos doce meses y ponerlo con fecha. Las noticias solo valen para la actividad reciente, se dice que son notas de prensa y se remite al observatorio. En Nevados de Chillán los trabajos daban por terminada una erupción y en 2026 había vuelto a explotar.
- Bloque girado: `volcano-block.ts --giro=rumbo` pone ese rumbo a la izquierda (−x) para que el corte pase por dos puntos que importan. Queda guardado como `turn` en `block.json`. La intro tiene que decir hacia dónde mira, y la foto de la ficha va aparte, con el norte arriba (`photoFile`). Ejemplo: Santa María.
- `epochs.forest`: con `block`, pinta de bosque la montaña de antes y borra las coladas claras de la foto de hoy. Ejemplo: Santa María.
- Datos e imágenes con licencia que permita uso con atribución. Anotar la licencia.

## Antes de entregar

```
npm run check-studies
npx tsc --noEmit
npx eslint src scripts
npm run build
```

Los cuatro sin errores, y mirar cada etapa en computadora y en ancho de 375 px, en los dos idiomas. Lo que no se pudo probar se declara en el PR.

El repo es público: nada de claves ni datos personales. A producción (`master`) se pasa solo cuando Matías escribe "aprobado".
