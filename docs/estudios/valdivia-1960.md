# Valdivia 1960 — estudio y contrato para futura escena

Fecha: 22/12/2026. ChatGPT. Sin interfaz ni cambios comunes. Base solicitada: `6d331dc3cece5f9d97d16356bf229c9e678c64b0`.

**Estado científico: preliminar.** No se obtuvo una inversión espacial publicada en formato reutilizable con permiso comprobado. Dos escenarios reproducen parámetros escalares publicados, no los campos de deslizamiento originales. Las posiciones de observación son de localidad, no coordenadas de estación de 1968. No presentar el cálculo como reconstrucción validada, pronóstico, mapa de amenaza ni simulación de inundación. Las referencias {clave} se aplican también al futuro texto en inglés.

## 1. Secuencia

Chile continental: UTC−4 en mayo de 1960, confirmado para el principal por NOAA {noaasos}; las otras horas se convierten con el mismo supuesto. El catálogo retrospectivo informa magnitud preferida; no intercambiar Ms, Mw e intensidad. Las horas y profundidades son soluciones de catálogo, no mediciones exactas.

| Evento | UTC | Chile (UTC−4) | Magnitud y método | Fuente |
|---|---|---|---|---|
| 21/05 precursor Concepción | 10:02:57 | 06:02:57 | Mw 8.1 retrospectivo; Plafker & Savage Ms ~7.5 y GMT 10:02:50 | {usgs21}, {plafker70} |
| 22/05 Angol | 10:30:44 | 06:30:44 | M 7.1 preferida; tipo no confirmado en lista anual | {usgsseq} |
| 22/05 Cañete | 10:32:47 | 06:32:47 | M 6.8 preferida; tipo no confirmado | {usgssig} |
| 22/05 Traiguén | 18:56:02 | 14:56:02 | Mw 7.8 USGS preferida, Mw 8.6 ISCGEM; método del momento sísmico; discrepancia explícita | {traiguen} |
| 22/05 principal | 19:11:20 | 15:11:20 | Mw 9.5 preferida; ISCGEM Mw 9.6; Ms histórico ~8.5 a las 19:11:17 GMT | {usgsmain}, {plafker70} |
| 23/05 Carahue | 00:25:48 | 22/05 20:25:48 | M 6.5 catálogo; tipo no comprobado | {usgssig} |
| 23/05 Calbuco | 02:46:35 | 22/05 22:46:35 | M 6.3 catálogo; tipo no comprobado | {usgssig} |
| 06/06 cerca de Puerto Chacabuco | 05:55:48 | 01:55:48 | M 7.7 catálogo; tipo no comprobado | {usgsseq} |

USGS localiza el principal a 38.143° S, 73.407° O y 25 km de profundidad {usgsmain}. El hipocentro es un punto, no el centro ni los límites de la ruptura. Cifuentes estima ~150 km de ruptura precursora y 920 ±100 km para el principal a partir de réplicas y deformación, extendiéndose hacia el sur {cifuentes89}. Los eventos listados son ejemplos, no un catálogo completo. Kanamori & Cipar interpretaron una señal de periodo muy largo previa al principal; no dibujar una ruptura lenta como observación inequívoca {kanamori74}.

## 2. Ruptura y discrepancias

