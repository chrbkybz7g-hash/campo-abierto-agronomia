# Test Infrastructure — Proyecto del Agroestudiante (2.º Semestre E2E Suite)

## Overview
Opaque-box, requirement-driven **4-Tier E2E Verification Suite** located in `/home/antigravity/tests/e2e/`, validating all requirements in `ORIGINAL_REQUEST.md` and `PROJECT.md § Feature Inventory` for the **2.º Semestre** expansion (6 courses × 8 deep modules = 48 modules, 6 curated study banks, 9 new bespoke SVG diagrams + 13 unique S2 module diagram slots, 6 flagship 9-slide `.pptx` decks, 6 flagship 4-page `.pdf` manuals, and clean `res-doc-muestreo-plagas.pdf`).

## Verified Toolchain & Environment Prerequisites
All tools are pre-installed in `/home/antigravity` (zero external network access required; **NO `gcloud` commands**):
- **Python**: `/opt/pyenv/shims/python3` (`3.12.16`)
  - `playwright` (`1.65.2`) + Headless Chromium `159.0.8154.6` (`/opt/ms-playwright`)
  - `python-pptx` (`1.0.2`) for `.pptx` slide/shape/aspect/metadata validation
  - Pure Python stdlib (`base64`, `zlib`, `re`) PDF inspector handling chained `/Filter [ /ASCII85Decode /FlateDecode ]`, `DejaVuSans` TrueType `/ToUnicode` CMaps (`beginbfchar`/`beginbfrange`), `cp1252` WinAnsi fallback, and PDFDocEncoding / UTF-16BE `/Info` metadata
- **Bun**: `/usr/local/bun/bin/bun` (`1.2.14`) — runs `typecheck`, `build`, TS/ESM registry imports, TypeScript AST extraction (`typescript@^5.7.3`), and Vite preview (`/usr/local/bun/bin/bun x vite preview` — note `bunx` is not installed)
- **Node.js**: `/opt/nvm/current/bin/node` (`v22.23.5`) — runs `node --check` and ESM pack-merge evaluation

## Directory & Module Layout (`/home/antigravity/tests/e2e/`)
| File | Role |
|---|---|
| `tests/e2e/run_e2e.py` | Unified CLI runner supporting `--tier 1`, `--tier 2`, `--tier 3`, `--tier 4`, `--all`, `--json-out <path>`, `--port <port>` |
| `tests/e2e/common.py` | Shared constants (6 S2 courses, 12 flagship materials, 9 bespoke S2 SVG IDs, 13 S2 `modDiagramMap` slots, banned-term regexes), `TestResult`/`SuiteReport` dataclasses, Bun/Node subprocess helpers, pure-Python `inspect_pdf()`, and `VitePreviewServer` context manager (strict `try/finally` process teardown + live `/api/catalog` generator) |
| `tests/e2e/tier1_feature_coverage.py` | **Tier 1** — Build, typecheck, JS syntax, course registration & schema completeness, study banks completeness, flagship PPTX/PDF pack & disk presence (`public/materials/` + `dist/materials/`) |
| `tests/e2e/tier2_boundaries_integrity.py` | **Tier 2** — Exact MCQ `correctIndex` balance (`[4,4,4,4]`/`[2,2,2,2]`/`[6,6,6,6]`/`[1,1,1,1]`), global check/exam ID uniqueness across all 12 deep courses, zero duplicate pack IDs, zero stale `media-enrichment.js` S2 overrides, stale `cur-c02-quimica-org.pptx` removal, Firestore length limits, surgical ZERO banned-terms sweep across TS/banks/SVGs/packs/PPTX/PDF + `res-doc-muestreo-plagas.pdf`, zero repeated diagrams per course in `modDiagramMap`, valid `pickDiagramId` routing |
| `tests/e2e/tier3_integration_precision.py` | **Tier 3** — PPTX 16:9 geometry + 9 slides + `"2.º SEMESTRE"` cover + embedded cover picture + clean `core_properties`; PDF exact 4 pages + US Letter + clean `/Author (Proyecto del Agroestudiante)` + zero `(anonymous)`/`(unspecified)` + `DejaVuSans` Unicode font embedding; Headless Chromium CTM-aware `getBBox()` audit verifying ZERO `<text>` overflows of `<svg viewBox>` or tightest enclosing `<rect>` across every S2 SVG diagram |
| `tests/e2e/tier4_end_user_scenarios.py` | **Tier 4** — Full Playwright E2E flows at **Desktop (`1280×800`)** and **Mobile (`375×812`)**: live `/api/catalog` route + sandbox offline external-host handling (never masking real app/asset/React/JS errors), 0 `pageerror`, 0 unexpected `console.error`, 0 same-origin HTTP ≥400, unlock `"Vista previa de semestres"`, open all 6 S2 courses, step through modules (desktop sidebar + mobile drawer), answer `practiceChecks`, open `approvalExam`, open `Archivos y Videos`, launch each `(10 Diapositivas)` deck in `SlideDeckViewer` (assert 10 slides + `.pptx` HTTP 200), launch each `(4 páginas)` PDF manual (assert `iframe.pdf-viewer-frame` `/materials/...` + HTTP 200), verify zero visible banned terms in `document.body.innerText`, and assert **0px horizontal overflow** (`scrollWidth <= innerWidth`) across catalog, module canvas, diagram cards, tables, formulas, and slide viewer |

