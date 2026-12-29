# Explorer 2 Blueprint Handoff — `Prácticas Agronómicas II` (`src/courses/practicasAgronomicas2Course.ts`)

> **Executive Summary:** Complete, audited, pre-verified 8-module blueprint for `src/courses/practicasAgronomicas2Course.ts` (`PRACTICAS_AGRONOMICAS_2_COURSE`, prefix `pa2`, registry key `'prácticas agronómicas ii'`). Designed as a seamless operational continuation of `Prácticas Agronómicas I` (`src/courses/practicasAgronomicas1Course.ts`, 992 lines) with zero topic duplication, exact SVG diagram alignment for `pa2-m4` (`crop_canopy_pruning_yield`) and `pa2-m6` (`leaf_deficiencies`), 100% Bun-verified Guatemalan agronomic arithmetic, exact `[4,4,4,4]` / `[2,2,2,2]` MCQ `correctIndex` balance, and authentic downstream pensum bridges verified from `seed-data.js`.

---

## 1. Observation & Source Audit

### 1.1 Files Inspected (Read-Only)
| File | Lines Inspected | Key Findings |
|---|---:|---|
| `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md` | 1–47 | Confirms 2.º Semestre 6-course mission, balanced MCQ keys, 100% numeric accuracy, zero banned terms, no `gcloud`. |
| `/home/antigravity/PROJECT.md` | 1–157 | Defines exact `DeepProgressiveCourse` contract (`PRACTICAS_AGRONOMICAS_2_COURSE`, prefix `pa2`, `courseName: 'Prácticas Agronómicas II'`), exact `[4,4,4,4]` + `[2,2,2,2]` MCQ balance, and M4 SVG wiring: `'pa2-m4': 'crop_canopy_pruning_yield'` and `'pa2-m6': 'leaf_deficiencies'`. |
| `/home/antigravity/.agents/teamwork/explorer_survey_1/handoff.md` | 1–394 | Confirms audited S1 depth benchmark (~966–1,045 lines, ~56–69 KB JSON, ~7,600–8,600 words), 6-digit hex `accentHue` requirement (`PensumExplorer.tsx:597`), strictly 2 `practiceChecks` per module (`PensumExplorer.tsx:823`), and exact `c02-05` metadata. |
| `/home/antigravity/src/courses/practicasAgronomicas1Course.ts` | 1–992 | Gold-standard S1 benchmark (992 lines, 69.8 KB, 7,829 words, `[4,4,4,4]` checks + `[2,2,2,2]` exam). Verified exact PA1 scope to prevent duplication (see § 1.2). |
| `/home/antigravity/course-syllabus-data.js` | 268–293 | Existing 4-topic fallback syllabus for `'Prácticas Agronómicas II'`: (1) labores culturales de establecimiento (raleo, aporque, limpia, tutorado; primeros 30–40 días definen >70% del potencial), (2) podas de formación, desbrote y manejo de dosel, (3) monitoreo en "W" / cinco de oros e `Incidencia (%) = (Plantas afectadas ÷ Total plantas evaluadas) × 100`, (4) estimación de rendimiento `Rendimiento (qq/mz) = (kg en muestra ÷ m² muestra) × 7,000 ÷ 45.36` y registro de costos. |
| `/home/antigravity/seed-data.js` | 1–95 | Verified `c02-05` (`Prácticas Agronómicas II`, `cycle: 2`, `area: 'Producción de Cultivos'`) and exact downstream pensum course names in Cycles 3–10 (see § 1.3). |
| `/home/antigravity/course-curriculum-pack.js` | 1–60 | Verified existing S2 resource `ext-icta-maiz-oriente` (`Prácticas Agronómicas II`, ICTA Guatemala Oriente maize manual: Chiquimula, El Progreso, Jalapa, Jutiapa, Santa Rosa, Zacapa — híbridos/variedades tolerantes a sequía, distanciamientos, poblaciones/mz, fertilización, malezas/plagas). |
| `/home/antigravity/src/components/AgronomyDiagram.tsx` | 500–529 | Verified exact content of `leaf_deficiencies` SVG (wired to `pa2-m6`): **Hojas viejas (móviles)** = N (amarillo uniforme), P (tonos púrpura/rojizos), K (bordes quemados), Mg (clorosis entre venas); **Brotes nuevos (inmóviles)** = Fe (clorosis intervenal), Ca (deformación/pudrición), B (muerte de ápice/mal cuaje); **Regla de campo** = confirmar siempre con análisis de suelo + pH antes de fertilizar. |

### 1.2 Anti-Duplication Matrix: `Prácticas Agronómicas I` vs. `Prácticas Agronómicas II`
| Topic Area | Already Covered in PA1 (`pa1-m1..8`) | How PA2 (`pa2-m1..8`) Advances Without Duplicating |
|---|---|---|
| Parcela y trazado | Herramientas manuales, seguridad ≥3 m, textura al tacto, pendiente `%`, Nivel A (180°), camas 1.2 m con regla 3-4-5 (`pa1-m1..3`) | **PA2-M1:** Unidades agronómicas guatemaltecas (`1 mz = 7,000 m² = 0.70 ha`, `1 ha = 1.4286 mz`, `1 qq = 45.36 kg`, `1 t = 22.046 qq`, advertencia de `cuerda` regional 25×25 vs. 20×20/32×32 varas), puente explícito con `6,987.4 m²` (manzana colonial vista en PA1) vs. estándar operativo `7,000 m²` (ICTA/MAGA), área bruta vs. efectiva y trazado de surcos comerciales. |
| Semilla y densidad | Prueba casera de `%G`, sustratos de bandeja, trasplante básico, densidad inicial (`pa1-m4..5`) | **PA2-M2:** Pureza física (`%P`), Germinación (`%PG`), **Valor Cultural (`%VC = %P × %PG ÷ 100`)**, **Peso de 1,000 semillas (PMS)** para pasar de población objetivo (`pl/mz`, `pl/ha` en marco real y tresbolillo) a **kg/ha y lb/mz comerciales de semilla**, y profundidades operativas en maíz, frijol y hortalizas. |
| Labores culturales | Introducción breve a mulch, regadera `1 mm = 1 L/m²` y mención general de labores (`pa1-m6`) | **PA2-M3:** Protocolos operativos y cálculos de establecimiento: evaluación cuantitativa de emergencia y ventana de **resiembra**, **raleo (entresaque)** por metro lineal, **Período Crítico de Competencia (PCC)** por cultivo, **aporque** fenológico (V6–V8 maíz, papa, tomate) y diseño/cálculo de materiales de **tutorado** (postes y rafia en tomate, ejote y pepino). |
| Manejo del dosel | **NO cubierto en PA1** | **PA2-M4 (`crop_canopy_pruning_yield`):** Fisiología fuente-sumidero, **poda de formación** y **poda sanitaria**, **desbrote/deshije** en tomate indeterminado (1–2 ejes) y banano/plátano (Madre–Hijo–Nieto), y **recepa** (rejuvenecimiento por lote o ciclo de 4–5 surcos ANACAFÉ) en café y aguacate en Guatemala. |
| Nutrición y riego | Riego manual con regadera (`pa1-m6`) y calibración de bomba de mochila (`pa1-m7`) | **PA2-M5:** **Fertilización en cobertura** (fraccionamiento de N, incorporación al aporque, cálculo de `g/planta` y `kg/mz` desde Urea 46% N / Sulfato de Amonio 21% N) + **programación operativa de riego** (`Ln`, `Ef`, `Lb = Ln ÷ Ef`, frecuencia `Fr = Ln ÷ ETc`) + **calibración de goteros/boquillas** (vasos colectores, caudal `L/h`, `CU%` y tiempo de riego). |
| Monitoreo y diagnóstico | Mención básica de zig-zag y bandas toxicológicas (`pa1-m7`) | **PA2-M6 (`leaf_deficiencies`):** Monitoreo de vigor (altura, tallo, fenología), **diagnóstico foliar de deficiencias** (móviles en hojas viejas N-P-K-Mg vs. inmóviles en brotes nuevos Fe-Ca-B), recorridos sistemáticos en **"W"** y **cinco de oros** (evitando efecto borde), **Incidencia (%)** e **Índice de Severidad (`IS%`, Townsend-Heuberger)** frente a umbrales de acción. |
| Cosecha y rendimiento | Proyección básica de peso cosechado en cama pequeña a `kg/ha` (`pa1-m8`) | **PA2-M7:** **Aforo precosecha** en campo por surcos muestra y por **componentes de rendimiento** (maíz, frijol, tomate, café cereza→pergamino seco 5:1), **ajuste exacto a 14% de humedad comercial** en grano (`Peso_14% = Peso × (100 − %H) ÷ 86`) y conversión exacta **`1 qq/mz = 64.80 kg/ha = 0.0648 t/ha`**. |
| Costos y rentabilidad | Bitácora inicial y `B/C` simple de parcela escolar (`pa1-m8`) | **PA2-M8:** Bitácora con trazabilidad operativa, **Costos Directos (Variables) vs. Costos Indirectos (Fijos)**, **Presupuesto Parcial** (metodología CIMMYT/ICTA: `ΔBN`, `ΔCV`, **`TRM%`**), **Margen Neto**, **`B/C`**, **Costo Unitario** y **Punto de Equilibrio (`PE` en `qq/mz` y precio)** con análisis de sensibilidad. |

