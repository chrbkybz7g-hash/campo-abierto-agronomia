# Gold-Standard Structural & Style Reference — Milestone 2 (`Anatomía y Morfología Vegetal` & `Entomología General`)

**Explorer:** `explorer_m2_benchmark_r1`  
**Sources directly inspected:**
- `/home/antigravity/PROJECT.md` (lines 1–157)
- `/home/antigravity/src/progressiveCourses.ts` (lines 1–99)
- `/home/antigravity/src/types.ts` (lines 101–108)
- `/home/antigravity/src/courses/biologiaCourse.ts` (lines 1–1026)
- `/home/antigravity/src/courses/practicasAgronomicas1Course.ts` (lines 1–992)
- `/home/antigravity/src/courses/quimicaInorganicaCourse.ts` (lines 1–967)
- `/home/antigravity/src/components/PensumExplorer.tsx` (lines 590–650)
- `/home/antigravity/src/index.css` (lines 2195–2207)

---

## 1. Exact TypeScript Import/Export Signature & Interface Field Order

### File-Level Boilerplate (identical across all S1 gold courses)
- `biologiaCourse.ts:1-8`, `practicasAgronomicas1Course.ts:1-8`, `quimicaInorganicaCourse.ts:1-8`:
```ts
import type { DeepProgressiveCourse } from '../progressiveCourses';

export const ANATOMIA_VEGETAL_COURSE: DeepProgressiveCourse = {
  courseName: 'Anatomía y Morfología Vegetal',
  tagline:
    '...',
  estimatedHours: '8 módulos · ~2.5 h',
  modules: [ /* 8 ProgressiveModule objects */ ],
  approvalExam: [ /* 8 QuizQuestionItem objects */ ]
};
```
And for Entomología (`PROJECT.md:76`):
- File: `src/courses/entomologiaGeneralCourse.ts`
- Export constant: `ENTOMOLOGIA_GENERAL_COURSE`
- `courseName`: `'Entomología General'` (registry key in M4: `'entomología general'`)
- Prefix: `ent` → Module IDs `ent-m1`..`ent-m8`, Check IDs `ent-m<1..8>-c<1..2>`, Exam IDs `ex-ent-1`..`ex-ent-8`

For Anatomía (`PROJECT.md:73`):
- File: `src/courses/anatomiaVegetalCourse.ts`
- Export constant: `ANATOMIA_VEGETAL_COURSE`
- `courseName`: `'Anatomía y Morfología Vegetal'` (registry key in M4: `'anatomía y morfología vegetal'`)
- Prefix: `ana` → Module IDs `ana-m1`..`ana-m8`, Check IDs `ana-m<1..8>-c<1..2>`, Exam IDs `ex-ana-1`..`ex-ana-8`

> **Strict TS note:** Only `import type { DeepProgressiveCourse } from '../progressiveCourses';` is imported — zero unused imports, zero default exports. No trailing commas on last object properties or last array items (matching S1 convention).

### Exact Field Order (`src/progressiveCourses.ts:9-89` & `src/types.ts:101-108`)

1. **`DeepProgressiveCourse`** (`progressiveCourses.ts:83-89`):
   1. `courseName: string` (exact Title Case)
   2. `tagline: string`
   3. `estimatedHours: string` (MUST be exact `'8 módulos · ~2.5 h'`)
   4. `modules: ProgressiveModule[]` (exact length 8)
   5. `approvalExam: QuizQuestionItem[]` (exact length 8)

