# Project: Proyecto del Agroestudiante — Expansión 2.º Semestre

## Architecture
- **Frontend (`src/`)**: React + Vite + TypeScript strict (`tsc --noEmit`, `vite build` via `/usr/local/bun/bin/bun`).
  - Full-page 2-column LMS workspace in `src/components/PensumExplorer.tsx` + `src/index.css` + `src/App.tsx`.
  - Deep progressive courses live in `src/courses/*Course.ts` and are registered by exact lowercase accented Spanish course name in `src/progressiveCourses.ts` (`DEEP_PROGRESSIVE_COURSES`).
  - Curated study banks live in `src/courseStudyBanks.ts` (`COURSE_STUDY_BANKS`), consumed by `src/studyEngine.ts` and `src/components/StudyStudio.tsx`.
  - Technical responsive SVG diagrams live in `src/components/AgronomyDiagram.tsx` (`DiagramId`, `DIAGRAM_META`, `pickDiagramId`, `AgronomyDiagram`) and are wired per module ID in `PensumExplorer.tsx` (`modDiagramMap`) with zero repetition per course.
  - All 6 courses of the 2.º Semestre already exist in `seed-data.js` (`c02-01`..`c02-06`) and already have unique covers on disk in `src/courseVisuals.ts` (no cover changes required).
- **Backend & Downloadable Materials (`public/materials/`, `*.js`)**:
  - `server.js` merges `seed-data.js`, `course-curriculum-pack.js`, `media-enrichment.js`, `real-documents-pack.js`, and `stem-sciences-pack.js`, applying `VERIFIED_MEDIA_URLS[item.id]` overrides from `media-enrichment.js`.
  - Presentations (`resourceType: 'presentacion'`) contain 8 `DIAPOSITIVA 1..8 —` blocks in `body` so `src/components/SlideDeckViewer.tsx` renders **10 interactive slides** (auto-cover + 8 modules + auto-closing), paired with a downloadable 9-slide 16:9 `.pptx` in `public/materials/`.
  - Manuals (`resourceType: 'documento'`) pair a 4-page US Letter `.pdf` in `public/materials/` (rendered inline via `App.tsx` when `resourceUrl` starts with `/materials/`) with an 8-point `body` summary.
  - `vite build` copies `public/materials/*` to `dist/materials/*`.

## Code Layout
| File / Directory | Purpose | Exclusive Owner |
|---|---|---|
| `src/courses/calculo1Course.ts` | Deep 8-module course: Cálculo I | M1 |
| `src/courses/quimicaOrganicaCourse.ts` | Deep 8-module course: Química Orgánica | M1 |
| `src/courses/anatomiaVegetalCourse.ts` | Deep 8-module course: Anatomía y Morfología Vegetal | M2 |
| `src/courses/entomologiaGeneralCourse.ts` | Deep 8-module course: Entomología General | M2 |
| `src/courses/comunicacionCientificaCourse.ts` | Deep 8-module course: Comunicación Científica | M3 |
| `src/courses/practicasAgronomicas2Course.ts` | Deep 8-module course: Prácticas Agronómicas II | M3 |
| `src/progressiveCourses.ts` | `DEEP_PROGRESSIVE_COURSES` registry (add 6 S2 courses) | M4 |
| `src/courseStudyBanks.ts` | `COURSE_STUDY_BANKS` (add 5 S2 banks + balance existing `'cálculo i'`) | M4 |
| `src/components/AgronomyDiagram.tsx` | 9 new bespoke S2 SVG diagrams + `DIAGRAM_META` + `pickDiagramId` updates | M4 |
| `src/components/PensumExplorer.tsx` | Extend `modDiagramMap` with unique S2 module→diagram mappings | M4 |
| `public/materials/*` (S2 files) | 6× 9-slide `.pptx` + 6× 4-page `.pdf` + clean `res-doc-muestreo-plagas.pdf`, remove stale UMG `cur-c02-quimica-org.pptx` | M5 |
| `course-curriculum-pack.js` | S2 PPTX+PDF pack entries for Anatomía, Comunicación, Entomología, Prácticas II (remove moved `cur-c02-quimica-org` stub) | M5 |
| `stem-sciences-pack.js` | S2 PPTX+PDF pack entries for Cálculo I and Química Orgánica | M5 |
| `media-enrichment.js` | Remove stale S2 overrides (`cur-c02-anatomia`, `cur-c02-quimica-org`, `cur-c02-comunicacion`) | M5 |
| `tests/e2e/`, `TEST_INFRA.md`, `TEST_READY.md` | Opaque-box 4-tier E2E verification suite (Python/Bun/Node/Playwright) | E2E Track |

