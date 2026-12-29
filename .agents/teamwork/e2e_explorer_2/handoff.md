# E2E Explorer 2 (`e2e_explorer_2`) — Handoff Report

**Scope:** Read-only investigation of static-inspection, TypeScript/ESM importability, ReportLab `DejaVuSans` PDF decoding, `python-pptx` validation, backend pack-merge semantics, and surgical banned-term boundaries for Tiers 1, 2, and 3 of the 2.º Semestre E2E suite.

---

## 1. Bun/Node TypeScript & ESM Importability + AST Extraction

### 1.1 Empirical Import Verification
All core frontend TypeScript registries and diagram helper functions import cleanly in `/usr/local/bun/bin/bun -e` with **zero React/DOM errors** (verified exit code `0`):

```bash
/usr/local/bun/bin/bun -e "
import { DEEP_PROGRESSIVE_COURSES } from './src/progressiveCourses.ts';
import { COURSE_STUDY_BANKS } from './src/courseStudyBanks.ts';
import { pickDiagramId } from './src/components/AgronomyDiagram.tsx';
console.log('DEEP_PROGRESSIVE_COURSES keys:', Object.keys(DEEP_PROGRESSIVE_COURSES));
console.log('COURSE_STUDY_BANKS keys:', Object.keys(COURSE_STUDY_BANKS));
console.log('pickDiagramId test:', pickDiagramId('Cálculo I', 'Ciencias Básicas'));
"
```
**Actual output (baseline before M4):**
- `DEEP_PROGRESSIVE_COURSES keys`: 6 S1 keys (`álgebra superior`, `biología general`, `desarrollo humano y profesional`, `dibujo asistido por computadora para agronomía`, `prácticas agronómicas i`, `química inorgánica`).
- `COURSE_STUDY_BANKS keys`: 10 keys (already includes `'cálculo i'` at `src/courseStudyBanks.ts:114-205`, which currently has `correctIndex` distribution `[0, 2, 1, 2]` — unbalanced! M4 must update it in place to `[1, 1, 1, 1]`).
- `pickDiagramId('Cálculo I', 'Ciencias Básicas')` → `'calculus_curves'`.
- **Important:** `package.json:5` declares `"type": "module"`, so Node (`node -e`) natively ESM-imports `seed-data.js`, `course-curriculum-pack.js`, `stem-sciences-pack.js`, `media-enrichment.js`, and `real-documents-pack.js`.

### 1.2 Deterministic AST Extraction for Non-Exported Symbols (`modDiagramMap`, `DiagramId`, `DIAGRAM_META`, Rendered Branches)
Neither `modDiagramMap` (`src/components/PensumExplorer.tsx:677-686`) nor `DIAGRAM_META` (`src/components/AgronomyDiagram.tsx:209-270`) is exported:
- `src/components/PensumExplorer.tsx:676-694`: `modDiagramMap` is an inline `const modDiagramMap: Record<string, ReturnType<typeof pickDiagramId>> = { ... }` inside an IIFE JSX expression.
- `src/components/AgronomyDiagram.tsx:4-19`: `export type DiagramId = ...` (15 baseline union members; will become 24 after M4 adds 9 S2 diagrams).
- `src/components/AgronomyDiagram.tsx:209-270`: non-exported `const DIAGRAM_META: Record<DiagramId, { title: string; caption: string }>`.
- `src/components/AgronomyDiagram.tsx:282-820`: JSX conditional branches `{diagramId === '<id>' && (<svg ...>)}`.

Because `typescript@^5.7.3` is installed in `node_modules` (`package.json:26`), Tier 2 Bun scripts can use `import ts from 'typescript'` to parse all four structures **100% deterministically with zero brittle regexes** (empirically verified exit code `0`):

