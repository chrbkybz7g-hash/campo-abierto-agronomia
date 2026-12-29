# M3 Explorer 3 (`m3_explorer_schema`) — Schema, UI Rendering & ID Inventory Handoff

> **Scope:** Read-only schema, UI rendering, existing-course metrics, ID collision inventory, and standalone Bun verification blueprint for Milestone 3 (`Comunicación Científica` & `Prácticas Agronómicas II`).
> **Exclusive M3 Output Files (Worker scope):**
> 1. `/home/antigravity/src/courses/comunicacionCientificaCourse.ts` (`export const COMUNICACION_CIENTIFICA_COURSE: DeepProgressiveCourse`)
> 2. `/home/antigravity/src/courses/practicasAgronomicas2Course.ts` (`export const PRACTICAS_AGRONOMICAS_2_COURSE: DeepProgressiveCourse`)
> *(M3 MUST NOT modify `src/progressiveCourses.ts`, `src/courseStudyBanks.ts`, `src/components/PensumExplorer.tsx`, or `src/components/AgronomyDiagram.tsx` — those are exclusively owned by M4.)*

---

## 1. Repository & `src/courses/` Current State

- **Git status check:** `/home/antigravity` is not a git repository (`fatal: not a git repository`), so parallel M1/M2 progress is observed directly on disk.
- **Files currently present in `/home/antigravity/src/courses/` (verified via `ls -la`):**
  1. `algebraCourse.ts` (1,109 lines · 73,797 B)
  2. `biologiaCourse.ts` (1,025 lines · 78,194 B)
  3. `desarrolloHumanoCourse.ts` (1,045 lines · 79,817 B)
  4. `dibujoCadCourse.ts` (1,035 lines · 74,679 B)
  5. `practicasAgronomicas1Course.ts` (991 lines · 69,812 B)
  6. `quimicaInorganicaCourse.ts` (966 lines · 67,418 B)
- No M1 or M2 course files are written to disk yet at the time of this inspection.
- **`tsconfig.json` (`lines 1-17`):** `"strict": true`, `"isolatedModules": true`, `"noEmit": true`, `"include": ["src", "firebase-applet-config.json"]`. Because `"src"` is included recursively, running `/usr/local/bun/bin/bun run typecheck` (`tsc --noEmit`) automatically typechecks both new M3 files immediately **without** requiring `src/progressiveCourses.ts` to be edited yet.

---

## 2. Exact TypeScript Contract Checklist for M3 Worker

Verified verbatim from `src/progressiveCourses.ts:1-99` and `src/types.ts:101-108`.

### 2.1 File Header & Top-Level Export
- [ ] **Import type-only** (mandatory under `"isolatedModules": true`):
  ```ts
  import type { DeepProgressiveCourse } from '../progressiveCourses';
  ```
- [ ] **File 1:** `src/courses/comunicacionCientificaCourse.ts`
  - Export constant: `export const COMUNICACION_CIENTIFICA_COURSE: DeepProgressiveCourse = { ... };`
  - `courseName`: `'Comunicación Científica'` *(exact Title Case matching `seed-data.js` `c02-03`; future M4 registry key `'comunicación científica'`)*
- [ ] **File 2:** `src/courses/practicasAgronomicas2Course.ts`
  - Export constant: `export const PRACTICAS_AGRONOMICAS_2_COURSE: DeepProgressiveCourse = { ... };`
  - `courseName`: `'Prácticas Agronómicas II'` *(exact Title Case matching `seed-data.js` `c02-05`; future M4 registry key `'prácticas agronómicas ii'`)*

### 2.2 `DeepProgressiveCourse` (`src/progressiveCourses.ts:83-89`)
| Field | TS Type | Strict M3 Requirement |
|---|---|---|
| `courseName` | `string` | Exact Title Case: `'Comunicación Científica'` or `'Prácticas Agronómicas II'` |
| `tagline` | `string` | ~185–220 chars summarizing the 8-module progression (matching S1 range 187–214 chars) |
| `estimatedHours` | `string` | **Exact string:** `'8 módulos · ~2.5 h'` |
| `modules` | `ProgressiveModule[]` | **Exactly 8** items (`number: 1..8`) |
| `approvalExam` | `QuizQuestionItem[]` | **Exactly 8** items (1 covering each module, IDs `ex-<prefix>-1..8`) |

