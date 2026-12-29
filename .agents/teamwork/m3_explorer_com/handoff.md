# Explorer 1 Handoff (`m3_explorer_com`) — Blueprint Verificado: `Comunicación Científica`

> **Core Conclusion:** Se inspeccionaron `ORIGINAL_REQUEST.md`, `PROJECT.md`, `explorer_survey_1/handoff.md`, `src/courses/desarrolloHumanoCourse.ts` (1,046 líneas, estándar de oro no-STEM del 1.º Semestre), `course-syllabus-data.js:216-241`, `seed-data.js:1-81`, `course-curriculum-pack.js:982-1008` y `src/components/AgronomyDiagram.tsx:1-250`. Este documento entrega el **blueprint completo, cuantitativamente verificado y libre de errores normativos** para construir `/home/antigravity/src/courses/comunicacionCientificaCourse.ts` (`export const COMUNICACION_CIENTIFICA_COURSE: DeepProgressiveCourse`, prefijo `com`, 8 módulos progresivos, 16 `practiceChecks` con balance `[4,4,4,4]` y 8 preguntas `approvalExam` con balance `[2,2,2,2]`).

---

## 1. Hallazgos de Inspección (Evidencia Verificada)

### 1.1 Estándar de Oro No-STEM (`src/courses/desarrolloHumanoCourse.ts:1-1046`)
- **Archivo:** `1,046` líneas, `79,817` bytes (~`8,321` palabras).
- **Importación y firma:** `import type { DeepProgressiveCourse } from '../progressiveCourses';` → `export const COMUNICACION_CIENTIFICA_COURSE: DeepProgressiveCourse = { ... };`.
- **Estructura y tono observados:**
  - `tagline`: 185–220 caracteres (`'Ruta universitaria completa en 8 módulos: desde ... hasta ...'`).
  - `estimatedHours`: `'8 módulos · ~2.5 h'` (cadena exacta).
  - `readingTime`: `'18 min'`–`'22 min'` por módulo.
  - `accentHue`: 6 dígitos hexadecimales `#rrggbb` (obligatorio porque `PensumExplorer.tsx:597` concatena `${activeDeepModule.accentHue}14`).
  - `objectives`: exactamente 3 por módulo, con verbos medibles en infinitivo.
  - `fieldHook`: ~220–320 caracteres, anclado en cultivos/regiones reales de Guatemala.
  - `keyTerms`: exactamente 4 `{ term, definition }` por módulo.
  - `sections`: 3 secciones numeradas (`'1. ...'`, `'2. ...'`, `'3. ...'`), 1–2 párrafos por sección (~250–340 caracteres/párrafo), y **exactamente 1 sección con `highlight`** por módulo.
  - `referenceTable`: `{ title, headers, rows }` de 3–4 columnas × 4–5 filas.
  - `formulas`: 2–3 `{ label, expression, note }` por módulo usando notación Unicode limpia (`×`, `÷`, `−`, `±`, `√`, `≤`, `≥`, `α`, `→`, `↔`, `⁻¹`, `²`, `x̄`, `Σ`).
  - `workedExamples`: 2–3 por módulo (`level: 'Básico' | 'Intermedio' | 'Aplicado al Campo'`), con 3–5 pasos concretos y `answer` verificable.
  - `commonMistakes`: 2 `{ mistake, correction }` por módulo.
  - `agronomyConnection`: ~110–180 caracteres enlazando cursos reales del pensum (Semestres 3–10).
  - `masteryChecklist`: exactamente 3 afirmaciones en primera persona (`'Redacto...'`, `'Construyo...'`, `'Calculo...'`).
  - `practiceChecks`: estrictamente **2** por módulo (4 opciones cada una, IDs `com-m<1..8>-c<1..2>`).
  - `approvalExam`: estrictamente **8** `QuizQuestionItem` (`ex-com-1`..`ex-com-8`), 4 opciones cada una, `courseName: 'Comunicación Científica'`.
  - **Balance `correctIndex`:** `practiceChecks` = `[4, 4, 4, 4]`, `approvalExam` = `[2, 2, 2, 2]`, total = `[6, 6, 6, 6]`.

### 1.2 Referencia de Syllabus y Material Legado
- **`seed-data.js:13`:** `{ id: 'c02-03', cycle: 2, order: 3, name: 'Comunicación Científica', area: 'Gestión y Tecnología', summary: 'Redacción técnica, búsqueda bibliográfica y presentación de informes y artículos agronómicos.' }`
- **`course-syllabus-data.js:216-241`:** 4 temas base que nuestro curso de 8 módulos expande y supera con rigor universitario:
  1. Estructura IMRyD de informes y artículos técnicos.
  2. Búsqueda bibliográfica y evaluación de fuentes confiables (IICA, FAO, ICTA, SciELO, Google Scholar).
  3. Normas de citación (APA / IICA) y prevención de plagio.
  4. Diseño de tablas, gráficos y presentaciones técnicas orales.
- **`course-curriculum-pack.js:982-1008` (`cur-c02-comunicacion`):** Plantilla básica de 7 viñetas sobre informes de gira de campo. Nuestro curso de 8 módulos la supera ampliamente incorporando legibilidad cuantitativa, IMRyD riguroso, ecuaciones booleanas y métricas de recuperación (`Precisión`, `Exhaustividad`, `F1`), APA 7.ª edición vs. IICA-CATIE, integridad académica + Zotero/Mendeley + índice de similitud, tablas/figuras científicas con SI + DE/EE/CV%/Tukey, revisión por pares + carta a revisores + protocolos de tesis, y comunicación oral/póster científico/extensión rural.

### 1.3 Acoplamiento Crítico de Diagramas SVG (`PROJECT.md § 4` & `AgronomyDiagram.tsx:226-229`)
- **`com-m2`** será conectado en M4 al diagrama **`scientific_imryd_flow`** → Módulo 2 **DEBE** ser Estructura IMRyD, título, resumen, palabras clave y flujo de redacción científica.
- **`com-m6`** será conectado en M4 al diagrama **`statistics_distribution`** (título existente en `AgronomyDiagram.tsx:227-228`: *"Esquema Estadístico: Media, Desviación Estándar y Coeficiente de Variación"* — *"En ensayos de campo un CV < 15% refleja buena uniformidad experimental; analiza siempre tendencia central y dispersión"*) → Módulo 6 **DEBE** cubrir tablas/figuras científicas, unidades SI y estadística descriptiva en resultados (`x̄`, `DE`, `EE`, `CV %`, barras de error y letras de Tukey/Duncan), manteniendo coherencia exacta con el criterio `CV < 15 %`.

### 1.4 Cursos Reales Aguas Abajo del Pensum (`seed-data.js:18-81`) para `agronomyConnection`
Usar **exclusivamente** nombres exactos del pensum real:
- **3.º Semestre:** `Bioquímica`, `Botánica Sistemática`, `Climatología y Zonas de Vida`, `Topografía Aplicada a la Agricultura`
- **4.º Semestre:** `Edafología I`, `Estadística para la Toma de Decisiones`, `Ecología General`, `Sistemas de Información Geográfica`
- **5.º Semestre:** `Economía Agrícola`, `Edafología II`, `Fisiología Vegetal`, `Genética General`, `Producción Agrícola I (Flores y Frutos)`
- **6.º Semestre:** `Formulación y Evaluación de Proyectos Agrícolas`, `Microbiología Agrícola`, `Producción Agrícola II (Hortalizas)`, `Propagación de Plantas`
- **7.º Semestre:** `Administración Agrícola`, `Cultivos Agroforestales (Café, Cacao y Cardamomo)`, `Fitopatología I`, `Sistemas de Riego y Drenajes`
- **8.º Semestre:** `Diseños Experimentales para la Agricultura`, `Fertilidad de Suelos y Nutrición Vegetal`, `Fitopatología II`, `Manejo de Malezas`
- **9.º Semestre:** `Extensión Rural`, `Seminario de Tesis I`, `Sistemas de Gestión de la Calidad Agroindustrial`, `Planeación Estratégica`, `Mejoramiento de Plantas y Biotecnología`
- **10.º Semestre:** `Seminario de Tesis II`, `Manejo Integrado de Plagas (MIP)`, `Sistemas de Certificación Agrícola e Industrial`, `Agricultura Sostenible y Climáticamente Inteligente`, `Comercio Internacional de Productos Agrícolas`

---

## 2. Metadatos Globales del Archivo Target

- **Archivo a crear (en fase de construcción M3):** `/home/antigravity/src/courses/comunicacionCientificaCourse.ts`
- **Constante exportada:** `export const COMUNICACION_CIENTIFICA_COURSE: DeepProgressiveCourse`
- **`courseName`:** `'Comunicación Científica'`
- **Clave de registro (M4):** `'comunicación científica'`
- **`estimatedHours`:** `'8 módulos · ~2.5 h'`
- **`tagline` (~198 caracteres):**
  `'Ruta universitaria completa en 8 módulos: desde redacción técnica clara, estructura IMRyD y búsqueda booleana hasta APA 7.ª edición, tablas con SI y CV %, revisión por pares y defensa de tesis.'`
- **Meta de profundidad:** ~`1,000–1,120` líneas / ~`62–75` KB / ~`8,000–8,800` palabras (equivalente exacto a `desarrolloHumanoCourse.ts`).

### Paleta `accentHue` (8 hexadecimales de 6 dígitos distintos)
| Módulo | ID | Nivel | `readingTime` | `accentHue` | Diagrama M4 |
|---|---|---|---|---|---|
| M1 | `com-m1` | `Desde Cero` | `'18 min'` | `'#1e4f6e'` | — |
| M2 | `com-m2` | `Introducción` | `'20 min'` | `'#235e3c'` | `scientific_imryd_flow` |
| M3 | `com-m3` | `Fundamentos` | `'20 min'` | `'#2c5878'` | — |
| M4 | `com-m4` | `Intermedio` | `'22 min'` | `'#6b3e26'` | — |
| M5 | `com-m5` | `Aplicado` | `'20 min'` | `'#5a3d6e'` | — |
| M6 | `com-m6` | `Avanzado` | `'22 min'` | `'#1f6458'` | `statistics_distribution` |
| M7 | `com-m7` | `Profundización` | `'21 min'` | `'#784b1e'` | — |
| M8 | `com-m8` | `Dominio` | `'21 min'` | `'#1d5438'` | — |

---

## 3. Blueprint Detallado Módulo por Módulo (`com-m1`..`com-m8`)

---