```ts
import ts from 'typescript';
import fs from 'node:fs';

// 1) Extract modDiagramMap from src/components/PensumExplorer.tsx
function parseModDiagramMap(filePath: string): Record<string, string> {
  const src = fs.readFileSync(filePath, 'utf8');
  const sf = ts.createSourceFile('PensumExplorer.tsx', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const found: Record<string, string> = {};
  function visit(node: ts.Node) {
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === 'modDiagramMap' &&
      node.initializer &&
      ts.isObjectLiteralExpression(node.initializer)
    ) {
      for (const prop of node.initializer.properties) {
        if (ts.isPropertyAssignment(prop)) {
          const key = ts.isStringLiteral(prop.name) || ts.isIdentifier(prop.name) ? prop.name.text : prop.name.getText(sf);
          const val = ts.isStringLiteral(prop.initializer) ? prop.initializer.text : prop.initializer.getText(sf);
          found[key] = val;
        }
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return found;
}

// 2) Extract DiagramId union, DIAGRAM_META keys, and rendered `diagramId === '...'` branches from AgronomyDiagram.tsx
function parseAgronomyDiagrams(filePath: string) {
  const src = fs.readFileSync(filePath, 'utf8');
  const sf = ts.createSourceFile('AgronomyDiagram.tsx', src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  const diagramIds: string[] = [];
  const metaKeys: string[] = [];
  const renderedBranches: string[] = [];
  function visit(node: ts.Node) {
    if (ts.isTypeAliasDeclaration(node) && node.name.text === 'DiagramId' && ts.isUnionTypeNode(node.type)) {
      for (const t of node.type.types) {
        if (ts.isLiteralTypeNode(t) && ts.isStringLiteral(t.literal)) diagramIds.push(t.literal.text);
      }
    }
    if (
      ts.isVariableDeclaration(node) &&
      ts.isIdentifier(node.name) &&
      node.name.text === 'DIAGRAM_META' &&
      node.initializer &&
      ts.isObjectLiteralExpression(node.initializer)
    ) {
      for (const prop of node.initializer.properties) {
        if (ts.isPropertyAssignment(prop)) {
          metaKeys.push(ts.isStringLiteral(prop.name) || ts.isIdentifier(prop.name) ? prop.name.text : prop.name.getText(sf));
        }
      }
    }
    if (
      ts.isBinaryExpression(node) &&
      node.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken &&
      ts.isIdentifier(node.left) &&
      node.left.text === 'diagramId' &&
      ts.isStringLiteral(node.right)
    ) {
      renderedBranches.push(node.right.text);
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return { diagramIds, metaKeys, renderedBranches };
}
```
**Baseline AST output verified:**
- `modDiagramMap` (8 baseline S1 entries): `alg-m7`, `alg-m8`, `bio-m4`, `dhp-m4`, `cad-m2`, `pa1-m2`, `pa1-m6`, `qi-m6`.
- `DiagramId` union (15), `DIAGRAM_META` keys (15), and rendered `diagramId === '...'` branches (15) — exact 1-to-1 bijection!
- Note also: in `PensumExplorer.tsx:597`, `background: linear-gradient(135deg, ${activeDeepModule.accentHue}14 0%, #fffdf8 70%)` appends `14` directly, so Tier 2 MUST assert `/^#[0-9a-fA-F]{6}$/.test(mod.accentHue)`.

### 1.3 Canonical Tier 1 Build & Syntax Commands (`package.json:6-11`, `PROJECT.md:155`)
```bash
/usr/local/bun/bin/bun run typecheck
/usr/local/bun/bin/bun run build
node --check server.js
node --check course-curriculum-pack.js
node --check stem-sciences-pack.js
node --check media-enrichment.js
```
Note: `vite build` copies `public/materials/*` into `dist/materials/*`. Tier 2/3 should verify both `public/materials/` and (after build) `dist/materials/` parity.

---

## 2. ReportLab `DejaVuSans` PDF Encoding & Stream Decompression (CRITICAL FINDINGS)

### 2.1 Environment Tooling Check
- Installed Python libraries: `reportlab 5.1.3`, `python-pptx 1.0.2`.
- Installed DejaVu fonts: `/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf` (`exists=True`) and `/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf` (`exists=True`).
- External PDF CLI/Python libraries (`pdftotext`, `pdfinfo`, `mutool`, `qpdf`, `pypdf`, `PyPDF2`, `pdfplumber`, `fitz`, `pdfminer`): **NONE installed**. Therefore Tier 2 **MUST** use a pure-Python stdlib (`base64`, `re`, `zlib`) PDF extractor.

### 2.2 Four Critical Empirical Findings from `/tmp/probe_pdf_enc/` Probe (Probe Directory Deleted)
1. **Two-Stage Content Stream Filter (`/Filter [ /ASCII85Decode /FlateDecode ]`):**
   - ReportLab encodes page content streams with **BOTH** `ASCII85Decode` AND `FlateDecode` in order (`Obj 15: << /Filter [ /ASCII85Decode /FlateDecode ] /Length 390 >>`).
   - Calling `zlib.decompress()` directly on the stream raises `Error -3 while decompressing data: incorrect header check` and silently skips all page text!
   - You MUST apply filters sequentially in declared order: `base64.a85decode(cleaned, adobe=True)` first, then `zlib.decompress()`.
   - In contrast, `/ToUnicode` CMap streams use single-stage `/Filter [ /FlateDecode ]`.

2. **Raw-Byte Scanning Causes BOTH False Positives AND False Negatives:**
   - **False Positive verified:** `public/materials/stem-qi-formulario.pdf` contains the raw substring `EuMG*03<*+BWb1o7` inside ASCII85-encoded compressed bytes, yet has **ZERO** `UMG` occurrences in decoded page text or `/Info` metadata!
   - **False Negative verified:** `public/materials/cur-c02-comunicacion.pdf` has **ZERO** raw `UMG` bytes in the file, yet properly decoding `Obj 10` (`ASCII85Decode` → `FlateDecode`) reveals:
     - `FACULTAD DE AGRONOM\315A UMG`
     - `Proyecto del Agroestudiante UMG`
     - `https://agroestudiante-umg.cloud.run`
   - **Rule:** NEVER scan raw PDF bytes for banned terms; ALWAYS decode `/Info` metadata + all page `/Contents` streams.

