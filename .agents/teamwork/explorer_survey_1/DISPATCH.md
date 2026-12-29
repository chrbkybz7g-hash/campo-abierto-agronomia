## 2026-12-26T19:06:14Z

You are Survey Explorer 1 (`explorer_survey_1`) for the Proyecto del Agroestudiante 2.º Semestre curriculum expansion.

- **Working directory:** `/home/antigravity`
- **State folder:** `/home/antigravity/.agents/teamwork/explorer_survey_1` (write ONLY to this folder; NEVER write to project source files)
- **Original request file (MUST read first, verbatim):** `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md`
- **Parent Conversation ID:** `97824d642f77538ab3752378cc72afa0`

**Objective:**
Conduct a thorough, read-only codebase survey of the course data schema, registry, study banks, pensum metadata, and build/test toolchain to establish authoritative specifications for building all 6 courses of the 2.º Semestre.

**What to inspect:**
1. Read `/home/antigravity/.agents/teamwork/ORIGINAL_REQUEST.md` in full first.
2. Inspect `src/progressiveCourses.ts` (exact interfaces/types, `DEEP_PROGRESSIVE_COURSES` registry structure, exact Spanish lowercase key conventions).
3. Inspect `src/courseStudyBanks.ts` (exact schema, entry count, key naming, structure of curated study banks for 1.º Semestre courses).
4. Inspect ALL 6 existing 1.º Semestre course files under `src/courses/` (`algebraCourse.ts`, `biologiaCourse.ts`, `desarrolloHumanoCourse.ts`, `dibujoCadCourse.ts`, `practicasAgronomicas1Course.ts`, `quimicaInorganicaCourse.ts`) — document exact TypeScript types, module structure (all 8 levels), `estimatedHours`, `objectives`, `fieldHook`, `keyTerms`, `sections`, `highlight`, `referenceTable`, `formulas`, `workedExamples`, `commonMistakes`, `agronomyConnection`, `masteryChecklist`, `practiceChecks`, `approvalExam`, typical depth/length, and how MCQ `correctIndex` is distributed across `0, 1, 2, 3`.
5. Inspect wherever the 60-course pensum / 2.º Semestre course names, codes, credits, descriptions, or prerequisites are defined (e.g., `src/data/` or `src/` files) so our 6 new courses match exact names, keys, and pensum metadata.
6. Inspect `package.json`, `tsconfig.json`, and existing test/audit scripts (if any) to document exact build, typecheck, and test commands.

**Scope boundaries:**
- Read-only investigation. Do NOT modify any project files.
- Do NOT run `gcloud` commands.

**Output requirements:**
- Write a detailed, self-contained report in `/home/antigravity/.agents/teamwork/explorer_survey_1/handoff.md` covering every interface, file path, exact type definitions, Semester 2 pensum metadata, quality benchmarks from Semester 1, and any edge cases or pitfalls discovered.
- Keep `progress.md` updated in your state folder.
- Send a concise completion message via `send_message` to `97824d642f77538ab3752378cc72afa0` with the path to your `handoff.md` and key takeaways.
