# Milestone 1 Briefing — STEM Courses (Cálculo I & Química Orgánica)

- **Sub-orchestrator:** `sub_orch_m1` (Conversation ID: `a5caa89e01d7eec22a4960dc9ceafd5c`)
- **Parent Conversation ID:** `97824d642f77538ab3752378cc72afa0`
- **State Folder:** `/home/antigravity/.agents/teamwork/sub_orch_m1`
- **Status:** ITERATION 1 — Worker Phase (`m1_worker_r1` dispatched)

## Exclusive Write Ownership
1. `/home/antigravity/src/courses/calculo1Course.ts` (`CALCULO_1_COURSE`, prefix `calc1`, `courseName: 'Cálculo I'`)
2. `/home/antigravity/src/courses/quimicaOrganicaCourse.ts` (`QUIMICA_ORGANICA_COURSE`, prefix `qo`, `courseName: 'Química Orgánica'`)

No other source files (including `src/progressiveCourses.ts`) may be modified by M1.

## Completed Phases
- **Round 1 Explorers:** Completed & verified!
  - `m1_explorer_calc1_r1/handoff.md`: 100% Python-verified 8-module Cálculo I blueprint (`calc1-m1..8`, `calc1-m2` limits/continuity, `calc1-m7` optimization/curves, exact `[4,4,4,4]`+`[2,2,2,2]` keys, 0 banned terms).
  - `m1_explorer_qo_r1/handoff.md`: 100% Python-verified 8-module Química Orgánica blueprint (`qo-m1..8`, `qo-m3` functional groups, `qo-m6` polarity/formulations/biomolecule bridge, exact `[4,4,4,4]`+`[2,2,2,2]` keys, 0 banned terms).

## Current Phase
- **Iteration 1 — Worker (`m1_worker_r1`):** Authoring `src/courses/calculo1Course.ts` and `src/courses/quimicaOrganicaCourse.ts` to exact 1.º Semestre gold-benchmark depth (~950–1,150 lines each) and running TypeScript + Bun structural/MCQ/banned-term verification.