### 1.3 Verified Downstream Pensum Courses (`seed-data.js:18-81`) for `agronomyConnection`
Use ONLY these exact verified pensum names:
- **3.º Ciclo:** `Topografía Aplicada a la Agricultura`, `Climatología y Zonas de Vida`, `Botánica Sistemática`, `Bioquímica`
- **4.º Ciclo:** `Edafología I`, `Estadística para la Toma de Decisiones`, `Agrohidrología`, `Sistemas de Información Geográfica`
- **5.º Ciclo:** `Economía Agrícola`, `Edafología II`, `Fisiología Vegetal`, `Hidráulica`, `Producción Agrícola I (Flores y Frutos)`
- **6.º Ciclo:** `Conservación de Suelos y Agua`, `Formulación y Evaluación de Proyectos Agrícolas`, `Producción Agrícola II (Hortalizas)`, `Propagación de Plantas`
- **7.º Ciclo:** `Administración Agrícola`, `Cultivos Agroforestales (Café, Cacao y Cardamomo)`, `Fitopatología I`, `Mecanización Agrícola`, `Sistemas de Riego y Drenajes`
- **8.º Ciclo:** `Cultivos Extensivos (Caña, Hule, Palma y Banano)`, `Diseños Experimentales para la Agricultura`, `Fertilidad de Suelos y Nutrición Vegetal`, `Fitopatología II`, `Manejo de Malezas`
- **9.º Ciclo:** `Extensión Rural`, `Gestión de Agua de Riego`, `Planeación Estratégica`, `Sistemas de Gestión de la Calidad Agroindustrial`
- **10.º Ciclo:** `Manejo Integrado de Plagas (MIP)`, `Sistemas de Certificación Agrícola e Industrial`, `Tecnología de Producción Agrícola (Agricultura de Precisión)`

---

## 2. File & Structural Contract (`src/courses/practicasAgronomicas2Course.ts`)

- **Import:** `import type { DeepProgressiveCourse } from '../progressiveCourses';`
- **Export:** `export const PRACTICAS_AGRONOMICAS_2_COURSE: DeepProgressiveCourse = { ... };`
- **`courseName`:** `'Prácticas Agronómicas II'` (exact Title Case matching `seed-data.js:15`)
- **`estimatedHours`:** `'8 módulos · ~2.5 h'` (exact string)
- **`tagline`:** `'Ruta práctica completa en 8 módulos: desde unidades agronómicas guatemaltecas, densidad y labores culturales hasta podas, nutrición, riego, monitoreo en W, aforo de cosecha y análisis financiero de parcela.'` (206 chars)
- **Depth target:** ~980–1,120 lines / ~60–70 KB / ~7,800–8,600 words.
- **Per-module invariants:**
  - `number`: `1..8`, `id`: `'pa2-m1'`..`'pa2-m8'`, `accentHue`: valid 6-digit `#rrggbb`, `readingTime`: `'19 min'`–`'24 min'`.
  - `objectives`: 3 measurable items.
  - `fieldHook`: ~220–310 chars grounded in Guatemalan regions/crops (Oriente: Jalapa/Jutiapa/Chiquimula; Altiplano: Chimaltenango/Sacatepéquez/Quetzaltenango; Alta Verapaz/Cobán; Petén; Costa Sur/Escuintla).
  - `keyTerms`: exactly 4 `{ term, definition }`.
  - `sections`: 2–3 sections, **exactly 1 section with `highlight`**, paragraphs ~260–330 chars.
  - `referenceTable`: 3–4 cols × 4–6 rows.
  - `formulas`: 2–3 `{ label, expression, note }` using clean Unicode math (`−`, `×`, `÷`, `²`, `≥`, `≤`, `≈`, `⇒`, `→`, `Δ`, `Σ`).
  - `workedExamples`: 3 per module (`'Básico'`, `'Intermedio'`, `'Aplicado al Campo'`), 3–5 clear steps each.
  - `commonMistakes`: 2 `{ mistake, correction }`.
  - `agronomyConnection`: ~120–175 chars referencing exact downstream pensum courses from § 1.3.
  - `masteryChecklist`: 3 first-person Spanish statements.
  - `practiceChecks`: **strictly 2** per module (`pa2-m1-c1`..`pa2-m8-c2`), 4 options each.
- **`approvalExam`:** **strictly 8** questions (`ex-pa2-1`..`ex-pa2-8`), 4 options each, `courseName: 'Prácticas Agronómicas II'`.

---

## 3. Exact MCQ `correctIndex` Balance Plan (Verified `[4,4,4,4]` & `[2,2,2,2]`)

| Module | `c1` ID | `c1` `correctIndex` | `c2` ID | `c2` `correctIndex` | Exam ID | Exam `correctIndex` |
|---|---|---:|---|---:|---|---:|
| M1 (`pa2-m1`) | `pa2-m1-c1` | `2` | `pa2-m1-c2` | `0` | `ex-pa2-1` | `1` |
| M2 (`pa2-m2`) | `pa2-m2-c1` | `3` | `pa2-m2-c2` | `1` | `ex-pa2-2` | `3` |
| M3 (`pa2-m3`) | `pa2-m3-c1` | `0` | `pa2-m3-c2` | `3` | `ex-pa2-3` | `2` |
| M4 (`pa2-m4`) | `pa2-m4-c1` | `1` | `pa2-m4-c2` | `2` | `ex-pa2-4` | `0` |
| M5 (`pa2-m5`) | `pa2-m5-c1` | `3` | `pa2-m5-c2` | `0` | `ex-pa2-5` | `2` |
| M6 (`pa2-m6`) | `pa2-m6-c1` | `2` | `pa2-m6-c2` | `1` | `ex-pa2-6` | `0` |
| M7 (`pa2-m7`) | `pa2-m7-c1` | `1` | `pa2-m7-c2` | `3` | `ex-pa2-7` | `3` |
| M8 (`pa2-m8`) | `pa2-m8-c1` | `0` | `pa2-m8-c2` | `2` | `ex-pa2-8` | `1` |
| **Distribution `[0,1,2,3]`** | — | **Checks: `[4, 4, 4, 4]`** | — | — | **Exam: `[2, 2, 2, 2]`** | **Total: `[6, 6, 6, 6]`** |

---

## 4. Complete 8-Module Blueprint (100% Bun-Verified Arithmetic)

### Module 1 (`pa2-m1` · `Desde Cero` · `19 min` · `#245c36`)
- **Title:** `Unidades Agronómicas de Campo en Guatemala, Planificación y Trazado de Surcos`
- **Subtitle:** `Domina las conversiones entre manzana, hectárea, cuerda y quintal para planificar parcelas comerciales sin errores de escala.`
- **Field Hook:** Productores en Jalapa, Chimaltenango y Quetzaltenango hablan en manzanas, cuerdas y quintales, mientras las etiquetas de semilla, fertilizantes y fichas del ICTA vienen en hectáreas y kilogramos. Un solo error de conversión dispara sobredosis o quiebra el presupuesto.
- **Key Terms (4):** `Manzana Agronómica (mz)`, `Quintal Comercial (qq)`, `Cuerda Regional (Advertencia de Campo)`, `Área Efectiva vs. Área Bruta`.
- **Sections (3, highlight on §1):**
  1. *Sistema de unidades en el agro guatemalteco:* `1 mz = 7,000 m² = 0.70 ha` (estándar operativo ICTA/MAGA; aclarar que la manzana colonial legal equivale a `10,000 varas² = 6,987.4 m²` vista en PA1, y en cálculo de campo oficial se trabaja con `7,000 m²`), `1 ha = 10,000 m² = 1.4286 mz`, `1 qq = 100 lb = 45.36 kg`, `1 t = 1,000 kg = 22.046 qq`, `1 kg = 2.2046 lb`. **Highlight:** Regla de oro para cuerdas: nunca asumas el tamaño de una cuerda sin medirla con cinta métrica en metros (Altiplano Occidental: `25 × 25 varas ≈ 436.7 m²`, 16 cuerdas/mz; otras regiones usan `20 × 20 varas ≈ 279.5 m²` o `32 × 32 varas ≈ 715.5 m²`).
  2. *Planificación de parcela: área bruta, área efectiva y cabeceras:* Descontar calles internas, drenajes perimetrales y cabeceras de giro (típicamente 10–15% del lote) para comprar semilla e insumos sobre el área real sembrada.
  3. *Trazado operativo de surcos en granos básicos y hortalizas:* Largo óptimo de surco (30–60 m en riego/manejo manual), orientación perpendicular a la pendiente en laderas (>8%), uso de estacas, pita tensada y surcador para mantener `Ds` constante.
