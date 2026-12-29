# Explorer 1 (`e2e_explorer_1`) Handoff Report — DOM, Interaction Flows, SVG Geometry & Runtime Network Investigation

## 1. Executive Summary & Critical Findings

1. **`bunx` binary does NOT exist on disk:** `/usr/local/bun/bin/` contains only `bun` (verified via `ls -la /usr/local/bun/bin/`). Use **`/usr/local/bun/bin/bun x vite preview --port <port> --host 127.0.0.1 --strictPort`** (or `./node_modules/.bin/vite preview ...`) instead of `bunx`.
2. **`vite preview` alone renders 0 courses:** `App.tsx:172` fetches `GET /api/catalog`, which `vite preview` serves as SPA fallback `index.html` (`200 text/html`), causing `res.json()` to throw and fallback `POST /api/bootstrap` to 404. Meanwhile, external HTTPS to `firestore.googleapis.com` and `fonts.googleapis.com` fails in the sandbox with `net::ERR_CERT_AUTHORITY_INVALID`. Tier 3 & 4 Playwright tests **must** intercept `**/api/catalog` using the real merged catalog built from `seed-data.js` + backend packs (exact `server.js:18-30` merge logic) and handle external sandbox hosts cleanly.
3. **Zero-false-positive SVG `getBBox()` requires CTM transformation:** `el.getBBox()` returns untransformed local coordinates, which causes false positives on rotated `<text>` (e.g., `experimental_blocks` `transform="rotate(-90 62 132)"`). Transforming all 4 corners via `svg.getScreenCTM().inverse().multiply(el.getScreenCTM())` fixes rotated text completely.
4. **Empirical baseline alert on existing S2-reused diagram `leaf_deficiencies`:** Headless Linux Chromium (using fallback DejaVu Sans when Google Fonts is offline) renders 2 real text-box overflows in existing `AgronomyDiagram.tsx:507,519` (`leaf_deficiencies`, wired to S2 `pa2-m6`), while `calculus_curves`, `statistics_distribution`, and `ipm_pyramid` pass with 0 overflows.

---

## 2. Exact DOM Selectors, ARIA Attributes & Interaction Flows

### 2.1 Top-Level Navigation to `Cursos` (`activeTab === 'pensum'`)
Responsive switch occurs at `@media (max-width: 900px)` (`src/index.css:1196-1199, 1228-1260, 2126-2128`):
- **Desktop (`1280×800`, `.desktop-nav` visible, `.mobile-bottom-nav` hidden):**
  - Container: `nav.desktop-nav[aria-label="Navegación principal"]` (`src/App.tsx:742-755`)
  - Button selector: `#nav-pensum` (`button#nav-pensum.nav-item`, text `'Cursos'`, active class `.active`)
  - Alternative from hero (`Aprender` tab): `button.btn-accent` with text `'Empezar por 1.º Semestre'` (`src/App.tsx:829-836`)
- **Mobile (`375×812`, `.desktop-nav` hidden, `.mobile-bottom-nav` visible as 6-col fixed bottom grid):**
  - Container: `nav.mobile-bottom-nav[aria-label="Navegación móvil"]` (`src/App.tsx:1160-1172`)
  - Button selector: `.mobile-bottom-nav button.mobile-nav-btn` filtered by text `'Cursos'` (note: mobile nav buttons do **not** have `id` attributes; `src/App.tsx:1162-1170`).
  - Empirically verified at `375×812`: `desktop_nav_vis=False`, `mobile_nav_vis=True`.

### 2.2 Unlocking Semester 2 (`Vista previa de semestres`)
- **Catalog heading:** `h2#pensum-heading` (`'Plan de Estudios de Ingeniería en Agronomía'`, `src/components/PensumExplorer.tsx:1432`).
- **Unlock toggle button (`PensumExplorer.tsx:1439-1449`):**
  - Initial state (`previewAllSemesters === false`): `button.btn.btn-sm.btn-secondary` with accessible name `'Vista previa de semestres'` (use `page.get_by_role('button', name='Vista previa de semestres')`).
  - Active state (`previewAllSemesters === true`): class switches to `btn-accent` and text switches to `'Desbloqueo libre activo'`.