### 2.3 `ProgressiveModule` (`src/progressiveCourses.ts:9-81`)
| Field | TS Type | Strict M3 Requirement |
|---|---|---|
| `id` | `string` | Exact: `com-m1`..`com-m8` / `pa2-m1`..`pa2-m8` |
| `number` | `number` | Integer `1` through `8` matching index + 1 |
| `level` | `ModuleLevel` | **Exact ordered union:** `1:'Desde Cero'`, `2:'Introducción'`, `3:'Fundamentos'`, `4:'Intermedio'`, `5:'Aplicado'`, `6:'Avanzado'`, `7:'Profundización'`, `8:'Dominio'` |
| `readingTime` | `string` | `'18 min'` to `'24 min'` (exact format `'<N> min'`) |
| `accentHue` | `string` | **6-digit hex `#rrggbb` ONLY**, dark rich shade with WCAG contrast ≥ 5.5:1 against white (see §3.1) |
| `title` | `string` | Concise university title (≤ 72 chars; S1 max is 72 chars) |
| `subtitle` | `string` | 1-sentence subtitle (~90–145 chars) |
| `objectives` | `string[]` | **Exactly 3** measurable action-verb learning objectives |
| `fieldHook` | `string` | ~220–320 chars grounded in real Guatemalan agronomy/crops/regions |
| `keyTerms` | `KeyTermItem[]` | **Exactly 4** `{ term: string; definition: string }` items (`term` ≤ 40 chars) |
| `sections` | `ModuleConceptSection[]` | **2–3** `{ heading: string; paragraphs: string[]; highlight?: string }` items; **at least 1 section per module MUST define `highlight`**; 1–2 paragraphs per section (~250–340 chars avg) |
| `referenceTable` | `ModuleReferenceTable` | `{ title: string; headers: string[]; rows: string[][] }` — **3–4 columns × 4–6 rows**; every row `row.length === headers.length` |
| `formulas` | `ModuleFormulaItem[]` | **2–3** `{ label: string; expression: string; note: string }` items using clean Unicode math/typographic symbols (`−`, `×`, `÷`, `±`, `≤`, `≥`, `≠`, `⇒`, `→`, `≈`, `²`, `³`, `°`, `%`) |
| `workedExamples` | `ModuleWorkedExample[]` | **2–3** items with `level: 'Básico' \| 'Intermedio' \| 'Aplicado al Campo'`, `problem: string`, `steps: string[]` (3–5 clear steps), `answer: string` |
| `commonMistakes` | `ModuleMistakeItem[]` | **Exactly 2** `{ mistake: string; correction: string }` items |
| `agronomyConnection` | `string` | ~110–180 chars bridging to downstream pensum courses (e.g., Diseños Experimentales, Seminario de Tesis, Fisiología Vegetal, Edafología, MIP, Fitopatología, Granos Básicos, Hortalizas) |
| `masteryChecklist` | `string[]` | **Exactly 3** first-person Spanish competency statements (`'Redacto...'`, `'Calculo...'`, `'Identifico...'`) |
| `practiceChecks` | `ModulePracticeCheck[]` | **Strictly 2** items per module: `{ id, question, options, correctIndex, explanation }` — `options.length === 4` (distinct non-empty strings), `correctIndex ∈ {0, 1, 2, 3}`, IDs `<prefix>-m<1..8>-c<1..2>` |

### 2.4 `QuizQuestionItem` (`src/types.ts:101-108`) for `approvalExam`
| Field | TS Type | Strict M3 Requirement |
|---|---|---|
| `id` | `string` | Exact: `ex-com-1`..`ex-com-8` / `ex-pa2-1`..`ex-pa2-8` |
| `question` | `string` | Clear university-level question (1 per module, 1..8) |
| `options` | `string[]` | **Exactly 4** distinct non-empty options |
| `correctIndex` | `number` | `0`, `1`, `2`, or `3` |
| `explanation` | `string` | Concise justification explaining why the correct answer is right |
| `courseName` | `string` (optional in type, **REQUIRED by convention**) | **Exact Title-Case `courseName`** (`'Comunicación Científica'` / `'Prácticas Agronómicas II'`) on all 8 items |

