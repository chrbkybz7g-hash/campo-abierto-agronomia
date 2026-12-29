# Survey Explorer 2 Handoff — SVG Diagram System, UI Wiring, Banned Terms Baseline & Verification Tools

**Executive Summary:** The codebase already has a clean full-page LMS workspace (`PensumExplorer.tsx` + `index.css`) with dynamic semester progression, all 6 Semester 2 covers uniquely mapped and present on disk (`courseVisuals.ts`), and 15 responsive SVG diagrams in `AgronomyDiagram.tsx` (`viewBox="0 0 680 250..265"`). To integrate all 6 Semester 2 courses cleanly, UI wiring requires extending `AgronomyDiagram.tsx` + `PensumExplorer.tsx`'s `modDiagramMap` (and `pickDiagramId`), adding 5 missing entries to `src/courseStudyBanks.ts`, replacing 3 legacy Semester 2 `.pptx` files that currently contain banned `"UMG"` text, and ensuring every new `.pptx` pack article has 8 `DIAPOSITIVA N —` blocks for `SlideDeckViewer` (yielding 10 interactive slides). Runtime rendering, SVG `getBBox()` overflow checks, and 0px mobile overflow checks can be run directly using pre-installed **Python Playwright + Chromium 159**.

---

## 1. Observation

### 1.1 SVG Diagram System (`src/components/AgronomyDiagram.tsx`, 821 lines)

- **Exports:**
  - `export type DiagramId` (`src/components/AgronomyDiagram.tsx:4-19`) — union of **15** exact diagram IDs.
  - `export function pickDiagramId(courseOrTitle: string, area: AgronomyArea): DiagramId` (`lines 21-202`) — keyword- and area-based selector used in non-deep syllabus view (`PensumExplorer.tsx:1025`), resource reader (`App.tsx:1316`), and `StudyStudio.tsx`.
  - `export const AgronomyDiagram: React.FC<{ diagramId: DiagramId; compact?: boolean }>` (`lines 272-820`) — renders `<figure className="agro-diagram-card">`, header `DIAGRAM_META[diagramId].title`, responsive `<svg viewBox="...">`, and `<figcaption>` with `DIAGRAM_META[diagramId].caption`.
  - Metadata map: `const DIAGRAM_META: Record<DiagramId, { title: string; caption: string }>` (`lines 209-270`).

- **Complete Catalog of All 15 Existing Diagrams:**

| # | `DiagramId` | Lines | `viewBox` | Theme / Palette | Visual Layout |
|---|---|---|---|---|---|
| 1 | `algebra_formulas` | 282–325 | `0 0 680 265` | Warm cream `#f7f4ec` + forest `#173526`/`#204531` | 2×2 card grid (316×112 / 316×110) + mini linear plot |
| 2 | `calculus_curves` | 327–358 | `0 0 680 260` | Cream `#f7f4ec` + white/forest split | 2-panel (314×228 each): derivative max curve & integral shaded area |
| 3 | `physics_mechanics_fluids` | 360–385 | `0 0 680 255` | Cream `#f7f4ec` + forest/blue-stroke split | 2-panel (314×223 each): mechanics formulas & hydrostatics |
| 4 | `chemistry_ph_solutions` | 387–422 | `0 0 680 255` | Cream `#f7f4ec` + 5-color pH bar + 2 bottom cards | Top 5-segment pH bar + 2×(308×130) bottom boxes (solutions & functional groups) |
| 5 | `statistics_distribution` | 424–451 | `0 0 680 250` | Cream `#f7f4ec` + white/forest split | Left Gauss curve (346×218) + right formulas panel (282×218) |
| 6 | `soil_profile` | 453–487 | `0 0 680 250` | Cream `#f7f4ec` + earth horizon layers | Left 4 horizons O/A/B/C (w=380) + right 2 sampling callouts (w=222) |
| 7 | `leaf_deficiencies` | 489–529 | `0 0 680 250` | Cream `#f7f4ec` + botanical center + side callouts | Center stylized plant + 224-wide left/right mobile vs immobile panels |
| 8 | `irrigation_balance` | 531–564 | `0 0 680 250` | Cream `#f7f4ec` + horizontal bar chart | Left 4 efficiency bars + right 132×190 forest formula sidebar |
| 9 | `ipm_pyramid` | 566–584 | `0 0 680 250` | Cream `#f7f4ec` + 4-tier terracotta/gold/leaf/forest | Centered 4-tier pyramid + right annotation |
| 10 | `agroforestry_system` | 586–617 | `0 0 680 250` | Soft sky `#edf4ee` + hillside illustration | Sloped terrain, Inga shade tree, coffee bushes, Vetiver barrier + 270×68 box |
| 11 | `experimental_blocks` | 619–656 | `0 0 680 250` | Cream `#f7f4ec` + slope arrow + 3×4 treatment grid | Left vertical slope arrow + 3 rows × 4 colored tiles (126×40) |
| 12 | `machinery_management` | 658–688 | `0 0 680 250` | Cream `#f7f4ec` + forest/white split | Left 305×214 Ce formula + right 310×214 4-pillar list |
| 13 | `plant_cell_osmosis` | 690–709 | `0 0 680 250` | Cream `#f7f4ec` + 2 symmetric 280×206 cards | Left turgid cell vs right plasmolyzed cell |
| 14 | `human_dev_leadership` | 711–758 | `0 0 680 260` | Cream `#f7f4ec` + white/forest split | Left 2×2 Eisenhower matrix (140×84 tiles) + right 4 situational rows (284×34) |
| 15 | `cad_coordinates_parcel` | 760–814 | `0 0 680 265` | Dark CAD slate `#10202b` + cyan `#5cc4e8` | Left 350×232 coordinate grid/PLINE + right 282×232 CAD workflow steps |