- **Reference Table (4 cols × 5 rows):** Equivalencias agronómicas oficiales en Guatemala (`mz ↔ ha ↔ m²`, `qq ↔ lb ↔ kg`, `t ↔ qq`, `cuerda 25×25 v ≈ 437 m²`, `cuerda 20×20 v ≈ 279.5 m²`).
- **Formulas (3):**
  - `Área en mz = Área (m²) ÷ 7,000` · `Área en ha = mz × 0.70` · `mz = ha × 1.4286`
  - `Peso (kg) = qq × 45.36` · `Peso (qq) = kg ÷ 45.36` · `1 t = 22.046 qq`
  - `Número de surcos = Ancho útil (m) ÷ Ds (m)` · `Área efectiva = Ancho útil × Largo útil`
- **Worked Examples (3 — Bun-verified):**
  1. *Básico:* Finca en Jalapa tiene `3.5 mz` de maíz y cosechó `175 qq`. → `3.5 × 7,000 = 24,500 m² = 2.45 ha`; `175 × 45.36 = 7,938 kg = 7.938 t`.
  2. *Intermedio:* Lote rectangular de `80 m × 50 m = 4,000 m²` (área bruta). Se reservan cabeceras de `2.5 m` en ambos extremos (`largo útil = 45 m`) y calles de `4 m` en el ancho (`ancho útil = 76 m`). Surcos a `0.80 m` → `76 ÷ 0.80 = 95 surcos`; `Área efectiva = 76 × 45 = 3,420 m²` (`85.5%` del lote = `0.4886 mz`).
  3. *Aplicado al Campo:* Productor en Quetzaltenango reporta `12 cuerdas` de papa; al medir confirma cuerda de `25 × 25 varas ≈ 437 m²`. → `12 × 437 = 5,244 m² = 0.749 mz = 0.5244 ha`.
- **Common Mistakes (2):** Confundir `mz` con `ha` (error del 30–43% en dosis); usar equivalencia de cuerda sin verificar en metros cuántos `m²` mide localmente.
- **Agronomy Connection:** `Base métrica indispensable para Topografía Aplicada a la Agricultura, Sistemas de Información Geográfica y Economía Agrícola.`
- **Practice Checks:**
  - `pa2-m1-c1` (`correctIndex: 2`): ¿A cuántos `m²` y hectáreas equivalen `2.5 mz` (usando `1 mz = 7,000 m²`)? → **`17,500 m² y 1.75 ha`**.
  - `pa2-m1-c2` (`correctIndex: 0`): ¿Cuántos quintales comerciales (`45.36 kg/qq`) equivalen a `5.0 toneladas métricas` (`5,000 kg`) de maíz? → **`110.23 qq`**.
- **Exam Q (`ex-pa2-1`, `correctIndex: 1`):** Un lote tecnificado mide `4.2 ha`. Usando el estándar operativo `1 mz = 0.70 ha`, ¿a cuántas manzanas equivale exactamente? → **`6.0 mz`**.

---

### Module 2 (`pa2-m2` · `Introducción` · `21 min` · `#3a6b2c`)
- **Title:** `Densidad de Siembra Comercial, Valor Cultural (%VC) y Cálculo Exacto de Semilla`
- **Subtitle:** `Calcula poblaciones en marco real y tresbolillo y convierte plantas por manzana en libras o kilogramos reales de semilla.`
- **Field Hook:** Comprar semilla de maíz o frijol "al cálculo" en el Oriente de Guatemala deja lotes ralos cuando la germinación real es 80% o sobrepoblados con tallos débiles. Integrar pureza, germinación y peso de 1,000 semillas garantiza la densidad óptima desde el día uno.
- **Key Terms (4):** `Pureza Física (%P)`, `Porcentaje de Germinación (%PG)`, `Valor Cultural (%VC)`, `Peso de Mil Semillas (PMS)`.
- **Sections (3, highlight on §2):**
  1. *Densidades comerciales en marco real y tresbolillo (`pl/mz` y `pl/ha`):* Distanciamientos recomendados por ICTA y ANACAFÉ (`N = A ÷ (Ds × Dp) × k` en marco real; `N = A ÷ (d² × 0.866)` en tresbolillo, +15.47% árboles).
  2. *Valor Cultural (`%VC`) y cálculo gravimétrico de semilla:* `%VC = (%P × %PG) ÷ 100`. Cantidad teórica desde `PMS`: `Semilla_teórica (kg) = (Población ÷ 1,000) × (PMS_g ÷ 1,000)`. Ajuste obligatorio: `Semilla_real = Semilla_teórica × (100 ÷ %VC)`. **Highlight:** Nunca ajustes semilla solo por germinación si el lote trae impurezas (tamo, grano quebrado): el Valor Cultural (`%VC`) integra ambos factores de pérdida real.
  3. *Profundidad y colocación de semilla en maíz, frijol y hortalizas:* Regla `2–3 × diámetro`: maíz `3–5 cm` (hasta 5 cm en suelo franco-arenoso seco), frijol `3–4 cm`, pepino `2–3 cm`, zanahoria/rábano `0.5–1.5 cm`, tomate/chile/cebolla en bandeja `0.5–1.0 cm`. Contacto firme semilla-suelo húmedo sin encostrar.
- **Reference Table (4 cols × 6 rows — all Bun-verified for `7,000 m²/mz`):**
  - Maíz grano (`0.80 × 0.20 m`, 1 p/golpe ó `0.80 × 0.40 m`, 2 p/golpe) → `62,500 pl/ha` | `43,750 pl/mz` | Prof. `3–5 cm`
  - Frijol arbustivo (`0.50 × 0.10 m`, 1 p/golpe) → `200,000 pl/ha` | `140,000 pl/mz` | Prof. `3–4 cm`
  - Tomate tutorado (`1.25 × 0.40 m`) → `20,000 pl/ha` | `14,000 pl/mz` | Trasplante (cuello al ras)
  - Pepino tutorado (`1.50 × 0.40 m`) → `16,667 pl/ha` | `11,667 pl/mz` | Prof. `2–3 cm`
  - Café Caturra/Anacafé 14 (`2.00 × 1.00 m`) → `5,000 pl/ha` | `3,500 pl/mz` | Trasplante (bolsa)
  - Aguacate Hass tresbolillo (`6.0 m`, `d²×0.866`) → `321 árb/ha` | `225 árb/mz` | Ahoyado `60×60×60 cm`
- **Formulas (3):**
  - `Valor Cultural: %VC = (%Pureza × %Germinación) ÷ 100`
  - `Semilla Real (kg) = [(N_plantas ÷ 1,000) × (PMS_g ÷ 1,000)] × (100 ÷ %VC)`
  - `Marco Real: N = [A ÷ (Ds × Dp)] × k` · `Tresbolillo: N = A ÷ (d² × 0.866)`
- **Worked Examples (3 — Bun-verified):**
  1. *Básico:* Lote de semilla de frijol ICTA Ligero con `%P = 96%` y `%PG = 85%`. → `%VC = (96 × 85) ÷ 100 = 81.6%`.
  2. *Intermedio:* Maíz ICTA B-7 en `1 mz` (`7,000 m²`) a `0.80 × 0.20 m` (1 p/golpe), `PMS = 320 g`, `%P = 98%`, `%PG = 90%`. → `N = 43,750 pl/mz`; `Semilla teórica = 43.75 × 0.32 kg = 14.00 kg`; `%VC = (98 × 90) ÷ 100 = 88.2%`; `Semilla real = 14.00 ÷ 0.882 = 15.87 kg/mz` (`≈ 35.0 lb/mz`).
  3. *Aplicado al Campo:* Establecimiento de aguacate Hass en `1 mz` (`7,000 m²`) a `7.0 m` entre árboles: Marco Real `7,000 ÷ 49 = 142.86 ≈ 143 árboles/mz`; Tresbolillo `7,000 ÷ (49 × 0.866) = 164.96 ≈ 165 árboles/mz` (`+22 árboles/mz`, +15.4%).
