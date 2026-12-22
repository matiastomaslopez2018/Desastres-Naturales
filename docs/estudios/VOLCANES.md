# Estudio de un volcán: contrato común

Cómo se agrega un volcán con texto científico y modelo 3D del interior. Vale para cualquiera que trabaje en el repo. El ejemplo completo es el Villarrica.

## Archivos de cada volcán

| Archivo | Qué es |
|---|---|
| `src/lib/volcano/study/<id>.ts` | Texto en español e inglés, etapas del modelo, rótulos, gráficos y erupciones. Tipo `VolcanoStudyData`. |
| `src/lib/volcano/study/<id>Refs.ts` | Lista de fuentes. Tipo `Record<string, StudyRef>`. |
| `src/components/volcano/inside/models/<id>.ts` | Geometría del interior. Tipo `InsideModel`; cada campo está explicado en `models/types.ts`. |
| `public/data/volcano/<id>/block.{png,jpg,json}` | Relieve e imagen. Se generan con `npm run volcano-block -- <id>`. |
| `public/data/volcano/<id>/flows.json` | Cauces, solo si hay una etapa de lahares. `npm run volcano-flows -- <id>`. |

`<id>` es el de `src/lib/volcano/presets.ts`. Un archivo que exporta `null` está reservado: la ficha sigue igual hasta que se completa.

**Son comunes y los toca solo quien integra:** `Scene.tsx`, `shaders.ts`, `InsideViewer.tsx`, `VolcanoStudy.tsx`, `RangeChart.tsx`, `volcano-inside.css`, los `index.ts`, los `types.ts` y `package.json`. Si a un volcán le falta algo de la base, se pide; no se modifica por cuenta propia.

## Ejes y unidades

- Kilómetros. `x` hacia el **oeste**, `y` altura sobre el nivel del mar, `z` hacia el norte. Cráter en `x = z = 0`.
- El bloque mide 16 × 16 km (de -8 a 8). La cámara mira por defecto desde el norte, por eso `x` crece hacia el oeste.
- Las profundidades de los trabajos se cuentan casi siempre desde la superficie: `y = altura de la cima − profundidad`. Si un trabajo usa el nivel del mar como referencia, `y = −profundidad`. Hay que fijarse en cada uno.

## Límites actuales de la base

- Un solo cráter, en el centro, con lago o columna de magma visible (`lake` debe quedar entre `crater.floor` y `crater.rim`).
- El centro del bloque es el punto más alto. No sirve para calderas ni escudos sin ajustar.
- La lava que corre por la ladera todavía no tiene representación propia; los cauces son de barro.

## Reglas del texto

- Cada dato lleva su cita con la clave de la fuente: `'… a 4,2 km {romero18}.'`. Las mismas citas en los dos idiomas.
- Se escribe para alguien sin formación en geología: frases cortas, términos técnicos explicados en la misma frase. Español rioplatense neutro (vos), sin emojis.
- Paráfrasis, nunca párrafos copiados. Sin datos de memoria: si no se encontró la fuente, no va.
- `read: 'full'` solo si se leyó el texto completo; si no, `'abstract'`. La página lo muestra.
- Si dos trabajos se contradicen, se dicen los dos valores.
- Cada etapa declara `kind`: `measured` (observado), `inferred` (deducido) o `schematic` (dibujo). `basis` explica qué parte es cada cosa. Lo exagerado se aclara en el texto.
- Fuentes: trabajos con revisión de pares, servicios geológicos y observatorios. Preprints y resúmenes de congreso, solo si se aclara.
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