- **Locked behavior before clicking:** Semester 2+ cards carry `.course-card-locked` (`PensumExplorer.tsx:1578`) and clicking one opens `div.alert-banner[role="status"]` (`PensumExplorer.tsx:1484-1498`) instead of entering the course workspace.
- **Optional semester filter:** `select#pensum-cycle-select[aria-label="Filtrar por semestre"]` (`PensumExplorer.tsx:1513-1527`, value `'2'` filters to `2.º Semestre`), search input `input#pensum-search` (`PensumExplorer.tsx:1503-1510`).

### 2.3 Selecting Any of the 6 Semester 2 Courses & Returning to Catalog
- **Cycle group container:** `.cycle-group` whose `.cycle-heading .cycle-num` is `'2.º Semestre'` (`PensumExplorer.tsx:1554-1566`).
- **Course card button (`PensumExplorer.tsx:1575-1643`):**
  - Element: `button.course-card.course-card-visual`
  - Title element inside card: `h4.course-cover-title` (`PensumExplorer.tsx:1620`)
  - Deep-course badge (once unlocked & registered in `DEEP_PROGRESSIVE_COURSES`): `span.course-code-pill` with text `'8 módulos completos'` (`PensumExplorer.tsx:1605-1608`).
  - **Exact non-ambiguous locator (REQUIRED to avoid substring collisions like `'Cálculo I'` vs `'Cálculo II'` or `'Prácticas Agronómicas I'` vs `'Prácticas Agronómicas II'`):**
    ```python
    page.locator("button.course-card").filter(
        has=page.locator("h4.course-cover-title", has_text=re.compile(f"^{re.escape(course_name)}$"))
    )
    ```
- **6 Semester 2 `course.name` values (from `seed-data.js:11-16`):**
  1. `Anatomía y Morfología Vegetal` (`c02-01`)
  2. `Cálculo I` (`c02-02`)
  3. `Comunicación Científica` (`c02-03`)
  4. `Entomología General` (`c02-04`)
  5. `Prácticas Agronómicas II` (`c02-05`)
  6. `Química Orgánica` (`c02-06`)
- **Workspace opened assertions (`PensumExplorer.tsx:363, 426, 443`):**
  - Container: `section.course-workspace[aria-labelledby="workspace-course-title"]`
  - Title: `h1#workspace-course-title` equals exact `course.name`
  - Modules tab text: `'Módulos (8)'` (proves `deepCourse` matched `DEEP_PROGRESSIVE_COURSES`; unmatched courses fall back to `'Temario (4)'`, `PensumExplorer.tsx:443`).
- **Back to catalog button (`PensumExplorer.tsx:367-377`):**
  - `.workspace-topbar-left button.btn-secondary` with accessible name `'Plan de Estudios'` (`page.get_by_role('button', name='Plan de Estudios')`).

### 2.4 Stepping Through Modules (`m1..m8`) — Desktop Sidebar vs. Mobile Drawer
Responsive switch occurs at `@media (max-width: 920px)` (`src/index.css:3488-3500`):
- **Desktop (`1280×800`, `.workspace-sidebar` visible, `.workspace-mobile-drawer` hidden):**
  - Sidebar container: `aside.workspace-sidebar[aria-label="Índice de módulos"]` (`PensumExplorer.tsx:531-588`)
  - Module buttons (8 items, index `0..7`): `.workspace-sidebar nav.syllabus-list button.syllabus-item` (`PensumExplorer.tsx:538-571`). Active button has `.active`; completed module (both checks correct) has `.done`.
  - Bottom sequential navigation (`PensumExplorer.tsx:886-923`):
    - Previous: `footer.lesson-footer-nav button.btn-secondary` (`'Módulo anterior'`, disabled on `m1`)
    - Next (`m1..m7`): `footer.lesson-footer-nav button.btn-primary` (`'Siguiente: Módulo <N>'`)
    - On `m8`: `footer.lesson-footer-nav button.btn-accent` (`'Ir a la Prueba Corta de Aprobación'`)