- **Common Mistakes (2):** Multiplicar por `%VC` en lugar de dividir entre `%VC/100` (subestima semilla); sembrar maíz a 8–10 cm en suelo arcilloso húmedo (asfixia del coleóptilo).
- **Agronomy Connection:** `Conecta directamente con Propagación de Plantas, Producción Agrícola II (Hortalizas) y Mecanización Agrícola (calibración de sembradoras).`
- **Practice Checks:**
  - `pa2-m2-c1` (`correctIndex: 3`): Una semilla presenta `95%` de pureza física y `80%` de germinación. ¿Cuál es su Valor Cultural (`%VC`)? → **`76%`**.
  - `pa2-m2-c2` (`correctIndex: 1`): ¿Cuántas plantas de frijol arbustivo caben en `1 manzana` (`7,000 m²`) a `0.50 m` entre surcos y `0.10 m` entre plantas (1 planta/golpe)? → **`140,000 plantas/mz`**.
- **Exam Q (`ex-pa2-2`, `correctIndex: 3`):** Si el requerimiento teórico de semilla de frijol es `60 lb/mz` y tu lote tiene un Valor Cultural (`%VC`) de `80%`, ¿cuántas libras reales debes sembrar por manzana? → **`75 lb/mz`**.

---

### Module 3 (`pa2-m3` · `Fundamentos` · `20 min` · `#6b4c22`)
- **Title:** `Labores Culturales de Establecimiento: Raleo, Resiembra, Aporque, Limpia y Tutorado`
- **Subtitle:** `Ejecuta en tiempo y forma las labores de los primeros 40 días que definen más del 70 % del potencial de cosecha.`
- **Field Hook:** En parcelas de maíz en Jutiapa o tomate en Chimaltenango, atrasar una limpia diez días dentro del período crítico o dejar tres plántulas compitiendo en un mismo golpe reduce el rendimiento entre 25 % y 50 % de forma irreversible.
- **Key Terms (4):** `Resiembra Oportuna`, `Raleo (Entresaque)`, `Período Crítico de Competencia (PCC)`, `Tutorado en Espaldera`.
- **Sections (3, highlight on §2):**
  1. *Evaluación de emergencia, resiembra y raleo (entresaque):* Contar plantas en 10 tramos de 10 m lineales a los 6–8 DDS (o DDT). Si el establecimiento cae debajo de 90–95%, resembrar **antes de los 8–10 días** (después las plantas nuevas quedan sombreadas y no producen). El raleo se realiza a los 12–18 DDS (3–4 hojas verdaderas) con suelo húmedo, cortando o extrayendo las plántulas débiles para dejar la población objetivo exacta.
  2. *Limpia oportuna (PCC) y aporque fenológico:* Período crítico de competencia libre de malezas: maíz `15–40 DDS`, frijol `15–30 DDS`, tomate `20–45 DDT`. El aporque (en maíz en estadio V6–V8 ≈ 30–35 DDS; en papa en dos tiempos; en tomate a los 25–30 DDT) estimula raíces adventicias, previene el acame, incorpora fertilizante nitrogenado y cubre tubérculos evitando solanina. **Highlight:** Regla técnica del establecimiento: las labores ejecutadas en los primeros 30–40 días definen más del 70 % del potencial productivo del ciclo.
  3. *Sistemas de tutorado en tomate, ejote de guía y pepino:* Espaldera vertical/holandesa (postes cada 2.5–3.0 m, alambre superior y rafia vertical o 4 líneas horizontales) para tomate indeterminado y pepino; caballete o vara en ejote de guía. Beneficios: mayor densidad útil, frutos limpios sin pudrición de suelo y mejor penetración de aspersiones.
- **Reference Table (4 cols × 5 rows):** Cronograma operativo de labores de establecimiento (Maíz, Frijol, Tomate, Ejote de guía, Pepino — ventana DDS/DDT, PCC, labor clave).
- **Formulas (3):**
  - `% Emergencia / Prendimiento = (Plantas establecidas ÷ Plantas esperadas) × 100`
  - `Postes por surco = (Largo del surco ÷ Distancia entre postes) + 1`
  - `Rafia / Alambre total (m) = N_surcos × N_líneas × Largo_surco × 1.10` (10% margen para amarres y tensado)
- **Worked Examples (3 — Bun-verified):**
  1. *Básico:* En maíz a `0.80 × 0.20 m` (meta: 5 pl/m lineal), revisas `10 tramos de 10 m` (`100 m` lineales = 500 plantas esperadas) y cuentas `425 plantas`. → `% Emergencia = (425 ÷ 500) × 100 = 85%` (`< 90%`, requiere resiembra de `75 fallas` en los 100 m; proyectado = `15%` de `43,750 = 6,563 golpes/mz`).
  2. *Intermedio:* Raleo en maíz en Oriente sembrado a 3 semillas/postura cada `0.40 m` (`25 posturas` en `10 m` lineales). Nacieron `2.8 plántulas/postura` (`70 plántulas` en 10 m). Meta: `2 plantas/postura` (`50 plantas` en 10 m). → Se eliminan `70 − 50 = 20 plántulas` cada 10 m lineales.
  3. *Aplicado al Campo:* Tutorado de tomate indeterminado en Chimaltenango en `1,200 m²` (`20 surcos` de `48 m` a `1.25 m` entre surcos), postes cada `3 m` y `4 líneas` de rafia/alambre por surco. → `Postes/surco = (48 ÷ 3) + 1 = 17` → `20 × 17 = 340 postes`; `Rafia base = 20 × 4 × 48 = 3,840 m`; con `10%` amarres = `4,224 m`.
- **Common Mistakes (2):** Resembrar maíz a los 20 DDS (plantas tardías quedan dominadas y estériles); realizar el raleo arrancando en suelo seco (desgarra las raíces de las plantas vecinas que se quedan).
- **Agronomy Connection:** `Prepara el manejo operativo de Manejo de Malezas, Producción Agrícola II (Hortalizas) y Cultivos Extensivos (Caña, Hule, Palma y Banano).`
- **Practice Checks:**
  - `pa2-m3-c1` (`correctIndex: 0`): Trasplantaste `2,000 pilones` de tomate y a los 7 días sobreviven `1,820`. ¿Cuál es el `%` de prendimiento y cuántos pilones debes resembrar? → **`91% de prendimiento y 180 pilones a resembrar`**.
  - `pa2-m3-c2` (`correctIndex: 3`): ¿Por qué es prioritario mantener el cultivo libre de malezas durante el Período Crítico de Competencia (primeros 20–40 días)? → **`Porque la competencia temprana por luz, agua y nutrientes reduce de forma irreversible el potencial de rendimiento`**.
- **Exam Q (`ex-pa2-3`, `correctIndex: 2`):** En una parcela de pepino con `10 surcos` de `30 m` de largo colocarás postes de tutorado cada `3 m` a lo largo de cada surco. ¿Cuántos postes necesitas en total? → **`110 postes`** (`(30 ÷ 3 + 1) × 10 = 11 × 10`).

---

### Module 4 (`pa2-m4` · `Intermedio` · `22 min` · `#1f6b47`) — **SVG: `crop_canopy_pruning_yield`**
- **Title:** `Podas y Manejo del Dosel: Formación, Sanitaria, Desbrote, Deshije y Recepa`
- **Subtitle:** `Dirige la energía fotosintética hacia órganos productivos y ventila el follaje en tomate, banano, café y aguacate.`
- **Field Hook:** Un cafetal viejo en Sacatepéquez sin renovación de tejido produce solo en las puntas y acumula roya, mientras un tomatero sin desbrote gasta sus fotoasimilados en brotes vegetativos y produce frutos pequeños. Podar con criterio fisiológico multiplica la calidad y la sanidad.
- **Key Terms (4):** `Relación Fuente–Sumidero`, `Desbrote / Deshije`, `Unidad Productiva (Madre–Hijo–Nieto)`, `Recepa (Poda de Rejuvenecimiento)`.
- **Sections (3, highlight on §3):**
  1. *Fisiología del dosel, poda de formación y poda sanitaria:* Rompimiento de dominancia apical, equilibrio entre área foliar iluminada (fuente) y frutos/flores (sumidero), ventilación interna que reduce horas de hoja mojada y enfermedades fúngicas. Poda de formación en aguacate Hass (despunte a 60–80 cm para formar 3–4 ramas primarias equilibradas en copa abierta) y poda sanitaria (retiro de ramas secas, enfermas o entrecruzadas; cortes limpios a ras del collar de rama; pasta bordelesa o cicatrizante fungicida en cortes >2 cm; desinfección de tijera/serrucho entre plantas).
  2. *Desbrote en tomate indeterminado y deshije en banano/plátano:* En tomate tutorado: eliminar brotes axilares ("chupones") cuando miden **3–5 cm** (con los dedos limpios en mañana seca) para conducir a 1 o 2 ejes + deshoje basal debajo del primer racimo en maduración. En banano/plátano (Costa Sur): eliminar hijos de agua (hoja ancha) y conservar únicamente **1 hijo de espada** (hojas angostas y vigorosas) por cepa, manteniendo la sucesión **Madre (en floración/racimo) – Hijo (crecimiento) – Nieto (brote inicial)**.
  3. *Renovación de tejido en café guatemalteco: recepa por lote y recepa por surco:* Metodología ANACAFÉ para cafetales agotados (cada 4–5 cosechas): corte del tallo principal a **30–40 cm del suelo** con inclinación en **bisel a 45°** (evita acumulación de agua y pudrición del tocón), deshije selectivo a los 3–4 meses dejando **2 brotes ortotrópicos vigorosos** opuestos y bien orientados. **Highlight:** La recepa escalonada por surcos (ciclos de 4 o 5 surcos: se renueva 25 % o 20 % del lote cada año) evita quedarse sin ingresos en la finca, a diferencia de la recepa total por lote que detiene la cosecha 2 años.