- **SVG Styling & Safe Character/Width Limits (Empirically Measured in Headless Chromium 159):**
  - Container CSS (`src/index.css:2132-2173`): `.agro-diagram-svg-wrap svg { width: 100%; height: auto; display: block; border-radius: 8px; }`. Font family inherits `--font-body` (`Plus Jakarta Sans, system-ui, ...`, `src/index.css:26`).
  - Palette tokens: Canvas `#f7f4ec`, Forest `#173526`, Forest-mid `#234d37`, Leaf `#2e6b48`, Terracotta `#b85628`, Gold `#f3df9e` / `#c9922b`, Card white `#fffdf8`, Ink `#1c241b` / `#434e40`.
  - Standard `viewBox`: **`0 0 680 260`** (or `250`–`265` height; outer margin `16`–`18px` on all sides, inner card padding `12`–`16px`).
  - Empirical character width measurements in Chromium (`Plus Jakarta Sans` / `system-ui` fallback):

| `fontSize` | Weight | Uppercase px/char | Mixed-case px/char | Max safe chars in 288px inner width (2-col box) | Max safe chars in 254px inner width | Max safe chars in 180px inner width (3-col box) |
|---|---|---|---|---|---|---|
| `8.8` | 400 / 700 | 5.24 / 5.82 | 4.69 / 5.20 | 58 / 52 (mixed) | 51 / 46 | 36 / 32 |
| `9.5` | 400 / 700 | 5.66 / 6.29 | 5.08 / 5.62 | 53 / 48 (mixed) | 47 / 42 | 33 / 30 |
| `10.0` | 400 / 700 | 5.96 / 6.62 | 5.33 / 5.92 | 51 / 46 (mixed) | 45 / 40 | 31 / 28 |
| `10.5` | 400 / 700 | 6.26 / 6.95 | 5.60 / 6.22 | 48 / 44 (mixed) | 42 / 38 | 30 / 27 |
| `11.0` | 400 / 700 | 6.55 / 7.28 | 5.87 / 6.51 | 46 / 41 (mixed) | 40 / 36 | 28 / 26 |
| `11.5` | 700–800 | 7.61 | 6.80 | 35 (UPPER) / 39 (mixed) | 31 (UPPER) / 35 | 22 (UPPER) / 24 |
| `12.0` | 700–800 | 7.94 | 7.10 | 34 (UPPER) / 38 (mixed) | 30 (UPPER) / 33 | 21 (UPPER) / 23 |
| `12.5` | 700–800 | 8.27 | 7.40 | 32 (UPPER) / 36 (mixed) | 28 (UPPER) / 32 | 20 (UPPER) / 22 |
| `13.0` | 700–800 | 8.60 | 7.69 | 31 (UPPER) / 35 (mixed) | 27 (UPPER) / 31 | 19 (UPPER) / 21 |

  *(Conservative safety factor: reserve ≥10px inner right margin; never exceed `boxInnerWidth - 10` in Chromium `text.getBBox().width`. Remember WebFont `Plus Jakarta Sans` can be ~5–8% wider than Linux `system-ui`, so target ≤90% of box inner width!)*

- **Current `pickDiagramId` behavior for Semester 2 courses (`AgronomyDiagram.tsx:21-202`):**
  - `'Anatomía y Morfología Vegetal'` → hits `t.includes('anatomía')` (`line 170`) → `plant_cell_osmosis` (should be updated to a dedicated plant anatomy diagram).
  - `'Cálculo I'` → hits `t.includes('cálculo')` (`line 56`) → `calculus_curves` (already accurate).
  - `'Comunicación Científica'` → hits `t.includes('comunicación')` (`line 151`) → **`machinery_management`** (**mismatch!** Should route to a dedicated scientific communication / IMRyD diagram).
  - `'Entomología General'` → hits `t.includes('entomolog')` (`line 127`) → `ipm_pyramid` (better routed to a dedicated insect morphology/metamorphosis diagram).
  - `'Prácticas Agronómicas II'` → falls through to `area === 'Producción de Cultivos'` (`line 195`) → `agroforestry_system` (better routed to a dedicated crop husbandry/pruning/yield diagram).
  - `'Química Orgánica'` → hits `t.includes('química')` (`line 76`) → `chemistry_ph_solutions` (can route `t.includes('orgánica') || t.includes('organica')` to a dedicated organic chemistry diagram BEFORE generic `química`).

---

### 1.2 `PensumExplorer.tsx` Inspection (`src/components/PensumExplorer.tsx`, 1654 lines)

