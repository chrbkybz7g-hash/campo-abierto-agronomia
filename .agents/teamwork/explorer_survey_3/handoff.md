# Survey Explorer 3 Handoff — PPTX/PDF Materials Pipeline, Backend Packs & Python Tooling (2.º Semestre)

> **Core Summary:** The downloadable materials pipeline generates 9-slide 16:9 `.pptx` decks (paired with 8 `DIAPOSITIVA 1..8` blocks in pack `body` so `SlideDeckViewer.tsx` renders **10 interactive slides**: Cover + 8 Modules + Closing) and 4-page `.pdf` manuals into `public/materials/` (copied to `dist/materials/` by `bun run build`), then registers them in `stem-sciences-pack.js` (Cálculo I, Química Orgánica) and `course-curriculum-pack.js` (Anatomía y Morfología Vegetal, Comunicación Científica, Entomología General, Prácticas Agronómicas II) for `server.js` to sync into Firestore. **Five critical traps** must be avoided: (1) `media-enrichment.js` `VERIFIED_MEDIA_URLS` overrides `resourceUrl` for 3 legacy Cycle 2 IDs (`cur-c02-anatomia`, `cur-c02-comunicacion`, `cur-c02-quimica-org`); (2) `generate_c3_c4_decks_pdfs.py` hardcodes `"1.º SEMESTRE"` and executes at top level (do NOT import it); (3) 3 of the 6 Cycle 2 courses map to `.svg` covers in `src/courseVisuals.ts`, which `python-pptx` cannot embed; (4) `src/App.tsx` `resolveMaterialHref()` ONLY strips `https://agroestudiante-umg.cloud.run` or passes `/materials/...` directly (using any other domain breaks the inline PDF viewer!); and (5) `server.js` only upserts IDs in `ALL_STARTER_RESOURCES` and never deletes old Firestore docs, so legacy Cycle 2 IDs should be upgraded in place rather than orphaned.

---

## 1. Observation

### 1.1 Original Request & 2.º Semestre Targets (`/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md`)
Verified verbatim from `ORIGINAL_REQUEST.md:23-41`:
- **6 Target Courses (2.º Semestre, `cycle: 2`):**
  1. `Anatomía y Morfología Vegetal` (`c02-01`, area: `Producción de Cultivos`)
  2. `Cálculo I` (`c02-02`, area: `Ciencias Básicas`)
  3. `Comunicación Científica` (`c02-03`, area: `Gestión y Tecnología`)
  4. `Entomología General` (`c02-04`, area: `Sanidad Vegetal`)
  5. `Prácticas Agronómicas II` (`c02-05`, area: `Producción de Cultivos`)
  6. `Química Orgánica` (`c02-06`, area: `Ciencias Básicas`)
  *(Exact `name`, `id`, `cycle`, and `area` confirmed in `/home/antigravity/seed-data.js:11-16`.)*
- **Zero Banned Terms Rule (`ORIGINAL_REQUEST.md:37`):** NEVER write `"UMG"`, `"Mariano Gálvez"`, `"Flashcards"`, or `"Flashka"` anywhere in visible UI, PPTX slide text, PPTX core properties, or PDF metadata/text.
- **Constraint (`ORIGINAL_REQUEST.md:43-44`):** Do NOT run `gcloud`. Final verification includes `node --check server.js && node --check course-curriculum-pack.js && node --check stem-sciences-pack.js`.

### 1.2 Reference Python Scripts (`/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/8342c680-9bdf-4d2b-bbb0-f39d4251a16e/scratch/`)
Listed 9 files in scratch dir:
- `generate_c5_c6_decks_pdfs.py` (219 lines): Defines `PA1_MODULES` (8 dicts) and `QI_MODULES` (8 dicts), imports `build_deck, build_pdf` from `generate_c3_c4_decks_pdfs.py` (lines 7–8), and generates `cur-pa1-presentacion.pptx`, `cur-pa1-manual.pdf`, `stem-qi-presentacion.pptx`, `stem-qi-formulario.pdf`.
- `generate_c3_c4_decks_pdfs.py` (443 lines): Contains the flagship `build_deck()` (lines 28–174) and `build_pdf()` (lines 177–231) implementations plus top-level calls (lines 416–442, **no `if __name__ == "__main__":` guard**).
- `generate_flagship_decks_pdfs.py` (446 lines): Earlier flagship version for Álgebra Superior and Biología General; omitted `author`/`title` on `SimpleDocTemplate` (lines 184–191 → produced `(anonymous)` metadata) and omitted `.replace("\n", "<br/>")` on formula cell (line 213).
- `generate_materials.py` (468 lines): Legacy generator that produced the old 5–8 slide PPTXs and 1–2 page PDFs with banned `"UMG"` branding (lines 131, 170, 258, 265, 301, 332, 386, 431). **Do NOT reuse.**
- Other scratch files: `bio_guia.json`, `generate_unique_covers.py`, `materials_manifest.json`, `resources.json`, `stem_resources.json`.

#### Exact Flagship PPTX Specification (`generate_c3_c4_decks_pdfs.py:16-175`)
- **Output dir:** `OUT_DIR = "/home/antigravity/public/materials"`
- **Canvas:** 16:9 widescreen — `prs.slide_width = Inches(13.333)`, `prs.slide_height = Inches(7.5)`, blank layout `prs.slide_layouts[6]`.
- **Slide count:** **9 slides total** (Slide 1 Cover + Slides 2–9 for Modules 1–8).
- **Color Palette (`RGBColor`):**
  - `FOREST = RGBColor(23, 53, 38)` (`#173526`)
  - `FOREST_DARK = RGBColor(15, 36, 25)` (`#0f2419`)
  - `GOLD = RGBColor(232, 198, 118)` (`#e8c676`)
  - `CREAM = RGBColor(247, 244, 236)` (`#f7f4ec`)
  - `INK = RGBColor(28, 36, 27)` (`#1c241b`)
  - `WHITE = RGBColor(255, 253, 248)` (`#fffdf8`)
  - `TERRA = RGBColor(184, 86, 40)` (`#b85628`)