- **Reference Table (4 cols × 5 rows):** Matriz práctica de podas y manejo de dosel en Guatemala (Tomate indeterminado, Banano/Plátano, Café Arábiga, Aguacate Hass, Cítricos/Frutales — tipo de poda, momento/criterio, herramienta y cuidado sanitario).
- **Formulas (3):**
  - `Tasa de renovación anual (recepa por surco) = 100 % ÷ N_ciclo_surcos` (ej. ciclo 4 surcos = 25 %/año; ciclo 5 surcos = 20 %/año)
  - `Jornales de desbrote = (Total plantas ÷ Rendimiento plantas/hora) ÷ 8 h/jornal`
  - `Altura estándar de recepa en café = 30 – 40 cm` con `corte en bisel a 45°` y `selección de 2 ejes/cepa`
- **Worked Examples (3 — Bun-verified):**
  1. *Básico:* Finca cafetalera en Sacatepéquez con `2 mz` a `3,500 cafetos/mz` (`7,000 cafetos`) adopta recepa por ciclo de `4 surcos` (`25%/año`). → Se recepan `7,000 × 0.25 = 1,750 cafetos/año`, quedan `5,250 cafetos` en producción activa, y al seleccionar 2 brotes por tocón se formarán `3,500 ejes productivos nuevos`.
  2. *Intermedio:* Tomate indeterminado a 1 eje en `0.5 mz` (`7,000 plantas` a `1.25 × 0.40 m`). Rendimiento de operario: `350 plantas/hora`. → `7,000 ÷ 350 = 20 horas-hombre` = `20 ÷ 8 = 2.5 jornales` por pasada semanal.
  3. *Aplicado al Campo:* Plantación de plátano en Escuintla a `2.5 × 2.5 m` (`10,000 ÷ 6.25 = 1,600 unidades productivas/ha`). Si cada cepa emite en promedio `4 hijos no deseados` por ciclo además del hijo de espada seleccionado → Se eliminan `1,600 × 4 = 6,400 hijos/ha`, manteniendo `1,600 unidades` en secuencia Madre–Hijo–Nieto.
- **Common Mistakes (2):** Hacer corte horizontal plano en recepa de café (acumula lluvia y pudre el tocón) o recepar en plena época seca sin reservas; dejar crecer chupones de tomate hasta 25 cm antes de podarlos (heridas grandes que abren puerta a *Botrytis* y *Clavibacter*).
- **Agronomy Connection:** `Vincula la práctica directa con Fisiología Vegetal, Producción Agrícola I (Flores y Frutos), Cultivos Agroforestales (Café, Cacao y Cardamomo) y Cultivos Extensivos (Caña, Hule, Palma y Banano).`
- **Practice Checks:**
  - `pa2-m4-c1` (`correctIndex: 1`): Un cafetal de `1 ha` con `5,000 cafetos` aplica recepa escalonada en ciclo de `5 surcos`. ¿Cuántos cafetos se recepan cada año? → **`1,000 cafetos/año (20%)`**.
  - `pa2-m4-c2` (`correctIndex: 2`): ¿Por qué el corte de recepa en café debe realizarse en bisel a ~45° a una altura de 30–40 cm del suelo? → **`Para evitar acumulación de agua de lluvia sobre el tocón y estimular brotes ortotrópicos vigorosos`**.
- **Exam Q (`ex-pa2-4`, `correctIndex: 0`):** En el deshije técnico de banano y plátano, ¿qué estructura busca conservarse en cada cepa para garantizar producción continua sin competencia excesiva? → **`La unidad productiva Madre–Hijo de espada–Nieto (eliminando hijos de agua y excedentes)`**.

---

### Module 5 (`pa2-m5` · `Aplicado` · `23 min` · `#1c5f73`)
- **Title:** `Nutrición en Cobertura y Programación Operativa de Riegos en Parcela`
- **Subtitle:** `Fracciona el nitrógeno al aporque sin pérdidas y programa láminas, frecuencias y calibración real de goteros.`
- **Field Hook:** Aplicar toda la urea al voleo sobre suelo seco bajo el sol del mediodía en Zacapa volatiliza hasta 30–40 % del nitrógeno en amoníaco; y regar una cinta de goteo sin verificar el caudal de los goteros deja hileras sedientas mientras otras se encharcan.
- **Key Terms (4):** `Fraccionamiento de Nitrógeno`, `Lámina Neta (Ln) y Lámina Bruta (Lb)`, `Frecuencia de Riego (Fr)`, `Coeficiente de Uniformidad (CU%)`.
- **Sections (3, highlight on §1):**
  1. *Fertilización en cobertura, fraccionamiento de N e incorporación al aporque:* El nitrógeno es altamente móvil (`NO₃⁻` se lixivia con lluvias fuertes; la urea superficial se volatiliza como `NH₃`). En maíz se recomienda fraccionar el N en 2 o 3 momentos (ej. 30–40% a la siembra o 15 DDS y 60–70% en cobertura a los 30–35 DDS en V6–V8), aplicándolo en **banda lateral a 8–10 cm del tallo y 5 cm de profundidad**, cubierto inmediatamente con el aporque en suelo húmedo. Conversión de nutriente puro a fertilizante comercial (`kg fertilizante = kg N ÷ (%N / 100)` — Urea 46% N, Sulfato de Amonio 21% N). **Highlight:** Nunca coloques fertilizante granulado pegado al tallo ni en el cogollo: la alta concentración salina provoca quemadura osmótica (plasmólisis) inmediata.
  2. *Programación operativa de riegos: lámina neta, eficiencia y frecuencia:* Relación entre consumo diario del cultivo (`ETc`, mm/día), lámina neta (`Ln`, mm), eficiencia de aplicación (`Ef`: goteo 90%, microaspersión 85%, aspersión 75%, surcos/gravedad 55%), lámina bruta (`Lb = Ln ÷ Ef`) y frecuencia (`Fr = Ln ÷ ETc`). Recordatorio de volumen: `1 mm = 1 L/m² = 10 m³/ha = 7 m³/mz`.
  3. *Calibración práctica de goteros y boquillas en campo:* Método de vasos colectores bajo 8–16 goteros representativos (inicio, centro y final de laterales) midiendo volumen en **6 minutos** (`0.1 h` → multiplicar `mL × 10` da `mL/h`; dividir entre `1,000` da `L/h`). Cálculo del **Coeficiente de Uniformidad de Christiansen/Keller (`CU% = (q25% ÷ q_media) × 100`)**: `≥ 90%` excelente, `80–89%` bueno, `< 80%` requiere limpieza de filtros/lavado de cintas o revisión de presión.
- **Reference Table (4 cols × 5 rows):** Eficiencias de riego y fuentes nitrogenadas usuales en Guatemala (Goteo 90%, Aspersión 75%, Gravedad 55%, Urea 46-0-0, Sulfato de Amonio 21-0-0 + 24% S — características, cuidados y uso en campo).
- **Formulas (3):**
  - `Fertilizante comercial (kg) = Nutriente requerido (kg) ÷ (Concentración % ÷ 100)` · `g/planta = (kg × 1,000) ÷ N_plantas`
  - `Lb (mm) = Ln (mm) ÷ Ef` · `Fr (días) = Ln ÷ ETc` · `Volumen (L) = Lb (mm) × Área (m²)`
  - `q (L/h) = [mL colectados × (60 ÷ t_min)] ÷ 1,000` · `CU (%) = (q25%_menor ÷ q_media) × 100`
