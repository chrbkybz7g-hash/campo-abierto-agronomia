# Curriculum Blueprint Handoff — `src/courses/quimicaOrganicaCourse.ts` (`QUIMICA_ORGANICA_COURSE`)

- **Explorer ID:** `m1_explorer_qo_r1` (Milestone 1 — Read-Only Blueprint Designer)
- **Target File (Builder M1):** `src/courses/quimicaOrganicaCourse.ts`
- **Export Constant:** `export const QUIMICA_ORGANICA_COURSE: DeepProgressiveCourse`
- **Registry Key (M4):** `'química orgánica'` (`courseName: 'Química Orgánica'`, `area: 'Ciencias Básicas'`, `c02-06`)
- **ID Prefix:** `qo` (`qo-m1`..`qo-m8`, `qo-m<1..8>-c<1..2>`, `ex-qo-1`..`ex-qo-8`)
- **Diagram Alignment (`PROJECT.md:136`):**
  - `qo-m3` → `'organic_functional_groups'`
  - `qo-m6` → `'organic_polarity_biomolecules'`

---

## 1. Grounded Codebase Conventions & S1 → S2 Continuity

### 1.1 Exact Reference Observations
- **`src/courses/quimicaInorganicaCourse.ts` (966 lines, 67,418 bytes, ~7,590 words):**
  - Imports `import type { DeepProgressiveCourse } from '../progressiveCourses';` (line 1).
  - Uses `estimatedHours: '8 módulos · ~2.5 h'` (line 7), `readingTime` in `'19 min'`–`'22 min'`, distinct 6-digit `#rrggbb` `accentHue` per module (`#1a5f70`, `#205675`, `#2b4d6e`, `#5c4b23`, `#165a73`, `#7a4520`, `#38466e`, `#1f5e3e`).
  - Clean Unicode chemistry/math typography throughout: subscripts `₀₁₂₃₄₅₆₇₈₉`, superscripts `⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹`, real minus `−`, multiplication `×`, division `÷`, arrows `→`, `⇌`, `⇒`, `↓`, `↑`, root `√`, Greek `σ`, `π`, `α`, `β`, `Δ`.
  - Exact balanced MCQ keys: `practiceChecks` `[4, 4, 4, 4]` and `approvalExam` `[2, 2, 2, 2]` (`[6, 6, 6, 6]` total), with `courseName: 'Química Inorgánica'` on every exam item (lines 895–965).
  - Ends at `qi-m8` (line 871) explicitly bridging to `Química Orgánica (2.º)`.
- **`src/courses/practicasAgronomicas1Course.ts` (lines 1–185):**
  - Demonstrates vivid, field-ready Guatemalan agronomy `fieldHook`s (~220–320 chars), 2–3 structured `sections` with 1 `highlight`, 3-to-4-column `referenceTable`, practical `workedExamples` (`'Básico' | 'Intermedio' | 'Aplicado al Campo'`), and 3 first-person `masteryChecklist` statements.
- **`course-syllabus-data.js:294-319` (existing 4-topic fallback for `'Química Orgánica'`):**
  - Covers (1) carbono/hibridación/hidrocarburos, (2) grupos funcionales (`−OH`, `−C=O`, `−COOH`, ésteres, `−NH₂`) y ácidos húmicos/CIC, (3) polaridad/solubilidad y formulaciones EC/WP/SC, (4) biomoléculas (carbohidratos, lípidos, aminoácidos). Our 8-module blueprint expands these 4 pillars seamlessly to full university depth.
- **`course-curriculum-pack.js:1009-1034` (`cur-c02-quimica-org`) & `stem-sciences-pack.js:700-719` (`stem-qo-video`):**
  - Frames organic chemistry around humic/fulvic acids (`−COOH`, phenolic `−OH`), agrochemical polarity/formulations (`EC`, `WG`), environmental degradation (photolysis/microbial), and biomolecules.
- **`seed-data.js:16, 19-80` (downstream pensum bridges):**
  - Exact downstream courses to reference in `agronomyConnection`: `Bioquímica (3.º)`, `Edafología I (4.º)`, `Edafología II (5.º)`, `Fisiología Vegetal (5.º)`, `Microbiología Agrícola (6.º)`, `Cultivos Agroforestales (Café, Cacao y Cardamomo) (7.º)`, `Fitopatología I (7.º)`, `Cultivos Extensivos (Caña, Hule, Palma y Banano) (8.º)`, `Fertilidad de Suelos y Nutrición Vegetal (8.º)`, `Manejo de Malezas (8.º)`, `Sistemas de Gestión de la Calidad Agroindustrial (9.º)`, `Agricultura Sostenible y Climáticamente Inteligente (10.º)`, `Manejo Integrado de Plagas (MIP) (10.º)`.

### 1.2 Continuity Bridge from S1 `Química Inorgánica`
- S1 `qi-m1` & `qi-m2` taught `Z`, valence electrons, covalent vs. ionic bonding, and urea `CO(NH₂)₂` as a covalent molecule → S2 `qo-m1` starts directly from carbon (`Z = 6`, 4 valence electrons) and covalent hybridization (`sp³`, `sp²`, `sp`).
- S1 `qi-m3` & `qi-m4` taught mol, `MM`, `%`, stoichiometry, and `% rendimiento` → S2 `qo-m5` applies them to Fischer esterification and first-order pesticide hydrolysis.
- S1 `qi-m6` introduced pH/pOH and alkaline hydrolysis of insecticides (`pH > 7.5`) → S2 `qo-m4` explains organic `pKa` / Henderson-Hasselbalch / humic `−COOH` CIC, and `qo-m5` proves the nucleophilic ester-cleavage mechanism & half-life kinetics behind alkaline hydrolysis.

### 1.3 Course-Level Metadata & Quality Invariants
- `courseName`: `'Química Orgánica'`
- `tagline`: `'Ruta universitaria completa en 8 módulos: desde hibridación del carbono, hidrocarburos y grupos funcionales hasta ácidos húmicos/CIC, reacciones, formulaciones agroquímicas, biomoléculas y química agrícola sostenible.'` (214 chars)
- `estimatedHours`: `'8 módulos · ~2.5 h'`
- **Cohesive 6-digit hex `accentHue` palette (all verified `#rrggbb`, high contrast):**
  - `qo-m1`: `#0e6b6b` · `qo-m2`: `#1d5c78` · `qo-m3`: `#276348` · `qo-m4`: `#6e4b1f`
  - `qo-m5`: `#8a4420` · `qo-m6`: `#244d73` · `qo-m7`: `#5c3d6e` · `qo-m8`: `#1f593b`
- **Target depth:** ~980–1,120 lines, ~60–68 KB, ~7,800–8,600 words; 2–3 sections/module (paragraphs ~260–330 chars each, **at least 1 `highlight` per module**), 4 `keyTerms`, 3 `objectives`, 3–4 cols × 4–6 rows `referenceTable`, 2–3 `formulas`, 2–3 `workedExamples`, 2 `commonMistakes`, 3 `masteryChecklist`, strictly 2 `practiceChecks` per module, 8 `approvalExam` items.
- **ZERO banned terms** (`"UMG"`, `"Mariano Gálvez"`, `"Mariano Galvez"`, `"Flashcards"`, `"Flashka"`).

---

## 2. Exact Verified MCQ Balance Map (`[4,4,4,4]` + `[2,2,2,2]` = `[6,6,6,6]`)

| Scope | Question IDs & Assigned `correctIndex` | Distribution `[0, 1, 2, 3]` |
|---|---|---|
| **Practice Checks (16)** | `m1-c1:2`, `m1-c2:0`, `m2-c1:3`, `m2-c2:1`, `m3-c1:0`, `m3-c2:3`, `m4-c1:1`, `m4-c2:2`, `m5-c1:3`, `m5-c2:0`, `m6-c1:2`, `m6-c2:1`, `m7-c1:0`, `m7-c2:3`, `m8-c1:1`, `m8-c2:2` | **`[4, 4, 4, 4]`** |
| **Approval Exam (8)** | `ex-qo-1:1`, `ex-qo-2:3`, `ex-qo-3:0`, `ex-qo-4:2`, `ex-qo-5:0`, `ex-qo-6:3`, `ex-qo-7:1`, `ex-qo-8:2` | **`[2, 2, 2, 2]`** |
| **Course Total (24)** | Zero consecutive duplicate indices in either sequence | **`[6, 6, 6, 6]`** |

---

## 3. Module-by-Module Verified Blueprint (`qo-m1` .. `qo-m8`)

### Módulo 1 (`qo-m1`) — `Desde Cero`
- **Metadata:** `number: 1`, `level: 'Desde Cero'`, `readingTime: '20 min'`, `accentHue: '#0e6b6b'`
- **Title:** `'El Átomo de Carbono, Tetravalencia, Hibridación y Fórmulas Estructurales'`
- **Subtitle:** `'De la Química Inorgánica al mundo orgánico: cómo 4 electrones de valencia construyen toda la biomasa vegetal y los agroquímicos.'`
- **Objectives (3):**
  1. Explicar la tetravalencia del carbono (`Z = 6`) y su capacidad de concatenación para formar cadenas lineales, ramificadas y cíclicas.
  2. Determinar la hibridación (`sp³`, `sp²`, `sp`), la geometría molecular, los ángulos de enlace y el conteo de enlaces σ y π de cualquier átomo de carbono.
  3. Representar e interpretar moléculas orgánicas mediante fórmulas moleculares, desarrolladas, semidesarrolladas y esqueléticas, calculando su grado de insaturación (GI).
- **FieldHook (Guatemala):**
  - Conecta el 95 % de la materia seca vegetal (C, H, O vistos en Química Inorgánica) con la cutícula cerosa de hojas de **aguacate Hass y café en Sacatepéquez** y los aceites parafínicos agrícolas aplicados contra escamas: cadenas covalentes de carbono cuya geometría tridimensional define su función en campo.
- **KeyTerms (4):**
  1. `Tetravalencia del Carbono`: Propiedad del carbono (`1s² 2s² 2p²`) de formar exactamente 4 enlaces covalentes en moléculas neutras para completar su octeto.
  2. `Hibridación (sp³, sp², sp)`: Mezcla matemática de orbitales atómicos `2s` y `2p` que genera orbitales híbridos equivalentes determinando geometría (`109.5°`, `120°`, `180°`).
  3. `Enlace Sigma (σ) y Pi (π)`: Enlace σ formado por traslape frontal (fuerte, rotación libre en enlace simple); enlace π formado por traslape lateral de orbitales `p` paralelos (presente en dobles/triples enlaces, impide rotación).
  4. `Fórmula Esquelética (Zig-Zag)`: Notación condensada donde cada vértice y extremo representa un carbono con los hidrógenos implícitos para completar 4 enlaces, mientras heteroátomos (O, N, P, S) y sus H se escriben siempre explícitos.
- **Sections (3; highlight en §2):**
  - `1. Del enlace covalente a la arquitectura del carbono (concatenación)`: Retoma `Z = 6` y enlace covalente de `Química Inorgánica`; explica por qué el carbono forma enlaces C−C fuertes (~347 kJ/mol) originando cadenas, anillos y esqueletos de azúcares, aceites y plaguicidas.
  - `2. Hibridación sp³, sp² y sp: geometría y conteo de enlaces σ y π`: Detalla las 3 hibridaciones con ejemplos agronómicos: metano/ceras (`sp³`, tetraédrica, `109.5°`), etileno `H₂C=CH₂` y carbonilo `C=O` (`sp²`, trigonal plana, `120°`), acetileno `HC≡CH` y nitrilos (`sp`, lineal, `180°`).
    - **Highlight:** `'Regla rápida de conteo: enlace simple = 1 σ; enlace doble = 1 σ + 1 π; enlace triple = 1 σ + 2 π. Para saber la hibridación del carbono cuenta sus regiones de densidad electrónica (átomos unidos): 4 → sp³, 3 → sp², 2 → sp.'`
  - `3. Fórmulas estructurales y Grado de Insaturación (GI)`: Cómo leer fórmulas esqueléticas en etiquetas técnicas de agroquímicos y fitohormonas, y cómo usar `GI = C − H/2 + N/2 − X/2 + 1` para deducir anillos y enlaces π desde la fórmula molecular.
