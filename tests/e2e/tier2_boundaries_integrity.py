"""Tier 2: Boundaries, MCQ balance, global ID uniqueness, pack integrity, banned terms & SVG AST wiring."""
from __future__ import annotations

from collections import Counter, defaultdict
import json
from typing import Any

from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE_TYPE

from .common import (
    JSON_SENTINEL,
    REPO_ROOT,
    S2_BESPOKE_DIAGRAM_IDS,
    S2_COURSES,
    S2_MOD_DIAGRAM_MAP,
    STALE_S2_MEDIA_OVERRIDES,
    CheckResult,
    find_banned_terms,
    inspect_pdf,
    load_merged_catalog,
    resolve_material_href,
    run_bun_eval,
    run_check,
)


def _load_all_courses() -> tuple[dict[str, Any] | None, str | None]:
    ts_code = f"""
import {{ DEEP_PROGRESSIVE_COURSES }} from './src/progressiveCourses.ts';
process.stdout.write({json.dumps(JSON_SENTINEL)} + JSON.stringify(DEEP_PROGRESSIVE_COURSES));
"""
    try:
        return run_bun_eval(ts_code, timeout=60), None
    except Exception as exc:  # noqa: BLE001
        return None, str(exc)


def _load_study_banks() -> tuple[dict[str, Any] | None, str | None]:
    ts_code = f"""
import {{ COURSE_STUDY_BANKS }} from './src/courseStudyBanks.ts';
process.stdout.write({json.dumps(JSON_SENTINEL)} + JSON.stringify(COURSE_STUDY_BANKS));
"""
    try:
        return run_bun_eval(ts_code, timeout=60), None
    except Exception as exc:  # noqa: BLE001
        return None, str(exc)


def _extract_svg_ast_and_routing() -> dict[str, Any]:
    """Use installed TypeScript compiler AST + Bun import to inspect SVG architecture deterministically."""
    pick_inputs = [{"name": c["name"], "area": c["area"]} for c in S2_COURSES]
    ts_code = f"""
import ts from 'typescript';
import fs from 'node:fs';
import {{ pickDiagramId }} from './src/components/AgronomyDiagram.tsx';

function parseModDiagramMap(filePath: string): Record<string, string> {{
  const src = fs.readFileSync(filePath, 'utf8');
  const sf = ts.createSourceFile('PensumExplorer.tsx', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found: Record<string, string> = {{}};
  function visit(node: ts.Node) {{
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === 'modDiagramMap' &&
      node.initializer &&
      ts.isObjectLiteralExpression(node.initializer)
    ) {{
      for (const prop of node.initializer.properties) {{
        if (ts.isPropertyAssignment(prop)) {{
          const key = ts.isStringLiteral(prop.name) || ts.isIdentifier(prop.name) ? prop.name.text : prop.name.getText(sf);
          const val = ts.isStringLiteral(prop.initializer) ? prop.initializer.text : prop.initializer.getText(sf);
          found[key] = val;
        }}
      }}
    }}
    ts.forEachChild(node, visit);
  }}
  visit(sf);
  return found;
}}

function parseAgronomyDiagrams(filePath: string) {{
  const src = fs.readFileSync(filePath, 'utf8');
  const sf = ts.createSourceFile('AgronomyDiagram.tsx', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const diagramIds: string[] = [];
  const metaEntries: Record<string, string> = {{}};
  const renderedBranches: Record<string, string> = {{}};

  function visit(node: ts.Node) {{
    if (ts.isTypeAliasDeclaration(node) && node.name.text === 'DiagramId' && ts.isUnionTypeNode(node.type)) {{
      for (const t of node.type.types) {{
        if (ts.isLiteralTypeNode(t) && ts.isStringLiteral(t.literal)) {{
          diagramIds.push(t.literal.text);
        }}
      }}
    }}
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === 'DIAGRAM_META' &&
      node.initializer &&
      ts.isObjectLiteralExpression(node.initializer)
    ) {{
      for (const prop of node.initializer.properties) {{
        if (ts.isPropertyAssignment(prop)) {{
          const key = ts.isStringLiteral(prop.name) || ts.isIdentifier(prop.name) ? prop.name.text : prop.name.getText(sf);
          metaEntries[key] = prop.initializer.getText(sf);
        }}
      }}
    }}
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken &&
      ts.isBinaryExpression(node.left) &&
      node.left.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken &&
      ts.isIdentifier(node.left.left) &&
      node.left.left.text === 'diagramId' &&
      ts.isStringLiteral(node.left.right)
    ) {{
      renderedBranches[node.left.right.text] = node.right.getText(sf);
    }}
    ts.forEachChild(node, visit);
  }}
  visit(sf);
  return {{ diagramIds, metaEntries, renderedBranches }};
}}

const modDiagramMap = parseModDiagramMap('./src/components/PensumExplorer.tsx');
const diagrams = parseAgronomyDiagrams('./src/components/AgronomyDiagram.tsx');
const pickInputs = {json.dumps(pick_inputs, ensure_ascii=False)};
const pickResults: Record<string, string> = {{}};
for (const inp of pickInputs) {{
  pickResults[inp.name] = pickDiagramId(inp.name, inp.area);
}}

process.stdout.write({json.dumps(JSON_SENTINEL)} + JSON.stringify({{
  modDiagramMap,
  diagramIds: diagrams.diagramIds,
  metaEntries: diagrams.metaEntries,
  renderedBranches: diagrams.renderedBranches,
  pickResults,
}}));
"""
    return run_bun_eval(ts_code, timeout=60)