- **Worked Examples (3 — Bun-verified):**
  1. *Básico:* Cobertura nitrogenada al aporque en maíz (densidad `62,500 pl/ha` = `43,750 pl/mz`). Se requieren `69 kg N/ha` usando Urea (`46% N`). → `69 ÷ 0.46 = 150 kg Urea/ha` (`3.31 qq/ha`, o `105 kg/mz`). Por planta: `(150 × 1,000 g) ÷ 62,500 = 2.4 g de Urea/planta` (idéntico en manzana: `105,000 ÷ 43,750 = 2.4 g/planta`).
  2. *Intermedio:* Tomate con goteo en Sacatepéquez (`1,000 m²`): `ETc = 4.5 mm/día`, `Ln = 9 mm`, `Ef = 0.90`. → `Fr = 9 ÷ 4.5 = cada 2 días`; `Lb = 9 ÷ 0.90 = 10 mm`; `Volumen = 10 × 1,000 = 10,000 L` (`10 m³` por evento de riego).
  3. *Aplicado al Campo:* Calibración de 8 goteros en `6 minutos` (`0.1 h`): lecturas `200, 210, 210, 180, 205, 205, 210, 180 mL`. → `q_media = 1,600 ÷ 8 = 200 mL/6 min = 2.00 L/h`; 25% más bajo (2 goteros: 180 y 180) → `q25% = 180 mL = 1.80 L/h`; `CU% = (180 ÷ 200) × 100 = 90.0%` (Excelente). Si la parcela de `1,000 m²` tiene `2,500 goteros` (`2,500 × 2.0 = 5,000 L/h`), el tiempo para aplicar `10,000 L` es `10,000 ÷ 5,000 = 2.0 horas`.
- **Common Mistakes (2):** Aplicar urea superficial sin tapar sobre suelo seco y cálido (alta volatilización de `NH₃`); usar la lámina neta (`Ln`) como si fuera lámina bruta (`Lb`) ignorando pérdidas del sistema de riego.
- **Agronomy Connection:** `Enlaza directamente con Fertilidad de Suelos y Nutrición Vegetal, Edafología II, Sistemas de Riego y Drenajes y Gestión de Agua de Riego.`
- **Practice Checks:**
  - `pa2-m5-c1` (`correctIndex: 3`): Para aportar `92 kg de N/ha` en cobertura utilizando Urea (`46% N`), ¿cuántos kilogramos de Urea comercial debes aplicar por hectárea? → **`200 kg de Urea/ha`**.
  - `pa2-m5-c2` (`correctIndex: 0`): Un cultivo requiere una lámina neta (`Ln`) de `12 mm` y riegas por aspersión con eficiencia `Ef = 75%` (`0.75`). ¿Cuál es la lámina bruta (`Lb`) que debes aplicar? → **`16 mm`**.
- **Exam Q (`ex-pa2-5`, `correctIndex: 2`):** Al calibrar una cinta de goteo colocas un vaso colector exactamente durante `6 minutos` y recolectas `150 mL`. ¿Cuál es el caudal real del gotero en litros por hora (`L/h`)? → **`1.5 L/h`**.

---

### Module 6 (`pa2-m6` · `Avanzado` · `22 min` · `#8a541b`) — **SVG: `leaf_deficiencies`**
- **Title:** `Monitoreo de Vigor, Deficiencias Nutricionales Foliares y Muestreo Fitosanitario`
- **Subtitle:** `Diagnostica síntomas de nutrientes móviles e inmóviles y cuantifica incidencia y severidad con recorridos en "W" y cinco de oros.`
- **Field Hook:** Un agricultor confunde la clorosis por falta de hierro en brotes nuevos con falta de nitrógeno y compra cinco sacos de urea que no corrigen el problema. Caminar la parcela con un protocolo de muestreo sistemático ahorra dinero y detiene brotes de plagas a tiempo.
- **Key Terms (4):** `Nutrientes Móviles vs. Inmóviles`, `Recorrido en "W" y Cinco de Oros`, `Incidencia (%)`, `Índice de Severidad (IS%)`.
- **Sections (3, highlight on §1):**
  1. *Diagnóstico foliar de deficiencias nutricionales (alineado con diagrama `leaf_deficiencies`):* La movilidad en el floema determina DÓNDE aparece el síntoma. **Hojas viejas (basales) = nutrientes móviles:** **Nitrógeno (N)** (amarillamiento uniforme, en "V" invertida en maíz), **Fósforo (P)** (tonos púrpura/rojizos en envés y bordes), **Potasio (K)** (bordes quemados/necrosis marginal), **Magnesio (Mg)** (clorosis intervenal en hojas viejas). **Brotes nuevos (apicales) = nutrientes inmóviles:** **Hierro (Fe)** (clorosis intervenal amarilla en hojas jóvenes con nervaduras verdes), **Calcio (Ca)** (deformación apical y pudrición apical en tomate/chile), **Boro (B)** (muerte de ápice, mal cuaje y frutos deformes). **Highlight:** Regla de oro en campo: el síntoma visual orienta la sospecha, pero SIEMPRE confirma con análisis de suelo y pH (un pH extremo bloquea nutrientes presentes en el suelo) antes de corregir con fertilizantes.
  2. *Monitoreo de vigor y diseño de muestreo en "W" y cinco de oros:* Registrar cada semana altura de planta, diámetro basal del tallo, número de hojas/racimos y etapa fenológica. Para evitar sesgos, **nunca muestrees solo la orilla del camino** (efecto borde: dejar libres los primeros 2–3 surcos perimetrales). Usar **recorrido en "W"** en lotes rectangulares grandes (5 estaciones × 10 o 20 plantas = 50–100 plantas) y **cinco de oros** (4 cuadrantes internos + 1 punto central) en lotes cuadrados o pequeños.
  3. *Cuantificación fitosanitaria: Incidencia (%) vs. Severidad (IS%):* **Incidencia** mide proporción de plantas u hojas afectadas (`¿cuántas tienen el problema?`); **Severidad** mide intensidad del daño sobre el tejido (`¿qué tan grave está cada órgano?`) usando escalas diagramáticas ordinales (ej. 0 a 4) y la fórmula de Townsend–Heuberger (`IS%`). Comparar contra umbrales de acción (ej. 15–20% incidencia fresca de *Spodoptera frugiperda* en maíz V3–V6; 5–10% incidencia de roya *Hemileia vastatrix* en café).
- **Reference Table (4 cols × 6 rows):** Clave rápida de diagnóstico foliar en campo (N, P, K, Mg en hojas viejas; Fe y Ca/B en brotes nuevos — movilidad, síntoma típico, cultivo indicador en Guatemala, verificación sugerida).
- **Formulas (3):**
  - `Incidencia (%) = (Plantas u órganos afectados ÷ Total evaluados) × 100`
  - `Índice de Severidad: IS (%) = [ Σ(nᵢ × vᵢ) ÷ (N × V_max) ] × 100` (Townsend–Heuberger)
  - `Tamaño de muestra operativo = N_estaciones × Plantas_por_estación` (ej. 5 × 20 = 100 plantas en "W")
- **Worked Examples (3 — Bun-verified):**
  1. *Básico:* Recorrido en "W" para cogollero (*Spodoptera frugiperda*) en maíz V4 (5 estaciones × 20 plantas = `100 plantas`). Plantas con raspadura fresca por estación: `4, 3, 5, 2, 4` → total `18 afectadas`. → `Incidencia = (18 ÷ 100) × 100 = 18%` (alcanza el umbral de 15–20%, justifica intervención racional).
  2. *Intermedio:* Evaluación de roya del café (*Hemileia vastatrix*) en cinco de oros (`50 hojas` en escala `0–4`, `V_max = 4`): Grado 0 = `20`, Grado 1 = `12`, Grado 2 = `10`, Grado 3 = `6`, Grado 4 = `2`. → `Incidencia = (30 ÷ 50) × 100 = 60.0%`; `Σ(nᵢ × vᵢ) = 0 + 12 + 20 + 18 + 8 = 58`; `IS% = [58 ÷ (50 × 4)] × 100 = (58 ÷ 200) × 100 = 29.0%`.
  3. *Aplicado al Campo:* Diagnóstico diferencial: maíz en Petén presenta amarillamiento en "V" en **hojas viejas** (deficiencia de **Nitrógeno**, móvil) y tomate en Chimaltenango muestra **pudrición apical negra en frutos** y brotes nuevos deformes (deficiencia de **Calcio**, inmóvil, agravada por riego irregular). Se corrige con N fraccionado en maíz y estabilidad hídrica + Ca en tomate, validando pH del suelo.
- **Common Mistakes (2):** Evaluar únicamente las plantas del borde del lote (el efecto borde sobreestima plagas como mosca blanca o trips); confundir incidencia (60% de hojas con alguna pústula) con severidad (29% de intensidad de daño).
- **Agronomy Connection:** `Cimiento directo de Fitopatología I, Fitopatología II, Entomología General y Manejo Integrado de Plagas (MIP).`
- **Practice Checks:**
  - `pa2-m6-c1` (`correctIndex: 2`): En un muestreo en cinco de oros evalúas `5 sitios × 10 plantas` (`50 plantas` de papa) y `9` presentan lesiones de tizón tardío. ¿Cuál es la incidencia? → **`18%`**.
  - `pa2-m6-c2` (`correctIndex: 1`): Observas amarillamiento intervenal marcado en **brotes nuevos** (hojas más jóvenes) mientras las hojas viejas siguen verdes. ¿A qué grupo nutricional apunta el diagnóstico preliminar? → **`Nutriente inmóvil en floema como Hierro (Fe) — confirmar con análisis de suelo y pH`**.