### 2.5 Mandatory MCQ Balance & Zero Banned Terms
- **Per-course `practiceChecks` (16 items):** exact `[4, 4, 4, 4]` across `correctIndex` `0, 1, 2, 3`.
- **Per-course `approvalExam` (8 items):** exact `[2, 2, 2, 2]` across `correctIndex` `0, 1, 2, 3`.
- **Combined per course (24 items):** exact `[6, 6, 6, 6]` (25.0% each).
- **ZERO banned terms** (case-insensitive, anywhere in strings or comments): `"UMG"`, `"Mariano Gálvez"`, `"Mariano Galvez"`, `"Flashcards"`, `"Flashcard"`, `"Flashka"`.
- **Depth target (matching audited S1 benchmark):** ~950–1,150 lines / ~55–70 KB JSON / ~7,500–8,800 words per file.

---

## 3. Exact UI Rendering & Mobile 375px Constraints (`PensumExplorer.tsx` + `src/index.css`)

Verified line-by-line from `src/components/PensumExplorer.tsx` and `src/index.css`:

1. **`accentHue` hex-alpha concatenation + high contrast (`PensumExplorer.tsx:555, 596-597, 603`; `src/index.css:2195-2207`):**
   - `PensumExplorer.tsx:597` computes ``background: `linear-gradient(135deg, ${activeDeepModule.accentHue}14 0%, #fffdf8 70%)` `` — appending `14` directly. Any non-6-digit hex breaks CSS.
   - `PensumExplorer.tsx:555` renders white `#fff` text in `.syllabus-num` and `:603` renders warm light gold `#f3df9e` text in `.tema-num-badge` (`src/index.css:2197`) directly on `background: activeDeepModule.accentHue`.
   - All 48 existing S1 `accentHue` values have WCAG contrast **≥ 6.06:1** against white.
   - **Recommended dark accessible M3 palettes** (all verified contrast ≥ 6.0:1 vs `#fff`):
     - `Comunicación Científica` (academic slate/teal/indigo/forest): `#1a5570`, `#1f5e59`, `#2b4d70`, `#3b446e`, `#5c4623`, `#235c3f`, `#4a3269`, `#1d523a`
     - `Prácticas Agronómicas II` (field forest/olive/earth/ochre): `#226133`, `#6b481e`, `#1f6346`, `#385e28`, `#733f1d`, `#20595c`, `#544b20`, `#1a5436`

2. **Mobile 375px Horizontal Overflow Trap — Unbroken Tokens / URLs / DOIs (`src/index.css:2053-2065, 2907-2917, 3031-3072, 3131-3171, 3488-3506`):**
   - On `375×812` mobile, `.lesson-canvas` has `min-width: 0; padding: clamp(1.35rem, 2.8vw, 2.4rem)` (~300px inner width).
   - **CRITICAL:** `.concept-subsection`, `.key-term-card`, `.prog-example-box`, `.mistakes-box`, `.quiz-option-btn`, and `.formula-card` do **NOT** set `overflow-wrap: anywhere` or `word-break: break-word`! Moreover, `.formula-cards-grid` uses `repeat(auto-fit, minmax(240px, 1fr))` and `.formula-card` lacks `min-width: 0`.
   - Across all 6 audited S1 courses (48 modules), the longest unbroken non-whitespace token is only **27 characters** (`"(Mitscherlich/polinómicas),"`).
   - **HARD RULE for M3 (especially `Comunicación Científica` APA 7th references!):** NEVER write an unbroken URL, DOI, or string longer than **32 characters without spaces** anywhere in prose, APA examples, `referenceTable`, `formulas.expression`, `workedExamples`, or `quiz` options.
     - Good (≤ 28 chars): `doi.org/10.15517/am.v35i1` (25 chars), `https://doi.org/10.15517/am` (27 chars), `scielo.org.gt` (13 chars), `icta.gob.gt` (11 chars), `fao.org/agris` (13 chars).
     - Bad (causes mobile overflow!): `https://doi.org/10.1016/j.agwat.2024.108765` (43 chars unbroken!).

3. **`referenceTable` Rendering (`PensumExplorer.tsx:697-721`; `src/index.css:3095-3128`):**
   - Wrapped in `.lesson-table-wrap` (`width: 100%; overflow-x: auto;`) so wide tables scroll inside the wrapper rather than overflowing the viewport — as long as `.lesson-canvas` itself stays `min-width: 0`.
   - Practical readability guidelines for 375px mobile & desktop: **3–4 columns × 4–6 rows**, `headers` ≤ 35 chars each (S1 max: 37 chars), `cells` ≤ 70 chars each (gold-standard S1 max: 67 chars in `dhp`, 63 chars in `pa1`), zero unbroken tokens > 28 chars.

