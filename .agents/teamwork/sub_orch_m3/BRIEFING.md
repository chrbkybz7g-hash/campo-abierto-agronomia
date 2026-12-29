# Milestone 3 Briefing — Applied & Communication Courses

- **Milestone:** M3 (`sub_orch_m3`)
- **Courses Owned (Exclusive):**
  1. `/home/antigravity/src/courses/comunicacionCientificaCourse.ts` (`COMUNICACION_CIENTIFICA_COURSE`, prefix `com`, key `'comunicación científica'`)
  2. `/home/antigravity/src/courses/practicasAgronomicas2Course.ts` (`PRACTICAS_AGRONOMICAS_2_COURSE`, prefix `pa2`, key `'prácticas agronómicas ii'`)
- **Parent Conversation ID:** `97824d642f77538ab3752378cc72afa0`
- **Current Phase:** Iteration 1 — Step 2B.b (Worker `m3_worker_r1` implementing both M3 course files)
- **Explorer Handoffs Completed:**
  - `/home/antigravity/.agents/teamwork/m3_explorer_com/handoff.md`
  - `/home/antigravity/.agents/teamwork/m3_explorer_pa2/handoff.md`
  - `/home/antigravity/.agents/teamwork/m3_explorer_schema/handoff.md`
- **Hard Boundaries:**
  - Do NOT touch `src/progressiveCourses.ts`, `src/courseStudyBanks.ts`, `src/components/*`, or any M1/M2/M4/M5/E2E files.
  - Zero banned terms (`UMG`, `Mariano Gálvez`, `Mariano Galvez`, `Flashcards`, `Flashka`).
  - Exact MCQ `correctIndex` balance per course: `practiceChecks` `[4, 4, 4, 4]`, `approvalExam` `[2, 2, 2, 2]`, total `[6, 6, 6, 6]`.
  - No `gcloud` commands.