- **Exam Q (`ex-pa2-6`, `correctIndex: 0`):** En una evaluación de severidad foliar con escala `0–4` sobre `25 hojas` obtienes: 10 en grado 0, 5 en grado 1, 5 en grado 2, 5 en grado 3 y 0 en grado 4. ¿Cuál es el Índice de Severidad (`IS%`)? → **`30%`** (`(0 + 5 + 10 + 15) ÷ (25 × 4) × 100 = 30%`).

---

### Module 7 (`pa2-m7` · `Profundización` · `23 min` · `#7a3f1d`)
- **Title:** `Aforo y Estimación de Rendimiento Precosecha en Campo (qq/mz y t/ha)`
- **Subtitle:** `Proyecta la cosecha antes de entrar con cuadrillas, ajusta granos a 14 % de humedad y convierte con exactitud entre qq/mz y t/ha.`
- **Field Hook:** Estimar mal la cosecha de café en Alta Verapaz o de maíz en Jutiapa deja sin sacos, sin transporte o sin jornales de corte a la finca en pleno pico. Un aforo bien muestreado y corregido por humedad predice tu producción con ±10 % de precisión.
- **Key Terms (4):** `Aforo Precosecha`, `Componentes del Rendimiento`, `Humedad Comercial Estándar (14 %)`, `Factor de Conversión 0.0648 (qq/mz ↔ t/ha)`.
- **Sections (3, highlight on §2):**
  1. *Métodos de aforo en campo: surcos muestra vs. componentes de rendimiento:* En cultivos extensivos (maíz, frijol), cosechar al menos **5 estaciones representativas** en "W" (ej. tramos de `5 m` lineales de surco; `Área = N_estaciones × Largo × Ds`), desgranar y pesar. Alternativamente, antes de madurez de cosecha usar **componentes de rendimiento**: maíz (`mazorcas/m² × hileras × granos/hilera × peso grano`), frijol (`plantas/m² × vainas/planta × granos/vaina × peso grano`), tomate (`plantas/mz × racimos/pl × frutos/racimo × peso fruto`), café (`cafetos/mz × lb cereza/cafeto`, convirtiendo cereza a pergamino seco con relación estándar ANACAFÉ `5:1` — rango `4.5:1` a `5:1`).
  2. *Ajuste obligatorio a humedad comercial (14 %) en granos básicos:* El grano cosechado en campo suele tener 18–24 % de humedad; si lo proyectas sin descontar el exceso de agua, inflas falsamente el rendimiento vendible (y además se pudre en silo). Fórmula de conservación de materia seca: `Peso_14% = Peso_campo × (100 − %H_campo) ÷ (100 − 14)`. **Highlight:** Equivalencia exacta para todo agrónomo guatemalteco: `1 qq/mz = 45.36 kg ÷ 0.70 ha = 64.80 kg/ha = 0.0648 t/ha` (e inversamente, `1 t/ha = 15.4321 qq/mz`).
  3. *Separación de rendimiento comercial vs. descarte y planificación logística:* En hortalizas (tomate, papa) separar SIEMPRE fruta comercial (primera/segunda) del descarte (dañado por sol, plaga o pudrición) para estimar cajas reales de 50 lb (`22.68 kg`) y fletes.
- **Reference Table (4 cols × 5 rows — all Bun-verified):** Protocolos de aforo y rendimientos de referencia en Guatemala:
  - Maíz grano (`14% H`): 5 tramos de 5 m × `Ds` → `70–100 qq/mz` (`4.54–6.48 t/ha`)
  - Frijol negro (`14% H`): 5 cuadros de `2 m²` o componentes → `20–30 qq/mz` (`1.30–1.94 t/ha`)
  - Tomate campo abierto: 20 plantas muestra (`3.0 kg/pl × 14,000 pl/mz`) → `42,000 kg/mz` (`60.0 t/ha`, `≈ 1,852 cajas de 50 lb/mz`)
  - Café pergamino seco: 25 cafetos muestra (relación `5:1` cereza:pergamino) → `30–45 qq pergamino/mz` (`1.94–2.92 t/ha`)
  - Conversión maestra: `qq/mz × 0.0648 = t/ha` | `t/ha × 15.4321 = qq/mz`
- **Formulas (3):**
  - `Ajuste a 14 % humedad: Peso_14% = Peso_campo × (100 − %H_campo) ÷ 86`
  - `Rendimiento (qq/mz) = (kg_muestra_14% ÷ m²_muestra) × 7,000 ÷ 45.36`
  - `Conversión exacta: 1 qq/mz = 64.80 kg/ha = 0.0648 t/ha   |   1 t/ha = 15.4321 qq/mz`
- **Worked Examples (3 — Bun-verified):**
  1. *Básico:* Aforo de maíz en Jutiapa: `5 estaciones` de `5 m` en surcos a `0.80 m` (`Área = 5 × 5 × 0.80 = 20 m²`). Grano desgranado = `12.90 kg` a `20%` humedad. → `Peso_14% = 12.90 × (100 − 20) ÷ 86 = 12.90 × 80 ÷ 86 = 12.00 kg` exactos. `R (kg/ha) = (12.00 ÷ 20) × 10,000 = 6,000 kg/ha = 6.00 t/ha`. En `qq/mz`: `(12.00 ÷ 20) × 7,000 ÷ 45.36 = 92.59 qq/mz` (verificación: `6.00 ÷ 0.0648 = 92.59 qq/mz`).
  2. *Intermedio:* Aforo por componentes en frijol negro (Petén): `18 plantas/m²`, `10 vainas/planta`, `5 granos/vaina`, `PMS = 200 g` (`0.20 g/grano` al 14%). → `18 × 10 × 5 = 900 granos/m²`; `900 × 0.20 g = 180 g/m² = 0.18 kg/m²`; `R = 0.18 × 10,000 = 1,800 kg/ha = 1.80 t/ha` = `1,800 ÷ 64.80 = 27.78 qq/mz`.
  3. *Aplicado al Campo:* Aforo precosecha en cafetal de Cobán (`3,500 cafetos/mz`): muestra de 25 cafetos promedia `6.0 lb de café cereza/cafeto`. → `3,500 × 6 = 21,000 lb = 210 qq cereza/mz`. Usando relación estándar `5:1` cereza:pergamino seco → `210 ÷ 5 = 42 qq pergamino seco/mz` (`42 × 0.0648 = 2.72 t/ha`).
- **Common Mistakes (2):** Proyectar maíz cosechado al 22% de humedad sin ajustar al 14% (sobrestima ~9.3% la cosecha real); tomar la muestra en la zona más bonita de la parcela en lugar de hacerlo aleatoriamente en "W".
- **Agronomy Connection:** `Base cuantitativa para Diseños Experimentales para la Agricultura, Estadística para la Toma de Decisiones y Cultivos Agroforestales (Café, Cacao y Cardamomo).`
- **Practice Checks:**
  - `pa2-m7-c1` (`correctIndex: 1`): Un lote de maíz rinde `100 qq/mz`. Usando la conversión exacta (`1 qq/mz = 0.0648 t/ha`), ¿a cuántas toneladas por hectárea (`t/ha`) equivale? → **`6.48 t/ha`**.
  - `pa2-m7-c2` (`correctIndex: 3`): Cosechas `21.5 kg` de grano de maíz en una muestra con `20%` de humedad. ¿Cuál es el peso equivalente ajustado al `14%` de humedad comercial? → **`20.0 kg`** (`21.5 × 80 ÷ 86 = 20.0`).
- **Exam Q (`ex-pa2-7`, `correctIndex: 3`):** En una muestra de `10 m²` de frijol cosechas `1.62 kg` de grano limpio ya al `14%` de humedad. ¿Cuál es el rendimiento proyectado en `qq/mz` (`1 mz = 7,000 m²`, `1 qq = 45.36 kg`)? → **`25.0 qq/mz`** (`(1.62 ÷ 10) × 7,000 ÷ 45.36 = 25.00`).

---