### MÓDULO 1 (`com-m1`) — `Desde Cero`
- **Título:** `Fundamentos de la Comunicación Científica y Redacción Técnica Agronómica`
- **Subtítulo:** `Cómo distinguir ciencia, reporte técnico y divulgación rural escribiendo con claridad, precisión y concisión.`
- **`accentHue`:** `'#1e4f6e'` | **`readingTime`:** `'18 min'`
- **Objectives (3):**
  1. Diferenciar los propósitos, audiencias y formatos de la comunicación científica, el informe técnico agronómico y la divulgación rural.
  2. Aplicar los principios de claridad, concisión, precisión y objetividad para depurar oraciones verbosas o ambiguas en informes agrícolas.
  3. Emplear correctamente la nomenclatura científica binomial y métricas básicas de concisión y legibilidad en textos técnicos en español.
- **`fieldHook`:** Un ensayo perfecto sobre fertilización en café en Cobán, Alta Verapaz, no sirve si el informe mezcla opiniones sin datos, omite el nombre científico del patógeno o usa párrafos confusos de diez líneas. En agronomía, la investigación solo se completa cuando se comunica con rigor verificable.
- **`keyTerms` (4):**
  1. `Comunicación Científica` — Intercambio formal de resultados originales entre pares mediante manuscritos estructurados, datos reproducibles y revisión crítica.
  2. `Divulgación Agronómica` — Traducción rigurosa de hallazgos científicos a lenguaje accesible para productores, técnicos de campo y sociedad sin distorsionar la evidencia.
  3. `Precisión y Concisión Técnica` — Uso de vocabulario exacto, cifras con unidades y el menor número de palabras necesarias sin sacrificar información esencial.
  4. `Nomenclatura Binomial` — Sistema linneano de dos palabras en cursiva (Género con mayúscula inicial + epíteto específico en minúscula, p. ej. *Zea mays* L.) que evita ambigüedad regional.
- **`sections` (3; highlight en Sección 2):**
  1. `1. Comunicación científica, informe técnico y divulgación: tres registros complementarios` — Contrastar audiencia, canal, lenguaje y evidencia (artículo arbitrado vs. informe de gira/finca vs. hoja técnica o día de campo).
  2. `2. Los cuatro pilares de la prosa científica: claridad, concisión, precisión y objetividad` — Eliminar muletillas ("es importante mencionar que", "a nivel de"), evitar adjetivos vagos ("mucho", "bastante") sustituyéndolos por magnitudes medidas; aclarar uso legítimo de voz impersonal ("se evaluó") y voz activa clara ("evaluamos", aceptada por APA 7 para evitar ambigüedad). **Highlight:** *"Regla de oro de la redacción científica: escribe para informar y permitir la replicación, nunca para impresionar con palabras rebuscadas."*
  3. `3. Nomenclatura científica y legibilidad cuantitativa en textos agronómicos` — Reglas de *Coffea arabica*, *Hemileia vastatrix*, abreviatura tras primera mención (*C. arabica*), uso de `sp.` / `spp.` (sin cursiva), longitud óptima de oración (15–25 palabras) e índice de legibilidad de Fernández Huerta para español.
- **`referenceTable`:** `Comparación de registros de comunicación en Ingeniería Agronómica` (4 cols: `Registro`, `Audiencia principal`, `Formato típico`, `Ejemplo en Guatemala` × 4 filas: Artículo científico, Informe técnico de campo, Boletín de extensión/divulgación, Ficha técnica de laboratorio).
- **`formulas` (3):**
  1. `Longitud Media de Oración (LMO)`: `LMO = Total de palabras ÷ Número de oraciones` — Nota: Meta en prosa técnica en español: `15–25 palabras/oración`; superar `35` reduce la comprensión.
  2. `Índice de Legibilidad de Fernández Huerta (español)`: `L = 206.84 − 0.60·P − 1.02·F` — Nota: `P` = sílabas por cada 100 palabras; `F` = palabras promedio por frase (`60–70` = lectura normal óptima; `< 30` = muy difícil).
  3. `Tasa de Reducción de Verbosidad`: `% Reducción = [(P_inicial − P_final) ÷ P_inicial] × 100` — Nota: Mide cuánta paja se eliminó al editar sin perder ningún dato técnico.
- **`workedExamples` (2, verificados):**
  1. `Básico` — Depurar una oración verbosa de 40 palabras de un informe de laboratorio de maíz en Chimaltenango (*"Es sumamente importante mencionar que en el presente trabajo de laboratorio se procedió a realizar la medición de la altura de un total de veinte plantas de maíz que crecieron muy bien gracias al abono aplicado hace quince días."*) a una oración técnica precisa de 18 palabras (*"Se midió la altura de 20 plantas de Zea mays L. 15 días después de aplicar fertilización nitrogenada."*).
     - Cálculo exacto: `[(40 − 18) ÷ 40] × 100 = (22 ÷ 40) × 100 = 55.0 %` de reducción de verbosidad, ganando nombre científico y precisión.
  2. `Intermedio` — Calcular el índice de Fernández Huerta antes y después de editar un extracto técnico de 100 palabras:
     - Borrador A: `P = 240` sílabas/100 palabras, 2 oraciones (`F = 100 ÷ 2 = 50` palabras/oración) → `L = 206.84 − 0.60(240) − 1.02(50) = 206.84 − 144.00 − 51.00 = 11.84` (Muy difícil).
     - Versión editada B: `P = 210` sílabas/100 palabras, 5 oraciones (`F = 100 ÷ 5 = 20` palabras/oración) → `L = 206.84 − 0.60(210) − 1.02(20) = 206.84 − 126.00 − 20.40 = 60.44` (Normal, claridad técnica óptima).
- **`commonMistakes` (2):**
  1. Escribir nombres científicos sin cursiva o con el epíteto específico en mayúscula (`Zea Mays`). → Corrección: *Zea mays* L. (género en mayúscula, epíteto en minúscula, ambos en cursiva; sigla del autor `L.` y `sp.`/`spp.` en redonda).
  2. Usar adjetivos subjetivos ("alta producción", "suelo muy ácido", "bastante plaga") en lugar de valores cuantitativos. → Corrección: reportar magnitudes y unidades (`6.4 t ha⁻¹`, `pH 4.8`, `18 % de incidencia`).
- **`agronomyConnection`:** Prepara la redacción rigurosa de bitácoras, informes de laboratorio y reportes técnicos en `Botánica Sistemática`, `Edafología I`, `Fitopatología I` y `Seminario de Tesis I`.
- **`masteryChecklist` (3):** Distingo los tres registros de comunicación agronómica; edito párrafos verbosos logrando oraciones de 15–25 palabras sin perder rigor; escribo nombres científicos binomiales respetando cursivas y mayúsculas.

---

### MÓDULO 2 (`com-m2`) — `Introducción` *(WIRED TO `scientific_imryd_flow`)*
- **Título:** `Estructura IMRyD: Título, Resumen, Palabras Clave y Flujo del Artículo Científico`
- **Subtítulo:** `La arquitectura universal que conecta problema, metodología reproducible, resultados objetivos y discusión fundamentada.`
- **`accentHue`:** `'#235e3c'` | **`readingTime`:** `'20 min'`
- **Objectives (3):**
  1. Explicar la función exacta, el contenido obligatorio y el tiempo verbal adecuado de cada sección del formato IMRyD (Introducción, Materiales y Métodos, Resultados y Discusión).
  2. Redactar títulos informativos concisos (12–15 palabras), resúmenes autónomos (150–250 palabras) y palabras clave normalizadas (AGROVOC).
  3. Auditar la coherencia lógica entre objetivos específicos, variables metodológicas, resultados reportados y conclusiones de un manuscrito agronómico.
- **`fieldHook`:** Cuando un investigador del ICTA o un tesista de Sacatepéquez evalúa híbridos de tomate tolerantes a *Begomovirus*, un lector en México o Colombia puede evaluar el estudio en 5 minutos gracias al formato IMRyD: sabe exactamente dónde hallar el diseño, las dosis y el análisis sin leer a ciegas.
- **`keyTerms` (4):**
  1. `Estructura IMRyD` — Acrónimo de Introducción, Materiales y Métodos, Resultados y Discusión; estándar internacional de artículos científicos empíricos formalizado en las ciencias naturales y agrarias.
  2. `Resumen (Abstract)` — Síntesis autónoma de 150–250 palabras que condensa objetivo, método, resultados cuantitativos clave y conclusión sin incluir citas ni referencias a tablas.
  3. `Reproducibilidad Metodológica` — Grado de detalle en Materiales y Métodos (coordenadas, altitud, suelo, genotipo, dosis, diseño y estadística) que permite a otro agrónomo repetir el ensayo.
  4. `Descriptores / Palabras Clave` — De 3 a 5 términos técnicos normalizados (p. ej. tesauro AGROVOC de la FAO) que indexan el artículo en bases de datos y complementan el título.
- **`sections` (3; highlight en Sección 1):**
  1. `1. Qué responde cada bloque IMRyD y qué tiempo verbal exige` — Las cuatro preguntas clásicas de Robert Day: Introducción (¿qué problema se estudió y por qué? — presente para hechos establecidos, pasado para antecedentes), Materiales y Métodos (¿cómo y dónde se hizo? — pasado), Resultados (¿qué se encontró? — pasado, sin especulación), Discusión (¿qué significan los hallazgos? — pasado para hallazgos propios y presente para mecanismos/principios). **Highlight:** *"El principio de oro de IMRyD: cada sección tiene un lugar único; interpretar datos en Resultados o introducir métodos nuevos en Discusión rompe la lógica científica."*
  2. `2. Título informativo, Resumen autónomo y Palabras Clave (AGROVOC)` — Anatomía del título (12–15 palabras, sin palabras vacías como "Estudio sobre...", incluye variable respuesta + factor + especie + contexto); estructura del resumen en 5 oraciones clave (contexto, objetivo, método, hallazgo con números, conclusión); regla de no repetir exactamente palabras ya presentes en el título dentro de las palabras clave.
  3. `3. Flujo de coherencia interna y balance de extensión entre secciones` — Matriz de alineación (cada objetivo específico exige al menos una variable medida en M&M, un bloque en Resultados y una respuesta en Conclusiones) y proporción típica de extensión del manuscrito (I: 15–20 %, M&M: 20–25 %, R: 25–30 %, D: 30–35 %).
- **`referenceTable`:** `Mapa operativo de la estructura IMRyD en ciencias agronómicas` (4 cols: `Sección`, `Pregunta central`, `Tiempo verbal predominante`, `Extensión típica y contenido clave` × 5 filas: Título y Resumen, Introducción, Materiales y Métodos, Resultados, Discusión y Conclusiones).
- **`formulas` (3):**
  1. `Proporción de Sección IMRyD`: `% Sección = (Palabras de la sección ÷ Total de palabras del cuerpo IMRyD) × 100` — Nota: Balance saludable: Introducción 15–20 %, M&M 20–25 %, Resultados 25–30 %, Discusión 30–35 %.
  2. `Regla de Arquitectura Frontal`: `Título (12–15 palabras) + Resumen (150–250 palabras) + Palabras clave (3–5 descriptores)` — Nota: Es lo único que leen la mayoría de evaluadores antes de decidir leer el artículo completo.
  3. `Matriz de Coherencia Interna`: `1 Objetivo Específico ↔ ≥ 1 Variable en M&M ↔ ≥ 1 Dato en Resultados ↔ 1 Conclusión` — Nota: Cualquier objetivo sin dato correspondiente deja el artículo incompleto.