3. **ReportLab `TTFont('DejaVuSans')` Custom Subset Encoding + `/ToUnicode` CMap:**
   - ReportLab embeds `DejaVuSans` / `DejaVuSans-Bold` as TrueType subsets (`/Name /F3+0`, `/Subtype /TrueType`, `/BaseFont /AAAAAA+DejaVuSans`, `/FirstChar 0`, `/LastChar 196`, `/ToUnicode 8 0 R`).
   - Standard ASCII glyphs (`0x20..0x7F`) map 1:1 in the CMap (`<6D> <006D>`), **but non-ASCII Spanish accents & math symbols are dynamically remapped to low/high byte slots** (`\001`, `\002`, ..., `\200`, ...).
   - **Exact probe stream excerpt (`Obj 15`):**
     ```
     BT 1 0 0 1 0 13 Tm /F3+0 11 Tf 12 TL (Token de prueba prohibido: UMG y Mariano G\002lvez y Flashcards y Flashka \(con) Tj T* (par\017ntesis\)) Tj T* ET
     ```
     Here `Mariano Gálvez` is encoded as `Mariano G\002lvez`, where `\002` maps via `Obj 8` (`/ToUnicode` CMap) `<02> <00E1>` → `á`! Without parsing `/ToUnicode` (`beginbfchar` / `beginbfrange`) and tracking active font via `/F3+0 <size> Tf`, accented terms like **`Mariano Gálvez` will NEVER match**!
   - Fonts exceeding 256 glyphs spill into `/F3+1`, `/F3+2`, etc., each with its own `/ToUnicode` CMap.

4. **Legacy WinAnsi PDFs & `/Info` Metadata Encoding:**
   - Legacy PDFs (`res-doc-muestreo-plagas.pdf`, `cur-c02-comunicacion.pdf`, `cur-pa1-manual.pdf`, `stem-qi-formulario.pdf`) use Type 1 `Helvetica` with `/Encoding /WinAnsiEncoding` (`cp1252`, e.g., `\315` → `Í`) and no `/ToUnicode` stream — fallback decoding via `cp1252` recovers exact Spanish text.
   - ReportLab `/Info` metadata strings use PDFDocEncoding octal escapes (`\272` → `º`, `\267` → `·`, `\204` → `—`, `\341` → `á`, `\351` → `é`, `\355` → `í`) or UTF-16BE BOM (`\xfe\xff` / `<FEFF...>`).
   - Legacy S1/S2 PDFs also have `/Subject (\(unspecified\))` and `/Creator (\(unspecified\))`, whereas `PROJECT.md:149` requires all 6 new S2 PDFs to set explicit clean `author="Proyecto del Agroestudiante"`, `title`, `subject`, `creator="Proyecto del Agroestudiante"` with ZERO `(anonymous)` or `(unspecified)`.

### 2.3 Battle-Tested Pure-Python PDF Inspector (Copy-Paste Ready for Tier 2)
Empirically verified against BOTH a 4-page `DejaVuSans` probe PDF (extracting `Página 1: ÁÉÍÓÚ ñ Ñ 2.º Semestre — Cálculo I Fórmulas: lim(x → 2), f(x) ≤ 10, g(x) ≥ 0, ∞, √(b² − 4ac), Δy/Δx, ∫ f(x) dx` and catching all 5 banned tokens `['umg', 'mariano gálvez', 'mariano galvez', 'flashcards', 'flashka']`) AND all 4 existing repo PDFs (`res-doc-muestreo-plagas.pdf` → `['umg']`, `cur-c02-comunicacion.pdf` → `['umg']`, `cur-pa1-manual.pdf` → `[]`, `stem-qi-formulario.pdf` → `[]` with zero false positives!):