### Module 8 (`pa2-m8` · `Dominio` · `24 min` · `#173526`)
- **Title:** `Bitácora de Parcela, Estructura de Costos, Presupuesto Parcial y Punto de Equilibrio`
- **Subtitle:** `Convierte tus registros de campo en decisiones financieras sólidas: costos directos, presupuesto parcial, B/C y punto de equilibrio.`
- **Field Hook:** Un lote de tomate puede producir 600 cajas espectaculares y aun así dejar pérdida si el costo unitario fue de Q60/caja y el mercado pagó Q55. El agrónomo completo domina tanto la agronomía de campo como los números que sostienen a la familia productora.
- **Key Terms (4):** `Costos Directos (Variables)`, `Costos Indirectos (Fijos)`, `Presupuesto Parcial y TRM (%)`, `Punto de Equilibrio (PE)`.
- **Sections (3, highlight on §2):**
  1. *Bitácora técnica de trazabilidad y estructura de costos de parcela:* Separar rigurosamente **Costos Directos/Variables** (semilla, fertilizantes, fitosanitarios, mano de obra por labor en jornales, riego/combustible, empaque y cosecha — cambian con el volumen/manejo) de **Costos Indirectos/Fijos** (arrendamiento o costo de oportunidad de la tierra, depreciación de bombas/equipo de riego, administración e intereses — ocurren independientemente del rendimiento).
  2. *Presupuesto parcial (CIMMYT/ICTA) para evaluar cambios tecnológicos:* Cuando quieres decidir si vale la pena adoptar una práctica puntual (ej. añadir fertilización fraccionada + aporque vs. testigo), NO necesitas rehacer toda la contabilidad de la finca: comparas únicamente los **Costos que Varían (`CV`)** contra el **Beneficio Neto Parcial (`BN = Ingreso − CV`)** y calculas la **Tasa de Retorno Marginal (`TRM% = (ΔBN ÷ ΔCV) × 100`)**. **Highlight:** Criterio CIMMYT en fincas de pequeños y medianos productores: una tecnología nueva se recomienda en campo cuando su `TRM` supera al menos el `100 %` (cubre el costo del dinero y el riesgo climático/de precio).
  3. *Indicadores integrales: Margen Neto, B/C, Costo Unitario y Punto de Equilibrio:* `IB = Rendimiento × Precio`; `MN = IB − CT`; `B/C = IB ÷ CT`; `Costo Unitario = CT ÷ Rendimiento` (precio mínimo de venta sin pérdida); **Punto de Equilibrio en rendimiento (`PE_qq/mz = CT ÷ Precio`)** indica exactamente cuántos quintales por manzana necesitas cosechar para salir tablas (`MN = 0`, `B/C = 1.0`).
- **Reference Table (4 cols × 5 rows):** Clasificación de rubros e indicadores financieros en una parcela comercial (Costos Directos insumos, Costos Directos mano de obra/cosecha, Costos Indirectos/fijos, Indicadores B/C & MN, Punto de Equilibrio & TRM — ejemplos en Quetzales, interpretación y criterio de decisión).
- **Formulas (3):**
  - `CT = Costos Directos + Costos Indirectos` · `Margen Neto = IB − CT` · `B/C = IB ÷ CT`
  - `Punto de Equilibrio (qq/mz) = Costo Total (Q/mz) ÷ Precio de venta (Q/qq)` · `Costo Unitario = CT ÷ Rendimiento`
  - `Presupuesto Parcial: TRM (%) = (ΔBeneficio Neto ÷ ΔCostos que Varían) × 100`
- **Worked Examples (3 — Bun-verified):**
  1. *Básico:* Parcela de `1 mz` de maíz en Oriente: `CD = Q9,000` (insumos Q4,200 + mano de obra Q3,600 + mecanización/flete Q1,200) y `CI = Q2,200` (arrendamiento Q1,500 + depreciación/imprevistos Q700) → `CT = Q11,200/mz`. Cosecha `80 qq/mz` vendidos a `Q200/qq`. → `IB = Q16,000`; `MN = Q4,800/mz`; `B/C = 16,000 ÷ 11,200 = 1.43`; `Costo Unitario = 11,200 ÷ 80 = Q140/qq`; `Punto de Equilibrio = 11,200 ÷ 200 = 56 qq/mz`.
  2. *Intermedio:* Presupuesto parcial en frijol (adopción de fertilización fraccionada + aporque vs. testigo a `Q450/qq`): Testigo `CV = Q1,800`, rinde `18 qq` (`IB = Q8,100`, `BN = Q6,300`); Alternativa `CV = Q2,600`, rinde `23 qq` (`IB = Q10,350`, `BN = Q7,750`). → `ΔCV = +Q800`; `ΔBN = +Q1,450`; `TRM = (1,450 ÷ 800) × 100 = 181.25%` (`> 100%`, altamente recomendable).
  3. *Aplicado al Campo:* Análisis de sensibilidad en `0.5 mz` de tomate tutorado: `CT = Q36,000`, rendimiento comercial `600 cajas` (50 lb). → `Costo Unitario = 36,000 ÷ 600 = Q60/caja`. Si el precio cae a `Q55/caja`: `IB = Q33,000`, `MN = −Q3,000`, `B/C = 0.92` (pérdida). Si el precio sube a `Q90/caja`: `IB = Q54,000`, `MN = +Q18,000`, `B/C = 1.50` y `PE = 36,000 ÷ 90 = 400 cajas`.
- **Common Mistakes (2):** Omitir el costo de mano de obra familiar y el arrendamiento de tierra propia (infla artificialmente la `B/C`); evaluar una innovación tecnológica mirando solo el mayor rendimiento sin calcular si el aumento de ingreso paga el costo marginal (`TRM`).
- **Agronomy Connection:** `Cierra el ciclo práctico preparando directamente Economía Agrícola, Administración Agrícola, Formulación y Evaluación de Proyectos Agrícolas y Sistemas de Certificación Agrícola e Industrial.`
- **Practice Checks:**
  - `pa2-m8-c1` (`correctIndex: 0`): El costo total de producir `1 mz` de maíz es `Q10,800` y el precio de venta en finca es `Q180/qq`. ¿Cuál es el punto de equilibrio en `qq/mz`? → **`60 qq/mz`**.
  - `pa2-m8-c2` (`correctIndex: 2`): ¿Cuál de los siguientes rubros corresponde a un **Costo Indirecto (Fijo)** en la estructura de costos de una parcela? → **`Arrendamiento de la tierra y depreciación del equipo de riego`**.
- **Exam Q (`ex-pa2-8`, `correctIndex: 1`):** Una manzana de frijol registró Costos Totales de `Q9,600` e Ingreso Bruto de `Q12,000` (`24 qq` vendidos a `Q500/qq`). ¿Cuáles son su relación `B/C` y su Margen Neto? → **`B/C = 1.25 y Margen Neto = Q2,400/mz`** (`PE = 19.2 qq/mz`).

---

## 5. Quality, Verification & Banned-Terms Checklist for the Worker

Before finishing `src/courses/practicasAgronomicas2Course.ts`, the Worker MUST verify:
1. **TypeScript compilation:** `/usr/local/bun/bin/bun run typecheck` exits `0`.
2. **Schema & exact MCQ balance script via Bun:**
   - `modules.length === 8`, `number` `1..8`, exact `level` order (`Desde Cero` → `Dominio`), `estimatedHours === '8 módulos · ~2.5 h'`, all `accentHue` match `/^#[0-9a-fA-F]{6}$/`.
   - Every module has `objectives.length === 3`, `keyTerms.length === 4`, `sections.length` 2–3 with ≥1 `highlight`, `referenceTable` 3–4×4–6, `formulas.length` 2–3, `workedExamples.length === 3`, `commonMistakes.length === 2`, `masteryChecklist.length === 3`, `practiceChecks.length === 2` (4 options each).
   - `practiceChecks` `correctIndex` distribution is **exact `[4, 4, 4, 4]`**; `approvalExam` (`8` items, all `courseName: 'Prácticas Agronómicas II'`) is **exact `[2, 2, 2, 2]`**.
   - Every ID is unique (`pa2-m1..8`, `pa2-m1-c1..pa2-m8-c2`, `ex-pa2-1..8`).
3. **Zero banned terms scan:**
   ```bash
   rg -ni 'UMG|Mariano Gálvez|Mariano Galvez|Flashcards|Flashka' src/courses/practicasAgronomicas2Course.ts
   ```
   Expected: **0 matches**.
4. **Diagram alignment:** Confirm `pa2-m4` focuses on podas, desbrote/deshije, recepa y manejo del dosel (`crop_canopy_pruning_yield`) and `pa2-m6` explicitly covers hojas viejas móviles (N, P, K, Mg) vs. brotes nuevos inmóviles (Fe, Ca, B), regla de análisis de suelo + pH, recorridos en "W" / cinco de oros, incidencia (%) y severidad (`leaf_deficiencies`).
5. **No out-of-scope edits:** Worker M3 modifies ONLY `src/courses/practicasAgronomicas2Course.ts` (registration in `src/progressiveCourses.ts`, `src/courseStudyBanks.ts`, `AgronomyDiagram.tsx`, and `PensumExplorer.tsx` belongs exclusively to Milestone 4).