## Feature Inventory
Every Survey feature is assigned to a milestone (zero unassigned features):

| # | Feature | Description | Milestone | Source |
|---|---|---|---|---|
| 1 | Course: Cálculo I | 8 progressive modules (`calc1-m1..8`), 16 balanced practiceChecks `[4,4,4,4]`, 8-q balanced approvalExam `[2,2,2,2]`, 100% Calculus accuracy | M1 | ORIGINAL_REQUEST, survey_1 |
| 2 | Course: Química Orgánica | 8 progressive modules (`qo-m1..8`), 16 balanced practiceChecks `[4,4,4,4]`, 8-q balanced approvalExam `[2,2,2,2]`, 100% Organic Chem/IUPAC accuracy | M1 | ORIGINAL_REQUEST, survey_1 |
| 3 | Course: Anatomía y Morfología Vegetal | 8 progressive modules (`ana-m1..8`), 16 balanced practiceChecks `[4,4,4,4]`, 8-q balanced approvalExam `[2,2,2,2]`, 100% Plant Anatomy accuracy | M2 | ORIGINAL_REQUEST, survey_1 |
| 4 | Course: Entomología General | 8 progressive modules (`ent-m1..8`), 16 balanced practiceChecks `[4,4,4,4]`, 8-q balanced approvalExam `[2,2,2,2]`, 100% Entomology/taxonomy accuracy | M2 | ORIGINAL_REQUEST, survey_1 |
| 5 | Course: Comunicación Científica | 8 progressive modules (`com-m1..8`), 16 balanced practiceChecks `[4,4,4,4]`, 8-q balanced approvalExam `[2,2,2,2]`, 100% APA/IMRyD accuracy | M3 | ORIGINAL_REQUEST, survey_1 |
| 6 | Course: Prácticas Agronómicas II | 8 progressive modules (`pa2-m1..8`), 16 balanced practiceChecks `[4,4,4,4]`, 8-q balanced approvalExam `[2,2,2,2]`, Guatemalan field agronomy accuracy | M3 | ORIGINAL_REQUEST, survey_1 |
| 7 | `DEEP_PROGRESSIVE_COURSES` Registration | Register all 6 courses under exact lowercase accented Spanish keys in `src/progressiveCourses.ts` | M4 | ORIGINAL_REQUEST, survey_1 |
| 8 | Curated Study Banks (`COURSE_STUDY_BANKS`) | Add 5 missing S2 banks (`ana`, `com`, `ent`, `pa2`, `qo`) + upgrade/balance existing `'cálculo i'` bank in place (`[1,1,1,1]` quiz balance) in `src/courseStudyBanks.ts` | M4 | ORIGINAL_REQUEST, survey_1 |
| 9 | Bespoke Technical SVG Diagrams (9 new) | Add 9 responsive zero-overflow SVG diagrams in `src/components/AgronomyDiagram.tsx` (`viewBox="0 0 680 260"`) and fix `pickDiagramId` routing for all 6 S2 courses | M4 | ORIGINAL_REQUEST, survey_2 |
| 10 | Unique Module Diagram Wiring (`modDiagramMap`) | Wire 2–3 unique diagrams per S2 course in `PensumExplorer.tsx` `modDiagramMap` with ZERO repeated diagrams inside any course | M4 | ORIGINAL_REQUEST, survey_2 |
| 11 | 6 Flagship 9-Slide 16:9 `.pptx` Decks | Generate 6 clean 9-slide 16:9 PPTX decks (`2.º SEMESTRE`, clean `core_properties`, raster JPG covers, zero banned terms) in `public/materials/` | M5 | ORIGINAL_REQUEST, survey_3 |
| 12 | 6 Flagship 4-Page Letter `.pdf` Manuals | Generate 6 clean 4-page Letter PDF manuals (`DejaVuSans` Unicode font, clean metadata, XML-escaped, zero banned terms) in `public/materials/` | M5 | ORIGINAL_REQUEST, survey_3 |
| 13 | Legacy S2 UMG Artifact Cleanup | Replace legacy UMG-branded S2 PPTXs (`cur-c02-anatomia.pptx`, `stem-calc1-presentacion.pptx`), remove stale `cur-c02-quimica-org.pptx`, replace legacy `cur-c02-comunicacion.pdf`, regenerate clean `res-doc-muestreo-plagas.pdf`, remove stale S2 overrides in `media-enrichment.js` | M5 | survey_2, survey_3 |
| 14 | Backend Pack Registration (10-Slide Viewer & PDFs) | Register/upgrade all 6 PPTX (`(10 Diapositivas)`, 8 `DIAPOSITIVA 1..8 —` blocks) + 6 PDF (`(4 páginas)`) entries across `course-curriculum-pack.js` and `stem-sciences-pack.js` using relative `/materials/...` URLs | M5 | ORIGINAL_REQUEST, survey_3 |
| 15 | E2E Opaque-Box Test Suite (Tiers 1–4) | Requirement-driven test harness & test cases covering schema, MCQ balance, banned terms, PPTX/PDF integrity, SVG `getBBox()` overflow, Playwright rendering (0 console errors, 0px mobile/desktop overflow) | E2E Track | ORIGINAL_REQUEST, survey_2, survey_3 |
| 16 | Final Milestone Verification & Tier 5 Hardening | Pass 100% of E2E Tiers 1–4 + full academic/math/chem/bio/SVG audit + Tier 5 white-box adversarial hardening until zero gaps remain | M6 | ORIGINAL_REQUEST, Project Pattern |