- **`modDiagramMap` (`lines 676-694`):**
  ```tsx
  const modDiagramMap: Record<string, ReturnType<typeof pickDiagramId>> = {
    'alg-m7': 'algebra_formulas',
    'alg-m8': 'chemistry_ph_solutions',
    'bio-m4': 'plant_cell_osmosis',
    'dhp-m4': 'human_dev_leadership',
    'cad-m2': 'cad_coordinates_parcel',
    'pa1-m2': 'soil_profile',
    'pa1-m6': 'irrigation_balance',
    'qi-m6': 'chemistry_ph_solutions'
  };
  const specificDiagram = modDiagramMap[activeDeepModule.id];
  if (!specificDiagram) return null;
  ```
  - **Key mechanism:** Maps exact `ProgressiveModule.id` strings (`<prefix>-m1` .. `<prefix>-m8`) to a `DiagramId`. Any module ID NOT in `modDiagramMap` renders `null` (no diagram). Zero repetition inside a course is guaranteed by ensuring every mapped module ID within a course points to a distinct `DiagramId`.
  - **Important observation on Semester 1:** Semester 1 courses use 1–2 diagrams per course in `modDiagramMap` (8 total entries across 48 modules), NOT 8 per course. See Section 4 for both Option A (matching S1 pattern) and Option B (full 8-unique-diagrams-per-course catalog).

- **Consumption of `DEEP_PROGRESSIVE_COURSES` and `courseStudyBanks`:**
  - `PensumExplorer.tsx:270` and `1573`: dynamically looks up `DEEP_PROGRESSIVE_COURSES[course.name.toLowerCase()]`. **No hardcoded Semester 1 course lists** exist anywhere in `PensumExplorer.tsx`! Adding the 6 Semester 2 keys to `src/progressiveCourses.ts` automatically upgrades all 6 Semester 2 courses to the full 8-module LMS workspace and shows the `"8 módulos completos"` badge on their catalog cards (`line 1607`).
  - Semester locking (`lines 183-196`, `295-302`, `1453-1482`): dynamic loop `sem = 1..9`. Includes `"Vista previa de semestres"` button (`previewAllSemesters`, `lines 137, 1439-1449`) that unlocks all 10 semesters immediately for navigation and testing.
  - `courseStudyBanks.ts` is NOT imported by `PensumExplorer.tsx`; it is consumed by `src/studyEngine.ts:714` (`COURSE_STUDY_BANKS[courseName.toLowerCase()]`), which serves `StudyStudio.tsx` (Pruebas tab) and non-deep fallback exams (`PensumExplorer.tsx:286`). Currently `src/courseStudyBanks.ts` has 10 courses: `'cálculo i'` already exists (`lines 114-206`), while **5 Semester 2 courses are missing**:
    1. `'anatomía y morfología vegetal'`
    2. `'comunicación científica'`
    3. `'entomología general'`
    4. `'prácticas agronómicas ii'`
    5. `'química orgánica'`

- **Downloadable PPTX/PDF Materials Flow (`PensumExplorer.tsx:247-257, 1110-1216` & `App.tsx:67-73, 1175-1325`):**
  - `App.tsx:172` fetches `/api/catalog` (served by `server.js:158-185`, which merges `seed-data.js`, `course-curriculum-pack.js`, `media-enrichment.js`, `real-documents-pack.js`, `stem-sciences-pack.js`) and subscribes to Firestore `articles`.
  - `PensumExplorer.tsx:247-252` filters `articles` by `a.courseName?.toLowerCase() === activeCourse.name.toLowerCase()` and renders them in Tab 2 (`Archivos y Videos`).
  - Clicking a card opens `App.tsx` Full-Screen Reader (`lines 1175-1409`):
    - `resolveMaterialHref(url)` (`App.tsx:67-73`) strips `https://agroestudiante-umg.cloud.run` so `/materials/<file>` resolves same-origin from `public/materials/` (copied to `dist/materials/`).
    - **Crucial detail from `firestore.rules:85-91`:** `isValidResourceUrl` enforces `^https://...` (non-empty) for Firestore docs, while `App.tsx:1178` checks `isLocalPdf = resolvedHref.startsWith('/materials/') && resolvedHref.endsWith('.pdf')`. Therefore, local material URLs in pack files MUST either keep `https://agroestudiante-umg.cloud.run/materials/<file>` (which `resolveMaterialHref` already strips and never shows in visible UI) OR, if using a clean domain like `https://agroestudiante.cloud.run/materials/<file>`, update `resolveMaterialHref` in `App.tsx:69` to strip BOTH prefixes!
    - Notice `server.js:24-29`: `VERIFIED_MEDIA_URLS` in `media-enrichment.js` OVERRIDES `item.resourceUrl` by article `id`! Check `media-enrichment.js:15,16,30` — it currently maps `cur-c02-anatomia`, `cur-c02-quimica-org`, and `cur-c02-comunicacion` to legacy filenames.

---

### 1.3 `SlideDeckViewer.tsx`, `courseVisuals.ts`, `App.tsx`, `index.css`