| Modelo / evidencia | Longitud y ancho | Dip, rake, slip | Momento / límites | Fuente |
|---|---|---|---|---|
| Plafker & Savage (1970), geología/geodesia | ~1000 km, ancho ≥60 km | inclinación moderada hacia E, slip dip 20–40 m; componente lateral menor posible | Deformación regional, intervalo de medida no equivale estrictamente a segundos del principal | {plafker70} |
| Plafker (1972), referido por Barrientos & Ward | 1000 × 120 km | 20° E, slip 20 m | Modelo uniforme; no descargar subfallas inexistentes | {bw90} |
| Barrientos & Ward (1990), uniforme USP | 850 × 130 km | 20° E, strike N7°E, rake 105°, 17 m; esquina superior sur a 4 km | 9.4×10^22 Nm; ubicación de extremo sur poco resuelta | {bw90}, §4 Fig.4 |
| Barrientos & Ward, variable VSP | banda ~900 × 150 km | heterogéneo, parches de 50–100 km; algunos profundos de 80–110 km | 9.5×10^22 Nm; posible deslizamiento post-sísmico/aseísmico en profundidad | {bw90} |
| Kanamori & Cipar (1974), sismología | 800 × 200 km | dip ~10°, slip medio 24 m | 2.7×10^23 Nm; no equivale a geodesia estática | {kanamori74} |
| Fujii & Satake (2013), tsunami y geodesia | subfallas, no se verificó tabla completa | tsunami solo tiende a slip más profundo; inversión conjunta favorece 17–34 km | No exportar matriz sin confirmar licencia | {fujii13}, {watada23} |
| Ho et al. (2019), conjunta transoceánica | ~800 × 150 km, 436 subfallas de ~27.7 × 19.6–25.5 km | rake 90°: tres máximos ~34, 35, 34 m cerca de 39.5, 43 y 45°S; rake 110°: 38,37,37 m | 1.27×10^23 Nm (Mw~9.3) a 90°, 1.36×10^23 Nm (Mw~9.4) a 110°; 140° → 1.86×10^23 Nm | {ho19}, §5.3 |
| Barberopoulou et al. (2015), escenario lejano | 800 × 200 km | slip 24 m, 10° dip, 90° rake, 10° strike; profundidad al techo 87.73 km según tabla 1 nota 11 | No es inversión costera; profundidad inusual tal como impresa; sin coordenadas de referencia | {barber15} |

La longitud no es una constante única: rectángulo geodésico, banda de slip, extensión de réplicas y área deformada miden cosas diferentes. El slip y el Mo dependen de la geometría, los datos y módulo de corte. El fuerte desacuerdo de momento no se soluciona promediando. Los tres parches de Ho son **inferidos**, no superficies observadas. No convertir la profundidad de foco (25 km) a techo de cada falla.

## 3. Geometría y carga

La placa de Nazca se mueve hacia y bajo Sudamérica. Slab2 de USGS {slab2} estima la geometría a partir de múltiples observaciones; no son puntos de roca medidos directamente ni la geometría de 1960 exacta. La figura 1 de Hocking et al. marca 66 mm/a en el tramo Nazca–Sudamérica y 20 mm/a al sur de la triple unión (otra placa; no usar este último como convergencia de toda Nazca) {hocking17}. Se entrega recorte de las curvas del repo, limitado a 80–65°O, 48–35°S y malla interpolada de 0.25° con huecos; resolución de dibujo, no precisión de datos. Para geometría nativa reemplazar con los grids de profundidad, dip y strike del dataset oficial de Sudamérica y conservar su máscara.

El ciclo es una cuenta de movimiento: déficit (m) = tiempo (años) × convergencia (mm/a) × fracción trabada / 1000. Por ejemplo 300 años × 66 × 1 → 19.8 m, **hipótesis didáctica**, no medida de carga actual. La liberación es un parámetro de la escena, no predicción del próximo sismo; fracción de liberación escala linealmente slip en Okada. No simula acoplamiento espacial, viscoelasticidad, afterslip ni movimiento horizontal.

## 4. Deformación medida

Plafker & Savage utilizaron marcadores de mareas, vegetación y testimonios, además de nivelación y triangulación repetidas {plafker70}, {bw90}. Barrientos & Ward describen 166 niveles marinos (error típico RMS 0.31 m), 130 diferencias de elevación (0.13 m) y 16 deformaciones horizontales, observadas años después. Extremos reportados: Guamblin +5.7 m, Valdivia −2.7 m {bw90}; el póster USGS posterior muestra +5.8 y −2.3 m en su síntesis regional {plafkerposter}. Nelson et al. estiman 1–2 m de hundimiento regional del estuario de Valdivia (no confundir con extremo local) {nelson09}.

| Localidad | Cambio vertical (m, + levantamiento) | Incertidumbre +/− (m) | Indicador |
|---|---:|---|---|
| Río Andalíen | +0.3 | +0.4/−0.4 | mareas |
| Río Tirúa | −0.2 | +0.4/−0.4 | mareas |
| Río Lingue | −1.6 | +0.4/−0.9 | vegetación |
| Chaihuín | −0.7 | +0.4/−0.4 | mareas |
| Pucatrihue | −1.3 | +0.4/−0.4 | mareas |
| Llico | −1.1 | +0.2/−0.2 | mareas y vegetación coincidentes |
| Río Maullín | −1.5 | +0.4/−0.9 | vegetación; testimonio −1.6 sin error |
| Chucalén | −1.0 | +0.2/−0.2 | vegetación |