- **ReferenceTable (4 cols × 4 rows):** `Resumen de hibridación del carbono en moléculas orgánicas agrícolas`
  - Headers: `['Hibridación', 'Enlaces del C', 'Geometría y ángulo', 'Ejemplo agronómico']`
  - Rows:
    - `['sp³', '4 simples (4 σ, 0 π)', 'Tetraédrica (~109.5°)', 'Metano (CH₄), aceites parafínicos, ceras foliares']`
    - `['sp²', '1 doble + 2 simples (3 σ, 1 π)', 'Trigonal plana (~120°)', 'Etileno (H₂C=CH₂, maduración), urea CO(NH₂)₂']`
    - `['sp', '1 triple + 1 simple (2 σ, 2 π)', 'Lineal (180°)', 'Acetileno (HC≡CH), grupo nitrilo (−C≡N)']`
    - `['sp (acumulado)', '2 dobles (2 σ, 2 π)', 'Lineal (180°)', 'CO₂ atmosférico fijado en fotosíntesis']`
- **Formulas (3):**
  1. `Grado de Insaturación (GI / DBE)`: `GI = C − (H ÷ 2) + (N ÷ 2) − (X ÷ 2) + 1` — `Cada unidad de GI equivale a 1 anillo o 1 enlace π; el oxígeno (O) y el azufre (S) no alteran la fórmula.`
  2. `Regla del número de enlaces covalentes neutros`: `C = 4  |  N = 3  |  O = 2  |  H y halógenos (X) = 1` — `Verifica siempre que ningún carbono exceda 4 enlaces (evita "carbonos pentavalentes").`
  3. `Conteo de enlaces en enlaces múltiples`: `Simple (C−C) = 1 σ  |  Doble (C=C) = 1 σ + 1 π  |  Triple (C≡C) = 1 σ + 2 π` — `En el etileno C₂H₄ hay 5 σ y 1 π en total.`
- **WorkedExamples (3 — Python-verified):**
  1. `Básico`: En el **etileno** (`H₂C=CH₂`, fitohormona maduradora de banano y tomate) y el **ácido acético** (`CH₃−COOH`), identifica hibridación de cada carbono y total de enlaces σ y π.
     - Verified: Etileno → ambos C son `sp²` (~120°), 4 C−H (σ) + 1 C=C (1 σ + 1 π) = **5 σ y 1 π**. Ácido acético → C2 (`−CH₃`) es `sp³` (~109.5°), C1 (`−COOH`) es `sp²` (~120°), 3 C−H + 1 C−C + 1 C=O (1 σ + 1 π) + 1 C−O + 1 O−H = **7 σ y 1 π**.
  2. `Intermedio`: Convierte la fórmula semidesarrollada del `propan-2-ol` (`CH₃−CH(OH)−CH₃`, alcohol isopropílico desinfectante de herramientas) a fórmula molecular y esquelética, y determina su GI.
     - Verified: `C₃H₈O`; esquelética = ángulo en "V" (3 carbonos) con vértice central unido explícitamente a `−OH`; `GI = 3 − 8/2 + 1 = 0` (saturado, sin anillos ni enlaces π).
  3. `Aplicado al Campo`: El **ácido indol-3-acético (AIA)**, principal auxina natural del enraizamiento en viveros de café y aguacate, tiene fórmula molecular `C₁₀H₉NO₂`. Calcula su Masa Molar (`C=12, H=1, N=14, O=16`) y su Grado de Insaturación (GI).
     - Verified: `MM = 10(12) + 9(1) + 14 + 2(16) = 120 + 9 + 14 + 32 = 175 g/mol` (exacto IUPAC: `175.18 g/mol`); `GI = 10 − 9/2 + 1/2 + 1 = 10 − 4.5 + 0.5 + 1 = 7` (corresponde a 2 anillos fusionados del indol + 4 enlaces `C=C` + 1 carbonilo `C=O`).
- **CommonMistakes (2):**
  1. Dibujar carbonos con 5 enlaces (ej. escribir `CH₃=CH₂−CH₃`) → Contar siempre 4 enlaces totales por carbono; si hay doble enlace, restar hidrógenos (`CH₂=CH−CH₃`).
  2. Contar el oxígeno dentro de la fórmula de GI o suponer que un vértice con `−OH` también tiene un carbono en el átomo de oxígeno → El O no entra en GI; en fórmulas esqueléticas la línea que termina en `OH` enlaza el vértice anterior (C) con el átomo de O.
- **AgronomyConnection:** `'Cimenta la lectura de estructuras moleculares en Bioquímica (3.º), Fisiología Vegetal (5.º) y hojas técnicas de ingredientes activos en Manejo Integrado de Plagas (10.º).'`
- **MasteryChecklist (3):**
  - Determino hibridación (`sp³`, `sp²`, `sp`), geometría y número de enlaces σ y π en moléculas orgánicas.
  - Traduzco sin errores entre fórmulas moleculares, semidesarrolladas y esqueléticas.
  - Calculo e interpreto el Grado de Insaturación (GI) de fitohormonas y compuestos orgánicos.
- **PracticeChecks (2):**
  - `qo-m1-c1` (`correctIndex: 2`): Etileno `H₂C=CH₂` → `sp²`, trigonal plana (~120°), 5 enlaces σ y 1 enlace π en total.
  - `qo-m1-c2` (`correctIndex: 0`): GI del ácido salicílico (`C₇H₆O₃`) → `5` (`7 − 6/2 + 1 = 5`: anillo bencénico = 4 + `C=O` = 1).

---

### Módulo 2 (`qo-m2`) — `Introducción`
- **Metadata:** `number: 2`, `level: 'Introducción'`, `readingTime: '22 min'`, `accentHue: '#1d5c78'`
- **Title:** `'Hidrocarburos, Nomenclatura IUPAC e Isomería (Constitucional, Geométrica y Óptica)'`
- **Subtitle:** `'Domina las reglas internacionales para nombrar cadenas y comprende por qué la geometría 3D cambia la eficacia de un herbicida o aceite esencial.'`
- **Objectives (3):**
  1. Clasificar alcanos, cicloalcanos, alquenos, alquinos e hidrocarburos aromáticos (benceno) según su fórmula general, saturación y reactividad.
  2. Aplicar sistemáticamente las reglas IUPAC para nombrar y formular hidrocarburos ramificados e insaturados.
  3. Distinguir isomería constitucional, isomería geométrica (*cis/trans* y *E/Z*) y estereoisomería óptica (quiralidad y enantiómeros) con sus consecuencias biológicas en agronomía.
- **FieldHook (Guatemala):**
  - Los aceites esenciales del **cardamomo de Alta Verapaz** (Cobán/Cahabón) son mezclas precisas de hidrocarburos terpénicos e isómeros, mientras en **maíz de Petén y Costa Sur** el herbicida preemergente *S*-metolacloro logra controlar malezas con ~35 % menos dosis/ha que la mezcla racémica gracias a la quiralidad molecular.
- **KeyTerms (4):**
  1. `Hidrocarburo Saturado vs. Insaturado`: Los alcanos (`CₙH₂ₙ₊₂`) poseen solo enlaces simples `C−C`; alquenos (`C=C`), alquinos (`C≡C`) y aromáticos contienen enlaces π.
  2. `Aromaticidad (Anillo Bencénico)`: Sistema cíclico plano y conjugado con `4n + 2` electrones π deslocalizados (benceno `C₆H₆`, 6 e⁻ π) que le confiere gran estabilidad frente a reacciones de adición.
  3. `Isomería Geométrica (cis/trans y E/Z)`: Estereoisomería originada por rotación restringida en `C=C` (o ciclos) cuando cada carbono del doble enlace porta dos sustituyentes distintos; *Z* (*zusammen*) = mayor prioridad al mismo lado, *E* (*entgegen*) = lados opuestos.
  4. `Carbono Quiral (C*) y Enantiómeros`: Carbono `sp³` unido a 4 sustituyentes diferentes; genera un par de imágenes especulares no superponibles (`R`/`S`) con propiedades biológicas distintas ante enzimas quirales.
- **Sections (3; highlight en §3):**
  - `1. Familias de hidrocarburos y reglas IUPAC paso a paso`: Fórmulas generales (`CₙH₂ₙ₊₂`, `CₙH₂ₙ`, `CₙH₂ₙ₋₂`, `C₆H₆`), prefijos `met-` a `dec-`, y protocolo IUPAC de 4 pasos (cadena principal más larga con el enlace múltiple → numeración con localizadores más bajos → orden alfabético ignorando `di-`/`tri-` → puntuación con comas y guiones).
  - `2. El anillo bencénico y los esqueletos aromáticos en agroquímicos`: Resonancia del benceno (`C₆H₆`, longitudes `C−C` idénticas de 1.39 Å, GI = 4), nomenclatura *orto* (1,2), *meta* (1,3) y *para* (1,4), presente en 2,4-D, glifosato-intermedios, piretroides y lignina.
  - `3. Isomería constitucional, geométrica (E/Z) y quiralidad en campo`: Compara isómeros de cadena/posición (`C₄H₁₀`: butano vs. 2-metilpropano), *cis/trans* y reglas CIP (*E/Z*) en alquenos y ácidos grasos, y quiralidad (`2ⁿ` estereoisómeros máximos) explicando *S*-metolacloro y la selectividad biológica por L-aminoácidos.
    - **Highlight:** `'Los enantiómeros comparten igual masa molar y punto de ebullición, pero sus efectos biológicos difieren radicalmente: en S-metolacloro el enantiómero (1S) concentra > 95 % de la actividad herbicida, reduciendo ~35 % la carga química ambiental por hectárea.'`
- **ReferenceTable (4 cols × 5 rows):** `Familias de hidrocarburos: fórmula, enlaces y presencia agrícola`
  - Headers: `['Familia', 'Fórmula general', 'Enlace clave (GI)', 'Ejemplo / Uso agrícola']`
  - Rows:
    - `['Alcanos acíclicos', 'CₙH₂ₙ₊₂', 'Solo C−C simple (GI = 0)', 'Hexadecano (C₁₆H₃₄) en aceites agrícolas parafínicos']`
    - `['Cicloalcanos', 'CₙH₂ₙ', 'Anillo simple (GI = 1)', 'Ciclohexano (C₆H₁₂), esqueletos cíclicos de terpenos']`
    - `['Alquenos (1 C=C)', 'CₙH₂ₙ', 'Doble enlace C=C (GI = 1)', 'Etileno (C₂H₄), limoneno (C₁₀H₁₆, GI = 3)']`
    - `['Alquinos (1 C≡C)', 'CₙH₂ₙ₋₂', 'Triple enlace C≡C (GI = 2)', 'Acetileno (C₂H₂), intermedios de síntesis']`
    - `['Aromáticos', 'Anillo C₆H₅−R', '6 e⁻ π deslocalizados (GI ≥ 4)', 'p-Cimeno (C₁₀H₁₄) en aceites esenciales; anillo en 2,4-D']`
- **Formulas (3):**
  1. `Fórmulas generales de hidrocarburos`: `Alcano: CₙH₂ₙ₊₂  |  Alqueno/Cicloalcano: CₙH₂ₙ  |  Alquino: CₙH₂ₙ₋₂` — `Válidas para hidrocarburos acíclicos con un solo enlace múltiple.`
  2. `Regla de Hückel (aromaticidad)`: `Electrones π = 4n + 2  (n = 0, 1, 2, ...)` — `Para el benceno (n = 1): 4(1) + 2 = 6 electrones π conjugados en un anillo plano.`
  3. `Número máximo de estereoisómeros`: `N_máx = 2ⁿ` — `Donde n es el número de centros quirales (C*) en moléculas sin plano interno de simetría (compuestos meso).`
