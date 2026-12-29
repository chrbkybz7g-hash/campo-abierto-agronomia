# Codebase Survey Handoff — Proyecto del Agroestudiante (2.º Semestre Expansion)

> **Core Finding:** All 6 courses of the **2.º Semestre** (`c02-01` through `c02-06`) already exist in the 60-course pensum (`seed-data.js`), visual cover map (`src/courseVisuals.ts`), and 4-topic fallback syllabus (`course-syllabus-data.js`), and `'cálculo i'` already has a partial study bank in `src/courseStudyBanks.ts`. To bring the entire 2.º Semestre to 1.º Semestre parity, builders must author 6 `DeepProgressiveCourse` files under `src/courses/` (~966–1,110 lines / 8 modules / 16 practice checks + 8 exam questions each, balanced `[4,4,4,4]` and `[2,2,2,2]` on `correctIndex`), register them by exact lowercase accented Spanish key in `src/progressiveCourses.ts` and `src/courseStudyBanks.ts`, wire unique `modDiagramMap` entries in `src/components/PensumExplorer.tsx`, and register downloadable `.pptx`/`.pdf` materials while avoiding legacy `"umg"` URLs and `VERIFIED_MEDIA_URLS` ID collisions.

---

## 1. Observation

### 1.1 Original Request & Scope (`/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md`)
- Read verbatim (47 lines). Confirms the target 6 courses for the **2.º Semestre** (6 × 8 deep modules = 48 new modules):
  1. `src/courses/anatomiaVegetalCourse.ts` — key `'anatomía y morfología vegetal'`
  2. `src/courses/calculo1Course.ts` — key `'cálculo i'`
  3. `src/courses/comunicacionCientificaCourse.ts` — key `'comunicación científica'`
  4. `src/courses/entomologiaGeneralCourse.ts` — key `'entomología general'`
  5. `src/courses/practicasAgronomicas2Course.ts` — key `'prácticas agronómicas ii'`
  6. `src/courses/quimicaOrganicaCourse.ts` — key `'química orgánica'`
- Mandatory quality gates:
  - Balanced MCQ `correctIndex` across `0, 1, 2, 3` (~25% each, never biased to index `1`).
  - 100% math/calculus/chemistry/biology/APA accuracy.
  - Zero banned terms anywhere in visible UI or PDF metadata: `"UMG"`, `"Mariano Gálvez"`, `"Flashcards"`, `"Flashka"`.
  - No `gcloud` commands.

---

### 1.2 Core Course Schema & Registry (`src/progressiveCourses.ts`, `src/types.ts`)

Verified verbatim from `src/progressiveCourses.ts:1-99` and `src/types.ts:93-108`:

```ts
// src/types.ts:93-108
export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  hint?: string;
  tag?: string;
}

export interface QuizQuestionItem {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  courseName?: string;
}
```

```ts
// src/progressiveCourses.ts:9-89
export type ModuleLevel =
  | 'Desde Cero'
  | 'Introducción'
  | 'Fundamentos'
  | 'Intermedio'
  | 'Aplicado'
  | 'Avanzado'
  | 'Profundización'
  | 'Dominio';

export interface KeyTermItem {
  term: string;
  definition: string;
}

export interface ModuleConceptSection {
  heading: string;
  paragraphs: string[];
  highlight?: string;
}

export interface ModuleReferenceTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ModuleFormulaItem {
  label: string;
  expression: string;
  note: string;
}

export interface ModuleWorkedExample {
  level: 'Básico' | 'Intermedio' | 'Aplicado al Campo';
  problem: string;
  steps: string[];
  answer: string;
}

export interface ModuleMistakeItem {
  mistake: string;
  correction: string;
}

export interface ModulePracticeCheck {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ProgressiveModule {
  id: string;
  number: number;
  level: ModuleLevel;
  readingTime: string;
  accentHue: string;
  title: string;
  subtitle: string;
  objectives: string[];
  fieldHook: string;
  keyTerms: KeyTermItem[];
  sections: ModuleConceptSection[];
  referenceTable: ModuleReferenceTable;
  formulas: ModuleFormulaItem[];
  workedExamples: ModuleWorkedExample[];
  commonMistakes: ModuleMistakeItem[];
  agronomyConnection: string;
  masteryChecklist: string[];
  practiceChecks: ModulePracticeCheck[];
}

export interface DeepProgressiveCourse {
  courseName: string;
  tagline: string;
  estimatedHours: string;
  modules: ProgressiveModule[];
  approvalExam: QuizQuestionItem[];
}
```

**Registry convention (`src/progressiveCourses.ts:91-98`):**
- `DEEP_PROGRESSIVE_COURSES: Record<string, DeepProgressiveCourse>` is keyed by `course.name.toLowerCase()` preserving Spanish accents (e.g., `'álgebra superior'`, `'biología general'`, `'prácticas agronómicas i'`, `'química inorgánica'`).
- Consumed in `src/components/PensumExplorer.tsx:270` (`DEEP_PROGRESSIVE_COURSES[activeCourse.name.toLowerCase()]`) and `src/components/PensumExplorer.tsx:1573` (`DEEP_PROGRESSIVE_COURSES[course.name.toLowerCase()]`).
- Export naming convention across all 6 S1 files: `UPPER_SNAKE_CASE` constant typed as `DeepProgressiveCourse` (e.g., `ALGEBRA_SUPERIOR_COURSE`, `PRACTICAS_AGRONOMICAS_1_COURSE`, `QUIMICA_INORGANICA_COURSE`).