- **Mobile (`375×812`, `.workspace-sidebar` hidden, `.workspace-mobile-drawer` visible):**
  - Empirically verified at `375×812`: `sidebar_vis_m=False`, `drawer_vis_m=True`, `mobile_items=8`.
  - Toggle button: `.workspace-mobile-drawer button.workspace-mobile-toggle` (`PensumExplorer.tsx:486-499`, text `'Módulo N de 8: <title>'`).
  - Expanded list: `.workspace-mobile-list button.syllabus-item` (`PensumExplorer.tsx:500-527`). Clicking an item sets `activeModuleIdx` AND auto-closes the drawer (`setMobileSyllabusOpen(false)`, line 511), so tests must re-click `.workspace-mobile-toggle` before selecting the next module from the drawer (or use `footer.lesson-footer-nav button.btn-primary` for sequential stepping).
- **Active module content selectors (`PensumExplorer.tsx:591-807`):**
  - Header badge: `.lesson-header .tema-num-badge` (`'Módulo N de 8 · <level>'`, lines 601-607)
  - Module title: `.lesson-header h2` (line 617)
  - Key terms: `.key-terms-grid .key-term-card` (4 items, lines 647-654)
  - Reference table: `.lesson-table-wrap table.lesson-table` (lines 701-719)
  - Formulas: `.formula-cards-grid .formula-card` (lines 728-736)
  - Worked examples: `.examples-stack .prog-example-box` (lines 744-763)
  - Common mistakes: `.mistakes-box .mistake-row` (lines 768-784)

### 2.5 `practiceChecks` Interaction & `approvalExam` Tab
- **Module Comprehension Checks (`PensumExplorer.tsx:810-883`):**
  - Container: `.prog-check-box` (header `h3` shows `Comprobación práctica del Módulo N (X/2 correctas)`).
  - Individual check cards (2 per module): `.prog-check-box .checks-stack .single-check-card` (lines 827-880).
  - Options (4 per check, letters `A..D` in `.quiz-opt-letter`): `.quiz-options-list button.quiz-option-btn` (lines 836-867).
  - **Click behavior:** Sets `checkAnswers[chk.id] = oIdx` and persists to `window.localStorage['agroestudiante_module_checks_v1']` (`PensumExplorer.tsx:149-164`). **Test isolation note:** Always use a fresh Playwright `BrowserContext` or clear `localStorage` so prior answers do not persist across test runs.
  - **Post-click DOM assertions:**
    - Correct option receives class `.opt-correct`; if user picked a wrong option, clicked button receives `.opt-wrong` (lines 840-843; empirically verified: `state classes count=2` on wrong pick, `1` on right pick).
    - Explanation box `.quiz-explanation-box` becomes visible inside that `.single-check-card` (lines 868-877; `strong` shows `'¡Excelente! Respuesta correcta.'` or `'Revisa la explicación:'`).
    - Note: practice check buttons remain clickable after answering (user can change answer to reach mastery).
- **Approval Exam Tab (`PensumExplorer.tsx:455-467, 1221-1358`):**
  - Tab button: `.workspace-tabs button[role="tab"]` containing text `'Prueba Corta'` (`aria-selected="true"` when active; also reachable via sidebar `'Hacer Prueba Corta'` at line 575 or m8 footer `'Ir a la Prueba Corta de Aprobación'` at line 911).
  - Panel container: `.workspace-panel.workspace-exam-panel` (line 1222).
  - Question counter badge: `.workspace-exam-panel .cycle-tag` → `'Pregunta 1 de 8 · Nota mínima de aprobación: 70%'` (lines 1275-1278; empirically verified).
  - Question prompt: `.workspace-exam-panel h2` (line 1288).
  - Answer options (4 buttons): `.workspace-exam-panel .quiz-options-list button.quiz-option-btn` (lines 1291-1317; `disabled` becomes `true` once answered).
  - Post-answer explanation & next button: `.workspace-exam-panel .quiz-explanation-box` (line 1319), with `button.btn-primary` labeled `'Siguiente pregunta →'` (questions 1–7) or `'Ver resultado final'` (question 8, lines 1328-1337).
  - Results screen (`examFinished === true`): `h2` contains `'¡Curso Aprobado!'` (≥ 70%) or `'Sigue repasando'` (< 70%), plus `'Volver a los módulos'` and `'Repetir prueba corta'` buttons (lines 1235-1267).