- **WorkedExamples (3 — Python-verified):**
  1. `Básico`: Nombra por IUPAC `CH₃−CH(CH₃)−CH₂−CH(CH₃)−CH₂−CH₃` y verifica su fórmula molecular.
     - Verified: Cadena más larga = 6 C (hexano); numerando de izquierda a derecha los metilos caen en C2 y C4 (menor que 3,5 desde la derecha) ⇒ **`2,4-dimetilhexano`** (`C₈H₁₈`, `2(8)+2 = 18`, isómero constitucional del octano).
  2. `Intermedio`: Nombra `CH₃−CH=C(CH₃)−CH₂−CH₃` y determina si presenta isomería *E/Z*, contrastándolo con `(CH₃)₂C=CH−CH₃` (`2-metilbut-2-eno`).
     - Verified: Cadena principal con `C=C` = 5 C; `C=C` en C2, metilo en C3 ⇒ **`3-metilpent-2-eno`** (`C₆H₁₂`). En C2 hay `−CH₃` (prioridad 1) y `−H` (2); en C3 hay `−CH₂CH₃` (prioridad 1) y `−CH₃` (2). Ambos C tienen 2 grupos distintos ⇒ **SÍ tiene isómeros *E* y *Z***. En cambio, `(CH₃)₂C=CH−CH₃` tiene dos `−CH₃` idénticos en C2 ⇒ **NO tiene isomería geométrica**.
  3. `Aplicado al Campo`: El **ácido láctico** (`CH₃−CH(OH)−COOH`, formado en fermentación de ensilajes para ganado y beneficio de café) posee un carbono central C2 unido a `−H`, `−OH`, `−CH₃` y `−COOH`. Identifica si es quiral y calcula cuántos estereoisómeros posee frente a la D-glucosa acíclica (4 centros quirales).
     - Verified: C2 está unido a 4 grupos diferentes ⇒ **1 centro quiral (`n = 1`)** → `2¹ = 2` enantiómeros (D y L-láctico). La aldohexosa abierta (`n = 4`) tiene `2⁴ = 16` estereoisómeros posibles.
- **CommonMistakes (2):**
  1. Elegir siempre la cadena horizontal sin verificar si una ramificación forma una cadena más larga → Trazar todas las rutas posibles antes de nombrar (ej. un "2-etilpentano" en realidad es `3-metilhexano`).
  2. Suponer que todo alqueno con doble enlace tiene isomería *cis/trans* → Verificar que **cada uno** de los dos carbonos del `C=C` tenga dos sustituyentes distintos; si uno tiene dos `−H` o dos `−CH₃` iguales, no hay isomería geométrica.
- **AgronomyConnection:** `'Fundamental para comprender aceites esenciales en Cultivos Agroforestales (7.º), selectividad quiral en Manejo de Malezas (8.º) y estereoquímica de enzimas en Bioquímica (3.º).'`
- **MasteryChecklist (3):**
  - Clasifico alcanos, alquenos, alquinos y aromáticos a partir de su estructura y fórmula general.
  - Aplico las reglas IUPAC para nombrar hidrocarburos ramificados e insaturados sin errores de numeración.
  - Identifico isómeros constitucionales, geométricos (*E/Z*) y centros quirales en moléculas de interés agrícola.
- **PracticeChecks (2):**
  - `qo-m2-c1` (`correctIndex: 3`): Nombre IUPAC de `CH₃−CH(CH₃)−CH₂−CH(CH₃)−CH₂−CH₃` → `2,4-dimetilhexano`.
  - `qo-m2-c2` (`correctIndex: 1`): Alqueno con isomería geométrica → `but-2-eno (CH₃−CH=CH−CH₃)` porque cada carbono del `C=C` porta dos sustituyentes distintos.

---

### Módulo 3 (`qo-m3`) — `Fundamentos` *(ALINEADO CON DIAGRAMA `organic_functional_groups`)*
- **Metadata:** `number: 3`, `level: 'Fundamentos'`, `readingTime: '22 min'`, `accentHue: '#276348'`
- **Title:** `'Grupos Funcionales Oxigenados y Nitrogenados: Estructura, Prioridad IUPAC y Reactividad'`
- **Subtitle:** `'Reconoce los grupos que deciden la solubilidad, el aroma, la acidez y la acción biológica de toda molécula orgánica.'`
- **Objectives (3):**
  1. Identificar y diferenciar alcoholes (`−OH`), fenoles (`Ar−OH`), éteres (`−O−`), aldehídos (`−CHO`), cetonas (`−CO−`), ácidos carboxílicos (`−COOH`), ésteres (`−COOR`), aminas (`−NH₂`) y amidas (`−CONH₂`).
  2. Aplicar la tabla de prioridad IUPAC (sufijos y prefijos) para nombrar compuestos orgánicos monofuncionales y polifuncionales.
  3. Relacionar los grupos funcionales presentes en fitohormonas, fertilizantes orgánicos (urea) y fermentaciones agrícolas con su reactividad química básica.
- **FieldHook (Guatemala):**
  - En los beneficios húmedos de **café en Antigua Guatemala y Huehuetenango**, la fermentación controlada del mucílago transforma azúcares en etanol (`−OH`), aldehídos (`−CHO`), ácido acético (`−COOH`) y ésteres aromáticos (`−COOR`) que definen la puntuación de taza; un error de tiempo sobre-oxida los alcoholes y avinagra todo el lote.
- **KeyTerms (4):**
  1. `Grupo Funcional`: Átomo o conjunto de átomos (generalmente con O, N, S o P) unido a una cadena hidrocarbonada que concentra la reactividad química característica de toda una familia.
  2. `Grupo Carbonilo (C=O)`: Carbono `sp²` doblemente enlazado a un oxígeno polarizado (`δ⁺C=Oδ⁻`); constituye el núcleo de aldehídos, cetonas, ácidos carboxílicos, ésteres y amidas.
  3. `Alcohol Primario, Secundario y Terciario`: Clasificación según cuántos carbonos están unidos al carbono que porta el grupo `−OH` (1, 2 o 3 carbonos respectivamente); define su facilidad de oxidación.
  4. `Isomería de Función`: Compuestos con la misma fórmula molecular pero distinto grupo funcional y propiedades físicas/químicas diferentes (ej. `C₃H₆O`: propanal vs. propanona).
- **Sections (3; highlight en §2):**
  - `1. Grupos funcionales oxigenados: de alcoholes y fenoles a ésteres`: Estructura y diferenciación entre alcohol (`R−OH`), fenol (`Ar−OH`, unido directo al anillo aromático), éter (`R−O−R'`), aldehído (`R−CHO`, carbonilo terminal), cetona (`R−CO−R'`, carbonilo interno), ácido carboxílico (`R−COOH`) y éster (`R−COOR'`, responsables de aromas frutales y presentes en ceras/piretroides).
  - `2. Grupos nitrogenados (aminas y amidas) y jerarquía de prioridad IUPAC`: Distinción entre aminas (`R−NH₂`, `R₂NH`, `R₃N`, básicas, derivadas de `NH₃`) y amidas (`R−CONH₂`, carbonilo unido a N, como la **urea** `H₂N−CO−NH₂` y el enlace peptídico). Explica la escala de prioridad IUPAC para nombrar moléculas con más de un grupo funcional.
    - **Highlight:** `'Jerarquía de prioridad IUPAC (de mayor a menor): Ácido carboxílico (−COOH) > Éster (−COOR) > Amida (−CONH₂) > Aldehído (−CHO) > Cetona (−CO−) > Alcohol (−OH) > Amina (−NH₂) > Alqueno/Alquino > Éter. El grupo de mayor jerarquía define el sufijo y el carbono 1.'`
  - `3. Identificación rápida en moléculas agronómicas reales`: Mapeo de grupos funcionales en el ácido indol-3-acético (AIA: anillo indol + `−COOH`), ácido salicílico (fenol + `−COOH`), urea (diamida carbónica) y malatión (ésteres carboxílicos + tiofosfato).
- **ReferenceTable (4 cols × 6 rows):** `Catálogo de grupos funcionales clave en Química Orgánica Agrícola`
  - Headers: `['Familia', 'Estructura', 'Sufijo / Prefijo IUPAC', 'Presencia en agronomía']`
  - Rows:
    - `['Alcohol / Fenol', 'R−OH / Ar−OH', '-ol / hidroxi-', 'Etanol de fermentación; fenoles en humus y taninos']`
    - `['Aldehído', 'R−CHO', '-al / formil- (oxo-)', 'Acetaldehído en frutos; glucosa acíclica']`
    - `['Cetona', 'R−CO−R\'', '-ona / oxo-', 'Fructosa; propanona (solvente); feromonas']`
    - `['Ácido carboxílico', 'R−COOH', 'ácido ...-oico', 'Ácido acético, AIA (auxina), ácidos húmicos (CIC)']`
    - `['Éster', 'R−COOR\'', '...-oato de ...ilo', 'Aromas de café/frutos, grasas, ceras, piretroides']`
    - `['Amina / Amida', 'R−NH₂ / R−CONH₂', '-amina / -amida', 'Aminoácidos, alcaloides (cafeína); urea y proteínas']`
- **Formulas (3):**
  1. `Fórmula condensada del carbonilo y carboxilo`: `Aldehído: R−CHO  |  Cetona: R−CO−R'  |  Ácido: R−COOH  |  Éster: R−COOR'` — `Nota: en R−CHO el hidrógeno está unido al carbono, NO al oxígeno (no es un alcohol!).`
  2. `Isómeros funcionales de C₃H₆O (MM = 58.0 g/mol)`: `CH₃−CH₂−CHO (Propanal, aldehído)  ↔  CH₃−CO−CH₃ (Propanona, cetona)` — `Misma fórmula molecular, diferente grupo funcional y diferente reactividad.`
  3. `Estructura de la Urea (diamida del ácido carbónico)`: `H₂N−CO−NH₂  (CH₄N₂O, MM = 60.0 g/mol)` — `Sus dos grupos amida son hidrolizados por la enzima ureasa del suelo liberando NH₃ y CO₂.`
- **WorkedExamples (3 — Python-verified):**
  1. `Básico`: Clasifica el grupo funcional y la masa molar (`C=12, H=1, O=16`) de tres compuestos detectados en fermentación de mucílago de café: `CH₃−CH₂−OH`, `CH₃−COOH` y `CH₃−COO−CH₂−CH₃`.
     - Verified: Etanol (`C₂H₆O`, alcohol primario, `MM = 46.0 g/mol`); ácido acético/etanoico (`C₂H₄O₂`, ácido carboxílico, `MM = 60.0 g/mol`); etanoato/acetato de etilo (`C₄H₈O₂`, éster, `MM = 88.0 g/mol`).
  2. `Intermedio`: Nombra según prioridad IUPAC las moléculas bifuncionales: a) `CH₃−CH(OH)−CH₂−COOH` y b) `CH₃−CO−CH₂−CH₂−OH`.
     - Verified: a) `−COOH` > `−OH` ⇒ C1 en `−COOH`, `−OH` en C3 como prefijo `hidroxi-` ⇒ **`Ácido 3-hidroxibutanoico`**. b) Cetona `−CO−` > `−OH` ⇒ numerar desde la izquierda para dar C2 al carbonilo, `−OH` en C4 ⇒ **`4-hidroxibutan-2-ona`**.
  3. `Aplicado al Campo`: Compara la estructura del **fenol** (`C₆H₅−OH`, presente en lignina y ácidos húmicos) con el **ciclohexanol** (`C₆H₁₁−OH`) y la **acetamida** (`CH₃−CONH₂`) con la **etilamina** (`CH₃−CH₂−NH₂`). ¿Por qué no deben clasificarse como la misma familia?
     - Verified: En el fenol el `−OH` está unido directo a un carbono `sp²` del anillo aromático (lo vuelve débilmente ácido, `pKa ≈ 10`), mientras el ciclohexanol es un alcohol alifático neutro (`pKa ≈ 16`). En la acetamida el N está adyacente a un `C=O` (amida neutra por resonancia), mientras la etilamina es una amina básica capaz de protonarse (`R−NH₃⁺`).
- **CommonMistakes (2):**
  1. Confundir un aldehído (`R−CHO`) con un alcohol (`R−CH₂OH`) al leer fórmulas condensadas → Recordar que `−CHO` siempre representa `−CH=O` (carbono con doble enlace a O y enlace simple a H).
  2. Confundir una amida (`R−CONH₂`) con una cetona + amina separadas → Cuando el nitrógeno está unido directamente al carbono del carbonilo (`C=O`), forman un único grupo funcional (amida) con propiedades muy distintas.