## Milestones
| # | Name | Scope | Dependencies | Status | Sub-orch Conv ID |
|---|---|---|---|---|---|
| M1 | STEM Courses (Cálculo I & Química Orgánica) | `calculo1Course.ts`, `quimicaOrganicaCourse.ts` | none | IN_PROGRESS | `a5caa89e01d7eec22a4960dc9ceafd5c` |
| M2 | Biological Courses (Anatomía Vegetal & Entomología General) | `anatomiaVegetalCourse.ts`, `entomologiaGeneralCourse.ts` | none | IN_PROGRESS | `084719a0126d9ab5c963e0508e50fe71` |
| M3 | Applied & Comm Courses (Comunicación Científica & Prácticas II) | `comunicacionCientificaCourse.ts`, `practicasAgronomicas2Course.ts` | none | IN_PROGRESS | `be65d885131a75d4bfa22e94922e2e3d` |
| M4 | Frontend Integration (Registries, Study Banks & 9 SVG Diagrams) | `progressiveCourses.ts`, `courseStudyBanks.ts`, `AgronomyDiagram.tsx`, `PensumExplorer.tsx` | M1, M2, M3 | PLANNED | — |
| M5 | Downloadable Materials & Backend Packs (6 PPTX + 6 PDF) | `public/materials/*`, `course-curriculum-pack.js`, `stem-sciences-pack.js`, `media-enrichment.js` | M1, M2, M3 | PLANNED | — |
| E2E | E2E Testing Track (Opaque-Box Suite Tiers 1–4) | `TEST_INFRA.md`, `tests/e2e/*`, `TEST_READY.md` | none | IN_PROGRESS | `3c098fe05d77bbc3964a5a19f59b1cf2` |
| M6 | Final Milestone (Phase 1 E2E Tiers 1–4 + Phase 2 Tier 5 Hardening) | Full E2E pass, Academic/SVG audit, Tier 5 adversarial hardening, whole-project Forensic Audit | M4, M5, E2E | PLANNED | — |

## Interface Contracts