- **`workedExamples` (2, verificados):**
  1. `Básico` — Depurar un título deficiente de 24 palabras (*"Estudio investigativo sobre el efecto de diferentes dosis de fertilización nitrogenada en el cultivo de maíz amarillo en parcelas de Jutiapa durante el año"*) a un título científico de 14 palabras: *"Efecto de dosis de nitrógeno sobre el rendimiento de Zea mays L. en Jutiapa"*.
     - Conteo verificado: 14 palabras exactas; elimina muletillas ("Estudio investigativo sobre", "diferentes", "el cultivo de"), añade variable medible (`rendimiento`) y nombre científico (*Zea mays* L.).
  2. `Aplicado al Campo` — Auditar el equilibrio IMRyD de un manuscrito agronómico de `4,000` palabras en el cuerpo principal: Introducción `600`, Materiales y Métodos `1,000`, Resultados `1,100`, Discusión `1,300`.
     - Cálculos verificados: `I = (600 ÷ 4,000) × 100 = 15.0 %`; `M&M = (1,000 ÷ 4,000) × 100 = 25.0 %`; `R = (1,100 ÷ 4,000) × 100 = 27.5 %`; `D = (1,300 ÷ 4,000) × 100 = 32.5 %`. Suma = `100.0 %`. Todas las secciones caen dentro de los rangos estándar óptimos.
- **`commonMistakes` (2):**
  1. Mezclar interpretación, citas de otros autores y especulaciones dentro de la sección de Resultados (cuando no se usa formato combinado R&D). → Corrección: en Resultados presentar hallazgos objetivos con estadística; reservar comparaciones y explicaciones fisiológicas para la Discusión.
  2. Incluir citas bibliográficas o referencias a "Tabla 2" dentro del Resumen. → Corrección: el Resumen debe ser 100 % autosuficiente porque se indexa por separado en SciELO, AGRIS y Google Scholar.
- **`agronomyConnection`:** Es la columna vertebral de los reportes de laboratorio en `Fisiología Vegetal`, `Microbiología Agrícola`, `Diseños Experimentales para la Agricultura` y la tesis en `Seminario de Tesis I` y `II`.
- **`masteryChecklist` (3):** Ubico correctamente cada dato y tiempo verbal en la sección IMRyD que corresponde; redacto títulos de 12–15 palabras y resúmenes autónomos de 150–250 palabras; verifico la correspondencia entre objetivos, métodos, resultados y conclusiones.

---

### MÓDULO 3 (`com-m3`) — `Fundamentos`
- **Título:** `Búsqueda Bibliográfica Rigurosa, Operadores Booleanos y Evaluación de Fuentes`
- **Subtítulo:** `Estrategias de recuperación de evidencia en SciELO, AGRIS, FAO, ICTA e IICA con precisión medible.`
- **`accentHue`:** `'#2c5878'` | **`readingTime`:** `'20 min'`
- **Objectives (3):**
  1. Construir ecuaciones de búsqueda reproducibles combinando operadores booleanos (`AND`, `OR`, `NOT`), comillas de frase exacta (`""`), truncamiento (`*`) y paréntesis.
  2. Seleccionar repositorios y bases de datos confiables para agronomía latinoamericana y guatemalteca (SciELO, AGRIS, FAO, ICTA, IICA/SIDALC, Google Scholar).
  3. Evaluar la calidad científica de una fuente mediante criterios objetivos y cuantificar el desempeño de una búsqueda con Precisión, Exhaustividad y puntaje `F1`.
- **`fieldHook`:** Si buscas en Google simplemente `plaga maíz Guatemala`, obtendrás miles de blogs comerciales y foros sin sustento. En cambio, una ecuación booleana en AGRIS o SciELO con `"Dalbulus maidis" AND "Zea mays" AND Guatemala` entrega en segundos artículos arbitrados y boletines validados del ICTA.
- **`keyTerms` (4):**
  1. `Operadores Booleanos` — Conectores lógicos (`AND`, `OR`, `NOT`) basados en el álgebra de Boole que combinan, amplían o excluyen términos en bases bibliográficas.
  2. `Truncamiento (*)` — Símbolo comodín colocado en la raíz de una palabra (p. ej. `fertiliz*`) para recuperar simultáneamente todas sus variantes morfológicas (`fertilizante`, `fertilización`, `fertilizar`).
  3. `Literatura Arbitrada vs. Literatura Gris` — Artículos evaluados por pares en revistas indexadas frente a documentos técnicos institucionales no comerciales (boletines ICTA, manuales FAO, tesis) útiles si provienen de instituciones confiables.
  4. `Precisión y Exhaustividad (Recall)` — Métricas de recuperación de información: la precisión mide el porcentaje de resultados útiles entre los recuperados; la exhaustividad mide qué proporción de toda la literatura relevante se logró capturar.
- **`sections` (3; highlight en Sección 1):**
  1. `1. Álgebra booleana aplicada a búsquedas agronómicas` — Uso exacto de `AND` (intersección, reduce ruido y eleva precisión), `OR` (unión de sinónimos y términos bilingües español/inglés o nombre común/científico), `NOT` o `-` (exclusión cuidadosa), `""` (frase exacta como `"manejo integrado de plagas"`), `*` (truncamiento) y paréntesis `()` para jerarquía lógica, además de filtros `site:icta.gob.gt` y `filetype:pdf`. **Highlight:** *"Regla práctica de búsqueda: une sinónimos con OR dentro de paréntesis y cruza conceptos distintos con AND; así maximizas relevancia sin perder artículos en inglés."*
  2. `2. Ecosistema de bases confiables para el agroestudiante en Guatemala` — Fortalezas de **SciELO** (acceso abierto latinoamericano, *Agronomía Mesoamericana*), **AGRIS (FAO)** (literatura agrícola mundial multilingüe), **IICA / SIDALC** (catálogo agrícola de las Américas), **ICTA** (validaciones de variedades de maíz, frijol y hortalizas en Guatemala), **Anacafé / Cedicafé** (caficultura), **Google Scholar** (rápido, requiere filtro crítico) y **DOAJ**.
  3. `3. Evaluación crítica de fuentes (matriz CRAAP) y métricas de recuperación` — Distinguir fuentes primarias (artículos originales), secundarias (revisiones sistemáticas, metaanálisis) y terciarias (manuales/enciclopedias); aplicar filtro CRAAP (Actualidad 5–10 años salvo clásicos, Relevancia, Autoridad/afiliación, Exactitud/revisión por pares y Propósito no comercial); calcular Precisión, Exhaustividad y `F1`.
- **`referenceTable`:** `Operadores y comandos clave para ecuaciones de búsqueda científica` (4 cols: `Operador / Símbolo`, `Función lógica`, `Efecto en resultados`, `Ejemplo agronómico` × 6 filas: `AND`, `OR`, `NOT / −`, `"..."`, `*`, `site: / filetype:`).
- **`formulas` (3):**
  1. `Precisión de Búsqueda (Precision)`: `P (%) = (Artículos relevantes recuperados ÷ Total recuperados) × 100` — Nota: Alta precisión significa poco ruido; mejora añadiendo `AND`, comillas `""` y nombres científicos.
  2. `Exhaustividad o Cobertura (Recall)`: `E (%) = (Artículos relevantes recuperados ÷ Total relevantes en el corpus) × 100` — Nota: Alta exhaustividad evita omitir estudios clave; mejora añadiendo sinónimos con `OR` y truncamiento `*`.
  3. `Puntaje F1 (Media armónica de P y E)`: `F1 = 2 × (P × E) ÷ (P + E)` — Nota: Con `P` y `E` en proporción (`0–1`) o porcentaje (`0–100 %`), resume el equilibrio entre precisión y cobertura.
- **`workedExamples` (2, verificados):**
  1. `Básico` — Comparar la precisión de dos búsquedas sobre roya del café en Guatemala:
     - Búsqueda 1 sin operadores (`roya café`): `250` resultados totales, `25` relevantes → `P₁ = (25 ÷ 250) × 100 = 10.0 %`.
     - Búsqueda 2 booleana `("Hemileia vastatrix" OR "roya del café") AND "Coffea arabica" AND (fungicid* OR "control biológico") AND Guatemala`: `40` resultados totales, `32` relevantes → `P₂ = (32 ÷ 40) × 100 = 80.0 %`.
     - Mejora: `80.0 % ÷ 10.0 % = 8` veces mayor precisión (+70 puntos porcentuales).
  2. `Intermedio` — Evaluar una ecuación de búsqueda sobre estrés hídrico en frijol (*Phaseolus vulgaris*) contra un corpus validado de `40` artículos relevantes existentes. La ecuación recupera `50` artículos, de los cuales `30` son relevantes:
     - `P = (30 ÷ 50) × 100 = 60.0 %` (`0.60`).
     - `E = (30 ÷ 40) × 100 = 75.0 %` (`0.75`).
     - `F1 = 2 × (0.60 × 0.75) ÷ (0.60 + 0.75) = 0.90 ÷ 1.35 = 0.6667` → **`66.7 %`**.
- **`commonMistakes` (2):**
  1. Buscar únicamente en español y con nombres comunes locales (p. ej. "gusano cogollero" o "chicharrita"). → Corrección: combinar con `OR` el nombre científico (*Spodoptera frugiperda*, *Dalbulus maidis*) y términos en inglés (`fall armyworm`, `corn leafhopper`), donde está > 75 % de la literatura global.
  2. Citar Wikipedia, Rincón del Vago, blogs de agrotiendas o publicaciones sin autoría verificable como base del marco teórico. → Corrección: usar fuentes primarias arbitradas (SciELO, AGRIS, DOAJ) e instituciones técnicas oficiales (ICTA, FAO, IICA, Anacafé).
- **`agronomyConnection`:** Sustenta la construcción del marco teórico en `Fitopatología II`, `Manejo Integrado de Plagas (MIP)`, `Mejoramiento de Plantas y Biotecnología` y el estado del arte de `Seminario de Tesis I`.
- **`masteryChecklist` (3):** Construyo ecuaciones booleanas válidas combinando `AND`, `OR`, `NOT`, `""` y `*`; selecciono bases agronómicas confiables según el tema; calculo e interpreto Precisión, Exhaustividad y `F1`.