2. **`ProgressiveModule`** (`progressiveCourses.ts:62-81`, strictly in this order across all S1 courses):
   1. `id: string` (`'<prefix>-m1'` .. `'<prefix>-m8'`)
   2. `number: number` (`1` .. `8`)
   3. `level: ModuleLevel` — strictly ordered union (`progressiveCourses.ts:9-17`):
      `1: 'Desde Cero'`, `2: 'Introducción'`, `3: 'Fundamentos'`, `4: 'Intermedio'`, `5: 'Aplicado'`, `6: 'Avanzado'`, `7: 'Profundización'`, `8: 'Dominio'`
   4. `readingTime: string` (`'18 min'`–`'24 min'`)
   5. `accentHue: string` (strictly 6-digit hex `'#rrggbb'`)
   6. `title: string`
   7. `subtitle: string`
   8. `objectives: string[]` (3 items)
   9. `fieldHook: string`
   10. `keyTerms: KeyTermItem[]` — exact length 4, fields `{ term, definition }` (`progressiveCourses.ts:19-22`)
   11. `sections: ModuleConceptSection[]` — 2–3 items, fields `{ heading, paragraphs, highlight? }` (`progressiveCourses.ts:24-28`); at least 1 section per module MUST include `highlight`
   12. `referenceTable: ModuleReferenceTable` — `{ title, headers, rows }` (`progressiveCourses.ts:30-34`)
   13. `formulas: ModuleFormulaItem[]` — 2–3 items, `{ label, expression, note }` (`progressiveCourses.ts:36-40`)
   14. `workedExamples: ModuleWorkedExample[]` — 2–3 items, `{ level, problem, steps, answer }` (`progressiveCourses.ts:42-47`), where `level` is strictly `'Básico' | 'Intermedio' | 'Aplicado al Campo'`
   15. `commonMistakes: ModuleMistakeItem[]` — 2 items, `{ mistake, correction }` (`progressiveCourses.ts:49-52`)
   16. `agronomyConnection: string`
   17. `masteryChecklist: string[]` — 3 first-person statements
   18. `practiceChecks: ModulePracticeCheck[]` — exact length 2, `{ id, question, options, correctIndex, explanation }` (`progressiveCourses.ts:54-60`), `options` length 4

3. **`approvalExam` (`QuizQuestionItem`, `src/types.ts:101-108`)**:
   1. `id: string` (`'ex-<prefix>-1'` .. `'ex-<prefix>-8'`)
   2. `question: string`
   3. `options: string[]` (exact length 4)
   4. `correctIndex: number` (`0 | 1 | 2 | 3`)
   5. `explanation: string`
   6. `courseName: string` (MUST match top-level `courseName` verbatim, e.g., `'Anatomía y Morfología Vegetal'` or `'Entomología General'`)

---

## 2. Representative Excerpt Patterns from S1 Gold Courses