### 1. Exact 2.º Semestre Course Keys, Exports, ID Prefixes & Pensum Metadata
| # | Exact `courseName` (Title Case) | Exact Lowercase Registry Key | File Path | Export Constant | Prefix | Module IDs | Check IDs | Exam IDs | `area` |
|---|---|---|---|---|---|---|---|---|---|
| 1 | `Anatomía y Morfología Vegetal` | `'anatomía y morfología vegetal'` | `src/courses/anatomiaVegetalCourse.ts` | `ANATOMIA_VEGETAL_COURSE` | `ana` | `ana-m1`..`ana-m8` | `ana-m<1..8>-c<1..2>` | `ex-ana-1`..`ex-ana-8` | `'Producción de Cultivos'` |
| 2 | `Cálculo I` | `'cálculo i'` | `src/courses/calculo1Course.ts` | `CALCULO_1_COURSE` | `calc1` | `calc1-m1`..`calc1-m8` | `calc1-m<1..8>-c<1..2>` | `ex-calc1-1`..`ex-calc1-8` | `'Ciencias Básicas'` |
| 3 | `Comunicación Científica` | `'comunicación científica'` | `src/courses/comunicacionCientificaCourse.ts` | `COMUNICACION_CIENTIFICA_COURSE` | `com` | `com-m1`..`com-m8` | `com-m<1..8>-c<1..2>` | `ex-com-1`..`ex-com-8` | `'Gestión y Tecnología'` |
| 4 | `Entomología General` | `'entomología general'` | `src/courses/entomologiaGeneralCourse.ts` | `ENTOMOLOGIA_GENERAL_COURSE` | `ent` | `ent-m1`..`ent-m8` | `ent-m<1..8>-c<1..2>` | `ex-ent-1`..`ex-ent-8` | `'Sanidad Vegetal'` |
| 5 | `Prácticas Agronómicas II` | `'prácticas agronómicas ii'` | `src/courses/practicasAgronomicas2Course.ts` | `PRACTICAS_AGRONOMICAS_2_COURSE` | `pa2` | `pa2-m1`..`pa2-m8` | `pa2-m<1..8>-c<1..2>` | `ex-pa2-1`..`ex-pa2-8` | `'Producción de Cultivos'` |
| 6 | `Química Orgánica` | `'química orgánica'` | `src/courses/quimicaOrganicaCourse.ts` | `QUIMICA_ORGANICA_COURSE` | `qo` | `qo-m1`..`qo-m8` | `qo-m<1..8>-c<1..2>` | `ex-qo-1`..`ex-qo-8` | `'Ciencias Básicas'` |

### 2. Per-Course `DeepProgressiveCourse` Structural Contract
- Type: `import type { DeepProgressiveCourse } from '../progressiveCourses';`
- `estimatedHours`: `'8 módulos · ~2.5 h'` (exact string).
- `tagline`: ~185–220 chars describing the 8-module progression.
- `modules`: exactly **8** modules (`number: 1..8`), `level` strictly in order:
  1. `'Desde Cero'`, 2. `'Introducción'`, 3. `'Fundamentos'`, 4. `'Intermedio'`, 5. `'Aplicado'`, 6. `'Avanzado'`, 7. `'Profundización'`, 8. `'Dominio'`.
- `accentHue`: **MUST be 6-digit hex `#rrggbb`** (because `PensumExplorer.tsx:597` appends `14` directly).
- `readingTime`: `'18 min'`–`'24 min'`.
- Per module:
  - `objectives`: 3 measurable action-verb strings.
  - `fieldHook`: ~220–320 chars grounded in Guatemalan crops/regions (café, maíz, frijol, tomate, aguacate, papa, cardamomo, Sacatepéquez, Chimaltenango, Alta Verapaz, Petén, Oriente, Costa Sur).
  - `keyTerms`: exactly 4 `{ term, definition }` items.
  - `sections`: 2–3 `{ heading, paragraphs, highlight? }` sections; **at least 1 section MUST have `highlight`**; paragraphs ~250–340 chars each.
  - `referenceTable`: `{ title, headers, rows }` (3–4 cols × 4–6 rows).
  - `formulas`: 2–3 `{ label, expression, note }` items using clean Unicode math/chem notation.
  - `workedExamples`: 2–3 `{ level: 'Básico' | 'Intermedio' | 'Aplicado al Campo', problem, steps, answer }` items with 3–5 clear steps.
  - `commonMistakes`: 2 `{ mistake, correction }` items.
  - `agronomyConnection`: ~110–180 chars bridging to downstream pensum courses.
  - `masteryChecklist`: 3 first-person Spanish competency statements.
  - `practiceChecks`: **strictly 2** items per module, 4 options each, unique IDs `<prefix>-m<1..8>-c<1..2>`.
- `approvalExam`: **strictly 8** `QuizQuestionItem`s (`ex-<prefix>-1..8`), 4 options each, `courseName` matching exact Title-Case `courseName`.
- **EXACT MCQ `correctIndex` Balance (MANDATORY):**
  - Across the 16 `practiceChecks` per course: **exact `[4, 4, 4, 4]`** for indices `0, 1, 2, 3`.
  - Across the 8 `approvalExam` questions per course: **exact `[2, 2, 2, 2]`** for indices `0, 1, 2, 3`.
  - Total per course: **exact `[6, 6, 6, 6]`** (25.0% each).