---

### MÓDULO 4 (`com-m4`) — `Intermedio`
- **Título:** `Normas APA 7.ª Edición y Convenciones IICA-CATIE en Literatura Agronómica`
- **Subtítulo:** `Dominio exacto de citas narrativas, parentéticas, listas de referencias con DOI y normas latinoamericanas.`
- **`accentHue`:** `'#6b3e26'` | **`readingTime`:** `'22 min'`
- **Objectives (3):**
  1. Aplicar con exactitud las reglas de citas en texto de APA 7.ª edición (narrativas, parentéticas, citas cortas vs. en bloque y uso de `et al.` desde la primera cita para 3 o más autores).
  2. Formatear referencias completas en APA 7.ª edición para artículos con DOI (`https://doi.org/...`), libros (sin ciudad editorial) e informes técnicos institucionales (ICTA, FAO, Anacafé).
  3. Contrastar el formato APA 7.ª edición con las convenciones IICA-CATIE utilizadas tradicionalmente en tesis y boletines agronómicos latinoamericanos.
- **`fieldHook`:** En el examen de protocolo de tesis o al enviar un artículo a *Agronomía Mesoamericana*, un error sistemático de citación —como enlistar cinco autores en la primera cita bajo APA 7 o escribir `doi:` en lugar de `https://doi.org/`— delata descuido metodológico y devuelve el manuscrito para corrección.
- **`keyTerms` (4):**
  1. `Cita Narrativa vs. Parentética` — En la narrativa el autor integra la oración (`Pérez (2023) demostró...`); en la parentética autor y año van entre paréntesis al final de la idea (`(Pérez, 2023)`).
  2. `Regla "et al." (APA 7)` — Para obras de **3 o más autores**, APA 7.ª edición abrevia desde la **primera cita** (`López et al., 2024`), sin punto tras `et`, con punto tras `al.` y sin cursiva.
  3. `DOI (Digital Object Identifier)` — Identificador persistente único de un documento científico que en APA 7 debe presentarse siempre como enlace completo `https://doi.org/10.xxxx/xxxxx`.
  4. `Sangría Francesa` — Formato obligatorio de la lista de referencias donde la primera línea de cada entrada inicia en el margen izquierdo y las líneas subsiguientes se sangran `1.27 cm` (`0.5 pulgadas`).
- **`sections` (3; highlight en Sección 1):**
  1. `1. Citas en texto en APA 7.ª edición: autorías, citas textuales y casos especiales` — Reglas exactas: 1 autor `(Pérez, 2023)`; 2 autores (`Pérez y Gómez (2023)` en narrativa; `(Pérez y Gómez, 2023)` en español o `(Pérez & Gómez, 2023)` en APA 7 en inglés); **3+ autores desde la 1.ª cita** `(López et al., 2024)`; citas textuales cortas (`< 40 palabras`, entre comillas + `p. XX`) vs. en bloque (`≥ 40 palabras`, sin comillas, sangría izquierda `1.27 cm`, punto antes del paréntesis); autor corporativo con sigla (`(Instituto de Ciencia y Tecnología Agrícolas [ICTA], 2023)` → luego `(ICTA, 2023)`); múltiples citas en orden alfabético separadas por `;`. **Highlight:** *"Cambio clave de APA 7 respecto a APA 6: desde 3 autores se usa 'et al.' desde la PRIMERA mención en texto, se elimina la ciudad de publicación en libros y el DOI va siempre como URL https://doi.org/..."*
  2. `2. Lista de referencias en APA 7: artículos, libros e informes técnicos` — Orden alfabético estricto, sangría francesa `1.27 cm`, hasta 20 autores listados (≥ 21: primeros 19 + `...` + último). Artículo: título en tipo oración (solo 1.ª palabra, tras dos puntos y nombres propios/género en mayúscula), *Nombre de la Revista* y *volumen* en cursiva, `(número)` sin cursiva pegado al volumen, páginas y `https://doi.org/...` (sin punto final tras el enlace). Libro: sin lugar geográfico. Informe institucional: si autor = editorial (FAO, ICTA), no repetir editorial.
  3. `3. Convenciones IICA-CATIE en la literatura agronómica latinoamericana` — Por qué coexiste en agronomía (CATIE, ICTA, facultades agropecuarias de Centroamérica): cita en texto sin coma `(Pérez 2023)` en versiones clásicas, lista de referencias con apellidos en mayúsculas o formato `Apellido, N.` + año sin paréntesis + `volumen(número):páginas.` y ciudad/país en libros. Regla profesional: consultar siempre las normas editoriales vigentes de la facultad o revista destino antes de redactar.
- **`referenceTable`:** `Comparativa precisa: APA 7.ª edición vs. Convención IICA-CATIE` (4 cols: `Elemento`, `Regla APA 7.ª edición`, `Convención clásica IICA-CATIE`, `Error frecuente a evitar` × 5 filas: Cita 3+ autores, Artículo revista volumen/número, DOI / enlace electrónico, Libro (lugar de publicación), Orden y sangría de referencias).
- **`formulas` (3):**
  1. `Plantilla Artículo Científico (APA 7)`: `Apellido, I. (Año). Título del artículo. *Nombre de la Revista*, *vol*(núm), pp–pp. https://doi.org/...` — Nota: Revista y volumen en *cursiva*; número entre paréntesis sin cursiva y sin espacio tras el volumen.
  2. `Regla de Umbral de Cita Textual (APA 7)`: `< 40 palabras → en línea entre "..." (p. X)  |  ≥ 40 palabras → bloque sin comillas, sangría 1.27 cm` — Nota: En ciencias agrarias se prefieren paráfrasis técnicas; reserva citas textuales solo para definiciones legales o exactas.
  3. `Regla de Correspondencia Biunívoca (1:1)`: `N_fuentes_citadas_en_texto = N_entradas_en_Referencias` — Nota: Toda cita en texto debe existir en Referencias y toda referencia debe haberse citado al menos una vez.
- **`workedExamples` (3, verificados):**
  1. `Básico` — Convertir los metadatos de un artículo de 4 autores (María Morales, Carlos Ruiz, Ana Tux y Luis Chan; año 2024; título "Respuesta del frijol negro a inoculación con Rhizobium en Petén"; revista *Agronomía Mesoamericana*; volumen 35, número 2, páginas 1–14; DOI `10.15517/am.2024.54321`) en cita parentética de primera mención y entrada de referencia APA 7:
     - Cita 1.ª mención: `(Morales et al., 2024)` (NO enlistar los 4 autores).
     - Referencia APA 7: `Morales, M., Ruiz, C., Tux, A., y Chan, L. (2024). Respuesta del frijol negro a inoculación con *Rhizobium* en Petén. *Agronomía Mesoamericana*, *35*(2), 1–14. https://doi.org/10.15517/am.2024.54321`
  2. `Intermedio` — Formatear la primera y segunda cita parentética y la referencia APA 7 de un boletín técnico publicado por el Instituto de Ciencia y Tecnología Agrícolas (2023), titulado *Guía técnica para el manejo del cultivo de maíz en el corredor seco*, disponible en `https://www.icta.gob.gt/publicaciones/maiz-2023.pdf`:
     - 1.ª cita: `(Instituto de Ciencia y Tecnología Agrícolas [ICTA], 2023)`.
     - 2.ª cita: `(ICTA, 2023)`.
     - Referencia: `Instituto de Ciencia y Tecnología Agrícolas. (2023). *Guía técnica para el manejo del cultivo de maíz en el corredor seco*. https://www.icta.gob.gt/publicaciones/maiz-2023.pdf` (no se repite el ICTA como editorial ni se escribe "Recuperado de").
  3. `Aplicado al Campo` — Detectar y corregir 4 errores en una referencia APA 7 mal redactada (`Gomez, J., Perez, L., & Diaz, M. (2022). Efecto Del Riego Por Goteo En Tomate. Revista Agrícola, 18 (3), pp. 45-58. doi:10.1234/rag.22`, citada como `(Gomez, Perez y Diaz, 2022)`):
     - Errores corregidos: 1) Primera cita de 3 autores debe ser `(Gómez et al., 2022)`; 2) Título en tipo oración sin mayúsculas en cada palabra; 3) *Revista Agrícola*, *18*(3), 45–58 (volumen en cursiva, sin espacio antes de `(3)`, sin `pp.` en artículos de revista); 4) DOI como `https://doi.org/10.1234/rag.22`.
- **`commonMistakes` (2):**
  1. Listar todos los autores de un artículo de 3 a 5 autores en la primera cita (regla obsoleta de APA 6) o poner punto tras `et` (`et. al.`). → Corrección: en APA 7 se usa `et al.` desde la primera cita para 3 o más autores, sin punto después de `et`.
  2. Poner en cursiva el número de la revista `(2)`, incluir `pp.` antes de las páginas de un artículo, o escribir `"Recuperado de"` antes de un DOI o URL estable. → Corrección: solo revista y volumen van en cursiva; en artículos las páginas van directas (`45–58`); el DOI se escribe `https://doi.org/...` sin frase introductoria.
- **`agronomyConnection`:** Es requisito obligatorio en todos los trabajos escritos de `Edafología II`, `Fitopatología I`, `Formulación y Evaluación de Proyectos Agrícolas`, `Seminario de Tesis I` y publicación científica.
- **`masteryChecklist` (3):** Redacto citas narrativas y parentéticas APA 7 aplicando correctamente `et al.` y umbrales de 40 palabras; construyo referencias completas de artículos con DOI, libros e informes institucionales; distingo cuándo aplicar APA 7 frente a convenciones IICA-CATIE.

---

### MÓDULO 5 (`com-m5`) — `Aplicado`
- **Título:** `Integridad Académica, Parafraseo Técnico, Gestores Bibliográficos e Índices de Similitud`
- **Subtítulo:** `Cómo construir argumentos originales con fuentes trazables usando Zotero, Mendeley y auditoría ética.`
- **`accentHue`:** `'#5a3d6e'` | **`readingTime`:** `'20 min'`
- **Objectives (3):**
  1. Identificar las formas de mala conducta científica (fabricación, falsificación y tipos de plagio, incluido el plagio mosaico y citas inventadas) y sus consecuencias éticas y académicas.
  2. Aplicar el protocolo de 4 pasos de parafraseo técnico legítimo preservando fidelidad científica y atribución correcta de la fuente.
  3. Gestionar bibliotecas bibliográficas con Zotero o Mendeley e interpretar críticamente reportes de índices de similitud sin confundir coincidencia textual con plagio automático.