| Field | S1 Gold Pattern & Voice | Grounded S1 Reference |
|---|---|---|
| `tagline` | Starts with `'Ruta universitaria completa en 8 módulos: desde ... hasta ...'` (or `'Ruta práctica completa...'`). Summarizes the arc from M1 to M8 in one crisp sentence. | `biologiaCourse.ts:5-6`, `quimicaInorganicaCourse.ts:5-6`, `practicasAgronomicas1Course.ts:5-6` |
| `title` & `subtitle` | `title`: concise academic noun-phrase (or rhetorical question on M1) naming 2–3 core topics (`'Membrana Plasmática, Ósmosis y Relaciones Hídricas (Turgencia)'`). `subtitle`: 1 accessible sentence explaining *why it matters* in active voice (`'Cómo absorben agua y fertilizantes las raíces...'`). | `biologiaCourse.ts:366-367`, `quimicaInorganicaCourse.ts:122-123` |
| `objectives` | 3 bullets beginning with measurable Bloom infinitives (`Identificar`, `Diferenciar`, `Comparar`, `Describir`, `Calcular`, `Aplicar`, `Explicar`, `Diagnosticar`, `Interpretar`), ending with a period. | `biologiaCourse.ts:17-21`, `quimicaInorganicaCourse.ts:17-21` |
| `fieldHook` | Concrete Guatemalan agronomic vignette (café, maíz, frijol, tomate, papa, aguacate, chile, cardamomo; regions like Costa Sur, Zacapa, Altiplano, Sacatepéquez, Alta Verapaz, Corredor Seco). Often opens with a practical question or field observation and bridges directly to the module's concept. | `biologiaCourse.ts:487-488` (Costa Sur caña/maíz vs. frijol/café vs. piña), `practicasAgronomicas1Course.ts:22-23`, `quimicaInorganicaCourse.ts:574-575` (cafetal pH 4.6 + Al³⁺) |
| `keyTerms` | Strictly 4 single-line `{ term, definition }` objects. `term` is Title Case (often with parenthetical synonym/symbol, e.g. `'Anatomía Kranz (C4)'`, `'Mal del Talluelo (Damping-off)'`); `definition` is 1 dense, crystal-clear sentence with concrete example or formula, ending with a period. | `biologiaCourse.ts:24-29`, `practicasAgronomicas1Course.ts:24-29`, `quimicaInorganicaCourse.ts:24-29` |
| `sections` + `highlight` | 2–3 numbered headings (`'1. ...'`, `'2. ...'`, `'3. ...'`). Each section has 1–2 rich explanatory paragraphs using numbered inline lists (`1) ...; 2) ...; 3) ...`), strategic ALL-CAPS emphasis on key terms (`XILEMA`, `PLASMÓLISIS`, `PROCARIOTAS`), and real crop/species names. **Exactly 1 section per module** carries `highlight` formatted as `'Regla clave: ...'`, `'Dato clave en examen: ...'`, `'Resumen clave: ...'`, or `'Principio agronómico vital: ...'`. | `biologiaCourse.ts:30-53, 278, 509`, `practicasAgronomicas1Course.ts:30-52, 274`, `quimicaInorganicaCourse.ts:30-45, 701` |
| `referenceTable` | Comparative matrix (3–4 columns × 4–6 rows; never < 3 rows). First column is the entity/category; last column is always an agronomic/field application or symptom (`'Ejemplos y función en plantas'`, `'Uso principal recomendado'`, `'Síntoma visible en el cultivo'`). | `biologiaCourse.ts:519-529`, `practicasAgronomicas1Course.ts:516-527`, `quimicaInorganicaCourse.ts:154-165` |
| `formulas` | 2 (occasionally 3) `{ label, expression, note }` items. In biological/descriptive modules (like `biologiaCourse.ts`), `formulas` represent **quantitative relations, decision rules, structural equations, or diagnostic/taxonomic schemes** (e.g., `S/V = 6/L`, `Ψ = Ψs + Ψp`, `ADN —(Transcripción)→ ARNm —(Traducción)→ Proteína`, `Género especie (ej. Phaseolus vulgaris)`). For Anatomía & Entomología, combine real equations (e.g., densidad estomática `estomas/mm²`, índice foliar `IAF`, grados-día `GD = ((Tmax+Tmin)/2) − Tbase`, `% Infestación`, umbral económico `UDE/NDE`) with structural/taxonomic schemas (`Cabeza + Tórax (3 seg., 6 patas) + Abdomen`, `Cáliz (K) + Corola (C) + Androceo (A) + Gineceo (G)`). | `biologiaCourse.ts:66-69, 300-303, 762-765, 888-891`, `practicasAgronomicas1Course.ts:646-649` |
| `workedExamples` | 2 examples per module (`'Básico'` + `'Aplicado al Campo'`), and 3 examples (`'Básico'` + `'Intermedio'` + `'Aplicado al Campo'`) in 1–2 capstone/dense modules (e.g., M5/M7/M8). Each has 3–4 numbered/sequential logical `steps` (ending in periods) and a concise final `answer` (no trailing period needed, crisp conclusion). | `biologiaCourse.ts:70-93, 766-797`, `practicasAgronomicas1Course.ts:532-562`, `quimicaInorganicaCourse.ts:495-526` |
| `commonMistakes` | Strictly 2 `{ mistake, correction }` pairs addressing authentic student exam/field misconceptions (`'Confundir...'`, `'Pensar que...'`, `'Creer que...'`) with direct corrective reasoning. | `biologiaCourse.ts:326-335`, `practicasAgronomicas1Course.ts:440-449`, `quimicaInorganicaCourse.ts:191-200` |
| `agronomyConnection` | Single compact sentence naming downstream pensum courses (e.g., Fisiología Vegetal, Botánica Sistemática, Propagación de Plantas, Fitopatología, Manejo Integrado de Plagas, Entomología Agrícola, Cultivos Perennes). | `biologiaCourse.ts:336-337, 934-935`, `quimicaInorganicaCourse.ts:870-871` |
| `masteryChecklist` | Strictly 3 first-person Spanish present-indicative statements (`'Identifico...'`, `'Diferencio...'`, `'Calculo...'`, `'Explico...'`, `'Diagnostico...'`), ending with a period. | `biologiaCourse.ts:106-110`, `practicasAgronomicas1Course.ts:99-103` |
| `practiceChecks` | Strictly 2 MCQs per module (16/course). Question asks a crisp diagnostic, conceptual, or applied calculation question; 4 plausible, mutually exclusive options of balanced length (no "todas las anteriores"); `explanation` briefly proves why the keyed option is right (and often clarifies the distractor). | `practicasAgronomicas1Course.ts:104-124`, `quimicaInorganicaCourse.ts:99-114` |
| `approvalExam` | Strictly 8 MCQs mapping 1:1 across Modules 1–8 (`ex-<prefix>-1` tests M1 ... `ex-<prefix>-8` tests M8). Every item includes `courseName` matching exact Title Case. | `practicasAgronomicas1Course.ts:925-990`, `quimicaInorganicaCourse.ts:895-965` |