### 2.6 `Archivos y Videos` Tab, `SlideDeckViewer` (`(10 Diapositivas)`), and Local PDF Viewer (`(4 páginas)`)
- **Tab button (`PensumExplorer.tsx:445-454`):**
  - `.workspace-tabs button[role="tab"]` containing `'Archivos y Videos'` (shows count: `Archivos y Videos (N)`).
- **Sub-filter chips (`PensumExplorer.tsx:1148-1168`):**
  - `.workspace-panel .chip-row button.filter-chip` (`'Todos (N)'`, `'Presentaciones'`, `'Documentos / PDFs'`, `'Videos'`, `'Ejercicios'`, `'Guías'`).
- **Material cards (`PensumExplorer.tsx:1188-1213`):**
  - `.workspace-materials-grid button.workspace-material-card`
  - Type badge inside card: `span.res-type-badge.res-type-presentacion` / `.res-type-documento` / `.res-type-video` / `.res-type-ejercicio` / `.res-type-guia` (`PensumExplorer.tsx:96-112`).
  - Title inside card: `h4` (`PensumExplorer.tsx:1200`).
  - Footer link text (`PensumExplorer.tsx:1202-1210`): `'Abrir presentación en pantalla completa →'` for `presentacion`; `'Leer o descargar PDF →'` when `resourceUrl` ends with `.pdf`.
- **Fullscreen Reader Modal (`src/App.tsx:1175-1409`):**
  - Backdrop: `div.modal-backdrop.modal-backdrop-fullscreen[role="dialog"][aria-modal="true"][aria-labelledby="reader-title"]` (`App.tsx:1183-1189`).
  - Close button: `.reader-fullscreen-topbar button` with text `'Cerrar y volver'` (`App.tsx:1195-1202`), or `Escape` key (`App.tsx:157-161`).
  - Title: `h2#reader-title` (`App.tsx:1222-1224`).
- **Presentation (`SlideDeckViewer.tsx:129-252`, rendered when `resourceType === 'presentacion'`):**
  - Wrapper: `.slide-deck-shell` (`line 129`)
  - Slide counter (always visible): `.slide-controls-bar .slide-step-label` → `'Diapositiva 1 de 10'` (`lines 201-203`; empirically verified!).
  - Content-slide counter badge (visible on slides 2–9 only, `slide.kind === 'content'`): `.slide-topbar .slide-counter-badge` → `'2 / 10'` (`lines 155-157`).
  - Thumbnail strip (all 10 slides): `.slide-dots-row button.slide-thumb-btn` (exact count = `10`; active has `.active`, `lines 238-250`).
  - Navigation buttons:
    - Previous: `.slide-controls-bar button` with text `'Anterior'` (`disabled` on slide 1, `lines 192-200`)
    - Next: `.slide-controls-bar button` with text `'Siguiente'` (`disabled` on slide 10, `lines 204-212`)
    - Keyboard `ArrowRight` / `ArrowLeft` also navigates slides (`lines 93-103`).
  - Download `.pptx` link (`lines 225-234`, rendered when `isPptx` is true in `App.tsx:1179,1238`):
    - `.slide-controls-bar a[download]` (`className="btn btn-accent btn-sm"`, text `'Descargar PowerPoint (.pptx)'`, `href` starts with `'/materials/'` and ends with `'.pptx'`).
- **Local PDF Manual (`App.tsx:1178, 1271-1310`, triggered when `resolvedHref` starts with `'/materials/'` and ends with `'.pdf'`):**
  - Embedded PDF iframe: `.pdf-viewer-shell iframe.pdf-viewer-frame` (`App.tsx:1303-1308`, `src="/materials/<file>.pdf"`, `title="PDF: <article.title>"`). Empirically verified on `Álgebra Superior` (`src='/materials/stem-alg-formulario.pdf'`, zero console errors).
  - Download `.pdf` link: `.external-resource-box a[download]` (`className="btn btn-primary btn-sm"`, text `'Descargar PDF'`, `href="/materials/<file>.pdf"`, `App.tsx:1280-1297`).
  - Note: For local PDFs, `App.tsx:1313-1324` also renders an inline `<AgronomyDiagram compact />` and `.reader-body` below the iframe.

---

## 3. SVG Diagram Structure & Exact `getBBox()` Overflow Geometry Rule

