"""Shared constants, dataclasses, Bun/Node helpers, PDF inspector, and Playwright preview harness."""
from __future__ import annotations

import base64
from dataclasses import asdict, dataclass
import json
import os
from pathlib import Path
import re
import shutil
import signal
import socket
import subprocess
import time
import traceback
from typing import Any, Callable
import urllib.error
import urllib.request
import zlib

REPO_ROOT = Path(__file__).resolve().parents[2]
BUN_BIN = "/usr/local/bun/bin/bun"
NODE_BIN = shutil.which("node") or "/opt/nvm/current/bin/node"

JSON_SENTINEL = "___E2E_JSON_PAYLOAD___"

MODULE_LEVELS: list[str] = [
    "Desde Cero",
    "Introducción",
    "Fundamentos",
    "Intermedio",
    "Aplicado",
    "Avanzado",
    "Profundización",
    "Dominio",
]

VALID_WORKED_EXAMPLE_LEVELS: set[str] = {
    "Básico",
    "Intermedio",
    "Aplicado al Campo",
}

S2_COURSES: list[dict[str, str]] = [
    {
        "name": "Anatomía y Morfología Vegetal",
        "key": "anatomía y morfología vegetal",
        "file": "src/courses/anatomiaVegetalCourse.ts",
        "export": "ANATOMIA_VEGETAL_COURSE",
        "prefix": "ana",
        "area": "Producción de Cultivos",
        "pack_file": "course-curriculum-pack.js",
        "pptx_id": "cur-c02-anatomia",
        "pptx_url": "/materials/cur-c02-anatomia.pptx",
        "pdf_id": "cur-ana-manual",
        "pdf_url": "/materials/cur-ana-manual.pdf",
        "expected_pick_diagram": "plant_vascular_tissues",
    },
    {
        "name": "Cálculo I",
        "key": "cálculo i",
        "file": "src/courses/calculo1Course.ts",
        "export": "CALCULO_1_COURSE",
        "prefix": "calc1",
        "area": "Ciencias Básicas",
        "pack_file": "stem-sciences-pack.js",
        "pptx_id": "stem-calc1-presentacion",
        "pptx_url": "/materials/stem-calc1-presentacion.pptx",
        "pdf_id": "stem-calc1-formulario",
        "pdf_url": "/materials/stem-calc1-formulario.pdf",
        "expected_pick_diagram": "calculus_curves",
    },
    {
        "name": "Comunicación Científica",
        "key": "comunicación científica",
        "file": "src/courses/comunicacionCientificaCourse.ts",
        "export": "COMUNICACION_CIENTIFICA_COURSE",
        "prefix": "com",
        "area": "Gestión y Tecnología",
        "pack_file": "course-curriculum-pack.js",
        "pptx_id": "cur-com-presentacion",
        "pptx_url": "/materials/cur-com-presentacion.pptx",
        "pdf_id": "cur-c02-comunicacion",
        "pdf_url": "/materials/cur-c02-comunicacion.pdf",
        "expected_pick_diagram": "scientific_imryd_flow",
    },
    {
        "name": "Entomología General",
        "key": "entomología general",
        "file": "src/courses/entomologiaGeneralCourse.ts",
        "export": "ENTOMOLOGIA_GENERAL_COURSE",
        "prefix": "ent",
        "area": "Sanidad Vegetal",
        "pack_file": "course-curriculum-pack.js",
        "pptx_id": "cur-ent-presentacion",
        "pptx_url": "/materials/cur-ent-presentacion.pptx",
        "pdf_id": "cur-ent-manual",
        "pdf_url": "/materials/cur-ent-manual.pdf",
        "expected_pick_diagram": "insect_morphology_mouthparts",
    },
    {
        "name": "Prácticas Agronómicas II",
        "key": "prácticas agronómicas ii",
        "file": "src/courses/practicasAgronomicas2Course.ts",
        "export": "PRACTICAS_AGRONOMICAS_2_COURSE",
        "prefix": "pa2",
        "area": "Producción de Cultivos",
        "pack_file": "course-curriculum-pack.js",
        "pptx_id": "cur-pa2-presentacion",
        "pptx_url": "/materials/cur-pa2-presentacion.pptx",
        "pdf_id": "cur-pa2-manual",
        "pdf_url": "/materials/cur-pa2-manual.pdf",
        "expected_pick_diagram": "crop_canopy_pruning_yield",
    },
    {
        "name": "Química Orgánica",
        "key": "química orgánica",
        "file": "src/courses/quimicaOrganicaCourse.ts",
        "export": "QUIMICA_ORGANICA_COURSE",
        "prefix": "qo",
        "area": "Ciencias Básicas",
        "pack_file": "stem-sciences-pack.js",
        "pptx_id": "cur-c02-quimica-org",
        "pptx_url": "/materials/stem-qo-presentacion.pptx",
        "pdf_id": "stem-qo-formulario",
        "pdf_url": "/materials/stem-qo-formulario.pdf",
        "expected_pick_diagram": "organic_functional_groups",
    },
]

