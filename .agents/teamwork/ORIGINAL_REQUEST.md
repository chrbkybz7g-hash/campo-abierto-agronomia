# Original User Request

## Initial Request — 2026-12-26T19:05:09Z
The user invoked `/teamwork` on **Proyecto del Agroestudiante** (`/home/antigravity`) to autonomously expand, audit, and test the platform's university curriculum across multiple courses with high academic rigor and visual quality.

### Current Project State (Already Built & Verified in `/home/antigravity`)
- **Stack:** React + Vite + TypeScript frontend (`src/`), Express + Firestore backend (`server.js`), build via `/usr/local/bun/bin/bun run typecheck && /usr/local/bun/bin/bun run build`.
- **Architecture:**
  - Full-page 2-column LMS workspace in `src/components/PensumExplorer.tsx` + `src/index.css` + `src/App.tsx`.
  - 60/60 courses mapped to 60 unique non-repeated covers in `src/courseVisuals.ts` (`public/images/` + `public/images/covers/`).
  - **1.º Semestre (ALL 6/6 courses DONE & audited, 48 deep modules):**
    1. `src/courses/algebraCourse.ts` (`Álgebra Superior`, 8 modules + 8-q exam)
    2. `src/courses/biologiaCourse.ts` (`Biología General`, 8 modules + 8-q exam)
    3. `src/courses/desarrolloHumanoCourse.ts` (`Desarrollo Humano y Profesional`, 8 modules + 8-q exam)
    4. `src/courses/dibujoCadCourse.ts` (`Dibujo Asistido por Computadora para Agronomía`, 8 modules + 8-q exam)
    5. `src/courses/practicasAgronomicas1Course.ts` (`Prácticas Agronómicas I`, 8 modules + 8-q exam)
    6. `src/courses/quimicaInorganicaCourse.ts` (`Química Inorgánica`, 8 modules + 8-q exam)
  - Registry: `src/progressiveCourses.ts` (`DEEP_PROGRESSIVE_COURSES` keyed by exact lowercase Spanish course name).
  - Curated study banks: `src/courseStudyBanks.ts`.
  - Technical SVG diagrams: `src/components/AgronomyDiagram.tsx` (wired per module via `modDiagramMap` in `PensumExplorer.tsx`, ZERO repeated diagrams inside a course).
  - Downloadable 9-slide PPTX decks (rendered as 10 interactive slides in `SlideDeckViewer.tsx`) & 4-page PDF manuals in `public/materials/`, registered in `course-curriculum-pack.js` and `stem-sciences-pack.js`.

### Mission for Teamwork: Build, Audit & Verify the ENTIRE 2.º Semestre (6 Courses × 8 Deep Modules = 48 New Modules!)
Build ALL 6 courses of the **2.º Semestre** to the exact same university standard as the 1.º Semestre:
1. **Anatomía y Morfología Vegetal** (`src/courses/anatomiaVegetalCourse.ts` — key `'anatomía y morfología vegetal'`)
2. **Cálculo I** (`src/courses/calculo1Course.ts` — key `'cálculo i'`)
3. **Comunicación Científica** (`src/courses/comunicacionCientificaCourse.ts` — key `'comunicación científica'`)
4. **Entomología General** (`src/courses/entomologiaGeneralCourse.ts` — key `'entomología general'`)
5. **Prácticas Agronómicas II** (`src/courses/practicasAgronomicas2Course.ts` — key `'prácticas agronómicas ii'`)
6. **Química Orgánica** (`src/courses/quimicaOrganicaCourse.ts` — key `'química orgánica'`)

For EACH of the 6 courses:
- Create 8 progressive modules (`Desde Cero`, `Introducción`, `Fundamentos`, `Intermedio`, `Aplicado`, `Avanzado`, `Profundización`, `Dominio`) with `estimatedHours: '8 módulos · ~2.5 h'`, measurable `objectives`, Guatemalan agronomy `fieldHook`, `keyTerms` (4 concepts), 2–3 structured `sections` + `highlight`, `referenceTable`, `formulas`, 2–3 step-by-step `workedExamples`, `commonMistakes`, `agronomyConnection`, `masteryChecklist`, and 2 interactive `practiceChecks` per module + 8-question `approvalExam`.
- **CRITICAL QUALITY RULES:**
  - **Balanced MCQ answer keys:** Across every course's checks and approvalExam, balance `correctIndex` evenly across `0, 1, 2, 3` (~25% each, NEVER biased to index 1!).
  - **100% Math/Calculus/Chemistry/Biology accuracy:** Double-check every derivative, limit, organic nomenclature/functional group, insect order/metamorphosis, plant tissue, and APA/IMRyD rule!
  - **ZERO banned terms anywhere in visible UI or PDF metadata:** NEVER write `"UMG"`, `"Mariano Gálvez"`, `"Flashcards"`, or `"Flashka"`!
  - Register all 6 courses in `src/progressiveCourses.ts` and add curated banks to `src/courseStudyBanks.ts`.
  - Add topic-matched SVG diagrams in `src/components/AgronomyDiagram.tsx` (e.g., plant anatomy/entomology/organic functional groups) and wire uniquely in `PensumExplorer.tsx` `modDiagramMap` with ZERO text overflow inside SVG viewBoxes.
  - Generate real 9-slide 16:9 `.pptx` presentations (titled `(10 Diapositivas)` to match `SlideDeckViewer`) and 4-page `.pdf` manuals in `public/materials/` (following the pattern in `/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/8342c680-9bdf-4d2b-bbb0-f39d4251a16e/scratch/generate_c5_c6_decks_pdfs.py`), and register them in `course-curriculum-pack.js` / `stem-sciences-pack.js`.

### Verification & Constraints
- **DO NOT run `gcloud` commands** right now (Google Cloud OAuth needs user reconnection; keep the production build ready for deploy).
- Run `/usr/local/bun/bin/bun run typecheck && /usr/local/bun/bin/bun run build && node --check server.js && node --check course-curriculum-pack.js && node --check stem-sciences-pack.js`.
- Run a thorough **Academic, Math/Chem/Bio Accuracy & SVG Overflow Audit** across all 6 new courses and fix every single finding until 10/10!
- Verify all 6 new courses render cleanly with zero console errors and 0px mobile overflow (e.g. starting a local preview server if needed and testing or verifying statically + unit assertions), then report a concise Spanish summary of progress and completion!