- Depth target matching audited 1.º Semestre benchmark: ~950–1,150 lines / ~55–70 KB / ~7,500–8,800 words per course file.

### 3. Curated Study Banks (`src/courseStudyBanks.ts`) Contract
- Every 2.º Semestre course has an entry in `COURSE_STUDY_BANKS` keyed by exact lowercase accented key:
  - `'cálculo i'`: **UPDATE IN PLACE** (do NOT duplicate!) — balance `quiz` to 4 questions with `[1, 1, 1, 1]` `correctIndex`, 6 cards (`calc1-1..6`), 5 formulas, 3–4 summaryPoints.
  - `'anatomía y morfología vegetal'`, `'comunicación científica'`, `'entomología general'`, `'prácticas agronómicas ii'`, `'química orgánica'`: add 5–6 cards (`<prefix>-1..6`), 4 quiz questions with **exact `[1, 1, 1, 1]`** `correctIndex` balance (`<prefix>-q1..4`), 4–5 formulas, 3–4 summaryPoints.

### 4. SVG Diagram System (`AgronomyDiagram.tsx` & `PensumExplorer.tsx`) Contract
- Add **9 new bespoke `DiagramId`s** (`viewBox="0 0 680 260"`, clean palette `#f7f4ec`/`#173526`/`#2e6b48`/`#b85628`/`#fffdf8`, all `<text>` kept ≤88% of enclosing box inner width so Chromium `getBBox()` NEVER overflows container or viewBox):
  1. `plant_vascular_tissues` (xilema vs. floema + cámbium vascular)
  2. `monocot_dicot_anatomy` (raíz/tallo/haces/hoja monocotiledónea vs. dicotiledónea)
  3. `calculus_limits_continuity` (límites laterales, indeterminación 0/0, continuidad)
  4. `scientific_imryd_flow` (estructura IMRyD + búsqueda científica + citas APA/IICA)
  5. `insect_morphology_mouthparts` (tagmas cabeza-tórax-abdomen + 4 aparatos bucales)
  6. `insect_metamorphosis_cycles` (hemimetábolo vs. holometábolo + ventanas de control)
  7. `crop_canopy_pruning_yield` (poda de formación/desbrote + muestreo en W + aforo `qq/mz`)
  8. `organic_functional_groups` (carbono sp³/sp²/sp + 6 grupos funcionales clave)
  9. `organic_polarity_biomolecules` (polaridad/emulsiones EC-WP-SC + biomoléculas)
- Update `pickDiagramId` in `AgronomyDiagram.tsx`:
  - `anatomía` / `morfología vegetal` → `'plant_vascular_tissues'`
  - `cálculo` → `'calculus_curves'` (existing)
  - `comunicación científica` / `imryd` / `apa` → `'scientific_imryd_flow'` (MUST precede generic `comunicación` → `machinery_management`!)
  - `entomolog` / `metamorfosis` → `'insect_morphology_mouthparts'`
  - `prácticas agronómicas ii` / `aforo` / `poda` → `'crop_canopy_pruning_yield'`
  - `química orgánica` / `organica` / `grupos funcionales` → `'organic_functional_groups'` (MUST precede generic `química`!)
- Extend `modDiagramMap` in `PensumExplorer.tsx` (ZERO repeated diagrams inside any course!):
  - `'ana-m3': 'plant_vascular_tissues'`, `'ana-m5': 'monocot_dicot_anatomy'`
  - `'calc1-m2': 'calculus_limits_continuity'`, `'calc1-m7': 'calculus_curves'`
  - `'com-m2': 'scientific_imryd_flow'`, `'com-m6': 'statistics_distribution'`
  - `'ent-m2': 'insect_morphology_mouthparts'`, `'ent-m4': 'insect_metamorphosis_cycles'`, `'ent-m8': 'ipm_pyramid'`
  - `'pa2-m4': 'crop_canopy_pruning_yield'`, `'pa2-m6': 'leaf_deficiencies'`
  - `'qo-m3': 'organic_functional_groups'`, `'qo-m6': 'organic_polarity_biomolecules'`