---

## 3. `accentHue` Palettes: S1 Reference & M2 Recommended 8-Color Palettes

### Technical Constraint (Verified in UI)
- `PensumExplorer.tsx:596-604` renders:
  - `borderLeftColor: activeDeepModule.accentHue`
  - `background: linear-gradient(135deg, ${activeDeepModule.accentHue}14 0%, #fffdf8 70%)` → **appending `14` breaks unless `accentHue` is an exact 6-digit hex `#rrggbb`**!
  - `.tema-num-badge` uses `background: activeDeepModule.accentHue` with foreground text `color: #f3df9e` (`src/index.css:2195-2197`). Therefore every hex MUST be a deep, saturated mid-dark shade achieving **≥ 4.5:1 WCAG AA contrast** against `#f3df9e`.

### Exact S1 6-Digit Hex Palettes (Measured from `src/courses/*.ts`)
- `biologiaCourse.ts`: `['#1f6b3e', '#20636e', '#226939', '#165a73', '#2d702a', '#7a3b20', '#44326e', '#2b5e36']`
- `practicasAgronomicas1Course.ts`: `['#2d6328', '#6e4a20', '#5c4720', '#2b6b3a', '#1f6b3e', '#38632b', '#7a3f1d', '#1d5438']`
- `quimicaInorganicaCourse.ts`: `['#1a5f70', '#205675', '#2b4d6e', '#5c4b23', '#165a73', '#7a4520', '#38466e', '#1f5e3e']`
- `algebraCourse.ts`: `['#1f6b3e', '#236647', '#2b5f6e', '#5c4b23', '#285478', '#7a4520', '#38466e', '#4a2b63']`
- `desarrolloHumanoCourse.ts`: `['#7a521b', '#235e3c', '#285c6b', '#355c38', '#5c4b23', '#7a3b24', '#204d66', '#1d5438']`
- `dibujoCadCourse.ts`: `['#165a73', '#1f547a', '#2b596e', '#38466e', '#6e4e1e', '#23633c', '#20635e', '#2b476e']`

### Recommended Cohesive 8-Color Hex Palettes for M2 (All 8 Unique & WCAG-Verified vs. `#f3df9e`)

1. **`Anatomía y Morfología Vegetal`** (botanical greens, chlorophyll, xylem-bark earth):
   | Mod | Hex | Tone | Contrast vs. `#f3df9e` |
   |---|---|---|---|
   | M1 | `'#1f6b3e'` | Bosque botánico (meristemos/célula) | 4.91:1 |
   | M2 | `'#2d6a36'` | Verde clorofila (tejidos fundamentales) | 4.92:1 |
   | M3 | `'#215e52'` | Verde salvia-xilema (tejidos vasculares) | 5.69:1 |
   | M4 | `'#6b4f22'` | Tierra raíz / suberina (sistema radical) | 5.73:1 |
   | M5 | `'#4a6124'` | Oliva tallo / leño (tallo y crecimiento) | 5.24:1 |
   | M6 | `'#35663b'` | Verde hoja / mesófilo (hoja y estomas) | 5.09:1 |
   | M7 | `'#5c4322'` | Ámbar polen / semilla (flor, fruto y semilla) | 6.95:1 |
   | M8 | `'#1b4f35'` | Verde selva profundo (adaptaciones e integración) | 7.16:1 |

2. **`Entomología General`** (forest, amber, teal, burgundy — distinct visual identity):
   | Mod | Hex | Tone | Contrast vs. `#f3df9e` |
   |---|---|---|---|
   | M1 | `'#1d5939'` | Bosque artrópodos (introducción y filo) | 6.24:1 |
   | M2 | `'#6e491d'` | Ámbar cutícula/quitina (morfología y tagmas) | 6.02:1 |
   | M3 | `'#1c5d66'` | Teal fisiología (anatomía interna y sistemas) | 5.65:1 |
   | M4 | `'#73342a'` | Terracota-borgoña (metamorfosis y ciclos) | 7.04:1 |
   | M5 | `'#2c5e3a'` | Verde follaje (órdenes hemimetábolos) | 5.73:1 |
   | M6 | `'#6b3a2e'` | Óxido coleóptero/lepidóptero (órdenes holometábolos) | 6.99:1 |
   | M7 | `'#264b68'` | Azul petróleo ecológico (ecología, trópico y benéficos) | 6.93:1 |
   | M8 | `'#5e2938'` | Borgoña MIP (muestreo, umbrales y manejo integrado) | 8.57:1 |

