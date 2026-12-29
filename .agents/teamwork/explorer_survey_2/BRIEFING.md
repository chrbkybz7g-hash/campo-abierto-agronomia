# BRIEFING — 2026-12-26T19:09:00Z

## Mission
Read-only codebase survey of the SVG diagram system (`AgronomyDiagram.tsx`), UI components (`PensumExplorer.tsx`, `SlideDeckViewer.tsx`, `App.tsx`, `index.css`, `courseVisuals.ts`), banned terms baseline, and verification/testing tool availability for the Proyecto del Agroestudiante 2.º Semestre curriculum expansion.

## 🔒 My Identity
- Archetype: explorer
- Roles: Investigation, Synthesis
- Working directory: /home/antigravity
- State folder: /home/antigravity/.agents/teamwork/explorer_survey_2
- Original parent: 97824d642f77538ab3752378cc72afa0
- Milestone: Survey & Architecture Specification (2.º Semestre Expansion)

## 🔒 Key Constraints
- Read-only investigation — do NOT modify any project source files
- Write ONLY to `/home/antigravity/.agents/teamwork/explorer_survey_2`
- Do NOT run `gcloud` commands
- Must read `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md` verbatim first

## Current Parent
- Conversation ID: 97824d642f77538ab3752378cc72afa0
- Updated: 2026-12-26T19:09:00Z

## Investigation State
- **Explored paths**: `ORIGINAL_REQUEST.md`, `src/components/AgronomyDiagram.tsx`, `src/components/PensumExplorer.tsx`, `src/components/SlideDeckViewer.tsx`, `src/courseVisuals.ts`, `src/App.tsx`, `src/index.css`, `src/progressiveCourses.ts`, `src/courseStudyBanks.ts`, `src/studyEngine.ts`, `src/components/StudyStudio.tsx`, `server.js`, `package.json`, `index.html`, `firestore.rules`, `course-syllabus-data.js`, `seed-data.js`, `course-curriculum-pack.js`, `stem-sciences-pack.js`, `real-documents-pack.js`, `media-enrichment.js`, `public/images/`, `public/materials/`.
- **Key findings**:
  - 15 existing SVG diagrams in `AgronomyDiagram.tsx` (`viewBox="0 0 680 250..265"`). Empirical Chromium px/char limits measured.
  - `PensumExplorer.tsx:676-694` `modDiagramMap` maps exact `mod.id` strings to `DiagramId` (returns `null` when absent; S1 uses 1–2 diagrams/course). `DEEP_PROGRESSIVE_COURSES` lookup is 100% dynamic.
  - `SlideDeckViewer.tsx:19-71` parses `article.body` (`DIAPOSITIVA N —` blocks), NOT `.pptx` binaries. 8 blocks → 10 interactive slides (1 cover + 8 content + 1 closing).
  - All 6 S2 covers ALREADY exist uniquely in `src/courseVisuals.ts` and on disk.
  - 5 S2 courses missing from `src/courseStudyBanks.ts` (`'cálculo i'` already exists).
  - Banned terms: Visible UI is CLEAN; **3 legacy S2 `.pptx` files** (`cur-c02-anatomia.pptx`, `cur-c02-quimica-org.pptx`, `stem-calc1-presentacion.pptx`) contain `"UMG"` in slide text and must be replaced!
  - Python Playwright + Chromium 159.0.8154.6, `python-pptx`, `reportlab`, `bun`, `node`, `curl` all installed and verified working!
- **Unexplored areas**: None (survey complete).

## Key Decisions Made
- Provided both Option A (recommended 8 new bespoke diagrams matching S1 density) and Option B (full 8-per-course unique catalog) in `handoff.md` so the orchestrator can choose cleanly.
- Verified Chromium Playwright launch directly and recommended `page.route('**/api/catalog')` + `vite preview` for reliable zero-Firestore runtime + SVG `getBBox()` + 0px mobile overflow testing.

## Artifact Index
- `/home/antigravity/.agents/teamwork/explorer_survey_2/DISPATCH.md` — Dispatch message log
- `/home/antigravity/.agents/teamwork/explorer_survey_2/progress.md` — Heartbeat and completion log
- `/home/antigravity/.agents/teamwork/explorer_survey_2/handoff.md` — Complete 5-component survey handoff report
