"""Tier 1: Feature coverage, build, typecheck, JS syntax, course schema, study banks & flagship materials."""
from __future__ import annotations

import json
import re
import subprocess
from typing import Any

from .common import (
    BUN_BIN,
    JS_FILES_TO_CHECK,
    JSON_SENTINEL,
    MODULE_LEVELS,
    NODE_BIN,
    REPO_ROOT,
    S2_COURSES,
    VALID_WORKED_EXAMPLE_LEVELS,
    CheckResult,
    load_merged_catalog,
    run_bun_eval,
    run_check,
)

HEX6_RE = re.compile(r"^#[0-9a-fA-F]{6}$")
SLIDE_SPLIT_RE = re.compile(r"(?=DIAPOSITIVA\s+\d+\s*[—–-])", re.IGNORECASE)
SLIDE_HEADER_RE = re.compile(r"^DIAPOSITIVA\s+(\d+)\s*[—–-]\s*(.+)$", re.IGNORECASE)


def _load_progressive_courses() -> tuple[dict[str, Any] | None, str | None]:
    ts_code = f"""
import {{ DEEP_PROGRESSIVE_COURSES }} from './src/progressiveCourses.ts';
process.stdout.write({json.dumps(JSON_SENTINEL)} + JSON.stringify(DEEP_PROGRESSIVE_COURSES));
"""
    try:
        data = run_bun_eval(ts_code, timeout=60)
        return data, None
    except Exception as exc:  # noqa: BLE001
        return None, str(exc)


def _load_study_banks() -> tuple[dict[str, Any] | None, str | None]:
    ts_code = f"""
import {{ COURSE_STUDY_BANKS }} from './src/courseStudyBanks.ts';
process.stdout.write({json.dumps(JSON_SENTINEL)} + JSON.stringify(COURSE_STUDY_BANKS));
"""
    try:
        data = run_bun_eval(ts_code, timeout=60)
        return data, None
    except Exception as exc:  # noqa: BLE001
        return None, str(exc)


def _non_empty_str(val: Any, min_len: int = 1) -> bool:
    return isinstance(val, str) and len(val.strip()) >= min_len