- **`fieldHook`:** Si un asesor copia sin acreditar tablas de dosis de fertilización o inventa referencias con una herramienta automática que nunca leyó, puede recomendar dosis erróneas para suelos volcánicos de Guatemala, perder su reputación profesional y enfrentar la anulación de su trabajo de graduación.
- **`keyTerms` (4):**
  1. `Mala Conducta Científica (FFP)` — Triada de faltas graves en ciencia: **Fabricación** (inventar datos), **Falsificación** (manipular/omitir datos para forzar resultados) y **Plagio** (apropiarse de ideas o textos ajenos sin crédito).
  2. `Plagio Mosaico (Patchwriting)` — Práctica deshonesta de copiar un párrafo cambiando solo algunos sinónimos o reordenando frases sin reelaboración real ni cita.
  3. `Gestor Bibliográfico (Zotero / Mendeley)` — Software que captura metadatos científicos (DOI, ISBN, PDF), organiza carpetas temáticas e inserta citas y referencias automáticas en Word, LibreOffice o Google Docs usando estilos CSL (APA 7, IICA).
  4. `Índice de Similitud` — Porcentaje de texto de un documento que coincide con bases de datos o publicaciones previas; es un indicador diagnóstico que siempre requiere revisión humana, no una prueba automática de plagio.
- **`sections` (3; highlight en Sección 2):**
  1. `1. Integridad científica, tipos de plagio y uso ético de herramientas digitales` — Diferenciar FFP (fabricación, falsificación, plagio); desglosar plagio directo, plagio mosaico, autoplagio y el riesgo emergente de citas "alucinadas" (referencias inexistentes generadas sin verificación). Principio ético: toda fuente citada debe haberse leído y verificado personalmente.
  2. `2. Protocolo de 4 pasos para un parafraseo técnico legítimo` — Paso 1: leer y comprender el texto fuente; Paso 2: cerrar la fuente y anotar solo conceptos/cifras clave; Paso 3: redactar con estructura sintáctica propia integrando el dato a tu argumento; Paso 4: verificar fidelidad técnica y colocar la cita `(Autor, Año)`. **Highlight:** *"Mito peligroso: 'si lo digo con mis propias palabras ya no necesito citar'. Falso: el parafraseo protege el texto, pero la idea y los datos siguen perteneciendo al autor original y SIEMPRE llevan cita."*
  3. `3. Flujo con gestores bibliográficos (Zotero/Mendeley) y lectura crítica del índice de similitud` — Captura por DOI en Zotero, organización por colecciones de curso/tesis, auditoría obligatoria de metadatos importados (cursivas en *Phaseolus vulgaris*, tildes, volumen faltante) y cambio instantáneo de estilo CSL (APA 7 ↔ IICA). Cómo interpretar Turnitin/Compilatio: excluir bibliografía y citas entrecomilladas legítimas, analizar bloques largos continuos y mantener similitud filtrada `< 15 %`.
- **`referenceTable`:** `Diagnóstico de malas prácticas frente a prácticas íntegras en redacción científica` (4 cols: `Práctica`, `Clasificación ética`, `Por qué falla`, `Práctica íntegra correcta` × 5 filas: Copiar sin comillas ni cita, Cambiar sinónimos sin citar [patchwriting], Omitir repeticiones atípicas para lograr p < 0.05, Citar un artículo leído en otro sin consultar el original, Usar gestor bibliográfico sin revisar metadatos).
- **`formulas` (2):**
  1. `Índice de Similitud Textual`: `Similitud (%) = (Palabras coincidentes ÷ Total de palabras evaluadas) × 100` — Nota: Debe interpretarse tras excluir lista de referencias y citas textuales correctamente entrecomilladas; umbral universitario referencial `< 15 %`.
  2. `Ecuación de Parafraseo Legítimo`: `Paráfrasis válida = Comprensión + Sintaxis propia + Fidelidad técnica + Cita (Autor, Año)` — Nota: Si falta la sintaxis propia es plagio mosaico; si falta la cita es apropiación de ideas.
- **`workedExamples` (2, verificados):**
  1. `Básico` — Transformar un fragmento original sobre *Spodoptera frugiperda* (Pérez y Morales, 2023: *"Las larvas de primeros instares de Spodoptera frugiperda raspan la epidermis foliar del maíz dejando ventanas translúcidas, pero desde el cuarto instar penetran el cogollo y reducen significativamente la eficacia de los insecticidas de contacto"*) rechazando un plagio mosaico y redactando una paráfrasis legítima:
     - Plagio mosaico (incorrecto): *"Los gusanos pequeños de Spodoptera frugiperda rasguñan la hoja del maíz creando ventanitas transparentes, pero en el cuarto estadio entran al cogollo y disminuyen mucho la eficiencia de los insecticidas de contacto."* (misma estructura, sin cita).
     - Paráfrasis legítima: *"El control químico por contacto sobre Spodoptera frugiperda en maíz pierde efectividad una vez que las larvas alcanzan el cuarto instar y se refugian dentro del cogollo, por lo que el monitoreo debe enfocarse en detectar el raspado foliar temprano (Pérez y Morales, 2023)."*
  2. `Aplicado al Campo` — Interpretar el reporte de similitud de un anteproyecto de tesis de `2,000` palabras totales (`1,820` en cuerpo + `180` en Referencias):
     - Reporte bruto (sin filtros): `320` palabras coincidentes → `(320 ÷ 2,000) × 100 = 16.0 %`.
     - Al excluir las `180` palabras de la lista de Referencias: quedan `140` palabras coincidentes en `1,820` palabras de cuerpo → `(140 ÷ 1,820) × 100 = 7.69 % ≈ 7.7 %`.
     - Auditoría humana: de esas `140` palabras, `85` son términos técnicos breves dispersos (aceptable), pero `55` forman un párrafo continuo copiado de un boletín sin comillas ni cita → **SÍ existe plagio localizado** aunque el porcentaje filtrado sea `7.7 %`! Acción: parafrasear el párrafo y citar la fuente.
- **`commonMistakes` (2):**
  1. Creer que obtener `< 10 %` en un detector de similitud garantiza ausencia total de plagio. → Corrección: un solo párrafo de 60 palabras copiado sin cita ya constituye plagio, independientemente del porcentaje global.
  2. Confiar ciegamente en las referencias importadas automáticamente por Zotero/Mendeley o Google Scholar sin revisarlas. → Corrección: los metadatos automáticos suelen importar títulos en MAYÚSCULAS, quitar cursivas a nombres científicos y omitir el DOI; siempre se revisan manualmente.
- **`agronomyConnection`:** Protege la validez ética y legal de protocolos y tesis en `Seminario de Tesis I`, `Seminario de Tesis II`, `Sistemas de Certificación Agrícola e Industrial` y auditorías técnicas profesionales.
- **`masteryChecklist` (3):** Distingo fabricación, falsificación, plagio directo y plagio mosaico; aplico el protocolo de 4 pasos para parafrasear siempre con cita; organizo y audito referencias en Zotero/Mendeley e interpreto críticamente reportes de similitud.

---

### MÓDULO 6 (`com-m6`) — `Avanzado` *(WIRED TO `statistics_distribution`)*
- **Título:** `Tablas, Figuras Científicas, Sistema Internacional (SI) y Estadística en Resultados`
- **Subtítulo:** `Cómo presentar medias, desviación estándar, error estándar, CV %, barras de error y separación de medias con rigor.`
- **`accentHue`:** `'#1f6458'` | **`readingTime`:** `'22 min'`
- **Objectives (3):**
  1. Diseñar tablas y figuras científicas autoexplicativas respetando las reglas exactas de ubicación de títulos/notas en APA 7.ª edición frente a la convención agronómica IICA-CATIE.
  2. Aplicar correctamente los símbolos, espaciado y conversiones del Sistema Internacional de Unidades (SI) desde unidades locales guatemaltecas (`qq/mz` → `kg ha⁻¹` o `t ha⁻¹`).
  3. Calcular e interpretar media (`x̄`), desviación estándar (`s`), error estándar (`EE`), coeficiente de variación (`CV %`), barras de error y letras de separación de medias (Tukey/Duncan) en resultados experimentales.
- **`fieldHook`:** Un reporte de ensayo de maíz en Chimaltenango que presenta una tabla llena de líneas verticales, escribe `"115 qqs./mz."` sin convertir al SI y grafica promedios sin barras de error ni letras de Tukey impide saber si un fertilizante realmente superó al testigo o si la diferencia fue simple azar del terreno.
- **`keyTerms` (4):**
  1. `Tabla Autoexplicativa` — Cuadro científico limpio (solo líneas horizontales, unidades en encabezados, decimales consistentes y notas explicativas al pie) comprensible sin releer todo el texto.
  2. `Coeficiente de Variación (CV %)` — Medida adimensional de dispersión relativa (`(s ÷ x̄) × 100`); en ensayos de campo agronómicos un `CV < 15 %` refleja buena uniformidad experimental.
  3. `Error Estándar de la Media (EE)` — Medida de precisión de la media muestral (`s ÷ √n`) usada frecuentemente en barras de error; siempre debe especificarse en el pie si las barras representan `± DE`, `± EE` o `IC 95 %`.
  4. `Letras de Separación de Medias (Tukey / Duncan)` — Letras minúsculas (`a, b, c`) colocadas junto a cada media en tablas o barras; tratamientos que comparten al menos una misma letra NO presentan diferencias estadísticamente significativas (`α = 0.05`).
- **`sections` (3; highlight en Sección 1):**
  1. `1. Anatomía de tablas y figuras: precisión entre APA 7.ª edición y convención IICA-CATIE` — Regla clave sin ambigüedades:
     - **En APA 7.ª edición:** tanto en **Tablas** como en **Figuras**, el número en **negrita** (`Tabla 1`, `Figura 1`) y el título descriptivo en *cursiva* se colocan **ARRIBA** del elemento, y las notas explicativas (`Nota.`) van **DEBAJO**.
     - **En convención agronómica clásica (IICA-CATIE y revistas tradicionales como *Crop Science*):** las **Tablas** llevan título **ARRIBA**, mientras que las **Figuras** llevan pie o leyenda explicativa **DEBAJO** del gráfico o imagen.
     - Reglas universales de diseño limpio: tablas sin líneas verticales (solo 3 horizontales: superior, bajo encabezados e inferior); selección de gráfico según tipo de variable (barras + barras de error para tratamientos categóricos; líneas/dispersión XY para dosis continuas o tiempo; boxplot para distribución y atípicos); prohibir gráficos 3D distorsionados y nunca duplicar exactamente los mismos números en tabla y figura. **Highlight:** *"Regla de precisión normativa: en APA 7.ª edición tanto Tablas como Figuras llevan número en negrita y título en cursiva ARRIBA y notas DEBAJO; en la convención clásica IICA-CATIE/revistas agronómicas, la tabla lleva título arriba y la figura lleva pie descriptivo debajo. Verifica siempre la guía de tu facultad o revista."*
  2. `2. Sistema Internacional de Unidades (SI) y equivalencias de campo en Guatemala` — Símbolos invariables sin plural ni punto (`kg`, `ha`, `m`, `L`, `s`, `°C`; nunca `kgs.`, `has.`, `mts.`); espacio entre cifra y unidad (`120 kg ha⁻¹`, `25 °C`); escritura con exponente negativo (`kg ha⁻¹`, `t ha⁻¹`) o barra oblicua simple (`kg/ha`, nunca dos barras como `kg/ha/año`, usar `kg ha⁻¹ año⁻¹`). Conversión clave para publicar ensayos guatemaltecos: `1 qq = 45.36 kg`, `1 mz ≈ 0.70 ha` (`6,987.4 m²`), por lo que `1 qq/mz ≈ 64.8–64.9 kg ha⁻¹`.
  3. `3. Estadística descriptiva en resultados: tendencia central, dispersión, CV % y Tukey` — Por qué nunca reportar una media aislada sin medida de dispersión (`DE` describe variabilidad individual de los datos; `EE` describe incertidumbre de la media); interpretación del `CV %` en campo (`< 10 %` muy buena uniformidad, `< 15 %` buena uniformidad experimental en parcelas agrícolas, `15–20 %` moderada, `> 25–30 %` alta variabilidad que exige revisar bloqueos o muestreo); lectura correcta de letras de Tukey/Duncan (`a`, `ab`, `b`).