- **`SlideDeckViewer.tsx` (`src/components/SlideDeckViewer.tsx`, 254 lines):**
  - Does **NOT** parse `.pptx` binaries! `parseSlides(article)` (`lines 19-71`) parses `article.body` text:
    - Slide 1 (`kind: 'cover'`): title (stripping `^Presentación(\s+de\s+clase)?:\s*`), `article.summary`, and `getCourseVisual(...)` image.
    - Slides 2..(N+1) (`kind: 'content'`): splits `article.body` on `/(?=DIAPOSITIVA\s+\d+\s*[—–-])/i` (`line 32`), extracts heading via `/^DIAPOSITIVA\s+\d+\s*[—–-]\s*(.+)$/i` (`line 44`), strips leading `•`, `-`, `*` from bullets (`line 48`).
    - Final slide (`kind: 'closing'`): static 3-bullet call-to-action.
  - **Exact 9-slide PPTX ↔ 10-slide Web Viewer Contract:**
    - Put **8 `DIAPOSITIVA 1 — ...` through `DIAPOSITIVA 8 — ...` blocks** in `article.body` → `SlideDeckViewer` renders **10 interactive slides** (`1 cover + 8 content + 1 closing`).
    - Generate a **9-slide 16:9 `.pptx`** (`1 cover + 8 content slides`) in `public/materials/` and wire `downloadHref` (passed from `App.tsx:1238`) so the `"Descargar PowerPoint (.pptx)"` button works.
    - Title the article `Presentación Completa (10 Diapositivas): ...` (matches Semester 1 entries `cur-pa1-presentacion`, `stem-qi-presentacion`, etc.).

- **Existing Semester 2 Pack Articles & Materials Audit:**
  - `course-curriculum-pack.js` currently has 5 S2 entries:
    - `cur-c02-anatomia` (`presentacion`, only **4** `DIAPOSITIVA` blocks; mapped via `media-enrichment.js:15` to legacy 6-slide `cur-c02-anatomia.pptx`)
    - `cur-c02-quimica-org` (`presentacion`, only **3** `DIAPOSITIVA` blocks; mapped via `media-enrichment.js:16` to legacy 5-slide `cur-c02-quimica-org.pptx`)
    - `cur-c02-comunicacion` (`documento`, mapped via `media-enrichment.js:30` to `cur-c02-comunicacion.pdf`)
    - `cur-c02-calculo1` (`ejercicio`)
    - `ext-icta-maiz-oriente` (`documento`, Prácticas Agronómicas II, external ICTA PDF)
  - `stem-sciences-pack.js` currently has 4 S2 entries:
    - `stem-calc1-presentacion` (`presentacion`, only **3** `DIAPOSITIVA` blocks, points to legacy 5-slide `stem-calc1-presentacion.pptx`)
    - `stem-calc1-openstax` (`documento`, OpenStax PDF), `stem-calc1-video` (`video`), `stem-qo-video` (`video`)
  - `real-documents-pack.js` has 1 S2 entry: `pdf-icta-picudo-frijol` (`documento`, Entomología General).
  - **Missing S2 downloadable decks/manuals:** `Entomología General`, `Prácticas Agronómicas II`, `Comunicación Científica` (no PPTX), and `Anatomía y Morfología Vegetal`, `Cálculo I`, `Química Orgánica` (no 4-page local manual PDF; plus their existing PPTXs are legacy 5–6 slide files with banned text!).

- **Semester 2 Unique Covers (`src/courseVisuals.ts:60-66, 140-145`):**
  - **ALL 6/6 courses ALREADY have unique covers mapped AND verified present on disk:**
    - `c02-01` (`anatomía y morfología vegetal`) → `public/images/curso-anatomia.jpg` (735 KB)
    - `c02-02` (`cálculo i`) → `public/images/curso-calculo.jpg` (711 KB)
    - `c02-03` (`comunicación científica`) → `public/images/curso-comunicacion.jpg` (752 KB)
    - `c02-04` (`entomología general`) → `public/images/covers/c02-04.svg` (8.5 KB)
    - `c02-05` (`prácticas agronómicas ii`) → `public/images/covers/c02-05.svg` (3.1 KB)
    - `c02-06` (`química orgánica`) → `public/images/covers/c02-06.svg` (8.2 KB)
  - No changes needed to `src/courseVisuals.ts`!

- **Banned Terms Baseline Audit (`"UMG"`, `"Mariano Gálvez"`, `"Flashcards"`, `"Flashka"`):**
  - **Visible UI (`src/`, `index.html`):** **CLEAN (0 visible occurrences)!**
    - All matches in `src/` are internal TypeScript symbols/CSS classes/comments (`FlashcardItem`, `AREA_FLASHCARDS`, `mode === 'flashcards'`, `.flashcard-3d`, `// Flashka core loop!`, `App.tsx:69` URL prefix stripper). The visible tab button in `StudyStudio.tsx:532` already reads `"Preguntas de Repaso"`.
  - **Pack files (`course-curriculum-pack.js`, `stem-sciences-pack.js`, `media-enrichment.js`):** **CLEAN in titles/summaries/bodies (0 occurrences)**; only internal `resourceUrl` domain strings use `https://agroestudiante-umg.cloud.run/materials/...` (stripped by `App.tsx:69` before DOM rendering).
  - **CRITICAL FINDING — Legacy Semester 2 `.pptx` Binaries in `public/materials/`:**
    - `public/materials/cur-c02-anatomia.pptx` (6 slides): **CONTAINS `"UMG"`** on slides 1–6 (`'PROYECTO DEL AGROESTUDIANTE · UMG GUATEMALA'`, `'Facultad de Agronomía · UMG'`, `'agroestudiante-umg.cloud.run'`).
    - `public/materials/cur-c02-quimica-org.pptx` (5 slides): **CONTAINS `"UMG"`** on slides 1–5.
    - `public/materials/stem-calc1-presentacion.pptx` (5 slides): **CONTAINS `"UMG"`** on slides 1–5.
    - `public/materials/cur-c02-comunicacion.pdf`: **CLEAN** (0 hits in metadata or decompressed streams; `/Author (Proyecto del Agroestudiante)`).
    - All Semester 1 rebuilt `.pptx` and `.pdf` files (`cur-pa1-*`, `cur-dhp-*`, `cur-cad-*`, `stem-qi-*`, `stem-alg-*`, `stem-bio-*`) are **CLEAN** (9 slides, 0 banned terms).
    - **Actionable implication:** When generating the 6 new Semester 2 9-slide `.pptx` decks, either **overwrite** `cur-c02-anatomia.pptx`, `cur-c02-quimica-org.pptx`, and `stem-calc1-presentacion.pptx` in place (and update their pack entries to 8 `DIAPOSITIVA` blocks) OR replace their references in `course-curriculum-pack.js`, `stem-sciences-pack.js`, and `media-enrichment.js` so no Semester 2 course serves a legacy UMG-branded deck!