S2_BESPOKE_DIAGRAM_IDS: list[str] = [
    "plant_vascular_tissues",
    "monocot_dicot_anatomy",
    "calculus_limits_continuity",
    "scientific_imryd_flow",
    "insect_morphology_mouthparts",
    "insect_metamorphosis_cycles",
    "crop_canopy_pruning_yield",
    "organic_functional_groups",
    "organic_polarity_biomolecules",
]

S2_MOD_DIAGRAM_MAP: dict[str, str] = {
    "ana-m3": "plant_vascular_tissues",
    "ana-m5": "monocot_dicot_anatomy",
    "calc1-m2": "calculus_limits_continuity",
    "calc1-m7": "calculus_curves",
    "com-m2": "scientific_imryd_flow",
    "com-m6": "statistics_distribution",
    "ent-m2": "insect_morphology_mouthparts",
    "ent-m4": "insect_metamorphosis_cycles",
    "ent-m8": "ipm_pyramid",
    "pa2-m4": "crop_canopy_pruning_yield",
    "pa2-m6": "leaf_deficiencies",
    "qo-m3": "organic_functional_groups",
    "qo-m6": "organic_polarity_biomolecules",
}

STALE_S2_MEDIA_OVERRIDES: tuple[str, ...] = (
    "cur-c02-anatomia",
    "cur-c02-quimica-org",
    "cur-c02-comunicacion",
)

JS_FILES_TO_CHECK: tuple[str, ...] = (
    "server.js",
    "course-curriculum-pack.js",
    "stem-sciences-pack.js",
    "media-enrichment.js",
    "seed-data.js",
    "real-documents-pack.js",
)

BANNED_TERM_PATTERNS: list[tuple[str, re.Pattern[str]]] = [
    ("UMG", re.compile(r"(?:^|[^A-Za-z0-9])umg(?:$|[^A-Za-z0-9])", re.IGNORECASE)),
    ("Mariano Gálvez", re.compile(r"mariano\s+gálvez", re.IGNORECASE)),
    ("Mariano Galvez", re.compile(r"mariano\s+galvez", re.IGNORECASE)),
    ("Flashcards", re.compile(r"flashcards", re.IGNORECASE)),
    ("Flashka", re.compile(r"flashka", re.IGNORECASE)),
]


def find_banned_terms(text: str) -> list[str]:
    """Return human-readable matches (token + short context) for any banned term found in text."""
    if not text:
        return []
    hits: list[str] = []
    for label, pattern in BANNED_TERM_PATTERNS:
        m = pattern.search(text)
        if m:
            start = max(0, m.start() - 20)
            end = min(len(text), m.end() + 20)
            snippet = text[start:end].replace("\n", " ").strip()
            hits.append(f"{label} ('...{snippet}...')")
    return hits


@dataclass
class CheckResult:
    tier: int
    id: str
    name: str
    passed: bool
    details: str
    duration_ms: int
    skipped: bool = False

    def to_dict(self) -> dict[str, Any]:
        return asdict(self)


def run_check(
    tier: int,
    check_id: str,
    name: str,
    fn: Callable[[], tuple[bool, str]],
) -> CheckResult:
    """Execute a single check function safely without ever propagating unhandled exceptions."""
    t0 = time.monotonic()
    try:
        passed, details = fn()
        duration_ms = int((time.monotonic() - t0) * 1000)
        return CheckResult(
            tier=tier,
            id=check_id,
            name=name,
            passed=bool(passed),
            details=details,
            duration_ms=duration_ms,
        )
    except Exception as exc:  # noqa: BLE001
        duration_ms = int((time.monotonic() - t0) * 1000)
        tb_last = traceback.format_exc().strip().splitlines()[-1]
        return CheckResult(
            tier=tier,
            id=check_id,
            name=name,
            passed=False,
            details=f"Unhandled error in check: {exc} ({tb_last})",
            duration_ms=duration_ms,
        )