---

## 4. Empirical Character / Line / Word Budgets, Unicode Rules & Escaping Pitfalls

### Empirical Benchmark Metrics (Measured from the 3 S1 Reference Files)

| Metric | `biologiaCourse.ts` | `practicasAgronomicas1Course.ts` | `quimicaInorganicaCourse.ts` | **M2 Target Budget** |
|---|---|---|---|---|
| Total lines | 1,025 | 991 | 966 | **950 – 1,150 lines** |
| File size (UTF-8) | 78.2 KB | 69.8 KB | 67.4 KB | **62 – 78 KB** |
| Content words (excl. TS keys) | 9,794 | 9,287 | 8,998 | **8,000 – 9,800 words** |
| `tagline` chars | 187 | 199 | 214 | **185 – 220 chars** |
| `title` chars | 45–71 (avg 60) | 62–67 (avg 65) | 55–72 (avg 63) | **50 – 72 chars** |
| `subtitle` chars | 70–106 (avg 95) | 94–108 (avg 103) | 96–117 (avg 106) | **80 – 115 chars** |
| `objectives` | 3/mod (avg 111 chars) | 3/mod (avg 108 chars) | 3/mod (avg 108 chars) | **3/mod (80–140 chars)** |
| `fieldHook` chars | 234–333 (avg 268) | 227–275 (avg 250) | 243–318 (avg 270) | **220 – 320 chars** |
| `keyTerms` | 4/mod (def avg 137) | 4/mod (def avg 134) | 4/mod (def avg 128) | **4/mod (def 95–175 chars)** |
| `sections` / `highlight` | 3/mod (2 paras/sec), 1 highlight | 2–3/mod (1–2 paras), 1 highlight | 2/mod (1–2 paras), 1 highlight | **2–3/mod, ≥1 `highlight` (135–205 chars)** |
| `paragraphs` chars | 178–466 (avg 309) | 188–545 (avg 320) | 126–438 (avg 297) | **240 – 380 chars** |
| `referenceTable` | 3–4 cols × 3–6 rows | 3–4 cols × 3–6 rows | 3–4 cols × 4–6 rows | **3–4 cols × 4–6 rows** |
| `formulas` | 2/mod | 2/mod | 2–3/mod | **2–3/mod** |
| `workedExamples` | 2–3/mod (3–4 steps) | 2–3/mod (2–4 steps) | 2–3/mod (2–4 steps) | **2–3/mod (3–5 steps)** |
| `commonMistakes` | 2/mod | 2/mod | 2/mod | **2/mod** |
| `agronomyConnection` chars | 132–178 (avg 154) | 94–158 (avg 117) | 112–150 (avg 130) | **110 – 180 chars** |
| `masteryChecklist` | 3/mod | 3/mod | 3/mod | **3/mod** |
| `practiceChecks` | 2/mod (q avg 106, exp avg 110) | 2/mod (q avg 118, exp avg 84) | 2/mod (q avg 102, exp avg 77) | **2/mod (16 total)** |
| `approvalExam` | 8 (q avg 95, exp avg 95) | 8 (q avg 113, exp avg 60) | 8 (q avg 86, exp avg 57) | **8 (1 per module)** |

### Unicode Formatting Rules (Verified in S1 & Required for Downstream M5 PDFs with `DejaVuSans`)
- **Subscripts & superscripts:** Use clean Unicode (`H₂O`, `CO₂`, `O₂`, `N₂`, `Ca²⁺`, `K⁺`, `NO₃⁻`, `mm²`, `m²`, `cm³`, `10⁻⁶`) instead of raw ASCII `H2O` or `m2`.
- **Math & scientific operators:** Use true Unicode operators (`×`, `÷`, `−` minus sign, `±`, `≈`, `≤`, `≥`, `→`, `⇒`, `⇌`, `↔`, `·` middle dot, `°C`, `µm`, `Ψ`, `Δ`, `–` en-dash for numeric ranges like `20–30 días`, `—` em-dash for parenthetical pauses).
- **Spacing conventions:** Put a space before `%` (`80 %`, `15.5 %`) and `°C` (`36 °C`), matching S1 gold files.
- **No Markdown syntax inside TS strings:** `PensumExplorer.tsx` renders strings as plain text (`<p>{...}</p>`), NOT Markdown — NEVER write `**bold**`, `*italic*`, or `` `code` `` inside strings! Use clean capitalization or quotation marks (`"sazón"`) for emphasis, and plain binomial spelling (`Coffea arabica`, `Spodoptera frugiperda`, `Zea mays`).
- **Zero banned terms (`PROJECT.md:152`):** NEVER write `"UMG"`, `"Mariano Gálvez"`, `"Mariano Galvez"`, `"Flashcards"`, or `"Flashka"` anywhere in code, comments, or strings.