```python
import base64, re, zlib

_PDFDOC_SPECIAL = {
    0x80: '\u2022', 0x81: '\u2020', 0x82: '\u2021', 0x83: '\u2026',
    0x84: '\u2014', 0x85: '\u2013', 0x86: '\u0192', 0x87: '\u2044',
    0x88: '\u2039', 0x89: '\u203a', 0x8a: '\u2212', 0x8b: '\u2030',
    0x8c: '\u201e', 0x8d: '\u201c', 0x8e: '\u201d', 0x8f: '\u2018',
    0x90: '\u2019', 0x91: '\u201a', 0x92: '\u2122', 0x93: '\ufb01',
    0x94: '\ufb02', 0x95: '\u0141', 0x96: '\u0152', 0x97: '\u0160',
    0x98: '\u0178', 0x99: '\u017d', 0x9a: '\u0131', 0x9b: '\u0142',
    0x9c: '\u0153', 0x9d: '\u0161', 0x9e: '\u017e', 0xa0: '\u20ac',
}

def _decode_stream_bytes(header: bytes, data: bytes) -> bytes:
    out = data
    for f in re.findall(rb'/([A-Za-z0-9]+Decode)\b', header):
        if f == b'ASCII85Decode':
            cleaned = re.sub(rb'\s+', b'', out)
            if not cleaned.endswith(b'~>'):
                cleaned += b'~>'
            out = base64.a85decode(cleaned, adobe=True)
        elif f == b'FlateDecode':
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
                out.append(nxt); i += 2
            elif nxt == 0x0D:
                i += 3 if (i + 2 < n and raw_bytes[i + 2] == 0x0A) else 2
            elif nxt == 0x0A:
                i += 2
            elif 0x30 <= nxt <= 0x37:
                j = i + 1
                while j < min(n, i + 4) and 0x30 <= raw_bytes[j] <= 0x37:
                    j += 1
                out.append(int(raw_bytes[i + 1:j], 8) & 0xFF); i = j
            else:
                out.append(nxt); i += 2
        else:
            out.append(b); i += 1
    return bytes(out)

def _decode_pdf_doc_string(raw_bytes: bytes, is_hex: bool = False) -> str:
    b = bytes.fromhex(re.sub(rb'\s+', b'', raw_bytes).decode('ascii')) if is_hex else _unescape_pdf_literal(raw_bytes)
    if b.startswith(b'\xfe\xff'):
        return b[2:].decode('utf-16-be', errors='replace')
    return ''.join(_PDFDOC_SPECIAL.get(byte, chr(byte)) for byte in b)

def _parse_tounicode_cmap(cmap_bytes: bytes) -> dict:
    text = cmap_bytes.decode('latin1', errors='replace')
    mapping = {}
    for blk in re.findall(r'beginbfchar(.*?)endbfchar', text, re.S):
        for src_hex, dst_hex in re.findall(r'<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>', blk):
            mapping[bytes.fromhex(src_hex)] = bytes.fromhex(dst_hex).decode('utf-16-be', errors='replace')
    for blk in re.findall(r'beginbfrange(.*?)endbfrange', text, re.S):
        for m in re.finditer(r'<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*(<([0-9A-Fa-f]+)>|\[([^\]]+)\])', blk):
            s_hex, e_hex = m.group(1), m.group(2)
            s_len = len(s_hex) // 2
            start, end = int(s_hex, 16), int(e_hex, 16)
            if m.group(4):
                dst_start = int(m.group(4), 16)
                for idx, code in enumerate(range(start, end + 1)):
                    mapping[code.to_bytes(s_len, 'big')] = chr(dst_start + idx)
            elif m.group(5):
                for idx, h in enumerate(re.findall(r'<([0-9A-Fa-f]+)>', m.group(5))):
                    mapping[(start + idx).to_bytes(s_len, 'big')] = bytes.fromhex(h).decode('utf-16-be', errors='replace')
    return mapping

def _decode_glyph_bytes(raw_bytes: bytes, cmap: dict | None) -> str:
    if cmap is None:
        return raw_bytes.decode('cp1252', errors='replace')
    has_2byte = any(len(k) == 2 for k in cmap)
    has_1byte = any(len(k) == 1 for k in cmap)
    out, i, n = [], 0, len(raw_bytes)
    while i < n:
        if has_2byte and i + 1 < n and raw_bytes[i:i+2] in cmap:
            out.append(cmap[raw_bytes[i:i+2]]); i += 2
        elif has_1byte and raw_bytes[i:i+1] in cmap:
            ch = cmap[raw_bytes[i:i+1]]
            if ch != '\x00': out.append(ch)
            i += 1
        else:
            out.append(chr(raw_bytes[i])); i += 1
    return ''.join(out)

def _extract_stream_text(stream_bytes: bytes, font_cmaps: dict) -> str:
    out_parts, cur_font, stack, i, n = [], None, [], 0, len(stream_bytes)
    def read_literal(pos):
        depth, j, buf = 1, pos + 1, bytearray()
        while j < n and depth > 0:
            c = stream_bytes[j]
            if c == 0x5C and j + 1 < n:
                buf.append(c); buf.append(stream_bytes[j + 1]); j += 2; continue
            if c == 0x28: depth += 1; buf.append(c)
            elif c == 0x29:
                depth -= 1
                if depth > 0: buf.append(c)
            else: buf.append(c)
            j += 1
        return _unescape_pdf_literal(bytes(buf)), j
    while i < n:
        c = stream_bytes[i]
        if c in (0x20, 0x09, 0x0A, 0x0D, 0x0C, 0x00): i += 1; continue
        if c == 0x25:
            while i < n and stream_bytes[i] not in (0x0A, 0x0D): i += 1
            continue
        if c == 0x28:
            val, i = read_literal(i); stack.append(('str', val)); continue
        if c == 0x3C:
            if i + 1 < n and stream_bytes[i + 1] == 0x3C: i += 2; continue
            j = stream_bytes.find(b'>', i + 1)
            if j == -1: break
            hx = re.sub(rb'\s+', b'', stream_bytes[i + 1:j])
            if len(hx) % 2 == 1: hx += b'0'
            try: stack.append(('str', bytes.fromhex(hx.decode('ascii'))))
            except Exception: stack.append(('str', b''))
            i = j + 1; continue
        if c == 0x3E and i + 1 < n and stream_bytes[i + 1] == 0x3E: i += 2; continue
        if c == 0x5B:
            i += 1; arr = []
            while i < n:
                cc = stream_bytes[i]
                if cc == 0x5D: i += 1; break
                if cc == 0x28: val, i = read_literal(i); arr.append(val)
                elif cc == 0x3C:
                    j = stream_bytes.find(b'>', i + 1)
                    if j == -1: break
                    hx = re.sub(rb'\s+', b'', stream_bytes[i + 1:j])
                    if len(hx) % 2 == 1: hx += b'0'
                    try: arr.append(bytes.fromhex(hx.decode('ascii')))
                    except Exception: pass
                    i = j + 1
                else: i += 1
            stack.append(('array', arr)); continue
        if c == 0x2F:
            j = i + 1
            while j < n and stream_bytes[j] not in b' \t\r\n\f()<>[]{}/%': j += 1
            stack.append(('name', stream_bytes[i + 1:j].decode('latin1'))); i = j; continue
        j = i
        while j < n and stream_bytes[j] not in b' \t\r\n\f()<>[]{}/%': j += 1
        tok, i = stream_bytes[i:j], j
        if tok == b'Tf':
            for kind, val in reversed(stack):
                if kind == 'name': cur_font = val; break
            stack.clear()
        elif tok in (b'Tj', b"'", b'"'):
            for kind, val in reversed(stack):
                if kind == 'str':
                    out_parts.append(_decode_glyph_bytes(val, font_cmaps.get(cur_font))); out_parts.append(' '); break
            stack.clear()
        elif tok == b'TJ':
            for kind, val in reversed(stack):
                if kind == 'array':
                    out_parts.append(''.join(_decode_glyph_bytes(b, font_cmaps.get(cur_font)) for b in val)); out_parts.append(' '); break
            stack.clear()
        elif tok in (b'T*', b'ET', b'Td', b'TD', b'Tm'):
            out_parts.append('\n'); stack.clear()
        elif re.match(rb'^[A-Za-z*]+$', tok):
            stack.clear()
        else:
            stack.append(('other', tok))
    return ''.join(out_parts)

def inspect_pdf(path: str) -> dict:
    raw = open(path, 'rb').read()
    objs = {int(num): body for num, body in re.findall(rb'(\d+)\s+0\s+obj\b(.*?)endobj', raw, re.S)}
    pages = len(re.findall(rb'/Type\s*/Page\b', raw))
    mediaboxes = [m.decode('latin1').strip() for m in re.findall(rb'/MediaBox\s*\[\s*([^\]]+)\]', raw)]

    # /Info dict (handles both (...) literal and <...> hex strings)
    info = {}
    info_m = re.search(rb'/Info\s+(\d+)\s+0\s+R', raw)
    info_body = objs.get(int(info_m.group(1))) if info_m else None
    if info_body:
        for key in (b'Title', b'Author', b'Subject', b'Creator', b'Producer'):
            km = re.search(rb'/' + key + rb'\s*(\(|<)', info_body)
            if not km: continue
            delim = km.group(1)
            if delim == b'<':
                j = info_body.find(b'>', km.end())
                if j != -1: info[key.decode()] = _decode_pdf_doc_string(info_body[km.end():j], is_hex=True)
            else:
                depth, j, buf = 1, km.end(), bytearray()
                while j < len(info_body) and depth > 0:
                    c = info_body[j]
                    if c == 0x5C and j + 1 < len(info_body):
                        buf.append(c); buf.append(info_body[j + 1]); j += 2; continue
                    if c == 0x28: depth += 1; buf.append(c)
                    elif c == 0x29:
                        depth -= 1
                        if depth > 0: buf.append(c)
                    else: buf.append(c)
                    j += 1
                info[key.decode()] = _decode_pdf_doc_string(bytes(buf), is_hex=False)

    # Font BaseFonts + /ToUnicode CMaps (both direct /Name and /Font resource alias dicts)
    font_cmaps, obj_to_cmap, base_fonts = {}, {}, set()
    for num, body in objs.items():
        if b'/Type /Font' in body or (b'/Subtype /TrueType' in body and b'/BaseFont' in body):
            bf = re.search(rb'/BaseFont\s*/([^\s/<>\[\]]+)', body)
            if bf: base_fonts.add(bf.group(1).decode('latin1'))
        tu = re.search(rb'/ToUnicode\s+(\d+)\s+0\s+R', body)
        if tu:
            tu_obj = objs.get(int(tu.group(1)), b'')
            sm = re.search(rb'stream\r?\n(.*?)\r?\n?endstream', tu_obj, re.S)
            if sm:
                cmap = _parse_tounicode_cmap(_decode_stream_bytes(tu_obj.split(b'stream', 1)[0], sm.group(1)))
                obj_to_cmap[num] = cmap
                nm = re.search(rb'/Name\s*/([^\s/<>\[\]]+)', body)
                if nm: font_cmaps[nm.group(1).decode('latin1')] = cmap
    for num, body in objs.items():
        if b'stream' not in body:
            for alias, ref in re.findall(rb'/([A-Za-z0-9_+.-]+)\s+(\d+)\s+0\s+R', body):
                if int(ref) in obj_to_cmap:
                    font_cmaps[alias.decode('latin1')] = obj_to_cmap[int(ref)]

    # Page /Contents streams
    page_texts = []
    for num, body in objs.items():
        if re.search(rb'/Type\s*/Page\b', body):
            refs = re.findall(rb'/Contents\s+(\d+)\s+0\s+R', body)
            if not refs:
                arr_m = re.search(rb'/Contents\s*\[([^\]]+)\]', body)
                if arr_m: refs = re.findall(rb'(\d+)\s+0\s+R', arr_m.group(1))
            chunks = []
            for r in refs:
                sobj = objs.get(int(r), b'')
                sm = re.search(rb'stream\r?\n(.*?)\r?\n?endstream', sobj, re.S)
                if sm:
                    dec = _decode_stream_bytes(sobj.split(b'stream', 1)[0], sm.group(1))
                    chunks.append(_extract_stream_text(dec, font_cmaps))
            page_texts.append('\n'.join(chunks))

    return {
        'pages': pages,
        'mediaboxes': mediaboxes,
        'info': info,
        'base_fonts': sorted(base_fonts),
        'has_dejavu': any('DejaVuSans' in f for f in base_fonts),
        'text': '\n'.join(page_texts),
    }
```