def _extract_sentinel_json(stdout: str, tool_name: str) -> Any:
    if JSON_SENTINEL in stdout:
        payload = stdout.split(JSON_SENTINEL, 1)[1].strip()
    else:
        payload = stdout.strip()
    try:
        return json.loads(payload)
    except json.JSONDecodeError as exc:
        preview = payload[:400].replace("\n", " ")
        raise RuntimeError(f"{tool_name} did not return valid JSON ({exc}): {preview}") from exc


def run_bun_eval(ts_code: str, timeout: int = 60) -> Any:
    """Run TypeScript/ESM code in Bun and parse JSON printed after JSON_SENTINEL."""
    proc = subprocess.run(
        [BUN_BIN, "-e", ts_code],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        timeout=timeout,
    )
    if proc.returncode != 0:
        err = (proc.stderr or proc.stdout or "").strip()
        raise RuntimeError(f"bun -e failed (rc={proc.returncode}): {err[:800]}")
    return _extract_sentinel_json(proc.stdout, "bun")


def run_node_eval(js_code: str, timeout: int = 60) -> Any:
    """Run ESM JavaScript code in Node.js and parse JSON printed after JSON_SENTINEL."""
    proc = subprocess.run(
        [NODE_BIN, "--input-type=module", "-e", js_code],
        cwd=str(REPO_ROOT),
        capture_output=True,
        text=True,
        timeout=timeout,
    )
    if proc.returncode != 0:
        err = (proc.stderr or proc.stdout or "").strip()
        raise RuntimeError(f"node -e failed (rc={proc.returncode}): {err[:800]}")
    return _extract_sentinel_json(proc.stdout, "node")


def load_merged_catalog() -> dict[str, Any]:
    """Load all 5 backend packs with exact server.js:18-30 merge + VERIFIED_MEDIA_URLS logic."""
    js = f"""
import {{
  AGRONOMY_COURSES,
  STARTER_ARTICLES,
  STARTER_QUESTIONS,
  STARTER_ANSWERS,
}} from './seed-data.js';
import {{ COMPLETE_CURRICULUM_RESOURCES }} from './course-curriculum-pack.js';
import {{ VERIFIED_MEDIA_URLS, VERIFIED_YOUTUBE_VIDEOS }} from './media-enrichment.js';
import {{ REAL_INSTITUTIONAL_PDFS }} from './real-documents-pack.js';
import {{ STEM_SCIENCES_RESOURCES }} from './stem-sciences-pack.js';

const rawPacks = [
  ['seed-data.js', STARTER_ARTICLES],
  ['course-curriculum-pack.js', COMPLETE_CURRICULUM_RESOURCES],
  ['media-enrichment.js', VERIFIED_YOUTUBE_VIDEOS],
  ['real-documents-pack.js', REAL_INSTITUTIONAL_PDFS],
  ['stem-sciences-pack.js', STEM_SCIENCES_RESOURCES],
];

const packSources = [];
for (const [packFile, list] of rawPacks) {{
  for (const item of list) {{
    packSources.push({{ id: item.id, packFile }});
  }}
}}

const mergedAll = [
  ...STARTER_ARTICLES,
  ...COMPLETE_CURRICULUM_RESOURCES,
  ...VERIFIED_YOUTUBE_VIDEOS,
  ...REAL_INSTITUTIONAL_PDFS,
  ...STEM_SCIENCES_RESOURCES,
].map((item) => {{
  const enrichedUrl = VERIFIED_MEDIA_URLS[item.id];
  if (enrichedUrl) {{
    return {{ ...item, resourceUrl: enrichedUrl }};
  }}
  return item;
}});

const publishedArticles = mergedAll
  .filter((a) => a.published === true)
  .sort((a, b) => String(b.createdAt || '').localeCompare(String(a.createdAt || '')));

const catalogPayload = {{
  courses: AGRONOMY_COURSES,
  articles: publishedArticles,
  questions: STARTER_QUESTIONS.filter((q) => q.isPublic !== false),
  answers: STARTER_ANSWERS,
  publicDecks: [],
  studyDecks: [],
}};

process.stdout.write({json.dumps(JSON_SENTINEL)} + JSON.stringify({{
  packSources,
  mergedAll,
  verifiedMediaUrls: VERIFIED_MEDIA_URLS,
  catalogPayload,
}}));
"""
    return run_node_eval(js)