### 3.1 DOM Structure (`src/components/AgronomyDiagram.tsx:275-283`)
- Card: `figure.agro-diagram-card` (adds `.agro-diagram-compact` inside PDF/article reader modals).
- Title bar: `.agro-diagram-head span`
- SVG wrapper: `.agro-diagram-svg-wrap`
- SVG element: `.agro-diagram-svg-wrap svg[role="img"]` (`width: 100%; height: auto; display: block;` per `src/index.css:2159-2164`, `viewBox="0 0 680 <250..265>"`).
- Caption: `figcaption.agro-diagram-caption`

### 3.2 Exact Geometric Algorithm (Zero False Positives on Rotated Text, Nested Cards, & Decorative Markers)
Raw `el.getBBox()` returns coordinates in the element's **local untransformed space**, which breaks on rotated `<text>` (such as `experimental_blocks` `transform="rotate(-90 62 132)"` at `AgronomyDiagram.tsx:625`).

**Verified CTM-aware viewBox algorithm (empirically tested across 12 existing diagrams):**
```js
const svg = document.querySelector('.agro-diagram-svg-wrap svg');
const [vx, vy, vw, vh] = svg.getAttribute('viewBox').trim().split(/\s+/).map(Number);
const svgInv = svg.getScreenCTM().inverse();

function toViewBoxBBox(el) {
  const bb = el.getBBox();
  const m = svgInv.multiply(el.getScreenCTM());
  const pts = [
    new DOMPoint(bb.x, bb.y),
    new DOMPoint(bb.x + bb.width, bb.y),
    new DOMPoint(bb.x, bb.y + bb.height),
    new DOMPoint(bb.x + bb.width, bb.y + bb.height),
  ].map(p => p.matrixTransform(m));
  const xs = pts.map(p => p.x), ys = pts.map(p => p.y);
  return { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
}

// 1. Collect candidate enclosing <rect> containers (exclude tiny decorative dots/markers like 8x8 OSNAP boxes,
//    KEEP structural fill="none" panel frames like CAD viewport at AgronomyDiagram.tsx:773)
const rects = Array.from(svg.querySelectorAll('rect'))
  .map(r => toViewBoxBBox(r))
  .filter(r => r.w >= 24 && r.h >= 14);

// 2. For every <text> element:
//    - Find all candidate rects containing text center (cx, cy)
//    - Sort ascending by area (r.w * r.h) -> enclosing[0] is the tightest container (pill < card < canvas bg)
//    - Tolerance = 1.0 SVG unit for subpixel font hinting
const TOL = 1.0;
for (const t of svg.querySelectorAll('text')) {
  const bb = toViewBoxBBox(t);
  const cx = bb.x + bb.w / 2;
  const cy = bb.y + bb.h / 2;

  // Check A: Must fit inside SVG viewBox
  const overflowsViewBox =
    bb.x < vx - TOL || bb.y < vy - TOL ||
    bb.x + bb.w > vx + vw + TOL || bb.y + bb.h > vy + vh + TOL;

  // Check B: Must fit inside smallest enclosing <rect>
  const enclosing = rects
    .filter(r => cx >= r.x && cx <= r.x + r.w && cy >= r.y && cy <= r.y + r.h)
    .sort((a, b) => (a.w * a.h) - (b.w * b.h));
  const box = enclosing[0] || null;
  const overflowsBox = box
    ? (bb.x < box.x - TOL || bb.x + bb.w > box.x + box.w + TOL ||
       bb.y < box.y - TOL || bb.y + bb.h > box.y + box.h + TOL)
    : false;
}
```
- **Why this handles nested rects & non-rect shapes cleanly:**
  - Full-canvas background `<rect x="0" y="0" width="680" height="260">` has the largest area (`176,800`), so it is only selected when no card/pill rect encloses `(cx, cy)` (e.g., titles placed directly on the canvas or texts inside `<polygon>` like `ipm_pyramid`).
  - Progress bars (`irrigation_balance:547-549`): the `%` label sits to the right of the filled bar inside the track rect (`w=360`), so its `(cx, cy)` falls inside the track rect and outside the filled bar — no false positive.
  - Nested card + pill (`algebra_formulas:286,288`, `human_dev_leadership:715,717`, `cad_coordinates_parcel:797,799`): sorting by `w * h` always picks the innermost pill/tile rect first.
