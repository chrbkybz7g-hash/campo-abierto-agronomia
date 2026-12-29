#!/opt/pyenv/shims/python3
"""Unified CLI runner for the 4-tier opaque-box E2E verification suite."""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys
import time
from typing import Any

# Support invocation both as `python3 /home/antigravity/tests/e2e/run_e2e.py` and `-m tests.e2e.run_e2e`
_SCRIPT_DIR = Path(__file__).resolve().parent
_REPO_ROOT = _SCRIPT_DIR.parent.parent
if str(_REPO_ROOT) not in sys.path:
    sys.path.insert(0, str(_REPO_ROOT))

from tests.e2e.common import CheckResult  # noqa: E402
from tests.e2e.tier1_feature_coverage import run_tier1  # noqa: E402
from tests.e2e.tier2_boundaries_integrity import run_tier2  # noqa: E402
from tests.e2e.tier3_integration_precision import run_tier3  # noqa: E402
from tests.e2e.tier4_end_user_scenarios import run_tier4  # noqa: E402

TIER_TITLES: dict[int, str] = {
    1: "Tier 1 — Feature Coverage, Build, Syntax, Schema & Materials",
    2: "Tier 2 — Boundaries, MCQ Balance, Pack Integrity, Banned Terms & SVG AST",
    3: "Tier 3 — PPTX/PDF Binary Precision & Chromium SVG getBBox() Audit",
    4: "Tier 4 — Playwright Desktop (1280x800) & Mobile (375x812) End-User Flows",
}


def _parse_args(argv: list[str] | None = None) -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        prog="run_e2e.py",
        description="Opaque-box 4-tier E2E verification suite for Proyecto del Agroestudiante (2.º Semestre).",
    )
    parser.add_argument(
        "--tier",
        type=int,
        choices=[1, 2, 3, 4],
        action="append",
        help="Run a specific tier (1, 2, 3, or 4). May be passed multiple times.",
    )
    parser.add_argument(
        "--all",
        action="store_true",
        help="Run all 4 tiers sequentially (1 -> 2 -> 3 -> 4).",
    )
    parser.add_argument(
        "--no-build",
        action="store_true",
        help="Skip `bun run build` (T1.2) in Tier 1 so parallel builds are not clobbered; marks T1.2 as SKIP.",
    )
    parser.add_argument(
        "--port",
        type=int,
        default=None,
        help="Explicit localhost port for Vite preview server in Tiers 3 & 4 (default: dynamic free port).",
    )
    parser.add_argument(
        "--json-out",
        type=str,
        default=None,
        help="Optional path to write full machine-readable JSON results.",
    )
    args = parser.parse_args(argv)
    if not args.all and not args.tier:
        parser.error("Specify at least one --tier {1,2,3,4} or --all.")
    return args


def _print_tier_results(tier: int, results: list[CheckResult]) -> None:
    print(f"\n=== {TIER_TITLES[tier]} ===")
    for r in results:
        tag = "SKIP" if r.skipped else ("PASS" if r.passed else "FAIL")
        print(f"  [{tag}] {r.id:18s} ({r.duration_ms:5d}ms) {r.name}")
        if r.skipped or not r.passed:
            print(f"         -> {r.details}")


def main(argv: list[str] | None = None) -> int:
    args = _parse_args(argv)
    selected_tiers = [1, 2, 3, 4] if args.all else list(dict.fromkeys(args.tier))

    t0 = time.monotonic()
    all_results: list[CheckResult] = []

    for tier in selected_tiers:
        if tier == 1:
            tier_res = run_tier1(no_build=args.no_build)
        elif tier == 2:
            tier_res = run_tier2()
        elif tier == 3:
            tier_res = run_tier3(port=args.port)
        elif tier == 4:
            tier_res = run_tier4(port=args.port)
        else:
            continue
        _print_tier_results(tier, tier_res)
        all_results.extend(tier_res)

    elapsed_ms = int((time.monotonic() - t0) * 1000)
    passed = sum(1 for r in all_results if r.passed and not r.skipped)
    failed = sum(1 for r in all_results if not r.passed and not r.skipped)
    skipped = sum(1 for r in all_results if r.skipped)
    total = len(all_results)

    print(
        f"\nSUMMARY: tiers={selected_tiers} total={total} passed={passed} failed={failed} skipped={skipped} elapsed={elapsed_ms}ms"
    )

    if args.json_out:
        out_path = Path(args.json_out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        payload: dict[str, Any] = {
            "tiers": selected_tiers,
            "total": total,
            "passed": passed,
            "failed": failed,
            "skipped": skipped,
            "elapsed_ms": elapsed_ms,
            "results": [r.to_dict() for r in all_results],
        }
        out_path.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")

    if failed > 0:
        return 1
    if skipped > 0 and not args.no_build:
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