Todos los valores de la tabla: Hocking et al. (2017), tabla 1 {hocking17}, que reporta datos de Plafker & Savage. CC BY confirmado. Para Chaihuín, Pucatrihue y Llico las coordenadas aproximadas se tomaron de las marcas de ejes de Fig. 1B (mapa de lugar, no estación). Otras cinco localizaciones aproximadas, solo contexto; véase también la tesis UdeC tabla 6.10 {udec}. **No interpretar la métrica como validación con puntos de estación**. El único valor positivo de la tabla no tiene ubicación suficientemente exacta para puntuar. Para ampliar descargar las coordenadas originales de 1968, confirmar permiso y añadir puntos de levantamiento. No extrapolar valores de tsunami a deformación del suelo.

## 5. Ciclo paleosísmico

En estuarios, suelos enterrados y mantos de arena documentan inundación y subsidencia pasadas. Cisternas et al. (2005) encuentran evidencia de un evento grande en 1575, con subsidencia/tsunami poco evidentes en 1737 y 1837 en el sitio investigado; el slip de 1960 equivale a 250–350 años de movimiento de placas y el ciclo grande anterior duró casi cuatro siglos {cisternas05}. No es periodicidad rígida ni predicción. Nelson et al. identifican registros incompletos por erosión, variación relativa del mar y recuperación post-sísmica {nelson09}. Hocking et al. discuten diatomeas y la dependencia de la calibración local/regional {hocking17}.

## 6. Efectos y consecuencias

- La intensidad macrosísmica MMI describe efectos, no magnitud. El Atlas USGS muestra intensidad IX en Concepción y valores elevados regionales {shakemap}. La cartografía histórica resulta de observaciones e interpolación, no red moderna de acelerógrafos. No presentar un campo de PGA como instrumentación de 1960.
- Sacudida y derrumbes: en Riñihue, deslizamientos bloquearon el desagüe por el río San Pedro; el agua acumulada amenazó poblaciones aguas abajo. Tres deslizamientos cerraron la salida y el lago subió 26.5 m antes de drenar por canales artificiales a fines de junio; se excavaron para reducir el riesgo aguas abajo {rinihue63}. El deslizamiento de ladera no se calcula con Okada; requerir topografía y modelo de estabilidad independientes.
- Tsunami por desplazamiento del fondo: la síntesis USGS del póster indica run-up regional 4–12 m y máximo ~15 m {plafkerposter}; NOAA cita hasta 25 m en Chile en su resumen {noaasos}. Los valores no comparten necesariamente sitio, datum ni definición: no promediar, distinguir run-up/altura en costa de amplitud offshore. NOAA reporta llegada al Pacífico, incluidos Hawái, Japón y Filipinas; en Japón hasta 6.3 m según NOAA SOS. La deformación vertical de suelo no es altura ni propagación de ola; para eso integrar hidrodinámica separada.
- Víctimas: NOAA NCEI da un rango amplio para Chile, 490–5700 por terremoto y tsunami en conjunto {noaancei}; NOAA SOS estima unas 2000 en Chile y 139 en Japón. No sumar cifras de diferentes compilaciones ni convertir el intervalo en una única cifra exacta.
- Puyehue–Cordón Caulle: evento confirmado desde 24/05 a 30/07/1960, VEI 3 según catálogo GVP {gvp60}. Empezó aproximadamente 48 horas tras el terremoto {gvpvolcano}. Su relación temporal es observada, atribución causal al terremoto no queda demostrada por proximidad temporal; no suponer que todo terremoto desencadena erupciones.

## 7. Guion bilingüe para la escena futura

Convenciones: extensión regional 80–65°O, 48–35°S; en el render local proyectado usar km y altura positiva hacia arriba, no grados tratados como km. La malla no tiene batimetría, no rellenar celdas nulas. Escala vertical 1:1 por defecto; si exagerada, declarar factor y mantener la escala física en etiquetas. Para escenas mapear longitud/latitud WGS84; no aplicar contrato de bloque volcánico de 16 km. Citas iguales en ES/EN.