- **AgronomyConnection:** `'Permite interpretar rutas metabólicas en Bioquímica (3.º), carga superficial de ácidos húmicos en Edafología II (5.º) y familias químicas en Manejo Integrado de Plagas (10.º).'`
- **MasteryChecklist (3):**
  - Identifico al instante los 9 grupos funcionales orgánicos clave en fórmulas semidesarrolladas y esqueléticas.
  - Aplico la jerarquía de prioridad IUPAC para nombrar compuestos con múltiples grupos funcionales.
  - Distingo alcoholes 1.º/2.º/3.º, fenoles, aldehídos, cetonas, ésteres, aminas y amidas en compuestos agrícolas.
- **PracticeChecks (2):**
  - `qo-m3-c1` (`correctIndex: 0`): Nombre IUPAC de `CH₃−CH(OH)−CH₂−COOH` → `Ácido 3-hidroxibutanoico`.
  - `qo-m3-c2` (`correctIndex: 3`): Familias de etanol, ácido acético y acetato de etilo → `Alcohol, ácido carboxílico y éster`.

---

### Módulo 4 (`qo-m4`) — `Intermedio`
- **Metadata:** `number: 4`, `level: 'Intermedio'`, `readingTime: '22 min'`, `accentHue: '#6e4b1f'`
- **Title:** `'Acidez y Basicidad Orgánica (pKa), Ácidos Húmicos, Carga Variable y CIC del Suelo'`
- **Subtitle:** `'Descubre por qué la materia orgánica del suelo retiene más nutrientes que la arcilla y cómo el pH activa o apaga su carga eléctrica.'`
- **Objectives (3):**
  1. Explicar la fuerza ácida (`pKa`) de ácidos carboxílicos, fenoles y alcoholes mediante estabilidad por resonancia y efecto inductivo (`−I`), así como la basicidad de aminas frente a amidas.
  2. Calcular la relación `[A⁻] ÷ [HA]` y el porcentaje de ionización de un grupo orgánico a cualquier pH mediante la ecuación de Henderson-Hasselbalch.
  3. Cuantificar la contribución de los ácidos húmicos y fúlvicos a la Capacidad de Intercambio Catiónico (`CIC` en `cmol(+)/kg`) dependiente del pH y a la quelación de micronutrientes en suelos guatemaltecos.
- **FieldHook (Guatemala):**
  - Los suelos volcánicos **Andisoles de Chimaltenango y Sacatepéquez** (donde se producen papa, brócoli y arveja china) deben gran parte de su fertilidad a su alto contenido de materia orgánica (4–8 %): al encalar un suelo ácido de pH 4.5 a 6.5, los grupos `−COOH` del humus se desprotonan a `−COO⁻`, multiplicando los sitios negativos que retienen `Ca²⁺`, `Mg²⁺` y `K⁺`.
- **KeyTerms (4):**
  1. `Constante pKa`: Logaritmo negativo de la constante de acidez (`pKa = −log₁₀ Ka`); a MENOR `pKa`, MAYOR fuerza ácida del compuesto orgánico (dona `H⁺` con más facilidad).
  2. `Estabilización por Resonancia y Efecto Inductivo`: Deslocalización de electrones π entre átomos equivalentes (resonancia en `R−COO⁻`) y atracción electrónica a través de enlaces σ por átomos electronegativos como Cl (`−I`, como en 2,4-D), ambos aumentan la acidez.
  3. `Ácidos Húmicos y Fúlvicos`: Fracciones coloidales estables del humus ricas en grupos carboxilo (`−COOH`, `pKa ≈ 4–5`) y fenólicos (`Ar−OH`, `pKa ≈ 9–10`); los fúlvicos son más pequeños, oxigenados y solubles a cualquier pH.
  4. `Quelación (Complejo Organometálico)`: Unión simultánea de dos o más grupos donadores (`−COO⁻`, `−OH`, `−NH₂`) de un ligando orgánico (ácido fúlvico, EDTA, EDDHA) a un catión metálico (`Fe²⁺/³⁺`, `Zn²⁺`, `Cu²⁺`), manteniéndolo soluble y asimilable para la raíz.
- **Sections (3; highlight en §2):**
  - `1. ¿Por qué −COOH es ácido, −OH es casi neutro y −NH₂ es básico?`: Contrasta `R−COOH` (`pKa ≈ 4.5`, base conjugada `R−COO⁻` con carga repartida en 2 oxígenos por resonancia), `Ar−OH` (`pKa ≈ 9.5–10`, resonancia hacia el anillo), `R−OH` (`pKa ≈ 16`, carga concentrada en 1 oxígeno) y el efecto inductivo `−I` de halógenos (ácido 2,4-diclorofenoxiacético **2,4-D**, `pKa ≈ 2.8`, mucho más ácido que el ácido acético `4.76`). Contrasta aminas (par libre disponible → bases débiles) vs. amidas (par libre deslocalizado en `C=O` → neutras).
  - `2. Ecuación de Henderson-Hasselbalch y carga dependiente del pH en el suelo`: Demuestra cuantitativamente cómo el pH del suelo determina la fracción ionizada `−COO⁻`. A `pH = pKa` hay 50 % ionizado (`[A⁻]/[HA] = 1`); a `pH = pKa + 1` sube a 90.9 % (`10:1`); a `pH = pKa + 2` llega a 99.0 % (`100:1`).
    - **Highlight:** `'En suelos agrícolas (pH 5.5–7.0), casi toda la carga negativa del humus (CIC de 200–300 cmol(+)/kg) proviene de la desprotonación de sus grupos carboxilo (−COOH → −COO⁻ + H⁺). Por eso encalar un suelo ácido no solo elimina Al³⁺ tóxico, ¡también desbloquea la CIC orgánica!'`
  - `3. Aporte cuantitativo a la CIC y quelación de micronutrientes`: Compara la CIC del humus (`200–300 cmol(+)/kg`) con arcillas caolinita (`3–15 cmol(+)/kg`) y montmorillonita (`80–120 cmol(+)/kg`), y explica por qué los quelatos orgánicos (humatos/fulvatos, Fe-EDTA a pH < 6.5, Fe-EDDHA hasta pH 8.5) previenen la clorosis férrica en suelos calcáreos o alcalinos.
- **ReferenceTable (4 cols × 5 rows):** `Escala de pKa de grupos orgánicos clave y su estado a pH agrícola (6.5)`
  - Headers: `['Grupo / Compuesto', 'pKa típico', 'Forma dominante a pH 6.5', 'Impacto agronómico']`
  - Rows:
    - `['Herbicida 2,4-D (R−COOH + Cl)', '~2.8', 'Anión 2,4-D⁻ (> 99.9 %)', 'Efecto inductivo −I del Cl aumenta acidez y movilidad en suelo']`
    - `['Carboxilo húmico (−COOH)', '4.0 – 5.0', 'Carboxilato −COO⁻ (~97–99 %)', 'Genera la mayor parte de la CIC del humus del suelo']`
    - `['Ácido acético (CH₃COOH)', '4.76', 'Acetato CH₃COO⁻ (~98 %)', 'Referencia clásica de ácido orgánico débil']`
    - `['Fenol húmico (Ar−OH)', '9.0 – 10.0', 'Neutro Ar−OH (> 99 %)', 'Solo aporta carga negativa importante en suelos alcalinos (pH > 8)']`
    - `['Alcohol alifático (R−OH)', '~16.0', 'Neutro R−OH (100 %)', 'No se desprotona en suelos ni soluciones acuosas agrícolas']`
- **Formulas (3):**
  1. `Ecuación de Henderson-Hasselbalch`: `pH = pKa + log₁₀([A⁻] ÷ [HA])   ⇒   [A⁻] ÷ [HA] = 10^(pH − pKa)` — `Si pH > pKa predomina la forma desprotonada (A⁻); si pH < pKa predomina la forma neutra (HA).`
  2. `Porcentaje de ionización (disociación)`: `% Ionizado = (10^(pH − pKa) ÷ (1 + 10^(pH − pKa))) × 100` — `Cuando pH = pKa → 50.0 %; cuando pH = pKa + 2 → 99.0 %.`
  3. `CIC estimada del suelo por fracciones`: `CIC_total = (%MOS ÷ 100) × CIC_MOS + (%Arcilla ÷ 100) × CIC_arcilla` — `Cada 1 % de MOS (con CIC_MOS ≈ 200 cmol(+)/kg) aporta ~2.0 cmol(+)/kg de CIC.`
- **WorkedExamples (3 — Python-verified):**
  1. `Básico`: Para el ácido acético (`pKa = 4.76`) en una solución amortiguada a `pH = 5.76`, calcula la razón `[CH₃COO⁻] ÷ [CH₃COOH]` y el porcentaje disociado.
     - Verified: `pH − pKa = 5.76 − 4.76 = 1.00`; `[A⁻]/[HA] = 10¹ = 10`; `% disociado = (10 ÷ 11) × 100 = 90.9 %`.
  2. `Intermedio`: Los grupos `−COOH` de un ácido húmico tienen `pKa = 4.5`. Compara su porcentaje de ionización (`−COO⁻`) en un suelo ácido sin encalar (`pH = 4.5`) frente al mismo suelo encalado (`pH = 6.5`).
     - Verified: A pH 4.5: `10^(0) = 1` → `1/2 = 50.0 %` ionizados. A pH 6.5: `10^(2.0) = 100` → `100/101 = 99.0 %` ionizados. ¡El encalado casi duplica la carga negativa activa del humus!
  3. `Aplicado al Campo`: Un suelo Andisol de Chimaltenango reporta `6.0 %` de materia orgánica (`CIC_MOS = 200 cmol(+)/kg`) y `30 %` de arcilla (`CIC_arcilla = 30 cmol(+)/kg`). Calcula la `CIC_total` y qué porcentaje de la CIC proviene de la materia orgánica.
     - Verified: `CIC_MOS = 0.06 × 200 = 12.0 cmol(+)/kg`; `CIC_arcilla = 0.30 × 30 = 9.0 cmol(+)/kg`; `CIC_total = 21.0 cmol(+)/kg`. Fracción orgánica = `(12.0 ÷ 21.0) × 100 = 57.1 %`. (Extra útil: `1 cmol(+)/kg` de `Ca²⁺` equivale a `200 mg Ca/kg` de suelo.)
- **CommonMistakes (2):**
  1. Pensar que un `pKa` más alto significa un ácido más fuerte → Es inverso: a **menor** `pKa`, más fuerte el ácido (2,4-D con `pKa 2.8` es mucho más ácido que el ácido acético `4.76`).
  2. Creer que la materia orgánica tiene carga fija constante sin importar el pH del suelo → Su carga es **dependiente del pH**; en suelos muy ácidos (`pH < 4.5`) los `−COO⁻` se protonan a `−COOH` neutro y cae la capacidad de retener `K⁺`, `Ca²⁺` y `Mg²⁺`.
- **AgronomyConnection:** `'Base química directa de Edafología II (5.º, carga variable y acidez), Fertilidad de Suelos y Nutrición Vegetal (8.º, quelatos) y Manejo de Malezas (8.º, pKa y adsorción de herbicidas).'`
- **MasteryChecklist (3):**
  - Explico la acidez orgánica y la basicidad de aminas mediante resonancia y efecto inductivo.
  - Calculo relaciones `[A⁻]/[HA]` y porcentajes de ionización a cualquier pH con Henderson-Hasselbalch.
  - Cuantifico el aporte de los ácidos húmicos a la CIC dependiente del pH y la función de los quelatos.
- **PracticeChecks (2):**
  - `qo-m4-c1` (`correctIndex: 1`): Razón de la mayor acidez de ácidos carboxílicos vs. alcoholes → Estabilización del anión carboxilato `R−COO⁻` por resonancia entre dos oxígenos equivalentes.
  - `qo-m4-c2` (`correctIndex: 2`): Carboxilo húmico (`pKa = 4.5`) en suelo encalado a `pH = 6.5` → Relación `100 : 1` (`99 %` ionizado), aumentando la carga negativa y la CIC.

---

### Módulo 5 (`qo-m5`) — `Aplicado`
- **Metadata:** `number: 5`, `level: 'Aplicado'`, `readingTime: '22 min'`, `accentHue: '#8a4420'`
- **Title:** `'Reacciones Orgánicas en Agroecosistemas: Esterificación, Hidrólisis Alcalina y Degradación'`
- **Subtitle:** `'Entiende cómo se sintetizan y se degradan los agroquímicos y biomoléculas en el tanque de mezcla, la hoja y el suelo.'`
- **Objectives (3):**
  1. Clasificar las reacciones orgánicas fundamentales: sustitución, adición, eliminación, esterificación/hidrólisis y oxidación-reducción biológica.
  2. Ejecutar cálculos estequiométricos de esterificación de Fischer (rendimiento porcentual) y predecir productos de oxidación de alcoholes 1.º, 2.º y 3.º.
  3. Modelar la degradación por hidrólisis alcalina (cinética de primer orden y vida media `t½`), fotólisis UV y biodegradación microbiana de plaguicidas en campo.