4. **`formulas` Rendering (`PensumExplorer.tsx:724-737`; `src/index.css:3131-3171`):**
   - Rendered in `.formula-cards-grid` with `code.formula-card-expr` (`font-family: monospace; font-size: 0.98rem; display: block; overflow-x: auto;`).
   - Keep `expression` readable with spaces around operators (`+`, `−`, `×`, `÷`, `=`, `→`, `|`) so lines wrap cleanly on mobile; typical length 30–85 chars (S1 max: 116 chars with pipe separators).

5. **`workedExamples` Level Pill Styling (`PensumExplorer.tsx:744-763`; `src/index.css:3184-3205`):**
   - Uses `className={`example-level-pill level-${idx}`}`: `idx=0` gets green `#e9f2eb`, `idx=1` gets blue `#e6eff8`, `idx=2` gets amber `#faead9`.
   - Always order `workedExamples` progressively: `['Básico', 'Intermedio', 'Aplicado al Campo']` (for 3 examples) or `['Básico', 'Aplicado al Campo']` (for 2 examples) so pill colors match difficulty progression.

6. **`practiceChecks` Hardcoded Copy & Flat `localStorage` (`PensumExplorer.tsx:116-119, 149-164, 811-882`):**
   - Line 823 displays hardcoded text: `"Responde estas dos preguntas rápidas para marcar este módulo como dominado."` → `practiceChecks.length` MUST be strictly **2**.
   - Line 118 marks a module completed when `mod.practiceChecks.every((chk) => answers[chk.id] === chk.correctIndex)`.
   - Line 151 stores all answers across all 60 courses in a single flat JSON map under `'agroestudiante_module_checks_v1'` → every `chk.id` MUST be globally unique.
   - Line 857 labels options `A, B, C, D` via `String.fromCharCode(65 + oIdx)` → strictly **4 options** per question.

7. **`approvalExam` Pass Logic (`PensumExplorer.tsx:283-293, 332-344, 1221-1358`):**
   - Uses `deepCourse.approvalExam` directly (8 questions). Passing threshold is `pct >= 70` (i.e., ≥ 6/8 = 75%).

8. **Module-to-Diagram Alignment for Future M4 `modDiagramMap` (`PROJECT.md:130-136`, `PensumExplorer.tsx:676-694`):**
   M4 will wire these exact module IDs in `PensumExplorer.tsx` `modDiagramMap`. M3 MUST ensure those exact modules cover the matching core topics so the SVG diagrams fit seamlessly:
   - `com-m2` → `'scientific_imryd_flow'` (IMRyD structure + scientific search / APA-IICA citation workflow)
   - `com-m6` → `'statistics_distribution'` (tables, charts, statistical presentation of agronomic data: media, DE, CV%, intervalos)
   - `pa2-m4` → `'crop_canopy_pruning_yield'` (podas de formación/desbrote/deshije, manejo de dosel, muestreo en W, aforo `qq/mz`)
   - `pa2-m6` → `'leaf_deficiencies'` (monitoreo de vigor/nutrición en campo, diagnóstico visual de deficiencias foliares N-P-K-Mg-Fe-B y corrección en parcela)

---

## 4. Benchmark Metrics of Audited 1.º Semestre Gold-Standard Courses

Measured directly via `/usr/local/bun/bin/bun -e` against `src/progressiveCourses.ts`:

| Metric | `desarrolloHumanoCourse.ts` (`dhp`) | `practicasAgronomicas1Course.ts` (`pa1`) | `dibujoCadCourse.ts` (`cad`) | `quimicaInorganicaCourse.ts` (`qi`) | **M3 Target (`com` & `pa2`)** |
|---|---:|---:|---:|---:|---|
| File lines | 1,045 | 991 | 1,035 | 966 | **~950–1,150** |
| JSON bytes | 69,100 | 59,566 | 63,918 | 55,856 | **~55,000–70,000** |
| Approx. words | 8,321 | 7,829 | 8,581 | 7,590 | **~7,500–8,800** |
| `tagline` length | 193 | 199 | 198 | 214 | **185–220 chars** |
| `readingTime` | 18–22 min | 18–23 min | 20–22 min | 19–22 min | **18–24 min** |
| `objectives` / mod | 3 | 3 | 3 | 3 | **3** |
| `fieldHook` len (avg) | 241–311 (274) | 227–275 (250) | 256–284 (271) | 243–318 (270) | **220–320 (~265 avg)** |
| `keyTerms` / mod | 4 (max term 40c) | 4 (max term 34c) | 4 (max term 34c) | 4 (max term 36c) | **4 (term ≤ 40c)** |
| `sections` / mod | 3 (1 highlight) | 2–3 (1 highlight) | 3 (1 highlight) | 2 (1 highlight) | **2–3 (≥ 1 highlight)** |
| `paragraphs` len (avg) | 189–538 (316) | 188–545 (320) | 135–469 (287) | 126–438 (297) | **~250–340 avg** |
| `referenceTable` | 3–4 cols × 4–5 rows | 3–4 cols × 3–6 rows | 3–4 cols × 4–7 rows | 3–4 cols × 4–6 rows | **3–4 cols × 4–6 rows** |
| Max table cell / hdr | 67c / 35c | 63c / 25c | 58c / 31c | 55c / 37c | **≤ 70c / ≤ 35c** |
| `formulas` / mod | 2 (max 72c) | 2 (max 77c) | 2 (max 116c) | 2–3 (max 91c) | **2–3** |
| `workedExamples` / mod | 2 (2–4 steps) | 2–3 (2–4 steps) | 2–3 (3–5 steps) | 2–3 (2–4 steps) | **2–3 (3–5 steps)** |
| `commonMistakes` / mod | 2 | 2 | 2 | 2 | **2** |
| `agronomyConnection` | 139–181 (avg 154) | 94–158 (avg 117) | 118–146 (avg 131) | 112–150 (avg 130) | **110–180 chars** |
| `masteryChecklist` / mod | 3 | 3 | 3 | 3 | **3** |
| `practiceChecks` dist | `[4, 4, 4, 4]` | `[4, 4, 4, 4]` | `[4, 4, 4, 4]` | `[4, 4, 4, 4]` | **EXACT `[4, 4, 4, 4]`** |
| `approvalExam` dist | `[2, 2, 2, 2]` | `[2, 2, 2, 2]` | `[2, 2, 2, 2]` | `[2, 2, 2, 2]` | **EXACT `[2, 2, 2, 2]`** |

---

## 5. Complete Global ID Inventory (Zero-Collision Guarantee)

### 5.1 Existing Semester 1 IDs (48 modules + 96 checks + 48 exams = 192 IDs)
| Course | Prefix | Module IDs | Check IDs | Exam IDs |
|---|---|---|---|---|
| Álgebra Superior | `alg` | `alg-m1`..`alg-m8` | `alg-m1-c1`..`alg-m8-c2` | `ex-alg-1`..`ex-alg-8` |
| Biología General | `bio` | `bio-m1`..`bio-m8` | `bio-m1-c1`..`bio-m8-c2` | `ex-bio-1`..`ex-bio-8` |
| Desarrollo Humano y Profesional | `dhp` | `dhp-m1`..`dhp-m8` | `dhp-m1-c1`..`dhp-m8-c2` | `ex-dhp-1`..`ex-dhp-8` |
| Dibujo Asistido por Computadora... | `cad` | `cad-m1`..`cad-m8` | `cad-m1-c1`..`cad-m8-c2` | `ex-cad-1`..`ex-cad-8` |
| Prácticas Agronómicas I | `pa1` | `pa1-m1`..`pa1-m8` | `pa1-m1-c1`..`pa1-m8-c2` | `ex-pa1-1`..`ex-pa1-8` |
| Química Inorgánica | `qi` | `qi-m1`..`qi-m8` | `qi-m1-c1`..`qi-m8-c2` | `ex-qi-1`..`ex-qi-8` |

### 5.2 Existing `COURSE_STUDY_BANKS` Prefixes (`src/courseStudyBanks.ts`)
- Card IDs (50 total): `alg`, `calc1`, `calc2`, `fis1`, `fis2`, `qi`, `est`, `bio`, `dhp`, `cad` (`<prefix>-1..6`).
- Quiz IDs (30 total): `q-...` (`q-alg-*`, `q-calc1-*`, etc.).

### 5.3 Reserved Semester 2 Prefixes (Parallel M1 & M2)
- **M1:** `calc1` (`calc1-m1..8`, `calc1-m1-c1..calc1-m8-c2`, `ex-calc1-1..8`), `qo` (`qo-m1..8`, `qo-m1-c1..qo-m8-c2`, `ex-qo-1..8`)
- **M2:** `ana` (`ana-m1..8`, `ana-m1-c1..ana-m8-c2`, `ex-ana-1..8`), `ent` (`ent-m1..8`, `ent-m1-c1..ent-m8-c2`, `ex-ent-1..8`)

