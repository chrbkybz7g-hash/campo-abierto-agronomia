"""Tier 3: PPTX binary precision, PDF binary precision, and Chromium CTM-aware SVG getBBox() audit."""
from __future__ import annotations

import json
import re
from typing import Any

from playwright.sync_api import sync_playwright
from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE

from .common import (
    JSON_SENTINEL,
    REPO_ROOT,
    S2_BESPOKE_DIAGRAM_IDS,
    S2_COURSES,
    S2_MOD_DIAGRAM_MAP,
    CheckResult,
    VitePreviewServer,
    find_banned_terms,
    inspect_pdf,
    load_merged_catalog,
    run_bun_eval,
    run_check,
    setup_offline_routes,
)

SVG_CTM_BBOX_JS = """() => {
  const svgs = Array.from(document.querySelectorAll('.agro-diagram-svg-wrap svg'));
  const headEl = document.querySelector('figure.agro-diagram-card .agro-diagram-head span');
  const title = headEl ? headEl.textContent.trim() : '';
  const TOL = 1.0;

  const out = [];
  for (const svg of svgs) {
    const vbAttr = (svg.getAttribute('viewBox') || '').trim();
    const parts = vbAttr.split(/\\s+/).map(Number);
    if (parts.length !== 4 || parts.some(Number.isNaN)) {
      out.push({ title, error: `Invalid viewBox: ${vbAttr}`, textCount: 0, violations: [] });
      continue;
    }
    const [vx, vy, vw, vh] = parts;
    const screenCtm = svg.getScreenCTM();
    if (!screenCtm) {
      out.push({ title, error: 'svg.getScreenCTM() returned null', textCount: 0, violations: [] });
      continue;
    }
    const svgInv = screenCtm.inverse();

    function toViewBoxBBox(el) {
      const bb = el.getBBox();
      const elCtm = el.getScreenCTM();
      const m = elCtm ? svgInv.multiply(elCtm) : new DOMMatrix();
      const pts = [
        new DOMPoint(bb.x, bb.y),
        new DOMPoint(bb.x + bb.width, bb.y),
        new DOMPoint(bb.x, bb.y + bb.height),
        new DOMPoint(bb.x + bb.width, bb.y + bb.height),
      ].map((p) => p.matrixTransform(m));
      const xs = pts.map((p) => p.x);
      const ys = pts.map((p) => p.y);
      const minX = Math.min(...xs);
      const minY = Math.min(...ys);
      return {
        x: minX,
        y: minY,
        w: Math.max(...xs) - minX,
        h: Math.max(...ys) - minY,
      };
    }

    const rects = Array.from(svg.querySelectorAll('rect'))
      .map((r) => toViewBoxBBox(r))
      .filter((r) => r.w >= 24 && r.h >= 14);

    const texts = Array.from(svg.querySelectorAll('text'));
    const violations = [];

    for (const t of texts) {
      const txt = (t.textContent || '').trim();
      if (!txt) continue;
      const bb = toViewBoxBBox(t);
      const cx = bb.x + bb.w / 2;
      const cy = bb.y + bb.h / 2;

      const overflowsViewBox =
        bb.x < vx - TOL ||
        bb.y < vy - TOL ||
        bb.x + bb.w > vx + vw + TOL ||
        bb.y + bb.h > vy + vh + TOL;
      if (overflowsViewBox) {
        violations.push({
          kind: 'viewBox',
          text: txt,
          bb: { x: +bb.x.toFixed(1), y: +bb.y.toFixed(1), w: +bb.w.toFixed(1), h: +bb.h.toFixed(1) },
          container: { x: vx, y: vy, w: vw, h: vh },
        });
      }

      const enclosing = rects
        .filter((r) => cx >= r.x && cx <= r.x + r.w && cy >= r.y && cy <= r.y + r.h)
        .sort((a, b) => a.w * a.h - b.w * b.h);
      const box = enclosing[0] || null;
      if (box) {
        const overflowsBox =
          bb.x < box.x - TOL ||
          bb.x + bb.w > box.x + box.w + TOL ||
          bb.y < box.y - TOL ||
          bb.y + bb.h > box.y + box.h + TOL;
        if (overflowsBox) {
          violations.push({
            kind: 'rect',
            text: txt,
            bb: { x: +bb.x.toFixed(1), y: +bb.y.toFixed(1), w: +bb.w.toFixed(1), h: +bb.h.toFixed(1) },
            container: { x: +box.x.toFixed(1), y: +box.y.toFixed(1), w: +box.w.toFixed(1), h: +box.h.toFixed(1) },
          });
        }
      }
    }

    out.push({
      title,
      ariaLabel: svg.getAttribute('aria-label') || '',
      viewBox: vbAttr,
      textCount: texts.length,
      violations,
    });
  }
  return out;
}"""