- **FieldHook (Guatemala):**
  - En el **Oriente de Guatemala (Zacapa y Jutiapa)**, muchos productores de **tomate y chile pimiento** mezclan insecticidas organofosforados o piretroides en agua de pozo con pH 8.2–8.8; si una lluvia retrasa la aspersión 4 a 6 horas, la hidrólisis alcalina rompe los enlaces éster del ingrediente activo antes de que toque una sola plaga.
- **KeyTerms (4):**
  1. `Reacciones de Sustitución, Adición y Eliminación`: Sustitución reemplaza un átomo/grupo por otro; Adición rompe un enlace π sumando átomos; Eliminación extrae átomos adyacentes formando un enlace múltiple.
  2. `Esterificación de Fischer`: Reacción reversible catalizada por ácido (`H⁺`) entre un ácido carboxílico y un alcohol que produce un éster más agua (`R−COOH + R'−OH ⇌ R−COOR' + H₂O`).
  3. `Hidrólisis Alcalina (Saponificación)`: Ruptura irreversible de un enlace éster (o fosfoéster) por ataque nucleofílico de `OH⁻`, formando un carboxilato (`R−COO⁻`) y un alcohol (`R'−OH`) inactivos como plaguicida.
  4. `Vida Media (t½)`: Tiempo requerido para que se degrade exactamente el 50 % de la concentración inicial de un compuesto orgánico en agua, follaje o suelo (`C(t) = C₀ · (1/2)^(t / t½)`).
- **Sections (3; highlight en §2):**
  - `1. Cinco mecanismos esenciales en química orgánica agrícola`: Sustitución (`Sₙ`, base de activación/hidrólisis de plaguicidas y sustitución aromática), adición (hidrogenación de aceites vegetales y adición a `C=O`), eliminación (deshidratación de alcoholes a alquenos), condensación/esterificación y redox orgánica (oxidación = ganancia de enlaces C−O / pérdida de H: `Alcohol 1.º → Aldehído → Ácido carboxílico`; `Alcohol 2.º → Cetona`; `Alcohol 3.º` resiste oxidación suave).
  - `2. Esterificación vs. Hidrólisis alcalina: la química que salva tu fumigación`: Explica por qué la hidrólisis ácida es reversible pero la alcalina (`OH⁻`) es irreversible (el `OH⁻` ataca el carbono carbonílico `δ⁺` del éster y desprotona el ácido resultante). Aplica la cinética de vida media `t½` a organofosforados (malatión, clorpirifos) y carbamatos en aguas duras/alcalinas.
    - **Highlight:** `'Regla operativa en campo: cada vida media (t½) destruye el 50 % del ingrediente activo restante (1 t½ → 50 %, 2 t½ → 25 %, 3 t½ → 12.5 %). Ajusta SIEMPRE el agua a pH 5.5–6.0 antes de agregar ésteres organofosforados, carbamatos o piretroides.'`
  - `3. Fotólisis UV y biodegradación microbiana en el agroecosistema`: Explica cómo la radiación ultravioleta tropical (fotodegradación) rompe enlaces débiles en la superficie foliar (razón para aplicar temprano en la mañana o al atardecer) y cómo bacterias/hongos del suelo mineralizan moléculas orgánicas hasta `CO₂`, `H₂O` y sales minerales.
- **ReferenceTable (4 cols × 5 rows):** `Principales reacciones orgánicas y su manifestación en la agricultura`
  - Headers: `['Tipo de reacción', 'Transformación química', 'Condición clave', 'Ejemplo en agroecosistemas']`
  - Rows:
    - `['Adición', 'C=C + H₂ → C−C (saturación)', 'Catalizador / enlace π', 'Hidrogenación de aceites vegetales; hidratación en ciclo de Krebs']`
    - `['Eliminación', 'R−CH₂−CH₂OH → R−CH=CH₂ + H₂O', 'Calor / ácido (o enzima)', 'Deshidratación de alcoholes; síntesis biológica de etileno']`
    - `['Esterificación', 'R−COOH + R\'−OH ⇌ R−COOR\' + H₂O', 'Catálisis ácida (H⁺)', 'Aromas de frutos, síntesis de triglicéridos y ceras foliares']`
    - `['Hidrólisis alcalina', 'R−COOR\' + OH⁻ → R−COO⁻ + R\'−OH', 'Agua alcalina (pH > 7.5)', 'Degradación rápida de malatión y piretroides en tanque']`
    - `['Oxidación orgánica', 'Alcohol 1.º → Aldehído → Ácido', 'Agente oxidante / O₂', 'Avinagramiento de etanol a ácido acético en fermentación de café']`
- **Formulas (3):**
  1. `Esterificación de Fischer`: `R−COOH + R'−OH ⇌(H⁺) R−COOR' + H₂O` — `Conservación de masa: CH₃COOH (60) + CH₃CH₂OH (46) = 106 g/mol = CH₃COOCH₂CH₃ (88) + H₂O (18).`
  2. `Hidrólisis alcalina de ésteres`: `R−COOR' + OH⁻ → R−COO⁻ + R'−OH` — `Reacción irreversible acelerada exponencialmente al subir el pH por encima de 7.5.`
  3. `Cinética de degradación de primer orden`: `C(t) = C₀ · (1/2)^(t ÷ t½)   |   % Degradado = 100 % − % Remanente` — `Con n = t ÷ t½ vidas medias: n=1 → 50 %, n=2 → 25 %, n=3 → 12.5 % remanente.`
- **WorkedExamples (3 — Python-verified):**
  1. `Básico`: Predice el producto de oxidación controlada de: a) `butan-1-ol` (1.º), b) `butan-2-ol` (2.º) y c) `2-metilpropan-2-ol` (3.º).
     - Verified: a) `butan-1-ol` → `butanal` (aldehído) → `ácido butanoico` (ácido carboxílico); b) `butan-2-ol` → `butanona` (cetona); c) `2-metilpropan-2-ol` → no se oxida con oxidantes suaves (sin H unido al carbono del `−OH`).
  2. `Intermedio`: En la síntesis de acetato de etilo (`CH₃COOH + CH₃CH₂OH ⇌ CH₃COOCH₂CH₃ + H₂O`; `MM` ácido = `60 g/mol`, éster = `88 g/mol`), reaccionan `120 g` de ácido acético con exceso de etanol logrando un rendimiento del `75 %`. ¿Cuántos gramos de éster se obtienen?
     - Verified: Moles de ácido = `120 ÷ 60 = 2.0 mol`; razón 1:1 ⇒ moles teóricos de éster = `2.0 mol`; masa teórica = `2.0 × 88 = 176 g`; masa real = `176 × 0.75 = 132 g` de acetato de etilo.
  3. `Aplicado al Campo`: Un insecticida organofosforado preparado en Zacapa con agua alcalina (`pH 8.5`) tiene vida media `t½ = 2.0 h`. Si una tormenta detiene la aplicación por `6.0 horas`, calcula qué porcentaje queda activo y cuánto se destruyó.
     - Verified: `n = 6.0 ÷ 2.0 = 3` vidas medias; fracción activa = `(1/2)³ = 1/8 = 12.5 %`; porcentaje destruido = `100 % − 12.5 % = 87.5 %` (aplicación ineficaz; requiere acidificar el agua antes de mezclar).
- **CommonMistakes (2):**
  1. Suponer que si `t½ = 2 h`, en `4 horas` (el doble de tiempo) se degrada el 100 % → La cinética de primer orden reduce a la **mitad** del remanente cada vida media: en 2 h queda 50 %, en 4 h queda 25 %, en 6 h queda 12.5 %.
  2. Creer que la oxidación de un alcohol secundario produce un ácido carboxílico fácilmente → Un alcohol secundario solo llega hasta **cetona** bajo condiciones suaves porque no tiene más hidrógenos en el carbono carbonílico sin romper enlaces C−C.
- **AgronomyConnection:** `'Conecta directamente con el metabolismo redox en Bioquímica (3.º), degradación microbiana en Microbiología Agrícola (6.º) y tecnología de aplicación en MIP (10.º).'`
- **MasteryChecklist (3):**
  - Distingo reacciones de sustitución, adición, eliminación, esterificación, hidrólisis y redox orgánica.
  - Calculo rendimientos estequiométricos de esterificación y predigo productos de oxidación de alcoholes.
  - Estimo la pérdida de ingrediente activo por hidrólisis alcalina mediante vidas medias (`t½`).
- **PracticeChecks (2):**
  - `qo-m5-c1` (`correctIndex: 3`): Porcentaje remanente de organofosforado con `t½ = 2.0 h` tras `6.0 h` en agua alcalina → `12.5 %`.
  - `qo-m5-c2` (`correctIndex: 0`): Oxidación moderada de `propan-1-ol` vs. `propan-2-ol` → Alcohol 1.º → aldehído (`propanal`) y luego ácido (`ácido propanoico`); alcohol 2.º → cetona (`propanona`).

---

### Módulo 6 (`qo-m6`) — `Avanzado` *(ALINEADO CON DIAGRAMA `organic_polarity_biomolecules`)*
- **Metadata:** `number: 6`, `level: 'Avanzado'`, `readingTime: '23 min'`, `accentHue: '#244d73'`
- **Title:** `'Polaridad Molecular, Fuerzas Intermoleculares, log P (Kow), Tensoactivos y Formulaciones Agroquímicas'`
- **Subtitle:** `'Domina la química de la solubilidad, las emulsiones y las membranas para mezclar agroquímicos sin cortes ni pérdidas.'`
- **Objectives (3):**
  1. Predecir la polaridad molecular y las fuerzas intermoleculares (puentes de hidrógeno, dipolo–dipolo, dispersión de London) para explicar puntos de ebullición y solubilidad en agua o lípidos.
  2. Interpretar el coeficiente de partición octanol-agua (`Kow` y `log P`) para predecir penetración en la cutícula cerosa foliar, movilidad en suelo y tipo de formulación adecuada.
  3. Explicar el papel anfipático de tensoactivos/coadyuvantes (y su paralelismo con fosfolípidos biológicos) y aplicar el orden correcto de mezcla en tanque de formulaciones `WG`, `WP`, `SC`, `EC` y `SL`.
- **FieldHook (Guatemala):**
  - En plantaciones de **banano, palma de aceite y caña de azúcar en Costa Sur (Escuintla y Retalhuleu)** y en **brócoli del Altiplano**, las gotas de agua pura rebotan sobre las hojas cerosas como bolitas de mercurio; elegir bien entre formulaciones `EC`, `SC`, `WG` o `SL` y añadir el tensoactivo adecuado depende 100 % de la polaridad molecular.
- **KeyTerms (4):**
  1. `Puente de Hidrógeno`: Interacción intermolecular fuerte entre un H unido a O, N o F (`δ⁺`) y un par solitario de otro O, N o F; eleva solubilidad en agua y puntos de ebullición.
  2. `Coeficiente Octanol-Agua (Kow / log P)`: Razón de equilibrio `[C]_octanol ÷ [C]_agua` (`log P = log₁₀ Kow`); mide lipofilia (`log P > 3` lipofílico/ceroso; `log P < 0` hidrofílico/acuoso).
  3. `Molécula Anfipática (Tensoactivo / Fosfolípido)`: Molécula con una cabeza polar hidrofílica y una cola apolar lipofílica; forma **micelas** para emulsionar aceites en agua y bicapas en membranas celulares.
  4. `Formulaciones Agroquímicas (SL, EC, SC, WP, WG)`: Presentaciones físicas que adaptan un ingrediente activo según su polaridad y estado físico para dispersarlo uniformemente en agua de aspersión.