def _validate_course_schema(spec: dict[str, str], course: dict[str, Any]) -> list[str]:
    errs: list[str] = []
    prefix = spec["prefix"]

    if course.get("courseName") != spec["name"]:
        errs.append(f"courseName={course.get('courseName')!r} != {spec['name']!r}")
    if course.get("estimatedHours") != "8 módulos · ~2.5 h":
        errs.append(f"estimatedHours={course.get('estimatedHours')!r} != '8 módulos · ~2.5 h'")
    if not _non_empty_str(course.get("tagline"), 80):
        errs.append(f"tagline too short or missing (len={len(str(course.get('tagline') or '').strip())}, need >=80)")

    modules = course.get("modules")
    if not isinstance(modules, list) or len(modules) != 8:
        errs.append(f"modules count={len(modules) if isinstance(modules, list) else 'invalid'} (need 8)")
    else:
        for idx, mod in enumerate(modules):
            n = idx + 1
            m_tag = f"m{n}"
            if not isinstance(mod, dict):
                errs.append(f"{m_tag}: not an object")
                continue
            expected_id = f"{prefix}-m{n}"
            if mod.get("id") != expected_id:
                errs.append(f"{m_tag}: id={mod.get('id')!r} != {expected_id!r}")
            if mod.get("number") != n:
                errs.append(f"{m_tag}: number={mod.get('number')!r} != {n}")
            if mod.get("level") != MODULE_LEVELS[idx]:
                errs.append(f"{m_tag}: level={mod.get('level')!r} != {MODULE_LEVELS[idx]!r}")
            accent = mod.get("accentHue")
            if not isinstance(accent, str) or not HEX6_RE.match(accent):
                errs.append(f"{m_tag}: invalid accentHue={accent!r} (must be #rrggbb)")
            for field in ("readingTime", "title", "subtitle", "agronomyConnection"):
                if not _non_empty_str(mod.get(field)):
                    errs.append(f"{m_tag}: empty {field}")
            if not _non_empty_str(mod.get("fieldHook"), 100):
                errs.append(
                    f"{m_tag}: fieldHook too short (len={len(str(mod.get('fieldHook') or '').strip())}, need >=100)"
                )

            objs = mod.get("objectives")
            if not isinstance(objs, list) or len(objs) != 3 or not all(_non_empty_str(o) for o in objs):
                errs.append(f"{m_tag}: objectives must have 3 non-empty strings")

            kts = mod.get("keyTerms")
            if (
                not isinstance(kts, list)
                or len(kts) != 4
                or not all(
                    isinstance(k, dict) and _non_empty_str(k.get("term")) and _non_empty_str(k.get("definition"))
                    for k in kts
                )
            ):
                errs.append(f"{m_tag}: keyTerms must have 4 valid {{term, definition}} items")

            secs = mod.get("sections")
            if not isinstance(secs, list) or not (2 <= len(secs) <= 3):
                errs.append(f"{m_tag}: sections must have 2-3 items")
            else:
                has_highlight = False
                for s_idx, sec in enumerate(secs):
                    if not isinstance(sec, dict) or not _non_empty_str(sec.get("heading")):
                        errs.append(f"{m_tag}.sections[{s_idx}]: missing heading")
                        continue
                    paras = sec.get("paragraphs")
                    if not isinstance(paras, list) or len(paras) < 1 or not all(_non_empty_str(p) for p in paras):
                        errs.append(f"{m_tag}.sections[{s_idx}]: paragraphs invalid")
                    if _non_empty_str(sec.get("highlight")):
                        has_highlight = True
                if not has_highlight:
                    errs.append(f"{m_tag}: at least 1 section must have non-empty highlight")

            rt = mod.get("referenceTable")
            if not isinstance(rt, dict):
                errs.append(f"{m_tag}: missing referenceTable")
            else:
                headers = rt.get("headers")
                rows = rt.get("rows")
                if not _non_empty_str(rt.get("title")):
                    errs.append(f"{m_tag}: referenceTable missing title")
                if not isinstance(headers, list) or len(headers) < 3 or not all(_non_empty_str(h) for h in headers):
                    errs.append(f"{m_tag}: referenceTable needs >=3 non-empty headers")
                elif not isinstance(rows, list) or len(rows) < 3:
                    errs.append(f"{m_tag}: referenceTable needs >=3 rows")
                else:
                    for r_idx, row in enumerate(rows):
                        if not isinstance(row, list) or len(row) != len(headers):
                            errs.append(
                                f"{m_tag}: referenceTable row[{r_idx}] col mismatch ({len(row) if isinstance(row, list) else 'bad'} != {len(headers)})"
                            )

            formulas = mod.get("formulas")
            if (
                not isinstance(formulas, list)
                or len(formulas) < 2
                or not all(
                    isinstance(f, dict)
                    and _non_empty_str(f.get("label"))
                    and _non_empty_str(f.get("expression"))
                    and _non_empty_str(f.get("note"))
                    for f in formulas
                )
            ):
                errs.append(f"{m_tag}: formulas must have >=2 valid {{label, expression, note}} items")

            examples = mod.get("workedExamples")
            if not isinstance(examples, list) or len(examples) < 2:
                errs.append(f"{m_tag}: workedExamples must have >=2 items")
            else:
                for e_idx, ex in enumerate(examples):
                    if not isinstance(ex, dict):
                        errs.append(f"{m_tag}.workedExamples[{e_idx}]: invalid")
                        continue
                    if ex.get("level") not in VALID_WORKED_EXAMPLE_LEVELS:
                        errs.append(f"{m_tag}.workedExamples[{e_idx}]: invalid level={ex.get('level')!r}")
                    if not _non_empty_str(ex.get("problem")) or not _non_empty_str(ex.get("answer")):
                        errs.append(f"{m_tag}.workedExamples[{e_idx}]: missing problem or answer")
                    steps = ex.get("steps")
                    if not isinstance(steps, list) or len(steps) < 2 or not all(_non_empty_str(st) for st in steps):
                        errs.append(f"{m_tag}.workedExamples[{e_idx}]: needs >=2 non-empty steps")

            mistakes = mod.get("commonMistakes")
            if (
                not isinstance(mistakes, list)
                or len(mistakes) < 2
                or not all(
                    isinstance(cm, dict)
                    and _non_empty_str(cm.get("mistake"))
                    and _non_empty_str(cm.get("correction"))
                    for cm in mistakes
                )
            ):
                errs.append(f"{m_tag}: commonMistakes must have >=2 valid {{mistake, correction}} items")

            checklist = mod.get("masteryChecklist")
            if not isinstance(checklist, list) or len(checklist) != 3 or not all(_non_empty_str(c) for c in checklist):
                errs.append(f"{m_tag}: masteryChecklist must have 3 non-empty strings")

            checks = mod.get("practiceChecks")
            if not isinstance(checks, list) or len(checks) != 2:
                errs.append(f"{m_tag}: practiceChecks must have exactly 2 items")
            else:
                for c_idx, chk in enumerate(checks):
                    c_num = c_idx + 1
                    exp_cid = f"{prefix}-m{n}-c{c_num}"
                    if not isinstance(chk, dict):
                        errs.append(f"{m_tag}.c{c_num}: invalid object")
                        continue
                    if chk.get("id") != exp_cid:
                        errs.append(f"{m_tag}.c{c_num}: id={chk.get('id')!r} != {exp_cid!r}")
                    if not _non_empty_str(chk.get("question")) or not _non_empty_str(chk.get("explanation")):
                        errs.append(f"{m_tag}.c{c_num}: missing question or explanation")
                    opts = chk.get("options")
                    if not isinstance(opts, list) or len(opts) != 4 or not all(_non_empty_str(o) for o in opts):
                        errs.append(f"{m_tag}.c{c_num}: options must have 4 non-empty strings")
                    ci = chk.get("correctIndex")
                    if not isinstance(ci, int) or isinstance(ci, bool) or not (0 <= ci <= 3):
                        errs.append(f"{m_tag}.c{c_num}: invalid correctIndex={ci!r}")

    exam = course.get("approvalExam")
    if not isinstance(exam, list) or len(exam) != 8:
        errs.append(f"approvalExam count={len(exam) if isinstance(exam, list) else 'invalid'} (need 8)")
    else:
        for q_idx, q in enumerate(exam):
            q_num = q_idx + 1
            exp_qid = f"ex-{prefix}-{q_num}"
            if not isinstance(q, dict):
                errs.append(f"exam[{q_num}]: invalid object")
                continue
            if q.get("id") != exp_qid:
                errs.append(f"exam[{q_num}]: id={q.get('id')!r} != {exp_qid!r}")
            if q.get("courseName") != spec["name"]:
                errs.append(f"exam[{q_num}]: courseName={q.get('courseName')!r} != {spec['name']!r}")
            if not _non_empty_str(q.get("question")) or not _non_empty_str(q.get("explanation")):
                errs.append(f"exam[{q_num}]: missing question or explanation")
            opts = q.get("options")
            if not isinstance(opts, list) or len(opts) != 4 or not all(_non_empty_str(o) for o in opts):
                errs.append(f"exam[{q_num}]: options must have 4 non-empty strings")
            ci = q.get("correctIndex")
            if not isinstance(ci, int) or isinstance(ci, bool) or not (0 <= ci <= 3):
                errs.append(f"exam[{q_num}]: invalid correctIndex={ci!r}")

    return errs