---

### 1.3 Curated Study Banks (`src/courseStudyBanks.ts`, `src/studyEngine.ts`)

Verified from `src/courseStudyBanks.ts:1-789` and `src/studyEngine.ts:629, 714-752`:

```ts
// src/courseStudyBanks.ts:3-8
export interface CuratedCourseStudyBank {
  cards: FlashcardItem[];
  quiz: QuizQuestionItem[];
  formulas: string[];
  summaryPoints: string[];
}
```

- Registry `COURSE_STUDY_BANKS: Record<string, CuratedCourseStudyBank>` currently holds **10 entries** (keyed by exact lowercase accented `courseName.toLowerCase()`):

| Key in `COURSE_STUDY_BANKS` | Cards | Card IDs | Quiz Qs | Quiz `correctIndex` `[0,1,2,3]` | Formulas | Summary Points |
|---|---:|---|---:|---|---:|---:|
| `'álgebra superior'` (S1) | 6 | `alg-1..6` | 5 | `[2, 1, 2, 0]` | 6 | 4 |
| `'cálculo i'` (**S2 — ALREADY EXISTS**) | 6 | `calc1-1..6` | 4 | `[1, 1, 2, 0]` | 5 | 3 |
| `'cálculo ii'` (S3) | 6 | `calc2-1..6` | 4 | `[0, 3, 1, 0]` | 5 | 3 |
| `'física i (general)'` (S3) | 5 | `fis1-1..5` | 4 | `[0, 2, 2, 0]` | 5 | 3 |
| `'física ii (aplicada)'` (S4) | 5 | `fis2-1..5` | 3 | `[0, 1, 2, 0]` | 5 | 3 |
| `'química inorgánica'` (S1) | 5 | `qi-1..5` | 3 | `[0, 1, 2, 0]` | 4 | 3 |
| `'estadística para la toma de decisiones'` (S4) | 4 | `est-1..4` | 2 | `[0, 2, 0, 0]` | 4 | 2 |
| `'biología general'` (S1) | 3 | `bio-1..3` | 1 | `[0, 1, 0, 0]` | 2 | 2 |
| `'desarrollo humano y profesional'` (S1) | 5 | `dhp-1..5` | 2 | `[0, 2, 0, 0]` | 3 | 2 |
| `'dibujo asistido por computadora para agronomía'` (S1) | 5 | `cad-1..5` | 2 | `[0, 2, 0, 0]` | 3 | 2 |

- **Notable observations in `src/courseStudyBanks.ts`:**
  1. `'cálculo i'` (lines 114–205) **already exists**; its `quiz` currently has 4 questions with `correctIndex` `[1, 1, 2, 0]` (zero index `3`). It should be upgraded/balanced rather than duplicated (duplicate object keys would fail or shadow).
  2. The other 5 Semester 2 courses (`'anatomía y morfología vegetal'`, `'comunicación científica'`, `'entomología general'`, `'prácticas agronómicas ii'`, `'química orgánica'`) are **not yet present** and must be added.
  3. Notice `'prácticas agronómicas i'` is absent from `COURSE_STUDY_BANKS` (out of scope for S2, do not modify unless requested).
  4. In `src/studyEngine.ts:714-752`, `buildBundleForCourseOrArticle` looks up `COURSE_STUDY_BANKS[courseName.toLowerCase()]`, returns `courseBank.quiz`, `summaryPoints`, and `formulas` directly, and merges `courseBank.cards` with extracted cards up to 10.
  5. Note a minor quirk at `src/courseStudyBanks.ts:246` (`'cálculo ii'` had an extra `question: ''` stripped via `.map(...)`); do not copy that pattern.

---

### 1.4 Quantitative Benchmarks Across ALL 6 Existing 1.º Semestre Course Files (`src/courses/*.ts`)

Measured directly via `/usr/local/bun/bin/bun -e` against `DEEP_PROGRESSIVE_COURSES` and `wc -l src/courses/*.ts`:

| Course File | Lines | JSON Bytes | ~Words | `estimatedHours` | Module IDs | `readingTime` Range | Sections/Mod | Highlight/Mod | Para/Sec (Avg Chars) | RefTable (Cols × Rows) | Formulas/Mod | Examples/Mod (Steps) | Mistakes/Mod | Checks `correctIndex` `[0,1,2,3]` | Exam `correctIndex` `[0,1,2,3]` | Total `correctIndex` `[0,1,2,3]` |
|---|---:|---:|---:|---|---|---|---:|---:|---|---|---:|---|---:|---|---|---|
| `algebraCourse.ts` | 1,109 | 60,505 | 8,747 | `8 módulos · ~2.5 h` | `alg-m1..8` | 18–24 min | 3 | 1 | 2.0 (281c) | 3–4 × 3–6 | 3 | 3 (3–5) | 2–3 | `[7,7,2,0]` | `[2,6,0,0]` | `[9,13,2,0]` |
| `biologiaCourse.ts` | 1,025 | 66,954 | 8,389 | `8 módulos · ~2.5 h` | `bio-m1..8` | 18–24 min | 3 | 1 | 2.0 (309c) | 3–4 × 3–6 | 2 | 2–3 (3–4) | 2 | `[1,9,6,0]` | `[0,8,0,0]` | `[1,17,6,0]` |
| `desarrolloHumanoCourse.ts` | 1,045 | 69,100 | 8,321 | `8 módulos · ~2.5 h` | `dhp-m1..8` | 18–22 min | 3 | 1 | 1–2 / avg 1.7 (316c) | 3–4 × 4–5 | 2 | 2 (2–4) | 2 | **`[4,4,4,4]`** | **`[2,2,2,2]`** | **`[6,6,6,6]`** |
| `dibujoCadCourse.ts` | 1,035 | 63,918 | 8,581 | `8 módulos · ~2.5 h` | `cad-m1..8` | 20–22 min | 3 | 1 | 1–3 / avg 1.8 (287c) | 3–4 × 4–7 | 2 | 2–3 (3–5) | 2 | **`[4,4,4,4]`** | **`[2,2,2,2]`** | **`[6,6,6,6]`** |
| `practicasAgronomicas1Course.ts` | 991 | 59,566 | 7,829 | `8 módulos · ~2.5 h` | `pa1-m1..8` | 18–23 min | 2–3 (2.5) | 1 | 1–2 / avg 1.6 (320c) | 3–4 × 3–6 | 2 | 2–3 (2–4) | 2 | **`[4,4,4,4]`** | **`[2,2,2,2]`** | **`[6,6,6,6]`** |
| `quimicaInorganicaCourse.ts` | 966 | 55,856 | 7,590 | `8 módulos · ~2.5 h` | `qi-m1..8` | 19–22 min | 2 | 1 | 1–2 / avg 1.7 (297c) | 3–4 × 4–6 | 2–3 (2.1) | 2–3 (2–4) | 2 | **`[4,4,4,4]`** | **`[2,2,2,2]`** | **`[6,6,6,6]`** |

**Invariants across ALL 6 Semester 1 courses (48/48 modules):**
- `modules.length === 8`, `number: 1..8`, exact level progression:
  `Desde Cero` → `Introducción` → `Fundamentos` → `Intermedio` → `Aplicado` → `Avanzado` → `Profundización` → `Dominio`.
- `estimatedHours === '8 módulos · ~2.5 h'` (exact string).
- `tagline`: 187–214 characters (`'Ruta universitaria completa en 8 módulos: desde ... hasta ...'`, or `'Ruta práctica completa en 8 módulos: ...'` for Prácticas).
- `objectives.length === 3` per module (measurable action verbs).
- `fieldHook`: 214–333 chars (~250–275 avg), grounded in Guatemalan crops/regions (Sacatepéquez, Chimaltenango, Alta Verapaz, Petén, Oriente, café, maíz, frijol, tomate, aguacate, papa).
- `keyTerms.length === 4` per module.
- `sections`: 2–3 sections per module, **exactly 1 section with `highlight`** per module; paragraphs ~280–320 chars each.
- `referenceTable`: 3–4 columns × 3–7 rows (typically 4–6 rows).
- `formulas`: 2–3 items per module (`label`, `expression`, `note`). Uses crisp Unicode math/chemistry notation (`−`, `×`, `÷`, `±`, `√`, `≤`, `≥`, `≠`, `⇒`, `→`, `²`, `³`, `ⁿ`, `⁻`, `⁺`, `₁`, `₂`, `₃`, `₄`).
- `workedExamples`: 2–3 per module using `level` values from `'Básico' | 'Intermedio' | 'Aplicado al Campo'`, with 2–5 numbered `steps` and a concise `answer`.
- `commonMistakes`: 2 (occasionally 3) per module (`mistake` + `correction`).
- `agronomyConnection`: 94–181 chars (~130–160 avg), explicitly bridging to downstream courses in the 10-semester pensum (e.g., Bioquímica, Botánica Sistemática, Edafología I/II, Fisiología Vegetal, Fitopatología I/II, MIP, Diseños Experimentales, Seminario de Tesis).
- `masteryChecklist.length === 3` per module (first-person `"I can..."` statements in Spanish, e.g., `'Calculo...'`, `'Identifico...'`).
- `practiceChecks.length === 2` per module, **4 options each**, globally unique ID pattern `<prefix>-m<1..8>-c<1..2>`.
- `approvalExam.length === 8` (1 per module), **4 options each**, ID pattern `ex-<prefix>-<1..8>`, every item sets `courseName` equal to the exact Title-Case `course.courseName`.
- **Gold-standard MCQ balance** (established by the 4 audited newer courses: `dhp`, `cad`, `pa1`, `qi` — contrasting with early bias in `algebra` `[9,13,2,0]` and `biologia` `[1,17,6,0]`):
  - Module `practiceChecks` (16 total): **exact `[4, 4, 4, 4]`** across indices `0, 1, 2, 3`.
  - `approvalExam` (8 total): **exact `[2, 2, 2, 2]`** across indices `0, 1, 2, 3`.
  - Combined per course (24 total): **exact `[6, 6, 6, 6]`** (25.0% each).