def resolve_material_href(url: str) -> str:
    """Mirror src/App.tsx:67-73 resolveMaterialHref."""
    raw = (url or "").strip()
    if not raw:
        return ""
    for prefix in (
        "https://agroestudiante-umg.cloud.run",
        "http://agroestudiante-umg.cloud.run",
    ):
        if raw.startswith(prefix):
            return raw[len(prefix):]
    return raw


# ---------------------------------------------------------------------------
# Pure-Python PDF Inspector (ASCII85Decode + FlateDecode + /ToUnicode + cp1252)
# ---------------------------------------------------------------------------

_PDFDOC_SPECIAL: dict[int, str] = {
    0x80: "\u2022", 0x81: "\u2020", 0x82: "\u2021", 0x83: "\u2026",
    0x84: "\u2014", 0x85: "\u2013", 0x86: "\u0192", 0x87: "\u2044",
    0x88: "\u2039", 0x89: "\u203a", 0x8A: "\u2212", 0x8B: "\u2030",
    0x8C: "\u201e", 0x8D: "\u201c", 0x8E: "\u201d", 0x8F: "\u2018",
    0x90: "\u2019", 0x91: "\u201a", 0x92: "\u2122", 0x93: "\ufb01",
    0x94: "\ufb02", 0x95: "\u0141", 0x96: "\u0152", 0x97: "\u0160",
    0x98: "\u0178", 0x99: "\u017d", 0x9A: "\u0131", 0x9B: "\u0142",
    0x9C: "\u0153", 0x9D: "\u0161", 0x9E: "\u017e", 0xA0: "\u20ac",
}


def _decode_stream_bytes(header: bytes, data: bytes) -> bytes:
    out = data
    for filt in re.findall(rb"/([A-Za-z0-9]+Decode)\b", header):
        if filt == b"ASCII85Decode":
            cleaned = re.sub(rb"\s+", b"", out)
            if not cleaned.endswith(b"~>"):
                cleaned += b"~>"
            out = base64.a85decode(cleaned, adobe=True)
        elif filt == b"FlateDecode":
            out = zlib.decompress(out)
    return out


def _unescape_pdf_literal(raw_bytes: bytes) -> bytes:
    out, i, n = bytearray(), 0, len(raw_bytes)
    while i < n:
        b = raw_bytes[i]
        if b == 0x5C and i + 1 < n:
            nxt = raw_bytes[i + 1]
            if nxt in (0x6E, 0x72, 0x74, 0x62, 0x66):
                out.append({0x6E: 10, 0x72: 13, 0x74: 9, 0x62: 8, 0x66: 12}[nxt])
                i += 2
            elif nxt in (0x28, 0x29, 0x5C):
                out.append(nxt)
                i += 2
            elif nxt == 0x0D:
                i += 3 if (i + 2 < n and raw_bytes[i + 2] == 0x0A) else 2
            elif nxt == 0x0A:
                i += 2
            elif 0x30 <= nxt <= 0x37:
                j = i + 1
                while j < min(n, i + 4) and 0x30 <= raw_bytes[j] <= 0x37:
                    j += 1
                out.append(int(raw_bytes[i + 1 : j], 8) & 0xFF)
                i = j
            else:
                out.append(nxt)
                i += 2
        else:
            out.append(b)
            i += 1
    return bytes(out)


def _decode_pdf_doc_string(raw_bytes: bytes, is_hex: bool = False) -> str:
    if is_hex:
        hx = re.sub(rb"\s+", b"", raw_bytes).decode("ascii")
        if len(hx) % 2 == 1:
            hx += "0"
        b = bytes.fromhex(hx)
    else:
        b = _unescape_pdf_literal(raw_bytes)
    if b.startswith(b"\xfe\xff"):
        return b[2:].decode("utf-16-be", errors="replace")
    return "".join(_PDFDOC_SPECIAL.get(byte, chr(byte)) for byte in b)