- **Empirical baseline results (Linux Chromium `159.0.8154.6` with system sans-serif fallback):**
  - Existing S2-reused diagrams that **PASS (0 overflows)**: `calculus_curves` (11 texts), `statistics_distribution` (12 texts), `ipm_pyramid` (5 texts), plus `experimental_blocks` (16 texts incl. `-90°` rotated text).
  - Existing S2-reused diagram with **REAL defects (`pa2-m6`)**: `leaf_deficiencies` (`AgronomyDiagram.tsx:507,519`) overflows its card rect on 2 lines:
    - `'HOJAS VIEJAS (Nutrientes Móviles)'` (`bb.x=32, w=234 => right=266` vs rect `x=18, w=224 => right=242`, **+24px overflow**).
    - `'• Boro (B): muerte de ápice / mal cuaje'` (`bb.x=452, w=216.8 => right=668.8` vs rect `x=438, w=224 => right=662`, **+6.8px overflow**).
  - Note: Tier 3 tests targeting all 13 S2 module-diagram slots (`PROJECT.md:130-136`) will legitimately flag `leaf_deficiencies` until fixed in M4/M6 (which is desirable because `pa2-m6` renders it!). Pre-existing S1-only diagrams `algebra_formulas` (`m7`) and `chemistry_ph_solutions` (`m8`) also had 1 minor overflow each in fallback fonts, so Tier 3 should assert strictly on the **S2 diagrams** (the 9 new bespoke S2 diagrams + the 4 existing diagrams wired into S2 modules) rather than failing on unrelated S1-only diagrams.

---

## 4. Network Requests on Page Load & Clean Offline Sandbox Handling

### 4.1 Empirically Observed Requests on `vite preview` Load
Captured via Playwright against `http://127.0.0.1:4179/` (from `index.html:11-16`, `src/App.tsx:170-296`, `src/firebase.ts:12-14`):
1. **Same-origin static assets:** `/`, `/assets/*.js`, `/assets/*.css`, `/images/*.jpg`, `/materials/*.pdf`, `/materials/*.pptx`.
2. **Same-origin catalog API:** `GET /api/catalog` (`App.tsx:172`). If this fails or returns non-JSON (as happens on bare `vite preview`), `App.tsx:205` calls `POST /api/bootstrap` → `404 Not Found`.
3. **Google Fonts (`index.html:11-16`):** `GET https://fonts.googleapis.com/css2?family=Fraunces...` (and `fonts.gstatic.com` if CSS loads) → fails in sandbox with `net::ERR_CERT_AUTHORITY_INVALID`, emitting Chromium `console.error`.
4. **Cloud Firestore live listeners (`App.tsx:226-288`, `firebase-applet-config.json`):**
   - `POST https://firestore.googleapis.com/google.firestore.v1.Firestore/Listen/channel?VER=8&database=projects%2Fsilicon-wall-jc43l%2Fdatabases%2Fagroestudiante-db...`
   - `GET https://www.google.com/images/cleardot.gif?zx=...` (Firestore SDK network-health ping)
   - Without interception, each retry fails with `net::ERR_CERT_AUTHORITY_INVALID`, emitting repeated Chromium `Failed to load resource` errors + `@firebase/firestore` `Could not reach Cloud Firestore backend` error + `WebChannelConnection` warnings.

