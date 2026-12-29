"""Tier 4: End-to-end Playwright browser flows at Desktop (1280x800) & Mobile (375x812) + Runtime Error Gate."""
from __future__ import annotations

import re
from typing import Any

from playwright.sync_api import sync_playwright

from .common import (
    S2_COURSES,
    S2_MOD_DIAGRAM_MAP,
    CheckResult,
    RuntimeErrorTracker,
    VitePreviewServer,
    find_banned_terms,
    load_merged_catalog,
    run_check,
    setup_offline_routes,
)


def _check_overflow(page: Any) -> tuple[bool, int, int]:
    sw, iw = page.evaluate("[document.documentElement.scrollWidth, window.innerWidth]")
    return sw <= iw, int(sw), int(iw)


def _visible_banned_terms(page: Any) -> list[str]:
    text = page.evaluate("() => document.body ? document.body.innerText : ''")
    return find_banned_terms(text)


def _open_course_card(page: Any, course_name: str) -> bool:
    card = page.locator("button.course-card").filter(
        has=page.locator("h4.course-cover-title", has_text=re.compile(f"^{re.escape(course_name)}$"))
    )
    if card.count() == 0:
        return False
    card.first.scroll_into_view_if_needed()
    card.first.click()
    page.locator("h1#workspace-course-title").wait_for(state="visible", timeout=8000)
    return True


def _return_to_catalog(page: Any) -> None:
    btn = page.get_by_role("button", name="Plan de Estudios")
    if btn.count() > 0:
        btn.first.click()
        page.locator("h2#pensum-heading").wait_for(state="visible", timeout=8000)


def _close_reader_modal(page: Any) -> None:
    close_btn = page.locator(".reader-fullscreen-topbar button", has_text="Cerrar y volver")
    if close_btn.count() > 0:
        close_btn.first.click()
        page.locator(".modal-backdrop-fullscreen").wait_for(state="detached", timeout=5000)