| Etapa | kind y base | ES | EN | Geometría / límites |
|---|---|---|---|---|
| 1 Placas | inferred: geometría moderna invertida {slab2} | Nazca se hunde bajo Sudamérica; el contacto no es plano. | Nazca descends beneath South America; the interface is not flat. | Curvas recortadas y malla enmascarada; profundidad km positiva abajo. No dibujar bajo celdas nulas. |
| 2 Traba | schematic: simplificación cinemática {hocking17}, {cisternas05} | Parte del contacto se traba mientras las placas convergen. 66 mm/a es un valor de referencia, no una tasa universal. | Part of the interface is locked while plates converge. 66 mm/yr is a reference, not a universal rate. | Flecha de convergencia y déficit calculado; escenario 300 años, 19.8 m con traba completa; valores de entrada, no historia real. |
| 3 Precursores | measured/catalogue + inferred rupture {usgsseq}, {traiguen}, {cifuentes89} | Los sismos del 21 y 22 antecedieron al principal. La extensión del primero se estima en unos 150 km. | Shocks on 21 and 22 May preceded the mainshock. The first rupture is estimated at about 150 km. | Mostrar epicentro como punto si catálogo lo provee; banda esquemática de 150 km. Fechas/horas tabla. |
| 4 Ruptura grande | inferred: modelos alternativos {usgsmain}, {bw90}, {ho19} | El 22 de mayo a las 15:11 locales ocurrió el Mw 9.5. Las fallas reconstruidas difieren: no hay una única geometría exacta. | At 15:11 local on 22 May the Mw 9.5 earthquake struck. Inferred fault geometries differ; no single exact rupture is known. | Foco 25 km de catálogo; USP 850×130 km, 20°; Ho banda ~800×150 km; picos 34–35 m esquemáticos, no inventar campo por color. |
| 5 Deformación | measured sites vs schematic model {hocking17}, {bw90} | La costa subió en algunos sectores y bajó en otros. En Llico se midió −1.1 ±0.2 m. | The coast rose in some areas and subsided in others. At Llico the reported change was −1.1 ±0.2 m. | Separar marcadores y superficie Okada coloreada; etiquetas de residuales, sin afirmar coincidencia. El cálculo usa escenarios uniformes, no inversión publicada. |
| 6 Tsunami y derrumbes | measured accounts + schematic mechanism {noaasos}, {plafkerposter}, {rinihue63} | El movimiento marino inició el tsunami; también hubo deslizamientos y bloqueo en Riñihue. | Seafloor motion generated the tsunami; landslides and blockage at Riñihue also occurred. | No usar onda alta = dz. Mostrar origen y expansión cualitativa; para propagación/inundación se requiere modelo independiente. Run-up 4–12 m regional, extremos según fuentes. |
| 7 Réplicas y volcán | measured/catalogue {usgsseq}, {gvp60} | Hubo réplicas importantes; el Cordón Caulle inició una erupción el 24 de mayo. La coincidencia temporal no prueba causalidad. | Major aftershocks followed; Cordón Caulle started erupting on 24 May. Temporal proximity does not prove causation. | 06/06 M7.7 de catálogo, erupción VEI 3, 24/05–30/07; símbolos no escalados a energía. |
| 8 Memoria geológica | inferred paleoseismic + schematic cycle {cisternas05}, {nelson09} | Suelos y depósitos marinos conservan evidencia de terremotos anteriores como el de 1575. No permiten fechar el próximo. | Soils and marine deposits preserve evidence of earlier earthquakes such as 1575. They do not predict the next date. | Secuencia conceptual de capas sin espesor inventado, intervalos y datos de §5. |

## 8. Entrega computacional