---

## 3. PPTX Inspection (`python-pptx`) & Exact Backend Pack Merge Semantics

### 3.1 Exact `server.js` Pack Merge Logic (`server.js:18-30`)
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
- **Baseline count:** `139` merged resources, `0` duplicate IDs (`11` baseline S2 resources).
- **Critical Override Trap:** If `VERIFIED_MEDIA_URLS` in `media-enrichment.js` still contains `'cur-c02-anatomia'` (line 15), `'cur-c02-quimica-org'` (line 16), or `'cur-c02-comunicacion'` (line 30), `server.js:25-28` **silently overwrites** the updated `resourceUrl` with the stale `https://agroestudiante-umg.cloud.run/materials/...` URL — which for `cur-c02-quimica-org` would point to the deleted `cur-c02-quimica-org.pptx` instead of `/materials/stem-qo-presentacion.pptx`!
  - **Tier 2 MUST assert:** NONE of `'cur-c02-anatomia'`, `'cur-c02-quimica-org'`, `'cur-c02-comunicacion'` appear in `VERIFIED_MEDIA_URLS`.
  - **Tier 2 MUST assert:** Zero duplicate IDs across all 5 merged packs (especially ensuring `cur-c02-quimica-org` was removed from `course-curriculum-pack.js` when moved to `stem-sciences-pack.js`).
  - **Tier 2 MUST assert:** Stale `public/materials/cur-c02-quimica-org.pptx` does NOT exist on disk.
