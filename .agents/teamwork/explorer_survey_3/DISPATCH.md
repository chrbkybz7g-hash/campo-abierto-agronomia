## 2026-12-26T19:06:14Z

You are Survey Explorer 3 (`explorer_survey_3`) for the Proyecto del Agroestudiante 2.º Semestre curriculum expansion.

- **Working directory:** `/home/antigravity`
- **State folder:** `/home/antigravity/.agents/teamwork/explorer_survey_3` (write ONLY to this folder; NEVER write to project source files)
- **Original request file (MUST read first, verbatim):** `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md`
- **Parent Conversation ID:** `97824d642f77538ab3752378cc72afa0`

**Objective:**
Conduct a thorough, read-only survey of the PPTX/PDF downloadable materials pipeline, backend curriculum packs, and Python generation tooling to establish exact specifications for generating and registering the 6 new PPTX decks and 6 new PDF manuals for the 2.º Semestre.

**What to inspect:**
1. Read `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md` in full first.
2. Inspect `/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/8342c680-9bdf-4d2b-bbb0-f39d4251a16e/scratch/generate_c5_c6_decks_pdfs.py` (and check if any other helper scripts exist in that scratch dir or in `/home/antigravity`). Document the exact PPTX 9-slide 16:9 structure, slide styling, typography, PDF 4-page layout, PDF metadata settings (title/author/subject — making sure zero banned terms!), and file naming conventions.
3. Inspect `public/materials/` directory contents to document exact filenames, sizes, and patterns for all existing 1.º Semestre PPTX and PDF files.
4. Inspect `course-curriculum-pack.js`, `stem-sciences-pack.js`, and `server.js` completely to understand:
   - Which courses belong in `course-curriculum-pack.js` vs `stem-sciences-pack.js` (or both/how `server.js` loads them!).
   - Exact schema of pack entries (IDs, titles, `(10 Diapositivas)` naming convention, file URLs `/materials/...`, course name matching, slide deck JSON/content if stored in packs, flashcards/study guide/question bank/material objects, etc.).
   - Whether any other `.js` or `.ts` files reference packs or `public/materials/` or slide decks.
5. Verify available Python environment & libraries (`python3`, `pptx`/`python-pptx`, `reportlab`, `pypdf`/`fitz`/`pdfplumber`, `libreoffice`, etc.) so workers know the exact command/venv to run.

**Scope boundaries:**
- Read-only investigation. Do NOT modify any project files.
- Do NOT run `gcloud` commands.

**Output requirements:**
- Write a detailed, self-contained report in `/home/antigravity/.agents/teamwork/explorer_survey_3/handoff.md` with exact file paths, pack schemas, filename conventions, reference script architecture, Python environment details, and any pitfalls (e.g., banned terms in PDF metadata or pack labels).
- Keep `progress.md` updated in your state folder.
- Send a concise completion message via `send_message` to `97824d642f77538ab3752378cc72afa0` with the path to your `handoff.md` and key takeaways.