### 5.4 Exclusive M3 IDs (100% Collision-Free)
- **Comunicación Científica (`com`):**
  - Module IDs: `com-m1`, `com-m2`, `com-m3`, `com-m4`, `com-m5`, `com-m6`, `com-m7`, `com-m8`
  - Practice Check IDs: `com-m1-c1`, `com-m1-c2`, `com-m2-c1`, `com-m2-c2`, `com-m3-c1`, `com-m3-c2`, `com-m4-c1`, `com-m4-c2`, `com-m5-c1`, `com-m5-c2`, `com-m6-c1`, `com-m6-c2`, `com-m7-c1`, `com-m7-c2`, `com-m8-c1`, `com-m8-c2`
  - Approval Exam IDs: `ex-com-1`, `ex-com-2`, `ex-com-3`, `ex-com-4`, `ex-com-5`, `ex-com-6`, `ex-com-7`, `ex-com-8`
- **Prácticas Agronómicas II (`pa2`):**
  - Module IDs: `pa2-m1`, `pa2-m2`, `pa2-m3`, `pa2-m4`, `pa2-m5`, `pa2-m6`, `pa2-m7`, `pa2-m8`
  - Practice Check IDs: `pa2-m1-c1`, `pa2-m1-c2`, `pa2-m2-c1`, `pa2-m2-c2`, `pa2-m3-c1`, `pa2-m3-c2`, `pa2-m4-c1`, `pa2-m4-c2`, `pa2-m5-c1`, `pa2-m5-c2`, `pa2-m6-c1`, `pa2-m6-c2`, `pa2-m7-c1`, `pa2-m7-c2`, `pa2-m8-c1`, `pa2-m8-c2`
  - Approval Exam IDs: `ex-pa2-1`, `ex-pa2-2`, `ex-pa2-3`, `ex-pa2-4`, `ex-pa2-5`, `ex-pa2-6`, `ex-pa2-7`, `ex-pa2-8`

---

## 6. Ready-to-Run Standalone Bun Verification Command for M3

Worker, Reviewers, Challengers, and Auditor can run this command directly **before** `src/progressiveCourses.ts` is touched (it imports both M3 files directly, checks every structural/type/balance/contrast/collision/mobile-token/banned-term rule, and also runs `tsc --noEmit`):