def _parse_tounicode_cmap(cmap_bytes: bytes) -> dict[bytes, str]:
    text = cmap_bytes.decode("latin1", errors="replace")
    mapping: dict[bytes, str] = {}
    for blk in re.findall(r"beginbfchar(.*?)endbfchar", text, re.S):
        for src_hex, dst_hex in re.findall(r"<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>", blk):
            mapping[bytes.fromhex(src_hex)] = bytes.fromhex(dst_hex).decode("utf-16-be", errors="replace")
    for blk in re.findall(r"beginbfrange(.*?)endbfrange", text, re.S):
        for m in re.finditer(
            r"<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(<([0-9A-Fa-f]+)>|\[([^\]]+)\])",
            blk,
        ):
            s_hex, e_hex = m.group(1), m.group(2)
            s_len = len(s_hex) // 2
            start, end = int(s_hex, 16), int(e_hex, 16)
            if m.group(4):
                dst_start = int(m.group(4), 16)
                for idx, code in enumerate(range(start, end + 1)):
                    mapping[code.to_bytes(s_len, "big")] = chr(dst_start + idx)
            elif m.group(5):
                for idx, h in enumerate(re.findall(r"<([0-9A-Fa-f]+)>", m.group(5))):
                    mapping[(start + idx).to_bytes(s_len, "big")] = bytes.fromhex(h).decode(
                        "utf-16-be", errors="replace"
                    )
    return mapping


def _decode_glyph_bytes(raw_bytes: bytes, cmap: dict[bytes, str] | None) -> str:
    if cmap is None:
        return raw_bytes.decode("cp1252", errors="replace")
    has_2byte = any(len(k) == 2 for k in cmap)
    has_1byte = any(len(k) == 1 for k in cmap)
    out: list[str] = []
    i, n = 0, len(raw_bytes)
    while i < n:
        if has_2byte and i + 1 < n and raw_bytes[i : i + 2] in cmap:
            out.append(cmap[raw_bytes[i : i + 2]])
            i += 2
        elif has_1byte and raw_bytes[i : i + 1] in cmap:
            ch = cmap[raw_bytes[i : i + 1]]
            if ch != "\x00":
                out.append(ch)
            i += 1
        else:
            out.append(chr(raw_bytes[i]))
            i += 1
    return "".join(out)


def _extract_stream_text(stream_bytes: bytes, font_cmaps: dict[str, dict[bytes, str]]) -> str:
    out_parts: list[str] = []
    cur_font: str | None = None
    stack: list[tuple[str, Any]] = []
    i, n = 0, len(stream_bytes)

    def read_literal(pos: int) -> tuple[bytes, int]:
        depth, j, buf = 1, pos + 1, bytearray()
        while j < n and depth > 0:
            c = stream_bytes[j]
            if c == 0x5C and j + 1 < n:
                buf.append(c)
                buf.append(stream_bytes[j + 1])
                j += 2
                continue
            if c == 0x28:
                depth += 1
                buf.append(c)
            elif c == 0x29:
                depth -= 1
                if depth > 0:
                    buf.append(c)
            else:
                buf.append(c)
            j += 1
        return _unescape_pdf_literal(bytes(buf)), j

    while i < n:
        c = stream_bytes[i]
        if c in (0x20, 0x09, 0x0A, 0x0D, 0x0C, 0x00):
            i += 1
            continue
        if c == 0x25:
            while i < n and stream_bytes[i] not in (0x0A, 0x0D):
                i += 1
            continue
        if c == 0x28:
            val, i = read_literal(i)
            stack.append(("str", val))
            continue
        if c == 0x3C:
            if i + 1 < n and stream_bytes[i + 1] == 0x3C:
                i += 2
                continue
            j = stream_bytes.find(b">", i + 1)
            if j == -1:
                break
            hx = re.sub(rb"\s+", b"", stream_bytes[i + 1 : j])
            if len(hx) % 2 == 1:
                hx += b"0"
            try:
                stack.append(("str", bytes.fromhex(hx.decode("ascii"))))
            except Exception:  # noqa: BLE001
                stack.append(("str", b""))
            i = j + 1
            continue
        if c == 0x3E and i + 1 < n and stream_bytes[i + 1] == 0x3E:
            i += 2
            continue
        if c == 0x5B:
            i += 1
            arr: list[bytes] = []
            while i < n:
                cc = stream_bytes[i]
                if cc == 0x5D:
                    i += 1
                    break
                if cc == 0x28:
                    val, i = read_literal(i)
                    arr.append(val)
                elif cc == 0x3C:
                    j = stream_bytes.find(b">", i + 1)
                    if j == -1:
                        break
                    hx = re.sub(rb"\s+", b"", stream_bytes[i + 1 : j])
                    if len(hx) % 2 == 1:
                        hx += b"0"
                    try:
                        arr.append(bytes.fromhex(hx.decode("ascii")))
                    except Exception:  # noqa: BLE001
                        pass
                    i = j + 1
                else:
                    i += 1
            stack.append(("array", arr))
            continue
        if c == 0x2F:
            j = i + 1
            while j < n and stream_bytes[j] not in b" \t\r\n\f()<>[]{}/%":
                j += 1
            stack.append(("name", stream_bytes[i + 1 : j].decode("latin1")))
            i = j
            continue
        j = i
        while j < n and stream_bytes[j] not in b" \t\r\n\f()<>[]{}/%":
            j += 1
        tok, i = stream_bytes[i:j], j
        if tok == b"Tf":
            for kind, val in reversed(stack):
                if kind == "name":
                    cur_font = val
                    break
            stack.clear()
        elif tok in (b"Tj", b"'", b'"'):
            for kind, val in reversed(stack):
                if kind == "str":
                    out_parts.append(_decode_glyph_bytes(val, font_cmaps.get(cur_font or "")))
                    out_parts.append(" ")
                    break
            stack.clear()
        elif tok == b"TJ":
            for kind, val in reversed(stack):
                if kind == "array":
                    out_parts.append(
                        "".join(_decode_glyph_bytes(b, font_cmaps.get(cur_font or "")) for b in val)
                    )
                    out_parts.append(" ")
                    break
            stack.clear()
        elif tok in (b"T*", b"ET", b"Td", b"TD", b"Tm"):
            out_parts.append("\n")
            stack.clear()
        elif re.match(rb"^[A-Za-z*]+$", tok):
            stack.clear()
        else:
            stack.append(("other", tok))
    return "".join(out_parts)


