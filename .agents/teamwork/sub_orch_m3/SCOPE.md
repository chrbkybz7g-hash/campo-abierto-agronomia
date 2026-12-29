# Milestone 3 Scope & Acceptance Criteria

## Exclusive File Ownership
1. `/home/antigravity/src/courses/comunicacionCientificaCourse.ts`
   - Export: `export const COMUNICACION_CIENTIFICA_COURSE: DeepProgressiveCourse`
   - `courseName`: `'Comunicación Científica'`
   - `estimatedHours`: `'8 módulos · ~2.5 h'`
   - Module IDs: `com-m1`..`com-m8`
   - Practice Check IDs: `com-m<1..8>-c<1..2>` (16 total)
   - Approval Exam IDs: `ex-com-1`..`ex-com-8` (8 total, `courseName: 'Comunicación Científica'`)
2. `/home/antigravity/src/courses/practicasAgronomicas2Course.ts`
   - Export: `export const PRACTICAS_AGRONOMICAS_2_COURSE: DeepProgressiveCourse`
   - `courseName`: `'Prácticas Agronómicas II'`
   - `estimatedHours`: `'8 módulos · ~2.5 h'`
   - Module IDs: `pa2-m1`..`pa2-m8`
   - Practice Check IDs: `pa2-m<1..8>-c<1..2>` (16 total)
   - Approval Exam IDs: `ex-pa2-1`..`ex-pa2-8` (8 total, `courseName: 'Prácticas Agronómicas II'`)

## Out of Scope (Strictly Untouched)
- `src/progressiveCourses.ts` (owned by M4)
- `src/courseStudyBanks.ts`, `src/components/AgronomyDiagram.tsx`, `src/components/PensumExplorer.tsx` (owned by M4)
- M1/M2 course files, M5 materials/packs, E2E test files

## Mandatory Quality & Academic Criteria
- Depth benchmark: ~950–1,150 lines / ~55–70 KB / ~7,500–8,800 words per file (matching `desarrolloHumanoCourse.ts`, `practicasAgronomicas1Course.ts`, `dibujoCadCourse.ts`).
- Structural invariants per module:
  - `number: 1..8`, exact `level` progression (`Desde Cero`, `Introducción`, `Fundamentos`, `Intermedio`, `Aplicado`, `Avanzado`, `Profundización`, `Dominio`)
  - `accentHue`: valid 6-digit hex `#rrggbb`
  - `readingTime`: `'18 min'`–`'24 min'`
  - `objectives`: 3 measurable action-verb strings
  - `fieldHook`: ~220–320 chars grounded in Guatemalan crops/regions
  - `keyTerms`: 4 items
  - `sections`: 2–3 items, at least 1 with `highlight`, paragraphs ~250–340 chars
  - `referenceTable`: 3–4 cols × 4–6 rows
  - `formulas`: 2–3 items with clean Unicode notation
  - `workedExamples`: 2–3 items (`Básico` | `Intermedio` | `Aplicado al Campo`), 3–5 clear steps
  - `commonMistakes`: 2 items
  - `agronomyConnection`: ~110–180 chars bridging to downstream pensum courses
  - `masteryChecklist`: 3 first-person Spanish statements
  - `practiceChecks`: strictly 2 items, 4 options each
- Exact `correctIndex` balance PER COURSE:
  - `practiceChecks`: `[4, 4, 4, 4]`
  - `approvalExam`: `[2, 2, 2, 2]`
  - Combined: `[6, 6, 6, 6]`
- Academic rigor:
  - Comunicación Científica: APA 7.ª ed. exact rules (`et al.` from 3+ authors in-text, narrative vs. parenthetical, DOI `https://doi.org/...`, italicized journal title & volume, hanging indent), IICA-CATIE conventions, IMRyD structure, Boolean search (`AND`/`OR`/`NOT`, truncation, SciELO, AGRIS, FAO, ICTA, Google Scholar), scientific tables & figures (table title above, figure caption below in APA 7, SI units, CV% / error bars), peer review, plagiarism prevention, oral technical defense.
  - Prácticas Agronómicas II: Exact Guatemalan conversions (`1 manzana = 7,000 m² = 0.70 ha`, `1 quintal = 100 lb = 45.36 kg`, `1 ha = 10,000 m² = 1.4286 mz`), planting density (`plantas/mz`, `plantas/ha`), germination & seed rate adjustments (`kg/ha`, `lb/mz`), `raleo`/`aporque`/`tutorado`, pruning (`poda de formación`, `desbrote`, `recepa` in coffee/tomato/avocado), field scouting ("W" and cinco de oros, incidence % and severity), yield estimation (`aforo` in `qq/mz` and `t/ha`), partial budget & parcel cost records (`B/C`, break-even yield).
- Zero banned terms: `"UMG"`, `"Mariano Gálvez"`, `"Mariano Galvez"`, `"Flashcards"`, `"Flashka"`.
- Verification gate: Strict AND pass across 2 Reviewers (`APPROVE`), 2 Challengers (`PASS`/`APPROVE`), and 1 Forensic Auditor (`CLEAN`).