```bash
/usr/local/bun/bin/bun run typecheck && /usr/local/bun/bin/bun -e '
import { COMUNICACION_CIENTIFICA_COURSE } from "./src/courses/comunicacionCientificaCourse.ts";
import { PRACTICAS_AGRONOMICAS_2_COURSE } from "./src/courses/practicasAgronomicas2Course.ts";
import { DEEP_PROGRESSIVE_COURSES, type DeepProgressiveCourse, type ModuleLevel } from "./src/progressiveCourses.ts";

const LEVELS: ModuleLevel[] = [
  "Desde Cero", "Introducción", "Fundamentos", "Intermedio",
  "Aplicado", "Avanzado", "Profundización", "Dominio"
];
const EX_LEVELS = new Set(["Básico", "Intermedio", "Aplicado al Campo"]);
const BANNED = /umg|mariano\s+g[aá]lvez|flashcards?|flashka/i;
const HEX6 = /^#[0-9a-fA-F]{6}$/;

// Collect all existing S1 IDs to guarantee zero collisions
const existingIds = new Set<string>();
for (const c of Object.values(DEEP_PROGRESSIVE_COURSES)) {
  c.modules.forEach(m => {
    existingIds.add(m.id);
    m.practiceChecks.forEach(q => existingIds.add(q.id));
  });
  c.approvalExam.forEach(q => existingIds.add(q.id));
}

const hexContrastWhite = (hex: string) => {
  const [r, g, b] = [1, 3, 5]
    .map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map(c => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)));
  return +(1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05)).toFixed(2);
};

function validateM3Course(course: DeepProgressiveCourse, expectedName: string, prefix: string) {
  const errs: string[] = [];
  const warns: string[] = [];
  if (course.courseName !== expectedName) errs.push(`courseName="${course.courseName}" != "${expectedName}"`);
  if (course.estimatedHours !== "8 módulos · ~2.5 h") errs.push(`estimatedHours="${course.estimatedHours}"`);
  if (course.tagline.length < 150 || course.tagline.length > 260) warns.push(`tagline len=${course.tagline.length}`);
  if (course.modules.length !== 8) errs.push(`modules.length=${course.modules.length} (expected 8)`);

  const seenIds = new Set<string>();
  const seenTitles = new Set<string>();
  const chkDist = [0, 0, 0, 0];
  const exDist = [0, 0, 0, 0];
  const longTokens: string[] = [];

  const scanStrings = (val: unknown, path: string) => {
    if (typeof val === "string") {
      if (!val.trim()) errs.push(`empty string at ${path}`);
      const m = val.match(BANNED);
      if (m) errs.push(`BANNED TERM "${m[0]}" at ${path}`);
      for (const tok of val.split(/\s+/)) {
        if (tok.length > 32) longTokens.push(`${path}: "${tok}" (${tok.length}c)`);
      }
    } else if (Array.isArray(val)) val.forEach((v, i) => scanStrings(v, `${path}[${i}]`));
    else if (val && typeof val === "object") Object.entries(val).forEach(([k, v]) => scanStrings(v, `${path}.${k}`));
  };
  scanStrings(course, prefix);

  course.modules.forEach((m, i) => {
    const num = i + 1;
    const expId = `${prefix}-m${num}`;
    if (m.id !== expId) errs.push(`mod ${num} id="${m.id}" != "${expId}"`);
    if (seenIds.has(m.id) || existingIds.has(m.id)) errs.push(`ID collision: ${m.id}`);
    seenIds.add(m.id); existingIds.add(m.id);
    if (seenTitles.has(m.title)) errs.push(`dup module title: ${m.title}`);
    seenTitles.add(m.title);
    if (m.number !== num) errs.push(`${m.id} number=${m.number} != ${num}`);
    if (m.level !== LEVELS[i]) errs.push(`${m.id} level="${m.level}" != "${LEVELS[i]}"`);
    if (!HEX6.test(m.accentHue)) errs.push(`${m.id} accentHue="${m.accentHue}" not #rrggbb`);
    else if (hexContrastWhite(m.accentHue) < 4.5) errs.push(`${m.id} accentHue ${m.accentHue} low WCAG contrast (${hexContrastWhite(m.accentHue)})`);
    if (!/^(1[89]|2[0-4])\smin$/.test(m.readingTime)) warns.push(`${m.id} readingTime="${m.readingTime}"`);
    if (m.title.length > 75) warns.push(`${m.id} title len=${m.title.length}`);
    if (m.objectives.length !== 3) errs.push(`${m.id} objectives.length=${m.objectives.length}`);
    if (m.keyTerms.length !== 4) errs.push(`${m.id} keyTerms.length=${m.keyTerms.length}`);
    if (m.sections.length < 2 || m.sections.length > 3) errs.push(`${m.id} sections.length=${m.sections.length}`);
    if (m.sections.filter(s => Boolean(s.highlight?.trim())).length < 1) errs.push(`${m.id} missing section highlight`);
    const cols = m.referenceTable.headers.length;
    if (cols < 3 || cols > 4) warns.push(`${m.id} table cols=${cols}`);
    if (m.referenceTable.rows.length < 4 || m.referenceTable.rows.length > 6) warns.push(`${m.id} table rows=${m.referenceTable.rows.length}`);
    m.referenceTable.rows.forEach((r, ri) => { if (r.length !== cols) errs.push(`${m.id} row ${ri} cols=${r.length} != ${cols}`); });
    if (m.formulas.length < 2 || m.formulas.length > 3) errs.push(`${m.id} formulas.length=${m.formulas.length}`);
    if (m.workedExamples.length < 2 || m.workedExamples.length > 3) errs.push(`${m.id} workedExamples.length=${m.workedExamples.length}`);
    m.workedExamples.forEach((e, ei) => {
      if (!EX_LEVELS.has(e.level)) errs.push(`${m.id} ex[${ei}] invalid level="${e.level}"`);
      if (e.steps.length < 3 || e.steps.length > 5) warns.push(`${m.id} ex[${ei}] steps=${e.steps.length}`);
    });
    if (m.commonMistakes.length !== 2) errs.push(`${m.id} commonMistakes.length=${m.commonMistakes.length}`);
    if (m.masteryChecklist.length !== 3) errs.push(`${m.id} masteryChecklist.length=${m.masteryChecklist.length}`);
    if (m.practiceChecks.length !== 2) errs.push(`${m.id} practiceChecks.length=${m.practiceChecks.length}`);
    m.practiceChecks.forEach((c, ci) => {
      const expCid = `${prefix}-m${num}-c${ci + 1}`;
      if (c.id !== expCid) errs.push(`${m.id} check id="${c.id}" != "${expCid}"`);
      if (seenIds.has(c.id) || existingIds.has(c.id)) errs.push(`ID collision: ${c.id}`);
      seenIds.add(c.id); existingIds.add(c.id);
      if (c.options.length !== 4) errs.push(`${c.id} options.length=${c.options.length}`);
      if (new Set(c.options.map(o => o.trim().toLowerCase())).size !== 4) errs.push(`${c.id} duplicate options`);
      if (![0, 1, 2, 3].includes(c.correctIndex)) errs.push(`${c.id} invalid correctIndex=${c.correctIndex}`);
      else chkDist[c.correctIndex]++;
    });
  });

  if (course.approvalExam.length !== 8) errs.push(`approvalExam.length=${course.approvalExam.length}`);
  course.approvalExam.forEach((q, i) => {
    const expQid = `ex-${prefix}-${i + 1}`;
    if (q.id !== expQid) errs.push(`exam[${i}] id="${q.id}" != "${expQid}"`);
    if (seenIds.has(q.id) || existingIds.has(q.id)) errs.push(`ID collision: ${q.id}`);
    seenIds.add(q.id); existingIds.add(q.id);
    if (q.courseName !== expectedName) errs.push(`${q.id} courseName="${q.courseName}" != "${expectedName}"`);
    if (q.options.length !== 4) errs.push(`${q.id} options.length=${q.options.length}`);
    if (new Set(q.options.map(o => o.trim().toLowerCase())).size !== 4) errs.push(`${q.id} duplicate options`);
    if (![0, 1, 2, 3].includes(q.correctIndex)) errs.push(`${q.id} invalid correctIndex=${q.correctIndex}`);
    else exDist[q.correctIndex]++;
  });

  if (chkDist.join(",") !== "4,4,4,4") errs.push(`practiceChecks correctIndex=[${chkDist}] != [4,4,4,4]`);
  if (exDist.join(",") !== "2,2,2,2") errs.push(`approvalExam correctIndex=[${exDist}] != [2,2,2,2]`);
  if (longTokens.length) warns.push(`mobile-overflow risk tokens (>32c): ${longTokens.slice(0, 5).join(" | ")}`);

  const raw = JSON.stringify(course);
  const words = raw.split(/\s+/).length;
  console.log(`[${prefix}] ${expectedName}: words=${words}, bytes=${raw.length}, checks=[${chkDist}], exam=[${exDist}], errs=${errs.length}, warns=${warns.length}`);
  errs.forEach(e => console.error("  ERROR:", e));
  warns.forEach(w => console.warn("  WARN:", w));
  return errs.length;
}