### String Escaping Pitfalls in TS Single-Quoted Strings
- All S1 course files use **single-quoted TypeScript strings** (`'...'`).
- **Double quotes inside single quotes** require NO escaping and are used freely (`'propiedades emergentes'`, `'Aprende a "leer" un terreno'`, `practicasAgronomicas1Course.ts:133`).
- **Single quotes / apostrophes inside single-quoted strings** WILL cause a TypeScript syntax error unless escaped as `\'` (see `biologiaCourse.ts:779, 785, 1010-1011`: `'3\'-TAC GGA CTT-5\''`).
  - **Best practice for M2:** Avoid apostrophes inside Spanish text (use Spanish phrasing rather than English possessives; use `°` / `′` or `min` instead of `'`), and if a literal apostrophe is unavoidable, always escape as `\'`.
- **Never use unescaped newlines** inside single-quoted strings; keep each string on a single line (or use array elements for multi-paragraph blocks).
- **Avoid stray backslashes** (`\`) in formulas (use Unicode `÷`, `×`, `→` instead of LaTeX `\frac`, `\times`, `\rightarrow`).

---

## 5. Exact `correctIndex` Distribution Pattern (`[4,4,4,4]` + `[2,2,2,2]`)

### What S1 Gold Courses Use (Verified Programmatically)
- **`practicasAgronomicas1Course.ts`** (`lines 104–990`) and **`quimicaInorganicaCourse.ts`** (`lines 99–965`) — as well as `desarrolloHumanoCourse.ts` and `dibujoCadCourse.ts` — ALL achieve exact balance:
  - **16 `practiceChecks`:** `[1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3, 2, 1, 0, 3, 2]` → exact counts **`[4, 4, 4, 4]`** for indices `0, 1, 2, 3` (25.0% each).
  - **8 `approvalExam`:** `[1, 0, 3, 2, 1, 0, 3, 2]` → exact counts **`[2, 2, 2, 2]`** for indices `0, 1, 2, 3` (25.0% each).
  - **Combined 24 questions:** exact counts **`[6, 6, 6, 6]`** (25.0% each).
- **WARNING — Do NOT copy `biologiaCourse.ts`'s `correctIndex` distribution!** `biologiaCourse.ts` was an early S1 course with a legacy bias (`checks=[1, 9, 6, 0]`, `exam=[0, 8, 0, 0]`). Follow `practicasAgronomicas1Course.ts` and `quimicaInorganicaCourse.ts` instead.

### Recommended M2 Answer-Key Schedules (Exact `[4,4,4,4]` + `[2,2,2,2]` & Non-Predictable Order)
To guarantee exact `[4, 4, 4, 4]` + `[2, 2, 2, 2]` balance while preventing students from guessing a repeating 4-step cycle:
- **`anatomiaVegetalCourse.ts`**:
  - `practiceChecks` (M1..M8 pairs): `[2, 0]`, `[3, 1]`, `[0, 2]`, `[1, 3]`, `[3, 0]`, `[1, 2]`, `[0, 3]`, `[2, 1]` → counts `[4, 4, 4, 4]` ✓
  - `approvalExam` (Q1..Q8): `[1, 3, 0, 2, 3, 0, 2, 1]` → counts `[2, 2, 2, 2]` ✓
- **`entomologiaGeneralCourse.ts`**:
  - `practiceChecks` (M1..M8 pairs): `[1, 3]`, `[0, 2]`, `[2, 1]`, `[3, 0]`, `[0, 3]`, `[2, 0]`, `[1, 2]`, `[3, 1]` → counts `[4, 4, 4, 4]` ✓
  - `approvalExam` (Q1..Q8): `[2, 0, 3, 1, 0, 2, 1, 3]` → counts `[2, 2, 2, 2]` ✓

> **Verification rule for implementers:** Before finishing each course file, verify that:
> 1. Every `correctIndex` points to the scientifically verified correct option (not just shuffled carelessly).
> 2. `practiceChecks` counts equal `[4, 4, 4, 4]` and `approvalExam` counts equal `[2, 2, 2, 2]`.
> 3. Correct option length is comparable to distractors (no dead-giveaway longest option).