def inspect_pdf(path: str | Path) -> dict[str, Any]:
    """Decode PDF pages, MediaBoxes, /Info metadata, BaseFonts, and content stream text."""
    with open(path, "rb") as fh:
        raw = fh.read()
    objs = {int(num): body for num, body in re.findall(rb"(\d+)\s+0\s+obj\b(.*?)endobj", raw, re.S)}
    pages = len(re.findall(rb"/Type\s*/Page\b", raw))
    mediaboxes = [m.decode("latin1").strip() for m in re.findall(rb"/MediaBox\s*\[\s*([^\]]+)\]", raw)]

    info: dict[str, str] = {}
    info_m = re.search(rb"/Info\s+(\d+)\s+0\s+R", raw)
    info_body = objs.get(int(info_m.group(1))) if info_m else None
    if info_body:
        for key in (b"Title", b"Author", b"Subject", b"Creator", b"Producer"):
            km = re.search(rb"/" + key + rb"\s*(\(|<)", info_body)
            if not km:
                continue
            delim = km.group(1)
            if delim == b"<":
                j = info_body.find(b">", km.end())
                if j != -1:
                    info[key.decode()] = _decode_pdf_doc_string(info_body[km.end() : j], is_hex=True)
            else:
                depth, j, buf = 1, km.end(), bytearray()
                while j < len(info_body) and depth > 0:
                    c = info_body[j]
                    if c == 0x5C and j + 1 < len(info_body):
                        buf.append(c)
                        buf.append(info_body[j + 1])
                        j += 2
                        continue
                    if c == 0x28:
                        depth += 1
                        buf.append(c)
                    elif c == 0x29:
                        depth -= 1
                        if depth > 0:
                            buf.append(c)
                    else:
                        buf.append(c)
                    j += 1
                info[key.decode()] = _decode_pdf_doc_string(bytes(buf), is_hex=False)

    font_cmaps: dict[str, dict[bytes, str]] = {}
    obj_to_cmap: dict[int, dict[bytes, str]] = {}
    base_fonts: set[str] = set()
    for num, body in objs.items():
        if b"/Type /Font" in body or (b"/Subtype /TrueType" in body and b"/BaseFont" in body):
            bf = re.search(rb"/BaseFont\s*/([^\s/<>\[\]]+)", body)
            if bf:
                base_fonts.add(bf.group(1).decode("latin1"))
        tu = re.search(rb"/ToUnicode\s+(\d+)\s+0\s+R", body)
        if tu:
            tu_obj = objs.get(int(tu.group(1)), b"")
            sm = re.search(rb"stream\r?\n(.*?)\r?\n?endstream", tu_obj, re.S)
            if sm:
                cmap = _parse_tounicode_cmap(_decode_stream_bytes(tu_obj.split(b"stream", 1)[0], sm.group(1)))
                obj_to_cmap[num] = cmap
                nm = re.search(rb"/Name\s*/([^\s/<>\[\]]+)", body)
                if nm:
                    font_cmaps[nm.group(1).decode("latin1")] = cmap

    for _num, body in objs.items():
        if b"stream" not in body:
            for alias, ref in re.findall(rb"/([A-Za-z0-9_+.-]+)\s+(\d+)\s+0\s+R", body):
                if int(ref) in obj_to_cmap:
                    font_cmaps[alias.decode("latin1")] = obj_to_cmap[int(ref)]

    page_texts: list[str] = []
    for _num, body in objs.items():
        if re.search(rb"/Type\s*/Page\b", body):
            refs = re.findall(rb"/Contents\s+(\d+)\s+0\s+R", body)
            if not refs:
                arr_m = re.search(rb"/Contents\s*\[([^\]]+)\]", body)
                if arr_m:
                    refs = re.findall(rb"(\d+)\s+0\s+R", arr_m.group(1))
            chunks: list[str] = []
            for r in refs:
                sobj = objs.get(int(r), b"")
                sm = re.search(rb"stream\r?\n(.*?)\r?\n?endstream", sobj, re.S)
                if sm:
                    dec = _decode_stream_bytes(sobj.split(b"stream", 1)[0], sm.group(1))
                    chunks.append(_extract_stream_text(dec, font_cmaps))
            page_texts.append("\n".join(chunks))

    return {
        "pages": pages,
        "mediaboxes": mediaboxes,
        "info": info,
        "base_fonts": sorted(base_fonts),
        "has_dejavu": any("DejaVuSans" in f for f in base_fonts),
        "text": "\n".join(page_texts),
    }


