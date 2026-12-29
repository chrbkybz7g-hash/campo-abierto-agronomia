# Milestone 1 Scope — STEM Courses (Cálculo I & Química Orgánica)

## In-Scope Deliverables (Exclusive Write Ownership)
1. **`/home/antigravity/src/courses/calculo1Course.ts`**
   - Export: `export const CALCULO_1_COURSE: DeepProgressiveCourse`
   - `courseName`: `'Cálculo I'`
   - `estimatedHours`: `'8 módulos · ~2.5 h'`
   - Prefix: `calc1` → modules `calc1-m1..8`, practiceChecks `calc1-m<1..8>-c<1..2>`, approvalExam `ex-calc1-1..8`
   - Diagram hooks (owned by M4 in `PensumExplorer.tsx`, align topic placement cleanly): `calc1-m2` (límites y continuidad), `calc1-m7` (curvas de optimización/crecimiento)
2. **`/home/antigravity/src/courses/quimicaOrganicaCourse.ts`**
   - Export: `export const QUIMICA_ORGANICA_COURSE: DeepProgressiveCourse`
   - `courseName`: `'Química Orgánica'`
   - `estimatedHours`: `'8 módulos · ~2.5 h'`
   - Prefix: `qo` → modules `qo-m1..8`, practiceChecks `qo-m<1..8>-c<1..2>`, approvalExam `ex-qo-1..8`
   - Diagram hooks (owned by M4 in `PensumExplorer.tsx`, align topic placement cleanly): `qo-m3` (grupos funcionales / carbono sp³/sp²/sp), `qo-m6` (polaridad/formulaciones EC-WP-SC y biomoléculas)

## Out of Scope (Owned by Other Milestones — DO NOT TOUCH)
- `src/progressiveCourses.ts`, `src/courseStudyBanks.ts`, `src/components/AgronomyDiagram.tsx`, `src/components/PensumExplorer.tsx` (M4)
- `public/materials/*`, `course-curriculum-pack.js`, `stem-sciences-pack.js`, `media-enrichment.js` (M5)
- Other 2.º Semestre course files (M2, M3)
- E2E suite (E2E Track)

## Non-Negotiable Quality Contracts
- 8 modules per course, `number: 1..8`, exact `level` progression: `'Desde Cero'`, `'Introducción'`, `'Fundamentos'`, `'Intermedio'`, `'Aplicado'`, `'Avanzado'`, `'Profundización'`, `'Dominio'`.
- `accentHue`: strictly 6-digit hex `#rrggbb`.
- `readingTime`: `'18 min'`–`'24 min'`.
- Per module: `objectives` (3), `fieldHook` (~220–320 chars, Guatemalan agronomy), `keyTerms` (4), `sections` (2–3, ≥1 with `highlight`, paragraphs ~250–340 chars), `referenceTable` (3–4 cols × 4–6 rows), `formulas` (2–3, clean Unicode), `workedExamples` (2–3, 3–5 steps, valid levels), `commonMistakes` (2), `agronomyConnection` (~110–180 chars), `masteryChecklist` (3), `practiceChecks` (strictly 2, 4 options each).
- `approvalExam`: strictly 8 questions (`ex-<prefix>-1..8`), 4 options each, `courseName` matching exact Title-Case `courseName`.
- **EXACT MCQ `correctIndex` balance PER COURSE:** `practiceChecks` `[4, 4, 4, 4]`, `approvalExam` `[2, 2, 2, 2]`, total `[6, 6, 6, 6]`.
- Depth target: ~950–1,150 lines / ~55–70 KB / ~7,500–8,800 words per file.
- 100% Calculus and Organic Chemistry accuracy.
- **ZERO banned terms:** `"UMG"`, `"Mariano Gálvez"`, `"Mariano Galvez"`, `"Flashcards"`, `"Flashka"` (case-insensitive).
- No `gcloud` commands.