- **Sections (3; highlight en §2):**
  - `1. Polaridad, geometría y fuerzas intermoleculares ("lo semejante disuelve a lo semejante")`: Explica por qué enlaces polares pueden cancelarse por simetría (`CO₂` apolar) o sumarse (`H₂O`, etanol). Ordena fuerzas intermoleculares (puentes de H > dipolo-dipolo > dispersión de London) y explica por qué las ceras cuticulares (`C₂₆–C₃₄`) son sólidas y repelen el agua.
  - `2. Coeficiente Kow (log P), tensoactivos y puente hacia las biomoléculas`: Conecta `log P` con la formulación real: glifosato (`log P ≈ −3.2` → **SL** soluble en agua), atrazina (`log P ≈ 2.6` → **SC/WG**), cipermetrina (`log P > 5` → **EC** en solvente orgánico + emulsificante). Explica cómo los tensoactivos reducen la tensión superficial (mojamiento foliar) y forman micelas, estableciendo el puente directo con las bicapas anfipáticas de fosfolípidos y la solubilidad de biomoléculas en M7.
    - **Highlight:** `'Orden de oro en mezcla de tanque (sin cortes ni obstrucciones): 1) Agua + Corrector de pH/dureza → 2) Sólidos dispersables (WP, WG/WDG) → 3) Suspensiones concentradas (SC) → 4) Emulsionables (EC) → 5) Solubles en agua (SL) → 6) Coadyuvante/tensoactivo al final.'`
  - `3. Selección de formulaciones (EC, WP, SC, SL, WG) y prevención de incompatibilidad física`: Compara riesgos de fitotoxicidad por solventes (`EC` a altas temperaturas), abrasión de boquillas y polvo inhalable (`WP`), seguridad moderna de `WG` y `SC`, y la prueba de la jarra (*jar test*) antes de mezclar tanques grandes.
- **ReferenceTable (4 cols × 5 rows):** `Guía técnica de formulaciones agroquímicas según polaridad del ingrediente activo`
  - Headers: `['Código y nombre', 'Perfil polar (log P)', 'Fase en tanque de agua', 'Ventaja / Precaución clave']`
  - Rows:
    - `['SL (Concentrado soluble)', 'Muy polar (log P < 0, ej. glifosato)', 'Solución verdadera transparente', 'No sedimenta; requiere coadyuvante para cruzar cutícula cerosa']`
    - `['EC (Concentrado emulsionable)', 'Lipofílico (log P > 3, ej. piretroides)', 'Emulsión lechosa (micelas aceite/agua)', 'Excelente penetración foliar; solventes pueden causar fitotoxicidad con calor']`
    - `['SC (Suspensión concentrada)', 'Baja solubilidad en agua (sólido fino)', 'Suspensión fluida base agua', 'Sin polvo ni solventes agresivos; agitar antes de medir']`
    - `['WP (Polvo mojable)', 'Insoluble en agua (sólido en polvo)', 'Suspensión (requiere agitación constante)', 'Económico, pero genera polvo inhalable y desgasta boquillas']`
    - `['WG / WDG (Gránulos dispersables)', 'Insoluble en agua (gránulo seco)', 'Suspensión fina al desintegrarse', 'Más seguro y fácil de dosificar que WP; pre-dispersar primero']`
- **Formulas (3):**
  1. `Coeficiente de partición octanol-agua`: `Kow = [C]_octanol ÷ [C]_agua   |   log P = log₁₀(Kow)` — `log P < 0 = hidrofílico (SL); log P entre 1 y 3 = intermedio (sistémico); log P > 3.5 = lipofílico (EC, fuerte adsorción al humus).`
  2. `Dosis comercial desde concentración de i.a.`: `Dosis comercial (L/ha) = Dosis i.a. (g/ha) ÷ Concentración (g i.a./L)` — `Para bomba de 20 L: mL/bomba = (mL/ha ÷ Volumen L/ha) × 20 L.`
  3. `Escala de fuerzas intermoleculares (neutrales)`: `Puentes de H (O−H, N−H)  >  Dipolo–Dipolo (C=O)  >  Dispersión de London (C−H)` — `A mayor fuerza intermolecular, mayor punto de ebullición; a mayor similitud polar con H₂O, mayor solubilidad acuosa.`
- **WorkedExamples (3 — Python-verified):**
  1. `Básico`: Ordena de menor a mayor punto de ebullición y solubilidad en agua cuatro compuestos de masa molar casi idéntica (`58–60 g/mol`): `butano (C₄H₁₀, 58)`, `propanona (C₃H₆O, 58)`, `propan-1-ol (C₃H₈O, 60)` y `ácido acético (C₂H₄O₂, 60)`.
     - Verified: `butano (~0 °C, solo London, insoluble)` < `propanona (56 °C, dipolo-dipolo, miscible como aceptor)` < `propan-1-ol (97 °C, puentes de H, miscible)` < `ácido acético (118 °C, doble puente de H formando dímeros, totalmente miscible)`.
  2. `Intermedio`: En un ensayo de partición, un fungicida alcanza `400 mg/L` en 1-octanol y `0.4 mg/L` en agua. Calcula `Kow` y `log P`, e interpreta su comportamiento foliar y edáfico.
     - Verified: `Kow = 400 ÷ 0.4 = 1,000`; `log P = log₁₀(1,000) = 3.0`. Es claramente lipofílico: se adhiere y penetra bien la cutícula cerosa foliar (candidato a `EC` o `SC`) y se adsorbe firmemente a la materia orgánica del suelo (bajo riesgo de lixiviación hacia mantos freáticos).
  3. `Aplicado al Campo`: Debes aplicar `125 g i.a./ha` de un piretroide `EC 25 %` (`250 g i.a./L`) junto con un fungicida `WG` y un coadyuvante no iónico en `200 L/ha` de agua. Calcula la dosis por bomba de 20 L y el orden de mezcla.
     - Verified: `125 ÷ 250 = 0.50 L/ha = 500 mL/ha`; por bomba de 20 L: `(500 ÷ 200) × 20 = 50 mL/bomba`. Orden: `1) Agua + acidificante (pH 5.5–6.0)` → `2) Fungicida WG` → `3) Piretroide EC (50 mL)` → `4) Coadyuvante no iónico al final`.
- **CommonMistakes (2):**
  1. Agregar un concentrado emulsionable (`EC`) o coadyuvante ANTES que un polvo mojable (`WP`) o gránulo (`WG`) → La película oleosa del `EC` recubre las partículas secas del `WP/WG` formando grumos pastosos que tapan filtros y boquillas.
  2. Asumir que un agroquímico con `log P = 5` se lixiviará rápido al agua subterránea → Al contrario: moléculas muy lipofílicas (`log P` alto) son rechazadas por el agua y quedan fuertemente adsorbidas a la materia orgánica del suelo (alto `Koc`); los de mayor riesgo de lixiviación son los muy polares/aniónicos de `log P` bajo.
- **AgronomyConnection:** `'Directamente aplicado en tecnología de aspersión de Cultivos Extensivos (8.º), Fitopatología II (8.º), Manejo de Malezas (8.º) y MIP (10.º), y sirve de puente hacia membranas celulares en Bioquímica (3.º).'`
- **MasteryChecklist (3):**
  - Predigo solubilidad y puntos de ebullición identificando puentes de hidrógeno, interacciones dipolo–dipolo y fuerzas de London.
  - Calculo e interpreto `Kow` y `log P` para vincular polaridad con cutícula foliar, lixiviación y formulación.
  - Calculo dosis comerciales de formulaciones y ejecuto el orden de mezcla en tanque sin incompatibilidades.
- **PracticeChecks (2):**
  - `qo-m6-c1` (`correctIndex: 2`): Cálculo de `Kow` y `log P` con `400 mg/L` en octanol y `0.4 mg/L` en agua → `Kow = 1,000`, `log P = 3.0`, lipofílico con afinidad por ceras cuticulares (`EC/SC`).
  - `qo-m6-c2` (`correctIndex: 1`): Orden correcto de mezcla con `WG`, `EC` y coadyuvante → `Agua + corrector de pH → WG → EC → coadyuvante al final`.

---

### Módulo 7 (`qo-m7`) — `Profundización`
- **Metadata:** `number: 7`, `level: 'Profundización'`, `readingTime: '23 min'`, `accentHue: '#5c3d6e'`
- **Title:** `'Biomoléculas Vegetales: Carbohidratos, Lípidos, Aminoácidos y Proteínas'`
- **Subtitle:** `'Descubre la arquitectura orgánica detrás del almidón del maíz, la rigidez de la celulosa, los aceites vegetales y las enzimas de la planta.'`
- **Objectives (3):**
  1. Diferenciar monosacáridos (glucosa, fructosa), disacáridos (sacarosa) y polisacáridos vegetales, explicando el impacto estructural del enlace glucosídico `α-1,4` (almidón) frente a `β-1,4` (celulosa).
  2. Analizar la estructura química de ácidos grasos saturados e insaturados *cis*, triglicéridos, fosfolípidos de membrana y ceras cuticulares.
  3. Determinar la estructura de α-aminoácidos, su forma zwitteriónica, el cálculo del punto isoeléctrico (`pI`) y la formación del enlace peptídico en proteínas vegetales.
- **FieldHook (Guatemala):**
  - En el llenado de grano de **maíz y frijol en Oriente y Petén**, la planta transporta sacarosa por el floema para polimerizarla en almidón (`α-1,4`) dentro del grano y celulosa (`β-1,4`) en el tallo; mientras en **palma de aceite y aguacate** la saturación de los ácidos grasos define la fluidez y calidad comercial del aceite, y en **hortalizas del Altiplano** los bioestimulantes de L-aminoácidos reducen el estrés abiótico.
- **KeyTerms (4):**
  1. `Enlace O-Glucosídico (α-1,4 vs. β-1,4)`: Unión covalente por condensación (libera `H₂O`) entre monosacáridos; la orientación `α-1,4` genera hélices digeribles (almidón) y la `β-1,4` forma láminas fibrosas rígidas (celulosa).
  2. `Ácido Graso Saturado vs. Insaturado cis`: Cadena carboxílica larga (`C₁₂–C₂₂`) sin dobles enlaces (empaquetamiento compacto, sólido como palmítico `16:0`) o con `C=C` *cis* que doblan la cadena (fluido como oleico `18:1`).
  3. `Zwitterión y Punto Isoeléctrico (pI)`: Forma dipolar eléctricamente neutra de un aminoácido (`⁺H₃N−CH(R)−COO⁻`) que predomina al pH exacto llamado punto isoeléctrico (`pI`).
  4. `Enlace Peptídico`: Enlace tipo amida (`−CO−NH−`) formado por condensación entre el grupo `−COOH` de un aminoácido y el `−NH₂` del siguiente (libera `1 H₂O` por enlace); posee carácter parcial de doble enlace y rigidez planar.
- **Sections (3; highlight en §1):**
  - `1. Carbohidratos vegetales: energía (almidón), transporte (sacarosa) y sostén (celulosa)`: Explica `D-glucosa` (aldohexosa `C₆H₁₂O₆`, `180 g/mol`), `D-fructosa` (cetohexosa), **sacarosa** (`C₁₂H₂₂O₁₁`, `342 g/mol`, azúcar no reductor transportado por el floema sin reaccionar en el trayecto) y el contraste maestro entre **almidón** (amilosa `α-1,4` + amilopectina `α-1,6`) y **celulosa** (`β-1,4`, puentes de H intercatenarios que dan resistencia mecánica a la pared celular).
    - **Highlight:** `'Una sola diferencia estereoquímica cambia todo el reino vegetal: los enlaces α-1,4 del almidón se doblan en hélice accesible a las enzimas amilasas (reserva alimenticia), mientras los enlaces β-1,4 de la celulosa forman microfibrillas rectas cristalinas que sostienen árboles de 40 metros.'`
  - `2. Lípidos agrícolas: aceites de palma y aguacate, bicapas y ceras cuticulares`: Diferencia triglicéridos (3 ésteres de glicerol + ácidos grasos: palmítico `16:0` en palma vs. oleico `18:1 cis` y linoleico `18:2 cis` en aguacate/semillas), fosfolípidos anfipáticos (bicapa fluida de membranas celulares) y ceras epicuticulares (ésteres de cadena muy larga `C₄₀–C₆₀` que reducen evaporación y frenan hongos).
  - `3. L-Aminoácidos, punto isoeléctrico (pI) y enlace peptídico`: Estructura de los 20 α-aminoácidos proteicos (solo los **L-aminoácidos** son incorporados por los ribosomas vegetales —clave al evaluar etiquetas de bioestimulantes foliares por hidrólisis enzimática vs. química racémica!), equilibrio ácido-base (`+1` a pH bajo, `0` zwitterión en `pI`, `−1` a pH alto) y condensación peptídica (`n` aminoácidos = `n − 1` enlaces peptídicos y `n − 1` moléculas de `H₂O`).