# ---------------------------------------------------------------------------
# Vite Preview Server Context Manager & Playwright Offline Sandbox Isolation
# ---------------------------------------------------------------------------

def pick_free_port() -> int:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.bind(("127.0.0.1", 0))
        return int(sock.getsockname()[1])


class VitePreviewServer:
    """Context manager running `bun x vite preview` with guaranteed process-group teardown."""

    def __init__(self, port: int | None = None, startup_timeout: float = 20.0) -> None:
        self.port = port if port is not None else pick_free_port()
        self.startup_timeout = startup_timeout
        self.base_url = f"http://127.0.0.1:{self.port}"
        self._proc: subprocess.Popen[str] | None = None

    def __enter__(self) -> "VitePreviewServer":
        dist_index = REPO_ROOT / "dist" / "index.html"
        if not dist_index.exists():
            raise RuntimeError(
                f"Cannot start Vite preview: {dist_index} does not exist. Run `bun run build` first."
            )
        cmd = [
            BUN_BIN,
            "x",
            "vite",
            "preview",
            "--port",
            str(self.port),
            "--host",
            "127.0.0.1",
            "--strictPort",
        ]
        self._proc = subprocess.Popen(
            cmd,
            cwd=str(REPO_ROOT),
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            text=True,
            start_new_session=True,
        )
        deadline = time.monotonic() + self.startup_timeout
        last_err: str | None = None
        while time.monotonic() < deadline:
            if self._proc.poll() is not None:
                out, err = self._proc.communicate(timeout=2)
                raise RuntimeError(
                    f"Vite preview exited prematurely (rc={self._proc.returncode}): {(err or out).strip()[:600]}"
                )
            try:
                with urllib.request.urlopen(self.base_url + "/", timeout=1.0) as resp:
                    if resp.status == 200:
                        return self
            except (urllib.error.URLError, OSError) as exc:
                last_err = str(exc)
            time.sleep(0.2)

        self.__exit__(None, None, None)
        raise RuntimeError(
            f"Vite preview on {self.base_url} did not become ready within {self.startup_timeout}s ({last_err})"
        )

    def __exit__(self, exc_type: Any, exc: Any, tb: Any) -> None:
        proc = self._proc
        self._proc = None
        if proc is None:
            return
        try:
            if proc.poll() is None:
                try:
                    os.killpg(os.getpgid(proc.pid), signal.SIGTERM)
                except ProcessLookupError:
                    pass
                try:
                    proc.wait(timeout=5)
                except subprocess.TimeoutExpired:
                    try:
                        os.killpg(os.getpgid(proc.pid), signal.SIGKILL)
                    except ProcessLookupError:
                        pass
                    proc.wait(timeout=3)
        finally:
            if proc.stdout:
                proc.stdout.close()
            if proc.stderr:
                proc.stderr.close()