## How to Run
```bash
# Show CLI options
/opt/pyenv/shims/python3 /home/antigravity/tests/e2e/run_e2e.py --help

# Run individual tiers sequentially (recommended for M6 Phase 1)
/opt/pyenv/shims/python3 /home/antigravity/tests/e2e/run_e2e.py --tier 1
/opt/pyenv/shims/python3 /home/antigravity/tests/e2e/run_e2e.py --tier 2
/opt/pyenv/shims/python3 /home/antigravity/tests/e2e/run_e2e.py --tier 3
/opt/pyenv/shims/python3 /home/antigravity/tests/e2e/run_e2e.py --tier 4

# Run all 4 tiers in sequence with optional JSON report output
/opt/pyenv/shims/python3 /home/antigravity/tests/e2e/run_e2e.py --all --json-out /tmp/e2e_report.json
```

## Runtime Preview & Offline Sandbox Isolation (Tiers 3 & 4)
- Starts Vite preview via `/usr/local/bun/bin/bun x vite preview --port <free-port> --host 127.0.0.1 --strictPort` (dynamically picking an available ephemeral port unless `--port` is specified) inside a Python context manager that guarantees `SIGTERM`/`SIGKILL` cleanup even on exceptions.
- Builds `/api/catalog` JSON dynamically from the real repo modules (`seed-data.js`, `course-curriculum-pack.js`, `media-enrichment.js`, `real-documents-pack.js`, `stem-sciences-pack.js`) using the exact `server.js:18-30` merge + `VERIFIED_MEDIA_URLS` override + `published === true` + descending `createdAt` sort logic.
- Neutralizes ONLY sandbox-blocked external HTTPS hosts (`fonts.googleapis.com`, `fonts.gstatic.com`, `www.google.com/images/cleardot.gif*`, `firestore.googleapis.com`) and allowlists ONLY the single narrow `@firebase/firestore` `[code=unavailable]` offline message — never masking React errors, JS exceptions, same-origin 404s, or app logic errors.

## Exit Codes & Reporting
- Exit `0`: Every executed check in the requested tier(s) PASSED.
- Exit `1`: One or more checks FAILED (crisp per-check `PASS`/`FAIL` diagnostic output with exact failing file/course/field details; never crashes with unhandled tracebacks on unimplemented S2 items).
- Exit `2`: CLI usage error or missing fatal runtime prerequisite.
