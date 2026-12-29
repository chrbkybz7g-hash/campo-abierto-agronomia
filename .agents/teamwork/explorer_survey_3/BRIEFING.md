# BRIEFING — 2026-12-26T19:10:00Z

## Mission
Conduct a read-only survey of the PPTX/PDF downloadable materials pipeline, backend curriculum packs (`course-curriculum-pack.js`, `stem-sciences-pack.js`, `server.js`), and Python generation tooling for the Proyecto del Agroestudiante 2.º Semestre curriculum expansion.

## 🔒 My Identity
- Archetype: Explorer (Survey Explorer 3)
- Roles: Investigation, Synthesis
- Working directory: `/home/antigravity`
- State folder: `/home/antigravity/.agents/teamwork/explorer_survey_3`
- Original parent: `97824d642f77538ab3752378cc72afa0`
- Milestone: 2.º Semestre Curriculum Expansion — Survey Phase

## 🔒 Key Constraints
- Read-only investigation — do NOT modify any project files
- Write ONLY to `/home/antigravity/.agents/teamwork/explorer_survey_3`
- Do NOT run `gcloud` commands
- Check for banned terms in PDF metadata, pack labels, and reference scripts

## Current Parent
- Conversation ID: `97824d642f77538ab3752378cc72afa0`
- Updated: 2026-12-26T19:10:00Z

## Investigation State
- **Explored paths**:
  - `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md`
  - `/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/8342c680-9bdf-4d2b-bbb0-f39d4251a16e/scratch/` (`generate_c5_c6_decks_pdfs.py`, `generate_c3_c4_decks_pdfs.py`, `generate_flagship_decks_pdfs.py`, `generate_materials.py`)
  - `/home/antigravity/public/materials/` & `/home/antigravity/dist/materials/` (all 41 files audited)
  - `/home/antigravity/server.js`, `course-curriculum-pack.js`, `stem-sciences-pack.js`, `media-enrichment.js`, `seed-data.js`, `real-documents-pack.js`, `firestore.rules`, `vite.config.ts`, `package.json`
  - `/home/antigravity/src/App.tsx`, `src/components/SlideDeckViewer.tsx`, `src/components/PensumExplorer.tsx`, `src/courseVisuals.ts`, `/home/antigravity/public/images/`
  - Python 3.12.16 environment, packages, fonts, and CLI binaries
- **Key findings**:
  - 9-slide 16:9 PPTX + 8 `DIAPOSITIVA 1..8` blocks in pack `body` → 10 interactive slides in `SlideDeckViewer.tsx`; 4-page Letter PDF (`PageBreak` after modules 2, 4, 6).
  - Pack split: `stem-sciences-pack.js` (Cálculo I, Química Orgánica) vs `course-curriculum-pack.js` (Anatomía y Morfología Vegetal, Comunicación Científica, Entomología General, Prácticas Agronómicas II).
  - Critical traps found: (1) `media-enrichment.js` overrides `cur-c02-anatomia`, `cur-c02-comunicacion`, `cur-c02-quimica-org`; (2) `generate_c3_c4_decks_pdfs.py` hardcodes `1.º SEMESTRE` and runs at top level; (3) `c02-04/05/06` map to `.svg` covers in `courseVisuals.ts` (must use raster `.jpg` from `public/images/`); (4) `App.tsx` `resolveMaterialHref` only strips `https://agroestudiante-umg.cloud.run` or accepts `/materials/...` directly (recommend `/materials/<file>` for zero `umg`); (5) `server.js` upserts but never deletes Firestore docs, so upgrade existing IDs in place; (6) `DejaVuSans.ttf` is installed for crisp math/chem Unicode glyphs in ReportLab PDFs.
  - Python 3.12.16 has `python-pptx 1.0.2`, `reportlab 5.1.3`, `pillow 13.0.0`, `lxml 6.2.1` ready to go; no `pypdf`/`fitz`/`libreoffice`/`cairosvg`.
- **Unexplored areas**: None within survey scope.

## Key Decisions Made
- Completed full read-only audit and authored self-contained 5-component `handoff.md`.

## Artifact Index
- `/home/antigravity/.agents/teamwork/explorer_survey_3/DISPATCH.md` — Dispatch record
- `/home/antigravity/.agents/teamwork/explorer_survey_3/BRIEFING.md` — Working memory
- `/home/antigravity/.agents/teamwork/explorer_survey_3/progress.md` — Liveness log
- `/home/antigravity/.agents/teamwork/explorer_survey_3/handoff.md` — Final 5-component survey report (complete)