### 5. Materials (PPTX/PDF) & Backend Packs Contract
| Course | Pack File | PPTX ID & `resourceUrl` | PDF ID & `resourceUrl` | PPTX Cover JPG | `media-enrichment.js` |
|---|---|---|---|---|---|
| `Anatomía y Morfología Vegetal` | `course-curriculum-pack.js` | `cur-c02-anatomia` → `/materials/cur-c02-anatomia.pptx` (upgrade in place!) | `cur-ana-manual` → `/materials/cur-ana-manual.pdf` | `public/images/curso-anatomia.jpg` | Remove line 15 (`cur-c02-anatomia`) |
| `Cálculo I` | `stem-sciences-pack.js` | `stem-calc1-presentacion` → `/materials/stem-calc1-presentacion.pptx` (upgrade in place!) | `stem-calc1-formulario` → `/materials/stem-calc1-formulario.pdf` | `public/images/curso-calculo.jpg` | none |
| `Comunicación Científica` | `course-curriculum-pack.js` | `cur-com-presentacion` → `/materials/cur-com-presentacion.pptx` | `cur-c02-comunicacion` → `/materials/cur-c02-comunicacion.pdf` (upgrade in place!) | `public/images/curso-comunicacion.jpg` | Remove line 30 (`cur-c02-comunicacion`) |
| `Entomología General` | `course-curriculum-pack.js` | `cur-ent-presentacion` → `/materials/cur-ent-presentacion.pptx` | `cur-ent-manual` → `/materials/cur-ent-manual.pdf` | `public/images/curso-sanidad.jpg` | Also regenerate clean `public/materials/res-doc-muestreo-plagas.pdf` (remove UMG branding!) |
| `Prácticas Agronómicas II` | `course-curriculum-pack.js` | `cur-pa2-presentacion` → `/materials/cur-pa2-presentacion.pptx` | `cur-pa2-manual` → `/materials/cur-pa2-manual.pdf` | `public/images/curso-hortalizas.jpg` | none |
| `Química Orgánica` | `stem-sciences-pack.js` | `cur-c02-quimica-org` (moved from `course-curriculum-pack.js`!) → `/materials/stem-qo-presentacion.pptx` (delete stale `cur-c02-quimica-org.pptx`!) | `stem-qo-formulario` → `/materials/stem-qo-formulario.pdf` | `public/images/curso-ciencias.jpg` | Remove line 16 (`cur-c02-quimica-org`) |

- **PPTX rules:** 16:9 (`13.333 × 7.5 in`), exactly **9 slides** (Cover with `"PROYECTO DEL AGROESTUDIANTE · 2.º SEMESTRE"` + 8 module slides), `core_properties.author = "Proyecto del Agroestudiante"`, clean `.title`/`.subject`, zero banned terms. Pack `title` includes `(10 Diapositivas)` (≤140 chars), `summary` ≤320 chars, `body` ≤8000 chars with **8 `DIAPOSITIVA 1..8 —`** blocks.
- **PDF rules:** US Letter, **exact 4 pages** (2 modules/page with `PageBreak()` after M2, M4, M6), registered `/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf` + `DejaVuSans-Bold.ttf` for full math/chem Unicode support, XML-escaped text, explicit clean metadata (`author="Proyecto del Agroestudiante"`, `title`, `subject`, `creator="Proyecto del Agroestudiante"`), zero `(anonymous)`/`(unspecified)`, zero banned terms. Pack `title` includes `(4 páginas)` (≤140 chars).

### 6. Global Quality & Verification Constraints
- **ZERO banned terms** anywhere in new/modified UI, TS/JS files, PPTX slides/properties, or PDF metadata/streams: `"UMG"`, `"Mariano Gálvez"`, `"Mariano Galvez"`, `"Flashcards"`, `"Flashka"`.
- **DO NOT run `gcloud` commands.**
- **Canonical Verification Commands:**
  - `/usr/local/bun/bin/bun run typecheck && /usr/local/bun/bin/bun run build && node --check server.js && node --check course-curriculum-pack.js && node --check stem-sciences-pack.js && node --check media-enrichment.js`
  - Structural, MCQ balance, academic accuracy, banned-term, PPTX/PDF, and Playwright Chromium (`375×812` mobile & `1280×800` desktop) SVG `getBBox()` overflow + 0px horizontal overflow + 0 console errors checks.