---

### 1.5 Exact 2.º Semestre Pensum Metadata, Visuals, Syllabi & Existing Assets

**Important schema note:** Searching `src/`, `seed-data.js`, and `server.js` confirmed there are **no `credits` or `prerequisites` fields** anywhere in the `Course` interface (`src/types.ts:30-37`) or `AGRONOMY_COURSES` (`seed-data.js:1-81`). Semester unlocking is strictly sequential by semester (`PensumExplorer.tsx:183-190`: passing all 6 courses of Semestre N−1 unlocks Semestre N).

**Authoritative 2.º Semestre Course Metadata (`seed-data.js:10-16` & `src/courseVisuals.ts:60-66, 140-145`):**

| Course ID | Code (`getCourseVisual`) | Exact `name` (Title Case) | Exact Lowercase Registry Key | `area` (`AgronomyArea`) | `summary` (`seed-data.js`) | Existing Cover (`src/courseVisuals.ts`) |
|---|---|---|---|---|---|---|
| `c02-01` | `S2·01` | `Anatomía y Morfología Vegetal` | `'anatomía y morfología vegetal'` | `'Producción de Cultivos'` | Estudio de tejidos y órganos vegetales (raíz, tallo, hoja, flor y fruto) y su función productiva. | `/images/curso-anatomia.jpg` (`#a2f0b0`, `sprout`) |
| `c02-02` | `S2·02` | `Cálculo I` | `'cálculo i'` | `'Ciencias Básicas'` | Límites y derivadas aplicados a tasas de crecimiento vegetal, curvas de respuesta y física agrícola. | `/images/curso-calculo.jpg` (`#f5df9c`, `chart`) |
| `c02-03` | `S2·03` | `Comunicación Científica` | `'comunicación científica'` | `'Gestión y Tecnología'` | Redacción técnica, búsqueda bibliográfica y presentación de informes y artículos agronómicos. | `/images/curso-comunicacion.jpg` (`#98d8ff`, `chart`) |
| `c02-04` | `S2·04` | `Entomología General` | `'entomología general'` | `'Sanidad Vegetal'` | Morfología, taxonomía y ciclos biológicos de insectos plaga y benéficos en agroecosistemas. | `/images/covers/c02-04.svg` (`#9ef0a9`, `bug`) |
| `c02-05` | `S2·05` | `Prácticas Agronómicas II` | `'prácticas agronómicas ii'` | `'Producción de Cultivos'` | Labores culturales en campo: siembra, podas iniciales, monitoreo de vigor y registros de parcela. | `/images/covers/c02-05.svg` (`#c6f28a`, `sprout`) |
| `c02-06` | `S2·06` | `Química Orgánica` | `'química orgánica'` | `'Ciencias Básicas'` | Compuestos del carbono, biomoléculas y bases químicas de agroquímicos y materia orgánica. | `/images/covers/c02-06.svg` (`#7ce8f5`, `flask`) |

**Existing 4-Topic Fallback Syllabi (`course-syllabus-data.js:163-319`):**
- `Anatomía y Morfología Vegetal` (lines 164–189): Meristemos/parénquima/sostén (cámbium e injertos); xilema y floema; raíz y tallo en monocotiledóneas vs. dicotiledóneas; hoja, estomas, flor y fruto.
- `Cálculo I` (lines 190–215): Límites/indeterminaciones `0/0`/continuidad; derivada y reglas (potencia, producto, cociente); regla de la cadena y trascendentes (`eˣ`, `ln x`, trigonométricas); optimización (máximos, mínimos, concavidad, dosis óptima `x* = b/(2c)`).
- `Comunicación Científica` (lines 216–241): Estructura IMRyD; búsqueda bibliográfica confiable (IICA, FAO, ICTA, SciELO, Google Scholar); normas de citación APA/IICA y prevención de plagio; diseño de tablas, gráficos y presentaciones técnicas orales.
- `Entomología General` (lines 242–267): Morfología externa/interna y aparatos bucales; metamorfosis (hemimetábola vs. holometábola); principales órdenes agrícolas en Guatemala (Lepidoptera, Coleoptera, Hemiptera, Diptera, Thysanoptera, Hymenoptera — *Dalbulus maidis*, broca, trips); insectos benéficos (depredadores, parasitoides, polinizadores).
- `Prácticas Agronómicas II` (lines 268–293): Establecimiento y manejo de granos básicos y hortalizas (raleo, aporque, limpia, tutorado); podas de formación, desbrote/deshije y manejo de dosel; monitoreo en "W" / cinco de oros e incidencia `%`; estimación de rendimiento (`qq/mz`) y registro de costos de parcela.
- `Química Orgánica` (lines 294–319): Átomo de carbono, hibridación e hidrocarburos; grupos funcionales (`−OH`, `−C=O`, `−COOH`, ésteres, `−NH₂`) y ácidos húmicos/CIC; polaridad, solubilidad y formulaciones agroquímicas (EC, WP, SC); biomoléculas (carbohidratos, lípidos, aminoácidos).