- **Slide 1 (Cover):**
  - Full-bleed `FOREST_DARK` rectangle.
  - Right cover photo: `add_picture(cover_img, Inches(7.45), Inches(0), width=Inches(5.883), height=Inches(7.5))`.
  - Vertical gold divider: `Inches(7.37), 0, Inches(0.08), Inches(7.5)` in `GOLD`.
  - Left textbox: `Inches(0.8), Inches(1.05), Inches(6.2), Inches(5.6)` (`word_wrap = True`):
    - Kicker: `"PROYECTO DEL AGROESTUDIANTE · 2.º SEMESTRE"` (**NOTE:** line 53 of `generate_c3_c4_decks_pdfs.py` hardcoded `1.º SEMESTRE` — MUST update to `2.º SEMESTRE`!), 13pt bold `GOLD`.
    - Course title: 34pt bold `WHITE`, `space_before = Pt(16)`.
    - Subtitle: 16.5pt `RGBColor(208, 224, 212)`, `space_before = Pt(16)`.
    - Footer line: `f"Curso completo en {len(slides_data)} módulos progresivos · De cero a dominio"`, 14pt bold `GOLD`, `space_before = Pt(34)`.
- **Slides 2–9 (1 per module, `idx = 1..8`):**
  - Full-bleed `CREAM` background.
  - Header bar: `0, 0, 13.333, Inches(1.15)` in `FOREST`.
  - Header title textbox: `Inches(0.65), Inches(0.22), Inches(10.6), Inches(0.8)`, `f"MÓDULO {idx} · {item['title']}"`, 21pt bold `WHITE`.
  - Slide counter pill (`ROUNDED_RECTANGLE`): `Inches(11.45), Inches(0.32), Inches(1.3), Inches(0.5)` in `GOLD`, text `f"{idx + 1} / {len(slides_data) + 1}"` (`2 / 9` .. `9 / 9`), 13pt bold `FOREST_DARK`, centered.
  - Left card (`ROUNDED_RECTANGLE`): `Inches(0.65), Inches(1.45), Inches(7.45), Inches(5.45)` in `WHITE`, border `RGBColor(210, 218, 208)`.
    - Textbox `Inches(0.9), Inches(1.65), Inches(6.95), Inches(5.05)`: heading `"Conceptos y fundamentos clave"` (16pt bold `FOREST`), followed by 4 bullets `f"• {b}"` (14.5pt `INK`, `space_before = Pt(11)`).
  - Right-top card (`ROUNDED_RECTANGLE`): `Inches(8.35), Inches(1.45), Inches(4.35), Inches(2.6)` in `FOREST`.
    - Textbox `Inches(8.55), Inches(1.62), Inches(3.95), Inches(2.25)`: kicker `"MODELO / FÓRMULA CLAVE"` (11pt bold `GOLD`), formula text (14.5pt bold `WHITE`, `space_before = Pt(10)`).
  - Right-bottom card (`ROUNDED_RECTANGLE`): `Inches(8.35), Inches(4.25), Inches(4.35), Inches(2.65)` in `RGBColor(250, 243, 229)`, border `RGBColor(219, 179, 110)`.
    - Textbox `Inches(8.55), Inches(4.42), Inches(3.95), Inches(2.35)`: kicker `"APLICACIÓN REAL EN AGRONOMÍA"` (11pt bold `TERRA`), example text (13.5pt `INK`, `space_before = Pt(8)`).
- **PPTX Core Properties (missing in reference script — MUST add):**
  - `prs.core_properties.author = "Proyecto del Agroestudiante"`
  - `prs.core_properties.title = course_title`
  - `prs.core_properties.subject = f"{course_title} — 2.º Semestre · Agronomía"`

#### Exact Flagship PDF Specification (`generate_c3_c4_decks_pdfs.py:177-231`)
- **Library:** `reportlab.platypus.SimpleDocTemplate`
- **Page setup:** `pagesize=letter` (612 × 792 pt), margins `46 pt` on all 4 sides (content width = `520 pt`).
- **Metadata (`SimpleDocTemplate` kwargs):**
  - `author="Proyecto del Agroestudiante"`
  - `title=title`
  - `subject=subtitle` *(reference script omitted `subject`, resulting in `(unspecified)`)*
  - `creator="Proyecto del Agroestudiante"`