- **Subtlety on `res-doc-muestreo-plagas`:**
  - Defined in `seed-data.js:470-500` (`cycle: 2`, `courseName: 'Entomología General'`, `resourceUrl: ''`).
  - Its URL comes from `media-enrichment.js:29` (`'res-doc-muestreo-plagas': 'https://agroestudiante-umg.cloud.run/materials/res-doc-muestreo-plagas.pdf'`).
  - `src/App.tsx:67-73` (`resolveMaterialHref`) strips `'https://agroestudiante-umg.cloud.run'` so it resolves to `'/materials/res-doc-muestreo-plagas.pdf'`, which matches `App.tsx:1178` (`isLocalPdf`).
  - Per `PROJECT.md:32,144`, M5 regenerates `public/materials/res-doc-muestreo-plagas.pdf` clean (zero UMG inside PDF text/metadata), while `media-enrichment.js:29` is NOT required to be removed (if removed without setting `resourceUrl` in `seed-data.js`, the PDF link would break!). Therefore Tier 2 should check that `resolveMaterialHref(merged['res-doc-muestreo-plagas'].resourceUrl) === '/materials/res-doc-muestreo-plagas.pdf'` AND that the PDF file `public/materials/res-doc-muestreo-plagas.pdf` is clean, rather than forbidding `media-enrichment.js:29`.