**Existing Semester 2 Materials Already Registered (Watch for Collisions!):**
- `course-curriculum-pack.js`:
  - `ext-icta-maiz-oriente` (`Prácticas Agronómicas II`, external ICTA PDF, line 6)
  - `cur-c02-anatomia` (`Anatomía y Morfología Vegetal`, 4-slide presentation, line 915 — **overridden in `media-enrichment.js:15` to `cur-c02-anatomia.pptx`**)
  - `cur-c02-calculo1` (`Cálculo I`, worked exercise, line 946)
  - `cur-c02-comunicacion` (`Comunicación Científica`, document, line 983 — **overridden in `media-enrichment.js:30` to `cur-c02-comunicacion.pdf`**)
  - `cur-c02-quimica-org` (`Química Orgánica`, 3-slide presentation, line 1010 — **overridden in `media-enrichment.js:16` to `cur-c02-quimica-org.pptx`**)
- `stem-sciences-pack.js`:
  - `stem-calc1-presentacion` (`Cálculo I`, 3-slide presentation, line 318 → `stem-calc1-presentacion.pptx`)
  - `stem-calc1-openstax` (`Cálculo I`, external OpenStax PDF, line 351)
  - `stem-calc1-video` (`Cálculo I`, YouTube video, line 375)
  - `stem-qo-video` (`Química Orgánica`, YouTube video, line 705)
- `seed-data.js`: `res-doc-muestreo-plagas` (`Entomología General`, line 470 — overridden in `media-enrichment.js:29` to `res-doc-muestreo-plagas.pdf`)
- `real-documents-pack.js`: `pdf-icta-picudo-frijol` (`Entomología General`, external ICTA PDF, line 248)
- Files currently in `public/materials/` for Semester 2: `cur-c02-anatomia.pptx`, `cur-c02-comunicacion.pdf`, `cur-c02-quimica-org.pptx`, `stem-calc1-presentacion.pptx`, `res-doc-muestreo-plagas.pdf`.

---

### 1.6 UI Coupling, Diagrams & Slide Viewer Constraints