- **ReferenceTable (4 cols × 5 rows):** `Comparativa química de las grandes biomoléculas vegetales`
  - Headers: `['Biomolécula', 'Monómero / Unidad', 'Enlace covalente clave', 'Función agronómica principal']`
  - Rows:
    - `['Sacarosa (C₁₂H₂₂O₁₁)', 'Glucosa + Fructosa', 'O-glucosídico α-1,β-2', 'Principal carbohidrato transportado por el floema (caña de azúcar)']`
    - `['Almidón', 'D-Glucosa', 'α-1,4 y ramificación α-1,6', 'Reserva energética en granos (maíz, frijol) y tubérculos (papa)']`
    - `['Celulosa', 'D-Glucosa', 'β-1,4 (cadenas lineales)', 'Armazón rígido de la pared celular y rastrojo agrícola']`
    - `['Triacilgliceroles / Ceras', 'Glicerol/Alcohol + Ác. grasos', 'Enlace éster (−COOR)', 'Reserva oleosa (palma, aguacate) y barrera cuticular foliar']`
    - `['Proteínas / Enzimas', '20 L-α-Aminoácidos', 'Enlace peptídico (−CO−NH−)', 'Catálisis enzimática (RuBisCO), almacenamiento en grano de frijol']`
- **Formulas (3):**
  1. `Condensación de polisacáridos de glucosa`: `MM_oligómero = n × 180 − (n − 1) × 18` — `Para un disacárido (n = 2, sacarosa/maltosa): 2(180) − 18 = 342 g/mol.`
  2. `Punto Isoeléctrico (aminoácido cadena neutra)`: `pI = (pKa₁ + pKa₂) ÷ 2` — `Si pH < pI → carga neta positiva (+); si pH = pI → zwitterión (0); si pH > pI → carga negativa (−).`
  3. `Conteo de enlaces peptídicos`: `Enlaces peptídicos = n_aminoácidos − 1  =  moléculas de H₂O liberadas` — `Un tripéptido (3 aa) forma 2 enlaces peptídicos y libera 2 H₂O.`
- **WorkedExamples (3 — Python-verified):**
  1. `Básico`: Calcula la masa molar de la **sacarosa** (`C₁₂H₂₂O₁₁`) y de un oligómero lineal de `10` unidades de glucosa (`C=12, H=1, O=16`, glucosa = `180 g/mol`, `H₂O = 18 g/mol`).
     - Verified: Sacarosa (`n = 2`, 1 condensación): `2(180) − 1(18) = 360 − 18 = 342 g/mol`. Oligómero de 10 glucosas (`n = 10`, 9 enlaces glucosídicos): `10(180) − 9(18) = 1,800 − 162 = 1,638 g/mol`.
  2. `Intermedio`: La **glicina** tiene `pKa₁ (−COOH) = 2.34` y `pKa₂ (−NH₃⁺) = 9.60`. Calcula su punto isoeléctrico (`pI`) e indica la carga neta predominante a `pH 2.0`, `pH 6.0` y `pH 11.0`.
     - Verified: `pI = (2.34 + 9.60) ÷ 2 = 5.97`. A `pH 2.0` (`< pI`): catión **`+1`** (`⁺H₃N−CH₂−COOH`); a `pH 6.0` (`≈ pI`): zwitterión **`0`** (`⁺H₃N−CH₂−COO⁻`); a `pH 11.0` (`> pI`): anión **`−1`** (`H₂N−CH₂−COO⁻`). (Nota complementaria: para ácido glutámico con cadena ácida `pKa₁ = 2.19`, `pKaR = 4.25` → `pI = 3.22`; para lisina básica `pKa₂ = 8.95`, `pKaR = 10.53` → `pI = 9.74`.)
  3. `Aplicado al Campo`: Compara la fórmula y el grado de insaturación (GI) del **ácido palmítico** (`C₁₆H₃₂O₂`, saturado `16:0`, principal en palma de aceite) y del **ácido oleico** (`C₁₈H₃₄O₂`, monoinsaturado `18:1 cis`, abundante en aguacate Hass). ¿Por qué el aceite de aguacate permanece líquido en clima frío del Altiplano?
     - Verified: Palmítico (`MM = 256 g/mol`, `GI = 16 − 16 + 1 = 1`, solo el `C=O` del `−COOH`, cadena recta → fuerte empaquetamiento de London → mayor punto de fusión, ~63 °C puro). Oleico (`GI = 18 − 17 + 1 = 2`: 1 `C=O` + 1 `C=C cis` → codo rígido que impide el empaquetamiento estrecho → punto de fusión ~13 °C, líquido a temperatura ambiente).
- **CommonMistakes (2):**
  1. Sumar simplemente `2 × 180 = 360 g/mol` como masa molar de la sacarosa olvidando el agua liberada en la condensación → Cada enlace glucosídico o peptídico resta exactamente `18 g/mol` (`H₂O`).
  2. Comprar bioestimulantes de aminoácidos sin verificar si son **L-aminoácidos libres** → La hidrólisis química fuerte racemiza parte a D-aminoácidos que las plantas no incorporan eficientemente a sus proteínas; la hidrólisis enzimática preserva la configuración L biológicamente activa.
- **AgronomyConnection:** `'Puente inmediato hacia Bioquímica (3.º, glucólisis, fotosíntesis y enzimas), Fisiología Vegetal (5.º, transporte floemático) y Calidad Agroindustrial (9.º, aceites, granos y poscosecha).'`
- **MasteryChecklist (3):**
  - Explico la diferencia estructural y biológica entre sacarosa, almidón (`α-1,4`) y celulosa (`β-1,4`).
  - Relaciono saturación e isomería *cis* de ácidos grasos con fluidez de aceites y estabilidad de membranas.
  - Calculo el punto isoeléctrico (`pI`), la carga de aminoácidos a distintos pH y la estequiometría del enlace peptídico.
- **PracticeChecks (2):**
  - `qo-m7-c1` (`correctIndex: 0`): Diferencia química entre almidón y celulosa → Enlaces `α-1,4` (hélice digerible) vs. `β-1,4` (cadenas lineales rígidas con puentes de H).
  - `qo-m7-c2` (`correctIndex: 3`): Punto isoeléctrico de glicina (`pKa₁ = 2.34`, `pKa₂ = 9.60`) y especie a `pH 6.0` → `pI = 5.97`; predomina el zwitterión con carga neta cero.

---

### Módulo 8 (`qo-m8`) — `Dominio`
- **Metadata:** `number: 8`, `level: 'Dominio'`, `readingTime: '24 min'`, `accentHue: '#1f593b'`
- **Title:** `'Química Orgánica Aplicada: Metabolitos Secundarios, Clases de Plaguicidas y Carbono Sostenible'`
- **Subtitle:** `'Integra todo el curso comprendiendo compuestos bioactivos de cultivos de Guatemala, modos de acción química, LMR y captura de carbono.'`
- **Objectives (3):**
  1. Clasificar los tres grandes grupos de metabolitos secundarios vegetales (alcaloides, terpenoides y compuestos fenólicos) con ejemplos emblemáticos de cultivos guatemaltecos.
  2. Diferenciar la estructura química y el modo de acción molecular de organofosforados, carbamatos, piretroides y glifosato para sustentar la rotación de ingredientes activos.
  3. Calcular períodos de carencia para cumplir Límites Máximos de Residuos (LMR) y cuantificar reservas de Carbono Orgánico del Suelo (`t C/ha` y `t CO₂e/ha`) en agroecosistemas sostenibles.
- **FieldHook (Guatemala):**
  - El valor exportador de Guatemala está escrito en Química Orgánica: la **cafeína** y los ácidos clorogénicos del café de **Huehuetenango y San Marcos**, el **1,8-cineol y acetato de α-terpinilo** del cardamomo de **Alta Verapaz**, el cumplimiento estricto de **LMR** en arveja china y tomate de exportación, y el secuestro de carbono orgánico bajo sombra agroforestal.
- **KeyTerms (4):**
  1. `Metabolito Secundario`: Compuesto orgánico especializado (alcaloide, terpenoide o fenol) sintetizado por las plantas para defensa química, atracción de polinizadores, alelopatía o tolerancia al estrés.
  2. `Inhibición de Acetilcolinesterasa (AChE)`: Modo de acción neurotóxico de organofosforados (fosforilación) y carbamatos (carbamilación) que impide degradar acetilcolina en sinapsis de insectos.
  3. `Límite Máximo de Residuos (LMR) y Período de Carencia`: Concentración máxima legal de residuo de plaguicida permitida en un alimento (`mg/kg` o `ppm`) y días mínimos obligatorios entre la última aplicación y la cosecha.
  4. `Factor de Van Bemmelen (1.724) y Stock de Carbono`: Conversión estándar `MOS (%) = COS (%) × 1.724` (humus ≈ 58 % C) y cuantificación de carbono secuestrado en el suelo (`t C/ha`) equivalente a `CO₂` atmosférico capturado (`× 44/12`).
- **Sections (3; highlight en §2):**
  - `1. Metabolitos secundarios emblemáticos de la agricultura guatemalteca`:
    - **Alcaloides** (nitrogenados heterocíclicos básicos): **cafeína** (`C₈H₁₀N₄O₂`, `194.2 g/mol`, purina alcaloide que protege al cafeto contra insectos herbívoros).
    - **Terpenoides** (basados en unidades de isopreno `C₅H₈`): monoterpenos `C₁₀` como **1,8-cineol** (`C₁₀H₁₈O`, éter bicíclico, `154 g/mol`) y **acetato de α-terpinilo** en cardamomo de Alta Verapaz; piretrinas naturales del crisantemo.
    - **Fenólicos** (anillos bencénicos con `−OH`): taninos en cacao y sorgo (precipitan proteínas digestivas de herbívoros), lignina (barrera mecánica en tallos) y flavonoides antioxidantes.
  - `2. Estructura química y modo de acción molecular de familias de plaguicidas`:
    - **Organofosforados** (ésteres fosfóricos/tiofosfóricos: malatión, clorpirifos) → inhiben **AChE**; alta sensibilidad a hidrólisis alcalina.
    - **Carbamatos** (ésteres carbámicos: metomilo, carbaryl) → inhibición reversible de **AChE**; sensibles a pH alcalino.
    - **Piretroides** (ésteres sintéticos lipofílicos, `log P > 5`: cipermetrina, deltametrina) → mantienen abiertos los **canales de Na⁺** en axones (efecto *knockdown*).
    - **Glifosato** (`N-(fosfonometil)glicina`, `C₃H₈NO₅P`, `MM = 169.1 g/mol`, `log P ≈ −3.2`) → derivado polar de la glicina que inhibe la enzima **EPSPS** (ruta del ácido shikímico, exclusiva de plantas y microbios), deteniendo la síntesis de aminoácidos aromáticos (Phe, Tyr, Trp).
    - **Highlight:** `'Rotar nombres comerciales de la misma familia química NO evita resistencia: si alternas malatión con clorpirifos sigues atacando la misma enzima (AChE). El manejo antirresistencia (IRAC/HRAC) exige rotar grupos con distinto modo de acción molecular.'`
  - `3. Inocuidad química (LMR), manejo de residuos y carbono orgánico del suelo (COS)`: Integra la cinética de degradación (`t½`) para garantizar cosechas bajo el LMR exigido por mercados internacionales (GlobalG.A.P.), y aplica las fórmulas de `MOS`, `Stock C (t C/ha)` y `CO₂e` para evaluar la sostenibilidad orgánica de sistemas agroforestales y suelos agrícolas.