### 3.2 Exact 12 Flagship S2 Pack Entries Contract (`PROJECT.md:139-149`)
Every one of these 12 merged entries MUST have `published: true`, `cycle: 2`, exact `courseName`, relative `resourceUrl` starting with `/materials/` (NO `agroestudiante-umg.cloud.run`), matching file on disk in `public/materials/` (and `dist/materials/` after build), `title.length <= 140`, `summary.length <= 320`, `body.length <= 8000`:

| ID | Expected Pack Source | `resourceType` | Exact `resourceUrl` | Required Title Marker |
|---|---|---|---|---|
| `cur-c02-anatomia` | `course-curriculum-pack.js` | `presentacion` | `/materials/cur-c02-anatomia.pptx` | `(10 Diapositivas)` |
| `cur-ana-manual` | `course-curriculum-pack.js` | `documento` | `/materials/cur-ana-manual.pdf` | `(4 páginas)` |
| `stem-calc1-presentacion` | `stem-sciences-pack.js` | `presentacion` | `/materials/stem-calc1-presentacion.pptx` | `(10 Diapositivas)` |
| `stem-calc1-formulario` | `stem-sciences-pack.js` | `documento` | `/materials/stem-calc1-formulario.pdf` | `(4 páginas)` |
| `cur-com-presentacion` | `course-curriculum-pack.js` | `presentacion` | `/materials/cur-com-presentacion.pptx` | `(10 Diapositivas)` |
| `cur-c02-comunicacion` | `course-curriculum-pack.js` | `documento` | `/materials/cur-c02-comunicacion.pdf` | `(4 páginas)` |
| `cur-ent-presentacion` | `course-curriculum-pack.js` | `presentacion` | `/materials/cur-ent-presentacion.pptx` | `(10 Diapositivas)` |
| `cur-ent-manual` | `course-curriculum-pack.js` | `documento` | `/materials/cur-ent-manual.pdf` | `(4 páginas)` |
| `cur-pa2-presentacion` | `course-curriculum-pack.js` | `presentacion` | `/materials/cur-pa2-presentacion.pptx` | `(10 Diapositivas)` |
| `cur-pa2-manual` | `course-curriculum-pack.js` | `documento` | `/materials/cur-pa2-manual.pdf` | `(4 páginas)` |
| `cur-c02-quimica-org` | `stem-sciences-pack.js` (moved!) | `presentacion` | `/materials/stem-qo-presentacion.pptx` | `(10 Diapositivas)` |
| `stem-qo-formulario` | `stem-sciences-pack.js` | `documento` | `/materials/stem-qo-formulario.pdf` | `(4 páginas)` |

### 3.3 `SlideDeckViewer.tsx` Exact Split Logic (`src/components/SlideDeckViewer.tsx:19-71`)
- `parseSlides(article)` builds:
  1. `slides[0]`: auto-generated Cover (`kind: 'cover'`)
  2. Content slides: splits `article.body.trim()` on `/(?=DIAPOSITIVA\s+\d+\s*[—–-])/i` (`SlideDeckViewer.tsx:32`), parsing first line via `/^DIAPOSITIVA\s+\d+\s*[—–-]\s*(.+)$/i` (`SlideDeckViewer.tsx:44`) and remaining lines as bullets (`SlideDeckViewer.tsx:46-49`).
  3. Last slide: auto-generated Closing (`kind: 'closing'`).
- **Exact parity invariant:** For `SlideDeckViewer` to render **10 interactive slides** matching `(10 Diapositivas)`, each S2 `presentacion` `body` MUST produce **exactly 8 blocks** numbered `DIAPOSITIVA 1` through `DIAPOSITIVA 8`, each with `>= 2` non-empty bullet lines (`1 cover + 8 content + 1 closing = 10`).

### 3.4 `python-pptx` Binary Validation Interface (`python-pptx 1.0.2`)
Verified on existing S1/S2 decks:
- Baseline legacy S2 decks (`cur-c02-anatomia.pptx`: 6 slides, `cur-c02-quimica-org.pptx`: 5 slides, `stem-calc1-presentacion.pptx`: 5 slides) all currently have `UMG` on slide 1 (`PROYECTO DEL AGROESTUDIANTE · UMG GUATEMALA`) and empty `core_properties`.
- New S2 flagship `.pptx` decks MUST satisfy:
  - `len(prs.slides) == 9` (Cover + 8 module slides)
  - `round(prs.slide_width.inches, 3) == 13.333` and `round(prs.slide_height.inches, 3) == 7.5` (16:9)
  - `prs.core_properties.author == 'Proyecto del Agroestudiante'`
  - Non-empty `prs.core_properties.title` and `prs.core_properties.subject` (zero banned terms)
  - Recursive shape text extraction (handling `shape.has_text_frame`, `shape.has_table`, AND `shape.shape_type == MSO_SHAPE_TYPE.GROUP` → recurse `shape.shapes`)
  - Slide 1 contains `'PROYECTO DEL AGROESTUDIANTE'` and `'2.º SEMESTRE'`
  - Slide 1 contains an embedded raster picture shape (`MSO_SHAPE_TYPE.PICTURE`, confirming cover JPG was embedded; all 6 cover JPGs verified present on disk in `public/images/curso-{anatomia,calculo,comunicacion,sanidad,hortalizas,ciencias}.jpg`)
  - Zero banned terms across all slides + notes (`slide.has_notes_slide`) + `core_properties`.