### 4.2 Recommended Playwright Interception & Non-Masking Error Gate
Empirically verified in Probe 2 (`MODE fulfill_200_fs` + full UI interaction run):
```python
# 1. Serve real merged local catalog at **/api/catalog (exact server.js:18-30 logic)
page.route("**/api/catalog", lambda r: r.fulfill(
    status=200, content_type="application/json", body=catalog_json_bytes
))
# 2. Neutralize sandbox-blocked external font & Firestore transport hosts ONLY
page.route("https://fonts.googleapis.com/**", lambda r: r.fulfill(status=200, content_type="text/css", body=""))
page.route("https://fonts.gstatic.com/**", lambda r: r.fulfill(status=200, content_type="font/woff2", body=b""))
page.route("https://www.google.com/images/cleardot.gif*", lambda r: r.fulfill(
    status=200, content_type="image/gif",
    body=b"GIF89a\x01\x00\x01\x00\x80\x00\x00\x00\x00\x00\xff\xff\xff!\xf9\x04\x01\x00\x00\x00\x00,\x00\x00\x00\x00\x01\x00\x01\x00\x00\x02\x02D\x01\x00;"
))
page.route("https://firestore.googleapis.com/**", lambda r: r.fulfill(status=200, content_type="text/plain", body=""))
```
- **Exact console/network assertions (NEVER masks real app bugs):**
  1. `pageerrors == []` (zero uncaught JS exceptions).
  2. Zero `requestfailed` and zero `status >= 400` responses for any same-origin URL (`http://127.0.0.1:<port>/**`), catching missing images, missing `/materials/*.pdf`, missing `/materials/*.pptx`, or broken bundles!
  3. Zero `console.error` messages **except** the single narrow Firestore offline-SDK message emitted once per context:
     ```python
     def is_expected_firestore_offline_error(text: str) -> bool:
         return (
             "@firebase/firestore: Firestore (" in text
             and "Could not reach Cloud Firestore backend" in text
             and "FirebaseError: [code=unavailable]" in text
         )
     ```
     (Crucially, `Firestore Error:` from `src/firebase.ts:62`, React errors, 404s, TypeErrors, and all other `console.error` messages are NOT allowlisted and will FAIL the test!)

---

## 5. Verified `vite preview` Command & `server.js` `/api/catalog` Contract

### 5.1 Verified Preview Server Launch Command
- Available binaries verified:
  - `/usr/local/bun/bin/bun` (works; **`/usr/local/bun/bin/bunx` does NOT exist!**)
  - `./node_modules/.bin/vite` (`vite/6.4.6`)
  - `/opt/nvm/current/bin/node` (`v22.23.5`)
  - `/opt/pyenv/shims/python3` (`3.12.16`, Playwright + Chromium `159.0.8154.6`)
- **Verified launch command (tested on ports 4179, 4180, 4181):**
  ```bash
  /usr/local/bun/bin/bun x vite preview --port <PORT> --host 127.0.0.1 --strictPort
  ```
  (Alternative: `./node_modules/.bin/vite preview --port <PORT> --host 127.0.0.1 --strictPort`). Serves `dist/` including `dist/materials/*` and `dist/images/*` copied by `bun run build`.

### 5.2 Exact `server.js` `/api/catalog` Merging & JSON Shape (`server.js:18-30, 158-185`)
- **Article merge order (`server.js:18-30`):**
  1. `STARTER_ARTICLES` (`seed-data.js`)
  2. `COMPLETE_CURRICULUM_RESOURCES` (`course-curriculum-pack.js`)
  3. `VERIFIED_YOUTUBE_VIDEOS` (`media-enrichment.js`)
  4. `REAL_INSTITUTIONAL_PDFS` (`real-documents-pack.js`)
  5. `STEM_SCIENCES_RESOURCES` (`stem-sciences-pack.js`)
  - For each item, if `VERIFIED_MEDIA_URLS[item.id]` (`media-enrichment.js`) is truthy, override `item.resourceUrl = VERIFIED_MEDIA_URLS[item.id]`.
  - Filter `published === true` and sort descending by `createdAt` (`String(b.createdAt || '').localeCompare(String(a.createdAt || ''))`, `server.js:166,173-175`).
- **Response JSON shape (`server.js:180` vs `src/App.tsx:176-202`):**
  ```json
  {
    "courses": [...],       // AGRONOMY_COURSES (60 items from seed-data.js)
    "articles": [...],      // merged & sorted published articles (currently 139 items)
    "questions": [...],     // STARTER_QUESTIONS (isPublic: true)
    "answers": [...],       // STARTER_ANSWERS
    "publicDecks": [],      // returned by server.js:180
    "studyDecks": []        // read by App.tsx:199 (include both keys in test mock)
  }
  ```
- **Responsive Overflow Check (verified at `375×812`):**
  `document.documentElement.scrollWidth <= window.innerWidth` returned `375 <= 375` (0px overflow) on both catalog view and deep course workspace view.