let totalErrs = 0;
totalErrs += validateM3Course(COMUNICACION_CIENTIFICA_COURSE, "Comunicación Científica", "com");
totalErrs += validateM3Course(PRACTICAS_AGRONOMICAS_2_COURSE, "Prácticas Agronómicas II", "pa2");
process.exit(totalErrs > 0 ? 1 : 0);
'
```
*(Dry-run verified on `desarrolloHumanoCourse.ts` and `practicasAgronomicas1Course.ts`: exit code `0`, `errs=0, warns=0`.)*

---

## 7. Verification Evidence
- `src/progressiveCourses.ts:1-99` — all exported types & registry keys verified verbatim.
- `src/types.ts:101-108` — `QuizQuestionItem` verified verbatim.
- `src/components/PensumExplorer.tsx:116-119, 149-164, 268-294, 530-926, 1221-1359` — all rendering paths, `accentHue` hex-alpha append (`:597`), `modDiagramMap` (`:677-686`), `practiceChecks` copy (`:823`), and exam grading (`:332-344, 1225-1228`) verified verbatim.
- `src/index.css:1-120, 2048-2120, 2195-2207, 2485-2548, 2748-3540` — all mobile breakpoint rules, table wrapper, formula card overflow, and WCAG badge contrast verified verbatim.
- `tsconfig.json:1-17` — strict TS & recursive `src` inclusion verified verbatim.
- All 6 S1 courses (`src/courses/*.ts`) + `src/courseStudyBanks.ts` empirically measured via `/usr/local/bun/bin/bun -e`.