- `public/data/quake/valdivia1960/slab2-contours.json`: curvas de profundidad derivadas del blob fijado, recorte sin unir segmentos exterior/interior.
- `slab2-surface.json`: 61×53, paso 0.25°; interpolación lineal Delaunay de vértices sin ambigüedad, coordenadas locales escaladas a 41.5°S; anula triángulos con arista >1.5° escalados o diferencia de profundidad >80 km. Solo 789/3233 celdas válidas. Esta decisión conservadora es de implementación, no parte del Slab2 original. Para reconstruir: deduplicar coordenadas, eliminar coincidencias de distinta profundidad, triangular, evaluar baricéntricas de los nodos, aplicar máscara. No usa SciPy en runtime ni añade dependencia al repo.
- `observations.json`: valores CC BY, ocho localidades; tres en métricas exploratorias, no estaciones exactas; separa signos e incertidumbres.
- `slip-models.json`: dos escenarios, parámetros publicados pero anclaje común esquemático 75.5°O/41.5°S, elegido antes de comparar. El segundo conserva la profundidad al techo impresa por Barberopoulou et al. No se optimizó ningún parámetro. Para un campo real, descargar **Data Sets S2/S3/S4** del suplemento de Ho 2019, confirmar permiso de publicación de los datos y convención de referencia, convertir las dimensiones km→m y validar contra observaciones antes de agregar. No se verificó licencia ni archivo S2/S3/S4, por lo que no se incorpora.
- `src/lib/quake/study/valdivia1960/index.ts`: API pura sin DOM ni servidor, usa Okada compartido sin modificar. `displacementAtM`, `displacementGridM`, `slipBudgetM`, `releasedFaults`, `compareStations`; salida metros positivos hacia arriba; grilla respeta orden de lats/lons. Rechaza parámetros no finitos, dimensiones y dips inválidos, profundidades que intersectan la superficie, fracciones inválidas. Falla al encontrar singularidad, no reemplaza por cero. No soporta ruptura dinámica ni tsunami. `spec: 'noaa sift'` sigue la convención del código base, no se utiliza en estos datos.
- `scripts/verify-valdivia.ts`: pruebas de estructura, tamaño, límites, signo, cero/mitad de slip, ciclo, grilla y residuos. Métricas **exploratorias**, no se exige pasar umbral porque el objetivo es informar el desajuste. Resultados primera corrida: escenario Plafker MAE 1.936 m, RMSE 1.946 m, sesgo −1.936 m, 0/3 dentro del margen; escenario lejano MAE 1.068 m, RMSE 1.101 m, sesgo +1.068 m, 0/3. Chaihuín −2.890 vs −0.7 m (peor del primero); Pucatrihue +0.144 vs −1.3 m (peor del segundo). Ninguno es adecuado para una reconstrucción histórica cuantitativa. Grilla 100×100 ~5 ms mediana de 5 corridas Node local; no es benchmark navegador. Datos ~27.4 kB, bajo 300 kB.
- Ningún dato negativo se ocultó ni se calibró sobre esos tres lugares. La falta de datos de levantamiento con georreferencia apta impide evaluar ambos signos con precisión. Antes de integrar como estudio cuantitativo, conseguir grilla original Slab2 y modelo finito autorizado, validar posiciones y datos geodésicos históricos, correr pruebas con red geodésica independiente o discutir dependencia con la inversión.

## 9. Referencias y alcance de lectura

`full-web` indica que se consultó la página institucional disponible; **no equivale a leer el paper original**. `partial` indica pasajes/secciones/figuras extraídos y `abstract` solo resumen. No se alcanzó el requisito de seis artículos científicos completos; no marcar estos como full en la escena. Más de 15 fuentes identificadas y efectivamente consultadas. Todo dato discutido arriba está rastreado a la sección consultada; los artículos completos y suplemento pendientes se señalan.