def run_tier4(port: int | None = None) -> list[CheckResult]:
    """Execute Tier 4 Desktop & Mobile Playwright E2E user flows and runtime error gate."""
    results: list[CheckResult] = []
    catalog = load_merged_catalog()

    diagram_mods_by_prefix: dict[str, list[int]] = {}
    for mod_id in S2_MOD_DIAGRAM_MAP:
        prefix, mpart = mod_id.split("-m", 1)
        diagram_mods_by_prefix.setdefault(prefix, []).append(int(mpart))

    with VitePreviewServer(port=port) as server:
        tracker = RuntimeErrorTracker(server.base_url)

        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            try:
                # ---------------------------------------------------------------
                # T4.1: Desktop (1280x800) End-User Flow across ALL 6 S2 Courses
                # ---------------------------------------------------------------
                d_ctx = browser.new_context(viewport={"width": 1280, "height": 800})
                setup_offline_routes(d_ctx, catalog["catalogPayload"])
                d_page = d_ctx.new_page()
                tracker.attach(d_page, "desktop")

                def check_desktop_catalog() -> tuple[bool, str]:
                    d_page.goto(server.base_url + "/", wait_until="domcontentloaded", timeout=20000)
                    d_page.locator("#nav-pensum").click()
                    d_page.locator("h2#pensum-heading").wait_for(state="visible", timeout=10000)
                    ok_ov, sw, iw = _check_overflow(d_page)
                    if not ok_ov:
                        return False, f"Desktop catalog horizontal overflow: scrollWidth={sw} > innerWidth={iw}"
                    unlock = d_page.get_by_role("button", name="Vista previa de semestres")
                    if unlock.count() == 0:
                        return False, "'Vista previa de semestres' unlock button not found"
                    unlock.click()
                    d_page.get_by_role("button", name="Desbloqueo libre activo").wait_for(state="visible", timeout=5000)
                    return True, f"Desktop catalog loaded (0px overflow: {sw}<={iw}) and unlocked Semester 2"

                results.append(run_check(4, "T4.1.catalog", "Desktop (1280x800) catalog navigation & S2 unlock", check_desktop_catalog))

                for spec in S2_COURSES:
                    def _make_desktop_course_check(course_spec: dict[str, str]):
                        def _check() -> tuple[bool, str]:
                            issues: list[str] = []
                            if not _open_course_card(d_page, course_spec["name"]):
                                return False, f"Course card {course_spec['name']!r} not found in catalog"

                            try:
                                title_txt = (d_page.locator("h1#workspace-course-title").text_content() or "").strip()
                                if title_txt != course_spec["name"]:
                                    issues.append(f"h1={title_txt!r} != {course_spec['name']!r}")

                                mods_tab = d_page.locator('.workspace-tabs button[role="tab"]', has_text="Módulos (8)")
                                if mods_tab.count() == 0:
                                    actual_tab = (
                                        d_page.locator('.workspace-tabs button[role="tab"]').first.text_content() or ""
                                    ).strip()
                                    issues.append(
                                        f"Deep course not active in dist/ (tab={actual_tab!r}, expected 'Módulos (8)')"
                                    )
                                    return False, "; ".join(issues)

                                # 1) Step through all 8 modules
                                sidebar_items = d_page.locator(".workspace-sidebar nav.syllabus-list button.syllabus-item")
                                if sidebar_items.count() != 8:
                                    issues.append(f"sidebar module count={sidebar_items.count()} != 8")
                                else:
                                    for idx in range(8):
                                        sidebar_items.nth(idx).click()
                                        ok_ov, sw, iw = _check_overflow(d_page)
                                        if not ok_ov:
                                            issues.append(f"m{idx + 1} overflow ({sw}>{iw})")
                                        banned = _visible_banned_terms(d_page)
                                        if banned:
                                            issues.append(f"m{idx + 1} banned visible terms: {', '.join(banned)}")
                                        if idx in (0, 7):
                                            chk_card = d_page.locator(".prog-check-box .single-check-card").first
                                            if chk_card.count() == 0:
                                                issues.append(f"m{idx + 1} missing .single-check-card")
                                            else:
                                                opt_btn = chk_card.locator("button.quiz-option-btn").first
                                                opt_btn.click()
                                                has_state = chk_card.locator("button.opt-correct, button.opt-wrong").count() > 0
                                                has_exp = chk_card.locator(".quiz-explanation-box").is_visible()
                                                if not has_state or not has_exp:
                                                    issues.append(f"m{idx + 1} practiceCheck did not reveal feedback/explanation")

                                # 2) Approval Exam tab
                                d_page.locator('.workspace-tabs button[role="tab"]', has_text="Prueba Corta").click()
                                exam_panel = d_page.locator(".workspace-exam-panel")
                                exam_panel.wait_for(state="visible", timeout=5000)
                                tag_txt = (exam_panel.locator(".cycle-tag").first.text_content() or "").strip()
                                if "Pregunta 1 de 8" not in tag_txt:
                                    issues.append(f"exam header missing 'Pregunta 1 de 8' (got {tag_txt!r})")
                                else:
                                    exam_panel.locator(".quiz-options-list button.quiz-option-btn").first.click()
                                    if not exam_panel.locator(".quiz-explanation-box").is_visible():
                                        issues.append("exam Q1 explanation box not visible")
                                    if exam_panel.get_by_role("button", name="Siguiente pregunta →").count() == 0:
                                        issues.append("exam Q1 'Siguiente pregunta →' button missing")

                                # 3) Archivos y Videos tab -> SlideDeckViewer (10 Diapositivas) & PDF manual (4 páginas)
                                d_page.locator('.workspace-tabs button[role="tab"]', has_text="Archivos y Videos").click()
                                d_page.locator(".workspace-materials-grid").wait_for(state="visible", timeout=5000)

                                # 3a) Flagship (10 Diapositivas) PPTX card
                                deck_card = d_page.locator("button.workspace-material-card").filter(
                                    has=d_page.locator("h4", has_text="(10 Diapositivas)")
                                )
                                if deck_card.count() == 0:
                                    issues.append("flagship '(10 Diapositivas)' card missing in Archivos y Videos")
                                else:
                                    deck_card.first.click()
                                    try:
                                        d_page.locator(".slide-deck-shell").wait_for(state="visible", timeout=5000)
                                        step_lbl = (d_page.locator(".slide-controls-bar .slide-step-label").text_content() or "").strip()
                                        thumbs = d_page.locator(".slide-dots-row button.slide-thumb-btn").count()
                                        if "de 10" not in step_lbl or thumbs != 10:
                                            issues.append(f"SlideDeckViewer expected 10 slides (label={step_lbl!r}, thumbs={thumbs})")
                                        else:
                                            d_page.locator(".slide-controls-bar button", has_text="Siguiente").click()
                                            step2 = (d_page.locator(".slide-controls-bar .slide-step-label").text_content() or "").strip()
                                            if "Diapositiva 2 de 10" not in step2:
                                                issues.append(f"SlideDeckViewer Next did not advance to slide 2 ({step2!r})")
                                            ok_ov, sw, iw = _check_overflow(d_page)
                                            if not ok_ov:
                                                issues.append(f"SlideDeckViewer desktop overflow ({sw}>{iw})")
                                        banned = _visible_banned_terms(d_page)
                                        if banned:
                                            issues.append(f"SlideDeckViewer banned visible terms: {', '.join(banned)}")
                                        dl_link = d_page.locator(".slide-controls-bar a[download]")
                                        if dl_link.count() == 0:
                                            issues.append("SlideDeckViewer missing .pptx download link")
                                        else:
                                            href = (dl_link.first.get_attribute("href") or "").strip()
                                            if not (href.startswith("/materials/") and href.endswith(".pptx")):
                                                issues.append(f"unexpected pptx href={href!r}")
                                            else:
                                                resp = d_page.request.get(server.base_url + href)
                                                body = resp.body()
                                                if resp.status != 200 or not body.startswith(b"PK\x03\x04"):
                                                    issues.append(f"GET {href} status={resp.status} (invalid PPTX/ZIP header)")
                                    finally:
                                        _close_reader_modal(d_page)

                                # 3b) Flagship (4 páginas) PDF manual card
                                pdf_card = d_page.locator("button.workspace-material-card").filter(
                                    has=d_page.locator("h4", has_text="(4 páginas)")
                                )
                                if pdf_card.count() == 0:
                                    issues.append("flagship '(4 páginas)' PDF manual card missing in Archivos y Videos")
                                else:
                                    pdf_card.first.click()
                                    try:
                                        iframe = d_page.locator(".pdf-viewer-shell iframe.pdf-viewer-frame")
                                        iframe.wait_for(state="visible", timeout=5000)
                                        src = (iframe.get_attribute("src") or "").strip()
                                        dl_pdf = d_page.locator(".external-resource-box a[download]")
                                        dl_href = (dl_pdf.first.get_attribute("href") or "").strip() if dl_pdf.count() > 0 else ""
                                        if not (src.startswith("/materials/") and src.endswith(".pdf")):
                                            issues.append(f"PDF iframe src invalid: {src!r}")
                                        if dl_href != src:
                                            issues.append(f"PDF download href={dl_href!r} != iframe src={src!r}")
                                        if src.startswith("/materials/"):
                                            resp = d_page.request.get(server.base_url + src)
                                            body = resp.body()
                                            if resp.status != 200 or not body.startswith(b"%PDF-"):
                                                issues.append(f"GET {src} status={resp.status} (missing %PDF- magic header)")
                                        banned = _visible_banned_terms(d_page)
                                        if banned:
                                            issues.append(f"PDF reader modal banned visible terms: {', '.join(banned)}")
                                    finally:
                                        _close_reader_modal(d_page)
                            finally:
                                _return_to_catalog(d_page)

                            if issues:
                                return False, "; ".join(issues[:6]) + (
                                    f" (+{len(issues) - 6} more)" if len(issues) > 6 else ""
                                )
                            return True, "8 modules (0px overflow, 0 banned terms), practiceChecks, 8-q exam, 10-slide PPTX (200), 4-page PDF (200)"
                        return _check

                    results.append(
                        run_check(
                            4,
                            f"T4.1.{spec['prefix']}",
                            f"Desktop (1280x800) full course flow: {spec['name']}",
                            _make_desktop_course_check(spec),
                        )
                    )

                d_ctx.close()

                # ---------------------------------------------------------------
                # T4.2: Mobile (375x812) End-User Flow & 0px Overflow Audit
                # ---------------------------------------------------------------
                m_ctx = browser.new_context(viewport={"width": 375, "height": 812})
                setup_offline_routes(m_ctx, catalog["catalogPayload"])
                m_page = m_ctx.new_page()
                tracker.attach(m_page, "mobile")

                def check_mobile_catalog() -> tuple[bool, str]:
                    m_page.goto(server.base_url + "/", wait_until="domcontentloaded", timeout=20000)
                    m_page.locator(".mobile-bottom-nav button.mobile-nav-btn", has_text="Cursos").click()
                    m_page.locator("h2#pensum-heading").wait_for(state="visible", timeout=10000)
                    ok_ov, sw, iw = _check_overflow(m_page)
                    if not ok_ov:
                        return False, f"Mobile catalog horizontal overflow: scrollWidth={sw} > innerWidth={iw}"
                    unlock = m_page.get_by_role("button", name="Vista previa de semestres")
                    if unlock.count() == 0:
                        return False, "'Vista previa de semestres' unlock button not found on mobile"
                    unlock.click()
                    m_page.get_by_role("button", name="Desbloqueo libre activo").wait_for(state="visible", timeout=5000)
                    return True, f"Mobile catalog loaded (0px overflow: {sw}<={iw}) and unlocked Semester 2"

                results.append(run_check(4, "T4.2.catalog", "Mobile (375x812) catalog navigation & S2 unlock", check_mobile_catalog))

                for spec in S2_COURSES:
                    def _make_mobile_course_check(course_spec: dict[str, str]):
                        def _check() -> tuple[bool, str]:
                            issues: list[str] = []
                            if not _open_course_card(m_page, course_spec["name"]):
                                return False, f"Course card {course_spec['name']!r} not found on mobile"

                            try:
                                mods_tab = m_page.locator('.workspace-tabs button[role="tab"]', has_text="Módulos (8)")
                                if mods_tab.count() == 0:
                                    actual_tab = (
                                        m_page.locator('.workspace-tabs button[role="tab"]').first.text_content() or ""
                                    ).strip()
                                    return False, f"Deep course not active in dist/ on mobile (tab={actual_tab!r})"

                                # Check m1 0px overflow
                                ok_ov, sw, iw = _check_overflow(m_page)
                                if not ok_ov:
                                    issues.append(f"m1 mobile overflow ({sw}>{iw})")

                                # Open mobile drawer, assert 8 items, visit every diagram module + m8
                                target_mods = sorted(set(diagram_mods_by_prefix.get(course_spec["prefix"], []) + [8]))
                                toggle_btn = m_page.locator(".workspace-mobile-drawer button.workspace-mobile-toggle")
                                if toggle_btn.count() == 0:
                                    issues.append("mobile syllabus drawer toggle missing")
                                else:
                                    toggle_btn.click()
                                    m_items = m_page.locator(".workspace-mobile-list button.syllabus-item")
                                    if m_items.count() != 8:
                                        issues.append(f"mobile drawer item count={m_items.count()} != 8")
                                    else:
                                        for idx_pos, mod_num in enumerate(target_mods):
                                            if idx_pos > 0:
                                                toggle_btn.click()
                                            m_page.locator(".workspace-mobile-list button.syllabus-item").nth(mod_num - 1).click()
                                            ok_ov, sw, iw = _check_overflow(m_page)
                                            if not ok_ov:
                                                issues.append(f"m{mod_num} mobile overflow ({sw}>{iw})")

                                # Open Archivos y Videos -> SlideDeckViewer at 375x812
                                m_page.locator('.workspace-tabs button[role="tab"]', has_text="Archivos y Videos").click()
                                m_page.locator(".workspace-materials-grid").wait_for(state="visible", timeout=5000)
                                deck_card = m_page.locator("button.workspace-material-card").filter(
                                    has=m_page.locator("h4", has_text="(10 Diapositivas)")
                                )
                                if deck_card.count() == 0:
                                    issues.append("flagship '(10 Diapositivas)' card missing on mobile")
                                else:
                                    deck_card.first.click()
                                    try:
                                        m_page.locator(".slide-deck-shell").wait_for(state="visible", timeout=5000)
                                        thumbs = m_page.locator(".slide-dots-row button.slide-thumb-btn").count()
                                        if thumbs != 10:
                                            issues.append(f"mobile SlideDeckViewer thumbs={thumbs} != 10")
                                        ok_ov, sw, iw = _check_overflow(m_page)
                                        if not ok_ov:
                                            issues.append(f"mobile SlideDeckViewer overflow ({sw}>{iw})")
                                    finally:
                                        _close_reader_modal(m_page)
                            finally:
                                _return_to_catalog(m_page)

                            if issues:
                                return False, "; ".join(issues[:6])
                            return (
                                True,
                                f"Mobile drawer (8 items), m1/diagram modules/m8 + 10-slide viewer all 0px overflow at 375x812",
                            )
                        return _check

                    results.append(
                        run_check(
                            4,
                            f"T4.2.{spec['prefix']}",
                            f"Mobile (375x812) 0px overflow & drawer flow: {spec['name']}",
                            _make_mobile_course_check(spec),
                        )
                    )

                m_ctx.close()
            finally:
                browser.close()

        # T4.3: Runtime Error Gate across BOTH Desktop and Mobile runs
        def check_runtime_errors() -> tuple[bool, str]:
            if tracker.total_errors > 0:
                return False, tracker.summary()
            return True, tracker.summary()

        results.append(run_check(4, "T4.3", "Runtime Error Gate (0 pageerror, 0 unexpected console.error, 0 same-origin HTTP>=400)", check_runtime_errors))

    return results