- **Mobile Responsiveness CSS & Breakpoints (`src/index.css`, 3544 lines):**
  - **Breakpoints:**
    - `@media (max-width: 920px)` (`lines 3488-3543`): collapses `.workspace-split` (`295px minmax(0,1fr)` → `1fr`), hides `.workspace-sidebar`, shows `.workspace-mobile-drawer`, stacks `.lesson-intro-grid`, `.key-terms-grid`, `.lesson-recap-grid` to `1fr`, unsticks `.workspace-topbar`, wraps `.workspace-tabs`.
    - `@media (max-width: 900px)` (`lines 1196-1261`, `2116-2129`): hides `.desktop-nav`, shows 6-col `.mobile-bottom-nav`, stacks hero/study/tool/qa grids to `1fr`.
    - `@media (max-width: 720px)` (`lines 1728-1817`, `2540-2548`): compacts header/brand, collapses `.slide-frame-cover` & `.slide-content-grid` to `1fr`, hides `.slide-aside`, enables horizontal scroll on `.slide-dots-row`.
  - **Overflow guards already in place:** `min-width: 0` on `.lesson-canvas` (`line 2916`), `.syllabus-item-text` (`line 2841`), `.workspace-topbar-left` (`line 2588`); `overflow-x: auto` on `.lesson-table-wrap` (`line 3097`) and `.formula-card-expr` (`line 3164`); `width: 100%; height: auto` on `.agro-diagram-svg-wrap svg` (`line 2159`).
  - **Watch-outs for narrow 320px–375px screens:**
    - `.articles-grid` uses `minmax(310px, 1fr)` (`line 572`), `.workspace-materials-grid` uses `minmax(300px, 1fr)` (`line 3380`), `.courses-grid` uses `minmax(295px, 1fr)` (`line 795`) — safe at `375px` (`375 - 43.2px padding = 331.8px > 310px`), tight on `320px`. Long unbroken strings (e.g., long IUPAC chemical names or URLs inside `<p>`, `<td>`, or `<code>`) should avoid forcing container expansion; keep tables/formulas inside `.lesson-table-wrap` / `.formula-card-expr`.

---

### 1.4 Verification Environment & Tools Availability

| Tool / Package | Status | Version / Path | Use Case |
|---|---|---|---|
| `node` | **INSTALLED** | `v22.23.5` (`/opt/nvm/current/bin/node`) | `node --check` syntax checks, pack/schema validation |
| `bun` | **INSTALLED** | `1.2.14` (`/usr/local/bun/bin/bun`) | `typecheck` (`tsc --noEmit`), `build` (`vite build`) |
| `python3` | **INSTALLED** | `3.12.16` (`/opt/pyenv/shims/python3`) | PPTX/PDF generation, auditing, Playwright E2E tests |
| `playwright` (Python) | **INSTALLED & VERIFIED** | Chromium `159.0.8154.6` (`/opt/ms-playwright`) | Headless browser runtime tests, console errors, `getBBox()` SVG overflow audit, 0px mobile overflow check |
| `google-chrome` | **INSTALLED** | `/usr/bin/google-chrome` | Available fallback |
| `python-pptx` | **INSTALLED** | `pptx` import OK | Build & audit 9-slide 16:9 `.pptx` decks |
| `reportlab` | **INSTALLED** | `reportlab` import OK | Build 4-page `.pdf` manuals |
| `PIL` (Pillow) / `lxml` | **INSTALLED** | import OK | Image inspection, XML/SVG parsing |
| `curl` | **INSTALLED** | `/usr/bin/curl` | HTTP checks against local Vite preview / Express |
| Node `playwright`/`puppeteer`/`vitest`/`jsdom` | Missing | — | Not needed — use Python Playwright + Vite preview! |
| Python `fitz` / `pypdf` | Missing | — | Use stdlib `zlib` + regex for PDF stream text audit |

---

## 2. Logic Chain