| Clave | Fuente | Lectura, sección |
|---|---|---|
| usgsmain | [USGS, producto de origen/Mw del principal](https://earthquake.usgs.gov/earthquakes/eventpage/official19600522191120_30/origin/magnitude?code=iscgem879136&source=us) | partial; tabla orígenes, Mw oficial vs ISCGEM |
| usgs21 | [USGS, origen del precursor 21/05](https://earthquake.usgs.gov/earthquakes/eventpage/iscgem879106/technical) | full-web; Mw 8.1 |
| usgsseq | [USGS catálogo M7+ 1960](https://earthquake.usgs.gov/earthquakes/browse/m7-world.php?year=1960) | full-web; listado anual |
| usgssig | [USGS significant earthquakes 1960](https://earthquake.usgs.gov/earthquakes/browse/significant.php?year=1960) | partial; entradas mayo/junio |
| traiguen | [USGS origen Traiguén](https://earthquake.usgs.gov/earthquakes/eventpage/official19600522185602_30/origin/detail) | full-web; datos y discrepancia de magnitud |
| plafker70 | [Plafker & Savage (1970), Mechanism of the Chilean Earthquakes](https://www.usgs.gov/publications/mechanism-chilean-earthquakes-may-21-and-22-1960) | abstract USGS; acceso al texto íntegro no comprobado |
| plafkerposter | [USGS OFR 2010-1152, póster Plafker/Savage](https://pubs.usgs.gov/of/2010/1152/presentations/of2010-1152_poster_b_plafker-savage.pdf) | texto completo de una página extraído; figuras no comprobadas visualmente |
| cifuentes89 | [Cifuentes (1989), JGR 94, 665–680](https://doi.org/10.1029/JB094iB01p00665) | abstract; ruptura previa y principal |
| bw90 | [Barrientos & Ward (1990), GJI 103, 589–598](https://academic.oup.com/gji/article-pdf/103/3/589/1579711/103-3-589.pdf) | partial; resumen, §§3,4, Fig.4, conclusiones |
| kanamori74 | [Kanamori & Cipar (1974), Focal process of the great Chilean earthquake](https://authors.library.caltech.edu/records/gefvs-bbn09) | abstract; restricción por ondas largas |
| fujii13 | [Fujii & Satake (2013), Pure Appl. Geophys. 170, 1493–1509](https://doi.org/10.1007/s00024-012-0524-2) | partial; inversión, lectura con revisión Watada; no tabla de subfallas |
| ho19 | [Ho et al. (2019), JGR Solid Earth](https://doi.org/10.1029/2018JB016996) | partial; §5.3 y resumen, no suplemento |
| watada23 | [Watada et al. (2023), Progress and application of the synthesis of trans-oceanic tsunamis](https://doi.org/10.1186/s40645-023-00555-1) | partial §3.16, comparación de profundidades Fujii/Satake |
| barber15 | [Barberopoulou, Legg & Gica (2015), JMSE 3, 1382–1403](https://doi.org/10.3390/jmse3041382) | partial; §6.1, Tabla 1, nota 11, licencia CC BY 4.0 |
| slab2 | [Hayes (2018), Slab2 USGS release](https://doi.org/10.5066/F7PV6JNV); [catálogo y licencia](https://data.usgs.gov/datacatalog/data/USGS%3A5aa41473e4b0b1c392eaaf2d) | full-web ficha datos; no descarga de grilla original |
| hocking17 | [Hocking, Garrett & Cisternas (2017), Journal of Quaternary Science](https://doi.org/10.1002/jqs.2933); [PDF CC BY](https://eprints.whiterose.ac.uk/id/eprint/154301/1/Hocking_et_al_2017_Journal_of_Quaternary_Science.pdf) | partial; métodos, Fig.1, Tabla 1, licencia explícita |
| udec | [Tesis UdeC, anexo 6.7](https://repositorio.udec.cl/server/api/core/bitstreams/08624c80-8428-4b11-9b59-0d3267c8aeaa/content) | partial, tabla 6.10; referencias geográficas gruesas, no dataset redistribuido |
| cisternas05 | [Cisternas et al. (2005), Nature, USGS ficha](https://www.usgs.gov/publications/predecessors-giant-1960-chile-earthquake), DOI 10.1038/nature03943 | abstract; 1575, 1737, 1837 |
| nelson09 | [Nelson, Kashima & Bradley (2009), BSSA 99, 71–86](https://pubs.usgs.gov/publication/70032598) | abstract; 1–2 m y ausencia de preservación |
| shakemap | [USGS Macroseismic Atlas](https://earthquake.usgs.gov/earthquakes/eventpage/official19600522191120_30/shakemap/metadata) | partial; MMI, Concepción IX |
| noaasos | [NOAA Science on a Sphere, Chile 1960](https://sos.noaa.gov/catalog/datasets/tsunami-historical-series-chile-1960/) | full-web; fecha/hora local, tsunami, altura, fuente del modelo |
| noaancei | [NOAA NCEI, On This Day](https://www.ncei.noaa.gov/news/day-1960-chilean-earthquake-and-tsunami) | partial; rango de víctimas, efectos transoceánicos |
| rinihue63 | [Davis & Karzulovic (1963), Landslides at Lago Riñihue, Chile](https://cir.nii.ac.jp/crid/1360299458683110016) | abstract; tres deslizamientos, laguna sube 26.5 m, canales artificiales |
| usgsstories | [USGS Circular 1187, Surviving a Tsunami](https://pubs.usgs.gov/circ/c1187/c1187.pdf) | partial; efectos y testimonios |
| gvp60 | [Smithsonian GVP, erupciones de 1960](https://volcano.si.edu/faq/Eruption_Data_by_Year.cfm?checkyear=1960) | partial; ficha evento, VEI 3 |
| gvpvolcano | [GVP, Puyehue–Cordón Caulle](https://volcano.si.edu/volcano.cfm?vn=357150&vtab=External) | partial; registro fotográfico, 48 h |

**Pendiente crítico:** lectura completa de seis papers, licencias y descarga de modelos finitos georreferenciados. No promover este estudio a publicación hasta cerrar esa brecha y realizar revisión geológica/geodésica del módulo. Escena 3D a cargo de Claude, no modificada.