_TRANSPARENT_GIF = (
    b"GIF89a\x01\x00\x01\x00\x80\x00\x00\x00\x00\x00\xff\xff\xff"
    b"!\xf9\x04\x01\x00\x00\x00\x00,\x00\x00\x00\x00\x01\x00\x01"
    b"\x00\x00\x02\x02D\x01\x00;"
)


def is_expected_firestore_offline_error(text: str) -> bool:
    """Narrowly match ONLY the expected Firestore offline SDK console error in sandbox."""
    return (
        "@firebase/firestore: Firestore (" in text
        and "Could not reach Cloud Firestore backend" in text
        and "FirebaseError: [code=unavailable]" in text
    )


def setup_offline_routes(target: Any, catalog_payload: dict[str, Any]) -> None:
    """Intercept /api/catalog with live repo packs and neutralize sandbox-blocked external hosts."""
    catalog_bytes = json.dumps(catalog_payload, ensure_ascii=False).encode("utf-8")
    target.route(
        "**/api/catalog",
        lambda route: route.fulfill(status=200, content_type="application/json", body=catalog_bytes),
    )
    target.route(
        "https://fonts.googleapis.com/**",
        lambda route: route.fulfill(status=200, content_type="text/css", body=""),
    )
    target.route(
        "https://fonts.gstatic.com/**",
        lambda route: route.fulfill(status=200, content_type="font/woff2", body=b""),
    )
    target.route(
        "https://www.google.com/images/cleardot.gif*",
        lambda route: route.fulfill(status=200, content_type="image/gif", body=_TRANSPARENT_GIF),
    )
    target.route(
        "https://firestore.googleapis.com/**",
        lambda route: route.fulfill(status=200, content_type="text/plain", body=""),
    )


class RuntimeErrorTracker:
    """Attach to Playwright pages to catch every real runtime, console, or same-origin HTTP failure."""

    def __init__(self, base_url: str) -> None:
        self.base_url = base_url.rstrip("/")
        self.page_errors: list[str] = []
        self.console_errors: list[str] = []
        self.http_errors: list[str] = []
        self.request_failures: list[str] = []

    def attach(self, page: Any, label: str) -> None:
        def on_pageerror(err: Any) -> None:
            self.page_errors.append(f"[{label}] {err}")

        def on_console(msg: Any) -> None:
            if msg.type == "error":
                txt = msg.text or ""
                if not is_expected_firestore_offline_error(txt):
                    self.console_errors.append(f"[{label}] {txt}")

        def on_response(resp: Any) -> None:
            url = resp.url or ""
            if url.startswith(self.base_url) and resp.status >= 400:
                self.http_errors.append(f"[{label}] HTTP {resp.status} {url}")

        def on_requestfailed(req: Any) -> None:
            url = req.url or ""
            if url.startswith(self.base_url):
                failure = getattr(req, "failure", None) or "requestfailed"
                # Headless Chromium aborts <iframe src="/materials/*.pdf"> plugin handoff with net::ERR_ABORTED
                # even when the server returns HTTP 200 (HTTP 4xx/5xx is still caught by on_response & page.request.get).
                if (
                    failure == "net::ERR_ABORTED"
                    and getattr(req, "resource_type", "") == "document"
                    and url.lower().endswith(".pdf")
                ):
                    return
                self.request_failures.append(f"[{label}] {failure} {url}")

        page.on("pageerror", on_pageerror)
        page.on("console", on_console)
        page.on("response", on_response)
        page.on("requestfailed", on_requestfailed)

    @property
    def total_errors(self) -> int:
        return (
            len(self.page_errors)
            + len(self.console_errors)
            + len(self.http_errors)
            + len(self.request_failures)
        )

    def summary(self) -> str:
        parts: list[str] = []
        if self.page_errors:
            parts.append(f"pageerrors({len(self.page_errors)}): " + "; ".join(self.page_errors[:5]))
        if self.console_errors:
            parts.append(
                f"console.errors({len(self.console_errors)}): " + "; ".join(self.console_errors[:5])
            )
        if self.http_errors:
            parts.append(f"http>=400({len(self.http_errors)}): " + "; ".join(self.http_errors[:5]))
        if self.request_failures:
            parts.append(
                f"requestfailed({len(self.request_failures)}): " + "; ".join(self.request_failures[:5])
            )
        return " | ".join(parts) if parts else "0 pageerror, 0 unexpected console.error, 0 same-origin HTTP>=400"
