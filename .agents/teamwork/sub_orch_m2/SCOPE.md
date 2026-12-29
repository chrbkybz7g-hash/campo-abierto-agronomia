# Milestone 2 Scope Contract

## Owned Deliverables
1. **`/home/antigravity/src/courses/anatomiaVegetalCourse.ts`**
   - Export: `export const ANATOMIA_VEGETAL_COURSE: DeepProgressiveCourse`
   - `courseName`: `'Anatomía y Morfología Vegetal'`
   - `estimatedHours`: `'8 módulos · ~2.5 h'`
   - `tagline`: ~185–220 chars
   - `modules`: 8 (`ana-m1`..`ana-m8`, `number: 1..8`, exact levels `Desde Cero` → `Dominio`, `readingTime: '18 min'..'24 min'`, 6-digit hex `accentHue`)
   - Per module: 3 `objectives`, Guatemalan `fieldHook` (~220–320 chars), 4 `keyTerms`, 2–3 `sections` (≥1 with `highlight`, paragraphs ~250–340 chars), 3–4×4–6 `referenceTable`, 2–3 `formulas`, 2–3 `workedExamples` (3–5 steps), 2 `commonMistakes`, `agronomyConnection` (~110–180 chars), 3 `masteryChecklist`, strictly 2 `practiceChecks` (`ana-m<1..8>-c<1..2>`, 4 options each)
   - `approvalExam`: 8 questions (`ex-ana-1..8`, 4 options each, `courseName: 'Anatomía y Morfología Vegetal'`)
   - `correctIndex` balance: checks `[4,4,4,4]`, exam `[2,2,2,2]`, total `[6,6,6,6]`
   - Depth target: ~950–1,150 lines / ~55–70 KB / ~7,500–8,800 words
   - Alignment with planned M4 diagrams: `ana-m3` covers vascular tissues (xilema/floema/cámbium), `ana-m5` covers monocot vs. dicot anatomy (raíz/tallo/haces/hoja).

2. **`/home/antigravity/src/courses/entomologiaGeneralCourse.ts`**
   - Export: `export const ENTOMOLOGIA_GENERAL_COURSE: DeepProgressiveCourse`
   - `courseName`: `'Entomología General'`
   - `estimatedHours`: `'8 módulos · ~2.5 h'`
   - `tagline`: ~185–220 chars
   - `modules`: 8 (`ent-m1`..`ent-m8`, `number: 1..8`, exact levels `Desde Cero` → `Dominio`, `readingTime: '18 min'..'24 min'`, 6-digit hex `accentHue`)
   - Per module: same full structural quotas (`ent-m<1..8>-c<1..2>`, 4 options each)
   - `approvalExam`: 8 questions (`ex-ent-1..8`, 4 options each, `courseName: 'Entomología General'`)
   - `correctIndex` balance: checks `[4,4,4,4]`, exam `[2,2,2,2]`, total `[6,6,6,6]`
   - Depth target: ~950–1,150 lines / ~55–70 KB / ~7,500–8,800 words
   - Alignment with planned M4 diagrams: `ent-m2` covers insect morphology & mouthparts (tagmas + 4 aparatos bucales), `ent-m4` covers metamorphosis cycles & degree-days (hemimetábola vs. holometábola + ventanas de control), `ent-m8` covers MIP pyramid, economic thresholds, and integrated pest management.

## Out of Scope (Strictly Forbidden for M2)
- `src/progressiveCourses.ts` (owned by M4)
- `src/courseStudyBanks.ts`, `src/components/AgronomyDiagram.tsx`, `src/components/PensumExplorer.tsx` (owned by M4)
- Any other `src/courses/*.ts` files (owned by M1, M3, or S1)
- `public/materials/*`, `course-curriculum-pack.js`, `stem-sciences-pack.js`, `media-enrichment.js` (owned by M5)
- `tests/e2e/*` (owned by E2E Track)