- **ReferenceTable (4 cols × 5 rows):** `Familias orgánicas bioactivas: estructura clave, diana molecular y manejo`
  - Headers: `['Clase química', 'Grupo funcional clave', 'Diana / Función biológica', 'Criterio técnico en campo']`
  - Rows:
    - `['Alcaloides / Terpenoides', 'Heterociclos N / Isopreno (C₅)ₙ', 'Defensa natural y aroma (cafeína, 1,8-cineol)', 'Determinan calidad sensorial y valor comercial']`
    - `['Organofosforados', 'Éster fosfórico / tiofosfórico', 'Inhibición de AChE (sistema nervioso)', 'Acidificar agua (< pH 6.5); respetar LMR y EPP']`
    - `['Carbamatos', 'Éster carbámico (−O−CO−NH−)', 'Inhibición reversible de AChE', 'Sensibles a hidrólisis alcalina; rotar con otro grupo']`
    - `['Piretroides', 'Éster ciclopropanocarboxílico', 'Canales de Na⁺ axonales (knockdown)', 'Muy lipofílicos (EC); proteger abejas y agua']`
    - `['Glifosato (organofosfonado)', '−PO₃H₂ + −NH− + −COOH', 'Inhibe enzima EPSPS (ruta shikímico)', 'Muy polar (SL); agua blanda/ácida evita bloqueo por Ca²⁺']`
- **Formulas (3):**
  1. `Conversión Carbono Orgánico ↔ Materia Orgánica`: `MOS (%) = COS (%) × 1.724` — `Factor de Van Bemmelen basado en ~58 % de carbono promedio en la materia orgánica humificada (100 ÷ 58 = 1.724).`
  2. `Stock de Carbono Orgánico y CO₂ equivalente`: `Stock C (t C/ha) = COS (%) × dₐ (g/cm³) × prof (cm)   |   t CO₂e/ha = Stock C × (44 ÷ 12)` — `Ejemplo: 1 t C secuestrada equivale a 3.667 t de CO₂ atmosférico retirado.`
  3. `Verificación de LMR por vidas medias`: `Residuo(t) = Residuo₀ · (1/2)^(t ÷ t½) ≤ LMR` — `Respetar siempre el período de carencia de la etiqueta para garantizar inocuidad.`
- **WorkedExamples (3 — Python-verified):**
  1. `Básico`: Verifica la Masa Molar y el Grado de Insaturación de la **cafeína** (`C₈H₁₀N₄O₂`) y del **1,8-cineol** de cardamomo (`C₁₀H₁₈O`) (`C=12, H=1, N=14, O=16`).
     - Verified: Cafeína (`C₈H₁₀N₄O₂`, alcaloide): `MM = 8(12) + 10(1) + 4(14) + 2(16) = 96 + 10 + 56 + 32 = 194 g/mol` (IUPAC: `194.2 g/mol`); `GI = 8 − 10/2 + 4/2 + 1 = 8 − 5 + 2 + 1 = 6`. 1,8-cineol (`C₁₀H₁₈O`, monoterpenoide éter bicíclico): `MM = 120 + 18 + 16 = 154 g/mol`; `GI = 10 − 18/2 + 1 = 2` (2 anillos fusionados, 0 dobles enlaces).
  2. `Intermedio`: Tras asperjar un insecticida en tomate de exportación, el residuo inicial en fruto es `1.6 mg/kg` y su vida media en campo es `t½ = 3 días`. Si el LMR permitido es `0.2 mg/kg`, ¿cuántos días mínimos deben transcurrir antes de cosechar?
     - Verified: `1.6 → 0.8` (3 días, 1 `t½`) → `0.4` (6 días, 2 `t½`) → `0.2 mg/kg` (9 días, 3 `t½`). Comprobación: `1.6 × (1/2)³ = 1.6 ÷ 8 = 0.2 mg/kg` ⇒ **mínimo 9 días** (en operación se respeta el período de carencia oficial con margen de seguridad).
  3. `Aplicado al Campo`: Un cafetal bajo sombra en Huehuetenango (capa 0–20 cm, densidad aparente `dₐ = 1.0 g/cm³`) registra `COS = 3.5 %`. Calcula: a) `% MOS`, b) `Stock C (t C/ha)` y c) toneladas de `CO₂` equivalente almacenadas por hectárea.
     - Verified: a) `MOS = 3.5 × 1.724 = 6.03 %`; b) `Stock C = 3.5 × 1.0 × 20 = 70.0 t C/ha`; c) `CO₂e = 70.0 × (44 ÷ 12) = 70.0 × 3.667 = 256.7 t CO₂/ha`.
- **CommonMistakes (2):**
  1. Confundir `% de Carbono Orgánico (COS)` con `% de Materia Orgánica (MOS)` en un reporte de laboratorio → Multiplicar siempre `COS × 1.724` para obtener `MOS` (o dividir `MOS ÷ 1.724` para obtener `COS`).
  2. Mezclar glifosato (`SL`, ácido/fosfonado) con agua muy dura rica en `Ca²⁺` o `Mg²⁺` sin acondicionar → Los cationes divalentes quelan el grupo fosfonato/carboxilato del glifosato inactivándolo; usar sulfato de amonio acondicionador y agua limpia corrige el bloqueo.
- **AgronomyConnection:** `'Integra Química Orgánica con Cultivos Agroforestales (7.º), Calidad Agroindustrial (9.º), Agricultura Sostenible (10.º), MIP (10.º) y Certificación Agrícola (10.º).'`
- **MasteryChecklist (3):**
  - Identifico alcaloides, terpenoides y compuestos fenólicos en cultivos estratégicos de Guatemala.
  - Diferencio la química y modo de acción de organofosforados, carbamatos, piretroides y glifosato para planificar rotaciones antirresistencia.
  - Calculo cumplimiento de LMR por vidas medias y reservas de carbono orgánico del suelo (`MOS`, `t C/ha`, `t CO₂e/ha`).
- **PracticeChecks (2):**
  - `qo-m8-c1` (`correctIndex: 1`): Diana bioquímica de organofosforados/carbamatos vs. piretroides → Inhibición de acetilcolinesterasa (`AChE`) vs. canales de sodio axonales.
  - `qo-m8-c2` (`correctIndex: 2`): Suelo cafetalero (`0–20 cm`, `dₐ = 1.0 g/cm³`, `COS = 3.5 %`) → `6.03 % MOS y 70.0 t C/ha`.

---

## 4. Complete Verified 8-Question `approvalExam` (`ex-qo-1` .. `ex-qo-8`)

Every item MUST include `courseName: 'Química Orgánica'` and 4 options. Distribution: **`[2, 2, 2, 2]`**.

| ID | Mod | Question Summary | Exact Correct Option & Index | Verified Rationale |
|---|---|---|---|---|
| `ex-qo-1` | M1 | Hibridación de C2 (`−CH₃`) y C1 (`−COOH`) en ácido acético `CH₃−COOH` | **Index `1`**: `C2 (metilo) es sp³ y C1 (carboxilo) es sp²` | `−CH₃` tiene 4 enlaces simples (`sp³`, 109.5°); `−COOH` tiene `C=O` (`sp²`, 120°). |
| `ex-qo-2` | M2 | Por qué *S*-metolacloro reduce ~35 % la dosis/ha frente a la mezcla racémica | **Index `3`**: `Porque los sitios activos enzimáticos de las malezas son quirales y reconocen selectivamente la configuración espacial (1S)` | Los enantiómeros comparten igual fórmula y MM, pero interactúan selectivamente con enzimas quirales. |
| `ex-qo-3` | M3 | Par clásico de isómeros funcionales con fórmula molecular `C₃H₆O` | **Index `0`**: `Propanal (aldehído, CH₃CH₂CHO) y propanona (cetona, CH₃COCH₃)` | Ambos tienen fórmula `C₃H₆O` (`MM = 58.0 g/mol`), distinto grupo funcional. |
| `ex-qo-4` | M4 | Andisol de Chimaltenango con `6.0 %` MOS (`CIC_MOS = 200`) y `30 %` arcilla (`CIC_arcilla = 30`) | **Index `2`**: `CIC total = 21.0 cmol(+)/kg (12.0 cmol(+)/kg provenientes de la MOS)` | `0.06 × 200 = 12.0`; `0.30 × 30 = 9.0`; suma = `21.0 cmol(+)/kg`. |
| `ex-qo-5` | M5 | Esterificación de `120 g` ácido acético (`60 g/mol`) con etanol en exceso para acetato de etilo (`88 g/mol`) al `75 %` de rendimiento | **Index `0`**: `132 g de acetato de etilo` | `120 ÷ 60 = 2.0 mol` → teórico `176 g` → `176 × 0.75 = 132 g`. |
| `ex-qo-6` | M6 | Por qué glifosato (`log P ≈ −3.2`) se formula como `SL` y un piretroide (`log P > 5`) como `EC` | **Index `3`**: `Porque "lo semejante disuelve a lo semejante": moléculas muy polares (log P < 0) se disuelven directo en agua (SL), mientras moléculas lipofílicas (log P alto) requieren solvente orgánico y emulsificante (EC)` | Polaridad/`log P` dicta la fase continua de la formulación. |
| `ex-qo-7` | M7 | Por qué la sacarosa/maltosa (`C₁₂H₂₂O₁₁`) pesa `342 g/mol` y no `360 g/mol` (`2 × 180`) | **Index `1`**: `Porque la formación del enlace O-glucosídico es una condensación que libera una molécula de agua (H₂O, 18 g/mol)` | `360 − 18 = 342 g/mol`. |
| `ex-qo-8` | M8 | Residuo inicial `1.6 mg/kg` en tomate, `t½ = 3 días`, LMR `0.2 mg/kg`: período mínimo de espera | **Index `2`**: `9 días (3 vidas medias)` | `1.6 × (1/2)³ = 1.6 ÷ 8 = 0.2 mg/kg`; `3 × 3 = 9 días`. |

---

## 5. Verification Audit Trail (Completed by Explorer 2)

1. **Python Chemistry & Math Verification Executed:** Verified all atomic/molecular masses (`C=12, H=1, O=16, N=14` and IUPAC exact), `GI/DBE` (`C₂H₄ = 1`, `C₆H₆ = 4`, `C₇H₆O₃ = 5`, `C₁₀H₉NO₂ = 7`, `C₈H₁₀N₄O₂ = 6`, `C₁₀H₁₈O = 2`, `C₁₆H₃₂O₂ = 1`, `C₁₈H₃₄O₂ = 2`), Henderson-Hasselbalch ratios (`pH 5.76 / pKa 4.76 → 90.91 %`, `pH 6.5 / pKa 4.5 → 99.01 %`), Andisol CIC (`12.0 + 9.0 = 21.0 cmol(+)/kg`), Fischer esterification mass balance (`60 + 46 = 88 + 18 = 106`; `120 g → 176 g → 132 g` at `75 %`), first-order half-life decay (`6h / 2h = 3 t½ → 12.5 %`; `1.6 → 0.2 mg/kg = 3 t½ = 9 días`), `Kow = 1,000` / `log P = 3.0`, `EC` pump dosing (`50 mL/20 L`), `pI` of glycine (`5.97`), disaccharide/oligomer condensation (`342 g/mol`, `1,638 g/mol`), and soil carbon stock (`3.5 % COS → 6.03 % MOS`, `70.0 t C/ha`, `256.7 t CO₂/ha`).
2. **MCQ Balance Verified by Script:** `practiceChecks` = `[4, 4, 4, 4]`, `approvalExam` = `[2, 2, 2, 2]`, total = `[6, 6, 6, 6]`, zero consecutive duplicate indices.
3. **Contract Compliance Verified:**
   - Exact TypeScript interface `DeepProgressiveCourse` (`src/progressiveCourses.ts:9-131`).
   - Exact diagram alignment: `qo-m3` (`organic_functional_groups`) and `qo-m6` (`organic_polarity_biomolecules`).
   - 8 distinct 6-digit `#rrggbb` `accentHue` values safe for `PensumExplorer.tsx:597` (`${accentHue}14`).
   - Zero banned terms anywhere in the blueprint.
4. **Builder Notes for M1:**
   - Keep prose paragraphs rich and university-grade (~270–320 chars each) so total file size lands cleanly in the `~980–1,100 lines / ~60–68 KB` gold-standard window matching `quimicaInorganicaCourse.ts`.
   - Do NOT edit `src/progressiveCourses.ts` during M1 (owned exclusively by M4 per `PROJECT.md:25`); verify syntax/types with `/usr/local/bun/bin/bun run typecheck`.