---

## 4. Surgical Banned-Term Sweep Boundaries (Zero False Positives)

Banned tokens (case-insensitive): `UMG`, `Mariano Gálvez`, `Mariano Galvez`, `Flashcards`, `Flashka`.

### 4.1 Complete Baseline Audit of Existing Matches (DO NOT Trigger False Positives!)
A full repo grep of `src/` and root `*.js` revealed ONLY these legacy occurrences — none of which are visible S2 UI text:
1. **Internal TypeScript types, state keys, CSS classes, & comments (unrelated legacy code):**
   - `src/types.ts:93` (`export interface FlashcardItem`)
   - `src/courseStudyBanks.ts:1,4` (`import type { FlashcardItem ... }`, `cards: FlashcardItem[]`)
   - `src/studyEngine.ts:1,4,514,540,555,632,634,635,724,762` (`AREA_FLASHCARDS`, `FlashcardItem`, comments)
   - `src/components/StudyStudio.tsx:24,50,59,83,88,89,184,186,219,259,322,328,362,378,526,528,529,554,555,583,592,600..623,868` (`mode === 'flashcards'`, `id="study-mode-flashcards"`, `.flashcard-*` CSS classes, comments)
   - `src/index.css:1819,1914..1987` (`.flashcard-*` CSS classes & comment)
   - `src/App.tsx:53,69,70,574,580` (`FlashcardItem`, legacy URL normalizer `resolveMaterialHref` checking `'https://agroestudiante-umg.cloud.run/materials/'`, comment)
2. **Legacy S1 and S3–S10 pack URLs (out of S2 scope):**
   - `course-curriculum-pack.js:369,434,554,619,719,784` (S1 entries)
   - `stem-sciences-pack.js:12,77,403,508,565,630,728,808,873` (S1/S3/S4 entries)
   - `media-enrichment.js:10-14,17-24,27-29,31-36` (S1/S3–S10 + `res-doc-muestreo-plagas` legacy URL override)

### 4.2 Exact Surgical Tier 2 / Tier 3 Banned-Term Targets (100% Zero-Tolerance)
1. **All 6 S2 course files (`src/courses/{anatomiaVegetal,calculo1,comunicacionCientifica,entomologiaGeneral,practicasAgronomicas2,quimicaOrganica}Course.ts`):** Scan BOTH raw file text AND imported `DEEP_PROGRESSIVE_COURSES[key]` JSON serialization.
2. **All 6 S2 `COURSE_STUDY_BANKS` entries (`src/courseStudyBanks.ts`):** Import `COURSE_STUDY_BANKS` in Bun and serialize ONLY the 6 S2 bank objects (`JSON.stringify(COURSE_STUDY_BANKS[key])`) — avoids false positive on line 1 `FlashcardItem` TS import!
3. **All 9 new S2 SVG diagrams (`src/components/AgronomyDiagram.tsx`):** Scan the 9 new `DIAGRAM_META` entries + rendered `<svg>` text content (via AST or Playwright `textContent`).
4. **All 12 S2 flagship pack entries + all other S2 pack entries:**
   - For the **12 flagship S2 entries**: scan EVERY field (`id`, `title`, `summary`, `body`, `solutionSteps`, `resourceUrl`, `authorName`) — ZERO `umg`/`mariano`/`flashcard`/`flashka` anywhere (including `resourceUrl`, which must be relative `/materials/...`).
   - For the remaining S2 pack entries (`cur-c02-calculo1`, `stem-calc1-openstax`, `stem-calc1-video`, `stem-qo-video`, `ext-icta-maiz-oriente`, `pdf-icta-picudo-frijol`, `res-doc-muestreo-plagas`): scan all visible content fields (`title`, `summary`, `body`, `solutionSteps`, `authorName`).
5. **All 6 S2 `.pptx` binaries:** All slides, tables, group shapes, notes, and `core_properties`.
6. **All 6 S2 `.pdf` manuals + regenerated `public/materials/res-doc-muestreo-plagas.pdf`:** Decoded page content streams (`ASCII85Decode` + `FlateDecode` + `/ToUnicode` CMap + `cp1252` fallback) AND decoded `/Info` metadata (also asserting zero `(anonymous)` / `(unspecified)` in the 6 flagship S2 PDFs).
7. **Tier 3/4 Playwright Visible UI Sweep:** Check `document.body.innerText` across all 6 S2 courses (all tabs, modules, StudyStudio, SlideDeckViewer) for all 5 banned tokens — zero false positives because `FlashcardItem`, `.flashcard-3d`, and `resolveMaterialHref` never appear in `innerText`!