- **`referenceTable`:** `Guía de selección visual y normas de presentación de resultados` (4 cols: `Elemento / Gráfico`, `Cuándo utilizarlo`, `Ubicación del título (APA 7 vs. IICA)`, `Requisitos obligatorios` × 5 filas: Tabla científica, Gráfico de barras con error, Gráfico de líneas / dispersión XY, Diagrama de caja [Boxplot], Fotografía o mapa de parcela).
- **`formulas` (3):**
  1. `Desviación Estándar Muestral (s / DE)`: `s = √[ Σ(xᵢ − x̄)² ÷ (n − 1) ]` — Nota: Mide la dispersión de las observaciones individuales alrededor de la media `x̄` en las mismas unidades del dato.
  2. `Error Estándar de la Media (EE)`: `EE = s ÷ √n` — Nota: Cuantifica la precisión con que la media muestral estima la media poblacional; indispensable declarar si las barras son `± EE` o `± DE`.
  3. `Coeficiente de Variación (CV %)`: `CV (%) = (s ÷ x̄) × 100` — Nota: En ensayos agronómicos de campo un `CV < 15 %` refleja buena uniformidad experimental.
- **`workedExamples` (2, verificados al 100 %):**
  1. `Intermedio` — Un ensayo de fertilización nitrogenada en maíz (Chimaltenango) registró en el tratamiento T2 (`n = 4` repeticiones) rendimientos de `6.2`, `6.6`, `6.4` y `6.8 t ha⁻¹`. Calcula `x̄`, `s`, `EE`, `CV %` y redacta el valor listo para tabla científica:
     - `Σ xᵢ = 6.2 + 6.6 + 6.4 + 6.8 = 26.0` → `x̄ = 26.0 ÷ 4 = 6.50 t ha⁻¹`.
     - Desviaciones `(xᵢ − x̄)`: `−0.30, +0.10, −0.10, +0.30` → suma de cuadrados `Σ(xᵢ − x̄)² = 0.09 + 0.01 + 0.01 + 0.09 = 0.20`.
     - Varianza muestral `s² = 0.20 ÷ (4 − 1) = 0.20 ÷ 3 = 0.0667` → `s = √0.0667 = 0.2582 ≈ 0.26 t ha⁻¹`.
     - `EE = 0.2582 ÷ √4 = 0.2582 ÷ 2 = 0.1291 ≈ 0.13 t ha⁻¹`.
     - `CV (%) = (0.2582 ÷ 6.50) × 100 = 3.97 % ≈ 4.0 %` (`< 15 %`, excelente uniformidad).
     - Formato en tabla: `6.50 ± 0.13 a` (con nota al pie: `Media ± EE, n = 4; Tukey α = 0.05; CV = 4.0 %`).
  2. `Aplicado al Campo` — Un ensayo de frijol negro en Jutiapa reportó un rendimiento de campo de `28 qq/mz`. Conviértelo a unidades del SI (`kg ha⁻¹` y `t ha⁻¹`) usando `1 qq = 45.36 kg` y `1 mz = 0.70 ha`, y corrige la unidad mal escrita `"28 qqs./mz."`:
     - Masa total en 1 manzana: `28 × 45.36 kg = 1,270.08 kg`.
     - Rendimiento por hectárea: `1,270.08 kg ÷ 0.70 ha = 1,814.4 kg ha⁻¹`.
     - En toneladas por hectárea: `1,814.4 ÷ 1,000 = 1.81 t ha⁻¹`.
     - Escritura correcta SI: `1,814 kg ha⁻¹` (o `1.81 t ha⁻¹`), sin plural ni puntos finales en símbolos.
- **`commonMistakes` (2):**
  1. Presentar barras de error en una figura sin indicar en el pie si corresponden a `± DE`, `± EE` o intervalo de confianza (`IC 95 %`), o duplicar los mismos datos en una tabla y un gráfico de barras. → Corrección: declarar explícitamente el tipo de barra de error y `n` en la nota, y elegir tabla O gráfico (no ambos) para el mismo conjunto de datos.
  2. Escribir símbolos de unidades con plural o punto (`kgs.`, `has.`, `lts.`) o asumir que dos medias con letras `ab` y `b` difieren significativamente. → Corrección: los símbolos SI nunca llevan `s` ni punto; tratamientos que comparten la letra `b` (`ab` y `b`) NO tienen diferencia estadística significativa.
- **`agronomyConnection`:** Enlaza directamente con `Estadística para la Toma de Decisiones`, `Diseños Experimentales para la Agricultura`, `Fertilidad de Suelos y Nutrición Vegetal` y el capítulo de resultados de `Seminario de Tesis II`.
- **`masteryChecklist` (3):** Formateo tablas y figuras respetando APA 7 o IICA-CATIE sin líneas verticales innecesarias; expreso resultados en unidades del SI convirtiendo desde `qq/mz`; calculo e interpreto `x̄`, `s`, `EE`, `CV %` y letras de Tukey.

---

### MÓDULO 7 (`com-m7`) — `Profundización`
- **Título:** `Revisión por Pares, Respuesta a Revisores y Protocolos de Investigación Agronómica`
- **Subtítulo:** `Del anteproyecto de tesis al arbitraje editorial: cómo gestionar dictámenes y redactar informes técnicos decisivos.`
- **`accentHue`:** `'#784b1e'` | **`readingTime`:** `'21 min'`
- **Objectives (3):**
  1. Distinguir las modalidades de revisión por pares (doble ciego, ciego simple y revisión abierta) y los cuatro tipos de dictámenes editoriales en revistas científicas.
  2. Redactar una carta de respuesta a revisores punto por punto con tono profesional, trazabilidad exacta de cambios y argumentación basada en evidencia cuando exista discrepancia.
  3. Estructurar protocolos de investigación (anteproyectos de tesis en tiempo futuro) e informes técnicos ejecutivos para gerencia agrícola.
- **`fieldHook`:** Recibir un correo editorial con 14 comentarios de dos revisores anónimos sobre tu manuscrito de papa en Tecpán no significa fracaso: "revisión mayor" es una invitación real a publicar si respondes punto por punto con serenidad, evidencia estadística y mejoras concretas.
- **`keyTerms` (4):**
  1. `Revisión por Pares (Peer Review)` — Evaluación crítica e independiente de un manuscrito realizada por especialistas del área antes de decidir su publicación en una revista científica.
  2. `Arbitraje Doble Ciego` — Modalidad donde ni los autores ni los revisores conocen la identidad de la contraparte, reduciendo sesgos de prestigio, género o país de origen.
  3. `Carta de Respuesta a Revisores (Rebuttal)` — Documento estructurado punto por punto que detalla cómo se atendió cada observación del comité editorial o justifica técnicamente cualquier desacuerdo.
  4. `Protocolo de Investigación (Anteproyecto)` — Plan formal redactado en tiempo futuro que define problema, hipótesis (`H₀`/`H₁`), objetivos medibles, diseño experimental, cronograma y presupuesto antes de ejecutar el ensayo.
