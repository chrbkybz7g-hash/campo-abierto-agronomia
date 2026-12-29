# E2E Testing Track — Scope (`SCOPE.md`)

## Authoritative Inputs
- `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md`
- `/home/antigravity/PROJECT.md`
- `/home/antigravity/.agents/teamwork/explorer_survey_1/handoff.md`
- `/home/antigravity/.agents/teamwork/explorer_survey_2/handoff.md`
- `/home/antigravity/.agents/teamwork/explorer_survey_3/handoff.md`

## Deliverables (Exclusive Ownership)
1. `/home/antigravity/TEST_INFRA.md` — Test infrastructure, runner CLI, environment prerequisites, and 4-tier matrix.
2. `/home/antigravity/tests/e2e/` — Opaque-box 4-tier test suite with unified CLI runner `tests/e2e/run_e2e.py` supporting `--tier 1`, `--tier 2`, `--tier 3`, `--tier 4`, and `--all`:
   - **Tier 1 (Feature Coverage):** Build/typecheck/JS syntax (`bun run typecheck`, `bun run build`, `node --check server.js course-curriculum-pack.js stem-sciences-pack.js media-enrichment.js`), all 6 S2 courses registered in `DEEP_PROGRESSIVE_COURSES` with full schema quotas (8 modules `Desde Cero`..`Dominio`, `estimatedHours === '8 módulos · ~2.5 h'`, 6-digit hex `accentHue`, 3 objectives, 4 keyTerms, 2–3 sections with ≥1 highlight, referenceTable, formulas, workedExamples, commonMistakes, agronomyConnection, 3 masteryChecklist, 2 practiceChecks/module w/ 4 options, 8-q approvalExam w/ 4 options), all 6 S2 courses in `COURSE_STUDY_BANKS`, all 6 S2 flagship `(10 Diapositivas)` PPTX (8 `DIAPOSITIVA 1..8` blocks + 9-slide `.pptx` in `public/materials/` and `dist/materials/`) and `(4 páginas)` PDF (4-page `.pdf` in `public/materials/` and `dist/materials/`).
   - **Tier 2 (Boundary, Corner Cases, MCQ Balance & Banned-Terms Integrity):** Exact MCQ `correctIndex` balance (`[4,4,4,4]` practiceChecks, `[2,2,2,2]` approvalExam, `[6,6,6,6]` combined, `[1,1,1,1]` study bank quiz), globally unique check & exam IDs across all 12 deep courses (S1+S2), zero duplicate article IDs across merged backend packs, zero stale `media-enrichment.js` S2 overrides, pack length limits (`title <= 140`, `summary <= 320`, `body <= 8000`), ZERO banned terms (`UMG`, `Mariano Gálvez`, `Mariano Galvez`, `Flashcards`, `Flashka`) across S2 `src/courses/*.ts`, S2 `courseStudyBanks.ts`, S2 SVGs in `AgronomyDiagram.tsx`, S2 pack entries, all 6 S2 `.pptx` slide text & `core_properties`, all 6 S2 `.pdf` metadata & decompressed streams + `res-doc-muestreo-plagas.pdf`, zero repeated diagrams inside any course in `modDiagramMap`, valid `pickDiagramId` routing for all 6 S2 courses.
   - **Tier 3 (Cross-Feature Integration & Binary/SVG Precision):** Every S2 `.pptx` has 16:9 ratio, 9 slides, `"2.º SEMESTRE"` on cover, clean `core_properties.author === 'Proyecto del Agroestudiante'`; every S2 `.pdf` has exact 4 pages, clean `/Author (Proyecto del Agroestudiante)`, zero `(anonymous)`/`(unspecified)`, embeds `DejaVuSans` Unicode font (or clean non-corrupt glyphs); headless Chromium (Python Playwright + `vite preview` + live `/api/catalog` route) renders EVERY S2 SVG diagram and verifies via `text.getBBox()` that ZERO `<text>` elements overflow their `<svg viewBox>` or enclosing `<rect>` container.
   - **Tier 4 (Real-World End-User Scenarios — Desktop `1280×800` & Mobile `375×812`):** Open app via `vite preview` + live `/api/catalog`; assert 0 `console.error` & 0 `pageerror`; navigate to `Cursos` → unlock via `"Vista previa de semestres"` → open ALL 6 S2 courses → step through modules, answer practice checks, open approval exam, open `Archivos y Videos` tab, launch each course's `(10 Diapositivas)` deck in `SlideDeckViewer` and verify 10 slides, verify PDF manual iframe/download href starts with `/materials/` and returns HTTP 200; assert `document.documentElement.scrollWidth <= window.innerWidth` (0px horizontal overflow) at BOTH `375×812` (mobile) and `1280×800` (desktop) across catalog, module canvas, diagram cards, tables, formulas, and slide viewer.
3. `/home/antigravity/TEST_READY.md` — Published ONLY after full verification gate PASSES.

## Non-Goals / Boundaries
- Do NOT edit any implementation file (`src/`, `public/materials/`, `*.js`).
- Do NOT run `gcloud`.
- Do NOT hardcode fake test passes or mock away real assertions; tests MUST fail accurately against unimplemented S2 features and report structured per-test pass/fail diagnostics without crashing.