1. **Hex-alpha concatenation on `accentHue` (`src/components/PensumExplorer.tsx:596-597`):**
   ```tsx
   borderLeftColor: activeDeepModule.accentHue,
   background: `linear-gradient(135deg, ${activeDeepModule.accentHue}14 0%, #fffdf8 70%)`
   ```
   `accentHue` **MUST be a 6-digit hex color** (e.g., `'#1f6b3e'`). Any `rgb(...)`, named color, or 3/8-digit hex will break the gradient CSS.
2. **Global flat `localStorage` key for `practiceChecks` (`src/components/PensumExplorer.tsx:149-164`):**
   Answers are persisted in a single `Record<string, number>` under `'agroestudiante_module_checks_v1'`. Every `practiceChecks[].id` MUST be globally unique across all courses. Recommended non-colliding prefixes for 2.º Semestre:
   - `ana` (`ana-m1..8`, `ana-m1-c1..2`, `ex-ana-1..8`)
   - `calc1` (`calc1-m1..8`, `calc1-m1-c1..2`, `ex-calc1-1..8`)
   - `com` (`com-m1..8`, `com-m1-c1..2`, `ex-com-1..8`)
   - `ent` (`ent-m1..8`, `ent-m1-c1..2`, `ex-ent-1..8`)
   - `pa2` (`pa2-m1..8`, `pa2-m1-c1..2`, `ex-pa2-1..8`)
   - `qo` (`qo-m1..8`, `qo-m1-c1..2`, `ex-qo-1..8`)
3. **Hardcoded UI copy (`src/components/PensumExplorer.tsx:823`):**
   `"Responde estas dos preguntas rápidas para marcar este módulo como dominado."` — confirms `practiceChecks.length` MUST be strictly **2** per module.
4. **Diagram wiring (`src/components/PensumExplorer.tsx:676-694` & `src/components/AgronomyDiagram.tsx:4-19`):**
   - `modDiagramMap` maps specific `ProgressiveModule.id` values to a `DiagramId`. Currently wired for S1 only (`alg-m7`, `alg-m8`, `bio-m4`, `dhp-m4`, `cad-m2`, `pa1-m2`, `pa1-m6`, `qi-m6`).
   - Existing `DiagramId` union has 15 values (`algebra_formulas`, `calculus_curves`, `physics_mechanics_fluids`, `chemistry_ph_solutions`, `statistics_distribution`, `human_dev_leadership`, `cad_coordinates_parcel`, `soil_profile`, `leaf_deficiencies`, `irrigation_balance`, `ipm_pyramid`, `agroforestry_system`, `experimental_blocks`, `machinery_management`, `plant_cell_osmosis`).
   - New Semester 2 diagrams (e.g., plant anatomy tissues/organs, insect morphology/metamorphosis, organic functional groups, IMRyD structure) must extend `DiagramId` and `pickDiagramId` in `AgronomyDiagram.tsx` and be uniquely mapped in `modDiagramMap` in `PensumExplorer.tsx` with zero repetition inside any course.
5. **SlideDeckViewer parsing (`src/components/SlideDeckViewer.tsx:19-71`):**
   - Auto-generates **Slide 1 (cover)** from `article.title` + `article.summary` and **Last Slide (closing)** automatically, and parses middle slides by splitting `article.body` on `/(?=DIAPOSITIVA\s+\d+\s*[—–-])/i`.
   - Therefore, a presentation article with **8 `DIAPOSITIVA 1..8 — ...` blocks** in `body` renders as **10 interactive slides** (`1 cover + 8 module slides + 1 closing`), matching the S1 title convention `'Presentación Completa (10 Diapositivas): ...'` and a 9-slide downloadable `.pptx` (1 cover + 8 module slides).
6. **Material URL & Firestore Rules nuance (`src/App.tsx:67-73, 1178`, `server.js:24-30`, `firestore.rules:5, 86-90`):**
   - `App.tsx:69-71` strips legacy `'https://agroestudiante-umg.cloud.run'` to `'/materials/...'`, and `App.tsx:1178` checks `resolvedHref.startsWith('/materials/') && resolvedHref.endsWith('.pdf')`.
   - `server.js` seeds `ALL_STARTER_RESOURCES` via Firebase Admin SDK (bypassing client Firestore rules) and applies `VERIFIED_MEDIA_URLS[item.id]` overrides from `media-enrichment.js`.
   - Therefore, **new Semester 2 pack entries** should use relative `resourceUrl: '/materials/<filename>.pptx'` / `'/materials/<filename>.pdf'` (which works natively in `resolveMaterialHref` and `isLocalPdf` while introducing **zero** `"umg"` strings), AND use fresh IDs (e.g., `cur-ana-presentacion`, `cur-ana-manual`, `stem-calc1-manual`, etc.) or update `media-enrichment.js` so old `VERIFIED_MEDIA_URLS` entries do not overwrite them. Also keep `title <= 140` chars, `summary <= 320` chars, `body <= 8000` chars (`firestore.rules:5`).

---

### 1.7 Build, Typecheck & Verification Toolchain (`package.json`, `tsconfig.json`, `vite.config.ts`)

- **Package manager / runtime:** Bun at `/usr/local/bun/bin/bun` + Node.js (`node --check`).
- **Scripts (`package.json:6-11`):**
  - `"dev": "vite"`
  - `"build": "vite build"` (outputs to `dist/`)
  - `"start": "node server.js"`
  - `"typecheck": "tsc --noEmit"`
- **TypeScript config (`tsconfig.json:1-16`):** `"strict": true`, `"target": "ES2022"`, `"moduleResolution": "bundler"`, `"noEmit": true`, `"jsx": "react-jsx"`, includes `["src", "firebase-applet-config.json"]`.
- **Existing automated tests:** None configured in `package.json` (no Jest/Vitest/Playwright config or `scripts/` directory). Verification is via `typecheck`, `vite build`, `node --check`, and custom audit scripts.
- **Baseline verification run (executed cleanly during this survey):**
  - Command: `/usr/local/bun/bin/bun run typecheck && /usr/local/bun/bin/bun run build && node --check server.js && node --check course-curriculum-pack.js && node --check stem-sciences-pack.js && node --check seed-data.js && node --check course-syllabus-data.js`
  - Result: **Exit code 0** (`tsc --noEmit` clean; `vite build` transformed 1,627 modules in 4.23s → `dist/assets/index-ChTA3RSD.js` 1,427.70 kB, `dist/assets/index-CMSAtlOx.css` 51.03 kB; all 5 `.js` server/data files passed `node --check`).
- **Banned-term baseline scan (`rg -ni 'UMG|Mariano Gálvez|Mariano Galvez|Flashcards|Flashka'`):**
  - Zero occurrences in `src/courses/*.ts` or `src/courseStudyBanks.ts` or `course-syllabus-data.js` or `seed-data.js`.
  - Pre-existing internal/legacy code-only occurrences (NOT user-visible text):
    - Legacy URL domain `'https://agroestudiante-umg.cloud.run/materials/...'` in `stem-sciences-pack.js`, `course-curriculum-pack.js`, `media-enrichment.js`, and its stripper in `src/App.tsx:69-70`.
    - Internal identifier/comment occurrences of `flashcards` / `Flashka` in `src/components/StudyStudio.tsx`, `src/studyEngine.ts`, `src/App.tsx:574`, `src/index.css:1819`.

---

## 2. Logic Chain

1. **Exact registry key coupling** (Obs. 1.2, 1.3, 1.5): `PensumExplorer.tsx:270, 1573` and `studyEngine.ts:629, 714` resolve courses via `course.name.toLowerCase()` against `DEEP_PROGRESSIVE_COURSES` and `COURSE_STUDY_BANKS`, where `course.name` comes directly from `seed-data.js:11-16`. Therefore, the 6 keys MUST match `'anatomía y morfología vegetal'`, `'cálculo i'`, `'comunicación científica'`, `'entomología general'`, `'prácticas agronómicas ii'`, and `'química orgánica'` character-for-character (including accents and lowercase Roman numerals).
2. **Quality target derivation** (Obs. 1.4): While early courses (`algebraCourse.ts`, `biologiaCourse.ts`) had severe `correctIndex` bias (`[9,13,2,0]` and `[1,17,6,0]`), the 4 later audited Semester 1 courses (`dhp`, `cad`, `pa1`, `qi`) all achieved exact `[4,4,4,4]` on `practiceChecks` and `[2,2,2,2]` on `approvalExam` (`[6,6,6,6]` total), with ~966–1,045 lines (~56–69 KB JSON / ~7,600–8,600 words) per file. Adopting `[4,4,4,4]` + `[2,2,2,2]` and the full field quotas directly satisfies `ORIGINAL_REQUEST.md` and matches the audited Semester 1 standard.
3. **Preventing silent bugs & collisions** (Obs. 1.3, 1.5, 1.6):
   - Because `'cálculo i'` already exists in `src/courseStudyBanks.ts:114-205`, adding a second `'cálculo i'` key would create a duplicate property error; it must be updated in place.
   - Because `PensumExplorer.tsx:597` appends `14` to `accentHue`, non-6-digit-hex colors would silently break header gradient styling.
   - Because `PensumExplorer.tsx:149-164` stores `practiceChecks` answers in a flat `localStorage` map, unique prefixes (`ana`, `calc1`, `com`, `ent`, `pa2`, `qo`) prevent cross-course state collisions.
   - Because `server.js:24-30` overrides `resourceUrl` using `VERIFIED_MEDIA_URLS[item.id]`, reusing IDs `cur-c02-anatomia`, `cur-c02-comunicacion`, or `cur-c02-quimica-org` without updating `media-enrichment.js` would silently point back to the old files/legacy URLs.
   - Because `SlideDeckViewer.tsx:30-57` parses `DIAPOSITIVA N — ...` headings and wraps them with auto-generated cover + closing slides, putting 8 module slide blocks in `body` produces the exact 10-slide interactive viewer experience.

---

## 3. Caveats

- Did **not** inspect the Python deck/PDF generator script at `/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/8342c680-9bdf-4d2b-bbb0-f39d4251a16e/scratch/generate_c5_c6_decks_pdfs.py` (outside primary codebase survey scope; should be read by whichever agent generates `.pptx`/`.pdf` materials).
- Did **not** inspect every individual SVG `<text>` bounding box inside `src/components/AgronomyDiagram.tsx` (lines 101–821); the diagram builder/auditor should inspect existing SVG viewBox conventions (`viewBox`, font sizes, margins) in `AgronomyDiagram.tsx` before adding new Semester 2 diagrams.
- Did **not** launch a live browser/dev server during this static survey; runtime rendering and mobile 0px overflow remain to be verified after implementation.
- Note that `vite build` currently emits a bundle-size warning (`index-*.js` is 1,427.70 kB before adding 6 new courses; adding ~420 KB of course data will bring it near ~1.85 MB unless code-split, though it builds cleanly with exit 0).

---

## 4. Conclusion

The codebase is clean, strictly typed (`tsc --noEmit` passes), builds cleanly (`vite build` exit 0), and has a well-defined, uniform schema for adding all 6 courses of the **2.º Semestre**.

### Authoritative Specification Checklist for 2.º Semestre Builders
1. **Six new course files** in `src/courses/`:
   - `anatomiaVegetalCourse.ts` → `export const ANATOMIA_VEGETAL_COURSE: DeepProgressiveCourse` (prefix `ana`, key `'anatomía y morfología vegetal'`)
   - `calculo1Course.ts` → `export const CALCULO_1_COURSE: DeepProgressiveCourse` (prefix `calc1`, key `'cálculo i'`)
   - `comunicacionCientificaCourse.ts` → `export const COMUNICACION_CIENTIFICA_COURSE: DeepProgressiveCourse` (prefix `com`, key `'comunicación científica'`)
   - `entomologiaGeneralCourse.ts` → `export const ENTOMOLOGIA_GENERAL_COURSE: DeepProgressiveCourse` (prefix `ent`, key `'entomología general'`)
   - `practicasAgronomicas2Course.ts` → `export const PRACTICAS_AGRONOMICAS_2_COURSE: DeepProgressiveCourse` (prefix `pa2`, key `'prácticas agronómicas ii'`)
   - `quimicaOrganicaCourse.ts` → `export const QUIMICA_ORGANICA_COURSE: DeepProgressiveCourse` (prefix `qo`, key `'química orgánica'`)
2. **Per-course structural targets (matching audited S1 benchmark):**
   - `estimatedHours`: `'8 módulos · ~2.5 h'`
   - `modules`: 8 modules, `number: 1..8`, levels strictly `Desde Cero` → `Introducción` → `Fundamentos` → `Intermedio` → `Aplicado` → `Avanzado` → `Profundización` → `Dominio`.
   - `accentHue`: valid 6-digit hex color (`#rrggbb`) on every module.
   - `readingTime`: `'18 min'`–`'24 min'`.
   - Per module: `objectives` (3), `fieldHook` (~230–310 chars, Guatemalan agronomy), `keyTerms` (4), `sections` (2–3, at least 1 with `highlight`, 1–2 paragraphs each ~280–320 chars), `referenceTable` (3–4 cols × 4–6 rows), `formulas` (2–3), `workedExamples` (2–3 across `Básico` / `Intermedio` / `Aplicado al Campo`, 2–5 steps each), `commonMistakes` (2), `agronomyConnection` (~120–170 chars), `masteryChecklist` (3), `practiceChecks` (exactly 2, 4 options each, unique IDs `<prefix>-m<1..8>-c<1..2>`).
   - `approvalExam`: 8 questions (`ex-<prefix>-1..8`), 4 options each, `courseName` matching exact Title-Case pensum name.
   - **Exact MCQ balance per course:** `practiceChecks` `correctIndex` distribution `[4, 4, 4, 4]`, `approvalExam` `[2, 2, 2, 2]`, combined `[6, 6, 6, 6]`.
3. **Registries & Integration:**
   - Register all 6 in `src/progressiveCourses.ts` (`DEEP_PROGRESSIVE_COURSES`).
   - Add 5 new banks + refine/balance existing `'cálculo i'` bank in `src/courseStudyBanks.ts` (aim for 5–6 cards, 4 balanced quiz questions `[1,1,1,1]`, 4–5 formulas, 3–4 summary points per course).
   - Add Semester 2 technical SVG diagrams to `src/components/AgronomyDiagram.tsx` and wire unique `modDiagramMap` mappings in `src/components/PensumExplorer.tsx`.
   - Generate 6 `.pptx` (9 slides) + 6 `.pdf` (4 pages) files in `public/materials/` and register in `course-curriculum-pack.js` / `stem-sciences-pack.js` using relative `/materials/...` URLs (zero `"umg"` strings), 8 `DIAPOSITIVA 1..8 —` blocks in presentation `body`, and non-colliding IDs (or synced `media-enrichment.js`).
   - Keep zero occurrences of `"UMG"`, `"Mariano Gálvez"`, `"Flashcards"`, or `"Flashka"` in any new visible text, UI copy, or PDF/PPTX metadata.

---

## 5. Verification Method

Any receiving agent or auditor can independently verify every finding in this report with:

1. **Inspect core schemas & pensum:**
   - `src/progressiveCourses.ts:1-99`
   - `src/courseStudyBanks.ts:1-789` (specifically `'cálculo i'` at lines `114-205`)
   - `src/types.ts:30-108`
   - `seed-data.js:10-16` and `src/courseVisuals.ts:60-66, 140-145`
   - `course-syllabus-data.js:163-319`
   - `src/components/PensumExplorer.tsx:149-164, 268-285, 596-597, 676-694, 823`
   - `src/App.tsx:67-73, 1176-1178` and `media-enrichment.js:1-37`
2. **Re-run structural & MCQ balance audit via Bun:**
   ```bash
   /usr/local/bun/bin/bun -e '
   import { DEEP_PROGRESSIVE_COURSES } from "./src/progressiveCourses.ts";
   for (const [k, c] of Object.entries(DEEP_PROGRESSIVE_COURSES)) {
     const cd = [0,0,0,0], ed = [0,0,0,0];
     c.modules.forEach(m => m.practiceChecks.forEach(q => cd[q.correctIndex]++));
     c.approvalExam.forEach(q => ed[q.correctIndex]++);
     console.log(k, "mods:", c.modules.length, "checks:", cd, "exam:", ed);
   }'
   ```
3. **Re-run full build, typecheck, and syntax verification:**
   ```bash
   /usr/local/bun/bin/bun run typecheck && /usr/local/bun/bin/bun run build && node --check server.js && node --check course-curriculum-pack.js && node --check stem-sciences-pack.js && node --check seed-data.js && node --check course-syllabus-data.js
   ```
4. **Re-run banned-term check on all course & bank files:**
   ```bash
   rg -ni 'UMG|Mariano Gálvez|Mariano Galvez|Flashcards|Flashka' src/courses/ src/courseStudyBanks.ts
   ```
   (Expected: 0 matches.)
5. **Invalidation conditions:** Any edit to `DeepProgressiveCourse` / `ProgressiveModule` in `src/progressiveCourses.ts`, renaming of 2.º Semestre courses in `seed-data.js`, or changes to `resolveMaterialHref` in `src/App.tsx` would require re-verifying the affected sections above.