1. **Zero-repeat diagram wiring in `PensumExplorer.tsx`** (`Obs 1.2`): Because `modDiagramMap` maps `activeDeepModule.id -> DiagramId` and returns `null` when absent, any new Semester 2 course added to `DEEP_PROGRESSIVE_COURSES` will show **zero** diagrams in its modules unless its module IDs are explicitly added to `modDiagramMap`. Furthermore, `pickDiagramId` (`Obs 1.1`) still governs non-deep contexts (`App.tsx` Resource Reader & `StudyStudio.tsx`), where `'Comunicación Científica'` currently misroutes to `machinery_management`. Therefore, both `AgronomyDiagram.tsx` (`DiagramId`, `DIAGRAM_META`, `pickDiagramId`, SVG markup) and `PensumExplorer.tsx` (`modDiagramMap`) must be updated together.
2. **Legacy Semester 2 PPTX contamination** (`Obs 1.3`): `cur-c02-anatomia.pptx`, `cur-c02-quimica-org.pptx`, and `stem-calc1-presentacion.pptx` are legacy 5–6 slide files containing `"UMG"` in their slide text, and `media-enrichment.js` forcefully overrides `resourceUrl` by `id`. Therefore, Semester 2 pack updates MUST replace those legacy files/entries cleanly with new 9-slide decks (8 `DIAPOSITIVA` blocks in `article.body` → 10 interactive slides in `SlideDeckViewer`) and verify `media-enrichment.js` doesn't point back to any stale asset.
3. **Dynamic LMS & cover readiness** (`Obs 1.2, 1.3`): Because `PensumExplorer.tsx` looks up `DEEP_PROGRESSIVE_COURSES` dynamically by lowercase course name and `courseVisuals.ts` already maps all 6 Semester 2 courses to unique existing assets on disk, no changes are needed to `courseVisuals.ts` or semester-unlocking logic.
4. **Reliable offline runtime verification** (`Obs 1.2, 1.4`): Because `server.js` connects to Firestore (which may be unavailable locally without reconnected Google Cloud auth), the cleanest local E2E test launches `vite preview` (serving `dist/`) and uses **Python Playwright** `page.route('**/api/catalog', ...)` to serve the live `seed-data.js` + packs JSON, clicks `"Vista previa de semestres"`, opens all 6 Semester 2 courses across all 8 modules each, asserts `0` console/page errors, runs `text.getBBox()` against every SVG diagram's `viewBox` and enclosing `<rect>` bounds, and asserts `document.documentElement.scrollWidth <= window.innerWidth` at both `375×812` (mobile) and `1280×800` (desktop).

---

## 3. Caveats

- **Scope decision required on Diagram Count per Course (Option A vs. Option B):**
  - `PensumExplorer.tsx:676-694` (Semester 1 reference implementation) and `ORIGINAL_REQUEST.md:39` wire **1–2 signature topic-matched diagrams per course** in `modDiagramMap` (unmapped modules render `null`, guaranteeing zero repeats).
  - The dispatch note mentioned recommending new diagram IDs so every course has up to 8 unique diagrams. Building 48 brand-new bespoke SVGs inside `AgronomyDiagram.tsx` would add ~2,000+ lines and substantially increase overflow-audit surface area.
  - **Resolution:** Section 4 provides **both** Option A (recommended lean set of **8 new high-craft diagrams** across S2, matching Semester 1 density + fixing `pickDiagramId`) AND Option B (full 48-slot unique mapping if the orchestrator elects 1 unique diagram on every single module `m1..m8`).
- **Firestore rules vs. `resourceUrl` prefix:** `firestore.rules:90` requires `https://...` for non-empty `resourceUrl`, while `App.tsx:69` strips `https://agroestudiante-umg.cloud.run`. If the team wants to eliminate `"umg"` even from non-visible `resourceUrl` strings in new S2 pack entries, `App.tsx:69` must be extended to also strip e.g. `https://agroestudiante.cloud.run` (1-line change) before using that URL in packs.
- **Google Fonts offline fallback during Chromium tests:** In headless Chromium without external font access, `Plus Jakarta Sans` falls back to Linux `system-ui` (`DejaVu Sans` / `Liberation Sans`). Keep SVG text widths ≤88–90% of container width so even slightly wider WebFonts cannot overflow.

---

## 4. Conclusion & Authoritative Specifications

### 4.1 Recommended Module ID Prefixes for Semester 2 (matching Semester 1 convention)
Semester 1 uses `alg-m1..m8`, `bio-m1..m8`, `dhp-m1..m8`, `cad-m1..m8`, `pa1-m1..m8`, `qi-m1..m8`.
Use these exact prefixes for Semester 2:
1. **Anatomía y Morfología Vegetal** → `amv-m1` .. `amv-m8`
2. **Cálculo I** → `cal1-m1` .. `cal1-m8`
3. **Comunicación Científica** → `cc-m1` .. `cc-m8`
4. **Entomología General** → `ent-m1` .. `ent-m8`
5. **Prácticas Agronómicas II** → `pa2-m1` .. `pa2-m8`
6. **Química Orgánica** → `qo-m1` .. `qo-m8`

### 4.2 Recommended New SVG Diagrams

#### Option A (Recommended — Matches Semester 1 Pattern & `ORIGINAL_REQUEST.md:39`: 8 New Bespoke SVGs + 4 Topic-Matched Reuses = 2 Unique Diagrams per S2 Course, Zero Repeats)

Add **8 new `DiagramId` entries** to `src/components/AgronomyDiagram.tsx` (bringing total from 15 → 23) and wire `modDiagramMap` in `PensumExplorer.tsx:677`:

| Course (2.º Semestre) | New `DiagramId`s to Build | Optional Existing Topic-Matched Reuse (Different Module) | `modDiagramMap` Wiring | `pickDiagramId` Update |
|---|---|---|---|---|
| **Anatomía y Morfología Vegetal** | `plant_vascular_tissues` (xilema vs. floema + cámbium vascular), `monocot_dicot_anatomy` (raíz/tallo/estomas mono vs. dicot) | — | `'amv-m3': 'plant_vascular_tissues'`, `'amv-m5': 'monocot_dicot_anatomy'` | Route `anatomía`/`morfología vegetal` → `'plant_vascular_tissues'` |
| **Cálculo I** | `calculus_limits_continuity` (límites laterales, indeterminación 0/0, continuidad) | `calculus_curves` (derivadas, tangente y máximo `Y'(x)=0`) | `'cal1-m2': 'calculus_limits_continuity'`, `'cal1-m7': 'calculus_curves'` | Keep `cálculo` → `'calculus_curves'` |
| **Comunicación Científica** | `scientific_imryd_flow` (estructura IMRyD + citas APA/IICA + diseño de gráficos) | `experimental_blocks` (opcional en diseño/datos) or keep 1–2 | `'cc-m2': 'scientific_imryd_flow'`, `'cc-m6': 'statistics_distribution'` (interpretación de tablas/CV) | Route `comunicación científica`/`imryd`/`apa` → `'scientific_imryd_flow'` (BEFORE line 151 `machinery_management`!) |
| **Entomología General** | `insect_morphology_mouthparts` (tagmas cabeza-tórax-abdomen + 4 aparatos bucales), `insect_metamorphosis_cycles` (hemimetábolo vs. holometábolo + ventanas de control) | `ipm_pyramid` (módulo 8 MIP/benéficos) | `'ent-m2': 'insect_morphology_mouthparts'`, `'ent-m4': 'insect_metamorphosis_cycles'`, `'ent-m8': 'ipm_pyramid'` | Route `entomolog`/`metamorfosis` → `'insect_morphology_mouthparts'` |
| **Prácticas Agronómicas II** | `crop_canopy_pruning_yield` (poda de formación/desbrote + muestreo de incidencia + aforo `qq/mz`) | `agroforestry_system` (manejo de dosel/sombra) | `'pa2-m4': 'crop_canopy_pruning_yield'`, `'pa2-m6': 'leaf_deficiencies'` (monitoreo nutricional) | Route `prácticas agronómicas ii`/`aforo`/`poda` → `'crop_canopy_pruning_yield'` |
| **Química Orgánica** | `organic_functional_groups` (carbono sp³/sp²/sp + 6 grupos funcionales clave en agroquímicos), `organic_polarity_biomolecules` (polaridad/emulsiones + carbohidratos/lípidos/aminoácidos) | — | `'qo-m3': 'organic_functional_groups'`, `'qo-m6': 'organic_polarity_biomolecules'` | Route `química orgánica`/`organica`/`grupos funcionales` → `'organic_functional_groups'` (BEFORE generic `química` at line 76!) |

#### Option B (Full 8-Unique-Diagrams-Per-Course Catalog — Only if Orchestrator Wants a Diagram on Every Single Module `m1..m8`)

If every module `m1..m8` of each Semester 2 course must display its own unique diagram (zero repeats per course), use these 8 IDs per course (reusing relevant existing diagrams where pedagogically exact and adding bespoke IDs for the rest):

1. **Anatomía y Morfología Vegetal (`amv-m1..m8`):**
   `amv-m1`: `plant_cell_osmosis` *(existing)* | `amv-m2`: `plant_meristems_growth` | `amv-m3`: `plant_vascular_tissues` | `amv-m4`: `root_systems_anatomy` | `amv-m5`: `monocot_dicot_anatomy` | `amv-m6`: `leaf_stomata_section` | `amv-m7`: `flower_fruit_morphology` | `amv-m8`: `grafting_cambium_union`
2. **Cálculo I (`cal1-m1..m8`):**
   `cal1-m1`: `calculus_functions_domain` | `cal1-m2`: `calculus_limits_continuity` | `cal1-m3`: `calculus_secant_tangent` | `cal1-m4`: `calculus_derivative_rules` | `cal1-m5`: `calculus_chain_transcendental` | `cal1-m6`: `calculus_related_rates` | `cal1-m7`: `calculus_curves` *(existing)* | `cal1-m8`: `calculus_concavity_inflection`
3. **Comunicación Científica (`cc-m1..m8`):**
   `cc-m1`: `scientific_method_cycle` | `cc-m2`: `scientific_imryd_flow` | `cc-m3`: `literature_search_funnel` | `cc-m4`: `apa_iica_citation_map` | `cc-m5`: `scientific_tables_charts` | `cc-m6`: `statistics_distribution` *(existing)* | `cc-m7`: `oral_defense_structure` | `cc-m8`: `experimental_blocks` *(existing)*
4. **Entomología General (`ent-m1..m8`):**
   `ent-m1`: `arthropod_insect_taxonomy` | `ent-m2`: `insect_morphology_mouthparts` | `ent-m3`: `insect_internal_systems` | `ent-m4`: `insect_metamorphosis_cycles` | `ent-m5`: `insect_orders_guatemala` | `ent-m6`: `insect_vectors_damage` | `ent-m7`: `beneficial_insects_guild` | `ent-m8`: `ipm_pyramid` *(existing)*
5. **Prácticas Agronómicas II (`pa2-m1..m8`):**
   `pa2-m1`: `soil_profile` *(existing)* | `pa2-m2`: `seedbed_planting_density` | `pa2-m3`: `crop_phenology_stages` | `pa2-m4`: `crop_canopy_pruning_yield` | `pa2-m5`: `irrigation_balance` *(existing)* | `pa2-m6`: `leaf_deficiencies` *(existing)* | `pa2-m7`: `field_scouting_w_pattern` | `pa2-m8`: `machinery_management` *(existing)*