def _slide_text_and_picture(slide: Any) -> tuple[str, bool]:
    texts: list[str] = []
    has_pic = False

    def walk(shapes: Any) -> None:
        nonlocal has_pic
        for shape in shapes:
            if shape.shape_type == MSO_SHAPE_TYPE.PICTURE:
                has_pic = True
            if shape.shape_type == MSO_SHAPE_TYPE.GROUP:
                walk(shape.shapes)
            if shape.has_text_frame:
                texts.append(shape.text_frame.text)
            if shape.has_table:
                for row in shape.table.rows:
                    for cell in row.cells:
                        texts.append(cell.text)

    walk(slide.shapes)
    return "\n".join(texts), has_pic


def _is_us_letter(mediaboxes: list[str]) -> bool:
    if not mediaboxes:
        return False
    for mb in mediaboxes:
        parts = mb.split()
        if len(parts) != 4:
            return False
        try:
            x0, y0, x1, y1 = (float(p) for p in parts)
        except ValueError:
            return False
        if not (abs(x0) <= 1.0 and abs(y0) <= 1.0 and abs(x1 - 612.0) <= 1.5 and abs(y1 - 792.0) <= 1.5):
            return False
    return True


def _load_diagram_meta_titles() -> dict[str, str]:
    ts_code = f"""
import ts from 'typescript';
import fs from 'node:fs';

const src = fs.readFileSync('./src/components/AgronomyDiagram.tsx', 'utf8');
const sf = ts.createSourceFile('AgronomyDiagram.tsx', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
const titles: Record<string, string> = {{}};
function visit(node: ts.Node) {{
  if (
    ts.isVariableDeclaration(node) &&
    ts.isIdentifier(node.name) &&
    node.name.text === 'DIAGRAM_META' &&
    node.initializer &&
    ts.isObjectLiteralExpression(node.initializer)
  ) {{
    for (const prop of node.initializer.properties) {{
      if (ts.isPropertyAssignment(prop) && ts.isObjectLiteralExpression(prop.initializer)) {{
        const key = ts.isStringLiteral(prop.name) || ts.isIdentifier(prop.name) ? prop.name.text : prop.name.getText(sf);
        for (const sub of prop.initializer.properties) {{
          if (ts.isPropertyAssignment(sub)) {{
            const sk = ts.isStringLiteral(sub.name) || ts.isIdentifier(sub.name) ? sub.name.text : sub.name.getText(sf);
            if (sk === 'title' && ts.isStringLiteral(sub.initializer)) {{
              titles[key] = sub.initializer.text;
            }}
          }}
        }}
      }}
    }}
  }}
  ts.forEachChild(node, visit);
}}
visit(sf);
process.stdout.write({json.dumps(JSON_SENTINEL)} + JSON.stringify(titles));
"""
    try:
        return run_bun_eval(ts_code, timeout=60)
    except Exception:  # noqa: BLE001
        return {}