def _count_slide_blocks(body: str) -> tuple[list[int], list[str]]:
    raw_chunks = [c.strip() for c in SLIDE_SPLIT_RE.split((body or "").strip()) if c.strip()]
    nums: list[int] = []
    issues: list[str] = []
    for chunk in raw_chunks:
        lines = [ln.strip() for ln in chunk.splitlines() if ln.strip()]
        if not lines:
            continue
        m = SLIDE_HEADER_RE.match(lines[0])
        if not m:
            issues.append(f"non-matching block header: {lines[0][:50]!r}")
            continue
        num = int(m.group(1))
        nums.append(num)
        bullets = lines[1:]
        if len(bullets) < 2:
            issues.append(f"DIAPOSITIVA {num} has only {len(bullets)} bullet line(s) (need >=2)")
    return nums, issues


def run_tier1(no_build: bool = False) -> list[CheckResult]:
    """Execute all Tier 1 feature coverage, build, syntax, schema & materials presence checks."""
    results: list[CheckResult] = []

    def check_typecheck() -> tuple[bool, str]:
        proc = subprocess.run(
            [BUN_BIN, "run", "typecheck"],
            cwd=str(REPO_ROOT),
            capture_output=True,
            text=True,
            timeout=120,
        )
        if proc.returncode == 0:
            return True, "tsc --noEmit exited 0"
        out = (proc.stdout + "\n" + proc.stderr).strip()
        return False, f"typecheck failed (rc={proc.returncode}): {out[:600]}"

    results.append(run_check(1, "T1.1", "TypeScript typecheck (bun run typecheck)", check_typecheck))

    if no_build:
        results.append(
            CheckResult(
                tier=1,
                id="T1.2",
                name="Production build (bun run build)",
                passed=False,
                skipped=True,
                details="Skipped via --no-build (default runs full build)",
                duration_ms=0,
            )
        )
    else:
        def check_build() -> tuple[bool, str]:
            proc = subprocess.run(
                [BUN_BIN, "run", "build"],
                cwd=str(REPO_ROOT),
                capture_output=True,
                text=True,
                timeout=180,
            )
            if proc.returncode == 0 and (REPO_ROOT / "dist" / "index.html").exists():
                return True, "vite build exited 0 and dist/index.html present"
            out = (proc.stdout + "\n" + proc.stderr).strip()
            return False, f"build failed (rc={proc.returncode}): {out[:600]}"

        results.append(run_check(1, "T1.2", "Production build (bun run build)", check_build))

    def check_js_syntax() -> tuple[bool, str]:
        failures: list[str] = []
        for rel in JS_FILES_TO_CHECK:
            path = REPO_ROOT / rel
            if not path.exists():
                failures.append(f"{rel}: missing")
                continue
            proc = subprocess.run(
                [NODE_BIN, "--check", str(path)],
                cwd=str(REPO_ROOT),
                capture_output=True,
                text=True,
                timeout=30,
            )
            if proc.returncode != 0:
                failures.append(f"{rel}: {(proc.stderr or proc.stdout).strip()[:200]}")
        if failures:
            return False, "; ".join(failures)
        return True, f"All {len(JS_FILES_TO_CHECK)} JS files passed node --check"

    results.append(run_check(1, "T1.3", "Backend JS syntax (node --check)", check_js_syntax))

    courses_data, courses_err = _load_progressive_courses()

    def check_s2_files_and_registry() -> tuple[bool, str]:
        missing_files = [c["file"] for c in S2_COURSES if not (REPO_ROOT / c["file"]).exists()]
        if courses_err is not None or courses_data is None:
            return False, f"Failed to import DEEP_PROGRESSIVE_COURSES: {courses_err}; missing files={missing_files}"
        missing_keys = [c["key"] for c in S2_COURSES if c["key"] not in courses_data]
        issues: list[str] = []
        if missing_files:
            issues.append(f"missing course files ({len(missing_files)}): {', '.join(missing_files)}")
        if missing_keys:
            issues.append(f"unregistered keys in DEEP_PROGRESSIVE_COURSES ({len(missing_keys)}): {', '.join(missing_keys)}")
        if issues:
            return False, "; ".join(issues)
        return True, f"All 6 S2 course files exist on disk and are registered in DEEP_PROGRESSIVE_COURSES (total registered={len(courses_data)})"

    results.append(run_check(1, "T1.4", "S2 course files on disk & DEEP_PROGRESSIVE_COURSES registration", check_s2_files_and_registry))

    for spec in S2_COURSES:
        def _make_schema_check(course_spec: dict[str, str]):
            def _check() -> tuple[bool, str]:
                if courses_err is not None or courses_data is None:
                    return False, f"Cannot load DEEP_PROGRESSIVE_COURSES: {courses_err}"
                course = courses_data.get(course_spec["key"])
                if course is None:
                    on_disk = (REPO_ROOT / course_spec["file"]).exists()
                    return (
                        False,
                        f"Key {course_spec['key']!r} not in DEEP_PROGRESSIVE_COURSES (file on disk={on_disk})",
                    )
                errs = _validate_course_schema(course_spec, course)
                if errs:
                    preview = "; ".join(errs[:8])
                    extra = f" (+{len(errs) - 8} more)" if len(errs) > 8 else ""
                    return False, f"{len(errs)} schema issue(s): {preview}{extra}"
                return True, f"8 modules ({course_spec['prefix']}-m1..m8), 16 practiceChecks, 8-q approvalExam valid"
            return _check

        results.append(
            run_check(
                1,
                f"T1.5.{spec['prefix']}",
                f"DeepProgressiveCourse schema: {spec['name']}",
                _make_schema_check(spec),
            )
        )

    def check_study_banks() -> tuple[bool, str]:
        banks, err = _load_study_banks()
        if err is not None or banks is None:
            return False, f"Failed to import COURSE_STUDY_BANKS: {err}"
        issues: list[str] = []
        for spec in S2_COURSES:
            key = spec["key"]
            bank = banks.get(key)
            if not isinstance(bank, dict):
                issues.append(f"{key!r}: missing from COURSE_STUDY_BANKS")
                continue
            cards = bank.get("cards")
            quiz = bank.get("quiz")
            formulas = bank.get("formulas")
            summary_points = bank.get("summaryPoints")
            if (
                not isinstance(cards, list)
                or len(cards) < 5
                or not all(
                    isinstance(c, dict) and _non_empty_str(c.get("front")) and _non_empty_str(c.get("back"))
                    for c in cards
                )
            ):
                issues.append(f"{key!r}: cards count={len(cards) if isinstance(cards, list) else 'bad'} (need >=5 valid)")
            if not isinstance(quiz, list) or len(quiz) != 4:
                issues.append(f"{key!r}: quiz count={len(quiz) if isinstance(quiz, list) else 'bad'} (need 4)")
            else:
                for qi, q in enumerate(quiz):
                    opts = q.get("options") if isinstance(q, dict) else None
                    ci = q.get("correctIndex") if isinstance(q, dict) else None
                    if (
                        not isinstance(q, dict)
                        or not _non_empty_str(q.get("question"))
                        or not _non_empty_str(q.get("explanation"))
                        or not isinstance(opts, list)
                        or len(opts) != 4
                        or not all(_non_empty_str(o) for o in opts)
                        or not isinstance(ci, int)
                        or isinstance(ci, bool)
                        or not (0 <= ci <= 3)
                    ):
                        issues.append(f"{key!r}: quiz[{qi}] malformed")
            if (
                not isinstance(formulas, list)
                or len(formulas) < 4
                or not all(_non_empty_str(f) for f in formulas)
            ):
                issues.append(f"{key!r}: formulas count={len(formulas) if isinstance(formulas, list) else 'bad'} (need >=4 non-empty strings)")
            if (
                not isinstance(summary_points, list)
                or len(summary_points) < 3
                or not all(_non_empty_str(sp) for sp in summary_points)
            ):
                issues.append(
                    f"{key!r}: summaryPoints count={len(summary_points) if isinstance(summary_points, list) else 'bad'} (need >=3)"
                )
        if issues:
            return False, "; ".join(issues[:10]) + (f" (+{len(issues)-10} more)" if len(issues) > 10 else "")
        return True, "All 6 S2 study banks present in COURSE_STUDY_BANKS with valid cards/quiz/formulas/summaryPoints"

    results.append(run_check(1, "T1.6", "Curated Study Banks (COURSE_STUDY_BANKS) completeness", check_study_banks))

    def check_flagship_materials() -> tuple[bool, str]:
        cat = load_merged_catalog()
        by_id = {item["id"]: item for item in cat["mergedAll"]}
        issues: list[str] = []
        for spec in S2_COURSES:
            # 1) Flagship PPTX presentation
            p_item = by_id.get(spec["pptx_id"])
            if not p_item:
                issues.append(f"{spec['pptx_id']}: missing from merged packs")
            else:
                if p_item.get("resourceType") != "presentacion":
                    issues.append(f"{spec['pptx_id']}: resourceType={p_item.get('resourceType')!r} != 'presentacion'")
                if p_item.get("published") is not True:
                    issues.append(f"{spec['pptx_id']}: published != true")
                if p_item.get("cycle") != 2 or p_item.get("courseName") != spec["name"]:
                    issues.append(f"{spec['pptx_id']}: cycle/courseName mismatch")
                if "(10 Diapositivas)" not in str(p_item.get("title") or ""):
                    issues.append(f"{spec['pptx_id']}: title missing '(10 Diapositivas)'")
                if p_item.get("resourceUrl") != spec["pptx_url"]:
                    issues.append(f"{spec['pptx_id']}: resourceUrl={p_item.get('resourceUrl')!r} != {spec['pptx_url']!r}")
                nums, blk_issues = _count_slide_blocks(str(p_item.get("body") or ""))
                if nums != list(range(1, 9)):
                    issues.append(f"{spec['pptx_id']}: DIAPOSITIVA blocks={nums} != [1..8]")
                issues.extend(f"{spec['pptx_id']}: {bi}" for bi in blk_issues)

            pptx_rel = spec["pptx_url"].lstrip("/")
            if not (REPO_ROOT / "public" / pptx_rel).exists():
                issues.append(f"public/{pptx_rel}: file missing")
            if not (REPO_ROOT / "dist" / pptx_rel).exists():
                issues.append(f"dist/{pptx_rel}: file missing")

            # 2) Flagship PDF manual
            d_item = by_id.get(spec["pdf_id"])
            if not d_item:
                issues.append(f"{spec['pdf_id']}: missing from merged packs")
            else:
                if d_item.get("resourceType") != "documento":
                    issues.append(f"{spec['pdf_id']}: resourceType={d_item.get('resourceType')!r} != 'documento'")
                if d_item.get("published") is not True:
                    issues.append(f"{spec['pdf_id']}: published != true")
                if d_item.get("cycle") != 2 or d_item.get("courseName") != spec["name"]:
                    issues.append(f"{spec['pdf_id']}: cycle/courseName mismatch")
                if "(4 páginas)" not in str(d_item.get("title") or ""):
                    issues.append(f"{spec['pdf_id']}: title missing '(4 páginas)'")
                if d_item.get("resourceUrl") != spec["pdf_url"]:
                    issues.append(f"{spec['pdf_id']}: resourceUrl={d_item.get('resourceUrl')!r} != {spec['pdf_url']!r}")

            pdf_rel = spec["pdf_url"].lstrip("/")
            if not (REPO_ROOT / "public" / pdf_rel).exists():
                issues.append(f"public/{pdf_rel}: file missing")
            if not (REPO_ROOT / "dist" / pdf_rel).exists():
                issues.append(f"dist/{pdf_rel}: file missing")

        if issues:
            return False, f"{len(issues)} issue(s): " + "; ".join(issues[:8]) + (
                f" (+{len(issues) - 8} more)" if len(issues) > 8 else ""
            )
        return True, "All 12 S2 flagship entries (6 PPTX 10-slide + 6 PDF 4-page) registered and present in public/ & dist/"

    results.append(run_check(1, "T1.7", "Flagship S2 PPTX (10 Diapositivas) & PDF (4 páginas) pack + disk parity", check_flagship_materials))

    return results