6. **Química Orgánica (`qo-m1..m8`):**
   `qo-m1`: `carbon_hybridization_orbitals` | `qo-m2`: `hydrocarbons_isomerism` | `qo-m3`: `organic_functional_groups` | `qo-m4`: `organic_nomenclature_iupac` | `qo-m5`: `organic_reactions_pathways` | `qo-m6`: `organic_polarity_biomolecules` | `qo-m7`: `agrochemical_formulations_chem` | `qo-m8`: `chemistry_ph_solutions` *(existing)*

### 4.3 Complete UI & Data Wiring Checklist for Semester 2
1. `src/progressiveCourses.ts`: Import and register all 6 courses under exact lowercase keys (`'anatomía y morfología vegetal'`, `'cálculo i'`, `'comunicación científica'`, `'entomología general'`, `'prácticas agronómicas ii'`, `'química orgánica'`).
2. `src/courseStudyBanks.ts`: Add 5 missing curated banks (and optionally audit/balance `'cálculo i'`'s existing quiz answer indices).
3. `src/components/AgronomyDiagram.tsx`: Add new `DiagramId`s, `DIAGRAM_META` entries, `pickDiagramId` rules, and SVG JSX blocks following the `0 0 680 260` + empirical character-width budget.
4. `src/components/PensumExplorer.tsx`: Extend `modDiagramMap` (`lines 677-686`) with all Semester 2 module IDs.
5. `public/materials/` + `course-curriculum-pack.js` + `stem-sciences-pack.js` + `media-enrichment.js`:
   - Generate 6 clean 9-slide 16:9 `.pptx` decks and 6 clean 4-page `.pdf` manuals (zero `"UMG"` / `"Mariano Gálvez"` / `"Flashcards"` / `"Flashka"` in text or PDF/PPTX metadata).
   - Overwrite or replace the 3 legacy UMG-branded S2 `.pptx` files (`cur-c02-anatomia.pptx`, `cur-c02-quimica-org.pptx`, `stem-calc1-presentacion.pptx`) and check `media-enrichment.js:15,16,30` so no stale URL overrides new pack entries.
   - Ensure every S2 presentation pack article has **8 `DIAPOSITIVA 1..8 —` blocks** so `SlideDeckViewer` renders **10 interactive slides**.
6. `src/courseVisuals.ts`: **No changes needed** (6/6 unique covers verified on disk).
7. `src/App.tsx`: Optional 1-line update to `resolveMaterialHref` (`line 69`) if new pack URLs use a clean `https://agroestudiante.cloud.run/materials/` prefix.

---

## 5. Verification Method

Run the following independent verification commands after implementation:

1. **Typecheck, Production Build & Backend Syntax:**
   ```bash
   /usr/local/bun/bin/bun run typecheck && /usr/local/bun/bin/bun run build && node --check server.js && node --check course-curriculum-pack.js && node --check stem-sciences-pack.js
   ```
2. **Banned Terms Sweep (Source, Packs, PPTX Text/Metadata, PDF Metadata & Decompressed Streams):**
   ```bash
   grep -rn -iE 'Mariano G[aá]lvez|Flashka|\bUMG\b' src/ index.html course-curriculum-pack.js stem-sciences-pack.js
   # Plus Python check on all Semester 2 public/materials/*.pptx (slides + core_properties) and *.pdf (raw + zlib streams)
   ```
3. **Runtime Rendering, SVG `getBBox()` Overflow & 0px Mobile Overflow Audit (Python Playwright + Chromium 159):**
   - Start `npx vite preview --port 4173 --host 127.0.0.1` in background.
   - Run a Python Playwright script that:
     1. Intercepts `**/api/catalog` via `page.route()` to return `{ courses: AGRONOMY_COURSES, articles: ALL_STARTER_RESOURCES, questions: [], answers: [], studyDecks: [] }` (zero Firestore dependency).
     2. Captures all `console.error` and `pageerror` events (assert `0`).
     3. Navigates to `Cursos` tab, clicks `"Vista previa de semestres"`, opens each of the 6 Semester 2 courses, iterates through all 8 modules (`m1..m8`) and Tab 2 (`Archivos y Videos` → opens presentation in `SlideDeckViewer` and verifies `10` slides).
     4. For every `<svg>` inside `.agro-diagram-svg-wrap`, evaluates every `<text>` element's `getBBox()` in Chromium: asserts `bbox.x >= 0`, `bbox.x + bbox.width <= vbWidth`, `bbox.y >= 0`, `bbox.y + bbox.height <= vbHeight`, AND checks against any enclosing `<rect>` container (`bbox.x + bbox.width <= rectRight - 2`).
     5. Tests at both **`375×812`** (mobile) and **`1280×800`** (desktop): asserts `document.documentElement.scrollWidth <= window.innerWidth` (0px horizontal overflow) on every view.

**Invalidation conditions:** Any change to `AgronomyDiagram.tsx` viewBoxes/fonts, `PensumExplorer.tsx` `modDiagramMap`, `index.css` layout rules, or `media-enrichment.js` URL mappings invalidates prior audit results and requires re-running steps 1–3.