def run_tier3(port: int | None = None) -> list[CheckResult]:
    """Execute Tier 3 PPTX precision, PDF precision, and Chromium SVG getBBox() overflow checks."""
    results: list[CheckResult] = []

    # T3.1: PPTX binary precision for all 6 S2 decks
    for spec in S2_COURSES:
        def _make_pptx_check(course_spec: dict[str, str]):
            def _check() -> tuple[bool, str]:
                rel = course_spec["pptx_url"].lstrip("/")
                pub_path = REPO_ROOT / "public" / rel
                dist_path = REPO_ROOT / "dist" / rel
                issues: list[str] = []

                if not pub_path.exists():
                    return False, f"public/{rel} does not exist"
                if not dist_path.exists():
                    issues.append(f"dist/{rel} missing")
                elif pub_path.read_bytes() != dist_path.read_bytes():
                    issues.append(f"public/{rel} and dist/{rel} are not byte-identical")

                prs = Presentation(str(pub_path))
                w_in = prs.slide_width.inches
                h_in = prs.slide_height.inches
                if abs(w_in - 13.333) > 0.05 or abs(h_in - 7.5) > 0.05:
                    issues.append(f"slide size={w_in:.3f}x{h_in:.3f} in (need 13.333x7.5 in 16:9)")
                if len(prs.slides) != 9:
                    issues.append(f"slides={len(prs.slides)} (need 9)")

                if len(prs.slides) >= 1:
                    s1_text, s1_pic = _slide_text_and_picture(prs.slides[0])
                    if "2.º semestre" not in s1_text.lower():
                        issues.append("Slide 1 missing '2.º SEMESTRE'")
                    if "proyecto del agroestudiante" not in s1_text.lower():
                        issues.append("Slide 1 missing 'PROYECTO DEL AGROESTUDIANTE'")
                    if not s1_pic:
                        issues.append("Slide 1 missing embedded raster PICTURE cover shape")

                for idx in range(1, len(prs.slides)):
                    stext, _ = _slide_text_and_picture(prs.slides[idx])
                    if len(stext.strip()) < 20:
                        issues.append(f"Slide {idx + 1} has insufficient text ({len(stext.strip())} chars)")

                cp = prs.core_properties
                if cp.author != "Proyecto del Agroestudiante":
                    issues.append(f"core_properties.author={cp.author!r} != 'Proyecto del Agroestudiante'")
                if not (cp.title and cp.title.strip()):
                    issues.append("core_properties.title is empty")
                if not (cp.subject and cp.subject.strip()):
                    issues.append("core_properties.subject is empty")
                cp_text = " ".join(str(getattr(cp, f, "") or "") for f in ("author", "title", "subject", "comments"))
                banned = find_banned_terms(cp_text)
                if banned:
                    issues.append(f"banned term in core_properties: {', '.join(banned)}")

                if issues:
                    return False, "; ".join(issues)
                return True, f"16:9 ({w_in:.3f}x{h_in:.3f} in), 9 slides, cover JPG embedded, clean core_properties, public==dist"
            return _check

        results.append(
            run_check(
                3,
                f"T3.1.{spec['prefix']}",
                f"PPTX binary precision: {spec['pptx_url']}",
                _make_pptx_check(spec),
            )
        )

    # T3.2: PDF binary precision for all 6 S2 manuals
    for spec in S2_COURSES:
        def _make_pdf_check(course_spec: dict[str, str]):
            def _check() -> tuple[bool, str]:
                rel = course_spec["pdf_url"].lstrip("/")
                pub_path = REPO_ROOT / "public" / rel
                dist_path = REPO_ROOT / "dist" / rel
                issues: list[str] = []

                if not pub_path.exists():
                    return False, f"public/{rel} does not exist"
                if not dist_path.exists():
                    issues.append(f"dist/{rel} missing")
                elif pub_path.read_bytes() != dist_path.read_bytes():
                    issues.append(f"public/{rel} and dist/{rel} are not byte-identical")

                parsed = inspect_pdf(pub_path)
                if parsed["pages"] != 4:
                    issues.append(f"pages={parsed['pages']} (need 4)")
                if not _is_us_letter(parsed["mediaboxes"]):
                    issues.append(f"MediaBox not US Letter (612x792): {parsed['mediaboxes']}")

                info = parsed["info"]
                if info.get("Author") != "Proyecto del Agroestudiante":
                    issues.append(f"/Author={info.get('Author')!r} != 'Proyecto del Agroestudiante'")
                if info.get("Creator") != "Proyecto del Agroestudiante":
                    issues.append(f"/Creator={info.get('Creator')!r} != 'Proyecto del Agroestudiante'")
                if not (info.get("Title") or "").strip():
                    issues.append("/Title missing or empty")
                if not (info.get("Subject") or "").strip():
                    issues.append("/Subject missing or empty")
                for k, v in info.items():
                    low = v.lower()
                    if "(anonymous)" in low or "(unspecified)" in low:
                        issues.append(f"/Info /{k} contains placeholder {v!r}")

                if not parsed["has_dejavu"]:
                    issues.append(f"DejaVuSans font not embedded (BaseFonts={parsed['base_fonts']})")

                text = parsed["text"]
                if len(text.strip()) <= 500:
                    issues.append(f"decoded text too short ({len(text.strip())} chars, need >500)")
                missing_mods = [
                    n for n in range(1, 9) if not re.search(rf"m[oó]dulo\s+{n}\b", text, re.IGNORECASE)
                ]
                if missing_mods:
                    issues.append(f"missing module headings in decoded PDF text: Módulo {missing_mods}")

                if issues:
                    return False, "; ".join(issues)
                return (
                    True,
                    f"4 pages US Letter, DejaVuSans embedded, clean /Info, {len(text.strip())} chars (Módulos 1-8), public==dist",
                )
            return _check

        results.append(
            run_check(
                3,
                f"T3.2.{spec['prefix']}",
                f"PDF binary precision: {spec['pdf_url']}",
                _make_pdf_check(spec),
            )
        )

    # T3.2.muestreo_plagas: Clean regenerated res-doc-muestreo-plagas.pdf
    def check_muestreo_pdf() -> tuple[bool, str]:
        rel = "materials/res-doc-muestreo-plagas.pdf"
        pub_path = REPO_ROOT / "public" / rel
        dist_path = REPO_ROOT / "dist" / rel
        issues: list[str] = []
        if not pub_path.exists():
            return False, f"public/{rel} missing"
        if not dist_path.exists():
            issues.append(f"dist/{rel} missing")
        elif pub_path.read_bytes() != dist_path.read_bytes():
            issues.append(f"public/{rel} and dist/{rel} not byte-identical")
        parsed = inspect_pdf(pub_path)
        if parsed["pages"] < 1:
            issues.append("pages < 1")
        if len(parsed["text"].strip()) <= 100:
            issues.append(f"decoded text too short ({len(parsed['text'].strip())} chars)")
        author = parsed["info"].get("Author", "")
        if author != "Proyecto del Agroestudiante":
            issues.append(f"/Author={author!r} != 'Proyecto del Agroestudiante'")
        banned_txt = find_banned_terms(parsed["text"])
        if banned_txt:
            issues.append(f"banned terms in stream text: {', '.join(banned_txt)}")
        info_str = "\n".join(f"{k}={v}" for k, v in parsed["info"].items())
        banned_info = find_banned_terms(info_str)
        if banned_info:
            issues.append(f"banned terms in /Info: {', '.join(banned_info)}")
        if issues:
            return False, "; ".join(issues)
        return True, f"{parsed['pages']} page(s), clean /Author, 0 banned terms, public==dist"

    results.append(
        run_check(3, "T3.2.muestreo_plagas", "Clean regenerated res-doc-muestreo-plagas.pdf", check_muestreo_pdf)
    )

    # T3.3: Headless Chromium CTM-aware SVG getBBox() Precision Audit across all 13 S2 diagram slots
    def check_svg_getbbox_precision() -> tuple[bool, str]:
        catalog = load_merged_catalog()
        meta_titles = _load_diagram_meta_titles()

        # Group the 13 S2 slots by course
        slots_by_prefix: dict[str, list[tuple[str, int, str]]] = {}
        for mod_id, did in S2_MOD_DIAGRAM_MAP.items():
            prefix, mpart = mod_id.split("-m", 1)
            slots_by_prefix.setdefault(prefix, []).append((mod_id, int(mpart), did))

        missing_slots: list[str] = []
        title_mismatches: list[str] = []
        overflow_violations: list[str] = []
        measured_dids: set[str] = set()
        measured_slots = 0

        with VitePreviewServer(port=port) as server:
            with sync_playwright() as p:
                browser = p.chromium.launch(headless=True)
                try:
                    context = browser.new_context(viewport={"width": 1280, "height": 800})
                    setup_offline_routes(context, catalog["catalogPayload"])
                    page = context.new_page()
                    page.goto(server.base_url + "/", wait_until="domcontentloaded", timeout=20000)
                    page.locator("#nav-pensum").click()
                    page.locator("h2#pensum-heading").wait_for(state="visible", timeout=10000)

                    unlock_btn = page.get_by_role("button", name="Vista previa de semestres")
                    if unlock_btn.count() > 0:
                        unlock_btn.click()

                    for spec in S2_COURSES:
                        course_slots = sorted(slots_by_prefix.get(spec["prefix"], []), key=lambda x: x[1])
                        card = page.locator("button.course-card").filter(
                            has=page.locator("h4.course-cover-title", has_text=re.compile(f"^{re.escape(spec['name'])}$"))
                        )
                        if card.count() == 0:
                            missing_slots.extend(f"{m} (course card missing)" for m, _, _ in course_slots)
                            continue
                        card.first.click()
                        page.locator("h1#workspace-course-title").wait_for(state="visible", timeout=8000)

                        # Check if deep course (8 modules) loaded; if not, report cleanly without stalling
                        mods_tab = page.locator('.workspace-tabs button[role="tab"]', has_text="Módulos (8)")
                        if mods_tab.count() == 0:
                            missing_slots.extend(
                                f"{m}->{did} (course not registered as 8-module deep course in dist/)"
                                for m, _, did in course_slots
                            )
                            page.get_by_role("button", name="Plan de Estudios").click()
                            page.locator("h2#pensum-heading").wait_for(state="visible", timeout=8000)
                            continue

                        sidebar_items = page.locator(".workspace-sidebar nav.syllabus-list button.syllabus-item")
                        for mod_id, mod_num, expected_did in course_slots:
                            if sidebar_items.count() < mod_num:
                                missing_slots.append(f"{mod_id}->{expected_did} (sidebar item {mod_num} missing)")
                                continue
                            sidebar_items.nth(mod_num - 1).click()
                            svg_loc = page.locator(".agro-diagram-svg-wrap svg")
                            try:
                                svg_loc.first.wait_for(state="visible", timeout=2500)
                            except Exception:  # noqa: BLE001
                                missing_slots.append(f"{mod_id}->{expected_did} (no SVG rendered)")
                                continue

                            report = page.evaluate(SVG_CTM_BBOX_JS)
                            if not report:
                                missing_slots.append(f"{mod_id}->{expected_did} (empty SVG audit)")
                                continue

                            measured_slots += 1
                            expected_title = meta_titles.get(expected_did)
                            rendered_title = report[0].get("title", "")
                            if expected_title and rendered_title != expected_title:
                                title_mismatches.append(
                                    f"{mod_id}: expected {expected_did} ({expected_title!r}), rendered {rendered_title!r}"
                                )
                            else:
                                measured_dids.add(expected_did)

                            for entry in report:
                                if entry.get("error"):
                                    overflow_violations.append(f"{mod_id} ({expected_did}): {entry['error']}")
                                if entry.get("textCount", 0) == 0:
                                    overflow_violations.append(f"{mod_id} ({expected_did}): 0 <text> nodes rendered")
                                for v in entry.get("violations", []):
                                    overflow_violations.append(
                                        f"{mod_id} ({expected_did}) [{v['kind']}]: {v['text']!r} "
                                        f"bb={v['bb']} vs container={v['container']}"
                                    )

                        page.get_by_role("button", name="Plan de Estudios").click()
                        page.locator("h2#pensum-heading").wait_for(state="visible", timeout=8000)
                finally:
                    browser.close()

        unmeasured_bespoke = [d for d in S2_BESPOKE_DIAGRAM_IDS if d not in measured_dids]
        issues: list[str] = []
        if missing_slots:
            issues.append(f"unrendered slots ({len(missing_slots)}): " + "; ".join(missing_slots[:6]))
        if title_mismatches:
            issues.append(f"diagram mismatches ({len(title_mismatches)}): " + "; ".join(title_mismatches[:6]))
        if unmeasured_bespoke:
            issues.append(f"bespoke S2 diagrams not verified rendered ({len(unmeasured_bespoke)}): {unmeasured_bespoke}")
        if overflow_violations:
            issues.append(
                f"SVG getBBox() overflow violations ({len(overflow_violations)}): "
                + "; ".join(overflow_violations[:6])
            )

        if issues:
            return False, " | ".join(issues)
        return (
            True,
            f"All {measured_slots}/13 S2 diagram slots (incl. all 9 bespoke S2 DiagramIds) rendered with 0 getBBox() viewBox/rect overflows",
        )

    results.append(
        run_check(3, "T3.3", "Headless Chromium CTM-aware SVG getBBox() precision audit (all 13 S2 slots)", check_svg_getbbox_precision)
    )

    return results