- **Layout & Pagination (4 pages exact — 2 modules per page):**
  - Page 1 header: Kicker `"PROYECTO DEL AGROESTUDIANTE · MANUAL UNIVERSITARIO COMPLETO"` (8.5pt `#b85628`, `spaceAfter=4`), Title `H1` (17.5pt `#173526`, `spaceAfter=6`), Subtitle (10.2pt `#434e40`, `leading=14.5`, `spaceAfter=14`).
  - Per module (`idx = 1..8`):
    - `H2`: `f"Módulo {idx}: {m['title']}"` (12.2pt `#173526`, `spaceBefore=10`, `spaceAfter=4`)
    - 4 bullets: `f"• {b}"` (9.5pt `#1c241b`, `leading=13.5`, `spaceAfter=4`)
    - `Spacer(1, 4)` + 2-column `Table` (`colWidths=[245, 275]`, total `520 pt`):
      - Row 0 (`#e7efe8`): `<b>Modelo / Fórmula Clave</b>` | `<b>Ejemplo y Aplicación Agronómica</b>`
      - Row 1 (`#faf7ef`): `m["formula"]` (with XML escaping + `\n` → `<br/>`) | `m["example"]` (XML-escaped)
      - Outer box `0.7 pt` `#2e6b48`, inner grid `0.5 pt` `#c9d4ca`, padding `7 pt`, `VALIGN TOP`.
    - `Spacer(1, 8)`
    - Explicit page breaks after Modules 2, 4, and 6: `if idx in (2, 4, 6): story.append(PageBreak())` → **exact 4 pages** (verify page count doesn't spill to 5 if bullets are too long!).

### 1.3 Existing `public/materials/` Directory Audit (41 files)
Verified via `list_dir` and Python inspection script over all 41 files in `/home/antigravity/public/materials/` (mirrored 1:1 in `/home/antigravity/dist/materials/`):

#### Flagship 1.º Semestre Files (6 PPTX + 6 PDF = 12 files — exact target benchmark)
| Course (1.º Sem) | Pack File | PPTX Filename (9 slides) | Size | PDF Filename (4 pages) | Size |
|---|---|---|---|---|---|
| Álgebra Superior | `stem-sciences-pack.js` | `stem-alg-presentacion.pptx` | 781,785 B | `stem-alg-formulario.pdf` | 9,819 B |
| Biología General | `stem-sciences-pack.js` | `stem-bio-presentacion.pptx` | 801,893 B | `stem-bio-guia.pdf` | 10,245 B |
| Química Inorgánica | `stem-sciences-pack.js` | `stem-qi-presentacion.pptx` | 772,002 B | `stem-qi-formulario.pdf` | 10,525 B |
| Desarrollo Humano y Prof. | `course-curriculum-pack.js` | `cur-dhp-presentacion.pptx` | 874,634 B | `cur-dhp-manual.pdf` | 10,028 B |
| Dibujo CAD | `course-curriculum-pack.js` | `cur-cad-presentacion.pptx` | 768,353 B | `cur-cad-manual.pdf` | 10,319 B |
| Prácticas Agronómicas I | `course-curriculum-pack.js` | `cur-pa1-presentacion.pptx` | 1,009,929 B | `cur-pa1-manual.pdf` | 10,017 B |

*(All 6 flagship 1.º Sem PPTXs have 9 slides and 0 banned terms. All 6 flagship 1.º Sem PDFs have 4 pages and 0 visible banned terms; note `stem-alg-formulario.pdf` and `stem-bio-guia.pdf` had `(anonymous)` Title/Author because `generate_flagship_decks_pdfs.py` omitted metadata kwargs.)*

#### Legacy 2.º Semestre Files Already Present in `public/materials/` (MUST BE UPGRADED/REPLACED)
| Filename | Type | Current State | Banned Terms Found? | Referenced By |
|---|---|---|---|---|
| `cur-c02-anatomia.pptx` | PPTX | 6 slides, 252,321 B (legacy `generate_materials.py`) | **YES (`UMG` on Slides 1–6!)** | `media-enrichment.js:15` overrides `cur-c02-anatomia` in `course-curriculum-pack.js:915` |
| `cur-c02-comunicacion.pdf` | PDF | 1 page, 130,398 B (legacy `generate_materials.py`) | Author had trailing spaces, legacy footer | `media-enrichment.js:30` overrides `cur-c02-comunicacion` in `course-curriculum-pack.js:983` |
| `cur-c02-quimica-org.pptx` | PPTX | 5 slides, 175,923 B (legacy `generate_materials.py`) | **YES (`UMG` on Slides 1–5!)** | `media-enrichment.js:16` overrides `cur-c02-quimica-org` in `course-curriculum-pack.js:1010` |
| `stem-calc1-presentacion.pptx` | PPTX | 5 slides, 207,790 B (legacy `generate_materials.py`) | **YES (`UMG` on Slides 1–5!)** | `stem-sciences-pack.js:321` (`stem-calc1-presentacion`) |
| `res-doc-muestreo-plagas.pdf` | PDF | 1 page, 162,617 B (legacy; Entomología General) | **YES (`UMG` in header/footer!)** | `media-enrichment.js:29` overrides `res-doc-muestreo-plagas` in `seed-data.js:470` |

*(Other 24 files in `public/materials/` belong to Cycles 1 legacy stubs, Cycles 3–10, and general `res-*` resources.)*

### 1.4 Backend Loading, Packs & Frontend Rendering Pipeline

#### How `server.js` Loads & Syncs Packs (`server.js:13-30, 71-112`)
```js
const ALL_STARTER_RESOURCES = [
  ...STARTER_ARTICLES,            // seed-data.js
  ...COMPLETE_CURRICULUM_RESOURCES, // course-curriculum-pack.js
  ...VERIFIED_YOUTUBE_VIDEOS,     // media-enrichment.js
  ...REAL_INSTITUTIONAL_PDFS,     // real-documents-pack.js
  ...STEM_SCIENCES_RESOURCES      // stem-sciences-pack.js
].map((item) => {
  const enrichedUrl = VERIFIED_MEDIA_URLS[item.id];
  if (enrichedUrl) {
    return { ...item, resourceUrl: enrichedUrl };
  }
  return item;
});
```
- **Sync behavior (`server.js:78-105`):** For every item in `ALL_STARTER_RESOURCES`, `seedCatalogIfNeeded()` reads `articles/{item.id}` in Firestore:
  - If doc does not exist → `syncBatch.set(ref, payload)`.
  - If doc exists AND `existing.ownerId === 'system_seed'` AND any of `resourceUrl`, `authorName`, `title`, `summary`, or `body` differs → `syncBatch.update(ref, { title, summary, body, authorName, resourceUrl, updatedAt })`.
  - **Crucial:** `server.js` **NEVER deletes** previously seeded docs whose IDs are removed from packs, and **DOES NOT update** `resourceType`, `difficulty`, `area`, `cycle`, `courseName`, or `solutionSteps` on existing docs!
- **Static serving (`server.js:187-193` + `vite.config.ts:6-9`):** Express serves `dist/` (not `public/` directly). Running `bun run build` copies `public/materials/*` → `dist/materials/*`.

#### Exact Pack Entry Schema (`course-curriculum-pack.js`, `stem-sciences-pack.js`, `firestore.rules:5, 86-90`)
Every entry in `COMPLETE_CURRICULUM_RESOURCES` and `STEM_SCIENCES_RESOURCES` is an `Article` object:
```js
{
  id: 'cur-ana-presentacion',               // unique Firestore doc ID
  resourceType: 'presentacion',             // 'presentacion' | 'documento' | 'guia' | 'video' | 'ejercicio'
  difficulty: 'Básico',                     // 'Básico' | 'Intermedio' | 'Avanzado'
  resourceUrl: '/materials/cur-ana-presentacion.pptx', // SEE URL NOTE BELOW!
  solutionSteps: '',                        // string (<=4000 chars); '' for presentations/PDFs
  title: 'Presentación Completa (10 Diapositivas): ...', // 1..140 chars!
  summary: 'Clase visual 16:9 descargable en PowerPoint (.pptx) ...', // 1..320 chars!
  body: `DIAPOSITIVA 1 — Módulo 1: ...\n• ...\n\nDIAPOSITIVA 2 — Módulo 2: ...`, // 1..8000 chars!
  area: 'Producción de Cultivos',           // exact AgronomyArea matching seed-data.js
  cycle: 2,                                 // integer 2 for 2.º Semestre
  courseName: 'Anatomía y Morfología Vegetal', // EXACT match (case-insensitive) to seed-data.js name!
  instagramUrl: '',
  published: true,
  ownerId: 'system_seed',
  authorName: 'Equipo Agroestudiante',      // 1..80 chars, ZERO banned terms
  createdAt: '2026-12-26T19:30:00.000Z',    // ISO string
  updatedAt: '2026-12-26T19:30:00.000Z'     // ISO string
}
```
*(No flashcards, study guides, or question banks are stored in `course-curriculum-pack.js` or `stem-sciences-pack.js` — those live in `src/courseStudyBanks.ts` and `src/courses/*Course.ts`. The backend packs ONLY hold `articles` resources: presentations, PDF manuals, OpenStax/ICTA/FAO links, YouTube videos, and solved exercises.)*

#### Exact Existing Cycle 2 Resources Across All Packs (Complete Inventory)
| Course | Existing Resources in Packs |
|---|---|
| **Anatomía y Morfología Vegetal** | `cur-c02-anatomia` (`course-curriculum-pack.js:915`, `presentacion`, 4 slides, overridden by `media-enrichment.js:15` → `cur-c02-anatomia.pptx`) |
| **Cálculo I** | `stem-calc1-presentacion` (`stem-sciences-pack.js:318`, `presentacion`, 3 slides → `stem-calc1-presentacion.pptx`), `stem-calc1-openstax` (`documento`, OpenStax PDF), `stem-calc1-video` (`video`), `cur-c02-calculo1` (`course-curriculum-pack.js:946`, `ejercicio`) |
| **Comunicación Científica** | `cur-c02-comunicacion` (`course-curriculum-pack.js:983`, `documento`, overridden by `media-enrichment.js:30` → `cur-c02-comunicacion.pdf`) |
| **Entomología General** | `res-doc-muestreo-plagas` (`seed-data.js:470`, `documento`, overridden by `media-enrichment.js:29` → `res-doc-muestreo-plagas.pdf`), `pdf-icta-picudo-frijol` (`real-documents-pack.js:248`, `documento`, ICTA URL) |
| **Prácticas Agronómicas II** | `ext-icta-maiz-oriente` (`course-curriculum-pack.js:6`, `documento`, ICTA URL) |
| **Química Orgánica** | `cur-c02-quimica-org` (`course-curriculum-pack.js:1010`, `presentacion`, 3 slides, overridden by `media-enrichment.js:16` → `cur-c02-quimica-org.pptx`), `stem-qo-video` (`stem-sciences-pack.js:700`, `video`) |

#### How Frontend Renders Presentations & PDFs (`src/App.tsx`, `src/components/SlideDeckViewer.tsx`, `src/components/PensumExplorer.tsx`)
1. **Course Matching (`PensumExplorer.tsx:247-252`):**
   `articles.filter((a) => a.courseName?.toLowerCase() === activeCourse.name.toLowerCase())`
   Exact spelling + accents in `courseName` are mandatory.
2. **SlideDeckViewer Parsing (`SlideDeckViewer.tsx:19-71`):**
   - Always prepends **Slide 1 (Cover)** using `article.title` (stripping leading `Presentación( de clase)?:`) and `article.summary`, with course visual from `getCourseVisual()`.
   - Splits `article.body` on `/(?=DIAPOSITIVA\s+\d+\s*[—–-])/i` into **Slides 2–9** (1 per `DIAPOSITIVA N — Título` block, bullets stripped of leading `•`, `-`, `*`).
   - Always appends **Slide 10 (Closing)** `"Lleva esta clase a la práctica en campo"`.
   - **Result:** 8 `DIAPOSITIVA 1..8` blocks in `body` ⇒ **10 interactive slides** in the UI (`(10 Diapositivas)` in `title`), matching the **9-slide `.pptx`** download (1 cover + 8 module slides).
3. **URL Resolution & Inline PDF Viewer (`src/App.tsx:67-73, 1176-1180, 1235-1310`):**
   ```ts
   function resolveMaterialHref(url?: string): string | null {
     if (!url) return null;
     if (url.startsWith('https://agroestudiante-umg.cloud.run/materials/')) {
       return url.replace('https://agroestudiante-umg.cloud.run', '');
     }
     return url;
   }
   ```
   - `isLocalPdf = Boolean(resolvedHref && resolvedHref.startsWith('/materials/') && resolvedHref.endsWith('.pdf'))` → renders inline `<iframe src={resolvedHref} className="pdf-viewer-frame" />` + `"Descargar PDF"` button!
   - `isPptx = Boolean(resolvedHref && resolvedHref.toLowerCase().endsWith('.pptx'))` → passes `downloadHref={resolvedHref}` to `<SlideDeckViewer />` (`"Descargar PowerPoint (.pptx)"`).
   - **No other `.js`/`.ts`/`.tsx` files** reference `course-curriculum-pack.js`, `stem-sciences-pack.js`, or `/materials/`.

### 1.5 Cover Images Availability (`src/courseVisuals.ts:60-66` & `public/images/`)
- `c02-01` **Anatomía y Morfología Vegetal:** `/home/antigravity/public/images/curso-anatomia.jpg` (735 KB — JPG ✅)
- `c02-02` **Cálculo I:** `/home/antigravity/public/images/curso-calculo.jpg` (710 KB — JPG ✅)
- `c02-03` **Comunicación Científica:** `/home/antigravity/public/images/curso-comunicacion.jpg` (751 KB — JPG ✅)
- `c02-04` **Entomología General:** `courseVisuals.ts` uses `/images/covers/c02-04.svg` (**SVG — NOT supported by `python-pptx`!**) → Use existing raster JPG `/home/antigravity/public/images/curso-sanidad.jpg` (717 KB) for the PPTX cover slide.
- `c02-05` **Prácticas Agronómicas II:** `courseVisuals.ts` uses `/images/covers/c02-05.svg` (**SVG!**) → Use existing raster JPG `/home/antigravity/public/images/curso-hortalizas.jpg` (1.27 MB) or `curso-practicas.jpg` (979 KB) for the PPTX cover slide.
- `c02-06` **Química Orgánica:** `courseVisuals.ts` uses `/images/covers/c02-06.svg` (**SVG!**) → Use existing raster JPG `/home/antigravity/public/images/curso-ciencias.jpg` (814 KB) or `curso-quimica.jpg` (739 KB) for the PPTX cover slide.

### 1.6 Verified Python & System Tooling Environment
Executed direct environment probe in `/home/antigravity`:
- **Python binary:** `/opt/pyenv/shims/python3` — **Python 3.12.16**
- **Installed Python packages (ready to use with zero install needed):**
  - `python-pptx` (`pptx`) **1.0.2** ✅
  - `reportlab` **5.1.3** ✅
  - `pillow` (`PIL`) **13.0.0** ✅
  - `lxml` **6.2.1** ✅
  - `playwright` **1.65.2** ✅
- **Installed TrueType Unicode Fonts (for math/chem symbols in ReportLab PDFs!):**
  - `/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf`
  - `/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf`
  - `/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf`
- **NOT installed (do NOT rely on):**
  - Python: `pypdf`, `PyPDF2`, `fitz` (PyMuPDF), `pdfplumber`, `cairosvg`
  - CLI: `libreoffice`, `soffice`, `pdftoppm`, `pdftotext`, `pdfinfo`, `rsvg-convert`, `inkscape`, `gs`, `convert`
- **JS/Build runtimes:** `node` (`/opt/nvm/current/bin/node`), `bun` (`/usr/local/bun/bin/bun`) ✅

---

## 2. Logic Chain

1. **Pack Separation (Obs 1.3 & 1.4):** Across 1.º Semestre, pure sciences (`Álgebra Superior`, `Biología General`, `Química Inorgánica`) live in `stem-sciences-pack.js`, while applied/professional courses (`Desarrollo Humano`, `Dibujo CAD`, `Prácticas Agronómicas I`) live in `course-curriculum-pack.js`. In 2.º Semestre, `stem-sciences-pack.js` ALREADY contains `Cálculo I` (`stem-calc1-*`) and `Química Orgánica` (`stem-qo-video`), while `course-curriculum-pack.js` contains `Anatomía y Morfología Vegetal`, `Comunicación Científica`, and `Prácticas Agronómicas II` (with `Entomología General` also in applied `Sanidad Vegetal`). Therefore:
   - **`stem-sciences-pack.js`**: **Cálculo I** and **Química Orgánica** (2 PPTX + 2 PDF).
   - **`course-curriculum-pack.js`**: **Anatomía y Morfología Vegetal**, **Comunicación Científica**, **Entomología General**, and **Prácticas Agronómicas II** (4 PPTX + 4 PDF).
2. **Preventing Silent `media-enrichment.js` Overwrites & Firestore Orphans (Obs 1.3 & 1.4):**
   - Look at what happened by accident in 1.º Semestre: `course-curriculum-pack.js:551` reused `id: 'cur-c01-cad'` with `resourceUrl: '.../cur-cad-presentacion.pptx'`, but `media-enrichment.js:14` STILL had `'cur-c01-cad': '.../cur-c01-cad.pptx'` — so `server.js:25-27` silently overwrote `cur-c01-cad`'s download URL back to the old 6-slide UMG-branded `cur-c01-cad.pptx`!
   - For 2.º Semestre, 3 IDs in `course-curriculum-pack.js` are in `VERIFIED_MEDIA_URLS`: `cur-c02-anatomia`, `cur-c02-comunicacion`, `cur-c02-quimica-org`.
   - Furthermore, `server.js` never deletes removed Firestore doc IDs; it only updates docs whose IDs remain in `ALL_STARTER_RESOURCES`.
   - **Therefore, the cleanest zero-bug, zero-duplicate strategy is:**
     - **Upgrade existing IDs in place** (`cur-c02-anatomia`, `cur-c02-comunicacion`, `stem-calc1-presentacion`) AND **either update or remove** the corresponding 3 entries (`cur-c02-anatomia`, `cur-c02-comunicacion`, `cur-c02-quimica-org`) in `media-enrichment.js` so `VERIFIED_MEDIA_URLS` NEVER overrides them to stale legacy files!
     - Specifically for **Química Orgánica**: either upgrade `cur-c02-quimica-org` in `course-curriculum-pack.js` (or move/keep its ID in `stem-sciences-pack.js`, since `server.js` concatenates both arrays into a single flat `ALL_STARTER_RESOURCES` list!) and remove `'cur-c02-quimica-org'` from `media-enrichment.js` (AND overwrite or remove legacy `public/materials/cur-c02-quimica-org.pptx` so zero UMG-branded files remain in `public/materials/` for 2.º Semestre!).
     - Even simpler and 100% deterministic: if we **upgrade the 4 existing IDs in place** AND **overwrite the legacy filenames** OR **update `media-enrichment.js` to remove the 3 Cycle 2 overrides** so the pack's own `resourceUrl` is authoritative, there are zero stale overrides AND zero orphaned Firestore docs!
3. **`resourceUrl` Format & Banned-Term Compliance (Obs 1.1 & 1.4):**
   - `resolveMaterialHref()` in `src/App.tsx:67-73` returns `url` verbatim when `url` starts with `/materials/`, which makes `isLocalPdf === true` (`App.tsx:1178`) and `isPptx === true` (`App.tsx:1179`).
   - `server.js` writes via Firebase Admin SDK (bypassing client `firestore.rules`).
   - Therefore, setting `resourceUrl: '/materials/<filename>'` works identically in both local preview and production Cloud Run, activates both `SlideDeckViewer` download and inline PDF `<iframe>` preview, AND keeps **zero `"umg"` substrings** in all new 2.º Semestre pack entries!
   - **WARNING:** NEVER use an arbitrary `https://` host (e.g. `https://agroestudiante.cloud.run/materials/...`) because `resolveMaterialHref()` will NOT strip it, which breaks `isLocalPdf` and causes 404 downloads!
4. **PDF Unicode Glyph Safety & XML Escaping (Obs 1.2 & 1.6):**
   - Existing 1.º Semestre PDFs used built-in `Helvetica` (WinAnsi Latin-1 only — `Uses TTFont/CIDFont: False`), which cannot render math/chem Unicode glyphs (`→`, `⇒`, `≥`, `≤`, `≠`, `∞`, `√`, `Δ`, `∫`, `₂`, `₃`, `⁺`, `⁻`, `′`, `≈`).
   - Since `DejaVuSans.ttf` and `DejaVuSans-Bold.ttf` are already installed under `/usr/share/fonts/truetype/dejavu/`, registering them via `reportlab.pdfbase.pdfmetrics.registerFont(TTFont(...))` + `registerFontFamily(...)` guarantees crisp rendering of every Calculus I and Organic Chemistry symbol!
   - Also, `xml.sax.saxutils.escape()` MUST be applied to every bullet, formula, and example string *before* replacing `\n` with `<br/>` so expressions like `x<0` or `A & B` never crash ReportLab's `Paragraph` XML parser.
5. **PPTX Cover Image Compatibility (Obs 1.5 & 1.6):**
   - Because `cairosvg`/`rsvg-convert`/`inkscape` are absent and `python-pptx` only accepts raster images (JPG/PNG/GIF/BMP/TIFF), the 3 SVG-covered courses (`c02-04`, `c02-05`, `c02-06`) MUST use existing `.jpg` files from `public/images/` (listed in Section 4 below).

---

## 3. Caveats

- **Pre-existing 1.º Semestre / other-cycle legacy files:** The audit revealed pre-existing `UMG` text inside legacy Cycle 1 (`cur-c01-biologia.pptx`, `cur-c01-cad.pptx`), Cycle 2 (`cur-c02-anatomia.pptx`, `cur-c02-quimica-org.pptx`, `stem-calc1-presentacion.pptx`, `res-doc-muestreo-plagas.pdf`), and Cycles 3–10 files, plus the `cur-c01-cad` override bug in `media-enrichment.js:14`. Replacing/regenerating the Cycle 2 files eliminates the Cycle 2 violations (note `res-doc-muestreo-plagas.pdf` in `seed-data.js:470` is also tagged `cycle: 2, courseName: 'Entomología General'` — flag for orchestrator whether to leave it alone or regenerate/clean it too).
- **Live Firestore verification not performed:** Per scope constraints (`gcloud` disabled, read-only survey), Firestore state was inferred from `server.js` code rather than querying live Firestore.
- **No headless PDF visual rasterizer installed:** `pdftoppm`/`fitz`/`libreoffice` are missing, so automated PDF verification must validate page count (`/Type /Page\b` regex), metadata dictionary, and stream text in Python (or visually inspect via Playwright rendering the local server's PDF iframe if needed).
- **Firestore `articles` schema field limits (`firestore.rules:5`):** Even though Admin SDK bypasses rules, stay within `title <= 140 chars`, `summary <= 320 chars`, `body <= 8000 chars`, `authorName <= 80 chars` for schema hygiene and card layout cleanliness.

---

## 4. Conclusion — Exact 2.º Semestre Implementation Blueprint

### 4.1 Exact Filenames, Pack Placement, IDs & PPTX Cover Images (6 PPTX + 6 PDF = 12 New/Upgraded Files)

| # | Course (`courseName` exact) | `area` | Pack File | PPTX ID & Filename (`public/materials/...`) | PDF ID & Filename (`public/materials/...`) | PPTX Cover Image (Raster JPG) | `media-enrichment.js` Action |
|---|---|---|---|---|---|---|---|
| 1 | `Anatomía y Morfología Vegetal` | `Producción de Cultivos` | `course-curriculum-pack.js` | **Upgrade ID `cur-c02-anatomia`** → `cur-c02-anatomia.pptx` *(or `cur-ana-presentacion.pptx` if removing line 15)* | **New ID `cur-ana-manual`** → `cur-ana-manual.pdf` | `/home/antigravity/public/images/curso-anatomia.jpg` | Remove/update line 15 (`cur-c02-anatomia`) |
| 2 | `Cálculo I` | `Ciencias Básicas` | `stem-sciences-pack.js` | **Upgrade ID `stem-calc1-presentacion`** → `stem-calc1-presentacion.pptx` | **New ID `stem-calc1-formulario`** → `stem-calc1-formulario.pdf` | `/home/antigravity/public/images/curso-calculo.jpg` | None (not in `VERIFIED_MEDIA_URLS`) |
| 3 | `Comunicación Científica` | `Gestión y Tecnología` | `course-curriculum-pack.js` | **New ID `cur-com-presentacion`** → `cur-com-presentacion.pptx` | **Upgrade ID `cur-c02-comunicacion`** → `cur-c02-comunicacion.pdf` *(or `cur-com-manual.pdf` if removing line 30)* | `/home/antigravity/public/images/curso-comunicacion.jpg` | Remove/update line 30 (`cur-c02-comunicacion`) |
| 4 | `Entomología General` | `Sanidad Vegetal` | `course-curriculum-pack.js` | **New ID `cur-ent-presentacion`** → `cur-ent-presentacion.pptx` | **New ID `cur-ent-manual`** → `cur-ent-manual.pdf` | `/home/antigravity/public/images/curso-sanidad.jpg` | *(Optional: check legacy `res-doc-muestreo-plagas.pdf`)* |
| 5 | `Prácticas Agronómicas II` | `Producción de Cultivos` | `course-curriculum-pack.js` | **New ID `cur-pa2-presentacion`** → `cur-pa2-presentacion.pptx` | **New ID `cur-pa2-manual`** → `cur-pa2-manual.pdf` | `/home/antigravity/public/images/curso-hortalizas.jpg` | None |
| 6 | `Química Orgánica` | `Ciencias Básicas` | `stem-sciences-pack.js` | **Move/Upgrade ID `cur-c02-quimica-org`** *(or keep in `stem-sciences-pack.js` as `cur-c02-quimica-org` & delete duplicate stub in `course-curriculum-pack.js:1010`)* → `stem-qo-presentacion.pptx` *(and overwrite or delete legacy `cur-c02-quimica-org.pptx`!)* | **New ID `stem-qo-formulario`** → `stem-qo-formulario.pdf` | `/home/antigravity/public/images/curso-ciencias.jpg` | Remove line 16 (`cur-c02-quimica-org`) |

> **Simplification tip for Orchestrator:** Notice that overwriting `cur-c02-anatomia.pptx`, `cur-c02-comunicacion.pdf`, `cur-c02-quimica-org.pptx` (or deleting the old UMG-branded `cur-c02-quimica-org.pptx` after updating `media-enrichment.js`) guarantees **zero UMG-branded files** can ever be downloaded for any 2.º Semestre course! Removing lines 15, 16, and 30 from `media-enrichment.js` AND setting `resourceUrl: '/materials/<filename>'` directly on each pack entry gives clean, single-source-of-truth URLs with zero `"umg"` strings.

### 4.2 Exact Title & Body Conventions for Pack Entries
- **PPTX Pack Entry (`resourceType: 'presentacion'`):**
  - `title`: `'Presentación Completa (10 Diapositivas): <Course Short Name> — <Thematic Arc>'` (≤ 140 chars)
  - `summary`: `'Clase visual 16:9 descargable en PowerPoint (.pptx) con los 8 módulos completos de <Course>: ...'` (≤ 320 chars)
  - `resourceUrl`: `'/materials/<filename>.pptx'`
  - `body`: Exactly 8 blocks (`DIAPOSITIVA 1 — Módulo 1: ...` through `DIAPOSITIVA 8 — Módulo 8: ...`), each with 4 concise `•` bullets aligned 1:1 with the course's 8 modules.
- **PDF Pack Entry (`resourceType: 'documento'`):**
  - `title`: `'Manual <y Formulario / de Estudio / de Campo> PDF Completo (4 páginas): <Course> — 8 Módulos'` (≤ 140 chars)
  - `summary`: `'Manual ilustrado de 4 páginas descargable en PDF con ...'` (≤ 320 chars)
  - `resourceUrl`: `'/materials/<filename>.pdf'`
  - `body`: Numbered summary `1.` through `8.` matching the 8 modules (rendered below the inline PDF viewer in `App.tsx:1313-1323`).

### 4.3 Python Generator Script Requirements (Standalone — Do NOT Import `generate_c3_c4_decks_pdfs.py`)
1. Run with `/opt/pyenv/shims/python3` (or `python3`), writing outputs directly to `/home/antigravity/public/materials/`.
2. Save the generator script in scratch space (NOT in `.agents/teamwork/` and NOT polluting project root unless desired).
3. Slide 1 kicker MUST read `"PROYECTO DEL AGROESTUDIANTE · 2.º SEMESTRE"`.
4. Set explicit clean metadata on BOTH formats:
   - **PPTX:** `prs.core_properties.author = "Proyecto del Agroestudiante"`, `.title = course_title`, `.subject = ...`.
   - **PDF:** `SimpleDocTemplate(..., author="Proyecto del Agroestudiante", title=title, subject=subtitle, creator="Proyecto del Agroestudiante")`.
5. Register `DejaVuSans` (`/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf` + `DejaVuSans-Bold.ttf`) in ReportLab so math/calculus/organic-chem symbols render properly, AND XML-escape (`xml.sax.saxutils.escape`) all text before converting `\n` → `<br/>`.
6. Keep bullets/formulas concise enough that each 2-module pair fits comfortably on 1 US Letter page so `if idx in (2, 4, 6): story.append(PageBreak())` yields **exact 4 pages** (not 5!).
7. After generating into `public/materials/`, run `/usr/local/bun/bin/bun run build` so Vite copies all new `.pptx`/`.pdf` files into `dist/materials/`.

---

## 5. Verification Method

Run the following independent checks after implementing the 6 PPTX + 6 PDF files and updating the packs:

1. **JS Syntax & Frontend Build:**
   ```bash
   /usr/local/bun/bin/bun run typecheck && /usr/local/bun/bin/bun run build && \
   node --check /home/antigravity/server.js && \
   node --check /home/antigravity/course-curriculum-pack.js && \
   node --check /home/antigravity/stem-sciences-pack.js && \
   node --check /home/antigravity/media-enrichment.js
   ```
2. **PPTX/PDF Structural, Page-Count, Metadata & Zero-Banned-Terms Audit (Pure Python — uses only stdlib + `python-pptx`):**
   ```bash
   python3 -c "
   import os, re, zlib
   from pptx import Presentation

   BANNED = ['umg', 'mariano', 'gálvez', 'galvez', 'flashcard', 'flashka']
   EXPECTED_PPTX = [
     'cur-c02-anatomia.pptx', 'stem-calc1-presentacion.pptx', 'cur-com-presentacion.pptx',
     'cur-ent-presentacion.pptx', 'cur-pa2-presentacion.pptx', 'stem-qo-presentacion.pptx'
   ]
   EXPECTED_PDF = [
     'cur-ana-manual.pdf', 'stem-calc1-formulario.pdf', 'cur-c02-comunicacion.pdf',
     'cur-ent-manual.pdf', 'cur-pa2-manual.pdf', 'stem-qo-formulario.pdf'
   ]
   for fn in EXPECTED_PPTX:
     p = f'/home/antigravity/public/materials/{fn}'
     assert os.path.exists(p), f'Missing {p}'
     assert os.path.exists(f'/home/antigravity/dist/materials/{fn}'), f'Missing in dist: {fn}'
     prs = Presentation(p)
     assert len(prs.slides) == 9, f'{fn}: expected 9 slides, got {len(prs.slides)}'
     cp = prs.core_properties
     assert cp.author == 'Proyecto del Agroestudiante', f'{fn}: bad author {cp.author!r}'
     txt = ' '.join(sh.text_frame.text for s in prs.slides for sh in s.shapes if sh.has_text_frame)
     assert '2.º SEMESTRE' in txt, f'{fn}: missing 2.º SEMESTRE on cover'
     blob = (txt + ' ' + str(cp.title) + ' ' + str(cp.author) + ' ' + str(cp.subject)).lower()
     for b in BANNED:
       assert b not in blob, f'{fn}: BANNED TERM {b!r}'
     print('PPTX OK:', fn, len(prs.slides), 'slides')

   for fn in EXPECTED_PDF:
     p = f'/home/antigravity/public/materials/{fn}'
     assert os.path.exists(p), f'Missing {p}'
     assert os.path.exists(f'/home/antigravity/dist/materials/{fn}'), f'Missing in dist: {fn}'
     raw = open(p, 'rb').read()
     pages = len(re.findall(rb'/Type\s*/Page\b', raw))
     assert pages == 4, f'{fn}: expected 4 pages, got {pages}'
     assert b'/Author (Proyecto del Agroestudiante)' in raw, f'{fn}: missing clean Author'
     assert b'(anonymous)' not in raw and b'(unspecified)' not in raw, f'{fn}: anonymous/unspecified metadata'
     # Check only decompressed content streams + metadata (not raw ASCII85 binary)
     meta_slice = raw[:2000].decode('latin1', errors='ignore') + raw[-2000:].decode('latin1', errors='ignore')
     for b in BANNED:
       assert b not in meta_slice.lower(), f'{fn}: BANNED TERM in metadata {b!r}'
     print('PDF OK:', fn, pages, 'pages')
   "
   ```
   *(Adjust `EXPECTED_PPTX`/`EXPECTED_PDF` list if the implementer chooses `cur-ana-presentacion.pptx` / `cur-com-manual.pdf` instead of reusing `cur-c02-*` filenames.)*
3. **Backend Pack Resolution & No-Override Verification (Node ESM):**
   ```bash
   node -e "
   import('./seed-data.js').then(async ({ AGRONOMY_COURSES, STARTER_ARTICLES }) => {
     const fs = await import('node:fs');
     const { COMPLETE_CURRICULUM_RESOURCES } = await import('./course-curriculum-pack.js');
     const { STEM_SCIENCES_RESOURCES } = await import('./stem-sciences-pack.js');
     const { REAL_INSTITUTIONAL_PDFS } = await import('./real-documents-pack.js');
     const { VERIFIED_MEDIA_URLS, VERIFIED_YOUTUBE_VIDEOS } = await import('./media-enrichment.js');
     const all = [...STARTER_ARTICLES, ...COMPLETE_CURRICULUM_RESOURCES, ...VERIFIED_YOUTUBE_VIDEOS, ...REAL_INSTITUTIONAL_PDFS, ...STEM_SCIENCES_RESOURCES]
       .map(i => VERIFIED_MEDIA_URLS[i.id] ? { ...i, resourceUrl: VERIFIED_MEDIA_URLS[i.id] } : i);
     const ids = new Set();
     for (const i of all) {
       if (ids.has(i.id)) throw new Error('Duplicate ID: ' + i.id);
       ids.add(i.id);
     }
     for (const c of AGRONOMY_COURSES.filter(x => x.cycle === 2)) {
       const items = all.filter(a => a.courseName?.toLowerCase() === c.name.toLowerCase());
       const pres = items.filter(a => a.resourceType === 'presentacion' && a.title.includes('(10 Diapositivas)'));
       const pdfs = items.filter(a => a.resourceType === 'documento' && a.title.includes('(4 páginas)'));
       console.log(c.name, '→ pres(10):', pres.length, 'pdf(4p):', pdfs.length);
       if (pres.length !== 1 || pdfs.length !== 1) throw new Error('Incomplete flagship materials for ' + c.name);
       for (const m of [...pres, ...pdfs]) {
         const rel = m.resourceUrl.replace('https://agroestudiante-umg.cloud.run', '');
         if (!rel.startsWith('/materials/') || !fs.existsSync('public' + rel)) throw new Error('Broken local file: ' + m.resourceUrl);
         if (m.resourceType === 'presentacion') {
           const slides = m.body.trim().split(/(?=DIAPOSITIVA\\s+\\d+\\s*[—–-])/i).filter(Boolean);
           if (slides.length !== 8) throw new Error(m.id + ': expected 8 DIAPOSITIVA blocks, got ' + slides.length);
         }
       }
     }
     console.log('ALL 6 CYCLE 2 COURSES VERIFIED!');
   });
   "
   ```
- **Invalidation Conditions:** Any change to `resolveMaterialHref()` in `src/App.tsx`, `SlideDeckViewer.tsx` slide parsing regex, or `server.js` `ALL_STARTER_RESOURCES` merge order would require re-checking this specification.
