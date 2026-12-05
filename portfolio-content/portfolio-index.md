# Portfolio index — Yassen Taha Hussainy Elnasher

Evidence-based inventory behind `src/content/projects/*.ts`. **Name, authoritative:** Yassen Taha Hussainy Elnasher · Software Engineer & AI Developer · STEM Gharbiya, Egypt · Grade 11 · expected graduation 2028.

## How this inventory was built — and what could not be verified

| Source | Result |
|---|---|
| `D:\YASEZ_HOME\…` local folders, `PROJECT_PORTFOLIO_INDEX.md`, OpenClip folder | **Not reachable from the build environment** (it has no access to the D: drive). No local source, screenshots, Bio Brown photos, Lamenta folder or uncommitted changes were read. |
| GitHub profile and 16 repositories | Read unauthenticated: committed READMEs, file trees, committed screenshots. All 16 listed repos answered without login on build day. |
| Uncommitted changes (PERN, ResearchForge) | Not read, not described, not touched. |

Everything below therefore comes from **committed README text and committed images** only. Gaps are listed per project and rendered on each case study as "Evidence still needed" (toggle with `profile.showEvidenceGaps`).

## ⚠ Items that need your decision

1. **Repository visibility.** You reported only ECHOES as public, but on build day *all* repositories on the profile were listed as Public and their READMEs/images were downloadable without logging in. Links are therefore shown as public. If any repo is meant to be private, set `repo.visibility = "private"` in `src/content/projects/*.ts` (the UI then shows "Private repository — on request" and never links it). **Please check this before publishing.**
2. **Team vs. solo.** ECHOES' and PERN's READMEs are written as team projects ("we"; PERN contains contributor photos). Your exact contribution is marked *to be confirmed*.
3. **OpenClip authorship.** Its README is branded "AIONIX" and states a founder age. The portfolio does not repeat that; confirm how you want authorship described.
4. **Inferred statuses.** Where a README gives no status, the status is inferred and marked `*` (`statusConfirmed: false`).
5. **Unlisted repository.** The profile also shows a Minecraft-server "always online" bot repository that is not in your 17-entry inventory. It is **not** included.
6. **Missing personal facts** (left as visible, dashed placeholders): academic activities, competitions, personal interests, fuller future-ambitions text, club role, approved email.

## Project inventory

Status key: ✅ confirmed by README · ＊inferred.

| # | Project | Category | Status | Evidence used | Screens | Repo | Main gaps |
|---|---|---|---|---|---|---|---|
| 01 | AI Commerce Platform | Platforms & Automation | In development ＊ | README: multi-tenant Next.js monorepo, typed agent tools, Arabic-first, 26-step MVP | none | public | screenshots, test results, real-world use |
| 02 | CiteLab | Education Tools | Completed — actively improving ✅ | README: 7 sections, APA 7, evidence chain; committed screenshots | 3 | public | classroom evidence |
| 03 | DENK DEUTSCH | Education Tools | Paused ✅ | README: HTML learning pages + motion-graphics film | none | public | lesson structure, screenshots, club role |
| 04 | Sea Sentry AI | Environment & Monitoring | In development ✅ | README: FastAPI + YOLOv8n + tracking + rules + React; limitations | none | public | screenshots, accuracy/test evidence, local-folder mapping (`eydo ai` vs `sea sentry ai`) |
| 05 | Fantasy Premier League Analyzer | — | **Not yet in portfolio** | Its README was not fetched (the repo was not in the public list on build day). | — | — | add once inspected |
| 06 | STEM Journal Practice | Education Tools | Needs confirmation ＊ | README: rubric engine, 16 questions, 47 tests | none | public | screenshots, student feedback |
| 07 | Mechanics Point Score | Productivity & Mgmt | In development ✅ | README: Next.js 16 + Drizzle + reports | none | public | audience, features beyond README |
| 08 | OcuScan | Mobile & Games | In development ＊ | README: Flutter, quality gate, 12 analyzers, safety language tests | none | public | screenshots, status |
| 09 | DRAA | Mobile & Games | In development ＊ | README: Godot 4, v0.1 playable slice, headless tests | none | public | gameplay media |
| 10 | Life OS | Productivity & Mgmt | Needs confirmation ＊ | README: Electron + SQLite, 12 sections, 23 unit tests + UI tests; committed screenshots | 3 | public | status |
| 11 | ECHOES | Education Tools | In development ＊ | README: R3F solar system, 10 spacecraft, sourced missions; live site; committed screenshots | 4 | public | contribution, status; histories divergent — repo untouched |
| 12 | Capstone Hub | Productivity & Mgmt | In development ✅ | README only | none | public | features from source, tests |
| 13 | STEM Research Assistant | AI & Research | In development ＊ | README: hybrid RAG, provenance, measured v0.1→v0.2 on 25 cases | none | public | screenshots |
| 14 | Titanic Survival Prediction | Data Science | Completed ＊ | README: leakage-free CV, features, model table; committed figures | 2 | public | final tuned score |
| 15 | ResearchForge | AI & Research | In development ＊ | README: claim/evidence pipeline, verifier | none | public | evaluation numbers, screenshots |
| 16 | PERN | Environment & Monitoring | In development ＊ | README: 5-service Docker stack, MQTT, virtual sensors, RBAC | none | public | dashboard screenshots; Python/FastAPI/Redis not seen in README; **no scientific validation claimed** |
| 17 | OpenClip | AI & Research | In development ＊ | README: yt-dlp → captions → LLM → layout/speaker → FFmpeg 9:16; committed screenshot | 1 | public | tests, measured results, authorship wording |
| + | Lamenta | Platforms & Automation | Needs confirmation | Name only. Folder reported empty. Not renamed. | none | — | everything |
| + | Bio Brown (Cauli-Sense → MycoShield 2.0 → Bio Brown) | Physical STEM | In progress | Brief only | none | — | prototype photos, materials, method, observations |
| + | Food Shelf-Life Estimation (ISEF concept) | Physical STEM | Concept only | Brief only | none | — | ISEF document, any experiment |
| ✕ | New folder, notepad | — | Excluded | unidentified / third-party clone | — | — | — |

Seven featured projects (editable in `featuredSlugs`): ECHOES, PERN, ResearchForge, OpenClip, Sea Sentry AI, OcuScan, Life OS — chosen for architectural substance and README evidence. CiteLab and STEM Research Assistant have the strongest documented evidence (screenshots; measured retrieval gains) and are easy to swap in.

## Corrections to the earlier index

- Name corrected everywhere to *Yassen Taha Hussainy Elnasher*.
- PERN and Sea Sentry AI are separate projects; ResearchForge and STEM Research Assistant are separate projects.
- Biography, Lamenta source, Bio Brown evidence and most screenshots were **re-assessed and remain open** (see gaps).

## Notable verified facts (all from committed READMEs)

- STEM Research Assistant, 25-case project evaluation: Recall 0.50 → Recall@5 0.96; Precision 0.113 → 0.52; Citation Accuracy 0.50 → 1.00; MRR 0.836; NDCG@5 0.874. Small, self-authored set — stated as such.
- Titanic: 891 training rows (38.38% survived); untuned Gradient Boosting CV accuracy 0.8406 ± 0.0139.
- STEM Journal Practice: 47 backend tests (reported passing). Life OS: 23 unit tests + SQLite integration suite + Playwright desktop UI test.