def _extract_pptx_all_text(path: Any) -> str:
    prs = Presentation(str(path))
    parts: list[str] = []

    cp = prs.core_properties
    for field in ("author", "title", "subject", "comments", "keywords", "category"):
        val = getattr(cp, field, None)
        if val:
            parts.append(str(val))

    def walk_shapes(shapes: Any) -> None:
        for shape in shapes:
            if shape.shape_type == MSO_SHAPE_TYPE.GROUP:
                walk_shapes(shape.shapes)
            if shape.has_text_frame:
                parts.append(shape.text_frame.text)
            if shape.has_table:
                for row in shape.table.rows:
                    for cell in row.cells:
                        parts.append(cell.text)

    for slide in prs.slides:
        walk_shapes(slide.shapes)
        if slide.has_notes_slide and slide.notes_slide.notes_text_frame:
            parts.append(slide.notes_slide.notes_text_frame.text)

    return "\n".join(parts)


def run_tier2() -> list[CheckResult]:
    """Execute all Tier 2 boundary, balance, integrity, banned-term & SVG AST checks."""
    results: list[CheckResult] = []

    courses_data, courses_err = _load_all_courses()
    banks_data, banks_err = _load_study_banks()

    # T2.1: Exact MCQ correctIndex balance per S2 course
    for spec in S2_COURSES:
        def _make_balance_check(course_spec: dict[str, str]):
            def _check() -> tuple[bool, str]:
                if courses_err is not None or courses_data is None:
                    return False, f"Cannot load DEEP_PROGRESSIVE_COURSES: {courses_err}"
                course = courses_data.get(course_spec["key"])
                if not isinstance(course, dict):
                    return False, f"Course key {course_spec['key']!r} not registered in DEEP_PROGRESSIVE_COURSES"
                chk_counts = [0, 0, 0, 0]
                for mod in course.get("modules") or []:
                    for chk in mod.get("practiceChecks") or []:
                        ci = chk.get("correctIndex")
                        if isinstance(ci, int) and not isinstance(ci, bool) and 0 <= ci <= 3:
                            chk_counts[ci] += 1
                ex_counts = [0, 0, 0, 0]
                for q in course.get("approvalExam") or []:
                    ci = q.get("correctIndex")
                    if isinstance(ci, int) and not isinstance(ci, bool) and 0 <= ci <= 3:
                        ex_counts[ci] += 1
                total = [chk_counts[i] + ex_counts[i] for i in range(4)]
                if chk_counts != [4, 4, 4, 4] or ex_counts != [2, 2, 2, 2] or total != [6, 6, 6, 6]:
                    return (
                        False,
                        f"Unbalanced MCQ keys: checks={chk_counts} (need [4,4,4,4]), exam={ex_counts} (need [2,2,2,2]), total={total} (need [6,6,6,6])",
                    )
                return True, f"Exact balance checks={chk_counts}, exam={ex_counts}, total={total}"
            return _check

        results.append(
            run_check(
                2,
                f"T2.1.{spec['prefix']}",
                f"Exact MCQ correctIndex balance: {spec['name']}",
                _make_balance_check(spec),
            )
        )

    # T2.2: Exact [1,1,1,1] balance on every S2 study bank quiz
    def check_bank_balance() -> tuple[bool, str]:
        if banks_err is not None or banks_data is None:
            return False, f"Cannot load COURSE_STUDY_BANKS: {banks_err}"
        issues: list[str] = []
        for spec in S2_COURSES:
            bank = banks_data.get(spec["key"])
            if not isinstance(bank, dict):
                issues.append(f"{spec['key']!r}: missing")
                continue
            counts = [0, 0, 0, 0]
            for q in bank.get("quiz") or []:
                ci = q.get("correctIndex")
                if isinstance(ci, int) and not isinstance(ci, bool) and 0 <= ci <= 3:
                    counts[ci] += 1
            if counts != [1, 1, 1, 1]:
                issues.append(f"{spec['key']!r}: quiz correctIndex={counts} != [1,1,1,1]")
        if issues:
            return False, "; ".join(issues)
        return True, "All 6 S2 study banks have exact [1,1,1,1] quiz correctIndex distribution"

    results.append(run_check(2, "T2.2", "Exact [1,1,1,1] MCQ balance on S2 COURSE_STUDY_BANKS", check_bank_balance))

    # T2.3: Globally unique practiceChecks[].id & approvalExam[].id across ALL 12 deep courses
    def check_global_id_uniqueness() -> tuple[bool, str]:
        if courses_err is not None or courses_data is None:
            return False, f"Cannot load DEEP_PROGRESSIVE_COURSES: {courses_err}"
        seen_checks: dict[str, str] = {}
        seen_exams: dict[str, str] = {}
        collisions: list[str] = []
        for key, course in courses_data.items():
            for mod in course.get("modules") or []:
                for chk in mod.get("practiceChecks") or []:
                    cid = str(chk.get("id") or "")
                    if cid in seen_checks:
                        collisions.append(f"check id {cid!r} duplicated in {seen_checks[cid]!r} and {key!r}")
                    else:
                        seen_checks[cid] = key
            for q in course.get("approvalExam") or []:
                qid = str(q.get("id") or "")
                if qid in seen_exams:
                    collisions.append(f"exam id {qid!r} duplicated in {seen_exams[qid]!r} and {key!r}")
                else:
                    seen_exams[qid] = key
        missing_s2 = [c["key"] for c in S2_COURSES if c["key"] not in courses_data]
        issues: list[str] = []
        if collisions:
            issues.append(f"{len(collisions)} collision(s): " + "; ".join(collisions[:5]))
        if len(courses_data) < 12 or missing_s2:
            issues.append(
                f"Expected all 12 deep courses (6 S1 + 6 S2), found {len(courses_data)} (missing S2: {', '.join(missing_s2)})"
            )
        if issues:
            return False, " | ".join(issues)
        return (
            True,
            f"All {len(courses_data)} deep courses verified: {len(seen_checks)} unique check IDs, {len(seen_exams)} unique exam IDs",
        )

    results.append(run_check(2, "T2.3", "Global uniqueness of check & exam IDs across all 12 deep courses", check_global_id_uniqueness))

    # T2.4: Backend pack integrity, stale overrides/files, res-doc-muestreo-plagas & Firestore length limits
    catalog_data = load_merged_catalog()

    def check_backend_pack_integrity() -> tuple[bool, str]:
        issues: list[str] = []

        # Duplicate IDs across 5 packs
        id_counts = Counter(p["id"] for p in catalog_data["packSources"])
        dups = [aid for aid, cnt in id_counts.items() if cnt > 1]
        if dups:
            issues.append(f"duplicate article IDs across packs: {dups}")

        # Pack source placement for the 12 flagship S2 entries
        sources_by_id: dict[str, list[str]] = defaultdict(list)
        for p in catalog_data["packSources"]:
            sources_by_id[p["id"]].append(p["packFile"])
        for spec in S2_COURSES:
            for item_id in (spec["pptx_id"], spec["pdf_id"]):
                packs = sources_by_id.get(item_id, [])
                if packs != [spec["pack_file"]]:
                    issues.append(f"{item_id}: expected in [{spec['pack_file']}], found in {packs}")

        # Stale S2 overrides in VERIFIED_MEDIA_URLS
        vmu = catalog_data["verifiedMediaUrls"]
        stale_present = [k for k in STALE_S2_MEDIA_OVERRIDES if k in vmu]
        if stale_present:
            issues.append(f"stale S2 overrides still in media-enrichment.js VERIFIED_MEDIA_URLS: {stale_present}")

        # Stale cur-c02-quimica-org.pptx removed
        for root_dir in ("public", "dist"):
            stale_pptx = REPO_ROOT / root_dir / "materials" / "cur-c02-quimica-org.pptx"
            if stale_pptx.exists():
                issues.append(f"stale UMG file still present: {root_dir}/materials/cur-c02-quimica-org.pptx")

        # res-doc-muestreo-plagas resolution
        by_id = {item["id"]: item for item in catalog_data["mergedAll"]}
        muestreo = by_id.get("res-doc-muestreo-plagas")
        if not muestreo:
            issues.append("res-doc-muestreo-plagas missing from merged catalog")
        else:
            resolved = resolve_material_href(str(muestreo.get("resourceUrl") or ""))
            if resolved != "/materials/res-doc-muestreo-plagas.pdf":
                issues.append(f"res-doc-muestreo-plagas resolves to {resolved!r} != '/materials/res-doc-muestreo-plagas.pdf'")

        # Firestore length limits on all S2 entries
        limits = (("title", 140), ("summary", 320), ("body", 8000), ("authorName", 80))
        for item in catalog_data["mergedAll"]:
            if item.get("cycle") == 2:
                for field, max_len in limits:
                    val = str(item.get(field) or "")
                    if len(val) > max_len:
                        issues.append(f"{item['id']}.{field} len={len(val)} > {max_len}")

        if issues:
            return False, f"{len(issues)} issue(s): " + "; ".join(issues[:8]) + (
                f" (+{len(issues) - 8} more)" if len(issues) > 8 else ""
            )
        return True, f"Zero duplicate IDs ({len(catalog_data['mergedAll'])} resources), clean VERIFIED_MEDIA_URLS, stale PPTX removed, Firestore limits OK"

    results.append(run_check(2, "T2.4", "Backend pack integrity, stale override cleanup & Firestore limits", check_backend_pack_integrity))

    # T2.5a: Banned terms in S2 course TS files + serialized course objects
    def check_banned_s2_courses() -> tuple[bool, str]:
        issues: list[str] = []
        for spec in S2_COURSES:
            fpath = REPO_ROOT / spec["file"]
            if not fpath.exists():
                issues.append(f"{spec['file']}: file missing")
                continue
            raw_hits = find_banned_terms(fpath.read_text(encoding="utf-8"))
            if raw_hits:
                issues.append(f"{spec['file']} raw: {', '.join(raw_hits)}")
            if courses_data and spec["key"] in courses_data:
                ser_hits = find_banned_terms(json.dumps(courses_data[spec["key"]], ensure_ascii=False))
                if ser_hits:
                    issues.append(f"DEEP_PROGRESSIVE_COURSES[{spec['key']!r}]: {', '.join(ser_hits)}")
        if issues:
            return False, "; ".join(issues[:6])
        return True, "0 banned terms across all 6 S2 course TS files and registered course objects"

    results.append(run_check(2, "T2.5a", "Zero banned terms in S2 course TS files", check_banned_s2_courses))

    # T2.5b: Banned terms in S2 COURSE_STUDY_BANKS objects (surgical — skips TS interface FlashcardItem)
    def check_banned_s2_banks() -> tuple[bool, str]:
        if banks_err is not None or banks_data is None:
            return False, f"Cannot load COURSE_STUDY_BANKS: {banks_err}"
        issues: list[str] = []
        for spec in S2_COURSES:
            bank = banks_data.get(spec["key"])
            if bank is None:
                issues.append(f"{spec['key']!r}: missing from COURSE_STUDY_BANKS")
                continue
            hits = find_banned_terms(json.dumps(bank, ensure_ascii=False))
            if hits:
                issues.append(f"COURSE_STUDY_BANKS[{spec['key']!r}]: {', '.join(hits)}")
        if issues:
            return False, "; ".join(issues[:6])
        return True, "0 banned terms across all 6 S2 COURSE_STUDY_BANKS objects"

    results.append(run_check(2, "T2.5b", "Zero banned terms in S2 COURSE_STUDY_BANKS", check_banned_s2_banks))

    svg_ast: dict[str, Any] | None = None
    svg_ast_err: str | None = None
    try:
        svg_ast = _extract_svg_ast_and_routing()
    except Exception as exc:  # noqa: BLE001
        svg_ast_err = str(exc)

    # T2.5c: Banned terms in 9 new bespoke S2 SVG diagrams (DIAGRAM_META + JSX branches)
    def check_banned_s2_svgs() -> tuple[bool, str]:
        if svg_ast_err is not None or svg_ast is None:
            return False, f"AST extraction failed: {svg_ast_err}"
        meta_entries = svg_ast["metaEntries"]
        branches = svg_ast["renderedBranches"]
        issues: list[str] = []
        for did in S2_BESPOKE_DIAGRAM_IDS:
            if did not in meta_entries:
                issues.append(f"DIAGRAM_META[{did!r}] missing")
            else:
                hits = find_banned_terms(meta_entries[did])
                if hits:
                    issues.append(f"DIAGRAM_META[{did!r}]: {', '.join(hits)}")
            if did not in branches:
                issues.append(f"JSX branch {did!r} missing")
            else:
                hits = find_banned_terms(branches[did])
                if hits:
                    issues.append(f"JSX branch {did!r}: {', '.join(hits)}")
        if issues:
            return False, "; ".join(issues[:8])
        return True, "0 banned terms across all 9 bespoke S2 SVG DIAGRAM_META entries and JSX branches"

    results.append(run_check(2, "T2.5c", "Zero banned terms in 9 bespoke S2 SVG diagrams", check_banned_s2_svgs))

    # T2.5d: Banned terms in S2 pack entries (12 flagship all-fields + remaining S2 visible fields)
    def check_banned_s2_packs() -> tuple[bool, str]:
        flagship_ids = {c["pptx_id"] for c in S2_COURSES} | {c["pdf_id"] for c in S2_COURSES}
        by_id = {item["id"]: item for item in catalog_data["mergedAll"]}
        issues: list[str] = []
        for fid in sorted(flagship_ids):
            item = by_id.get(fid)
            if not item:
                issues.append(f"{fid}: missing from merged packs")
                continue
            for field in ("id", "title", "summary", "body", "solutionSteps", "resourceUrl", "authorName"):
                val = item.get(field)
                text = json.dumps(val, ensure_ascii=False) if isinstance(val, (list, dict)) else str(val or "")
                hits = find_banned_terms(text)
                if hits:
                    issues.append(f"{fid}.{field}: {', '.join(hits)}")
        for item in catalog_data["mergedAll"]:
            if item.get("cycle") == 2 and item["id"] not in flagship_ids:
                for field in ("title", "summary", "body", "solutionSteps", "authorName"):
                    val = item.get(field)
                    text = json.dumps(val, ensure_ascii=False) if isinstance(val, (list, dict)) else str(val or "")
                    hits = find_banned_terms(text)
                    if hits:
                        issues.append(f"{item['id']}.{field}: {', '.join(hits)}")
        if issues:
            return False, f"{len(issues)} issue(s): " + "; ".join(issues[:8])
        return True, "0 banned terms across all 12 S2 flagship entries (all fields) and remaining S2 pack entries (visible fields)"

    results.append(run_check(2, "T2.5d", "Zero banned terms in S2 backend pack entries", check_banned_s2_packs))

    # T2.5e: Banned terms in all 6 S2 .pptx binaries
    def check_banned_s2_pptx() -> tuple[bool, str]:
        issues: list[str] = []
        for spec in S2_COURSES:
            rel = spec["pptx_url"].lstrip("/")
            path = REPO_ROOT / "public" / rel
            if not path.exists():
                issues.append(f"public/{rel}: missing")
                continue
            text = _extract_pptx_all_text(path)
            hits = find_banned_terms(text)
            if hits:
                issues.append(f"public/{rel}: {', '.join(hits)}")
        if issues:
            return False, "; ".join(issues[:6])
        return True, "0 banned terms across all 6 S2 .pptx binaries (slides, tables, groups, notes, core_properties)"

    results.append(run_check(2, "T2.5e", "Zero banned terms in 6 S2 .pptx binaries", check_banned_s2_pptx))

    # T2.5f: Banned terms in all 6 S2 .pdf manuals + res-doc-muestreo-plagas.pdf
    def check_banned_s2_pdfs() -> tuple[bool, str]:
        pdf_rels = [spec["pdf_url"].lstrip("/") for spec in S2_COURSES] + ["materials/res-doc-muestreo-plagas.pdf"]
        issues: list[str] = []
        for rel in pdf_rels:
            path = REPO_ROOT / "public" / rel
            if not path.exists():
                issues.append(f"public/{rel}: missing")
                continue
            parsed = inspect_pdf(path)
            text_hits = find_banned_terms(parsed["text"])
            if text_hits:
                issues.append(f"public/{rel} stream text: {', '.join(text_hits)}")
            info_text = "\n".join(f"{k}={v}" for k, v in parsed["info"].items())
            info_hits = find_banned_terms(info_text)
            if info_hits:
                issues.append(f"public/{rel} /Info: {', '.join(info_hits)}")
        if issues:
            return False, "; ".join(issues[:8])
        return True, "0 banned terms across all 6 S2 PDF manuals + res-doc-muestreo-plagas.pdf (decoded streams & /Info)"

    results.append(run_check(2, "T2.5f", "Zero banned terms in S2 PDF manuals & res-doc-muestreo-plagas.pdf", check_banned_s2_pdfs))

    # T2.6: SVG diagram architecture, 1:1 bijection, modDiagramMap zero-repeat & pickDiagramId routing
    def check_svg_architecture() -> tuple[bool, str]:
        if svg_ast_err is not None or svg_ast is None:
            return False, f"AST extraction failed: {svg_ast_err}"
        issues: list[str] = []
        diagram_ids = set(svg_ast["diagramIds"])
        meta_keys = set(svg_ast["metaEntries"].keys())
        rendered_keys = set(svg_ast["renderedBranches"].keys())
        mod_map: dict[str, str] = svg_ast["modDiagramMap"]
        pick_results: dict[str, str] = svg_ast["pickResults"]

        # 1) All 9 bespoke S2 DiagramIds present in union, DIAGRAM_META, and JSX branches
        missing_union = [d for d in S2_BESPOKE_DIAGRAM_IDS if d not in diagram_ids]
        missing_meta = [d for d in S2_BESPOKE_DIAGRAM_IDS if d not in meta_keys]
        missing_branch = [d for d in S2_BESPOKE_DIAGRAM_IDS if d not in rendered_keys]
        if missing_union:
            issues.append(f"missing from DiagramId union ({len(missing_union)}): {missing_union}")
        if missing_meta:
            issues.append(f"missing from DIAGRAM_META ({len(missing_meta)}): {missing_meta}")
        if missing_branch:
            issues.append(f"missing rendered JSX branch ({len(missing_branch)}): {missing_branch}")

        # 2) Global 1:1 bijection across DiagramId, DIAGRAM_META, and rendered branches
        if diagram_ids != meta_keys or diagram_ids != rendered_keys:
            issues.append(
                f"DiagramId/DIAGRAM_META/JSX mismatch: union={len(diagram_ids)}, meta={len(meta_keys)}, branches={len(rendered_keys)}"
            )

        # 3) All 13 S2 modDiagramMap slots wired accurately
        for mod_id, expected_did in S2_MOD_DIAGRAM_MAP.items():
            actual = mod_map.get(mod_id)
            if actual != expected_did:
                issues.append(f"modDiagramMap[{mod_id!r}]={actual!r} != {expected_did!r}")

        # 4) Every modDiagramMap target is a valid DiagramId + ZERO repeated diagrams inside any course (S1+S2)
        by_course_prefix: dict[str, list[tuple[str, str]]] = defaultdict(list)
        for mod_id, did in mod_map.items():
            if did not in diagram_ids:
                issues.append(f"modDiagramMap[{mod_id!r}] targets unknown DiagramId {did!r}")
            prefix = mod_id.split("-m", 1)[0]
            by_course_prefix[prefix].append((mod_id, did))
        for prefix, pairs in by_course_prefix.items():
            seen_dids: set[str] = set()
            for mod_id, did in pairs:
                if did in seen_dids:
                    issues.append(f"course prefix {prefix!r} repeats diagram {did!r} (at {mod_id!r})")
                seen_dids.add(did)

        # 5) pickDiagramId routing for all 6 S2 courses
        for spec in S2_COURSES:
            actual = pick_results.get(spec["name"])
            expected = spec["expected_pick_diagram"]
            if actual != expected:
                issues.append(f"pickDiagramId({spec['name']!r})={actual!r} != {expected!r}")

        if issues:
            return False, f"{len(issues)} issue(s): " + "; ".join(issues[:8]) + (
                f" (+{len(issues) - 8} more)" if len(issues) > 8 else ""
            )
        return (
            True,
            f"All 9 bespoke S2 SVG IDs (total={len(diagram_ids)}), 13 S2 modDiagramMap slots (zero repeats/course), and 6 S2 pickDiagramId routes verified",
        )

    results.append(run_check(2, "T2.6", "SVG diagram AST bijection, unique modDiagramMap wiring & pickDiagramId routing", check_svg_architecture))

    return results