- **`sections` (3; highlight en Sección 2):**
  1. `1. El proceso de revisión por pares y tipos de dictámenes` — Flujo editorial real (envío → revisión de escritorio/*desk check* → asignación a 2–3 pares → dictamen); modalidades (doble ciego, ciego simple, abierta); dictámenes posibles (aceptado sin cambios, revisiones menores, revisión mayor, rechazado) y cómo evitar revistas depredadoras (*predatory journals* que prometen publicación exprés sin arbitraje real a cambio de cuotas).
  2. `2. Arte y técnica de la carta de respuesta a revisores` — Regla de responder el `100 %` de los comentarios numerados (Comentario → Respuesta → Cambio exacto con página y línea en control de cambios); mantener tono agradecido y objetivo aun ante críticas severas; cómo discrepar con respeto usando cálculos o citas sólidas cuando un revisor malinterpretó el diseño de campo. **Highlight:** *"Un dictamen de 'revisión mayor' no es un rechazo: en revistas agronómicas arbitradas, la mayoría de los artículos finalmente publicados atravesaron al menos una ronda de correcciones sustanciales."*
  3. `3. Del protocolo de tesis al informe técnico ejecutivo` — Diferencia crítica de tiempo verbal y secciones entre Protocolo (tiempo futuro: planteamiento, hipótesis estadística `H₀`/`H₁`, objetivos medibles con verbos de Bloom, diseño, Gantt y presupuesto) frente a Informe Técnico de Finca (arranca con Resumen Ejecutivo de 1 página con diagnóstico y relación beneficio/costo para el gerente o productor).
- **`referenceTable`:** `Modalidades de revisión por pares y tipos de dictámenes editoriales` (4 cols: `Categoría`, `Cómo funciona`, `Ventaja principal`, `Acción recomendada para el autor` × 5 filas: Doble ciego, Ciego simple, Revisión abierta, Revisiones menores / mayores, Rechazo de escritorio [Desk Reject]).
- **`formulas` (3):**
  1. `Tasa de Aceptación Editorial`: `Tasa de aceptación (%) = (Manuscritos aceptados ÷ Manuscritos recibidos) × 100` — Nota: Revistas arbitradas rigurosas suelen aceptar entre 15 % y 40 %; desconfía de revistas que aceptan el 100 % en 48 horas.
  2. `Cobertura de Respuesta a Revisores`: `% Atendido = (Observaciones resueltas o justificadas ÷ Total de observaciones) × 100` — Nota: La meta obligatoria antes de reenviar es `100 %` (ningún comentario ignorado).
  3. `Fórmula de Objetivo Específico de Protocolo`: `Verbo infinitivo medible + Variable respuesta + Factor/Tratamiento + Especie y contexto` — Nota: Evita verbos no medibles como "conocer", "entender" o "estudiar".
- **`workedExamples` (2, verificados):**
  1. `Intermedio` — Redactar respuestas punto por punto a dos observaciones de un revisor sobre un ensayo de papa (*Solanum tuberosum*) en Sacatepéquez:
     - Observación 1 (aceptada): *"Falta reportar el pH inicial del suelo y el CV % del rendimiento."* → Respuesta: agradecer, añadir `pH 5.9 (agua 1:2)` en Materiales y Métodos (p. 4, líneas 18–19) y `CV = 8.4 %` en Tabla 2 (p. 7).
     - Observación 2 (discrepancia técnica cortés): *"¿Por qué usaron Bloques Completos al Azar (DBCA) en vez de un Diseño Completamente al Azar (DCA)?"* → Respuesta: agradecer la consulta y justificar con evidencia de campo (pendiente uniforme de `12 %` en la parcela que generaba gradiente de humedad/fertilidad; el bloqueo perpendicular a la pendiente redujo el error experimental, lo cual se explicó ahora explícitamente en p. 5, líneas 4–8).
     - Auditoría de cierre: `2 de 2 observaciones atendidas = 100 %`.
  2. `Aplicado al Campo` — Reformular el objetivo deficiente de un protocolo de tesis (*"Conocer el comportamiento de la fertilización fosfatada en papa"*) y redactar su hipótesis nula (`H₀`) y alternativa (`H₁`):
     - Objetivo medible: *"Evaluar el efecto de cuatro dosis de fósforo (0, 60, 120 y 180 kg P₂O₅ ha⁻¹) sobre el rendimiento comercial (t ha⁻¹) y porcentaje de tubérculos de primera calidad de Solanum tuberosum L. cv. Loman en Tecpán, Chimaltenango."*
     - `H₀`: Las medias de rendimiento comercial no difieren entre las cuatro dosis de fósforo (`μ₁ = μ₂ = μ₃ = μ₄`).
     - `H₁`: Al menos una dosis de fósforo produce un rendimiento comercial medio significativamente distinto.
- **`commonMistakes` (2):**
  1. Responder a los revisores con tono defensivo o ignorar comentarios difíciles esperando que el editor no lo note. → Corrección: responder con cortesía profesional y evidencia el 100 % de las observaciones; el editor verifica cada punto antes de decidir.
  2. Redactar un protocolo de tesis en pasado (como si ya se hubiera ejecutado) o usar verbos ambiguos como "conocer" o "ver". → Corrección: el protocolo se redacta en tiempo futuro y con verbos operativos verificables (`evaluar`, `determinar`, `cuantificar`, `comparar`).
- **`agronomyConnection`:** Prepara directamente el anteproyecto de `Seminario de Tesis I`, el informe final de `Seminario de Tesis II`, la evaluación técnica de `Formulación y Evaluación de Proyectos Agrícolas` y consultorías de `Administración Agrícola`.
- **`masteryChecklist` (3):** Distingo modalidades de arbitraje y detecto señales de revistas depredadoras; redacto cartas de respuesta a revisores punto por punto cubriendo el 100 % de comentarios; estructuro protocolos de investigación con objetivos medibles e hipótesis claras.

---

### MÓDULO 8 (`com-m8`) — `Dominio`
- **Título:** `Comunicación Oral Científica, Defensa de Tesis, Póster y Extensión Técnica en Guatemala`
- **Subtítulo:** `Cómo sintetizar diapositivas, dominar el reloj, defender hallazgos ante jurado y transferir ciencia en el campo.`
- **`accentHue`:** `'#1d5438'` | **`readingTime`:** `'21 min'`
- **Objectives (3):**
  1. Planificar el ritmo de diapositivas, la distribución temporal y el diseño visual limpio de una defensa de tesis, ponencia en congreso o póster científico.
  2. Aplicar la técnica EPRA y diapositivas de respaldo (*backup slides*) para responder con rigor y serenidad a las preguntas del jurado examinador.
  3. Adaptar un mismo resultado experimental del lenguaje académico de jurado al lenguaje práctico de extensión rural para productores guatemaltecos sin perder exactitud cuantitativa.
- **`fieldHook`:** En el examen privado de tesis dispones de 20 minutos exactos para convencer a tres examinadores sobre un año de investigación en campo; una semana después, debes explicar esos mismos resultados en un día de campo en Sololá a 35 productores que necesitan saber cuántos quintales extra cosecharán por manzana. Dominar ambos escenarios corona tu formación científica.
- **`keyTerms` (4):**
  1. `Ritmo de Diapositivas` — Relación óptima de `1 diapositiva limpia por cada 1.0–1.5 minutos` de exposición, evitando saltos apresurados y saturación cognitiva.
  2. `Póster Científico` — Síntesis visual de gran formato para congresos agronómicos con flujo en columnas, balance aproximado `40 % gráficos / 35 % espacio en blanco / 25 % texto` (300–500 palabras) y código QR.
  3. `Diapositivas de Respaldo (Backup Slides)` — Láminas técnicas adicionales colocadas después de la diapositiva de cierre (cuadros ANOVA completos, análisis de suelo, costos detallados) listas para responder preguntas profundas del jurado.
  4. `Protocolo EPRA en Defensa` — Secuencia profesional ante preguntas del jurado: **E**scuchar sin interrumpir → **P**arafrasear/precisar → **R**esponder con dato o evidencia → **A**mpliar brevemente o reconocer límites con honestidad.
- **`sections` (3; highlight en Sección 1):**
  1. `1. Arquitectura temporal y síntesis visual de una defensa científica` — Distribución porcentual recomendada en defensas de tesis: Portada/Objetivos (`15 %`), Materiales y Métodos (`20 %`), Resultados y Discusión (`45 %` — el núcleo del aporte), Conclusiones y Recomendaciones (`15 %`), Cierre (`5 %`). Principios visuales: 1 idea central por lámina, regla `6×6` (≤ 35–40 palabras), tipografía `≥ 24 pt` en cuerpo y `≥ 32 pt` en títulos, alto contraste, gráficos limpios en lugar de tablas de 10 columnas, y velocidad de locución óptima de `130–150 palabras/min`. **Highlight:** *"En una defensa de tesis, casi la mitad del tiempo (45 %) debe dedicarse a tus Resultados y Discusión: el jurado ya leyó el marco teórico, pero quiere comprobar que dominas tus datos, tu estadística y sus implicaciones."*
  2. `2. Póster científico y gestión profesional de preguntas del jurado (EPRA)` — Diseño de póster para congresos (legible a 1.5–2 m, título grande, jerarquía visual clara, 300–500 palabras). Durante la defensa: ensayar con cronómetro 3 veces en voz alta, mantener contacto visual, aplicar protocolo EPRA, usar *backup slides* para preguntas metodológicas y nunca inventar un dato (reconocer honestamente una limitación del ensayo demuestra madurez científica).
  3. `3. Traducción rigurosa hacia extensión rural y días de campo en Guatemala` — Puente entre ciencia y productividad: convertir `t ha⁻¹` a `qq/mz`, explicar porcentajes de mejora en términos de ingreso neto y retorno de inversión, usar muestras vivas o parcelas demostrativas ("ver para creer") y entregar hojas técnicas visuales sin infantilizar al agricultor ni sacrificar la precisión de dosis y períodos de carencia.
- **`referenceTable`:** `Comparativa estratégica: Defensa de tesis vs. Póster de congreso vs. Día de campo` (4 cols: `Criterio`, `Defensa de Tesis`, `Póster Científico`, `Extensión / Día de Campo` × 5 filas: Audiencia, Tiempo y formato, Unidades predominantes, Enfoque central, Material de apoyo clave).
- **`formulas` (3):**
  1. `Cálculo de Número Óptimo de Diapositivas`: `N_diapositivas = Tiempo disponible (min) ÷ 1.25 min/lámina` — Nota: Rango seguro entre `T ÷ 1.5` y `T ÷ 1.0` (para 20 min → 13 a 16 láminas).
  2. `Distribución de Tiempo en Defensa`: `T_sección = T_total × (% sección ÷ 100)` — Nota: Referencia estándar `15 % (Intro/Obj) · 20 % (M&M) · 45 % (Resultados/Disc.) · 15 % (Conclus.) · 5 % (Cierre)`.
  3. `Velocidad de Locución Técnica (WPM)`: `WPM = Palabras habladas ÷ Minutos de exposición` — Nota: Rango claro en español científico: `130–150 palabras/min` con pausas breves al presentar gráficas.
- **`workedExamples` (2, verificados al 100 %):**
  1. `Básico` — Planificar los tiempos, número de diapositivas y extensión aproximada del guion hablado para una defensa de tesis de `20 minutos`:
     - Portada y Objetivos (`15 %`): `20 × 0.15 = 3.0 min` (2 láminas).
     - Materiales y Métodos (`20 %`): `20 × 0.20 = 4.0 min` (3 láminas).
     - Resultados y Discusión (`45 %`): `20 × 0.45 = 9.0 min` (6 láminas).
     - Conclusiones y Recomendaciones (`15 %`): `20 × 0.15 = 3.0 min` (2 láminas).
     - Cierre (`5 %`): `20 × 0.05 = 1.0 min` (1 lámina).
     - Verificación total: `3 + 4 + 9 + 3 + 1 = 20.0 min`; `14` láminas principales (`+ 3 backup slides` ocultas); ritmo = `20 ÷ 14 = 1.43 min/lámina` (óptimo dentro de `1.0–1.5 min/lámina`); guion estimado a `140 palabras/min` ≈ `20 × 140 = 2,800 palabras` (sin memorizar literalmente).
  2. `Aplicado al Campo` — Adaptar un resultado de ensayo de maíz en Sololá del lenguaje de jurado al lenguaje de día de campo conservando exactitud matemática (`1 qq = 45.36 kg`, `1 mz = 0.70 ha`):
     - Dato técnico (jurado): Testigo `5.50 t ha⁻¹` vs. Tratamiento T3 (150 kg N ha⁻¹ fraccionado) `7.42 ± 0.18 t ha⁻¹` (`Tukey α = 0.05`, `CV = 4.8 %`). Incremento porcentual: `[(7.42 − 5.50) ÷ 5.50] × 100 = (1.92 ÷ 5.50) × 100 = 34.9 %`.
     - Conversión verificada a unidades de campo:
       - Testigo: `5,500 kg/ha × 0.70 ha/mz ÷ 45.36 kg/qq = 3,850 ÷ 45.36 = 84.88 ≈ 85 qq/mz`.
       - Tratamiento T3: `7,420 kg/ha × 0.70 ha/mz ÷ 45.36 kg/qq = 5,194 ÷ 45.36 = 114.51 ≈ 114.5 qq/mz`.
       - Ganancia neta: `114.5 − 84.9 = 29.6 ≈ 30 qq/mz` adicionales (`+34.9 %`).
     - Mensaje de extensión: *"Dividir el abonado en dos momentos (siembra y limpia) subió la cosecha de 85 a 114.5 quintales por manzana: casi 30 quintales extra por manzana con el mismo terreno."*
- **`commonMistakes` (2):**
  1. Gastar los primeros 10 minutos de una defensa de 20 minutos leyendo antecedentes generales y tener que pasar las gráficas de Resultados en 90 segundos. → Corrección: respetar la regla `15–20–45–15–5 %` y ensayar con cronómetro para proteger el bloque de Resultados y Discusión.
  2. Copiar tablas extensas de Word directamente a la diapositiva con letra de `10 pt` y leer la pantalla dando la espalda al jurado. → Corrección: extraer solo los tratamientos contrastantes en una gráfica limpia (`≥ 24 pt`) y dejar la tabla completa en las *backup slides*.
- **`agronomyConnection`:** Corona la formación comunicativa para `Extensión Rural`, `Seminario de Tesis II`, `Comercio Internacional de Productos Agrícolas` y ponencias en congresos agronómicos regionales.
- **`masteryChecklist` (3):** Planifico defensas de tesis equilibrando tiempo (`15–20–45–15–5 %`) y ritmo de diapositivas (`1.0–1.5 min/lámina`); respondo preguntas del jurado con el protocolo EPRA y *backup slides*; traduzco resultados del SI a unidades locales (`qq/mz`) con exactitud aritmética para extensión rural.

---

## 4. Tabla Exacta de Balance `correctIndex` (Verificada `[4,4,4,4]` + `[2,2,2,2]`)

El constructor **DEBE** respetar exactamente esta asignación de `correctIndex` para garantizar distribución perfecta del `25.0 %` en los 4 índices (`0, 1, 2, 3`) y evitar índices repetidos dentro del mismo módulo.

### 4.1 `practiceChecks` (16 preguntas → Exacto `[4, 4, 4, 4]`)
| ID | Módulo | Tema evaluado | `correctIndex` |
|---|---|---|---:|
| `com-m1-c1` | M1 | Escritura correcta de nomenclatura binomial (*Zea mays* L. vs. errores de mayúscula/cursiva) | **0** |
| `com-m1-c2` | M1 | Reducción de verbosidad / precisión cuantitativa frente a adjetivos vagos | **2** |
| `com-m2-c1` | M2 | Tiempo verbal y ubicación correcta de información en secciones IMRyD (M&M y Resultados) | **1** |
| `com-m2-c2` | M2 | Requisitos del Resumen autónomo (150–250 palabras, sin citas ni referencias a tablas) | **3** |
| `com-m3-c1` | M3 | Efecto lógico de `AND`, `OR` y truncamiento `*` en una ecuación booleana agronómica | **2** |
| `com-m3-c2` | M3 | Cálculo de Precisión (`P = relevantes recuperados ÷ total recuperados × 100`) | **0** |
| `com-m4-c1` | M4 | Regla APA 7 para 3 o más autores (`et al.` desde la primera cita, sin punto tras `et`) | **3** |
| `com-m4-c2` | M4 | Formato exacto de artículo científico en APA 7 (revista y volumen en cursiva, número sin cursiva, `https://doi.org/...`) | **1** |
| `com-m5-c1` | M5 | Identificación de plagio mosaico (*patchwriting*) y obligación de citar toda paráfrasis | **0** |
| `com-m5-c2` | M5 | Interpretación correcta del índice de similitud (similitud baja ≠ garantía automática sin revisión humana) | **3** |
| `com-m6-c1` | M6 | Ubicación de títulos y notas en APA 7 (arriba en tablas y figuras) vs. convención IICA-CATIE (pie debajo en figuras) | **1** |
| `com-m6-c2` | M6 | Interpretación de `CV < 15 %`, cálculo de `EE = s/√n` y lectura de letras de Tukey (`a`, `ab`, `b`) | **2** |
| `com-m7-c1` | M7 | Modalidad de revisión doble ciego y respuesta profesional punto por punto ante "revisión mayor" | **3** |
| `com-m7-c2` | M7 | Tiempo verbal (futuro) y verbos operativos medibles en objetivos de protocolo de tesis | **0** |
| `com-m8-c1` | M8 | Distribución temporal (`45 %` en Resultados y Discusión) y ritmo `1.0–1.5 min/lámina` en defensa | **2** |
| `com-m8-c2` | M8 | Uso del protocolo EPRA y *backup slides* ante preguntas exigentes del jurado | **1** |

**Conteo verificado `practiceChecks`:**
- Índice `0`: `m1-c1`, `m3-c2`, `m5-c1`, `m7-c2` = **4**
- Índice `1`: `m2-c1`, `m4-c2`, `m6-c1`, `m8-c2` = **4**
- Índice `2`: `m1-c2`, `m3-c1`, `m6-c2`, `m8-c1` = **4**
- Índice `3`: `m2-c2`, `m4-c1`, `m5-c2`, `m7-c1` = **4**

### 4.2 `approvalExam` (8 preguntas → Exacto `[2, 2, 2, 2]`, `courseName: 'Comunicación Científica'`)
| ID | Módulo | Tema evaluado | `correctIndex` |
|---|---|---|---:|
| `ex-com-1` | M1 | Pilares de redacción técnica y diferencia entre comunicación científica y divulgación rural | **1** |
| `ex-com-2` | M2 | Función de cada sección IMRyD y depuración de título científico (12–15 palabras) | **3** |
| `ex-com-3` | M3 | Ecuación booleana óptima con sinónimos (`OR`), intersección (`AND`) y fuentes confiables (SciELO/AGRIS/ICTA) | **0** |
| `ex-com-4` | M4 | Reglas integradas APA 7 (cita en bloque ≥ 40 palabras, sangría francesa `1.27 cm`, DOI URL, `et al.`) | **2** |
| `ex-com-5` | M5 | Protocolo de parafraseo legítimo, triada FFP y auditoría de metadatos en Zotero/Mendeley | **3** |
| `ex-com-6` | M6 | Cálculo de `CV % = (s ÷ x̄) × 100`, símbolos del SI sin plural ni punto y lectura de letras Tukey | **0** |
| `ex-com-7` | M7 | Carta de respuesta a revisores (`100 %` de observaciones) y diferencia protocolo vs. artículo IMRyD | **2** |
| `ex-com-8` | M8 | Planificación de defensa de tesis (ritmo de láminas, póster 40/35/25) y conversión SI → `qq/mz` para extensión | **1** |

**Conteo verificado `approvalExam`:**
- Índice `0`: `ex-com-3`, `ex-com-6` = **2**
- Índice `1`: `ex-com-1`, `ex-com-8` = **2**
- Índice `2`: `ex-com-4`, `ex-com-7` = **2**
- Índice `3`: `ex-com-2`, `ex-com-5` = **2**

**Conteo total del curso (24 preguntas):** **`[6, 6, 6, 6]`** (25.0 % exacto por índice).

---

## 5. Lista de Verificación para el Constructor y Auditor (M3)

1. **Cero términos prohibidos:** Al finalizar `src/courses/comunicacionCientificaCourse.ts`, ejecutar:
   ```bash
   rg -ni 'UMG|Mariano Gálvez|Mariano Galvez|Flashcards|Flashka' src/courses/comunicacionCientificaCourse.ts
   ```
   Resultado obligatorio: **0 coincidencias**.
2. **Chequeo de tipos y sintaxis:**
   ```bash
   /usr/local/bun/bin/bun run typecheck
   ```
3. **Verificación programática de esquema y balance MCQ:**
   ```bash
   /usr/local/bun/bin/bun -e '
   import { COMUNICACION_CIENTIFICA_COURSE as c } from "./src/courses/comunicacionCientificaCourse.ts";
   const cd = [0,0,0,0], ed = [0,0,0,0];
   c.modules.forEach(m => {
     if (!/^#[0-9a-fA-F]{6}$/.test(m.accentHue)) throw new Error("Bad hex: " + m.id);
     if (m.objectives.length !== 3 || m.keyTerms.length !== 4 || m.masteryChecklist.length !== 3 || m.practiceChecks.length !== 2) throw new Error("Bad counts: " + m.id);
     if (!m.sections.some(s => s.highlight)) throw new Error("Missing highlight: " + m.id);
     m.practiceChecks.forEach(q => { if (q.options.length !== 4) throw new Error("Bad opts"); cd[q.correctIndex]++; });
   });
   c.approvalExam.forEach(q => { if (q.options.length !== 4 || q.courseName !== "Comunicación Científica") throw new Error("Bad exam"); ed[q.correctIndex]++; });
   console.log("Modules:", c.modules.length, "Checks:", cd, "Exam:", ed);
   '
   ```
   Salida obligatoria: `Modules: 8 Checks: [ 4, 4, 4, 4 ] Exam: [ 2, 2, 2, 2 ]`.
4. **Doble chequeo de exactitud normativa:**
   - APA 7: `et al.` desde 3+ autores en la **primera cita** (sin punto tras `et`, sin cursiva); DOI como `https://doi.org/...`; libros sin ciudad; sangría francesa `1.27 cm`; citas en bloque `≥ 40 palabras`; revista y volumen en *cursiva*, número `(n)` sin cursiva.
   - Tablas y figuras (M6): APA 7 pone número en negrita y título en cursiva **arriba** tanto en tablas como en figuras y notas **debajo**; IICA-CATIE / revistas agronómicas clásicas ponen título de tabla **arriba** y pie de figura **debajo**.
   - Cálculos verificados: Fernández Huerta (`11.84` vs `60.44`), Precisión (`10.0 %` vs `80.0 %`), `F1` (`66.7 %`), similitud (`16.0 %` bruto → `7.7 %` filtrado), rendimiento maíz (`x̄ = 6.50`, `s = 0.26`, `EE = 0.13`, `CV = 4.0 %`), conversión frijol (`28 qq/mz` → `1,814.4 kg ha⁻¹` / `1.81 t ha⁻¹`), defensa `20 min` (`3+4+9+3+1 = 20`, `14` láminas, `1.43 min/lámina`), adaptación Sololá (`5.50` vs `7.42 t ha⁻¹` = `+34.9 %` = `85` vs `114.5 qq/mz`).
