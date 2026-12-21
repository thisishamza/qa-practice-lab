# PROJECT_STATE.md — QA Practice Lab

> **Purpose:** This is the resumable source of truth for the project. Update this file in the same work turn whenever architecture, scope, implementation, tests, deployment, blockers, or next steps change. Never leave the update until a later turn.

## 1. Project snapshot

- **Working name:** QA Practice Lab (name is provisional).
- **Vision:** A public, safe, end-to-end practice environment where QA engineers can learn and exercise manual testing, UI automation, API testing, contract testing, asynchronous/microservice testing, database testing, performance testing, and bounded security testing.
- **Reference points:** Practice Software Testing and its bug-hunting mode are inspiration for the breadth and learning flow. Build an original product and original scenarios; do not copy their content, branding, or implementation.
- **Primary deployment target:** Cloudflare Pages + Pages Functions/Workers + D1, using free tiers initially.
- **Development assistant:** OpenCode with OpenRouter free models. AI is a developer productivity tool, not a runtime dependency for the lab.
- **Current status:** Phase 2 (app shell, learning tracks, scenario catalog, and guides) complete and verified. **The approved Phase 2.5 redesign is COMPLETE (M1–M8) and merged into `main` via PR #2 (https://github.com/thisishamza/qa-practice-lab/pull/2). Phase 3 (commerce practice app) is IMPLEMENTATION-COMPLETE, merged into `main` via PR #4, and DEPLOYED TO PRODUCTION (https://qa-practice-lab.pages.dev, Cloudflare Pages project `qa-practice-lab`, D1 `qa-practice-lab-db`; Phase 3 schema_version 9 at deploy, now 10 after Phase 4) on 2026-11-16 — see §11. P3-M9 (hardening, reset & Phase 3 exit audit — per-IP rate limits, bounded cleanup sweeps, local demo reset, exit audit doc) is complete; the deployment was performed with user approval and the smoke suite passed against production. Phase 4 has started: the plan is written and, on 2026-11-16, consolidated from eight milestones to exactly three and had its five planning decisions resolved: `docs/phase-4-learning-intelligence-plan.md` ("Phase 4 — Learning & Bug-Hunt Intelligence", milestones P4-M1 → P4-M2 → P4-M3). **P4-M1 WP1 (scenario curriculum enrichment) is implemented, reviewed, verified and committed as the branch baseline (`feat: complete phase 4 curriculum foundation`) on 2026-11-16 — see §11 and §14. P4-M1 WP2 (migration 0010 `db/migrations/0010_hunt_attempts.sql`, `schema_version` → 10, attempts/report persistence, `report:<iphash>` 30/min scoped limit) is implemented, reviewed, verified and committed on the branch (`feat: add phase 4 attempt and report persistence`, 2026-11-16) — see §11 and §14. P4-M1 WP3 (the deterministic §6.4 bug-report evaluator, `src/server/reportQuality.ts`, synchronous in the POST report path — score/feedback persisted, `hunt_attempts.best_quality_score` running max, sticky `discovered`, inside the same all-or-nothing D1 batch) is implemented, reviewed, verified and committed on the branch (`feat: evaluate phase 4 bug reports`, 2026-11-16) — see §11 and §14. **P4-M2 WP1 (the progressive-hint ladder and the server-controlled gated solution reveal: server-only registries `src/server/hints.ts` + `src/server/reveals.ts`, routes in `src/server/learning.ts` — `POST …/hints` (strict level validation, server-enforced ordering via `hint_mask`, idempotent, 409 `hint_level_locked` on skips), `GET …/reveal` (403 `reveal_locked` until the attempt is `submitted`/`revealed`) and `POST …/reveal` (explicit confirmed give-up; sets `revealed`, never awards discovery, idempotent, preserves submissions/best score/discovery)) is implemented, reviewed, verified and committed on the branch (`feat: add phase 4 hint and reveal backend`, 2026-11-16) — see §11 and §14. **P4-M2 WP2 (the structured bug-report experience: the report panel on both wired hunt panels replacing the old `BugReportExport` — labelled fields, persistent required/optional markers, blur inline validation, linked error summary with focus management, server submission via a new typed `submitReport` client, duplicate-in-flight guard, server 400 per-field errors, and the deterministic evaluation result view (score /100, verdict tag, per-check checklist, report-quality vs. finding-the-defect explainer, revise-&-resubmit); plus a markdown download generated from the submitted report and safe feedback only — 32/32 browser-probe checks pass against the production build on both themes at 375/768/1024/1440 px) is implemented, reviewed, verified and committed on the branch (`feat: add structured bug report evaluation UI`, 2026-11-16) — see §11 and §14.** **P4-M2 WP3 (the learner-facing hint/reveal/attempt-status surfaces — `src/components/ui/Modal.tsx` (WAI-modal), `src/features/practice/HintLadder.tsx` (three-level sequential disclosures, server-state restore on mount, single-flight guard, learner-safe error mapping), `src/features/practice/RevealPanel.tsx` (locked 403 state with zero content, give-up WAI-modal confirm dialog — cancel makes no request, confirm posts `{confirm:true}` — revealed view distinguishing give-up from report-submitted), `src/features/practice/AttemptStatusChip.tsx` (hunt-card lifecycle chips: Not started / In progress / Submitted · score / Solution viewed), pure `src/lib/hintReveal.ts` + `src/lib/attemptStatus.ts`, and the report→reveal in-place unlock wiring) is implemented, reviewed, verified and committed on the branch (`feat: add phase 4 hint and reveal UI`, 2026-11-16) — P4-M2 (WP1 + WP2 + WP3) is complete; see §11 and §14.** **P4-M3 WP1 (the progress API and the real `/progress` — `GET /api/v1/practice/progress` in `src/server/progress.ts` (owner-scoped aggregate: per-wired-hunt status/discovery/best score/hints/attempts/last submission, 10 newest submissions with score+verdict from the §6.4 bands, totals with pure status buckets and integer average over scored attempts, `persistence: session|customer` marker, no internal ids, discovery excluding revealed attempts, reads-only — no migration), `src/features/progress/ProgressDashboard.tsx` + the rewritten `src/pages/ProgressPage.tsx` (loading/error/empty/populated states, guest-vs-signed-in durability banners, discovery progress bar, per-hunt links, refresh + remount-refetch) and `src/lib/progressDates.ts`) is implemented, reviewed, verified and committed on the branch (`feat: add phase 4 progress dashboard`, 2026-11-16) — see §11 and §14.** **P4-M3 WP2 (scoring transparency & the recommended completion path — canonical learner-safe rubric `src/shared/evaluationRubric.ts` re-exported by the server evaluator, `src/features/evaluation/EvaluationTransparency.tsx` on `/about#evaluation` with a linked section on wired scenario pages, the `/practice` Recommended path upgraded with curriculum-sourced outcome lines and completion state from `GET /api/v1/practice/progress` (completion = a submitted report, i.e. `lastSubmittedAt !== null`; discovery shown separately, never score- or reveal-derived; progress-unavailable keeps the path usable with a retry) plus the About-page durability (guest 7-day TTL, non-transfer) and synthetic-environment explanations) is implemented, reviewed, verified and committed on the branch (`feat: add phase 4 learning transparency`, 2026-11-16) — see §11 and §14.** **P4-M3 WP3 (the Phase 4 exit audit & release readiness — `docs/phase-4-exit-audit.md`) is implemented, verified and committed on the branch on 2026-11-16: the full suite re-runs green (720/720), production build passes, client bundle leak scan clean, focused suites re-run (171/171), and the complete learner journey was exercised end-to-end in a browser over CDP (fresh guest: start hunt → ordered hints → skip refused 409 → refresh-persisted ladder → error summary focus → report → evaluation → reveal unlocked in-place → resubmission; give-up path grants zero discovery; signed-in banner flip; placeholders intact; themes × 4 widths, zero overflow; zero console errors) — 133/133 checks pass; all nine plan §13 exit criteria PASS.** (The release is complete and recorded in the entries above and in §11.)** **Release-hardening addendum (2026-11-16, explicit maintainer authorization for this release): an independent code review found and fixed seven verified issues (`5159b38` perf: route-level code splitting — index JS 538.57→370.33 kB, gzip 156.15→114.62 kB; `bcf76b5` fix: review hardening); all were covered by regression tests. The release is COMPLETE: PR #5 merged (`ac53fd0`), migration 0010 applied to production D1 (`schema_version` → 10) on 2026-11-16, the merged `main` was deployed to Cloudflare Pages (deployment `0b1cd31b`) and the production acceptance passed (health schemaVersion 10; full Phase 4 journey smoke 64/64; give-up grants no discovery; both themes × 4 widths; pre-unlock leak scan clean) — see §11.** **Phase 4 is MERGED (PR #5, merge commit `ac53fd0` — current `main`), DEPLOYED to production on 2026-11-16, and VERIFIED in production.** M9 (optional polish) is not started and only on request. **Phase 5 — API & Identity Testing Lab — is COMPLETE and RELEASED TO PRODUCTION on 2026-11-16** (`docs/phase-5-api-identity-plan.md`; `docs/phase-5-exit-audit.md`). **P5-M1 is merged (PR #6, `05f4870`), P5-M2 is merged (PR #7, merge commit `f7bf1c3`, 2026-11-16), and P5-M3 is merged (PR #8, merge commit `3ecfb41`, 2026-11-16).** The Phase 5 release was executed on explicit maintainer approval the same day: production D1 backed up (`wrangler d1 export` → `/tmp/opencode/qa-practice-lab-db-pre-0011.sql`), migration `0011_api_tokens.sql` applied (`schema_version` 10 → 11), the merged `main` deployed to Cloudflare Pages (deployment `aaa0e2a6-2f13-47e1-91b5-cac38c4d2765`, source `3ecfb41`), and the production acceptance passed (Chrome over CDP; see the release entry in §11 and `docs/phase-5-exit-audit.md` §14/§17) — **Phase 5 is live at https://qa-practice-lab.pages.dev**. The remaining maintainer actions are operational, not release work: The plan `docs/phase-5-api-identity-plan.md` was written 2026-11-16 and **approved the same day**: **exactly three implementation milestones (P5-M1 → P5-M2 → P5-M3), one complete milestone per focused OpenCode session** — no WP1/WP2/WP3 session boundaries; the §6 recommended implementation orders are ordered checklists inside each milestone; if model context/credits are insufficient, the session leaves a precise checkpoint and does not claim completion. **Approved decisions (plan §14):** synthetic practice API tokens ship in P5-M2 (`0011_api_tokens.sql`); distinct `401 token_expired`; token mint returns `201 Created`; API Reference and API Lab are **separate navigation entries**; schema validation is guide-only this phase; the two new catalogue scenarios (`api-token-replay`, `api-mass-assignment`) are approved; roadmap renumbering is NOT approved (proposed, not applied — downstream numbering unchanged); **no deployment as part of implementation** — deploy/push/merge/production D1 migration are separate, explicitly approved steps. Approved process: each milestone session reads PROJECT_STATE + the plan, verifies branch/HEAD/tree, inspects only relevant files, completes the whole milestone, runs focused tests + consolidated `npm run check` (+ `npm run build` for app-code milestones), fixes regressions, updates this file with exact outcomes, commits as one focused commit, and stops at the boundary. Token isolation (`src/server/apiTokens.ts`), AUTHN-001/RBAC-001/MASS-001 safety requirements and all §14 approved invariants are preserved verbatim. **Phase 5 P5-M1 (Foundations: OpenAPI contract, API reference & in-browser API Console) is implemented, verified and MERGED to `main` via PR #6** (https://github.com/thisishamza/qa-practice-lab/pull/6, merge commit `05f4870`, 2026-11-16; `feat: add phase 5 api foundations`, commit `758fb72`, branched from `main` @ `c6100a9`) — **not deployed**.** Delivered: hand-authored `public/openapi.json` (OpenAPI 3.1.0; 30 path keys / 34 operations covering every existing `/api/v1` route; maintenance sweep deliberately **documented with `x-internal: true`** and an operator-only description rather than omitted — every server route is documented; `/api/health` stays out of the contract as infrastructure; error-code vocabulary documented in `components.schemas.ErrorCode`; security schemes `practiceSessionCookie`/`customerCookie`) served as a static asset at `GET /openapi.json`; contract test `tests/data/openapi.test.ts` (document shape, 34-operation coverage in both directions, server-source registration cross-check, `$ref` integrity, error-code vocabulary in both directions, defect-id/evaluator leak lint — **14/14**); pure console logic `src/lib/api-lab.ts` + **29 unit tests**; `/api-reference` page (data-driven off the served contract; download button; 34 “Open in API Lab” deep links) and `/api-lab` same-origin console (external URLs/unsafe schemes refused **before any fetch** — verified in-browser; 64 KB cap on displayed and read bodies; history limited to the 10 most recent entries in component state, clearable, never persisted; copy body/curl; `{parameter}` placeholder hint); **two separate navigation entries** (API Reference, API Lab — separate in sidebar and mobile nav, approved §14); `api-catalog-pagination` flipped to `ready`/`runnable: true` (clean mode, no hunt) with a console launch action on its scenario page, an “Open in API Lab” link on wired scenario pages, and a console walkthrough added to `guide-api-request-response`; zero new server routes, zero migrations (`schema_version` stays 10), zero new dependencies. **Verification:** `npm run check` green (ESLint, typecheck ×3, **795/795 tests across 41 files**); `npm run build` passes; SSR markup tests for both pages **17/17**; full bug-hunt regression suite green; OpenAPI suite re-run **14/14**; client-bundle leak scan clean (0 defect ids including the P5-M2 placeholder ids); browser probe (system Chrome over raw CDP against the production build on ephemeral `wrangler pages dev`, fresh profile): **49/49 checks pass** — both themes × 375/768/1024/1440 px with zero horizontal overflow, exactly one h1 per page, zero unexpected console errors, external-URL send refused with zero network requests, live GET/POST round-trips verified, reduced-motion OK, mobile-nav entries confirmed. **Decisions recorded:** `/api/v1/admin/maintenance/sweep` included as `x-internal` (not omitted); `/api/health` excluded (infrastructure, not the versioned contract); cookie schemes named `practiceSessionCookie`/`customerCookie` (the plan's “cookieAuth” intent realized as two apiKey schemes — one name cannot bind two cookies); README and AGENTS.md untouched this milestone (as-built docs land in P5-M2/P5-M3). **Phase 5 is complete and released to production (PR #8, `3ecfb41`; deployment `aaa0e2a6`; D1 `schema_version` 11); Phase 6 is merged and deployed (PR #10 `eeded31`, 2026-11-17; D1 `schema_version` 12); Phase 7 is RELEASED TO PRODUCTION (2026-11-17; deployment `47680bf9-7290-4c8a-a5c9-25490dff7fc4`, source `8000b77`) and MERGED INTO `main` via PR #11 (https://github.com/thisishamza/qa-practice-lab/pull/11; merge commit `e21108a`, 2026-11-17).** Release baseline: production 2026-11-17, D1 `schema_version` **13**; Phase 6 merge chain `94cc7fa` (PR #9) → `eeded31` (PR #10); Phase 7 deployed from the reviewed source per the maintainer-approved release sequence (migration `0013` after verified pre-migration export; see `docs/phase-7-exit-audit.md` §23) — Phase 7 subsequently merged via PR #11 (`e21108a`); merged tree identical to reviewed head `04a6013`, application code unchanged from the deployed release source `8000b77`; production NOT redeployed at merge — see the Phase 6/Phase 7 snapshot bullets below and the §11 "Phase 7 merge complete" entry.
- **Phase 5 release (2026-11-16):** PR #8 merged (`3ecfb41`); production D1 migration `0011_api_tokens.sql` applied after a verified pre-migration export (`schema_version` 10 → 11); merged `main` deployed to Cloudflare Pages (deployment `aaa0e2a6-2f13-47e1-91b5-cac38c4d2765`, source `3ecfb41`); production acceptance passed (Chrome over CDP; bounded HTTP checks; token lifecycle verified; no shared production data mutated). See §11 "Phase 5 release complete" and `docs/phase-5-exit-audit.md` §14/§17.
- **Phase 6 — Database & SQL Testing Lab — is MERGED TO `main` and DEPLOYED TO PRODUCTION (2026-11-17):** M1 merged via PR #9 (`94cc7fa`); M2 merged via PR #10 (`eeded31`). Production D1 migration `0012_sql_lab_schema.sql` (zero DDL) applied 2026-11-17 after a verified pre-migration export (`/tmp/opencode/qa-practice-lab-db-pre-0012.sql`); production `schema_version` **12**; Pages deployment **`2c32a721-8374-46af-8a20-e560839f88b1`** (source `eeded31`; alias `https://qa-practice-lab.pages.dev`); production acceptance passed 2026-11-17 — see §11 (2026-11-17 release entry), §15 and `docs/phase-6-exit-audit.md`. 36 exercises (12/13/11) with result-based server evaluation (`POST /api/v1/sql/evaluate`), 13 SQL-QA scenario tags, 8 database bug hunts (`hunt-db-001`…`008`), `/database/exercises/:exerciseId`, a Database Testing section on `/progress`, 1106/1106 tests.
- **Phase 7 — Contract Testing Lab — is RELEASED TO PRODUCTION (2026-11-17) and MERGED INTO `main` (2026-11-17, PR #11):** the approved plan was implemented, corrected and maintainer-review-approved; the maintainer confirmed D-P7-8 (ACCEPT), F-C7 (ACCEPT WITH DISCLOSURE) and D-P7-1 (ACCEPT) and authorized the production release sequence. **Production D1 migration `0013` (zero DDL) applied 2026-11-17 after a verified pre-migration export** (`/tmp/opencode/backups/qa-practice-lab-db-pre-0013-2026-11-17T08-13-49Z.sql` — 57,655 B, SHA-256 `225c744464fb3426e291c35cb189a46c582e1ff6b2406c7ef24680b32c780730`; structure + all row counts verified); production `schema_version` **13**; Pages deployment **`47680bf9-7290-4c8a-a5c9-25490dff7fc4`** (project `qa-practice-lab`, production branch `main`, source commit **`8000b77`**; the production alias serves `index-KeIJVV6-.js`); production acceptance passed (health `schemaVersion` 13; all 15 core routes 200; OpenAPI 3.1.0 / 1.2.0 / exactly 42 operations / 27 ErrorCodes / four contract paths; validate/compare/verify/evaluate contract API accepted; both hunts 002/007 verified end-to-end via synthetic isolated sessions; browser matrix 40/40 across themes × 4 widths with zero overflow, zero unexpected console errors, zero exceptions; Phase 3–6 smoke passed; probe records cleaned up — see `docs/phase-7-exit-audit.md` §23). `npm run check` green on the release source (**1417/1417**, 70 files). Five routes lazy; validator absent from the eager entry (D-P7-8 accepted). Phase 8 must not be started. The `backup/unpublished-phase6-7-docs` branch must not be deleted, pushed or merged. **Merged (2026-11-17): PR #11 (https://github.com/thisishamza/qa-practice-lab/pull/11) → merge commit `e21108a` ("Merge pull request #11 from thisishamza/feat/phase-7-contract-testing-lab"), parents `eeded31` (previous `main`) and `04a6013` (reviewed head); `main == origin/main == `e21108a`; merged tree identical to `04a6013` (`git diff 04a6013..main` empty); application code (`src/`, `public/`, `db/`, `functions/`, `package.json`, `wrangler.jsonc`) unchanged from the deployed release source `8000b77` — delta documentation-only; migration `0013` remains ordered after `0012`; post-merge `npm run check` green (lint, typecheck ×3, **1417/1417** tests, 70 files) and `npm run build` clean (entry `index-KeIJVV6-.js`, 417.79 kB / gzip 127.74 kB — identical filename/size to the deployed entry). Production was NOT redeployed and NO migration was applied at merge time — the existing Phase 7 deployment remains authoritative.**
- **Phase 6 planning (2026-11-17):** the Phase 6 — Database & SQL Testing Lab — implementation plan is `docs/phase-6-database-testing-plan.md`. **Deployed** — production `schema_version` was 12; since advanced to **13** by the 2026-11-17 Phase 7 release.
- **Final development phase — Performance, Security & Microservices/Event-Driven Testing Lab — implemented and verified on branch `feat/performance-security-distributed-testing-lab` (created 2026-11-17 from `main` @ `8258b7e` after pushing the pending Phase 7 documentation commit with explicit authorization); NOT merged, pushed, PR'd, deployed or migrated in production.** Delivered: `/performance` (bounded same-origin load runner — VUs ≤ 8, duration ≤ 30 s, ramp ≤ 10 s, ≤ 150 requests/run, 5 s/request timeout, rps token-bucket guard, p50/p90/p95/p99 nearest-rank gated at n ≥ 20, Markdown report download, local-only history in localStorage; the runner cannot target any origin outside the allowlist), 12-exercise catalogue + three performance bug hunts (`hunt-perf-001..003`); `/security` (inert SQLi/XSS/CSRF/security-header demonstrations incl. a sandboxed iframe XSS render; 12-exercise catalogue + three security bug hunts `hunt-sec-001..003`); `/microservices` (deterministic D1-backed, session-scoped order-pipeline simulator — publish/process/retry with 1s→2s→4s→8s backoff/bounded attempts/duplicate delivery/idempotent consumers/dead-letter queue/replay/webhook delivery simulation/correlation ids/ordered trace/consistency audit; 12-exercise catalogue + three event bug hunts `hunt-event-001..003` gated by `isDefectActive`). Migration `0014_final_phase_lab.sql` (adds `events`, `service_state`, `webhook_deliveries` — session-scoped with `ON DELETE CASCADE`, `schema_version` 13 → **14**; applied to **local D1 only**). Learning integration reuses the Phase 4 engine unchanged (attempts, hints, reveals, reports, progress): the three labs have 36 scored exercises (12/12/12; selection rubric recall 70 / precision 30, pass ≥ 70, scored server-side via `POST /api/v1/labs/evaluate` + `src/server/labExercises.ts` answer keys + `src/server/labLearning.ts` hints/reveals), and hunt set now **34 hunts / 25 defects**. Navigation gains three entries (Performance, Security, Microservices) after Contract Testing; `/progress` gains three sections; three new guides added. OpenAPI **1.3.0 / 53 operations** (11 new operations: `labs/evaluate` + 10 microservices routes) with **zero new error codes**; `npm run check` green (**1473/1473, 74 files**), `npm run build` clean (entry `index-CLEs4WAj.js`, 448.33 kB / gzip 137.54 kB), browser acceptance green (Chrome over raw CDP: 40/40 render matrix across themes × 375/768/1024/1440 with zero overflow and zero console errors; simulator pipeline publish → paid → webhook delivered → consistency OK; exercise flow 100/100 through the real UI; PERF-001 hunt vs reset verified ~400 ms vs ~40 ms in-browser; reset verified; mobile nav confirmed). Migration fresh-install AND upgrade tests included (`migration-0014.test.ts`). No Phase 3–7 functionality regressed. Full as-built record in §17 and plan in `docs/final-phase-performance-security-distributed-testing-plan.md`. **Release discipline: no push/PR/merge/deploy/production migration without explicit maintainer authorization — none has been given; the Phase 7 production deployment remains authoritative.** **Update (2026-11-17): the maintainer opened, pushed and merged PR #12 (merge commit `e11f66e`); the merged tree is byte-identical to the reviewed branch (`3f80b70`); post-merge `npm run check` green 1477/1477; production was NOT redeployed — the release (export → apply 0014 → deploy → acceptance) still requires separate explicit authorization. See §18 and §19.** **RELEASED TO PRODUCTION (2026-11-17): the release was executed before this session began (push of the authorised documentation commit `981176a`, the pre-0014 export, migration `0014` applied to production D1, and Pages deployment `18db4007-3165-4cc1-a6e7-a0d26b1f8e81` from source `981176a`) and was independently verified and documented in this session — see §20. Production D1 `schema_version` **14**; production acceptance ran with one reproducible pre-existing defect found (`/api-reference` horizontal overflow at 375 px — `property-table` min-content width; pre-existing since Phase 5, recorded as **F10**, NOT fixed at the time — **fixed 2026-12-01, see §44**) and an incomplete browser matrix (local network blocked headless Chrome mid-run; Firefox/WebKit untested). **All planned feature phases are now complete; no additional feature phases are planned.**
- **R3 — Practice experience, progress dashboard & content consolidation — IMPLEMENTED, UNCOMMITTED, NOT DEPLOYED on `ui-ux-redesign` (2026-11-18).** Main priority: `/progress` rebuilt around a prioritised hierarchy — a single **Do this next** panel (fixed recommended-path order + own submissions; no second fetch; honest fixed-order-not-AI note; guest 7-day durability framing), a compact overview (existing tiles + derived submitted-exercises line + discovery bar now denominated on the 34 wired hunts, not all 130 attemptable targets), **six collapsible `<details>/<summary>` lab sections** (start expanded only with learner activity; honest per-area counts; page ~2.2–3.1k px vs ~12.3k px before) and a 10-newest submissions list with an honest no-full-history note. `/practice` is now a Bug Hunts landing: "Two modes, one shop" Clean vs Bug-hunt explainer + four-step hunt walkthrough before activation; hunts grouped by first-party surface (storefront/access/database/contract/performance/security/events) with live per-hunt status chips and a "N of 34 attempted · M submitted · D discovered" summary strip. `/scenarios` gains a "How to read this catalogue" callout (clean vs bug-hunt, READY meaning, quick URL links). `/about` gains an on-page anchor TOC, planned-vs-shipped labelling ("Planned — not shipped") and a scoring sub-nav; rubric copy preserved. No backend/API/scoring/migration/route changes; F10 remains excluded. `npm run check` **1504/1504**; `npm run build` clean (entry `index-HFmx9THp.js`, 458.13 kB / gzip 140.96 kB); browser probes **100/100** (guest no-progress, partial progress via a real local report submission, keyboard disclosure toggles, hunt start→report→reset, both themes × 1440/768/375/390, zero console errors, zero overflow). Full record in §25 and the route-inventory post-R3 addendum. **All work remains uncommitted on `ui-ux-redesign`; R4 was authorised and is now implemented — see §26.**
- **R4 — Visual Polish — IMPLEMENTED, UNCOMMITTED, NOT DEPLOYED on `ui-ux-redesign` (2026-11-18).** A coherent visual-language pass, no functional changes: two-surface grammar (raised = actions/inputs, sunken = results/reference/output, tinted = selected) formalized and applied (`.panel-sunken` on About/guide TOCs, code examples, rubric/verdict lists, `/about` panels, sunken dashed empty-state wells); dark/workspace `--surface-selected` retuned (`night-600` → `night-700`); structural mono labels raised from 12 px to 13 px weight 600 (`--text-kicker`), helper/error text to 0.875 rem; density variants (`[data-density="compact|cozy|spacious"]` consuming `--list-gap`/`--row-pad-y`/`--row-pad-x`; compact applied to `/progress` exercise lists, `/practice` hunt lists and the dashboard recommended row list, spacious to the guide article); icons normalised to the 16/20 px pair; one-solid-CTA-per-view audited and enforced (competing solids demoted to secondary); footer now `QA Practice Lab · v0.2.0` with a `Changelog & scoring` link; guest empty states on `/account`, `/account/orders` and `/account/orders/:reference` now state the 7-day durability window and no-migration rule; a stale `/about` sentence ("dashboard still shows labelled demo figures") removed as contradicted by Phase 4; lab-hub page titles get the 2.25 rem step via optional `PageHeader className`; eight invalid-id not-found detail branches gained a visually-hidden `<h1 className="sr-only">` (they previously rendered zero headings). No backend/API/D1/migration/scoring/hunt/route changes. `npm run check` **1504/1504**; `npm run build` clean (entry `index-BA9US9FO.js`, 458.20 kB / gzip 140.99 kB); headless-Chrome sweep over **35 routes × 4 widths × light/dark** — one h1 per page, zero unexpected console errors, zero overflow except the maintainer-accepted **F10 `/api-reference` 375 px overflow (excluded; not investigated)**; a final 72-render confirmation pass on the final build reproduced the same. Full record in §26 and the route-inventory post-R4 addendum. **All work remains uncommitted on `ui-ux-redesign`. F10 remains excluded and unfixed.** A post-R4 follow-up (2026-11-18, §27) then made the commerce-mode banner contextual to the Practice App surfaces and aligned the /practice mode-card copy — still uncommitted, behaviour unchanged.
- **R4 follow-up (mobile storefront) — the `/shop` grid defect and the 320 px shell overflow are fixed (2026-11-18, §28).** `repeat(auto-fill, minmax(0, 1fr))` had collapsed the grid into ~1 px tracks (cards ~50 px wide); ≤760 px is now one full-width column; the topbar keeps only the QA mark below 400 px. `npm run check` 1504/1504; build clean (`index-CRWZaeVp.js`, 458.41 kB / 141.10 kB gzip). Still uncommitted.
- **Final UI/UX audit closure verification (2026-11-18, §29).** All R1–R4 milestones, the post-R4 copy correction (§27) and the `/shop` mobile repair (§28) are confirmed implemented and re-verified in this session: **Firefox 155 (108 renders: 72 light across 24 routes × 3 widths + 36 dark across 12 routes × 3 widths) — 0 failures**; 200 % zoom reflow equivalents (CSS viewports 720×450 / 640×400; 72 renders, both themes) — 0 overflow, one h1; `prefers-reduced-motion: reduce` emulation — global override active (transitions forced to 0.01 ms, `scroll-behavior: auto`); keyboard probe — skip link first with a 2 px solid ring, every probed control carries a visible focus affordance (search uses its designed `:focus-within` box-shadow); programmatic landmark/label/heading probes across 19 routes — 1 banner/nav/main/contentinfo, 0 unlabeled controls, 0 heading skips, single h1, skip links present; staff-mode (Rowan Ellison) — Inventory appears under **Practice App** and `/admin/inventory` renders h1 "Inventory"; `/shop` re-measured at 320/375/390/760 px (light/dark) — one full-width column, `scrollWidth === innerWidth`, one h1. **WebKit/Safari could not be tested (Playwright WebKit aborts with a snap-core20 glibc `__libc_pthread_init` symbol conflict in WPENetworkProcess — environment defect, not app); screen readers untested (none installed — none installed); human usability testing not performed.** No new defects were found; no code changes were made beyond `.gitignore` (local audit screenshots now excluded from git). Findings classified in §29; **F10 remains open, accepted, excluded and untouched**; `docs/audit-screenshots/` is untracked, never committed in any branch/history, now git-ignored, 40 files preserved on disk. **Repository is ready for final maintainer staging/commit approval (not staged, not committed).**
- **FINAL UI/UX RELEASE (2026-11-18) — COMPLETE, MERGED AND DEPLOYED TO PRODUCTION.** PR #13 (https://github.com/thisishamza/qa-practice-lab/pull/13, "Complete QA Practice Lab UI/UX redesign"; base `main`, head `ui-ux-redesign`; 1 commit, 89 files, +4996/−963) was **merged with method `merge` on 2026-11-17T23:35:57Z** → merge commit **`91ba58a`** (`Merge pull request #13 from thisishamza/ui-ux-redesign`); `ui-ux-redesign` branch preserved (not deleted); local `main` fast-forwarded to `origin/main` (`main == origin/main == 91ba58a`). No branch protection, no required checks, no CI (consistent with PRs #5–#12). `npm run check` green on merged `main` (**1504/1504**, 77 files); `npm run build` clean (entry `index-CRWZaeVp.js`). **Production deployment `1573feaf-df8f-4d86-9c51-accf38d906b2`** — Environment Production, Branch `main`, **Source `91ba58a`**, created 2026-11-17 ~23:36 UTC; alias https://qa-practice-lab.pages.dev serves the byte-identical `index-CRWZaeVp.js` (SHA-256 `b4ecce05…`, verified served bytes == local build); `/api/health` → `schemaVersion: "14"`; 13 routes probed 200; **Firefox 20/20 renders clean** (1440/375 px × 10 routes); Chrome 18/20 pass — `/` and `/tracks` at 375 px hit `ERR_QUIC_PROTOCOL_ERROR`/`ERR_CONNECTION_RESET` (known local Chrome-to-edge egress block; curl and Firefox unaffected; same condition as 2026-11-17). **No migration applied; schema stays 14; no backend change.** Full record in §30. **All planned work is now released. `docs/audit-screenshots/` remains local, git-ignored, untracked and uncommitted.**
- **F-021 RELEASE (2026-11-18) — cart affordance scoped to the Practice App commerce experience — MERGED, DEPLOYED AND VERIFIED.** `main` gained **`9e9d18e`** (`fix(topbar): scope cart affordance to commerce routes`; pushed `5a7b594..9e9d18e`; direct to `main` under maintainer authorization). The top-bar cart button/badge now renders only on commerce routes via shared `src/lib/commerceRoutes.ts` (`isCommerceRoute`, boundary-aware; consumers: `AppShell` mode banner and `TopBar` cart affordance). `npm run check` green (**1561/1561**, 79 files); `npm run build` clean. Production deployments **`9e5124a6-3a96-4351-83b8-f4ddee0a197e`** (source **`9e9d18e`**, initial release) and **`ce21586b-1ece-43bd-9943-ac5de3ef9b77`** (source **`9a81f69`**, documentation-only redeploy of final `main`); `/api/health` → `schemaVersion: "14"`; 132-render Chrome-over-CDP matrix green (presence/absence per class, badge `2` + `aria-label="Cart, 2 items"` verified via a session-scoped guest cart that was **cleared afterwards** — zero production footprint; navigation flip verified; keyboard `Tab` → `:focus-visible` verified; zero overflow/console errors). Two renders failed on local Chrome→edge network flakes and were re-verified individually. **Firefox unverified this round. Issue #16 closed.** Full record in §31.
- **First-visit unblock slice (2026-11-29, §33):** implemented the `docs/new-user-journey-audit.md` §9 recommended slice — sign-in credentials unblocked, first-exercise start action moved above the fold (desktop + mobile action ordering), progress first-run copy + counts legend, Vite dev proxy fixed to `^/api/`. Verified: `npm run check` green (1576/1576), browser-verified via raw CDP. NOT deployed. Full record in §33.
- **Last updated:** 2026-12-03 (homepage usability audit & improvements, §47 — glossary moved out of the beginner panel into a compact "Key terms" strip, new "How the lab works" section, "Your next step" raised above the fold, `/guides/glossary` de-orphanned; `npm run check` green 1647/1647; `npm run build` clean; audit record `docs/homepage-usability-audit-and-improvements.md`; uncommitted, NOT deployed). Previously: 2026-12/01 (full-phrase search coverage added — `SEARCH_PHRASE_ALIASES` concept aliases resolve `what is testing` / `playwright` / `curl` / `postman`; `npm run check` green 1589/1589; commit `f27a23f`). Previously: 2026-11/30 (sidebar IA reorder — `My work` nav group moved above `Labs` in the desktop sidebar; `npm run check` green 1588/1588; commit `7f2f5a9`). Previously: 2026-11/30 (search suggest-terms follow-up added — empty-search suggestions (`beginner`, `bug hunt`, `clean mode`, `api testing`); `npm run check` green 1588/1588; commit `c960f8c`). Previously: 2026-11/30 (getting-started step rewrite — dead "requirements" reference replaced with practice-shop cart walk; `npm run check` green 1585/1585; commit `dddb5ee`). Previously: 2026-11/30 (stale brand retirement in beginner content — "Aster Market" → "Meridian Outfitters" + content regression test; `npm run check` green 1585/1585; commit `8ed7414`). Previously: 2026-11/30 (first-hunt Step 0 clean-mode tour added — `FirstHuntTour` on bug-hunt scenario pages; `npm run check` green 1584/1584; commit `1331e8c`). Previously: 2026-11/29 (QA glossary increment — `/guides/glossary` route, glossary search indexing, GLOSSARY_TERMS with QA keywords; `npm run check` green 1582/1582; commit `b3f4d08`). Previously: 2026-11/29 (QA foundations on-ramp increment — `guide-qa-foundations` + home "New to QA? Start here" block added; `npm run check` green 1577/1577; commit `748a151`). Previously: 2026-11/29 (first-visit unblock slice, §33 — sign-in credentials, above-the-fold start action, progress copy/legend and dev proxy fixed and verified; `npm run check` green 1576/1576; browser-verified via CDP; NOT deployed; commit `6cd67ec`, pushed). Previously: 2026-11/28 (new-visitor journey audit, §32 — `docs/new-user-journey-audit.md` added; documentation only, no application code changed). Previously: 2026-11/18 (F-021 release, §31 — `9e9d18e` on `main`, production deployment `9e5124a6-…` sourced at `9e9d18e`, `schema_version` 14, issue #16 closed; final UI/UX release, §30 — PR #13 merged `91ba58a`, deployment `1573feaf-…`; R4 in §26; copy correction in §27; `/shop` fix in  28; R1 in  22, R2 in  23, R2 follow-up in  24, R3 in  25). Previously: 2026-11/18 (final UI/UX audit closure verification,  29 — Firefox cross-browser matrix, 200 % reflow, reduced-motion, keyboard and programmatic a11y probes, staff-mode check, `.gitignore` for `docs/audit-screenshots/`).

## 2. Product principles

1. **Practice, don't just read:** Every guide should lead to a runnable exercise, test target, or observable result.
2. **Clean and intentionally broken modes:** Each applicable scenario has a known-good mode and a bug-hunt mode. Defects are deterministic, documented internally, and revealed only after the learner submits or asks for hints.
3. **One coherent domain:** Use an original fictional commerce platform as the first domain so UI, APIs, services, events, and database exercises share the same entities and behavior.
4. **Safe by default:** Use synthetic users and data. Keep practice targets on this platform's own controlled endpoints. No open proxy, arbitrary target URL, destructive external testing, real payment processing, or real credential collection.
5. **AI is optional:** Core exercises, guides, API docs, and scoring must work without an AI request.
6. **Free-tier aware:** Bound concurrency, request rates, job volume, retention, and database reads/writes. Keep expensive or long-running work in the browser where practical.
7. **Progressive disclosure:** Start useful without an account. Persist basic progress locally first; add account-backed progress only when the core lab is stable and abuse controls exist.

## 3. Initial architecture decisions

### Application

- **Frontend (implemented):** React 19 + TypeScript 5.9 + Vite 7, React Router 7. Responsive plain-CSS shell with accessible landmarks and keyboard focus handling.
- **Design system (implemented in Phase 2):** Hand-written CSS split into `tokens`/`base`/`layout`/`components`/`pages`, CSS custom properties, and a light/dark theme driven by `data-theme` plus `localStorage`. No CSS framework or UI dependency was added.
- **Learning content (implemented in Phase 2):** Typed content modules in `src/data` (tracks, categories, scenarios, guides, demo data), with pure filtering logic in `src/lib/catalog.ts`. Scenario content is original to this project.
- **Routing:** React Router `BrowserRouter`; Pages serves SPA deep links natively while no top-level `404.html` exists.
- **Backend (implemented):** Hono 4 exporting a testable app from `src/server/app.ts`, bridged to a single Pages Functions catch-all (`functions/api/[[route]].ts`).
- **API namespace:** `/api/v1/...` is reserved for versioned practice APIs. Infrastructure endpoints use `/api/...` (`GET /api/health` is implemented).
- **Database:** Cloudflare D1 binding `DB`; migrations in `db/migrations/`. Phase 1 contains only `app_meta` (schema version).
- **Static deployment:** Cloudflare Pages with `pages_build_output_dir: "./dist"`; Pages Functions handle API calls and bind to D1.
- **Local development:** Vite on `:5173` proxies `/api` to `wrangler pages dev` on `:8788`. Tests run in plain Vitest (Node environment) because the app is exported independently of the Pages adapter; the Workers Vitest pool is not used yet.

### Important data isolation rule

Never expose the platform's D1 connection as a generic SQL console. Users must not be able to run arbitrary SQL against shared platform tables. The database-learning playground should use a per-browser sandbox database (for example SQLite compiled to WebAssembly, with disposable synthetic datasets) so learners can execute SQL without touching shared application data. D1 remains an implementation detail of the platform itself.

### Practice-domain services (logical boundaries first)

Model the first domain as modular services inside the API Worker rather than deploying many separate Workers at the start:

- Identity & access: login simulation, access/refresh token scenarios, roles, scopes, tenant context.
- Catalog: products, categories, search, sorting, pagination.
- Inventory: stock levels, reservations, optimistic concurrency.
- Cart & checkout: cart lifecycle, pricing, validation.
- Orders & payments: fake payment outcomes only; no real payment processor.
- Shipping & notifications: status transitions, webhook events, eventual consistency.

Each service should expose observable behavior, correlation/request IDs, and documented failure cases. A later phase may split services into separate Workers if that creates learning value and still fits free limits.

## 4. Functional scope

### Core learner experience

- A landing page with learning tracks and a searchable scenario catalog.
- Scenario pages with objective, prerequisites, setup, steps, expected behavior, hints, evidence to collect, and a debrief/solution.
- A clean/bug-hunt mode switch where supported.
- A bug report flow (steps to reproduce, expected vs actual, severity, evidence notes) and a way to reveal known issues after attempting the challenge.
- Browser-persisted progress initially; optional anonymous session identifier for server-side scenarios.

### Testing tracks

1. **Manual UI testing:** Browse/search/filter, cart, checkout, forms, validation, sorting, pagination, state transitions, accessibility, responsive layouts, error states.
2. **Bug-hunt UI:** Deterministic defects such as incorrect totals, stale stock, broken filters, edge-case validation, incorrect role visibility, and inconsistent UI state.
3. **API testing:** REST endpoints, CRUD, filtering, pagination, headers, status codes, error envelopes, auth, rate limits, idempotency, and negative cases.
4. **Authentication/authorization:** Synthetic users and tokens; roles/scopes/tenant boundaries; 401 vs 403; token expiry/refresh/revocation; safe IDOR/BOLA exercises against dummy data.
5. **Microservices & async workflows:** Service boundaries, correlation IDs, outbox/job records, retries, idempotency, ordering, duplicate delivery, dead-letter/failure states, eventual consistency, and webhook delivery/replay.
6. **Contract testing:** OpenAPI documents, schema validation, versioned response contracts, consumer/provider examples, backward-compatibility and deliberate contract-drift exercises.
7. **Database testing:** SQLite browser sandbox with seeded schemas and datasets; SQL SELECT/JOIN/GROUP BY/subqueries, constraints, NULL handling, data integrity, transactions, and query reasoning.
8. **Performance testing:** Bounded, opt-in load exercises against fixed first-party practice endpoints only. Start with a browser-driven runner and conservative caps; report latency percentiles, throughput, error rate, and saturation symptoms. No arbitrary external targets.
9. **Security testing:** Bounded, non-destructive learning scenarios for authZ gaps, excessive data exposure, input validation, mass assignment, rate limiting, and safe OWASP API Security concepts. Do not provide a general-purpose exploit or scanning service.
10. **Automation:** Provide downloadable/cloneable Playwright examples and API test collections (for example Postman/Newman). The lab itself should be a stable target; users can run automation locally. Do not promise hosted arbitrary-code execution on the free Worker tier.
11. **Guides:** Practical, scenario-led guides from test design through execution, evidence, bug reports, API/contract/performance/security approaches, and interview-style “how would you test…” exercises.

## 5. Proposed MVP boundary

The first usable release should be deliberately smaller than the complete vision:

- Responsive app shell and learning-track navigation.
- One original commerce practice application with clean and bug-hunt modes.
- Seeded product/cart/order scenarios with synthetic data.
- A versioned REST API with an OpenAPI document and sample requests.
- Basic synthetic auth/roles and authorization-negative scenarios.
- Scenario guides, hints, bug-report capture, and local progress.
- Cloudflare deployment and a smoke-test checklist.

Do **not** attempt to ship all tracks at once. Database sandbox, asynchronous workflows, contracts, performance, and broader security content are added in later increments after the base platform is stable.

## 6. Safety and abuse controls (non-negotiable)

- API and performance tests target only allowlisted first-party lab paths/hosts.
- Never accept user-supplied arbitrary destination URLs from the server-side test runner (SSRF protection).
- Add per-IP/session rate limits, request/body size limits, concurrency caps, run-duration caps, and global kill switches.
- Require an explicit confirmation before starting any load test; show a visible maximum duration and request budget.
- Keep test data synthetic; resettable; do not collect real passwords, card data, or personal records.
- Use non-destructive test cases; no real-world vulnerability scanning, credential stuffing, brute force, malware, or exploit payload service.
- Do not execute user-supplied automation/code on Cloudflare Workers. Provide client-run sample projects instead.
- Add retention caps for event traces, reports, and job history; do not store unbounded request/response bodies.
- Use Turnstile or another abuse gate if anonymous endpoints become a target; do not assume CORS alone is an access control.

## 7. Free-tier constraints verified on 2026-11-14

These are platform ceilings, not a promise of capacity; check official docs again before launch because quotas can change.

### Cloudflare Workers / Pages

- Workers Free: 100,000 requests/day, 10 ms CPU time per invocation, 128 MB memory, and 50 subrequests per invocation (official Workers limits page).
- Pages Free: 500 builds/month, one concurrent build, 20,000 files per site, and 25 MiB max per individual static asset. Pages Functions requests count toward Workers quota.
- Pages is suitable for the frontend plus lightweight API routes, but not long-running load generators or hosted arbitrary-code execution.

### Cloudflare D1

- Workers Free: 5 million rows read/day, 100,000 rows written/day, 5 GB total storage across the account, and up to 10 D1 databases.
- Free database maximum size: 500 MB each. D1 free plan allows up to 50 queries per Worker invocation.
- Daily D1 read/write limits are enforced: once exceeded, D1 queries fail until the reset at 00:00 UTC. Index common filters, paginate results, batch writes, and avoid unbounded logs.

### OpenRouter free models

- Free model variants (`:free`) are currently limited to 20 requests/minute and 50 requests/day on an unfunded account; the daily allowance can increase after at least $10 of credits have been purchased. Failed attempts count toward the daily cap.
- Model catalog/rankings and provider capacity change often. Select models using OpenCode's `/models` UI and verify current availability rather than hardcoding a model based on today's ranking.
- Multiple free models on the same OpenRouter account should not be treated as independent daily request quotas.

## 8. AI-assisted development workflow

- Use OpenCode as the coding interface and OpenRouter as a provider; configure via OpenCode's provider connection or project config. Never commit API keys.
- Prefer one planning/reasoning model for architecture and tricky debugging, one coding-capable model for implementation, and a faster/lighter model for repetitive docs/tests when available. Verify live model availability and route behavior before relying on any model.
- Keep work units small: one phase or vertical slice per session; require typecheck, tests, and a concise manual verification before moving on.
- At the start of each session, read `PROJECT_STATE.md`, then inspect the repo and reconcile the file with actual code. Do not assume the state file is more accurate than the repository.
- At the end of every project response/turn that changes or clarifies the plan/code, update this file immediately: status, decisions, files changed, tests run, blockers, exact next action, and a brief progress log. Provide the latest file to the user in the same turn.
- Never leave the state update as a promised follow-up task.

## 9. Phased implementation roadmap

| Phase | Goal | Exit criteria |
|---|---|---|
| 0. Product/architecture | Scope, safety, platform decisions, resumable state | This file exists and the MVP boundary is agreed as the working baseline |
| 1. Repository foundation | Scaffold React/Vite/TypeScript, Hono Pages Functions, Wrangler, D1 migration setup, lint/typecheck/test scripts, CI-ready scripts | App runs locally; `/api/health` works locally; D1 migration applies; Pages preview works |
| 2. App shell & guides | Navigation, track catalog, scenario template, guide content structure | Learner can browse tracks and open a structured guide |
| 2.5. UI/UX audit & redesign planning | Evaluate the Phase 2 interface, choose a visual direction, and plan a component/page redesign | `docs/phase-2.5-ui-ux-audit.md` exists with evidence, tokens, page plans, accessibility plan, and milestones; implementation approved by the user |
| 2.6. UI/UX redesign implementation | Execute the approved milestones M1–M8 in order (M9 optional) | Every approved milestone is implemented, verified, and recorded; Phase 3 resumes only on explicit instruction |
| 3. Commerce practice app | Synthetic catalog/cart/checkout, clean mode, bug-hunt mode, reset | UI scenarios can be completed and known defects are reproducible |

Phase 3 is complete, merged to `main` (PR #4) and deployed to production on 2026-11-16. The approved plan and milestone
sequence (P3-M1 … P3-M9) lives in `docs/phase-3-commerce-practice-plan.md`; see §12 for status and `docs/phase-3-exit-audit.md` for the audit.
P3-M1 (domain foundation), P3-M2 (storefront catalogue UI), P3-M3 (session cart), P3-M4
(checkout & orders), P3-M5 (synthetic customers & auth simulation), P3-M6 (inventory depth)
and P3-M7 (bug-hunt engine v1) are implemented and verified on that branch.
| 4. ~~API & identity lab~~ → **Learning & Bug-Hunt Intelligence** | Bug-hunt learning loop: reveal/hints, structured bug-report evaluation, scoring, attempt persistence, progress (plan: `docs/phase-4-learning-intelligence-plan.md`, 2026-11-16). The original API & identity lab is deferred — see the plan's §12 for the suggested renumbering (user confirmation required) | Implementation exit criteria in plan §13 met and audited |
| 5. Async/microservice lab | Job/outbox model, status polling, retries, idempotency, webhooks, failure injection | Learners can observe and test asynchronous state transitions safely |
| 6. Database lab | Isolated SQLite/WASM database playground and SQL exercises | Arbitrary learner SQL is isolated from platform D1 and resettable |
| 7. Contract testing | Versioned schemas, consumer/provider examples, contract break/fix exercises — **RELEASED TO PRODUCTION 2026-11-17** (24 exercises, 7 contract bug hunts, four new endpoints → 42 operations, `info.version` 1.2.0, migration `0013` applied to production D1; deployment `47680bf9-7290-4c8a-a5c9-25490dff7fc4`, source `8000b77`; production `schema_version` **13**; MERGED into `main` 2026-11-17 via PR #11 (`e21108a`); release evidence: `docs/phase-7-exit-audit.md` §23) | Learners can detect schema incompatibility using examples and tooling — 32 exit criteria audited; hunt-contract-002 browser probe 13/13; browser matrix 40/40 + 14/14 functional checks; 1417/1417 tests |
| 8. Automation examples | Playwright UI/API starter suite and Postman/Newman collection | Learners can run examples locally against lab targets |
| 9. Performance & security tracks | Capped first-party load runner and non-destructive security exercises | Hard safety caps and abuse controls are tested before publishing |
| 10. Hardening & launch | Accessibility, responsive polish, docs, observability, rate limits, retention, backup/export, deploy | Production smoke tests pass and free-tier monitoring/limits are documented |

Note (2026-11-16): the Phase 4 charter changed from "API & identity lab" to **Learning &
Bug-Hunt Intelligence** (see `docs/phase-4-learning-intelligence-plan.md`). The API & identity
lab is deferred, not cancelled; whether the later phases are renumbered (API & identity lab →
Phase 5, shifting the rest) is a maintainer decision — the plan's §12 lists a suggested
mapping for confirmation. The table above intentionally retains the old numbering until that
decision is made.

Note (2026-11-16, later same day): the maintainer chartered **Phase 5 — API & Identity
Testing Lab** (discovery and planning; see `docs/phase-5-api-identity-plan.md`). **The plan
is now APPROVED** (2026-11-16) with §14 decisions resolved: tokens ship in P5-M2; distinct
`401 token_expired`; `201 Created` mint; separate API Reference and API Lab navigation
entries; schema validation guide-only; `api-token-replay` and `api-mass-assignment`
catalogue scenarios approved; exactly three milestones, **one complete milestone per focused
session** (no WP session boundaries); no deployment as part of implementation. The plan
proposes (a) that the downstream rows shift by one (6=async, 7=database, 8=contract,
9=automation, 10=performance & security, 11=hardening & launch) — **proposed, not applied;
renumbering was not approved (§14 decision 4)**; the rows below keep their current
numbering. Phase 4 is released to production (PR #5, merge `ac53fd0`, schema_version 10,
deployed 2026-11-16) — see §11.

Phase 5 is complete, merged to `main`, deployed to production and verified (P5-M1..P5-M3; see §11 and `docs/phase-5-exit-audit.md`). Phase 6 — Database & SQL Testing Lab — **is merged to `main`** (`docs/phase-6-database-testing-plan.md`, 2026-11-17): exactly two milestones, both merged (M1 via PR #9, `94cc7fa`; M2 via PR #10, **`eeded31`**). **DEPLOYED TO PRODUCTION 2026-11-17** (migration `0012_sql_lab_schema.sql` applied to production D1 after a verified pre-migration export; `schema_version` 11 → 12; Pages deployment `2c32a721-8374-46af-8a20-e560839f88b1`, source `eeded31`; alias `https://qa-practice-lab.pages.dev`; production acceptance passed) — see §11 (2026-11-17 release entry), §15 and `docs/phase-6-exit-audit.md`.

Phase 1 exit criteria were verified locally on 2026-11-14: the app runs, `/api/health` reports the
migrated D1 database, and the Pages preview serves the production build and Functions.

Phase 2 exit criteria were verified locally on 2026-11-14: a learner can navigate twelve learning
tracks, search and filter the scenario catalog, open a structured guide, and read scenario detail
pages. Phase 3 is complete, merged and deployed; Phase 4 is implementation-complete and release-ready
now **RELEASED** (2026-11-16, `docs/phase-4-learning-intelligence-plan.md`; three milestones P4-M1 → P4-M2 → P4-M3 after the same-day consolidation; released via PR #5 and deployed — see §11) — P4-M1 WP1 is committed as the branch baseline and P4-M1 WP2 is implemented, reviewed, verified and committed on the branch; P4-M1 WP3 (the deterministic §6.4 evaluator) is implemented, reviewed, verified and committed on the branch as `feat: evaluate phase 4 bug reports`; **P4-M2 WP1 (progressive hints & gated reveal backend), P4-M2 WP2 (structured bug-report & evaluation UI) and P4-M2 WP3 (hint ladder, gated reveal UI, give-up confirmation and attempt-status chips) are implemented, reviewed, verified and committed on the branch as `feat: add phase 4 hint and reveal backend`, `feat: add structured bug report evaluation UI` and `feat: add phase 4 hint and reveal UI` — P4-M2 is complete**; **P4-M3 WP1 (progress API, attempt history & aggregate scoring + the real `/progress`) is implemented, reviewed, verified and committed on the branch as `feat: add phase 4 progress dashboard` — **P4-M3 WP2 (scoring transparency + recommended path) is implemented, reviewed, verified and committed on the branch as `feat: add phase 4 learning transparency`** — **P4-M3 WP3 (Phase 4 exit audit & release) is implemented, verified and committed on the branch (`docs: add phase 4 exit audit`; see `docs/phase-4-exit-audit.md`). Release hardening (independent review + perf) is committed on the branch (`5159b38`, `bcf76b5`); the maintainer-authorized release is **complete** (PR #5 → `ac53fd0` → migration 0010 → deploy → acceptance 64/64) — see §11.** Phases 5–6 are complete and deployed to production (see §11 and the Phase 5/6 release entries); Phase 7 is implemented, RELEASED TO PRODUCTION (2026-11-17) and MERGED into `main` via PR #11 (`e21108a`, 2026-11-17) — see the table above, `docs/phase-7-exit-audit.md` (§23 + merge addendum) and `docs/phase-7-contract-testing-plan.md` (§16). Phases 8–10 remain unstarted.

## 10. Repository shape (current after Phase 2)

```text
qa-practice-lab/
├── AGENTS.md
├── PROJECT_STATE.md
├── README.md
├── docs/
│   ├── phase-2.5-ui-ux-audit.md      # audit + redesign plan (no code changes)
│   ├── phase-3-commerce-practice-plan.md  # Phase 3 plan: milestones P3-M1..P3-M9, bug-hunt engine design
│   ├── bug-hunt-catalogue.md             # internal maintainer registry: Expected vs Actual per defect
│   ├── phase-3-exit-audit.md             # P3-M9 exit audit (milestones, schema, security, cleanup, limits)
│   ├── phase-4-learning-intelligence-plan.md  # Phase 4 plan: Learning & Bug-Hunt Intelligence (exactly 3 milestones: P4-M1..P4-M3; consolidated 2026-11-16; P4-M1 WP1 implemented 2026-11-16)
│   ├── phase-4-exit-audit.md         # P4-M3 WP3 exit audit & release readiness (2026-11-16; pre-release audit + release addendum)
│   ├── phase-5-api-identity-plan.md  # Phase 5 plan: API & Identity Testing Lab (approved 2026-11-16; exactly 3 milestones, one session each; released)
│   ├── phase-5-exit-audit.md         # Phase 5 hardening & exit audit (P5-M3; release addendum §17)
│   ├── phase-6-database-testing-plan.md  # Phase 6 plan: Database & SQL Testing Lab (2026-11-17; exactly 2 milestones M1→M2; §19 = as-built decisions)
│   └── phase-6-exit-audit.md             # Phase 6 M2 exit audit (2026-11-17; per-criterion verdicts; release addendum slot)
├── package.json / package-lock.json   # v0.2.0
├── index.html                         # includes the pre-paint theme bootstrap
├── vite.config.ts / vitest.config.ts
├── wrangler.jsonc                     # Pages config + local D1 binding
├── eslint.config.js
├── tsconfig.json                      # references app/node/functions projects
├── tsconfig.app.json                  # src + client view tests (incl. tests/pages/curriculum-views.test.tsx), excludes src/server
├── tsconfig.node.json                 # Vite/Vitest config files
├── tsconfig.functions.json            # functions, src/server, tests
├── functions/
│   └── api/[[route]].ts               # Hono -> Pages Functions catch-all
├── src/
│   ├── app/App.tsx                    # ThemeProvider + AppShell routes
│   ├── components/
│   │   ├── layout/                    # AppShell, TopBar, Sidebar, MobileNav
│   │   └── ui/                        # Icon, Button, IconButton, Tag, LevelMeter, Meta,
│   │                                  # FactList, StatTile, Callout, States, progress, theme,
│   │                                  # Modal (P4-M2 WP3 WAI-modal)
│   ├── data/                          # typed tracks, categories, scenarios, guides, demo
│   ├── features/
│   │   ├── practice/                  # P3-M7 api client, HuntPanel (M8 registry-driven),
│   │   │                              # PracticeSessionProvider, ModeBanner, HuntLaunchPanel,
│   │   │                              # BugReportForm + ReportEvaluationView (P4-M2 WP2),
│   │   │                              # HintLadder + RevealPanel + AttemptStatusChip (P4-M2 WP3)
│   │   ├── progress/                  # P4-M3 WP1 ProgressDashboard (presentational; container is
│   │   │                              # the ProgressPage; states loading/error/ready)
│   │   ├── catalog/                   # ScenarioCard, ScenarioFilterBar
│   │   ├── cart/                      # CartContext (provider), cart-context, useCart,
│   │   │                              # CartView, api (cart client)
│   │   ├── auth/                      # AuthContext (provider), auth-context, useAuth,
│   │   │                              # api (account/auth client)
│   │   ├── checkout/                  # CheckoutView, OrderConfirmationView, useCancelOrder, api
│   │   ├── inventory/                 # InventoryManager (staff-only restock UI) + api client
│   │   ├── guides/                    # GuideCard
│   │   ├── shop/                      # ProductCard, ProductDetail, ProductStates,
│   │   │                              # ShopFilterBar, Pagination, api (catalogue client)
│   │   ├── system/                    # HealthStatus
│   │   └── tracks/                    # TrackCard
│   ├── lib/                           # catalog filtering, labels, navigation, route management, theme,
│   │                                  # reportForm (P4-M2 WP2), hintReveal + attemptStatus (P4-M2 WP3),
│   │                                  # progressDates (P4-M3 WP1)
│   ├── pages/                         # route-level pages (dashboard … about, shop, shop product,
│   │                                  # cart, checkout, orders confirmation, login, account,
│   │                                  # account orders, account order detail, admin inventory (staff), 404)
│   ├── server/app.ts                  # testable Hono app, basePath /api; body-size guard (413),
│   │                                  # global mutation rate limit, no-store/nosniff headers
│   ├── server/rateLimit.ts            # P3-M9 fixed-window limiter (login/checkout/mutate scopes)
│   ├── server/maintenance.ts          # P3-M9 bounded cleanup sweep + staff-only sweep endpoint
│   ├── server/catalogue.ts            # Phase 3 catalogue routes (/api/v1, incl. q search; hunts CATALOGUE-001/002)
│   ├── server/cart.ts                 # Phase 3 session cart routes (/api/v1/cart)
│   ├── server/checkout.ts             # Phase 3 checkout & order routes (/api/v1/checkout, /api/v1/orders)
│   │                                  # + P3-M6 cancellation (/api/v1/orders/:reference/cancel)
│   ├── server/session.ts              # anonymous practice sessions (SHA-256-hashed tokens)
│   ├── server/auth.ts                 # P3-M5 auth + protected account routes (/api/v1/auth/*,
│   │                                  # /api/v1/account/*); PBKDF2 verify, token rotation, 401/403/404
│   ├── server/inventory.ts            # P3-M6 staff-only inventory routes (/api/v1/admin/inventory*)
│   ├── server/staff.ts                # P3-M6 requireStaff guard (401/403 staff_required; role from DB only)
│   ├── server/customer.ts             # P3-M5 customer sessions (mpl_customer cookie, hashed tokens,
│   │                                  # practice-session binding, suspended handling)
│   ├── server/practice.ts             # P3-M7 practice-mode routes + P3-M8 hunts list, exact 20/IP/UTC-day cap
│   │                                  # (Phase 4 WP2: hunt start ensures the live in_progress attempt)
│   ├── server/attempts.ts             # P4-M1 WP2 attempt lifecycle + GET attempt / GET attempts history
│   ├── server/reports.ts              # P4-M1 WP2/WP3 structured bug-report validation + POST report
│   ├── server/reportQuality.ts        # P4-M1 WP3 deterministic §6.4 evaluator (pure; server-only)
│   ├── server/hints.ts                # P4-M2 WP1 hint ladder (compiled content, server-only)
│   ├── server/reveals.ts              # P4-M2 WP1 gated solution reveals (compiled content, server-only)
│   ├── server/learning.ts             # P4-M2 WP1 hints/reveal routes (attempt-scoped, gated)
│   ├── server/progress.ts             # P4-M3 WP1 GET /practice/progress (owner-scoped aggregate;
│   │                                  # pure summarize/build helpers exported for tests)
│   ├── server/hunts.ts                # P3-M7→M8 hunt registry (code, not data; scenarioId wiring)
│   ├── server/defects.ts              # P3-M7→M8 defect registry + isDefectActive() (server-resolved)
│   ├── shared/health.ts               # shared response type
│   ├── shared/commerce.ts             # shared catalogue + cart + order contracts (Phase 3)
│   ├── shared/practice.ts             # shared practice-mode/hunt-summary/list contracts (P3-M7/M8)
│   ├── shared/learning.ts             # shared Phase 4 attempt/report contracts (P4-M1 WP2) + P4-M2 WP1 hint/reveal types
│   │                                  # + P4-M3 WP1 progress contracts
│   ├── styles/                        # tokens, base, layout, components, workspace, pages, global
│   └── main.tsx
├── db/
│   ├── migrations/                    # 0001_initial_schema.sql, 0002_commerce_domain.sql,
│   │                                  # 0003_cart.sql, 0004_orders.sql, 0005_customers.sql,
│   │                                  # 0006_inventory_depth.sql, 0007_bug_hunt.sql,
│   │                                  # 0008_hunt_start_caps.sql, 0009_rate_limit_buckets.sql,
│   │                                  # 0010_hunt_attempts.sql (P4-M1 WP2), 0011_api_tokens.sql (P5-M2)
│   └── maintenance/                   # P3-M9 local-only housekeeping SQL (cleanup.sql, reset-local.sql)
├── public/
│   └── favicon.svg
└── tests/
    ├── data/content.test.ts           # content integrity and non-runnable guarantees
    ├── lib/catalog.test.ts            # filtering, search, counts, URL-param state, sorting
    ├── lib/shop.test.ts               # storefront URL-state, price formatting, labels
    ├── helpers/fake-d1.ts             # node:sqlite-backed D1 harness (applies real migrations;
    │                                  # also implements all-or-nothing batch())
    ├── server/catalogue.test.ts       # /api/v1 catalogue API against the seeded schema (incl. q search)
    ├── server/cart.test.ts            # session cart API: isolation, validation, totals, transactions
    ├── server/checkout.test.ts        # checkout & orders: transaction, rollback, idempotency
    ├── server/auth.test.ts            # auth & authorization: login/logout/me, rotation, expiry,
    │                                  # practice-session binding, ownership, compatibility
    ├── server/inventory.test.ts       # staff authz matrix, restock validation/cap, exactly-once
    │                                  # cancel, race for the last unit, audit-trail assertions
    ├── server/health.test.ts
    ├── server/hunt.test.ts            # P3-M7 bug-hunt engine: registries, activation, isolation,
    │                                  # reset, idempotency, guest+account compatibility, forged ids
    ├── server/hunt-set.test.ts        # P3-M8 defect set: both branches per defect, whole-set reset,
    │                                  # two-learner isolation, per-IP daily cap, hunt catalogue
    ├── server/report-quality.test.ts # P4-M1 WP3: unit suite for the §6.4 evaluator — every check,
    │                                  # boundaries, verdict bands, determinism, no-leakage lint
    ├── server/hints-reveal.test.ts   # P4-M2 WP1: 21 hint levels, ladder order/idempotency,
    │                                  # per-session/per-hunt isolation, reveal gating (403 pre-unlock),
    │                                  # give-up semantics, discovery independence, leak checks
    ├── server/attempts.test.ts        # P4-M1 WP2+WP3: migration 0010 (fresh + 0001-0009 upgrade),
    │                                  # FKs/checks/partial unique index, cascade, attempt lifecycle
    │                                  # + idempotency, report validation/ownership, rate limiting,
    │                                  # WP3 evaluation persistence/best-score/sticky-discovery
    ├── server/hardening.test.ts       # P3-M9: migration 0009 (fresh + upgrade paths), body-size
    │                                  # guard, rate limits (mutate/login/checkout), sweep authz
    │                                  # + bounded idempotent deletion, hunt cap atomicity
    ├── practice/api.test.ts           # P3-M7 browser client (stubbed fetch) + P4-M2 WP3 learning clients
    ├── practice/bug-report-form.test.tsx   # P4-M2 WP2 SSR markup tests
    ├── practice/hint-reveal-ui.test.tsx    # P4-M2 WP3 SSR markup tests (ladder/panel/chip/Modal)
    ├── lib/attempt-status.test.ts     # P4-M2 WP3 chip mapping
    ├── lib/hint-reveal.test.ts        # P4-M2 WP3 ladder/flows + client-source/ bundle leak lint
    ├── lib/report-form.test.ts        # P4-M2 WP2 form controller tests
    ├── server/progress.test.ts        # P4-M3 WP1: API/ownership/aggregation/leak tests (22)
    ├── pages/progress-page.test.tsx   # P4-M3 WP1: dashboard SSR markup tests (16)
    ├── lib/checkout.test.ts           # checkout form validation
    └── shop/                          # storefront API client (stubbed fetch) + SSR markup tests
                                       # (+ cart/checkout views & API client tests since P3-M3/M4)
```

Routes implemented in Phase 2: `/`, `/tracks`, `/tracks/:trackId`, `/scenarios`,
`/scenarios/:scenarioId`, `/guides`, `/guides/:guideId`, `/progress`, `/practice`, and a
catch-all 404. Redesign M2 added one utility route, `/about` ("About this build"). Phase 3
(P3-M2) added `/shop` and `/shop/products/:slug` — both render inside `AppShell` and fetch
the real `/api/v1` catalogue. Phase 3 (P3-M3) added `/cart`, which reads/writes the
session cart through `/api/v1/cart`. Phase 3 (P3-M4) added `/checkout` and
`/orders/:reference` — both render inside `AppShell`; `/checkout` reads the same cart and
places a simulated order, `/orders/:reference` renders the session-scoped confirmation.
Phase 3 (P3-M5) added `/login`, `/account`, `/account/orders` and `/account/orders/:reference` —
all render inside `AppShell`; `/account` shows the synthetic customer profile (or an honest guest
state), order history and detail are protected resources owned by the signed-in customer. The
top bar carries an account indicator and the sidebar/mobile nav an Account entry.
Phase 3 (P3-M6) added `/admin/inventory` — staff-only inventory view and restock tool (server
enforces authorization; the page renders honest guest/customer/staff states; the sidebar and
mobile nav carry an Inventory entry for staff only). Both confirmation pages gained an inline
cancel panel (`placed → cancelled`, stock restored exactly once).
Phase 3 (P3-M8) wired hunts into the scenario catalogue: seven scenarios flipped to
`ready`/`runnable` with a `huntId`, wired scenario pages carry `HuntLaunchPanel`, `/practice`
lists the registry, the catalogue shows a badge and `?hunt=available` facet. Phase 3 (P3-M7)
mounted no new routes: every page now renders a slim `ModeBanner`
(clean vs bug-hunt, `role="status"`, reset action) above the routed content, and `/practice`
gained a Bug-hunt mode section (`HuntPanel`) with start/reset controls.
`App.tsx` wraps the routes in `PracticeSessionProvider`.

Phase 2.5 added only `docs/phase-2.5-ui-ux-audit.md`; it contains the audit evidence and the
approved redesign plan. No application source was touched.

Redesign M1 changed existing files only (`src/styles/tokens.css`, `base.css`, `components.css`,
`layout.css`, `src/main.tsx`, `src/lib/theme.ts`, `index.html`, `eslint.config.js`,
`package.json`/`package-lock.json`). It added no routes, pages, content, or source directories.
IBM Plex Sans and JetBrains Mono are devDependencies whose variable woff2 files are bundled by Vite.

Redesign M8 changed `src/pages/TrackDetailPage.tsx` (dedupe, related tracks by shared category, catalogue deep link), `src/pages/NotFoundPage.tsx` (Test Bench 404, recovery rows), `src/pages/AboutPage.tsx` (persistence copy), `src/styles/{tokens,base,components}.css` (compatibility aliases removed, .not-found/.category-card deleted, .aside-link-meta added). No routes or backend changes.

Redesign M7 changed `src/pages/PracticePage.tsx` (available-now zone, workspace runtime panel), `src/pages/ProgressPage.tsx` (honest no-persistence empty state + single labelled sample preview), `src/features/system/HealthStatus.tsx` (dark workspace panel, retry, user-facing errors), `src/styles/workspace.css` (scaffold filled with workspace panel styles), `src/styles/{components,pages}.css` (dead stats/activity/health/reality rules deleted; new tracked-list styles). No backend or persistence added.

Redesign M6 changed `src/pages/GuidesPage.tsx` (index-row listing, mono availability line), `src/features/guides/GuideCard.tsx` (horizontal index row), `src/pages/GuideDetailPage.tsx` (prose 66ch, scrollspy TOC, mobile details TOC, pager, FactList removed), `src/styles/components.css` (concept/code/TOC/pager styles). No guide content or data changed.

Redesign M5 changed `src/pages/ScenariosPage.tsx` (URL-driven state, availability line), `src/features/catalog/{ScenarioFilterBar,ScenarioCard}.tsx` (facet grid + chips + mobile drawer; mode meta), `src/lib/catalog.ts` (URL-param helpers, sort, status counts), `tests/lib/catalog.test.ts`, and `src/styles/components.css` (chips, search clear, drawer styles). No scenario statuses, routes, or backend changed.

Redesign M4 changed `src/pages/DashboardPage.tsx` (zones rebuilt), `src/pages/TracksPage.tsx`, `src/features/tracks/TrackCard.tsx`, `src/pages/NotFoundPage.tsx` (`button-row`), and `src/styles/{pages,components}.css` (hero/quick-practice/track-grid-wide removed; new start-path, track-row, scenario-row styles). No content data, routes, or backend changed.

Redesign M3 changed the shared primitives in `src/components/ui/` (new Button, IconButton, Tag, LevelMeter, Meta, FactList, StatTile; Badge/DomainBadges/StatCard removed), the three feature cards, the fact-list call sites in four pages, callout/progress/stat styles and card/button tokens in `components.css`, added `workspace.css` (scaffold only), and wired the two Reset-filters buttons to the new `Button`. It redesigned no page layouts; page-level restructures remain M4–M7.

Redesign M2 changed the shell files (`AppShell`, `TopBar`, `Sidebar`, `MobileNav`,
`navigation.ts`, `layout.css`, `tokens.css` widths), added `src/lib/useRouteManagement.ts` and
`src/pages/AboutPage.tsx`, added minimal `?q=` handling to `ScenariosPage`, and wrapped the
breadcrumb current item instead of truncating it. It added no practice content, changed no
scenario statuses, and did not redesign page bodies.

Planned but intentionally not created yet: a commerce practice application, practice APIs,
persistence for learner progress, accounts, `db/seed`, `contracts/openapi`,
`examples/playwright`, `examples/postman`, and `docs/guides` exports. Add them only when their
phase starts.

## 11. Progress log

### 2026-11-17 — Phase 7 — Contract Testing Lab: IMPLEMENTED AND VERIFIED on `feat/phase-7-contract-testing-lab` (NOT merged, NOT pushed, NOT deployed)

- **Authorization:** the Phase 7 implementation brief (this session). Implementation and commit on `feat/phase-7-contract-testing-lab` only. No push, no PR, no merge, no deploy, no remote migration, no Cloudflare changes; the backup branch was not touched.
- **Scope delivered (plan §13, all six blocks):**
  - **A. Foundations** — `src/shared/contractValidation.ts` (framework-free wrapper: 2020-12 lexer-free compile via `@cfworker/json-schema@^4.1.6`, preflight node/depth/pattern budgets, local-`$ref` resolution with 32-hop chains + cycle detection, remote `$ref` refused, `unevaluatedProperties`/`unevaluatedItems` rejected, assertion mapper producing `{path, keyword, expected, actual, message}`), byte-deterministic; shared assertion types in `src/shared/contractTypes.ts`; six client-safe fixture modules under `src/shared/contracts/` (Ledger v1 / v2-compatible / v2-breaking / v2-required / provider-product / checkout-flow) — the drifted payload is server-only (`src/server/contractDeltas.ts`).
  - **B. Compatibility engine** — `src/shared/contractDiff.ts`: R1–R21 with locus semantics, verdict precedence (breaking > review > compatible), deterministic ordering (classification rank → path → rule → change), `$ref`-inlining duplicate collapse, x-contract-meta (`statuses`/`mediaType`) for R16–R18. ~50 unit tests, all 21 rules, exact curated fixture outputs (R1 for v2-required; R3/R6/R8/R13 for v2-breaking; R4 memo + R9 enum-widening for v2-compatible ⇒ REVIEW REQUIRED).
  - **C. Consumer/provider** — `src/server/consumerRubric.ts` (C1–C7, deterministic); `src/server/contractDeltas.ts` (the only server-only fixture delta; never crosses the wire); `POST /api/v1/contract/verify-consumer` with the session-aware `provider-product-v2-latest` alias (hunt-contract-007 bug-hunt ⇒ drift, else additive) and the explicitly named `provider-product-v2-drift` drill. Sessions isolated, reset restores additive resolution immediately.
  - **D. Exercises/evaluation/hunts/API** — 24 exercises (8/9/7; ids ≤ 32 chars; coverage matrix test-enforced); reference answers 24/24 through the real server evaluator at 100/100; all 24 plausible-wrong answers rejected; attempt stamping (pass stamps `submitted` running-max; idempotent double-pass; cross-customer isolation); the four **new** endpoints `POST /validate | /compare | /verify-consumer | /evaluate` — OpenAPI **1.2.0 / 42 operations**, **zero new error codes**; `0013_contract_lab_schema.sql` (zero DDL, `schema_version` 12→13) applied to **local D1 only** — production stays 12.
  - **E. Learning UI** — five lazy routes (`/contract` hub + `/contract/validate | compare | consumer | exercises/:exerciseId`); one nav entry **Contract Testing** after Database; `/progress` Contract Testing section (client-side); `/practice` recommended path gained difficulty-ascending contract hunts; two stale placeholders flipped (`contract-catalog-consumer`, `contract-breaking-change`); seven new wired hunt scenarios; seven `HUNT_CURRICULUM` entries; `guide-consumer-driven-contracts` added; `guide-contract-testing-basics` refreshed; track `plannedExerciseCount` 5→24; API Reference/API Lab unchanged.
  - **F. Security review & integrated verification** — grep gates clean (no `eval`/`new Function`/`dangerouslySetInnerHTML`/remote `$ref`/external fetch); dist leak scan clean (0 `CONTRACT-xxx` ids, no server-only modules); client leak lint 58 tests; attempt ownership and isolation verified; hunt containment matrix 001–006 + reset; `hunt-contract-007` alias matrix; validator p95 **0.10 ms** (target ≤ 5 ms, 1,000-run corpus); bundle budget met for contract chunks (≈ 38.7 KB gzip; budget ≤ 60 KB); index chunk grew +5.09 KB gzip (mandatory wiring content; no new eager dependency — D-P7-8).
- **Test/build results:** `npm run check` — lint ✓, typecheck ×3 ✓, **1351/1351 tests across 70 files** (+209 vs the Phase 6 baseline). `npm run build` clean. `npm run db:migrate:local` → 0013 applied; local `/api/health` → `schemaVersion "13"`. Browser probe (Playwright, Chrome, production build, ephemeral profile): **59/59** — hub, validate red/green, compare verdict, consumer verify, guided exercise (empty rejected → correct accepted; per-check rows render), progress contract section, hunt-002 isolation + reset, both themes × 375/768/1024/1440 (zero horizontal overflow on all five routes), reduced-motion clean, **zero unexpected console errors**.
- **Documentation:** `docs/phase-7-exit-audit.md` (criterion-by-criterion §16 verdicts + skipped-check disclosure); `docs/phase-7-contract-testing-plan.md` §19 appended (implementation decisions D-P7-1…D-P7-10 — nothing silently rewritten); `docs/bug-hunt-catalogue.md` §Contract; `README.md` (Phase 7 paragraph, both lab rows in the route table, migrations range, architecture listing); `AGENTS.md` (status line + workflow); `docs/phase-6-exit-audit.md` **left untouched** (its §14 release addendum remains on the backup branch; the exit audit records the supersession).
- **Backup preservation:** `backup/unpublished-phase6-7-docs` @ `a6c5c2a` intact — **not deleted, pushed or merged**; the five unpublished documentation commits remain reachable from it. `main` == `origin/main` == `eeded31` — unchanged.
- **Known limitations / deviations:** consumer rubric full-pin (cap 60) and closed-contract (cap 65) gates added because the plan's C3=15/C5=10 weights cannot sink the canonical wrong answers below the 70 gate (criteria 14/15) — see plan §19 D-P7-1; `validate` answer union widened to `selections? + payload?` (D-P7-4); `POST /api/v1/sql/exercises/{exerciseId}/start` is exercise-generic (D-P7-2); index chunk not byte-identical (D-P7-8); request-side R3 → review (D-P7-7); ref-inlined duplicate findings collapsed (D-P7-6); criterion 29 PARTIAL (free-tier budgets pass; byte-identity not met; recorded); criterion 31 bug-report flow for hunt-contract-002 verified server-side only (skipped in browser, disclosed).
- **Commit:** `feat: add phase 7 contract testing lab` on `feat/phase-7-contract-testing-lab`. Not pushed.
- **Exact next action:** maintainer review of the Phase 7 implementation — merge/release (migration `0013` after a verified pre-migration export, Pages deploy of the merged `main`, production acceptance with skipped-check disclosure) is a separate, explicitly approved step. Do not deploy or merge without explicit approval. Do not start Phase 8.

### 2026-11-17 — Phase 7 independent-review corrections & re-verification on `feat/phase-7-contract-testing-lab` (NOT merged, NOT pushed, NOT deployed)

- **Authorization:** the Phase 7 Independent Review Corrections & Release-Gate Closure brief (this session). Correction work on `feat/phase-7-contract-testing-lab` only; no push, PR, merge, deploy, remote migration, Cloudflare operation or Phase 8.
- **Findings corrected (six + one new):** (1) `exampleEvidence` leaked graded answers in 19/24 exercise briefs — all rewritten to shape-level guidance; leak lint now derives answer tokens dynamically from the server rubrics (selection/finding/choice ids, verdict sequences, rule ids) — lint green (83 tests). (2) Consumer rubric C6 not load-bearing — C6 failure now caps the score at 65 (plan weights unchanged; false-negative expectation 82→65). (3) 8-of-9 near-clone passed minimalism — any non-critical required field now caps at 65 (per-extra and each-individual-extra tests). (4) `$ref` duplicate collapse hid independent findings — ref-origin tracking via an `x-ref-source` annotation on both definition nodes and expansion roots (rejected as learner-supplied key); collapse only with matching origin chain + path suffix; sibling/nested identical changes reported; curated fixture sets byte-identical. (5) Unsupported constructs certified false-compatible — one-sided `type`, `anyOf`/`oneOf`/`allOf`, boolean `items` now emit deterministic `review` findings (semantic composite comparison explicitly NOT implemented). (6) `__proto__`/inherited members — `__proto__` rejected at preflight, `$ref` resolves own props/own array indices only, function targets refused; own `constructor`/`prototype` property names remain valid. **F-C7 ReDoS recorded honestly** (256-char cap ≠ cost bound; no possessive quantifiers in JS `RegExp`; enforcement is platform CPU limits; learner-facing note added to `/contract/validate`). **F-C8 (new defect found during corrections, fixed):** the `/contract/validate` "Live platform contract" path always threw `complexity_limit` (~3,452-node `/openapi.json` > 2,000 learner budget); `validatePayload` now accepts the documented `internalDocument` option, used only for the same-origin first-party document.
- **Verification:** `npm run check` — lint ✓, typecheck ×3 ✓, **1417/1417 (70 files)** (+66 vs the review baseline). `npm run build` clean; eager chunk re-verified (0 matches for the validator; +~5 KB gzip, D-P7-8 stands); dist leak scan clean; OpenAPI **1.2.0 / 42 ops / 27 error codes** unchanged; reference answers 24/24 and plausible-wrong 24/24 re-verified in-suite. **Browser probe (local, isolated, CDP): hunt-contract-002 end-to-end 13/13 PASS** — start → string-price defect → report scored deterministically (78/100, 9 of 10 checks, "Report evaluation" panel) → reveal unlocked post-submit → reset restores clean mode (numeric prices) → zero console errors/exceptions; pre-submit reveal probe stays locked with solution content absent.
- **Documentation:** plan gains §20 (corrections, incl. honest ReDoS limitation; §14 row 3 rewritten), exit audit gains §21 (re-verification records, criterion re-verdicts 28→PASS-locally, 31→PASS, 29 unchanged needs maintainer acceptance), this entry, §1 snapshot + §9 roadmap updated. Criterion 29's index-chunk byte-identity deviation remains open (needs maintainer acceptance; do not claim satisfied).
- **Commit:** the corrections commit on `feat/phase-7-contract-testing-lab` (one commit; ancestry preserved; `main`/`origin/main` @ `eeded31`; backup branch untouched). Not pushed. Exact next action: maintainer review of the corrected implementation — decide (a) accept the remaining deviations (D-P7-8, D-P7-1 gate shape, F-C7) in writing, (b) authorize one final full browser re-probe, then (c) explicit approval for the release sequence (pre-migration export → `0013` → deploy → production acceptance with skipped-check disclosure). Do not merge or deploy before that approval.

### 2026-11-17 — Phase 7 final maintainer review & release-gate verification on `feat/phase-7-contract-testing-lab` (NOT merged, NOT pushed, NOT deployed)

- **Authorization:** the Phase 7 Final Maintainer Review & Release-Gate Verification brief (this session). Review/verification only; no application code modified; no push, PR, merge, deploy, remote migration, Cloudflare operation or Phase 8.
- **Verification on commit `43a7d3e`:** `npm run check` — lint ✓, typecheck ×3 ✓, **1417/1417 (70 files)**; `npm run build` clean; eager entry re-measured **raw 417,794 B / gzip 127,366 B** (+20.6 kB / +≈4.7–5.1 KB gzip vs Phase 6 `eeded31`; wiring-only, D-P7-8); 0 validator references in the eager chunk; contract routes dynamic-import; validator only in lazy chunks. OpenAPI **3.1.0 / 1.2.0 / 42 operations / 27 ErrorCodes / four contract paths** re-verified; no migration/table/binding/dependency added; `0013` local-only; production stays `schema_version` 12; dist leak scan clean (no `CONTRACT-00[1-7]`, no reveal fragments, all historical answer strings absent).
- **F-C8 boundary (verified for real):** `internalDocument` has exactly one call site (the validate workspace live branch, `{ internalDocument: true }`); the server never passes options (grep); the payload budget is not widened; the privileged path validates only the literal same-origin `/openapi.json`; learner schemas/expectations stay under normal budgets — boundary is structural.
- **Exact scores:** worked example 100 PASS · false-negative 65 FAIL (C6=0) · each of id/description/categorySlug/categoryName as extra required ⇒ 65 FAIL · 8/9 near-clone 65 · 9/9 clone 60 · optional extra 100 PASS · const→enum / integer→number / reordered required ⇒ 100 PASS · closed 65 · vacuous 45. Compatibility engine re-verified: independent identical changes at distinct paths remain distinct; shared-$ref duplicate collapses with origin proof; one-sided `type`/`anyOf`/`oneOf`/`allOf`/boolean `items` ⇒ deterministic review, never silent compatible; byte-equal composites emit none; R1/R9 locus semantics intact; output byte-deterministic; ledger fixture outputs unchanged.
- **Browser matrix (local isolated build, headless Chrome over CDP):** 5 contract routes × 2 themes × 4 widths = **40/40 PASS** (zero horizontal overflow, zero console errors, zero page exceptions; screenshots captured to /tmp/opencode/review-shots, inspected); **14/14 functional PASS** — live `/openapi.json` red/green validate, all three compare pairs with correct loci (REVIEW REQUIRED / BREAKING / BREAKING), consumer guided verify and clean-mode `provider-product-v2-latest` alias holds, exercise check-work pass, reveal gated pre-submit, reduced-motion honoured. hunt-contract-002 probe remains 13/13 from the correction session (not re-run; no new attempts minted).
- **Docs:** plan §21 and exit audit §22 appended (final review evidence, deviation recommendations); PROJECT_STATE §1 updated. Deviation recommendations: D-P7-8 — **accept** (or lazy-wiring split first, do not rearchitect in release); F-C7 — **accept with disclosure** (ReDoS residual; no honest JS fix; the planned ReDoS fixture is unimplemented — recorded, not claimed); D-P7-1 — **accept** (criteria 13/14/15 unreachable under pure weights; caps validated). Criterion 28 re-verdict **PASS (local isolated)**; criterion 29 **PARTIAL** (waived only by D-P7-8 acceptance); criterion 31 **PASS**; all other criteria PASS.
- **Boundaries:** the only changes this session are documentation (`docs/phase-7-exit-audit.md`, `docs/phase-7-contract-testing-plan.md`, this file); no `src/` or test files modified; ancestry preserved; `main`/`origin/main` @ `eeded31`; backup branch intact; working tree otherwise clean. Release remains NOT authorized — maintainer sign-off on D-P7-8/F-C7/D-P7-1 is required before the separate release sequence (verified pre-migration export → apply `0013` on production → `npm run check && npm run build && npx wrangler pages deploy dist` with explicit approval → production acceptance with skipped-check disclosure).

### 2026-11-17 — Phase 7 preparation (docs-only): plan restored to `feat/phase-7-contract-testing-lab`; project documentation reconciled; implementation NOT started

- **Authorization:** the Phase 7 pre-implementation preparation brief (this session). Documentation-only preparation: no Phase 7 features, dependencies, migrations, routes, fixtures or tests were implemented; no push, merge or deploy; no Cloudflare resource, production data or migration was touched; no branch or commit was reset, rebased, deleted or rewritten.
- **Baseline re-verified this turn:** `main` == `origin/main` == `eeded31fd9fe5cd20789e037ffabbf5811412945` ("Phase 6 M2: Database Learning, Testing & Bug Hunts", merge of PR #10); `feat/phase-7-contract-testing-lab` @ `14e6a03` ("docs: record phase 7 branch baseline and git reconciliation") branched from `eeded31`; working tree clean before and after.
- **Phase 6 release state (authoritative; supersedes every pre-release "production stays at schema 11" / "M2 not merged/deployed" statement in this file, AGENTS.md and README.md — those are historical log entries accurate only at their time of writing):** M1 merged via PR #9 (`94cc7fa`); M2 merged via PR #10 (`eeded31fd9fe5cd20789e037ffabbf5811412945`); migration `0012_sql_lab_schema.sql` (zero DDL — `app_meta` `schema_version` 11 → 12) applied to production D1 on 2026-11-17 after a verified pre-migration export (`npx wrangler d1 export qa-practice-lab-db --remote` → `/tmp/opencode/qa-practice-lab-db-pre-0012.sql`, 41,408 bytes, `schema_version` 11 before the change); the merged `main` (source `eeded31`) was deployed to Cloudflare Pages — deployment **`2c32a721-8374-46af-8a20-e560839f88b1`**, alias `https://qa-practice-lab.pages.dev`; `/api/health` reports `schemaVersion: "12"`; production acceptance passed (route smoke, headless-Chrome probe 18/18, hint/reveal gates, auth boundaries). The full release evidence is preserved on the backup branch (`3e0e5e7` and the `docs/phase-6-exit-audit.md` §14 release addendum); the exit audit on this branch is intentionally left as the audit-time record.
- **Plan restored:** `docs/phase-7-contract-testing-plan.md` was restored onto this branch from `backup/unpublished-phase6-7-docs` using `git show backup/unpublished-phase6-7-docs:docs/phase-7-contract-testing-plan.md` (exact contents; the five unpublished commits were **not** cherry-picked, the backup branch was **not** merged, no other backup file was restored). Byte-for-byte verification: SHA-256 of the restored file equals SHA-256 of the backup blob (`dabe5bc9edfd1b53c7f23ce90f003e299c49325b`, 108,380 bytes). Plan integrity checked against the preparation brief: shared browser/server validation with the server authoritative (§4.1–4.2; shared wrapper `src/shared/contractValidation.ts`; `@cfworker/json-schema@^4.1.6` dependency decision, ajv rejected), compatibility rules **R1–R21** (§4.4), consumer/provider rubric **C1–C7** (§4.5.2), **24** exercises (8/9/7; §7), **seven** contract bug hunts `hunt-contract-001…007` (`kind: 'contract'`; §8), **four** new endpoints (`POST /api/v1/contract/validate|compare|verify-consumer|evaluate`; §5.1), OpenAPI **`info.version` 1.2.0** with exactly **42 operations** and no new `ErrorCode`s (§5.2–5.3), security considerations (§10) and free-tier/abuse constraints (§11), **one** implementation milestone `P7 — Contract Testing Lab` with six ordered blocks (§13), **32** measurable acceptance criteria (§16), explicit non-goals (§15) and open decisions for maintainer approval **D1–D10** (§18). No technical decision in the approved plan was rewritten.
- **Documentation reconciled this turn:** `PROJECT_STATE.md` (§1 snapshot, §9 roadmap Phase 7 row + "Phases 5–6 complete; Phase 7 planned" line, §11 this entry + Phase 6 release entry, §13 resume prompt, §15 status/boundary, §16 branch-baseline update), `AGENTS.md` (Phase 6 merged/deployed bullet; Phase 7 planned-not-implemented bullet; Workflow section), `README.md` (production line, Phase 7 paragraph, migrations range `0001..0012`, "Deployment status" section).
- **Backup preservation:** the five unpublished documentation commits remain reachable from **`backup/unpublished-phase6-7-docs`** (tip `a6c5c2a`; `main`…`backup/unpublished-phase6-7-docs` diff touches only `AGENTS.md`, `PROJECT_STATE.md`, `README.md`, `docs/phase-6-exit-audit.md`, `docs/phase-7-contract-testing-plan.md`). **The backup branch must not be deleted, pushed or merged.** Its contents are not needed for Phase 7 implementation beyond the restored plan; the released-production documentation it carries is summarised in this file and in AGENTS.md/README.md.
- **Phase 7 boundary (unchanged):** PLANNED, NOT IMPLEMENTED. No Phase 7 code, dependency, migration, route, fixture or test exists; nothing about Phase 7 is deployed; production deployment is **not** authorized as part of Phase 7 implementation; implementation begins only on explicit maintainer approval of `docs/phase-7-contract-testing-plan.md`. Phase 8 must not be started. `main` was not modified by this turn and remains == `origin/main` == `eeded31`.
- **Verification (docs-only):** `git status`/`git diff` inspected before commit; restored-plan SHA-256 compared against the backup blob; plan checklist verified by inspection (see above). `npm run check` re-run after the edits: **lint ✓, typecheck ×3 ✓, 1106/1106 tests (60 files) green** — unchanged from the Phase 6 release baseline; no application file was modified (docs-only).
- **Commit:** `docs: restore phase 7 plan and prepare implementation baseline` on `feat/phase-7-contract-testing-lab`. Not pushed; no PR.
- **Exact next action:** maintainer review of `docs/phase-7-contract-testing-plan.md` — approve (implementation may then begin as the single `P7` milestone on explicit instruction, on `feat/phase-7-contract-testing-lab` or a fresh branch per the plan) or request changes. Do not implement Phase 7, do not push, do not deploy. **Superseded by the 2026-11-17 Phase 7 implementation entry above — the implementation has landed and is verified (`docs/phase-7-exit-audit.md`); next action is maintainer review of the implementation.**

### 2026-11-17 — Phase 6 RELEASED TO PRODUCTION: migration `0012` applied, deployed, production acceptance passed (2026-11-17; condensed record — full evidence preserved on the backup branch)

- **Authorization:** the maintainer explicitly authorized the Phase 6 production deployment and the production D1 migration.
- **Source:** built and deployed from the merged production source commit **`eeded31fd9fe5cd20789e037ffabbf5811412945`** (PR #10 merge commit on `origin/main`) via a detached worktree — never from local unpublished commits.
- **Pre-migration backup (mandatory gate, passed):** D1 `qa-practice-lab-db` (`928b4ed6-6284-46a2-b374-f1c569c1affe`, APAC) verified by name/UUID; production `schema_version` 11 before the change; only `0012_sql_lab_schema.sql` pending. Export taken with `npx wrangler d1 export qa-practice-lab-db --remote` → **`/tmp/opencode/qa-practice-lab-db-pre-0012.sql`** (41,408 bytes, 20 tables, `app_meta.schema_version = 11`); export inspected and verified before any migration ran. Backup retained (do not commit).
- **Migration `0012_sql_lab_schema.sql` (zero DDL):** a single `app_meta` bump (`schema_version` 11 → 12); applied to production D1 only. Post-migration (read-only): `schema_version` = **12**; `d1_migrations` id 12; "No migrations to apply!"; application tables/data intact.
- **Deploy:** deployment **`2c32a721-8374-46af-8a20-e560839f88b1`** (Production, branch `main`, source `eeded31`, 2026-11-17); alias `https://qa-practice-lab.pages.dev`. No new Pages project/D1/binding/secret; no unrelated change.
- **Production acceptance (2026-11-17):** HTTP 200 on key routes; `/api/health` → `{"status":"ok", … "schemaVersion":"12"}`; `/openapi.json` → 3.1.0, `info.version` 1.1.0, 38 operations; headless-Chrome CDP probe **18/18** (hub + 36 exercises, playground seed/WASM/timeout-guard/reset, reference solution 100/100 submitted, zero console errors); hint ladder 409-gated and ordered unlocks; reveal gate (403 until submitted, 200 after); auth boundaries intact (wrong-password 401; admin 401); bug-hunt mode deliberately NOT started (hunt-cap hygiene); both-themes × 4-widths visual regression not re-run (no CSS changes).
- **Local artefacts retained:** pre-migration export at `/tmp/opencode/qa-practice-lab-db-pre-0012.sql` (outside the repo; do not commit).
- **Full evidence** (release addendum `docs/phase-6-exit-audit.md` §14, production acceptance details, skipped checks and their rationale) is preserved on **`backup/unpublished-phase6-7-docs`** (`3e0e5e7`, `a6c5c2a`) — this branch carries the condensed record only.

### 2026-11-17 — Phase 6 M2 — Database Learning, Testing & Bug Hunts: IMPLEMENTED, VERIFIED, committed on `feat/phase-6-m2-database-learning` (NOT pushed/merged/deployed)

- **Scope:** the complete M2 milestone. Branch created from `origin/main` @ `94cc7fa` (verified `git fetch origin main`; local docs commit `c899e17` preserved on `main`, NOT included, NOT pushed — it remains the only commit ahead of `origin/main` on `main`). Working tree clean at branch creation; M2 work delivered as one focused commit at milestone completion.
- **Delivered (plan §15 M2 tasks, all ten):**
  1. Server registries + routes: `src/server/sqlExercises.ts` (36 compiled expected specs + server-only reference solutions/explanations), `src/server/sqlEvaluate.ts` (result-based comparison engine: multiset/ordered, integer-exact cents, NULL-safe, CI column names, collate rules, numeric tolerance, all-or-nothing rubrics, 70 pass threshold, specific feedback), `src/server/sqlHints.ts` (44 3-level ladders), `src/server/sqlReveals.ts` (44 gated reveals with solution+explanation), `src/server/sqlSeedDelta.ts` (8 compiled deltas), `src/server/attemptTargets.ts` (unified hunt/exercise attempt lookup), `src/server/sql.ts` (`POST /sql/exercises/:id/start` — mints a clean guest session when missing, mirroring hunt-start semantics; `POST /sql/evaluate` — result-envelope only, 30/min scoped cap, 1 MB cap honored; `GET /sql/hunts/:huntId/seed` — bug-hunt-mode-only compiled delta, 30/min, 403/404 indistinguishable outside), `app.ts` (evaluate-only 1 MB body cap), Phase 3/4 hints/reveals reused byte-compatibly via unified lookup.
  2. `db/migrations/0012_sql_lab_schema.sql` — **zero DDL** (`app_meta` 11→12 + rationale header); local D1 applied and `/api/health` reports `schema_version` **12**; fresh-install and upgrade tests green; production untouched.
  3. Client: `src/data/sqlExercises.ts` (36 defs), `src/pages/DatabaseExercisePage.tsx` + `src/features/database/ExerciseWorkspace.tsx` (instructions docked left, Run/Check work, Reset, HintLadder, gated reveal, attempt chip), new guide `guide-database-testing-sql` in `src/data/guides.ts`, database track CTA → `/database`, `relatedGuideIds` wiring.
  4. QA scenarios wired: `db-order-consistency` → ready/runnable (clean), `db-orphaned-carts` → ready/runnable with `huntId: 'hunt-db-001'`; **7 new wired database bug-hunt scenarios** (`db-duplicate-customers`, `db-order-total-drift`, `db-stock-audit`, `db-missing-payment`, `db-line-totals`, `db-stock-boundary`, `db-vanished-customer`); `recommendedHuntScenarioIds` extended (difficulty-ascending); `HUNT_CURRICULUM` +8 learner-safe entries; content tests extended and green.
  5. Bug hunts: `hunt-db-001…008` registered in `HUNTS` with `kind: 'sql'`, `defectIds: []`, `scenarioId`; deltas (SQL INSERTs/UPDATEs/DELETE with FK handling) apply cleanly to the snapshot; determinism test-enforced (double-apply → byte-identical export; corruption never a no-op); `docs/bug-hunt-catalogue.md` gained the §SQL section (expected/actual per hunt).
  6. Progress: `/progress` **Database Testing** section (exercises + SQL hunts, scenario-linked rows where wired, plain text + exercise deep link otherwise); `buildHuntEntries` iterates all attempt targets (additive; `scenarioId` now optional); recommended path carries the 8 db hunts; guest/account parity preserved.
  7-8. Copy/truncation/error/empty states audited in-browser; explorer unchanged; both-theme × 4 widths verified; reduced-motion shot clean; zero horizontal overflow (5 routes × 2 themes × 4 widths); runtime contrast audit — all audited pairs ≥4.5:1.
  9. Regression: `npm run check` green — lint ✓, typecheck (3 projects) ✓, **1106/1106 tests (60 files)** vs 927 on `main` (+179); `npm run build` clean (wasm 688 KB raw / 329 KB gzip; seed 120 KB; lazy `/database` chunks ≈ 15.8 KB gzip incremental; main index 397 KB / 122.66 KB gzip, +5.5 KB gzip vs M1 — shared API client hoisting). Three intentional test-expectation updates (hunts 10→18, OpenAPI 35→38 ops, schema 11→12); everything else additive only.
  10. Docs: `docs/phase-6-exit-audit.md` (full criterion-by-criterion verdicts: 8 PASS, 1 NOT VERIFIED (§12.2 #4, M1 evidence only), 1 deferred (production smoke — no deploy, by boundary)); plan updated with §19 implementation decisions & deviations; `docs/bug-hunt-catalogue.md` §SQL; README Phase 6 paragraph; `AGENTS.md` status line; this entry.
- **Verification (production build, Chrome 155 over CDP):** two probe scripts; **42/42 checks pass** across both — hub renders (grid/bands/facets/hunt cards), exercise pages pass/fail/DML/rollback paths, hint ladder unlock + 200 restore, give-up reveal with solution shown, bug-hunt flow (start → corrupted sandbox with delta applied → report filed → deterministic evaluation → reveal unlocked), progress Database Testing section renders and shows the passed exercise, seed-blocked error state + working Retry, unknown-exercise honest 404. Both themes × 375/768/1024/1440 screenshots inspected. Zero unexpected console/network problems (gated 401/403s excluded as documented design).
- **Git/commit:** one focused implementation commit on `feat/phase-6-m2-database-learning`; NOT pushed, no PR, NOT merged, NOT deployed, no Cloudflare changes, no production D1 access, no remote migration; `0012` applied to local D1 only (`schema_version` 12). The local docs commit `c899e17` remains on `main` — preserved, unpushed, not included in M2.
- **Exact next action:** Phase 6 integrated review, PR and merge (push/PR/merge/deploy only on explicit maintainer approval; release always a separately approved step, with migration 0012 applied to production after a pre-migration export — the Phase 5 protocol).
- **Release state after review:** **merged via PR #10 (`eeded31`) and RELEASED TO PRODUCTION 2026-11-17 (migration `0012` applied to production D1; production `schema_version` 12; deployment `2c32a721-8374-46af-8a20-e560839f88b1`) — supersedes the pre-release boundary and next-step lines above. See the 2026-11-17 release entry at the top of §11.**

### 2026-11-17 — Phase 6 M1 — SQL Engine, Playground & Datasets: IMPLEMENTED, VERIFIED, committed on `feat/phase-6-m1-sql-engine` (NOT pushed/merged/deployed)

- **Scope:** Phase 6 M1 only. **No M2**: no exercises, no evaluation endpoints, no bug hunts, no migration 0012, no progress integration, no server/D1/auth/production changes. No push, PR, merge or deployment. Production remains the Phase 5 release (`schema_version` **11**).
- **Baseline:** branch created from `main` @ `98ce4de` (planning commit, `main` == `origin/main` + 1 local docs commit); working tree clean at branch creation; M1 commit is the first and only commit on the branch.
- **Dependencies (only two new, both approved):** `sql.js@1.16.0` (MIT, SLSA provenance), `@types/sql.js@1.4.11`. `SELECT sqlite_version()` → **3.54.1** (recorded at kickoff per the plan).
- **Delivered (plan §15 M1 checklist):** (1) deterministic seed generator `scripts/generate-sql-seed.mjs` (mulberry32(20261117), explicit ids, `--check` mode) → committed `public/datasets/meridian-outfitters.sql` (**120 KB**, 1,419 rows: 8 categories / 42 products / 42 inventory / 118 customers / 151 addresses / 228 orders / 602 items / 228 payments; integer-cents money; ISO-8601 UTC timestamps; FK/UNIQUE/CHECK enforced; **12 documented logical anomalies DQ-01..DQ-12**; byte-identity test); (2) `src/lib/sql/{engine.ts,worker.ts,client.ts,protocol.ts,statements.ts,classify.ts,tokenize.ts,seed.ts}` — engine boundary at `engine.ts` (Node-testable, takes wasm bytes), module Web Worker, main-thread client with **3.0 s wall-clock terminate + automatic reseed**, correlation ids, stale-response drop, `PRAGMA foreign_keys=ON` at engine open; (3) `src/components/ui/SqlEditor.tsx` — hand-rolled textarea-over-highlight editor (no editor dependency), Tab indents, ⌘/Ctrl+Enter runs, Esc blurs; (4) `src/features/database/{SchemaExplorer.tsx,ResultsTable.tsx,SampleQueries.tsx}` + `src/pages/{DatabaseHubPage.tsx,DatabasePlaygroundPage.tsx}`; routes `/database` + `/database/playground` (lazy), one **Database** nav entry after API Lab (icon `database`); (5) safeguards wired end-to-end: 1,000-row/statement cap (truncated notice), 50-statement cap (pre-flight + worker re-check), 100 KB query cap, 10 KB/cell truncation, **≤1 MB result payload cap**, `ATTACH`/`DETACH`/`VACUUM INTO`/`writable_schema`/`load_extension(` blocked by the pre-flight classifier (advisory UX layer; WASM cage is the boundary — documented); (6) copy TSV/CSV with formula-injection guard + RFC-4180 quoting (`src/lib/copy.ts`); clear results / clear editor (confirm) / reset database (worker recreation + full reseed); schema explorer with PK/NN/UNIQUE/CHECK chips, indexes, FKs, DDL toggle; mobile tabs ≤768px; both themes; reduced-motion verified by emulation.
- **Verification:** `npm run check` green — lint ✓, typecheck ✓ (three projects; new tsx test files added to the app project's include list and excluded from the functions project, mirroring the existing tsx pattern), **927/927 tests (52 files, +90 vs main's 837)**: seed integrity (counts, FK/UNIQUE/CHECK, all 12 DQ classes present, structural violations zero, byte-identity), engine (multi-statement index reporting, 1,000-row cap, cell cap, rollback, FK enforcement, schema introspection incl. DDL-unique chips and CHECK parsing, byte-identical reseed export), classifier/statements, copy guard, client (mocked-worker timeout terminate+reseed, stale-drop, dispose), SSR markup (hub/playground/results/explorer/editor). `npm run build` clean; **Playground verified end-to-end in headless Chrome over CDP against the production build** served via `wrangler pages dev dist`: hub + playground render, **zero console errors**, query run in-browser (118 customers), **infinite CTE terminated at 3,262 ms with automatic reseed and post-timeout recovery**, both themes × 375/768/1024/1440 screenshots inspected (hub + playground + results panel), reduced-motion emulation shot clean. `git diff --name-only` vs `main`: **zero changes under `src/server/` and `db/migrations/`** ✓.
- **Measured sizes (build artifacts):** seed asset **123 KB** (26 KB gzip; budget ≤300 KB ✓, seed test asserts); wasm **676 KB raw / 329 KB gzip** (budgets ≤1.5 MB raw, ≤600 KB gzip ✓); worker chunk 47 KB raw / 17 KB gzip; `DatabasePlaygroundPage` chunk 27.23 KB (9.01 KB gzip); `DatabaseHubPage` chunk 3.92 KB (1.64 KB gzip); main index chunk 378 KB (117 KB gzip, +0.6 KB vs main) — the "/database incremental JS ≈ 11 KB gzip, wasm lazy on /database* only" budgets are met.
- **Known limitations / unverified:** the 3 s timeout is verified end-to-end once (3,262 ms, infinite `WITH RECURSIVE` CTE) and via mocked-worker unit tests — not additionally profiled beyond that; copy-to-clipboard buttons are unit-tested (headless Chrome lacks clipboard permission) but not click-tested in this probe; reduced-motion verified by emulation screenshot (M1 UI ships no animation); offline-after-first-load not tested (no service worker exists); `npm audit` still reports 7 moderate dev-only advisories (unchanged from main); a vitest/esbuild JSX-transform inconsistency was worked around deterministically by using named `createElement` imports in the new tsx test files (files in `tsconfig.app.json`'s include get the automatic runtime at type level but the two toolchains disagreed per file — recorded here for future maintainers).
- **Files changed:** `eslint.config.js` (+scripts/*.mjs node globals, +tests/**/*.tsx), `package.json`/`package-lock.json` (2 deps), `tsconfig.app.json` (+4 tsx tests + `tests/lib/sql-client.test.ts`), `tsconfig.functions.json` (exclusions + declaration pickup), `src/app/App.tsx`, `src/lib/navigation.ts`, `src/styles/{global.css,database.css}`, `src/components/ui/SqlEditor.tsx`, `src/features/database/*`, `src/pages/Database{Hub,Playground}Page.tsx`, `src/lib/{sql/*,copy.ts}`, `src/shared/sql.ts`, `scripts/generate-sql-seed.{mjs,d.mts}`, `public/datasets/meridian-outfitters.sql`, tests (14 files). Zero `src/server/`/`db/migrations/` changes ✓.
- **Git state:** committed on `feat/phase-6-m1-sql-engine` (one focused commit); not pushed, no PR, no merge, no deploy. Working tree clean after commit.
- **Blockers:** none. **Phase 6 M2 has NOT started.**
- **Exact next action:** on explicit maintainer instruction, start **Phase 6 M2 — Database Learning, Testing & Bug Hunts** (branch `feat/phase-6-m2-database-learning` off updated `main` after M1 merge; implement plan §15/M2; server routes under `/api/v1/sql/*`, migration `0012` as `app_meta` bump only; endpoint: production release is a separate, explicitly approved step). M1 does **not** ship until reviewed; do not start M2 in the same session.

### 2026-11-17 — Phase 6 planning: Database & SQL Testing Lab plan written and committed (planning only; NO implementation)

- **Scope:** planning only. **No application code, dependencies, migrations, Cloudflare resources, push, PR, or deployment.** Production was the Phase 5 release at planning time and is untouched by the planning turn (Pages `qa-practice-lab`, D1 `qa-practice-lab-db`; `schema_version` **11** at the time of writing — since advanced to **12** by the 2026-11-17 Phase 6 release; see the release entry at the top of §11).
- **Starting state verified:** branch `main` @ `04974d0` (docs commit on top of the Phase 5 release `3ecfb41`); `git fetch origin` clean; `main` == `origin/main`; working tree clean. `AGENTS.md`, `PROJECT_STATE.md` and the repo were inspected as instructed; the ui-ux-pro-max skill was loaded and its `--design-system` query run before any frontend design decisions were written into the plan (output independently confirmed the existing dark-workspace/JetBrains Mono/IBM Plex Sans direction). The `database-testing` track, the two placeholder scenarios (`db-order-consistency`, `db-orphaned-carts`) and the absence of a database guide were verified in `src/data/*`. The `hunt_attempts`/hints/reveals/report-evaluator/progress architecture reuse points were verified in `src/server/*`, `src/shared/learning.ts`, `db/migrations/0010_hunt_attempts.sql` and `tests/*`. No repository checks were re-run (planning-only turn; the Phase 5 release baseline was verified at 837/837 by the release).
- **Plan created:** `docs/phase-6-database-testing-plan.md` — objectives/learner outcomes; existing-architecture integration map; sql.js Web-Worker data-plane / Hono control-plane / static seed-plane split; sql.js@1.16.0 recommendation with trade-offs vs official `@sqlite.org/sqlite-wasm` and `wa-sqlite`; "Meridian Outfitters" snapshot (8 tables, ~1,400 rows, FK/UNIQUE/CHECK enforced, 12 documented logical anomalies, generated + committed seed with byte-identity test); hard safeguards (3 s worker timeout with terminate+reseed, 1,000-row cap, 50-statement cap, ATTACH/DETACH/VACUUM INTO/writable_schema blocked, 1 MB result cap); 36 exercises (beginner/intermediate/advanced) with full topic coverage matrix and result-based (never SQL-text) evaluation, pass ≥70; 14 QA database-testing scenarios; 8 deterministic database bug hunts (`hunt-db-001…008`, server-only corruption deltas, `hunt_attempts` reuse, existing report evaluator, no 20/day cap for `kind:'sql'`); progress integration via unified registry iteration (guest=session-ephemeral, account=customer-scoped, `/progress` Database Testing section); UI scope extending the existing `data-surface="workspace"` idiom (3 new lazy routes `/database`, `/database/playground`, `/database/exercises/:exerciseId`, one new nav entry; no Tailwind/shadcn/icons/chart library); measurable acceptance criteria; free-tier analysis; security/privacy threat table; **exactly two milestones** (M1 — SQL Engine, Playground & Datasets; M2 — Database Learning, Testing & Bug Hunts) with per-milestone tasks and checkable completion criteria; risks/dependencies/limitations; explicit non-goals and deferred functionality.
- **Key decisions (full rationale in the plan):** browser-isolated SQLite/WASM only — learner SQL never reaches D1 or any network; canonical seed is a generated, committed static asset with a deterministic mulberry32 generator; hunt corruption deltas are compiled server-side code returned on-demand to bug-hunt sessions only (never in `public/`/bundle); solutions/expected rows are server-only (leak-lint extended); SQL hunts register in `HUNTS` with a `kind: 'sql'` discriminator and bypass the 20/IP/UTC-day UI hunt cap (reserved for the ten interactive hunts); migration `0012` is a `schema_version` bump only if needed at M2 (zero DDL — `hunt_attempts` reused as-is); phase exit = two milestones merged in order, deployment always a separately approved step.
- **Why two milestones is correct:** M1 (engine + playground + datasets) is independently verifiable with zero server/schema changes; M2 (learning content, evaluation, hints/reveals wiring, hunts, progress, audit) builds strictly on it. Splitting further would ship half-features; merging would break one-milestone-per-session discipline. Consolidation map is in the plan (§15).
- **Files changed:** `docs/phase-6-database-testing-plan.md` (new); `PROJECT_STATE.md` (this entry + §1/§9/§10/§13/§15 updates). No source, config, test, migration, or dependency changes.
- **Tests/checks actually performed:** none re-run (planning-only). Registry queries verified reachable: `npm` metadata for sql.js 1.16.0 (MIT, SLSA provenance) fetched read-only for the plan's version reference. UI-UX-pro-max `search.py` queries executed per the skill contract before writing frontend design decisions (`--design-system` and `--stack react`).
- **Git state:** single focused planning commit on `main` (this turn); not pushed, no PR, no merge, no deploy.
- **Blockers:** none. **Phase 6 implementation has NOT started.** The plan awaits explicit maintainer instruction; the exact next action is Phase 6 M1 implementation.
- **Exact next action:** on explicit maintainer approval, start **Phase 6 M1 — SQL Engine, Playground & Datasets** (branch `feat/phase-6-m1-sql-engine` off updated `main`; read the plan §15 M1 checklist; verify `SELECT sqlite_version()` at kickoff; add `sql.js` + `@types/sql.js` as the only new dependencies; no server/schema/production changes; end with `npm run check` + both-theme 4-width verification + committed-or-documented state; do not start M2 in the same session).

### 2026-11-16 — Phase 5 RELEASE COMPLETE: PR #8 merged, migration 0011 applied to production, deployed, production acceptance passed (2026-11-16, explicit maintainer authorization)

- **Scope:** the maintainer-approved Phase 5 production release only. No new features; no other migrations; no Cloudflare configuration changes; no Phase 6 work; nothing beyond the approved gates was executed (no destructive SQL, no new resources, no secrets, no load tests, no hunt journeys against production).
- **PR #8 — https://github.com/thisishamza/qa-practice-lab/pull/8** (“Phase 5 M3: Hardening and Exit Audit”; base `main`, head `feat/phase-5-m3-exit-audit`; 2 commits `7b224ed`, `1b51f06`; 7 files, +438/−17, all P5-M3 scope; mergeable `clean`; branch `main` not protected — no required checks, repository has no CI, consistent with PRs #5–#7). Independent fresh-context review of the authentication-critical surface (`customer.ts`, `apiTokens.ts`, `auth.ts`, `0011_api_tokens.sql`, hunt isolation) returned **NO RELEASE-BLOCKING ISSUES** (LOW/INFO observations: bearer-only logout no-op (documented), mint relies on caller for TTL clamp, optional-attach checkout treats invalid Bearer as anonymous, all-account tokens revoked at sign-out (documented), no per-account token cap (documented §13 item 5), one duplicated hex-regex nit, silent `UPDATE app_meta` no-op if row missing (consistent with 0007–0010)); the recommended two-person review could not be performed in-session and the independent-agent review is recorded as such in `docs/phase-5-exit-audit.md` §17. Firefox/WebKit remain untested (Chrome over CDP only).
- **Merge:** method `merge` (repository convention); merge commit **`3ecfb4110e4acc230d5d9640d45f85b6bc57b492`**; PR state `merged`; local `main` fast-forwarded (`3b5c090` → `3ecfb41`); P5-M3 commits confirmed ancestors of `main`; working tree clean; `npm run check` on merged `main` **837/837**; `npm run build` clean (index JS 377.55 kB / gzip 116.69 kB).
- **Production D1 (`qa-practice-lab-db`, UUID `928b4ed6-6284-46a2-b374-f1c569c1affe`, binding `DB`):** preflight verified remote history 0001–0010, `schema_version` 10, health ok, only `0011` pending. **Backup:** `npx wrangler d1 export qa-practice-lab-db --remote` → `/tmp/opencode/qa-practice-lab-db-pre-0011.sql` (40192 bytes, 175 statements, `d1_migrations` 0001–0010) — verified after download. **Migration:** `npx wrangler d1 migrations apply qa-practice-lab-db --remote` → `0011_api_tokens.sql` ✅. Post-check (read-only): `schema_version` = **11**; `api_tokens` + `idx_api_tokens_customer` + `idx_api_tokens_expiry` present; `api_tokens` rows = 0; `migrations list --remote` → “No migrations to apply!”. No unrelated migration applied; Phase 4 code verified not to reference `api_tokens`; the migration is additive and old code remains valid against it.
- **Deployment:** `npx wrangler pages deploy dist --project-name qa-practice-lab --branch main` → **deployment `aaa0e2a6-2f13-47e1-91b5-cac38c4d2765`** (Production, branch `main`, source `3ecfb41`, https://aaa0e2a6.qa-practice-lab.pages.dev, status success per `wrangler pages deployment list`). Production alias `https://qa-practice-lab.pages.dev` serves the release (`/api/health` → `schemaVersion: "11"`).
- **Production acceptance (bounded, ~17:04–17:10 UTC; headless system Chrome over CDP — this machine has no IPv6 connectivity, so Chrome needed `--disable-quic` and IPv4 `--host-resolver-rules`; curl over HTTP/2 unaffected):** `/`, `/api-reference`, `/api-lab`, `/practice`, `/login`, `/progress` render with correct h1s and **zero console errors**; `GET /api/health` 200 (schemaVersion 11); `/openapi.json` 200 `application/json`, parses, **35 operations**; static assets 200; guest `GET /api/v1/account` 401; malformed Bearer 401 `unauthorized`; guest `GET /api/v1/admin/inventory` 401; clean catalogue 200 (40 products); `/api/v1/practice/hunts` lists 10 hunts incl. the three Phase 5 hunts; **token lifecycle** (synthetic `amara.okafor@example.com`): sign-in 200 → mint **201** (60 s TTL; raw token held only in an ephemeral file, deleted afterwards) → `Bearer GET /api/v1/account` **200** → logout 200 → Bearer replay **401** → production `api_tokens` rows back to **0**. No hunt started in production; no shared production data mutated; no unexpected 5xx. **Transient anomaly:** one early GET of `/openapi.json` from a single edge PoP returned the 1506-byte SPA shell; HEAD/GETs from SIN/KHI returned correct `application/json` immediately after and consistently since (self-resolved; noted for the record).
- **Skips (recorded honestly):** production AUTHN-001/RBAC-001/MASS-001 hunt journeys and MASS-001 checkout (would create production practice rows; clean-mode boundaries verified read-only; full journeys passed 67/67 in the local probe); live `401 token_expired` production check (logout revoked before expiry; semantics covered by suite + local probe); signed-in `/progress` attribution in production (covered by suite + local probe); Firefox/WebKit untested.
- **Release documentation:** `PROJECT_STATE.md` (this entry + §1/§13), `README.md` (production header + Phase 5 paragraph), `AGENTS.md` (Phase 5 status), `docs/phase-5-exit-audit.md` (header, §14 executed checklist, §16 verdict, new §17 release addendum), `docs/phase-5-api-identity-plan.md` (§16 exact state). Documentation commit pushed to `main` after the release (distinct from the deployed source `3ecfb41`).
- **Final status:** P5-M3 merged ✅ · migration 0011 applied ✅ · Phase 5 deployed ✅ · production acceptance passed ✅. **Phase 5 is live at https://qa-practice-lab.pages.dev.** Phase 6 remains unstarted and requires explicit maintainer instruction.

### 2026-11-16 — Phase 5 P5-M3 complete: hardening, verification & Phase 5 exit audit (implemented, verified, committed; NOT pushed/merged/deployed)

- **Scope:** the final Phase 5 milestone (`docs/phase-5-api-identity-plan.md` §6 P5-M3). No new product features, no new dependencies, no Phase 6 work. **Nothing was pushed, merged, PR'd, applied to production D1 or deployed.** Production remains the Phase 4 release (commit `ac53fd0`, D1 `schema_version` **10**).
- **Branch:** `feat/phase-5-m3-exit-audit` — created from verified updated `main` @ `3b5c090` (branch/HEAD/tree clean; `git fetch origin` clean; local `main` == `origin/main`; migration `0011_api_tokens.sql` present; local D1 `schema_version` **11** confirmed via `wrangler d1 execute` and `migrations list` = "No migrations to apply!").
- **Starting state verified:** `npm run check` green (837/837 tests, 42 files); `npm run build` clean; baseline captured before changes.
- **Hardening (audit findings → fixes, all narrow):** (1) `public/openapi.json` — `info.description` claimed “No Bearer tokens exist in this phase”, contradicting the `bearerAuth` scheme, `POST /api/v1/auth/token` and the documented 401 `token_expired` vocabulary — **fixed** (sentence now documents the Bearer path accurately). (2) `src/features/api-reference/ApiReferenceView.tsx` — the "How to use this reference" callout repeated the same stale "there are no Bearer tokens in this phase" sentence to learners — **fixed** (copy now mentions the minted Bearer token helper). (3) `README.md` — production-status header described P5-M2 as "on the unmerged branch" though it merged via PR #7 — **fixed** as part of the docs refresh. No critical or high-severity security defect was found. Both code fixes re-verified (contract test, rebuild, browser probe).
- **Security/correctness review (integrated Phase 5 surface):** Bearer/cookie symmetry and precedence (Bearer present ⇒ cookie never consulted; invalid/expired Bearer ⇒ no cookie fallback; roles always from the stored customer row); opaque 256-bit generation, SHA-256-at-rest, one-time 201 display, 15–900 s clamp; expiry/revocation/logout semantics; suspended/deleted/orphaned matrix; shared login brute-force budget; sweep bounded/idempotent/never touches live rows; defect-branch reachability (all three Phase 5 hunts activation-bound to the hunting session; PATCH stays enforced; MASS-001 non-negative safe-integer floor and session-scope preserved, `orders` CHECK intact); MASS-001/RBAC-001/AUTHN-001 cross-session isolation; no shared mutable server state (`grep` clean); no defect ids/internals anywhere learner-reachable; token never in URLs/logs/storage/bundle; API Lab same-origin enforcement (absolute/protocol-relative/`..` refused **before any fetch**, `credentials: 'same-origin'`, 64 KB body cap, component-state-only history); copy-as-curl POSIX-quoted; contract re-parsed (35 operations; `bearerAuth`+`customerCookie` on all 7 protected operations; `x-internal` only on the staff sweep; `token_expired` documented).
- **Verification results:** `npm run check` **PASS** — ESLint clean, typecheck ×3 clean, **837/837 tests across 42 files**. `npm run build` **PASS** (typecheck + Vite; index JS 377.55 kB / gzip 116.69 kB). Migration verification: fresh `0001`→`0011` and upgrade `0001`–`0010`→`0011` (planted rows) both applied cleanly with the real files (schema_version 10→11, `api_tokens` + 2 indexes, planted `practice_sessions` preserved, FK cascade on customer delete verified); same two paths green inside `tests/server/api-tokens.test.ts`; local `npm run db:reset:local` re-run after browser probing. **Browser verification (system Chrome headless, fresh profile, ephemeral CDP probe — Firefox/WebKit NOT tested):** **67/67 checks pass** — API Reference (35 cards, 8 groups, 35 deep links, download, both themes, 375/768/1024/1440, no overflow, one h1); API Lab (signed-out notice; external/protocol-relative/`..` refused with zero fetches; live GET 200; breadth of headers; themes × widths); sign-in; token helper (mint, one-time display, "Use as Bearer header", Bearer round-trip 200, "Clear token"); expiry 401 `token_expired`; logout revocation replay 401; AUTHN-001 (hunt replay 200 → reset → clean replay 401); RBAC-001 (hunt GET 200, PATCH 403 → reset → clean GET 403); MASS-001 (hunt stores forged `totalCents`=1 with server subtotal; reset; clean ignores the field); `/progress` populated; `/practice` ten hunts; focus-visible; reduced-motion spot check; zero unexpected console errors. **Leak scans (dist/):** zero defect ids, zero `isDefectActive`/`findDefect`/`hint_mask`/`reportQuality`/`best_quality_score`/`token_hash`/`pbkdf2`/`api_tokens`/`DUMMY_PASSWORD_HASH`/`demo-amara-1001`; public hunt ids present by design.
- **Docs updated:** new `docs/phase-5-exit-audit.md` (all eight plan §13 exit criteria → PASS; explicit deployed/not-deployed statements; known limitations honestly recorded incl. Firefox/WebKit untested, no CSP, no per-account live-token cap, Bearer-only logout no-op, two-person review not performed); `docs/phase-5-api-identity-plan.md` gains §16 (P5-M3 outcome + deviations: none beyond the three copy/contract fixes; two-person review recorded as a release-gate recommendation); `README.md` production header + Phase 5 paragraph truthful (merged, audited, not deployed; production Phase 4); `AGENTS.md` Phase 5 status/workflow refreshed; `PROJECT_STATE.md` §1/§11/§13/§14 updated.
- **Exit audit verdict:** Phase 5 is **implementation-complete and release-ready**; **NOT deployed**. Release checklist (audit §14) written and deliberately **not executed** — production migration/deploy/merge require explicit maintainer approval.
- **Known limitations:** see `docs/phase-5-exit-audit.md` §13 (Firefox/WebKit untested; Chrome-only ephemeral probe; no CSP; no refresh tokens/rotation; no per-account token ceiling; Bearer-only logout revokes nothing; `/openapi.json` public static artifact; two-person review not possible in-session).
- **Commit:** one focused commit on `feat/phase-5-m3-exit-audit` — `7b224ed` (`feat: complete phase 5 exit audit`). One tiny follow-up documentation commit records this SHA in this file; the milestone deliverable is `7b224ed`.
- **Exact next action:** nothing without explicit maintainer instruction. If the maintainer approves the Phase 5 release: follow `docs/phase-5-exit-audit.md` §14 (merge → `wrangler d1 migrations apply qa-practice-lab-db --remote` for `0011` → deploy → production acceptance → record in §11) — each step explicitly approved. Otherwise Phase 5 awaits release approval; Phase 6 must not start implicitly.

### 2026-11-16 — Phase 5 P5-M2 integration: PR #7 created, reviewed, merged to `main` (documentation + integration only; NOT deployed)

- **Scope:** the maintainer-instructed integration of the completed P5-M2 milestone. No new features; no P5-M3 work; no migration applied to production; no dependency changes; no deployment, no Cloudflare operations, no production-configuration changes.
- **Starting state verified:** branch `feat/phase-5-m2-identity-hunts` @ `2b7350c` (`feat: add phase 5 identity depth and bug hunts`); working tree clean; `origin/main` @ `e5a5194`; `git merge-base origin/main HEAD` = `e5a5194` (feature branch based on the expected main history, no divergence, no unrelated commits); `git fetch origin` clean; the complete diff vs `origin/main` = **47 files, +2570/−136**, all inside the approved P5-M2 scope (`src/`, `tests/`, `db/` (0011), `docs/`, `public/openapi.json`, `README.md`, `PROJECT_STATE.md`); zero production-config changes (no `wrangler.jsonc`, no `package*.json`, no `.env`); openapi.json additions carry zero defect ids/hunt internals; grep of the diff surfaced no secrets (only the repository's public training fixtures).
- **Review (gates before PR):** token storage/lifecycle (SHA-256-only at rest asserted by test; one-time 201 mint; TTL clamp math; shared `login:<iphash>` budget; logout revocation; bounded sweep + extended local reset/cleanup scripts), Bearer/cookie resolution (Bearer precedence; no cookie fallback when a Bearer header is presented, verified by test and in-browser), database-derived roles/status only, suspended/deleted/revoked/expired matrix green; hunt isolation (AUTHN-001 active-hunt-only; RBAC-001 GET-only with PATCH untouched; MASS-001 session-scoped orders; clean mode unchanged); API Lab (memory-only token, explicit clear, no persistence anywhere); OpenAPI (35 operations, `bearerAuth`, `token_expired`, leak lint green); `PROJECT_STATE.md`/plan updated with the documented MASS-001 non-negative safe-integer deviation. No fixes were required during review.
- **Branch + PR:** branch pushed (`git push -u origin feat/phase-5-m2-identity-hunts`); no existing PR for the branch (checked first); **PR #7** created — https://github.com/thisishamza/qa-practice-lab/pull/7 — title "Phase 5 M2: Identity Depth and API Bug Hunts"; base `main`; head `feat/phase-5-m2-identity-hunts`; 1 commit (`2b7350c`); 47 changed files; description records the token lifecycle, Bearer integration, token helper, the three hunts, migration 0011 / `schema_version` 11, security/isolation guarantees, the 837/837 test result, build, both migration paths, the 38/38 browser probe, the MASS-001 deviation, and the explicit statement that no production migration or deployment is included.
- **Merge readiness:** `mergeable: true`, `mergeable_state: clean`; branch `main` is **not protected** (no required checks — the repository has no CI; consistent with PR #5/#6); zero reviews required or outstanding; no conflicts; 47/47 changed files in scope. No branch protections were bypassed.
- **Merge:** `merge_method: merge` (repository convention). Merge commit **`f7bf1c35ecbed219c933df1860fab10cc338a95c`** ("Merge pull request #7 from thisishamza/feat/phase-5-m2-identity-hunts"); PR state `merged`.
- **Local verification:** `git fetch origin` → `origin/main` advanced `e5a5194` → `f7bf1c3`; local `main` checked out and fast-forwarded (`--ff-only`); `2b7350c` confirmed ancestor of `main`; `git diff origin/main main` empty (identical); working tree clean; migration `0011_api_tokens.sql` present in merged source; local `schema_version` for the fresh local D1 remains 11 (migration applied locally during P5-M2; `main` itself carries the migration file).
- **Exact state:** `main` @ `f7bf1c3`; P5-M2 merged, **not deployed** (production remains the Phase 4 release `ac53fd0`, D1 `schema_version` 10). **Exact next action: P5-M3 (Hardening, verification & Phase 5 exit readiness) in a fresh session** — create `feat/phase-5-m3-exit-audit` from the updated `main`; do not begin without explicit instruction.

### 2026-11-16 — Phase 5 P5-M2 complete: synthetic practice API tokens, Bearer authentication, and the API/identity bug hunts (implemented, verified, committed; NOT pushed/merged/deployed)

- **Baseline and branch:** `main` verified clean and synchronized with `origin/main` at `e5a5194` ("docs: record phase 5 m1 merge"); P5-M1 confirmed merged (PR #6, merge commit `05f4870`) with its deliverables present (`/api-reference`, `/api-lab`, `public/openapi.json`, `api-catalog-pagination` ready). New branch **`feat/phase-5-m2-identity-hunts`** created from `main` @ `e5a5194` (recommended branch name per the task; the plan's generic recommendation of `feat/phase-5-m2-identity-depth` was superseded by the maintainer instruction). Nothing pushed, merged, PR'd or deployed; production D1 untouched (still Phase 4, `schema_version` 10); local D1 migrated `0010 → 0011` and verified.
- **Migration `0011_api_tokens.sql` (additive-only):** new `api_tokens` table (`id`, `token_hash` UNIQUE (SHA-256 at rest), `customer_id` REFERENCES customers ON DELETE CASCADE, `created_at` default, `expires_at`, `revoked_at` nullable) + `idx_api_tokens_customer` + `idx_api_tokens_expiry`; `schema_version` → **11**. Verified both paths with the fake-D1 harness: fresh 0001→0011 (schema 11, table and both indexes present) and upgrade 0001–0010 → 0011 with planted session rows (rows survive; schema 11). `npm run db:migrate:local` applied locally; health reports `schemaVersion: "11"`; `npm run db:reset:local` re-verified with the extended reset script; the production D1 was never touched.
- **`src/server/apiTokens.ts` (new, isolated):** mint (`crypto.getRandomValues`, 32 bytes → 64-char hex), SHA-256 at rest, `findLiveApiToken` (expired rows deleted in passing; revoked rows fail closed as unknown; mirrors sessions), `mintApiToken`, customer-scoped `revokeCustomerApiTokens`, `parseExpiresInSeconds` (default 900, truncated then clamped to [15, 900]; non-finite/non-numeric → 400). No credential parsing or token lookup lives outside this module and the resolver in `customer.ts`.
- **Bearer resolution (`customer.ts`):** `resolveCustomerContext` now prefers `Authorization: Bearer` when present (scheme case-insensitive, `\S+` token, trimmed) and never falls back to the cookie when a Bearer header is presented — missing, malformed, unknown or revoked Bearer answers `401 unauthorized`, an expired one `401 token_expired` (distinct, approved code). Roles/status come only from the stored customer row. The cookie path is unchanged (same 401/403/404 semantics). When the browser also presents a live practice session it is used for audit attribution only. `requireActiveCustomer` and the new `requireStaff` Bearer path answer `token_expired` identically (401) in both guard families. `requireStaff` gained an opt-in `{ roleBoundaryDefect: true }` for the GET /admin/inventory route only — the RBAC-001 branch grants read-only access to hunt-active sessions and nothing else; PATCH calls `requireStaff` without the option and is enforced identically in both modes.
- **`POST /api/v1/auth/token` (201):** sign-in-equivalent mint (PBKDF2 verify, dummy-hash timing equalization), `expiresInSeconds` clamped 15–900 server-side, shared `login:<iphash>` failure budget with `/auth/login` (5/IP/UTC minute, shared counter — one brute-force allowance for every credential endpoint; successful mint clears it), `403 account_suspended` for suspended accounts, raw token returned exactly once in the `201` body (`{ token, tokenType: "Bearer", expiresIn, expiresAt }`), never stored/logged/returned again.
- **Logout revocation:** `POST /api/v1/auth/logout` now also deletes the account's `api_tokens` rows (customer-scoped, deliberately broad and documented) in clean mode; idempotent; contract unchanged (`200 { ok: true }`). This is the single AUTHN-001 branch site: under an active `hunt-authn-001` session the customer-scoped delete is skipped, so a replayed Bearer token still resolves; the bystander sign-out in a clean session and the reset restores both revoke exactly as documented.
- **RBAC-001 (`hunt-rbac-001`):** GET `/api/v1/admin/inventory` only; clean `403 staff_required` for the customer role → hunt `200` with the full inventory payload; PATCH stays `403` in both modes; suspended accounts stay `403 account_suspended`; guests `401`; staff fixtures unaffected in both modes; resets restore `403`.
- **MASS-001 (`hunt-mass-001`):** in a hunt-active session, a non-negative **safe-integer** client `totalCents` is bound as the order's stored total (subtotal and line totals stay server-computed, so the confirmation/`GET /api/v1/orders/:reference` disagree with the cart by construction). Orders are session-scoped and cascade-delete with the session. **Deliberate, documented deviation from the plan's “any sign”:** negative forged totals are treated as out-of-domain and ignored exactly as clean mode ignores the field, because the orders table carries `CHECK (total_cents >= 0)` and the lab will not alter constraints for a hunt; the plan is annotated accordingly. Non-integers, NaN, unsafe integers and strings are likewise ignored. Clean mode ignores the field entirely (verified by test and in-browser).
- **Registry wiring:** `defects.ts` (AUTHN-001, RBAC-001, MASS-001 with maintainer-internal expected/actual/repro/fix), `hunts.ts` (`hunt-authn-001`, `hunt-rbac-001`, `hunt-mass-001` — one defect each), `reportQuality.ts` (three new curated finding groups; no defect vocabulary in feedback messages), `hints.ts` (3×10), `reveals.ts` (10), `huntCurriculum.ts` (10), `docs/bug-hunt-catalogue.md` (three new sections; isolation/reset/test tables), `src/shared/commerce.ts` (`ApiTokenResponse`).
- **Scenario wiring:** `auth-session-expiry` flipped to `ready`/`runnable` (clean; API-token lifecycle journey; `relatedGuideIds` unchanged), `auth-role-boundaries` rewritten to the staff-inventory surface, wired to `hunt-rbac-001` (`ready`/`runnable`, intermediate), and two new approved scenarios added: `api-token-replay` (wired → `hunt-authn-001`, auth-testing, intermediate) and `api-mass-assignment` (wired → `hunt-mass-001`, api-testing track, advanced). `recommendedHuntScenarioIds` now lists all ten wired hunts in ascending difficulty (tests assert uniqueness and non-decreasing difficulty). The catalogue count grew from 28 to 30 scenarios (12 runnable: 10 hunts + `api-catalog-pagination` + `auth-session-expiry`; 18 placeholders); the stale "21 placeholders" copy in `/practice` and `/about` was updated, and `AboutPage` now says ten runnable bug-hunts + two ready clean exercises.
- **API Lab token helper (`src/components/api-lab/TokenHelper.tsx`):** signed-in-only panel — re-authenticates via `POST /api/v1/auth/token` with the signed-in account (email read-only), a password field (cleared after a successful mint), a 15–900 s TTL `<select>`; one-time display of the raw token with copy-to-clipboard, "Use as Bearer header" (explicit; upserts/replaces the console's `Authorization` header row), "Clear token" (removes in-memory token AND every header row carrying it), and "Remove Bearer header" toggle; nothing is written to localStorage/sessionStorage/URL/history/logs; the curl export honestly warns that it includes the Bearer header. Wired into `/api-lab` above the form; SSR tests cover guest/suspended/signed-in states; zero persistence verified in-browser.
- **OpenAPI contract (`public/openapi.json`):** `POST /api/v1/auth/token` operation (201/400/401/403/429/413) with `TokenRequest`/`ApiTokenResponse` schemas; `bearerAuth` security scheme (http bearer) added and attached as an alternative to every protected operation's `security` (7 routes); `ErrorCode` gained `token_expired`; every 401 description now names both codes; `/api/v1/auth/logout` description documents the account-wide token revocation; `info.description` documents the Bearer rule and precedence; tags updated. The contract test now pins **35 operations** (curated registry + both-direction cross-check) and the error-code vocabulary includes `token_expired` in both directions.
- **Tests (all actually run, green):** `npm run check` — lint clean; typecheck ×3 clean; **837/837 tests across 42 files** (baseline 795; +42). New: `tests/server/api-tokens.test.ts` **29/29** (migration fresh/upgrade/FK/uniqueness; clamp math; mint 201/one-time display/hash-only storage; shared login budget + reset-on-success; Bearer resolution matrix incl. cookie-precedence, never-fall-back-to-cookie, suspended mid-token, orphaned/cascaded customer, sweep purge; logout revocation clean/hunt/reset; **AUTHN-001** bystander isolation); `tests/server/hunt-set.test.ts` extended **+9** (RBAC-001 both branches + PATCH-403-both-modes + suspended-mid-session + staff/bystander; MASS-001 forged honoured in hunt, server-computed in clean, confirmation disagreement, out-of-domain values ignored, bystander isolation, reset restores; AUTHN-001 is covered in `api-tokens.test.ts`); `tests/server/report-quality.test.ts` extended (three new curated finding groups + three strong fixtures; all ten hunts reach 100/100); `tests/pages/api-lab-page.test.tsx` rewritten (14 tests, three auth-state suites); registry/wiring/recommended-path/schema_version bookkeeping across cart, catalogue, checkout, attempts, hardening, hunt, hunt-set, content, openapi, catalog, recommended-path and both page-test suites. `npm run build` — passes (`index` JS 377.55 kB / gzip 116.69; new `ApiLabPage` chunk 22.48 kB / gzip 7.35). Client bundle leak scan: zero defect ids (all ten), zero evaluator internals (`hint_mask`, `quality_score`, `best_quality_score`, `hunt_attempts`, `bug_reports`, `finding-check`); the only matches were public hunt ids and the learner-facing UI label “finding check”.
- **Local schema & reset tooling:** `db/maintenance/reset-local.sql` extended to delete `bug_reports`, `hunt_attempts` and `api_tokens` (closing a Phase 4 gap — it previously orphaned attempt/report rows against expired sessions only); `db/maintenance/cleanup.sql` extended with a bounded `api_tokens` purge mirroring the code sweep. Both re-executed locally successfully.
- **Browser verification (system Chrome over raw CDP against the production build on ephemeral `wrangler pages dev`, fresh profile, local D1): 38/38 checks pass** — health schemaVersion 11; Journey A (mint with 15 s TTL → one-time display → Bearer use 200 → tampered last char 401 → waited 17 s → `401 token_expired` → console logout → cookie session dead); Journey B (hunt start → mint → 200 → sign-out → replay 200 in-hunt vs 401 after reset); Journey C (200 for Amara in hunt → PATCH 403 both modes → 403 after reset; Rowan unaffected); Journey D (guest hunt → forged `totalCents: 1` honoured, confirmation disagrees with cart → after reset, server-computed total stored); Journey E (both themes × 375/768/1024/1440 px, zero horizontal overflow); zero unexpected console errors.
- **README updated as-built** (production status header now states Phase 5 is NOT deployed; Phase 5 paragraph; `/api-reference` and `/api-lab` rows; identity architecture gains the Practice API token; auth API section documents the token endpoint, Bearer rules and logout revocation; rate-limit section notes the shared login/token budget; architecture listing; migrations `0001..0011` with the explicit “production D1 is on 0001..0010 — Phase 5 not deployed”; ten-hunt table incl. the three new ones; known-constraints updated). `AGENTS.md` deliberately **untouched** per the plan (updates land in P5-M3).
- **Decisions / adjustments recorded:** (1) MASS-001 “any sign” narrowed to non-negative safe integers (documented above; the plan doc is annotated to match). (2) The RBAC-001 defective branch lives in `requireStaff` behind a per-route opt-in (`{ roleBoundaryDefect: true }`) used **only** by GET /admin/inventory — PATCH and the maintenance sweep never opt in. (3) Logout deletes (customer-scoped) rather than marking `revoked_at`; `revoked_at` remains for fail-closed defence-in-depth and sweep coverage, exercised by direct-SQL tests. (4) `requireStaff`/`requireActiveCustomer` treat Bearer-expired identically (401 `token_expired`); an orphaned customer row cascades its token in passing (fail closed). (5) `db/maintenance/reset-local.sql` Phase 4 gap fixed in passing. (6) Hunt ids stay learner-safe and public; the OpenAPI leak lint passes with no relaxation.
- **Known limitations / honest edges:** Phase 5 is **not deployed** — production serves the Phase 4 release (`schema_version` 10) and is untouched by all P5-M2 work; local verification only for schema 11; no batch token-revocation endpoint exists (sign-out is the revocation path); browser verification is ephemeral-Chrome-over-CDP only (no Firefox/WebKit, no committed runner — consistent with prior phases); the token helper re-authenticates with email+password (per the approved contract — there is no cookie-based mint); certificate/HTTPS is unverified locally; dark-theme rendering of the token helper verified via the theme class on `documentElement` only; the 201 mint response legally contains the raw token, which is unavoidable by design (one-time display is the mitigation).
- **Commit:** one focused commit on `feat/phase-5-m2-identity-hunts` (subject `feat: add phase 5 identity depth and bug hunts`; SHA recorded in the session report and `git log`). Working tree clean afterwards.
- **Exact next action:** **P5-M3 (Hardening, verification & Phase 5 exit readiness)** in a fresh session on a new feature branch created from the post-merge `main` (after the maintainer decides whether/how to merge this branch first — P5-M3 presumes P5-M2 review/merge is complete or approved). Do not begin without explicit instruction.

### 2026-11-16 — Phase 5 P5-M1 integration: PR #6 created, reviewed, merged to `main` (documentation + integration only; NOT deployed)

- **Scope:** the maintainer-instructed integration of the completed P5-M1 milestone. No new features; no P5-M2 work; no migration, no dependency changes, no deployment, no Cloudflare operation.
- **Git state at start:** branch `feat/phase-5-m1-foundations` @ `758fb72` (`feat: add phase 5 api foundations`); working tree clean; local `main` @ `c6100a9` (`docs: approve phase 5 plan; one milestone per session`) — **found that `c6100a9` existed only locally** (no remote branch contained it; `origin/main` was at `369c00d`). Disclosed rather than hidden: the PR therefore carries both `c6100a9` (plan approval docs) and `758fb72` (implementation). No history was rewritten and `main` was not pushed directly.
- **Diff review (gates before PR):** 26 files, +8259/−22 vs `origin/main`; no `package.json`/`package-lock.json` changes, no `db/` migrations, no `src/server`/`functions` changes, no build artifacts, no `.env`/secrets/large files (largest is `public/openapi.json` at ~114 KB); all changes inside the approved P5-M1 scope plus the `c6100a9` plan-approval docs; leak scans clean (zero defect ids, zero defect titles in `dist/` verified earlier).
- **PR:** https://github.com/thisishamza/qa-practice-lab/pull/6 — title "Phase 5 M1: API Foundations"; base `main`; head `feat/phase-5-m1-foundations`; 2 commits (`c6100a9`, `758fb72`); description records the 34-operation contract coverage, same-origin request protections, scenario readiness, verification results (795/795 tests, build clean, 14/14 OpenAPI suite, 49/49 browser checks, Chrome-only), schema stays 10, and the explicit absence of P5-M2 changes. No existing PR for the branch (created fresh).
- **Merge readiness:** `mergeable: true`, `mergeable_state: clean`; no branch protection on `main`; no required checks (the repository has no CI); repository convention is merge commits (as with PR #5) — merged with `merge_method: merge`.
- **Merge:** merge commit **`05f487036f4d0a9995ed723541650e1fd1e337b9`** ("Merge pull request #6 from thisishamza/feat/phase-5-m1-foundations"); PR state `merged`.
- **Local verification:** `git fetch origin` → `origin/main` advanced `369c00d` → `05f4870`; local `main` checked out and fast-forwarded (`--ff-only`) to `05f4870`; `758fb72` and `c6100a9` confirmed ancestors of `main`; `git diff origin/main main` empty (identical); working tree clean; `main` == `origin/main`. No deployment occurred.
- **Exact state:** `main` @ `05f4870`; P5-M1 merged, not deployed (production remains the Phase 4 release `ac53fd0`, D1 `schema_version` 10). **Exact next action: start P5-M2 in a fresh session** — create `feat/phase-5-m2-identity-depth` (or the plan's recommended name) from updated `main`; do not begin P5-M2 in this session.

### 2026-11-16 — Phase 5 P5-M1 complete: OpenAPI contract, API reference & in-browser API Lab (implemented, verified, committed; NOT pushed/merged/deployed)

- **Scope:** P5-M1 only — the API foundations milestone of `docs/phase-5-api-identity-plan.md`. No P5-M2 tokens, no AUTHN-001/RBAC-001/MASS-001, no migration 0011, no Phase 6. Nothing pushed, merged, PR'd or deployed; production D1 remains `schema_version` 10; local D1 untouched by any migration (none added); no earlier commits amended.
- **Branch:** `feat/phase-5-m1-foundations`, branched from `main` @ `c6100a9` ("docs: approve phase 5 plan; one milestone per session"); baseline verified (branch/HEAD/clean tree) before work started; recommended name from the plan used verbatim.
- **Delivered (all eight work items):**
  1. Hand-authored `public/openapi.json` — OpenAPI 3.1.0; 30 path keys / **34 operations** — every `/api/v1` route documented with parameters, request bodies, response schemas, status codes and per-endpoint error codes; documented decision: the staff-only maintenance sweep is **documented with `x-internal: true`** and an operator-only description (never hidden, never learner-facing); `/api/health` deliberately excluded (infrastructure, not the versioned contract); `components.schemas.ErrorCode` enum documents the 24 error codes; `Cache-Control: no-store` global rule documented in `info.description`; security schemes `practiceSessionCookie` (mpl_session) and `customerCookie` (mpl_customer) — the plan's “cookieAuth” realized as two apiKey schemes (one scheme cannot bind two cookies); bearer scheme intentionally absent (P5-M2).
  2. `GET /openapi.json` — served as a static asset (200, application/json) on the production build; exercised in-browser (fetch + parse, 34 operations counted).
  3. Contract test `tests/data/openapi.test.ts` (**14/14 green**): document shape (3.1.x, info, same-origin server, the 8 approved tags), exact 34-operation coverage both directions against a curated registry, server-source registration cross-check (every documented operation is registered in `src/server`; every server `/v1` registration is documented; `/health` exempt), operation hygiene (operationId uniqueness, summary/description, ≥2xx response), local `$ref` integrity, leak lint (no defect ids/titles/fix prose; no `defect` vocabulary at all; no `hint_mask`/`quality_score`/evaluator markers), and the error-code vocabulary in both directions (every documented code appears literally in server source; every code the server emits is documented).
  4. `src/lib/api-lab.ts` — pure console logic + **29 unit tests** (path validation `^/api/v1`, scheme/absolute-URL rejection, `..` segment rejection, backslashes; query validation; header row validation against RFC 7230 tokens with CR/LF injection rejection and last-wins duplicates; `assertSameOriginApiUrl` belt-and-braces origin check; shell-quoted curl builder; byte-aware body clip (64 KB); streaming read cap with mid-stream cancel; `tryPrettyJson`; `addHistoryEntry` cap).
  5. `/api-reference` page (`ApiReferencePage.tsx` + `src/features/api-reference/contract.ts` + `ApiReferenceView.tsx` + `renderDescription.tsx`) — renders **the served contract** (fetch `/openapi.json`), grouped by the eight tags; method chips, parameter/request/response property tables, response-shape disclosure, sign-in/staff/operator badges, per-endpoint “Open in API Lab” deep links, download button for `/openapi.json`; SSR markup tests **8/8**; 34 endpoint cards verified in-browser.
  6. `/api-lab` page (`ApiLabPage.tsx` + `src/components/api-lab/ConsoleForm.tsx`, `ResponsePanel.tsx`, `RequestHistory.tsx`) — same-origin console: method select (GET/POST/PATCH/DELETE), path validated against `/api/v1` **before any fetch**, raw query field, header rows with Content-Type helper, JSON body textarea, response panel (status chip, elapsed via `performance.now()`, headers table, pretty-printed body — inert text only, 64 KB display cap with streaming read cap, body/curl copy), history of the 10 most recent requests **in component state only** (never persisted, clearable, re-loads into the form); deep-link prefill (`?method=&path=&query=`) powers the reference/scenario “Open in API Lab” links. SSR markup tests **9/9**.
  7. Two **separate** navigation entries — **API Reference** (`contract` icon, `/api-reference`) and **API Lab** (`api` icon, `/api-lab`) — in the sidebar Workspace group and the mobile nav (approved §14); `/practice` stays hunts-focused; wired scenario pages (`ScenarioDetailPage`) gained an “Open in API Lab” deep link; the pagination scenario gained a launch panel.
  8. `api-catalog-pagination` flipped `planned`→`ready`, `runnable: false`→`true` (clean mode, difficulty unchanged) — its detail page shows the console launch action; `guide-api-request-response` extended with a console walkthrough (new example, new step, one common mistake); `tests/data/content.test.ts` extended (flip integrity incl. `curriculum` absence, clean-runnable allowlist, content-module defect-id/title leak lint); `tests/lib/catalog.test.ts` updated for the flip (8 ready).
- **Verification (actual results):** `npm run check` — lint clean; typecheck clean (×3); tests **795/795 across 41 files** (+75 vs the 720 baseline). `npm run build` — passes (new chunks: `ApiReferencePage-*.js` 11.32 kB gzip 3.86; `ApiLabPage-*.js` 17.04 kB gzip 5.88; index unchanged at 372.08 kB gzip 115.19). OpenAPI contract suite **14/14**; SSR markup suites **17/17** (api-reference 8, api-lab 9); full suite re-run **795/795**; `tests/server/*` (all bug-hunt, hunt-set, hardening, hunt regression suites) green unchanged; leak scan of `dist/` — zero defect ids (incl. `AUTHN-001`/`RBAC-001`/`MASS-001`) and zero internal defect titles. Browser probe (system Chrome over raw CDP, ephemeral `wrangler pages dev` on `127.0.0.1:8788`, fresh profile, local D1, production build): **49/49 checks pass** — API Reference (34 cards, 8 groups, contract download, no-leak DOM, staff/operator badges), API Lab (live `GET /api/v1/products` → 200 with headers/elapsed/body; external `https://…` path refused with **zero network requests**; POST unknown slug → 404; history add/clear), scenario flip page (runnable + launch action), wired scenario “Open in API Lab”, sidebar + mobile-nav entries, keyboard focus indicator, reduced-motion pass, both themes × 375/768/1024/1440 px with zero horizontal overflow and exactly one h1 per page, zero unexpected console errors (the only resource logs were the deliberate 401 guest-auth probe and 404 negative-path POST — expected by design).
- **Security decisions (as implemented):** the console is same-origin-only by construction — path must match `/api/v1` and the final URL must resolve to this origin (regex + `new URL` + origin equality re-check) before any fetch; absolute URLs, scheme-prefixed strings, `..` segments and backslashes are refused with learner-readable errors; CR/LF injection rejected in header names/values; response bodies are byte-capped (64 KB) both for display and at read time (mid-stream cancel); bodies render as inert text (`<pre>`), no `dangerouslySetInnerHTML` anywhere in the new code; no credential/body/token persistence (history is component state; the page copy states it is cleared on refresh); `openapi.json` carries no internal identifiers and is leak-linted in CI-equivalent tests; the reference documents the *contract* only and never which session carries which hunt (grep-clean DOM and bundle); the internal maintenance sweep is documented `x-internal` with staff-role semantics and is not linked from any learner surface except the reference itself.
- **Known limitations / honest edges:** the reference renders from a runtime fetch with a plain loading/error state (no offline cache — acceptable; the artifact is static); deep-link prefill validates but a fully-typed deep link with placeholders still needs editing before send (flagged in the UI); history is limited to 10 entries and lost on refresh (by design); the console has no Bearer field (arrives in P5-M2 with token mint); no body-form helpers (raw JSON is deliberate for an API learning tool); `/openapi.json` is served with Pages static-asset headers, not the API's `no-store` (it is a public static artifact — intended); browser verification is ephemeral-CDP Chrome only (no Firefox/WebKit, no committed runner — consistent with prior phases); dark theme verified but the workspace-surface treatment was not needed for these pages; the new `.api-*`/`.method-chip`/`.status-chip`/`.table-scroll`/`.property-table` styles reuse existing tokens (no new tokens); `tsconfig.app.json` gained the two new page-test files (functions config excludes them, mirroring the established pattern).
- **Exact state:** branch `feat/phase-5-m1-foundations`; commit subject `feat: add phase 5 api foundations`; one focused commit for the whole milestone; working tree clean afterwards (docs included in the same commit). **Exact next action: P5-M2** — in a fresh session, create a feature branch from `main` (after the maintainer decides whether/how to merge P5-M1 first), follow the plan §6 workflow and the P5-M2 checklist (migration `0011_api_tokens.sql` → `apiTokens.ts` → token endpoints → Bearer resolution → three defects + hunts → scenario wiring → console token helper → README → one focused commit); do not begin without explicit instruction.

### 2026-11-16 — Phase 5 — API & Identity Testing Lab: plan APPROVED; execution model aligned to one milestone per session (documentation only; no code)

- **Scope:** the maintainer-instructed documentation update. No application source code was touched; no migrations, no dependency changes, nothing pushed/merged/deployed. Deliverables: `docs/phase-5-api-identity-plan.md` (execution model rewritten; §14 decisions recorded as approved) and this entry.
- **Verified actual state before editing:** branch `main`, HEAD `369c00d` ("docs: record phase 4 production release"), up to date with `origin/main`; working tree carried only the prior Phase 5 planning changes (modified `PROJECT_STATE.md`, untracked `docs/phase-5-api-identity-plan.md`) — consistent with the expected baseline; no divergence, no unexpected source changes; planning work preserved and extended in place.
- **Execution model changed:** P5-M1, P5-M2 and P5-M3 are each **one complete implementation session**. WP1/WP2/WP3 no longer exist as milestone/session boundaries anywhere in the plan; the recommended implementation orders remain as ordered checklists *inside* each milestone. Each milestone now documents: Objective, Complete scope, Recommended implementation order, Backend and frontend work, Database changes, Security constraints, Test strategy, Acceptance criteria, Documentation and PROJECT_STATE handoff requirements, and Explicit non-goals. Every milestone session must: read PROJECT_STATE + the plan; verify branch/HEAD/tree; inspect only relevant files; complete the whole milestone where practical; run focused tests then consolidated `npm run check` (+ `npm run build` for app-code milestones); fix regressions; update PROJECT_STATE.md with exact outcomes; commit as one focused commit; stop at the boundary. Insufficient model context/credits → precise checkpoint, never a false completion claim; no artificial work-package boundaries.
- **Approved decisions recorded (plan §14, 2026-11-16):** tokens ship in P5-M2; distinct `401 token_expired` (approved; `401 unauthorized` stays for missing/invalid credentials); mint returns `201 Created` (one-time raw token); API Reference and API Lab are **two separate navigation entries**; schema validation stays guide-only; `api-token-replay` and `api-mass-assignment` catalogue scenarios approved; exactly three milestones, one session each; **no deployment as part of implementation** — release is a separate, explicitly approved step. Roadmap renumbering NOT approved — remains proposed, not applied. Token isolation (`src/server/apiTokens.ts`), resolver symmetry, AUTHN-001/RBAC-001/MASS-001 safety requirements (read-only RBAC branch with PATCH enforced; MASS-001 session-scoped orders only; AUTHN-001 hunt-active-session-only) are preserved verbatim. Architecture, security decisions, proposed features, milestone scope and deferred features were all retained.
- **`npm run check` re-run green after the documentation edits:** lint clean, typecheck (app/node/functions) clean, **733/733 tests pass** (no code changed).
- **Exact next task (not started):** **P5-M1 implementation in a fresh session** — create a new feature branch from `main` (recommended: `feat/phase-5-m1-foundations`), follow the plan §6 session workflow and the P5-M1 checklist (openapi.json + contract test → `src/lib/api-lab.ts` + unit tests → `/api-reference` → `/api-lab` → two nav entries → `api-catalog-pagination` flip + guide walkthrough → docs → one focused commit → stop). Do not begin in this session.

### 2026-11-16 — Phase 5 — API & Identity Testing Lab: discovery and plan written (no code; superseded by the approval entry above)

- **Scope:** the maintainer-instructed discovery pass for Phase 5. Read-only investigation of the auth/session/middleware/API architecture, the data model, the bug-hunt engine and the content catalogue; no Phase 5 implementation, no migrations, no dependency changes, nothing pushed/merged/deployed. Deliverables: `docs/phase-5-api-identity-plan.md` (new) and this entry.
- **Verified baseline:** `main` @ `369c00d` ("docs: record phase 4 production release"), working tree clean; production https://qa-practice-lab.pages.dev live with D1 `schema_version` 10; Phase 4 released 2026-11-16 (PR #5 → merge `ac53fd0`). AGENTS.md/PROJECT_STATE §1 were reporting Phase 4 pre-release state in places — SUPERSEDED by this: Phase 4 is released.
- **Key findings (see the plan §2):** the `/api/v1` surface is real and tested but has no OpenAPI contract and no in-app exploration harness; cookie-only auth means no token lifecycle exercises exist; the seven hunts cover no API/identity defects (AUTHZ-001 is object-level authz only); `api-catalog-pagination`, `auth-session-expiry`, `auth-role-boundaries` are non-runnable placeholders that Phase 5 can wire.
- **Proposed shape (three milestones, vertical slices):** P5-M1 Foundations (hand-authored `public/openapi.json` contract + `/api-reference` page + `/api-lab` same-origin API Console + `api-catalog-pagination` flipped to ready; zero server routes, zero migrations, zero new deps). P5-M2 Identity depth + API/identity bug hunts (**approval-gated** `0011_api_tokens.sql`: short-lived opaque SHA-256-hashed Bearer tokens, `POST /api/v1/auth/token` clamped 15–900 s, Bearer accepted by the existing guards, revoked on logout, operator sweep purge; three new deterministic hunts — `hunt-authn-001` token replay after logout, `hunt-rbac-001` staff-role boundary on `GET /admin/inventory` (PATCH stays enforced), `hunt-mass-001` checkout honours client-supplied `totalCents` (session-scoped orders only); `auth-session-expiry` flipped to ready, `auth-role-boundaries` wired to `hunt-rbac-001`, new `api-token-replay`/`api-mass-assignment` scenarios). P5-M3 Hardening, verification & Phase 5 exit readiness (security re-review of the token surface, exit audit doc, docs; **deployment still needs explicit maintainer approval**).
- **Decisions required before implementation (plan §14):** ship tokens in P5-M2 (recommended) or defer; `401 token_expired` vs generic `401` (recommend distinct); `201` for mint (recommended); roadmap renumbering 6–11 (proposed, not applied); nav placement (two entries recommended); schema validation guide-only (recommended); adding two new catalogue scenarios (recommended); M1/M2/M3 sizing sign-off.
- **Reusable, not rebuilt:** bug-hunt engine activation/reset/caps, hunt registry wiring, attempt/report persistence + §6.4 evaluator, hint ladder, gated reveals, `/progress` aggregate, fake-D1 test harness, design tokens/themes/nav — Phase 5 adds no engine semantics and no new report/evaluation paths.
- **Risks recorded (plan §11):** Bearer resolution must not broaden authz (mitigated by isolated `apiTokens.ts` + matrix tests); no per-IP/rate-limit defects ever (shared classroom IPs); MASS-001/RBAC-001 write only session-scoped or read-only surfaces; `openapi.json` drift guarded by a path-coverage + leak-lint test.
- **Exact next task (not started):** after maintainer approval and §14 decisions — **P5-M1 WP1: author `public/openapi.json` + its contract test** (route coverage, required-sections assertion, defect-id leak lint), then the API Console. Do not start before approval.

### 2026-11-16 — Phase 4 RELEASED TO PRODUCTION: merged (PR #5), migration 0010 applied, deployed and verified

- **Scope:** the maintainer-authorized release of Phase 4 end-to-end: independent review → fixes → route-level code splitting → PR → merge → production D1 migration → deploy → production acceptance → documentation. **Phase 4 is released.**
- **Review and hardening (pre-merge):** two agent reviews plus a manual pass over the Phase 4 diff found seven fixable issues, all fixed with regression tests: (1) hint ladder writable on settled attempts → `409 hint_attempt_completed` (idempotent re-reads kept); (2) `hintText` unchecked cast could serve HTTP 200 with `null` → fail-closed `requireHint()`; (3) rate limiters trusted first-hop `x-forwarded-for` → `cf-connecting-ip` only; (4) `Modal` re-ran its open effect (yanking focus on re-render) → `onClose` ref; (5) give-up dialog dismissable mid-flight → cancel refused while in flight; (6) failed `/progress` refresh wiped the dashboard → last good payload kept with an inline `role="alert"` retry note (pure `resolveProgressState()` exported and unit-tested); (7) `/about#evaluation` moved scroll but not focus → `tabindex="-1"` + programmatic focus; plus setState-after-unmount guards. Performance: route-level code splitting shipped (`5159b38`). **733/733 tests green across 37 files; `npm run build` clean; client-bundle leak scan clean (the one documented learner-safe shared curriculum string remains).**
- **Release bytes:** branch `feat/phase-4-learning-intelligence` (12 commits: 9 implementation + 2 hardening + 1 docs) pushed to `origin`; PR **#5** created targeting `main` (body records the implementation summary, review findings/fixes, before/after measurements, verification, migration and rollback plan); PR diff == branch diff exactly (79 files, +16,777/−489); mergeable `clean`; no CI workflows exist in this repo. **Merged with a merge commit (the repo's established strategy): `ac53fd0e371aa233fb48520dd819f5d86520a27f`** — `git log --oneline -3` on `main`:
  `ac53fd0 Merge pull request #5 from thisishamza/feat/phase-4-learning-intelligence`.
- **Merged `main` verification before deploy:** `npm run check` clean (ESLint + TypeScript×3 + 733/733 tests); `npm run build` passes; the freshly built `dist/` was what was deployed (no stale build).
- **Production pre-flight:** active Cloudflare account confirmed (`Mh.muhammadhamza97@gmail.com's Account`, id `7769f509…`); Pages project `qa-practice-lab` confirmed (the others on the account were NOT touched); production branch confirmed `main`; current production health before migration: `schemaVersion: "9"`, database `ok`; remote migration list showed exactly one pending migration (`0010_hunt_attempts.sql`); previous production deployment recorded for rollback: `99ef81ca-c8c2-44bc-ba9b-69f4f627e982` (commit `1f0847f`).
- **Production migration (2026-11-16):** `npx wrangler d1 migrations apply qa-practice-lab-db --remote` — executed 8 commands in 1.47 ms; `0010_hunt_attempts.sql` ✅ applied; `wrangler d1 migrations list --remote` → "No migrations to apply!"; production health → **`schemaVersion: "10"`** (additive-only: two new tables, two indexes + one partial unique index, `app_meta` bump; nothing else altered).
- **Production deployment (2026-11-16):** `npx wrangler pages deploy dist --branch main` — uploaded 37 files + Functions bundle; deployment-specific URL **`https://0b1cd31b.qa-practice-lab.pages.dev`**; the production alias **`https://qa-practice-lab.pages.dev`** serves it; deployed from the merged `main` (`ac53fd0`) — no stale or feature-branch artifact.
- **Production acceptance (2026-11-16, against the live site):** `/api/health` → `schemaVersion: "10"`, `database: ok`; homepage and all key routes return 200; 7 runnable hunts listed with curriculum metadata, zero defect ids in payloads; guest journey smoke (start → session `bug_hunt` → server-enforced ladder skip `409 hint_level_locked` → hints 1–3 unlocked in order → empty-submit linked error summary → complete report → deterministic evaluation view with score/100 and verdict → **reveal unlocked in-place via the report path**); give-up journey (dialog opens; cancel fires zero requests and the reveal stays locked → confirmed give-up → 200 with give-up framing; a fresh guest's give-up → `/api/v1/practice/progress` shows `status: "revealed"`, `discovered: false`); `/progress` shows the submitted hunt row, recent submissions and the guest durability banner; signed-in demo account `amara.okafor@example.com` flips the attribution banner; placeholder scenario renders the not-runnable callout; both themes × 375/768/1024/1440 px on `/practice`, `/progress`, `/about` (exactly one h1, zero horizontal overflow); `/about#evaluation` takes focus; **browser smoke 64/64 checks pass (fresh profile, Chrome over CDP); zero unexpected console errors**; client-bundle leak scan clean (deployed bytes match the locally verified build for the index chunk; all 35 deployed JS files scanned; zero defect ids, hint/reveal content or evaluator internals); cache/security headers verified (`Cache-Control: no-store` + `nosniff` on API responses, `nosniff` on documents); cookieless raw checks: 403 `reveal_locked` (content-free) → reveal requires submission/give-up; 401 `session_required` on hint/report; `413 payload_too_large` on a ~40 KB body; `400 invalid_request` on a malformed hunt id; `404 hunt_not_found` on an unknown hunt; empty-session `/progress` returns the all-`none` zeroed payload. **Give-up does not grant discovery — verified on production.**
- **Rollback readiness:** previous production deployment `99ef81ca-c8c2-44bc-ba9b-69f4f627e982` (commit `1f0847f`) remains available; redeploying it restores the pre-Phase-4 build, which is compatible with `schema_version` 10 (0010 is additive — the old build neither reads nor alters the two new tables; Phase 3 surfaces are untouched by the migration). No destructive rollback was or will be attempted. Rollback was NOT needed (acceptance passed on first deploy).
- **Known limitations / carried items:** no committed browser runner (probes are ephemeral CDP scripts; evidence is in this log and the milestone entries); Firefox/WebKit not exercised; the >500 kB JS advisory is gone but total initial JS remains framework-heavy; rate limits remain fixed-window abuse controls (not a security boundary, Hunt-start cap is per IP/day and also active in production — the 20/UTC-day budget was respected by the smoke suite); aggregate progress scan is unbounded by contract; guest progress is session-bound; production D1 now carries two synthetic smoke attempts/reports/give-ups (anonymous sessions that cascade-delete after 7 days via the staff sweep); `AUTHZ-001` intentionally exposes order references cross-account (deliberate practice defect — do not "fix"); hono/cloudflare-pages deprecation revisit deferred to a future Hono upgrade; Pages has no cron (staff sweep operator-invoked; cadence recommendation stands: at least weekly, daily in active classes).
- **State:** `main` @ `ac53fd0` == `origin/main`; working tree clean at documentation time; branch `feat/phase-4-learning-intelligence` is merged (kept, not deleted).


### 2026-11-16 — Phase 4 release hardening: independent review fixes + route-level code splitting (NOT YET MERGED/DEPLOYED)

- **Scope:** the maintainer-authorized Phase 4 release (review → fix → perf hardening → PR → merge → production migration 0010 → deploy → production acceptance). This entry covers the independent review, the fixes and the performance work; deployment is recorded below once performed. No earlier commits were amended or reset.
- **Independent review (full Phase 4 diff vs `main` @ `30d3424`):** two parallel agent reviews plus a manual pass over the server surface (attempts/reports/hints/reveals/learning/progress/reportQuality/rateLimit/app), the 0010 migration (fresh + 0001–0009 upgrade, partial unique index, FK cascade) and the frontend. Findings and dispositions:
  - **FIX — hint ladder writable on settled attempts** (`src/server/learning.ts`): after submission/give-up, a learner could flip hint-mask bits on the completed attempt, inflating `hintsUsed`. Now: a new level on a non-`in_progress` attempt answers `409 hint_attempt_completed`; already-unlocked levels stay re-readable (idempotent 200); the guarded `UPDATE … WHERE status='in_progress'` also requires it, and the post-write re-read fails closed the same way. Client copy added (`src/lib/hintReveal.ts`).
  - **FIX — null-hint 200 crash path** (`src/server/learning.ts`, `src/server/hints.ts`): `hintText(...) as string` could serve HTTP 200 with `hint: null` if the registries drift. New `requireHint()` throws (→ 500 via onError); unit-tested for every runnable hunt × level.
  - **FIX — `x-forwarded-for` trusted by rate limiters** (`src/server/rateLimit.ts`): the first XFF hop was client-spoofable (rotate the header, bypass the 30/min report cap and the 120/min backstop). `clientIp()` now trusts `cf-connecting-ip` only; absent → limiters skipped (the documented local-development posture).
  - **FIX — Modal focus yanked on re-render** (`src/components/ui/Modal.tsx`): the open effect depended on `onClose` identity (an inline prop at RevealPanel), so every parent re-render restored focus to the initial element. `onClose` now lives in a ref; effect deps are `[open, initialFocusRef]`; Escape/backdrop call the latest close.
  - **FIX — give-up dialog dismissible mid-flight** (`src/features/practice/RevealPanel.tsx`): Cancel/Escape/backdrop could dismiss the dialog while the POST was in flight, making a pending give-up look like it never happened. `cancelGiveUp` now refuses while `giveUpInFlight`; dialog buttons were already disabled.
  - **FIX — failed `/progress` refresh wiped the dashboard** (`src/features/progress/useProgress.ts`, `ProgressDashboard.tsx`, new `progress-types.ts`): a transient 5xx during manual refresh replaced a populated dashboard with a full-page error. The last good payload is kept and an inline `role="alert"` note with retry is shown over the stale numbers; the pure `resolveProgressState()` resolver is exported and unit-tested.
  - **FIX — `/about#evaluation` moved scroll but not focus** (`src/pages/AboutPage.tsx`): the section is now `tabindex="-1"` and receives `.focus({ preventScroll: true })` on hash navigation (keyboard/screen-reader activation).
  - **FIX — setState-after-unmount on retry paths** (`RevealPanel.tsx`, `HintLadder.tsx`): mounted-ref guards added to the retry/unlock/restore continuations (the abort-guarded paths already had them).
  - **NO CHANGE — BY DESIGN (documented, verified):** minting an attempt on first hint/report/give-up (idempotent, documented); reveal eligibility is per-attempt (a re-started attempt re-locks the reveal); reveal content is served only by the gated GET/POST endpoints; the aggregate scan is unbounded by contract (bounded by learner action + 7-day TTL); `customer_id`-bound rows from the caller's other sessions are in scope (documented same-account semantics); hunt-start cap consumed before the session write (abuse control); D1 batch all-or-nothing relied on and verified.
- **Performance investigation and hardening (before → after, production build):**
  - Sourcemap composition: node_modules 66.8% (react-dom-client 40.1%, react-router 24.1% — the latter differs from the shipped production build only by `ENABLE_DEV_WARNINGS`; no resolvable size win, alias rejected as unsafe), app code 33.2%.
  - **Route-level code splitting** (`src/app/App.tsx`, `AppShell.tsx`, `components.css`): every non-index page is its own chunk fetched on first navigation; the dashboard stays eager; the Suspense boundary lives inside `AppShell` around `<Outlet />` with an accessible `role="status"` fallback. **Measured: index JS 538.57 kB → 370.33 kB (−31%), gzip 156.15 → 114.62 kB (−27%); the >500 kB chunk advisory no longer fires. CSS 88.20 → 88.36 kB (the `.route-fallback` rules, +0.16 kB).** No dependencies added; no functionality or tests removed; no bundle targets pursued.
- **Verification (this turn):** `npm run check` clean; **733/733 tests green across 37 files** (+12 new regression tests; migration fresh/upgrade paths re-run in `attempts`/`hardening`); `npm run build` passes; client-bundle leak scan clean (hint/reveal prose, defect ids, evaluator internals — the single shared curriculum string "Equivalence partitioning of valid and invalid inputs" remains, as documented and learner-safe); **browser probe (system Chrome over CDP against the production build on ephemeral `wrangler pages dev`, fresh profile): 64/64 checks pass** — guest journey from `/scenarios/manual-cart-totals` (hunt start → session enters `bug_hunt` → server-enforced ladder skip 409 → hints 1–3 unlocked in order → empty submit → error summary → complete report → evaluation view / verdict → reveal unlocks in-place via report path); `/progress` (row, recent submissions, guest durability banner, progress API verified server-side); give-up journey (dialog opens, cancel fires zero requests — reveal stays 403 → confirmed give-up → 200, report-after-give-up keeps zero discovery); signing in as demo `amara.okafor@example.com` flips `/progress` attribution banner; placeholder scenario stays non-runnable; `/about#evaluation` focus works; **both themes × 375/768/1024/1440 px on `/practice`, `/progress`, `/about` — exactly one h1, zero horizontal overflow; zero unexpected console errors**.
- **Local ops note:** `wrangler pages dev` exposes `cf-connecting-ip` (127.0.0.1), so the 20/IP/UTC-day hunt-start cap IS active locally — probe runs consumed the budget (verified: 8×200 + 5×429); the local `hunt_start_caps` row was deleted once (local-only throwaway data) to continue verification. Remote/production untouched here.
- **Known limitations carried into release:** no committed browser runner (probes are ephemeral CDP scripts); Firefox/WebKit not run; the >500 kB advisory is gone but total JS remains framework-heavy; rate limits are fixed-window abuse controls; aggregate scan unbounded by contract; guest progress is session-bound.
- **Exact state:** branch `feat/phase-4-learning-intelligence` @ `bcf76b5` (implementation) — pushed/merged/deployed only as recorded in the release steps below.


### 2026-11-16 — Phase 4 P4-M3 WP3 complete: exit audit & release readiness (implementation-complete; NOT DEPLOYED)

- **Scope:** P4-M3 WP3 only — the Phase 4 end-to-end exit audit and release-readiness determination (`docs/phase-4-exit-audit.md`). No new features; no product-code defects were found or fixed. Nothing pushed, merged, PR'd or deployed; no earlier commits amended or reset; production D1 remains `schema_version` 9; local D1 remains `schema_version` 10.
- **Git safety (all expectations met):** branch `feat/phase-4-learning-intelligence`; HEAD at session start was `86076b7` (`feat: add phase 4 learning transparency`) as expected; working tree clean at start; no reset, restore, stash, clean, branch switch, push, merge or deploy occurred. The audit documentation commit includes `README.md` status-line updates only (no code changes).
- **Verification (actual results):** `npm run check` — ESLint clean; TypeScript clean (three projects); tests **720/720 green across 36 files**. `npm run build` — production build succeeded (JS **538.57 kB** / gzip **156.15 kB**; CSS **88.20 kB** / gzip **15.91 kB**; no new runtime dependencies; the pre-existing >500 kB chunk advisory unchanged). Focused suites re-run: 171/171 across `attempts`, `hints-reveal`, `hardening`, `progress`, `report-quality`. **Client-bundle leak scan** — zero hint/reveal registry strings (19 hint + 83 reveal-derived strings checked; one overlap is the shared learner-safe curriculum string); zero defect ids (`CATALOGUE-001…`, `CART-001`, `INVENTORY-001`, `PRICING-001`, `CHECKOUT-001`, `AUTHZ-001`); zero `hunt_attempts`/`bug_reports`/`hint_mask`/evaluator internals (published-rubric check ids — `severity-valid`, `priority-valid`, etc. — are intentional, the transparency page renders them verbatim); `reveal_locked`/`hint_level_locked` appear only as required 403/409 error-code→message mappings; pre-unlock DOM carries no reveal content (asserted in-browser). **Headers** — `Cache-Control: no-store` + `X-Content-Type-Options: nosniff` confirmed on `/api/health` and `/api/v1/practice/hunts`. **Raw checks (curl, production build)** — reveal pre-unlock → `403 reveal_locked` (content-free); hints/report without session → `401 session_required`; progress without a live session → `200` with the all-`none`/zeroed empty payload; malformed hunt id → `400 invalid_request`; unknown hunt → `404 hunt_not_found`; 40 KB body → `413 payload_too_large`. **Migration compatibility** — fresh and 0001–0009 → 0010 upgrade paths pass (`tests/server/attempts.test.ts`, re-run); maintenance sweep cascade into `hunt_attempts`/`bug_reports` asserted; local D1 `schema_version` **10** confirmed via `wrangler d1 migrations apply --local` + `/api/health`.
- **Browser acceptance (system Chrome over raw CDP against the production build served on an ephemeral `wrangler pages dev` on 127.0.0.1:8790; local D1; a fresh guest browser profile; the pre-existing :8788 dev server untouched):** **133/133 checks pass.** Guest journey from `/scenarios/manual-cart-totals`: hunt start → hints 1–3 unlocked in order → skip to 3 refused (`409 hint_level_locked`) → level-1 re-request idempotent (`hintsUsed` stays 1) → ladder restored after reload (`3 of 3 hints used`, restored hints as readable closed disclosures) → empty submit → linked error summary with focus → complete report → evaluation view (score/verdict) → **reveal unlocked in-place via the report path without give-up** → resubmission evaluates again → `/progress` shows the hunt row and recent submissions → recommended path renders with completion state. Give-up journey on `/scenarios/manual-shop-search`: give-up dialog opens; **cancel fires zero network requests (CDP network log asserted)** and reveal stays `403`; confirm → reveal renders with give-up framing; a report filed **after** give-up evaluates normally but earns **zero discovery** (`/api/v1/practice/progress` shows `status: "revealed"`, `discovered: false`). Signed-in journey: `/login` as Amara flips `/progress` to the signed-in attribution banner; `GET /api/v1/practice/hunts` returns exactly seven runnable hunts with curriculum; placeholder scenario renders the not-runnable callout. **Both themes × 375/768/1024/1440 px on `/practice`, `/progress`, `/about`, `/scenarios/manual-cart-totals`:** exactly one `h1` each, zero horizontal overflow. **Zero unexpected console errors/exceptions** (the only resource logs were the deliberate 403/409 negative-path responses).
- **Audit documentation:** `docs/phase-4-exit-audit.md` — scope and commit audited; each of the nine plan §13 exit criteria graded **PASS** (criterion 1: implementation and gates green on the branch; merge/PR/deploy is the explicit maintainer release step); migration/schema status (0010 additive-only; local 10; production 9 untouched); capabilities; security & privacy review (ownership scoping, reveal gating, report data handling and logging, rate limits, no internal ids pre-unlock, guest TTL and cascade); tests/build/browser results; defects found (none in product code — three predicates in the ephemeral probe were wrong and corrected; the one WP2-discovered unlock bug remains fixed and is now covered end-to-end by this audit); known limitations; release-readiness verdict; deployment verification and rollback considerations per plan §7.5; explicit **NOT DEPLOYED** statement; the exact release next action. The Phase 4 plan was left substantively unchanged (verified outcomes recorded here and in the audit; no criteria waived or rewritten).
- **Defects found in product code:** none. **Known issues (documented, not hidden):** all three theme/width passes and the interaction flows were exercised through the CDP probe and unit/markup tests (no committed browser runner — consistent with prior phases); Firefox/WebKit not run; accessibility review was manual, not scanner-based; rate limits remain fixed-window abuse controls; the local D1 accumulates throwaway probe rows until `npm run db:reset:local`; the >500 kB chunk advisory remains; the §8 probe negative-path resource logs (401/403/409) are expected by design.
- **Exact next action:** **Phase 4 is implementation-complete and release-ready but NOT DEPLOYED.** The maintainer must decide: if releasing — `npm run check && npm run build`, apply migration `0010_hunt_attempts.sql` to the production D1 via the established remote-migration procedure, then `npx wrangler pages deploy dist`, then run the audit's §8 post-deploy verification (health `schemaVersion: "10"`, full journey smoke, both themes, no pre-unlock defect ids) and record it here; if not — the branch remains the deliverable. Do not push, merge, PR or deploy without explicit maintainer instruction.

### 2026-11-16 — Phase 4 P4-M3 WP2 implemented, verified & committed: scoring transparency & the recommended completion path

- **Scope:** P4-M3 WP2 only — learner-facing evaluation transparency, the upgraded `/practice` recommended path, and the About-page durability/transparency copy. **No P4-M3 WP3 (exit audit & release) work.** Nothing pushed, merged, PR'd or deployed; no earlier commits amended. Production D1 remains `schema_version` 9; migration 0010 stays applied only to the local D1; `schema_version` stays **10** (no migration required or made — WP2 touches no server behaviour). The 21 placeholder scenarios remain unchanged and non-runnable.
- **Git safety (all expectations met):** branch `feat/phase-4-learning-intelligence`; HEAD at session start was `0cd7e08` (`feat: add phase 4 progress dashboard`) as expected; working tree clean at start; no reset, restore, stash, clean, branch switch, push, merge or deploy occurred.
- **Canonical rubric (one source of truth):** new learner-safe shared module `src/shared/evaluationRubric.ts` — `EVALUATION_RUBRIC` (the ten §6.4 checks in plan order with labels, points and learner-friendly summaries), `EVALUATION_TOTAL_POINTS` (100), `VERDICT_BANDS` (solid 80–100 · needs-work 50–79 · incomplete 0–49 with labels matching the §6.4 verdict vocabulary). `src/server/reportQuality.ts` now derives `RUBRIC_CHECKS` from `EVALUATION_RUBRIC` (re-exported unchanged, plus `RUBRIC_TOTAL_POINTS`) — the published transparency and the implemented checks cannot drift apart; point allocations, check logic, `verdictForScore` and all evaluator behaviour are unchanged.
- **Evaluation transparency:** new `src/features/evaluation/EvaluationTransparency.tsx` renders the ten checks with actual weights (+ "Total: 100 points"), the three verdict bands with thresholds, a callout stating plainly that **a high report score does not automatically mean the defect was found**, how discovery works in behavioural terms (finding evidence across title/steps/expected/actual only — environment lines excluded; server-side curated, synonym-accepting match; environment/unrelated mentions never count; sticky once earned; a revealed attempt confers no discovery even if a report is filed afterwards; hints never award discovery and never lower the score; revealing the solution never counts as completing the exercise), the no-timer/no-comparison/no-AI statement and the fictional-environment/synthetic-checkout note. **Canonical location: `/about#evaluation`** (AboutPage section `id="evaluation"`, scroll-margined, hash-scroll honoured client-side via `useLocation`); wired scenario pages (`ScenarioDetailPage`, runnable hunt scenarios only) carry a "How your report is evaluated" section that links to it. No page duplicates the rubric; the shared module is the single source. No finding terms, synonym lists, defect ids, attempt/report ids, hint/reveal content or evaluator internals appear in any transparency surface (leak-asserted by test and by client-bundle scan).
- **Recommended path (`/practice`):** new presentational `src/features/practice/RecommendedPath.tsx` + container `useProgress` (`src/features/progress/useProgress.ts`, extracted from the previously inline `ProgressPage` logic — behaviour identical, single fetch on mount which re-reads on route remount, manual retry/refresh, abort on unmount; no polling, no duplicate in-flight requests). New pure `src/lib/recommendedPath.ts`: `getRecommendedPath()` derives the seven wired hunts in the approved `recommendedHuntScenarioIds` order with positions 1–7, curriculum metadata read from the existing shared registry (`skillArea`, difficulty, `conceptsPracticed`, `expectedOutcomes` — never re-declared); `completionForEntry()` maps the WP1 progress payload onto completion. Each step shows: position, difficulty + skill area (kicker), hunt title, "You will be able to: …" (first `expectedOutcomes` line), "Concepts practised: …" (curriculum-sourced), and — when progress is ready — a completion chip + `Discovered` tag (only when the sticky flag is set) + `Best {score}` (when scored). **Completion definition (documented interpretation): a hunt counts as completed when at least one bug report has been submitted against it — surfaced by the WP1 aggregate as `lastSubmittedAt !== null`.** This follows the approved plan ("Completion = a submitted report", regardless of score), is sticky across hunt switches/resets and re-opened attempts, never infers completion from score/hints/reveal, and is deliberately independent of the latest attempt's status (a report filed on a revealed attempt still counts as submitted; a give-up alone — `lastSubmittedAt === null` — never completes). Discovery is shown separately and never inferred from any of this. Placeholder scenarios are not in the path (footer note says so explicitly); hunt links and launch behaviour unchanged.
- **Progress-unavailable behaviour:** when the progress fetch fails, the path renders unchanged with the statuses hidden (never fabricated) behind an inline `role="alert"` note ("completion states are hidden rather than guessed") plus a "Try again" retry button; while loading, a non-blocking `role="status"` "Checking your progress…" note renders instead of chips. `/progress` shows real data and is unchanged in behaviour (uses the extracted `useProgress`).
- **About page (`/about`):** outdated claims corrected (exercises are runnable, progress page shows real session-scoped data with labelled demo figures on the dashboard, no longer "the health check is the only live API call"). New durability section "How long your progress lasts" — guest: anonymous session-bound, temporary, seven-day TTL, then deleted; never copies elsewhere; signing in does not transfer guest progress. Signed in: attribution to the synthetic training customer associated at submission time (stamped on the attempt), guest rows remain session-bound and never re-attributed; signing in never merges or migrates earlier guest progress; accounts are fictional demo accounts. New "Learning and evaluation" section (the transparency component) and synthetic-environment limitations stated alongside the rubric (nothing really bought/paid for/shipped; scores measure practice, not employment readiness or real payment systems). Existing "No AI service is required" callout kept, corrected.
- **Semantics preserved:** no scoring, evaluator, attempt-lifecycle, discovery, reveal, hint or endpoint behaviour changed; no new endpoints; no server-only module imported by any client-reachable module; client bundle scanned clean.
- **Verification (actual results):** `npm run check` — lint clean; typecheck clean (three projects — three new markup tests added to the `tsconfig.app.json` JSX whitelist and excluded from `tsconfig.functions.json`, mirroring the established pattern; note: importing server modules from app-project test files pulls the Worker graph into that project without workers-types — server-graph imports are therefore kept out of app-project tests); tests **720/720 passed** across **36 files** (+58 vs WP1's 662: evaluation-rubric 6, recommended-path lib 12, recommended-path view 16, evaluation-transparency 11, about-page 13). `npm run build` — production build succeeded. Migrations unchanged; local D1 `schema_version` **10** (all ten migrations verified in the active miniflare object file; an older orphaned local object shows 0001–0009 and is not in use); production D1 untouched.
- **Client-bundle leak scan:** zero defect ids (`CATALOGUE-001`…`AUTHZ-001`), zero `hunt_attempts`/`bug_reports`/`hint_mask`/evaluator strings; hint/reveal content absent; `hunt-*-001` present only as learner-safe curriculum registry keys (as designed).
- **Browser probe (headless Chrome 155 over raw CDP, production build served by an ephemeral `wrangler pages dev` on :8789 — not committed; the pre-existing :8788 dev server was left untouched):** 32/32 checks across `/about`, `/practice`, `/scenarios/manual-cart-add-quantity`, `/progress` × light/dark × 375/768/1024/1440 — zero horizontal overflow, exactly one `h1`, valid heading hierarchy (no skipped levels), zero unnamed interactive elements, visible `:focus-visible` ring on keyboard Tab, zero console errors/exceptions, zero non-required findings. Element-clipped screenshots inspected in both themes at 375/1024/1440 (rubric rows, verdict bands, discovery callout, recommended path steps with the COMPLETED/DISCOVERED chips on the locally-seeded `hunt-pricing-001` fixture, mobile-stacked step layout, durability panels). `/about#evaluation` deep link verified to scroll to the section (scrollY 1340, scroll-margin honoured). "Dark" captures required setting `localStorage['qa-practice-lab-theme']` via `Page.addScriptToEvaluateOnNewDocument` — plain `prefers-color-scheme` emulation did not reach the inline theme bootstrap on this Chrome; recorded so future probes use the same approach.
- **Deviations/limitations:** the browser probe is not committed (no browser runner — consistent with prior phases); the local D1 carries rows from an earlier WP1 probe (`hunt-pricing-001` attempt + reports, score 100, discovered) — visible in screenshots, local-only, never committed; completion-state interpretation (`lastSubmittedAt !== null`) is a documented interpretation of the approved plan's "Completion = a submitted report" (the WP1 aggregate exposes no per-hunt ever-submitted flag other than this field) — recorded here and in the plan; the report→submission-after-give-up edge case (status stays `revealed`, `lastSubmittedAt` set) is therefore shown as Completed, matching the plan's "completion regardless of score" wording while discovery stays uncredited; `/practice`'s recommended path and `/progress` each fetch the progress endpoint on mount (two pages, one request each — no shared cache introduced).
- **Next task: P4-M3 WP3 — Phase 4 final progress, scoring and release audit** (plan P4-M3 WP3; `docs/phase-4-exit-audit.md`). Do not start without explicit maintainer instruction; do not push, merge, PR or deploy.

### 2026-11-16 — Phase 4 P4-M3 WP1 implemented, verified & committed: progress API, attempt history & aggregate scoring + the real /progress

- **Scope:** P4-M3 WP1 only — `GET /api/v1/practice/progress`, attempt-history aggregation and the rewritten real-data `/progress` page. **No P4-M3 WP2 (scoring transparency, recommended path) or WP3 (exit audit) work.** Nothing pushed, merged, PR'd or deployed; no earlier commits amended. Production D1 remains `schema_version` 9; migration 0010 stays applied only to the local D1; `schema_version` stays **10** (no migration required or made — the endpoint is read-only). The 21 placeholder scenarios remain unchanged and non-runnable.
- **Git safety (all expectations met):** branch `feat/phase-4-learning-intelligence`; HEAD at session start was `ef627f4` (`feat: add phase 4 hint and reveal UI`) as expected; working tree clean at start; no reset, restore, stash, clean, branch switch, push, merge or deploy occurred.
- **`src/shared/learning.ts`:** new learner-safe contracts `ProgressPersistence`, `ProgressHuntEntry`, `ProgressRecentSubmission`, `ProgressTotals`, `ProgressResponse` (no ids; `attempts`, `inProgress`, `submitted`, `revealed`, `reports`, `discovered`, `hintsUsed`, `bestScore`, `averageBestScore`).
- **`src/server/reportQuality.ts`:** new exported `verdictForScore(score)` — the §6.4 bands (≥80 solid · 50–79 needs-work · <50 incomplete) now have one source of truth, shared by the evaluator and the progress read path. No behavioural change.
- **`src/server/progress.ts` (new; routes mounted in `app.ts`):** `GET /api/v1/practice/progress` (cookie-resolved; no attempt/customer ids ever accepted). Owner scope identical to attempts/history: caller session rows `OR` (when signed in) the active customer binding's rows — one table, no join, no double count; there is no cross-customer or admin path (staff gains nothing). `persistence: 'customer'` exactly when the active binding exists, else `'session'`. Response: `persistence`, `hunts` (one entry per wired registry hunt in registry order — `status` = latest attempt, `discovered` sticky across the hunt's attempts, `bestScore` = max across its attempts, `hintsUsed` summed across its attempts via the shared mask popcount, `attempts` counted, `lastSubmittedAt` = latest first submission, null until submitted), `recent` (≤10 newest `bug_reports` in scope, `ORDER BY report id DESC`; verdict from the persisted score via `verdictForScore`) and `totals` (attempts by status bucket — pure: attempts = inProgress + submitted + revealed; `reports` = submitted report rows; `discovered` = DISTINCT hunts discovered; `hintsUsed` = mask popcount sum; `bestScore` = max over scored attempts; `averageBestScore` = integer mean over scored attempts only, null until ≥1 is scored). Empty payload (all-`none` hunts, zeroed totals, `recent: []`) when no live practice session exists.
- **Discovery semantics (as instructed):** discovery credit requires the persisted `discovered = 1` **and a non-`revealed` attempt status** — a give-up that comes first keeps the attempt `revealed` even when a report is filed afterwards, and such an attempt confers no discovery (submit-then-reveal keeps the attempt `submitted` and keeps credit). A reveal alone awards no discovery; score and hints never convert into discovery; hints never lower a score. Report quality, attempt status and defect discovery stay separate signals throughout (tile, bar, chips, copy).
- **No internal identifiers:** response carries no attempt/report/customer/session ids, no `hint_mask`, `best_quality_score`, `bug_reports`/`hunt_attempts` names, no evaluator internals, no defect ids (asserted by test, markers list incl. all seven defect codes). No defect list or evaluator term leaves the server.
- **Attempt history & bounds:** hunts fixed at the registry size (7); `recent` capped at 10; single aggregate scan (`ORDER BY id DESC`) over the caller's attempt rows — attempts are bounded by learner action and cascade with the 7-day session TTL; per-session scoping identical to attempts history.
- **Frontend:** `src/features/progress/ProgressDashboard.tsx` (presentational; all states through props for SSR-markup tests) + rewritten `src/pages/ProgressPage.tsx` (container: fetch on mount — route remount re-reads; manual Refresh; abort on unmount; retry from error). Sections: persistence banner (guest: temporary, 7-day TTL, never transfers to an account; signed-in: attribution to the synthetic account at submission time; guest rows never transfer), honest zero-state callout with a link to the first recommended hunt, six stat tiles (Attempts, Reports submitted, Defects discovered X of 7, Hints used, Best score, Average best score), discovery `ProgressBar` (0–7), the seven hunts as link rows (status chip, discovered/not-discovered tag, best score, hints, last submitted, links to the wired scenario pages), recent submissions list (score, verdict tag, date), footer transparency note. Loading/error/retry/empty/populated states; `useDocumentTitle('Progress')`; `Breadcrumbs`; one `h1`; keyboard-accessible links/controls; `.sr-only` score sentences; refresh disabled in-flight. **All sample/demo progress markup removed** (`demoProgress`/`demoDisclaimer` untouched in `demo.ts` — content tests + dashboard still use them; the ProgressPage neither imports nor renders them). Old dead styles removed (`.progress-list`, `.progress-row(-link)`, `.progress-note`, `.tracked-*`).
- **Shared client:** `fetchProgress` typed client added to `src/features/practice/api.ts` (cookie session; no ids sent; `PracticeApiError` on non-OK; `signal` supported) — existing error conventions reused, no duplicated fetch logic. `src/lib/progressDates.ts` (pure, raw-string fallback on unparseable timestamps).
- **Verification (actual results):** `npm run check` — lint clean (one `react-hooks/set-state-in-effect` finding fixed by moving the in-flight flag into the user-action callback); typecheck clean (three projects — new markup test added to `tsconfig.app.json` include and excluded from `tsconfig.functions.json`); tests **662/662 passed** across **31 files** (was 624/624 → +38: 22 server + 16 SSR markup). `npm run build` — production build succeeded. Client-bundle leak scan — zero defect ids / `hint_mask` / `hunt_attempts` / `quality_score` / `best_quality_score` / `customer_id` / `practice_session`; `reveal_locked`/`hint_level_locked` appear only as the required error-code mappings; `/api/v1/practice/progress` present as expected. Migrations unchanged; local D1 `schema_version` **10**; production D1 untouched (9). ESLint clean. Server-focused suites: `tests/server/progress.test.ts` 22/22; `tests/pages/progress-page.test.tsx` 16/16.
- **Browser probe (headless Chrome 155 over CDP against the rebuilt production build on :8789 — ephemeral, not committed):** `/progress` verified across a fresh guest profile: empty state shows the guest-durability banner, "Nothing recorded yet" and the first-recommended-hunt link (`h1` = Progress, scrollWidth == innerWidth). A real hunt start + report through the same browser session (score 100, discovery earned) then shows the populated state: attempts 1 → (probe re-run bumped the fixture to 2), reports submitted 1/2, `Discovered` chip on the exercise row, discovery bar 1/7, recent submission with score 100 and SOLID verdict tag, `last submitted 16 Nov 2026` on the exercise row. Signing in with the demo account (`amara.okafor@example.com`) flips the banner to the signed-in attribution copy and persists across reloads; the guest rows of the same session remain attributed to the session. Matrix **375/768/1024/1440 px × light/dark: zero horizontal overflow, one `h1` per page, zero JS exceptions**; the only console entries were three network-level `401 (Unauthorized)` resource logs from the app's `auth/me` guest-state check (expected and handled — not exceptions). Full-page screenshots inspected in both themes (both render coherently within the Test Bench system; status tags carry text + dot, not colour alone). The probe is not committed (consistent with prior phases); its local D1 rows (a `hunt-pricing-001` attempt and its reports) stayed local-only.
- **Deviation from the plan's sketch (recorded deliberately):** the plan's progress contract sketch listed `recent: [{ attemptId, … }]`. `attemptId` was **dropped** — no internal database id may appear in a learner-facing payload (the attempts-history precedent), and the attempts-history endpoint likewise ships no ids. The plan doc (P4-M3 WP1 item 8) and README record the as-built contract. All other plan fields are as built, plus the `attempts`/`inProgress`/`submitted`/`revealed`/`reports`/`bestScore` totals extension the WP1 task enumeration required ("aggregate attempt counts by meaningful lifecycle status", "submitted report count", "best score and aggregate score information").
- **Limitations:** the browser probe is not committed (no browser runner — consistent with prior phases); the refresh in-flight guard is verified by markup test + probe, not by a committed browser runner; the aggregate scan is unbounded by contract (bounded in practice by learner behaviour and the 7-day cascade); interaction flows that need a live DOM (e.g. refresh re-fetch after returning to the route) were verified by probe, not committed; 375/768/1024 dark-theme passes were exercised via the overflow/h1/console probe rather than per-pixel screenshot review (screenshots were taken and inspected at 1440 px, both themes).
- **Next task: P4-M3 WP2 — Scoring transparency & recommended completion path** (plan P4-M3 WP2). Do not start without explicit maintainer instruction; do not push, merge, PR or deploy.

### 2026-11-16 — Phase 4 P4-M2 WP3 implemented, verified & committed: hint ladder, gated reveal UI, attempt-status chips

- **Scope:** P4-M2 WP3 only — the learner-facing hint/reveal/attempt-status surfaces on the wired hunt panels (`/practice` via `HuntPanel` and the scenario detail via `HuntLaunchPanel`). **No P4-M3 (progress dashboard, aggregate scoring, recommended path) work.** Nothing pushed, merged, PR'd or deployed; no earlier commits amended. Production D1 remains `schema_version` 9; migration 0010 stays applied only to the local D1; `schema_version` stays **10** (no migration required or made). The 21 placeholder scenarios remain unchanged and non-runnable. **With WP3, P4-M2 (WP1 + WP2 + WP3) is complete.**
- **Git safety (all expectations met):** branch `feat/phase-4-learning-intelligence`; HEAD at session start was `886f88c` (`feat: add structured bug report evaluation UI`) as expected; working tree clean at start; no reset, restore, stash, clean, branch switch, push, merge or deploy occurred.
- **`src/components/ui/Modal.tsx` (new):** the project had no shared accessible dialog primitive (two ad-hoc focus-trap copies in MobileNav/ScenarioFilterBar) — a minimal WAI-modal was implemented without adding a dependency: `role="dialog"` + `aria-modal="true"`, `aria-labelledby`/`aria-describedby` wired to rendered elements, focus moved inside on open (default: first focusable; the give-up dialog focuses **Keep investigating**), Tab/Shift-Tab trapped among visible focusables, **Escape closes**, backdrop activation closes, focus restored to the trigger element on close, `prefers-reduced-motion` respected. No `window.confirm`/`alert` anywhere.
- **Hint ladder (`src/features/practice/HintLadder.tsx` + pure `src/lib/hintReveal.ts`):** three clearly ordered levels rendered as accessible disclosures — an action button per unlockable level ("Unlock hint N"), a `aria-expanded` + `aria-controls` toggle with `role="region"` panel per unlocked level, and a **disabled** button with a visible lock note per locked level (no content, ever). Unlocks are sequential; the server is the sole authority (hint text arrives only from `POST …/hints`; `hint_mask` rules are never reimplemented client-side). Previously unlocked hints re-fetch from the server on mount (the unlock endpoint is idempotent), so refresh and session continuation restore the ladder exactly. A live `role="status"` counter announces "N of 3 hints used". One request in flight at a time (shared `createSingleFlight` gate) and controls are disabled while in flight — duplicate unlocks are impossible. Error codes map to learner-safe copy (`hint_level_locked`/`session_required`/`hunt_not_found`/`rate_limited`/5xx/network; server messages preferred when present; **no invented retry durations**; nothing auto-unlocks on failure). Hint content is never copied into client code — a test asserts no server hint/reveal registry string appears anywhere in client source or the production bundle.
- **Give-up confirmation (`RevealPanel.tsx`):** "Show the solution" opens the WAI-modal dialog (title "Show the solution?"); copy explains that revealing ends the investigation for the attempt and **does not count as discovering the defect** (score/best-score/discovery untouched). **Cancel ("Keep investigating") makes zero API requests and changes nothing**; **Confirm ("Show the solution", danger variant, in-flight guarded) POSTs `{ confirm: true }`** to the existing give-up endpoint. Escape/backdrop cancel; focus trapped; restoration to the trigger on close. Failures render learner-safe inline copy (dialog stays open for retry/cancel).
- **Reveal panel:** `GET …/reveal` on mount; `403 reveal_locked` renders a locked callout with **no content**; 200 renders the server-returned reveal verbatim: expected behaviour, actual behaviour, root cause, numbered reproduction steps, verification steps, concepts, common misconceptions — plus a `Callout` distinguishing **"Revealed — give-up"** (reveal is not a discovery; later reports keep score but can't change that the reveal happened) from **"Revealed — report submitted"** (evaluation and discovery credit kept exactly as recorded). Focus moves to the reveal heading only after a user-initiated give-up. **Report submission unlocks the reveal in-place** — `BugReportForm` gained an optional `onSubmitted` callback and both panels pass a nonce to `RevealPanel` (`refreshToken`), so the panel re-fetches and flips to the submitted-report variant without a refresh (before this wiring the panel would have stayed locked and forced a refresh or a wrong give-up). The reveal payload is never persisted in browser storage; a refresh re-authorizes against the server. Report score/best/discovery are never modified by any reveal path.
- **Attempt-status chips (`AttemptStatusChip.tsx` + `src/lib/attemptStatus.ts`):** on every hunt card in `/practice`, sourced from `GET …/attempt` per hunt (`fetchAttempt`) — `none` → neutral "Not started"; `in_progress` → amber "In progress"; `submitted` → green "Submitted · score" (score only when the server has one); `revealed` → neutral "Solution viewed" (required-neutral wording, never "Failed"). Discovery is never inferred or displayed. Loading → chip absent; fetch failure → explicit neutral "Status unavailable" (never a guess). Internal ids never appear; label-only rendering (no colour-only semantics); `.sr-only` full sentence per chip. Chips refetch on hunt start/reset, report submission and reveal. Both hunt panels are keyed by `huntId` — switching hunts never leaks prior hint/reveal/report UI state into the next attempt.
- **`src/lib/attemptStatus.ts` / `src/lib/hintReveal.ts`:** pure, unit-tested presentation/flow logic (ladder state machine, `createSingleFlight`, `restoreLadder`, `unlockHint`, `fetchRevealFlow`, `confirmGiveUpFlow`, learner-safe error mapping) — the components are shells over it, matching the WP2 `reportForm.ts` pattern.
- **API client (`src/features/practice/api.ts`):** added typed `fetchAttempt`, `requestHint`, `fetchReveal`, `giveUpAndReveal` (cookie session; never accepts or sends attempt ids; hunt id only; consistent `PracticeApiError` handling). No server endpoints or security behaviour changed.
- **Placement:** `/practice` (`HuntPanel`) and the scenario launch panel (`HuntLaunchPanel`), in the active-hunt learning block (hints → report → reveal). The pre-existing duplicated "Found something?" paragraph (panel wrapper + form) was deduped.
- **Verification (actual results):** `npm run check` — lint clean; typecheck clean (three projects); tests **624/624 passed** across **29 files** (was 546/546 → +78). `npm run build` — production build succeeded. Client-bundle leak scan — zero hint/reveal registry strings; defect ids absent (lowercase `hunt-*-NNN` matches are the learner-safe public route ids); `reveal_locked` appears only as the required 403 error-code mapping; `hint_mask`/`hunt_attempts`/evaluator internals absent. Migrations unchanged; local D1 reads `schema_version` **10**; production D1 untouched. **Browser probe (system Chrome over CDP — native Node 26 WebSocket + `/usr/bin/google-chrome`) against the rebuilt production build: 68/68 checks pass** — hunt start; hint 1 unlock; server-side skip to level 3 refused with `409 hint_level_locked` (also asserted via raw API call); hints 2 and 3 unlocked in order; refresh persists unlocked hints server-side; give-up dialog opens/cancels (**zero network requests on cancel**, asserted)/confirms; reveal sections render; discovery remains `false` with status `revealed`; reveal persists across refresh; `/practice` card shows "Solution viewed"; a separate hunt submitted a complete report → evaluation renders, reveal unlocks via the report path without any give-up (status stays `submitted`), reveal persists across refresh, card shows "Submitted · score"; **zero horizontal overflow at 375/768/1024/1440 px × light/dark; one h1 per page; zero console errors**. Screenshots inspected (hint ladder both themes, give-up dialog light, both reveal variants, hunt cards both themes).
- **Bug found & fixed during verification:** after a report submission the reveal panel stayed locked until refresh (it only fetched on mount). Fixed by threading a `refreshToken` from the report form into `RevealPanel` (and an `onSubmitted` callback on `BugReportForm`) — the reveal now unlocks in-place through the report path. Verified in the browser probe (B11/B13) and by `npm run check`.
- **Limitations:** interaction behaviour (focus trap, Escape, in-flight guards, restore) is verified at the controller/markup level (Node test environment — no DOM renderer, no new dependencies) plus the browser probe; no browser runner is committed. The give-up confirm path and the refresh-restore path were exercised only through the local production build. Production D1 remains at `schema_version` 9 (0010 unapplied remotely). Screenshots were taken at 1280px/1440px; the 375/768/1024 both-themes passes were exercised via the overflow/h1 probe, not per-pixel screenshot review.
- **Next task: P4-M3 WP1 — Progress API, history and aggregate scoring foundation** (plan P4-M3 WP1). Do not start without explicit instruction; do not push, merge, PR or deploy without approval.

### 2026-11-16 — Phase 4 P4-M2 WP2 implemented, verified & committed: structured bug-report form & evaluation feedback UI

- **Scope:** P4-M2 WP2 only — the learner-facing structured bug-report experience replacing the `BugReportExport` local-only capture. **No WP3 (hint/reveal UI, attempt-status chips), no P4-M3 (progress) work.** Nothing pushed, merged, PR'd or deployed; no earlier commits were amended. Production D1 remains `schema_version` 9; migration 0010 stays applied only to the local D1; `schema_version` stays **10** (no migration required or made). The 21 placeholder scenarios remain unchanged and non-runnable.
- **Git safety (all expectations met):** branch `feat/phase-4-learning-intelligence`; HEAD at session start was `05b5b8e` (`feat: add phase 4 hint and reveal backend`) as expected; working tree clean at start; no reset, restore, stash, clean, branch switch, push, merge or deploy occurred.
- **`src/lib/reportForm.ts` (new, pure, unit-tested):** form values/validation mirroring the server caps (`title`/`environment` ≤200, `preconditions` ≤1000, `steps` ≤4000, `expected`/`actual` ≤2000; severity/priority/reproducibility enum checks; empty-string severity/priority rejected), `toSubmission` (exactly the nine client-allowed keys — a test asserts no `qualityScore`/`feedback`/`discovered`/`evaluation`/`huntId`/`attemptId` can be constructed), `submitReportFlow` (framework-free submission controller with injected transport: duplicate guard → client validation → POST → typed outcome; 400 with `fields` mapped (unknown keys dropped), 401/404/429/5xx/network mapped to learner-safe messages; raw exception text never surfaced; failure outcomes carry no evaluation), `describeSubmitError`, `verdictDisplay` (Solid/Needs work/Incomplete bands — display only, never recomputed), `reportMarkdown`/`escapeMarkdownText`/`reportFilename` (download generation; escapes `&`/`<`/`>`, backslashes, backticks, heading-like lines; excludes ids and check ids), and the shared `REPORT_FIELD_LABELS`/`REPORT_FIELD_IDS`/`REPORT_FIELD_ORDER`.
- **API client (`src/features/practice/api.ts`):** `PracticeApiError` gained optional per-field `fields: Record<string,string> | null`; `errorFrom` propagates server `fields`; new typed `submitReport` (POST, cookie session, no attempt ids accepted or constructed). Error envelopes unchanged.
- **Components (new):** `BugReportForm.tsx` (the form: persistent visible labels, explicit `(required)`/`(optional)` markers, impact-based severity options, independent p1–p4 priority, reproducibility defaulting to `always`; blur inline validation; in-flight ref-guard + disabled submit (duplicate submissions impossible); failure preserves all entered text; result state renders the evaluation instead of the form with "Revise and resubmit" (values intact) and "Download the report (.md)"), `ReportEvaluationView.tsx` (server response verbatim: score /100 in mono, verdict tag reusing the `Tag` vocabulary, 10-check pass/improve checklist with icon+text (never colour-only, `.sr-only` pass/fail cues), **report quality vs. finding the defect** explainer with the live `attempt.discovered` state, "no AI — deterministic rules" copy), `ReportErrorSummary.tsx` (`role="alert"`, `tabIndex={-1}`, focus target on any failed submit; entries name the field ("Report title — This field is required.") and move focus to the control; WCAG 2.4.4-safe link text), `src/styles/components.css` (`.report-*`, `.form-error-summary`, `.field-*`, matching the checkout/login idioms; single-column ≤640 px; both themes).
- **Placement:** the report panel renders on **both** wired hunt panels while a hunt is active — `/practice` (`HuntPanel`) and the scenario launch panel (`HuntLaunchPanel`, scenario detail) — and nowhere else. `BugReportExport.tsx` is removed outright (no compatibility shim).
- **Verification (actual results):** `npm run check` — lint clean; typecheck clean (three projects); tests **546/546 passed** across **26 files** (was 492/492 → +54). `npm run build` — production build succeeded. Client-bundle leak checks — zero matches for the seven defect ids, zero hint/reveal registry strings; `hunt-*-NNN` matches are the learner-safe route ids already shipped in the wiring. **Browser probe (system Chrome over CDP — the repo has no browser-test harness; no dependency added; Node 26 native WebSocket + `/usr/bin/google-chrome`) against the production build on a scratch port: 32/32 checks pass** — hunt start; empty submit → linked error summary + focus lands on the summary; summary link moves focus to the field; junk report → evaluated (score 17/100, incomplete); revise preserves text; complete report → evaluated (score 100/100, solid); checklist and discovery-vs-quality explainer render; download .md (filename `bug-report-<slug>-<date>.md`, contains submitted fields/enums/score/verdict/discovery note; zero defect ids, hunt ids, check ids or internals — verified by reading the file); blocked-network failure → safe message, text preserved; retry → success; **zero horizontal overflow at 375/768/1024/1440 px**; light+dark themes activate; zero console errors. Screenshots inspected (desktop evaluation view, light/dark form, error summary close-up, both themes at 375 px).
- **Limitations:** interaction behaviour (focus management, blur wiring, in-flight guard) is covered at the controller/markup level (Node test environment — no DOM renderer) plus the browser probe; no automated browser runner is committed to the repo. The probe uses a fresh guest session per run. Production D1 remains at `schema_version` 9. The full-page screenshot shows the form far down `/practice` — not a defect; the page is long by design.
- **Next task: P4-M2 WP3 — Hint, Reveal & Attempt-Status UI** (plan P4-M2 WP3). Do not start without explicit instruction; do not push, merge, PR or deploy without approval.

### 2026-11-16 — Phase 4 P4-M2 WP1 implemented, verified & committed: progressive hints & gated solution reveal (backend only)

- **Scope:** P4-M2 WP1 only — three-level progressive hints and the server-controlled, gated solution reveal for the seven runnable bug-hunt hunts. **No UI, no report form, no evaluation view, no `/progress`, no P4-M3 work.** Nothing pushed, merged, PR'd or deployed; no earlier commits were amended. Production D1 remains `schema_version` 9; migration 0010 stays applied only to the local D1; `schema_version` stays **10** — **no migration was required** (0010 already carries `hint_mask` CHECK 0–7, `status='revealed'`, `revealed_at`). The 21 placeholder scenarios remain unchanged and non-runnable.
- **Git safety (all expectations met):** branch `feat/phase-4-learning-intelligence`; HEAD at session start was `c61cc1f` (`feat: evaluate phase 4 bug reports`) as expected; working tree clean at start; no reset, restore, stash, clean, branch switch, push, merge or deploy occurred.
- **New server-only registries (content, compiled code):** `src/server/hints.ts` (`HINTS` — exactly seven hunts × three levels: L1 Orient / L2 Focus / L3 Narrow; investigation guidance only; no defect ids, internal defect titles, SQL, file or function identifiers; L3 is one step from the answer but never discloses it) and `src/server/reveals.ts` (`REVEALS` — exactly seven hunts; `expected`/`actual`/`rootCause`/`reproduction[]`/`verification[]`/`concepts[]`/`commonMisconceptions[]` as learner-safe behaviour-level prose; `title` in payloads is the learner-safe hunt title). Routing in `src/server/learning.ts`, mounted under `/v1`. **Neither registry is imported by any client module — verified after `npm run build`: `dist/` assets and `index.html` contain zero hint/reveal strings and none of the seven defect ids.**
- **Endpoints (as built):**
  - `POST /api/v1/practice/hunts/:huntId/hints` — strict `{ level: 1|2|3 }` (`400 invalid_level` otherwise); `401 session_required` without a live practice session; `404 hunt_not_found` / `400 invalid_request` for unknown/malformed hunt ids. Level N requires level N−1 already used on the attempt (`409 hint_level_locked`) — the ladder cannot be skipped via request parameters; levels are served cumulatively and re-requesting an unlocked level is idempotent (200 with the same text, no double count). Usage is a bitmask on the attempt row (bit 1/2/4 = levels 1/2/3), updated with one guarded atomic `hint_mask | bit` statement — progress persists across refreshes and session continuation, is scoped per (session, hunt), and is never readable across sessions (customer binding does not widen it). A hint request never reveals any reveal content and viewing all three hints never unlocks the solution; a session that never started the hunt mints its attempt implicitly on first hint request (consistent with the report path). Response: `{ level, hint, hintsUsed }` (0–3).
  - `GET /api/v1/practice/hunts/:huntId/reveal` — `200` with the reveal payload **only** when the caller's attempt for this hunt is `submitted` (a persisted report exists) or `revealed`; otherwise `403 reveal_locked` — including cookie-less callers and attempts that do not exist (this read mints nothing). Discovery is not consulted. Response: `{ huntId, title, expected, actual, rootCause, reproduction[], verification[], concepts[], commonMisconceptions[], attempt }` where `attempt` is the learner-safe `AttemptView` (additive nesting vs the plan sketch — approved by the WP1 brief's "return learner-safe attempt status" rule; recorded as a deviation in the plan note).
  - `POST /api/v1/practice/hunts/:huntId/reveal` — the explicit, confirmed give-up. Requires `{ confirm: true }` (anything else → `400 invalid_request`) and a live session (`401 session_required`). One atomic statement marks an `in_progress` attempt `revealed` and stamps `revealed_at` via `COALESCE` (first unlock time preserved); a `submitted` attempt stays `submitted` (never downgraded); a `revealed` attempt stays `revealed`. Prior report submissions, `best_quality_score` and sticky `discovered` are preserved untouched. **Give-up never awards discovery** and never marks `submitted`. Response equals the GET envelope; idempotent under retries.
- **Report submission integration:** unchanged by WP1 — the report path already transitions `in_progress → submitted` inside the same all-or-nothing D1 batch as the insert, and reveal eligibility reads that status, so a successfully persisted report makes the solution eligible on that same attempt. A failed report (400 validation, 429 rate limit, or batch rollback) never unlocks the reveal. Report submission and reveal retrieval stay separate endpoints; the report response carries no reveal content. Rate limiting unchanged (global 120/min per-IP backstop covers hints/reveals; `report:<iphash>` 30/min untouched). Error envelopes stay `{ error, message }`; `Cache-Control: no-store` applies globally.
- **Discovery independence:** nothing in WP1 sets `discovered`. Give-up never awards it; viewing hints never awards it; a high score alone cannot exist without a submission (there is no pre-submit score) and even a 100 score reveals only through the submitted status; the evaluator's finding check (WP3) remains the sole source of `discovered`, sticky in SQL. Verified by tests, including the give-up → full-quality report sequence (attempt stays `revealed`, `discovered` flips to 1 from the evaluation).
- **Verification (actual results):** `npx vitest run tests/server/hints-reveal.test.ts` — 33/33 passed. `npm run check` — lint clean; typecheck clean (`tsconfig.app.json`, `tsconfig.node.json`, `tsconfig.functions.json`); full suite **492/492 passed** across 24 files. `npm run build` — production build succeeded (`dist/`, ~489 KB JS gzip ~142 KB). Client-bundle leak check on `dist/` — zero matches for hint/reveal content strings and defect ids. No migration; existing migrations untouched (verified in the diff). ESLint covers the new files cleanly.
- **Files changed:** `src/shared/learning.ts` (added `HintLevel`/`HintResponse`/`HuntReveal`/`RevealResponse` learner-safe contract types — no content), `src/server/hints.ts` (new), `src/server/reveals.ts` (new), `src/server/learning.ts` (new routes), `src/server/attempts.ts` (additive `resolveAttemptForView` read helper — read paths never mint attempts), `src/server/app.ts` (mount `learningRoutes`), `tests/server/hints-reveal.test.ts` (new, 33 tests), `docs/phase-4-learning-intelligence-plan.md` (dated WP1 note in P4-M2), `README.md` (one factual status line), `PROJECT_STATE.md` (this entry; §1 snapshot; §9; §13; §14).
- **Not verified / outstanding:** no browser verification (no UI ships in WP1 — hint/reveal surfaces land in P4-M2 WP3); the both-themes × 375/768/1024/1440 pass is a WP2/WP3 concern; production D1 remains at `schema_version` 9 (0010 unapplied remotely); failed-batch fault injection does not exist in this codebase (the 400/401/rate-limit paths are covered instead).
- **Exact next task:** **P4-M2 WP2 — Bug-Report Form & Evaluation Feedback UI** (plan §6.2 / P4-M2 WP2): the structured report panel replacing `BugReportExport` internals, inline validation + error summary, the deterministic evaluation result view, both-themes × 4 widths verification and browser probe — in a fresh session, only on explicit maintainer instruction. Do not start it without instruction; do not push, merge or deploy without approval.

### 2026-11-16 — Phase 4 P4-M1 WP3 reviewed, reconciled & committed: deterministic bug-report evaluator

- **Scope:** P4-M1 WP3 only — the deterministic bug-report evaluator (plan §6.4 rubric), wired into the POST report path. **No P4-M2 functionality** (no hints, reveal, report UI, scoring UI, `/progress`) was implemented; nothing pushed, merged, PR'd or deployed; WP1 and WP2 commits untouched (no amend). Production D1 remains `schema_version` 9; migration 0010 stays applied only to the local D1; `schema_version` remains **10** — **no migration was required** (0010 already carries `quality_score`, `feedback`, `best_quality_score`, `discovered`).
- **Git safety (all expectations met):** branch `feat/phase-4-learning-intelligence`; HEAD `968d144` (`feat: add phase 4 attempt and report persistence`); working tree clean at session start; no reset, restore, stash, clean, branch switch, push, merge or deploy occurred.
- **Evaluator (`src/server/reportQuality.ts`, pure, server-only):** plan §6.4 exactly — ten checks (`title-present` 10 · `environment-present` 10 · `steps-present` 15 · `steps-quality` 10 · `expected-present` 8 · `actual-present` 8 · `expected-actual-distinct` 7 · `severity-valid` 5 · `priority-valid` 5 · `finding` 22), integer score 0–100, verdict bands ≥80 `solid` · 50–79 `needs-work` · <50 `incomplete`. No AI, network, clock, randomness or hint penalties; no client-supplied score/feedback/discovery is consulted (unknown body keys, including spoofed `qualityScore`/`feedback`/`discovered`/`evaluation`, are ignored by validation — asserted by test). Feedback messages describe the *report* only; none names the fault location, an answer shape, or a finding-check term (lint-asserted over every message). Explicit input/output types; labelled checks `{id, label, passed, message}`; curated finding-check term groups live in the module (`FINDING_GROUPS`, exported for the server and its test suite only) with one shared normalization pipeline (case-fold, NFKD diacritics strip, punctuation → token boundaries, whitespace collapse) and token-boundary, synonym-tolerant matching — `researcher` never matches `search`. Finding evidence is title + steps + expected + actual only; environment/preconditions mention-matching awards nothing (tested). Inspection found **no internal inconsistency in §6.4**; under-specified points are documented deterministic choices (placeholder set + repeated-single-character + all-identical-tokens rules; Jaccard distance ≥ 0.6 for token disjointness — the "≥ 60% token disjoint" reading; newline/inline numbered-marker step counting; any digit/quoted string/URL-like path as the concrete token; enum re-validation case-insensitively; Jaccard/distinct applied to trimmed input). Discovery is possible only via the finding check — a near-perfect report with no finding-group vocabulary scores 78 and does NOT award `discovered` (tested).
- **Persistence & atomicity:** the evaluator runs synchronously after validation, before the D1 batch. Report insert binds the computed score and `JSON.stringify([{id, passed, message}])` (10 checks — far under the 16 KB cap). The attempt stamp computes `best_quality_score` as a **running maximum** and `discovered` as **sticky** (`CASE WHEN discovered = 1 OR :new = 1 THEN 1 ELSE 0`) in SQL inside the same all-or-nothing batch — neither can race a concurrent submission, and retry leaves both consistent. `revealed` attempts stay `revealed`; only the first `submitted_at` is kept; `customer_id` semantics unchanged (submit-time, signed-in active accounts only). A failed batch leaves neither report nor attempt update — asserted both for a clean attempt and for an already-scored one (prior row byte-identical after rollback).
- **Best score & sticky discovery:** best is the max across the attempt's submissions (strong→weak keeps 100; weak→strong raises 10→100; revealed attempts keep their scores). `discovered` once earned never reverts (strong→weak→weak stays discovered).
- **Response safety:** `201 { attempt, report, evaluation }` (contract: `evaluation` is now a required member of `ReportSubmissionResponse` — additive). No defect ids, attempt/report/database ids, finding-check terms, group definitions, evaluator internals, hint/reveal content, or solution material in the payload (asserted, including the no-leakage lint). Client bundle grep: zero defect ids (exact case), zero evaluator internals (`evaluateReport`, `FINDING_GROUPS`, …), and no finding-group fingerprint terms; the four content-word coincidences (`accumulation`, `insufficient`, `not yours`, `another account`) are verified learner-facing copy from the Phase 3 scenario catalogue/WP1 curriculum, not the evaluator.
- **WP2 placeholders (removed):** `quality_score=0`/`feedback='[]'`/absent evaluation are gone; the submission path now always evaluates synchronously. `attempts.test.ts` updated accordingly (201 payload keys now `['attempt','evaluation','report']`; persisted `quality_score=100` with all ten checks passing for the canonical full-quality report; `feedback` JSON parses to ten passed checks).
- **Verification (executed, not assumed):** `tests/server/report-quality.test.ts` — **53 tests, all green** (every check independently, boundaries 9/10 title, 120/121, 40-char exactly, 2-step paths, numbered markers, quote/path/digit concrete tokens, placeholder matrix, verdict-band edges 80/79/50/45, 100/100 per hunt, per-hunt isolation with exclusive-term fixtures, synonym/normalization/case/punctuation variants, environment-only masking, junk-salad acceptance scoped to curated-term gaming, determinism across fixtures, leakage lint). `tests/server/attempts.test.ts` — **48 tests, all green** (incl. the new WP3 block: persistence of computed score/feedback, client-spoofed evaluator fields ignored, best-score retention both directions, sticky discovery, discovery below 50, high score without discovery (78, not discovered), failed validation persists nothing, failed batch atomic rollback — clean and already-scored, revealed stays revealed, cross-session isolation, payload leak assertions). **Total: 459 tests green** (393 → +66). `npm run check` clean (lint → typecheck → test); `npm run build` passes; production bundle re-greped as above; local D1 verified on `schema_version` 10 (`node:sqlite` read of the `.wrangler` state); migrations unchanged (`git status` shows none); no production contact.
- **Documentation:** `PROJECT_STATE.md` and `README.md` updated truthfully (WP3 status; placeholders gone; no evaluation UI until P4-M2). Plan reconciled with a dated "WP3 implemented" note (§P4-M1, after the WP2 note) — migration-free wiring, running-max/sticky-in-SQL design, finding-check rules, the documented deterministic choices for under-specified §6.4 points (Jaccard ≥ 0.6 reading; step counting; concrete-token rule; placeholder rules), and the removal of the WP2 placeholders. Three-milestone structure unchanged; WP1/WP2 historical records preserved; README repo-shape and status sections updated.
- **Commit:** WP3 reviewed and committed in this turn as **`feat: evaluate phase 4 bug reports`** (exact hash via `git log -1`; this file is part of that commit). No amendment of WP1 (`5210ebb`) or WP2 (`968d144`) occurred. No push, merge, PR or deployment occurred.
- **Not verified / outstanding:** no browser verification (no UI ships in WP3 — evaluation results and attempt state are API-only, rendered in P4-M2); the 375/768/1024/1440 both-themes pass is a P4-M2 concern; production D1 remains at `schema_version` 9 (0010 unapplied remotely); dark-theme spot check still outstanding (pre-existing).
- **Exact next action:** **P4-M2 — Complete Bug-Hunt Learning Experience** (hint ladder & gated reveal backend, the learner-facing bug-report form with evaluation feedback, hint/reveal/attempt-status UI; plan §6.2 / P4-M2) — in a fresh session, only on explicit maintainer instruction. Do not start P4-M2 without instruction; do not push, merge or deploy without approval.

### 2026-11-16 — Phase 4 P4-M1 WP2 review, reconciliation & branch commit

- **Scope:** review / documentation reconciliation / verification / Git task only. **No WP3 (deterministic evaluator), hints, reveal, scoring UI or any P4-M2 functionality was implemented.** Nothing pushed, merged, PR'd or deployed; WP1 and the prior planning commits remain untouched (no amend). Production D1 remains `schema_version` 9; migration 0010 is applied only to the local D1.
- **Git safety (all expectations met):** branch `feat/phase-4-learning-intelligence`; HEAD `5210ebb` (`feat: complete phase 4 curriculum foundation`, the approved WP1 baseline); working tree carried exactly the expected WP2 implementation + documentation changes (migration 0010, `attempts.ts`, `reports.ts`, `src/shared/learning.ts`, `app.ts`, `practice.ts`, `hunts.ts`, `rateLimit.ts`, four schema-assertion test files, new `tests/server/attempts.test.ts`, `PROJECT_STATE.md`, `README.md`). No reset, restore, clean, stash or branch switch occurred.
- **Migration 0010 review (passed):** additive-only — two new tables (`hunt_attempts`, `bug_reports`), four indexes, previous migrations untouched; `schema_version` 9 → 10; length CHECKs everywhere the application caps apply; enum CHECKs for status/severity/priority/reproducibility (severity and priority are independent axes, never derived); `hint_mask` 0–7; `discovered` 0/1; `best_quality_score` 0–100 (nullable). FK behaviour verified: `hunt_attempts → practice_sessions` **ON DELETE CASCADE**, `customer_id → customers` **ON DELETE SET NULL** (attempt snapshot preserved on customer delete), `bug_reports → hunt_attempts` **ON DELETE CASCADE**. The plan's sketch carried no uniqueness rule; as built, the **partial unique index `idx_hunt_attempts_one_live`** (`hunt_attempts(practice_session_id, hunt_id) WHERE status = 'in_progress'`) enforces one live attempt per (session, hunt) at the database layer — the deliberate, documented deviation, retained. Both fresh-install and 0001–0009 → 0010 upgrade paths verified (planted session/cart/order survive intact; `schema_version` = 10).
- **Attempt lifecycle & idempotency review (passed):** all three hunt-start paths (idempotent re-start, switch, fresh-mint) call `ensureLiveAttempt`; creation is race-safe (`INSERT … ON CONFLICT … DO NOTHING` against the partial unique index + re-read) — retries/concurrency cannot mint duplicate live attempts; starting another hunt preserves prior attempts per hunt; `submitted`/`revealed` attempts are never reused (next start mints fresh); report submission attaches to the live attempt, else the latest (resubmission), else creates one implicitly. Status transitions: `in_progress → submitted`; **`revealed` stays `revealed`**; `submitted` stays `submitted`; only the first `submitted_at` is kept; `customer_id` stamped at submit time (active signed-in customer only — never at hunt start, never retroactively for guests); `best_quality_score` stays NULL and `discovered` stays 0 in WP2. Session ownership is resolved exclusively from the `mpl_session` cookie; client-supplied attempt ids are never accepted. Reset remains non-destructive (re-stamp; attempts survive); maintenance sweep unchanged — attempts/reports cascade with the practice session's 7-day TTL (verified by test; audit tables untouched).
- **Report API & validation review (passed):** fields match the approved Phase 4 report structure; layered validation (types → control chars → length caps → enums) with per-field `400` messages in the checkout style; single-line fields trim + collapse `\s+`; multi-line fields normalize CRLF→LF and permit `\n`/`\t`; all other C0/C1/DEL rejected; enums case-insensitive, stored lowercase; unknown keys ignored; severity/priority independent. Report insert and attempt stamp commit as **one all-or-nothing D1 batch** (mirrors D1 semantics in the test harness; a failed batch rolls both back). The response never exposes internal ids, defect ids, hint/reveal content or evaluator internals; response envelopes and error conventions preserved (`{ error, message }`; `400` / `401 session_required` / `404 hunt_not_found` / `429 rate_limited`).
- **WP2 placeholders (verified, documented as temporary, replaced by WP3):** `quality_score` stored as `0`; `feedback` stored as `'[]'`; response echoes `qualityScore: 0` / `feedback: []`; `best_quality_score` remains NULL; `discovered` never awarded; response carries no `evaluation` key. The plan + README + this entry record that WP3 replaces all of these inside the same request path / D1 batch.
- **Rate limiting review (passed):** `report:<iphash>` scope added to the existing fixed-window limiter (`REPORT_LIMIT = 30`), mirroring checkout's 30/min; consumed **before** body parsing; only SHA-256 hashes stored (raw-IP buckets never match — asserted by test); `429 rate_limited` + `Retry-After` on overflow; skipped when no IP is visible (local-dev convention); unrelated scopes untouched. Limitation recorded: the synchronous SQLite test harness cannot test true concurrency; the 29/30/31 boundary and scope isolation are covered serially, and the atomic upsert (`INSERT … ON CONFLICT … RETURNING`) remains the real concurrency guard. No second limiter introduced.
- **Ownership & retention guarantees (verified):** cross-session attempt/report access prevented (all queries scoped to the caller's live session + server-resolved customer binding); customer-bound history follows the submit-time attribution rule (re-signed-in learners see their bound attempts; another customer sees none); signed-out/guest paths stay session-scoped; expired-session cleanup cascades to attempts and reports; no endpoint accepts a defect id; hunt ids are path-validated against the registry.
- **Phase 4 plan reconciled:** `docs/phase-4-learning-intelligence-plan.md` now records the as-built WP2 details — migration location (`db/migrations/`), `idx_hunt_attempts_one_live`, report API behaviour and validation rules, lifecycle/idempotency/attribution/cascade/atomic-batch behaviour, the `report:<iphash>` 30/min scope, the temporary placeholders, and every deviation/limitation (401 `session_required` for cookie-less submissions; no `409` anywhere (the contract defines no conflict condition); revealed-stays-revealed; serial-only rate-limit boundary testing; local-dev missing-IP convention). Three-milestone structure unchanged; no planned functionality removed.
- **Verification (executed, not assumed):** focused suites `tests/server/attempts.test.ts` (35 tests green — migration fresh + upgrade, FKs/CHECKs/one-live index, cascade, lifecycle, idempotency, report validation matrix, ownership/isolation, history bound, 429 boundary 29/30/31, raw-IP non-match, scope isolation) and `tests/server/{catalogue,cart,checkout,hardening}.test.ts` (103 tests green — schema-version assertions updated to 10). `npm run check` clean; `npm run build` passes. Local D1 verified on `schema_version` 10. Full results recorded in §14.
- **Documentation:** `PROJECT_STATE.md` and README updated truthfully (WP2 implemented/committed; production unchanged). Plan reconciled as above.
- **Commit:** WP2 reviewed, reconciled and committed in this turn as `feat: add phase 4 attempt and report persistence` (the hash is recoverable with `git log -1`; this file is part of that commit). No amendment of WP1 (`5210ebb`) occurred. No push, merge, PR or deployment occurred.
- **Exact next action:** **P4-M1 WP3 — the deterministic bug-report evaluator** (`src/server/reportQuality.ts`, pure function; wired into the POST report path replacing the `quality_score=0`/empty-feedback placeholder in the same request path; stamps `quality_score`, `feedback`, `hunt_attempts.best_quality_score` and sticky `discovered` inside the same D1 batch as the insert; rubric exactly §6.4; unit suite `tests/server/report-quality.test.ts`) — in a fresh session, only after explicit maintainer instruction.

### 2026-11-16 — Phase 4 P4-M1 WP2 implemented: attempts & structured report persistence (branch only, uncommitted)

> **Addendum (same day, review turn):** WP2 was reviewed, reconciled and **committed** as `feat: add phase 4 attempt and report persistence` — see the entry above this one. The historical record below is preserved unchanged.

- **Scope:** P4-M1 WP2 only — durable, session-scoped hunt attempts and structured bug-report persistence. **No evaluator, no scoring, no finding checks, no hints/reveals, no UI, no `/progress`, no P4-M2/P4-M3 work.** Nothing committed, pushed, merged or deployed; WP1 remains the committed branch baseline (`5210ebb`), untouched.
- **Git safety:** `git status --short` clean, branch `feat/phase-4-learning-intelligence`, HEAD `5210ebb` (`feat: complete phase 4 curriculum foundation`) — exactly as expected; nothing reset/stashed/discarded; branch not switched; **no commit, push, merge, PR or deployment occurred** (per instruction; WP2 changes are left in the working tree for maintainer review).
- **Path deviation (recorded):** the task instruction called the file `migrations/0010_hunt_attempts.sql`; this repository's convention (AGENTS.md, README, `tests/helpers/fake-d1.ts`) is `db/migrations/`, so the migration landed as **`db/migrations/0010_hunt_attempts.sql`**. Content and numbering are unchanged.
- **Migration `0010_hunt_attempts.sql` (additive; `schema_version` 9 → 10):** two new tables, identical shapes to the approved plan, plus defense-in-depth length CHECKs and a partial unique index.
  - `hunt_attempts(id PK, hunt_id TEXT NOT NULL CHECK(length 1–64; NOT a FK — compiled registry, mirrors `practice_sessions.hunt_id`), practice_session_id INTEGER NOT NULL REFERENCES practice_sessions(id) ON DELETE CASCADE, customer_id INTEGER REFERENCES customers(id) ON DELETE SET NULL, status TEXT NOT NULL DEFAULT 'in_progress' CHECK in ('in_progress','submitted','revealed'), hint_mask INTEGER NOT NULL DEFAULT 0 CHECK 0–7, best_quality_score INTEGER NULL CHECK 0–100, discovered INTEGER NOT NULL DEFAULT 0 CHECK 0/1, created_at/updated_at TEXT DEFAULT strftime('%Y-%m-%dT%H:%M:%fZ','now'), submitted_at TEXT, revealed_at TEXT)`.
  - `idx_hunt_attempts_session_hunt(practice_session_id, hunt_id, id)`; **`idx_hunt_attempts_one_live` UNIQUE on (practice_session_id, hunt_id) WHERE status='in_progress'** — enforces the one-live-attempt invariant at the database; `idx_hunt_attempts_customer(customer_id) WHERE customer_id IS NOT NULL` for the signed-in history read.
  - `bug_reports(id PK, attempt_id INTEGER NOT NULL REFERENCES hunt_attempts(id) ON DELETE CASCADE, title/environment/steps/expected/actual TEXT NOT NULL with length CHECKs (200/200/4000/2000/2000), preconditions TEXT NULL ≤1000, severity CHECK in ('critical','high','medium','low'), priority CHECK in ('p1','p2','p3','p4'), reproducibility TEXT NOT NULL DEFAULT 'always' CHECK in ('always','sometimes','once'), quality_score INTEGER NOT NULL CHECK 0–100, feedback TEXT NOT NULL CHECK length ≤16384 (JSON), created_at default as above)`; `idx_bug_reports_attempt(attempt_id, id)`.
  - Storage timestamps use the same `strftime('%Y-%m-%dT%H:%M:%fZ','now')` convention as every existing migration. Previous migrations untouched; upgrade path 0001–0009 → 0010 verified with planted session/cart/order (all pre-existing rows intact, `schema_version` = 10) and fresh-install path verified.
- **Attempt lifecycle & idempotency (`src/server/attempts.ts`):** hunt start (`practice.ts`, all three entry paths — idempotent re-start, switch, fresh-mint) now calls `ensureLiveAttempt`, which returns the caller's live in_progress attempt for (session, hunt) or creates one. Creation is race-safe: `INSERT … ON CONFLICT(practice_session_id, hunt_id) WHERE status='in_progress' DO NOTHING` against the partial unique index, then a re-read — two concurrent starts can never mint two live attempts, and legitimate retries are no-ops. Starting a different hunt opens/reuses that hunt's attempt; starting a hunt whose attempt is already `submitted`/`revealed` mints a fresh `in_progress` attempt (completed attempts are preserved as history). Report submission attaches to the live in_progress attempt, else to the latest attempt (resubmission), else creates one — report insert and the attempt's submission stamp commit as **one all-or-nothing D1 batch**. Status transitions: `in_progress → submitted` on report; **`revealed` never flips to `submitted`** (give-up is never a completion); `submitted` stays `submitted`. `submitted_at` keeps only the first submission time. `customer_id` is stamped at **submit time** when signed in (mirrors `orders.customer_id`, never adopted retroactively for guests); `discovered` untouched until WP3; `best_quality_score` stays NULL in WP2 (no evaluator exists yet). Attempts cascade with the practice session (orders precedent — reset stays non-destructive and preserves attempts; maintenance sweep/7-day TTL deletes them).
- **API surface (additive; learner-safe; no internal ids, no defect data):**
  - `POST /api/v1/practice/hunts/:huntId/report` — validates hunt id against the registry (400 malformed / 404 unknown), consumes `report:<iphash>` (see rate limiting), requires a live practice session (`401 session_required` otherwise), validates the body (type checks → control-character rules → length caps → enum checks; per-field 400 messages in the checkout style), attaches the caller's signed-in active customer when present, persists the report with the WP2 placeholder (`quality_score=0`, `feedback='[]'` — **WP3 replaces this with the real evaluation in the same request path**), stamps the attempt, answers `201 { attempt, report }`.
  - `GET /api/v1/practice/hunts/:huntId/attempt` — current attempt for (session, hunt): `{ status, hintsUsed, bestQualityScore, discovered, submittedAt }`; returns the `status:'none'` shape when none (404-free) and `404 hunt_not_found` / `400` for forged/malformed ids.
  - `GET /api/v1/practice/attempts` — bounded history (≤50, newest first) across hunts for this session, plus customer-bound attempts when signed in; guest history is session-scoped only.
  - All three are resolved from the `mpl_session` cookie; attempt ids are never accepted from the client; no cross-session or cross-customer read path exists; staff gains nothing. `Cache-Control: no-store` (global). Hunt summary responses, commerce APIs and envelopes are unchanged apart from WP1's additive `curriculum`. Contracts live in `src/shared/learning.ts` (attempt/report/evaluation types, learner-safe by construction).
- **Validation rules (server-side, `validateReportBody`):** title 1–200 single-line; environment 1–200 single-line; preconditions optional ≤1000 multi-line; steps 1–4000 multi-line; expected/actual 1–2000 multi-line; all trimmed (multi-line: CRLF/CR→LF, interior structure kept); single-line fields collapse `\s+`→single space; control-character rejection: C0/C1/DEL rejected everywhere, `\n`/`\t` additionally permitted only in the multi-line fields; severity `critical|high|medium|low`, priority `p1|p2|p3|p4`, reproducibility `always|sometimes|once` (default `always`) — enums matched case-insensitively and stored lowercase (meaning unchanged); unknown body keys ignored; DB CHECKs mirror all caps/enums.
- **Rate limiting:** `report:<iphash>` — **30 submissions/IP/minute**, scope added to the existing fixed-window limiter (`src/server/rateLimit.ts`, `REPORT_LIMIT = 30`), mirroring the checkout budget. Consumed **before** body parsing so malformed-traffic churn is bounded too; `429 rate_limited` + `Retry-After` on overflow; only a SHA-256 hash of the IP is stored (raw-IP buckets never match, asserted by test); skipped entirely when no IP is visible (local dev); unrelated scopes (`checkout`) do not consume it. No second limiter system introduced.
- **Maintenance:** `src/server/maintenance.ts` intentionally unchanged — attempts/reports cascade with their practice session via FK; the sweep deletes expired sessions as before (cascade verified by test). Audit tables (`inventory_adjustments`, `order_cancellations`) untouched.
- **Verification (executed, not assumed):** focused suite `tests/server/attempts.test.ts` — **35 tests, all green** (fresh migration to 10; 0001–0009→0010 upgrade with planted session/cart/order, data intact; FKs, enum/length CHECKs, one-live-attempt partial unique index, session cascade, customer SET NULL; attempt creation on start + repeat starts + switching; submit→submitted→fresh attempt; reveal stickiness; report validation matrix incl. control chars and length caps; 201 payload key-exactness; defect-id absence; guest vs signed-in stamping; cross-session/customer isolation incl. customer-bound history after re-sign-in; history bound 50; 429 boundary 29/30/31; raw-IP non-match; scope isolation; cascade through the maintenance sweep). Existing schema-version assertions updated to 10 (catalogue/cart/checkout/hardening). **Total: 393 tests green** (358 → +35), `npm run check` clean, `npm run build` passes. Local D1 verified on schema 10 (`npm run db:migrate:local` — the existing local workflow; `.wrangler` is git-ignored). **Never run against production D1; nothing deployed.**
- **Not verified / outstanding:** no browser verification (no UI ships in WP2 — evaluation results and attempt state are API-only, rendered in P4-M2); production D1 remains at `schema_version` 9 (0010 is unapplied remotely); WP3 not started.
- **Deviations from the approved plan (all recorded):** (1) migration file lives at `db/migrations/0010_hunt_attempts.sql` per repo convention, not the task's literal `migrations/` path; (2) plan's intended uniqueness rule implemented as an explicit partial unique index `idx_hunt_attempts_one_live` (the plan's sketch had no uniqueness constraint; WP2 was told to follow the "plan's uniqueness and lifecycle rules" — this makes the one-live-attempt rule enforceable at the DB layer instead of app-only); (3) `customer_id` stamped at submit time per plan §E (not at hunt start); (4) report submission without any prior hunt start implicitly opens an attempt (plan implies submit-time attempt creation; explicit guest-robustness choice); (5) `revealed` attempts stay `revealed` on later report submission (conservative reading of "give-up is never submitted"); (6) new endpoint error `401 session_required` for cookie-less report posts (plan doesn't specify; honest ownership response); (7) there is **no `409` conflict response** — the approved report contract defines no conflict condition (resubmission is allowed by design and bounded by the 30/min limit); (8) reports associate with their practice session transitively via `bug_reports.attempt_id` → `hunt_attempts.practice_session_id` (the approved schema carries no direct session column on `bug_reports`), which is how ownership/cascade is enforced. No scope added beyond WP2; no plan requirements removed.
- **Files changed:** `db/migrations/0010_hunt_attempts.sql` (new), `src/shared/learning.ts` (new), `src/server/attempts.ts` (new), `src/server/reports.ts` (new), `src/server/rateLimit.ts` (REPORT_LIMIT), `src/server/hunts.ts` (export HUNT_ID_PATTERN), `src/server/practice.ts` (hunt start ensures attempt; header), `src/server/app.ts` (routes), `src/server/attempts.ts` + `reports.ts` wired under `/v1`; `tests/server/attempts.test.ts` (new), `tests/server/{catalogue,cart,checkout,hardening}.test.ts` (schema 9→10 assertions), `README.md`, `PROJECT_STATE.md`.
- **Exact next action:** **P4-M1 WP3 — deterministic bug-report evaluation engine** (`src/server/reportQuality.ts`, pure function; wired into the POST report path replacing the `quality_score=0`/empty-feedback placeholder in the same request path; stamps `quality_score`, `feedback`, `hunt_attempts.best_quality_score`, sticky `discovered` and the `in_progress→submitted` transition inside the same D1 batch as the insert; rubric exactly §6.4; unit suite `tests/server/report-quality.test.ts`) — in a fresh session, only after explicit maintainer instruction. WP2 is complete; P4-M2 must not start before P4-M1 (WP1–WP3) is verified and committed.

### 2026-11-16 — Phase 4 P4-M1 WP1 baseline review, plan reconciliation & branch commit

- **Scope:** review/reconciliation/Git task only — no WP2 functionality (no migration 0010, attempts, reports, evaluator) was implemented; nothing pushed, merged or deployed. Dark-theme browser spot check remains outstanding (see below).
- **Plan reconciliation (`docs/phase-4-learning-intelligence-plan.md`):** the WP1 "zero DB/API change" wording was superseded — WP1 shipped an **additive, optional `HuntSummary.curriculum`** on the existing hunt summary responses (hunts list, hunt start, practice session), sourced from `src/shared/huntCurriculum.ts`; existing envelopes, behaviour, caps and the activation model are compatible; **no database migration was required**; no defect identifiers, defect solutions, finding-check terms, hint data or evaluator internals are exposed (asserted by tests). The plan was updated in: consolidation map (P4-M1 WP1 row), the new "WP1 implemented (deviation … recorded)" note in §P4-M1, object gains, scope step 3, user-visible functionality step 4, backend step 5, frontend step 6, API contracts step 8, testing step 10, acceptance step 13, dependency-order notes (step 11, §6.5), §7.1 endpoint summary (curriculum note) and §10 testing strategy; test-count references updated (344 P3-M9 baseline → 358 after WP1). The three-milestone structure, all original requirements and the roadmap/posture are unchanged; nothing was descoped.
- **WP1 review findings:** all seven runnable hunts carry complete curriculum metadata (`skillArea`, `difficulty`, `conceptsPracticed`, `expectedOutcomes`, `investigationFocus`, `reportFocus`); difficulty mirrors the wired scenarios (and is asserted); the 21 placeholder scenarios are untouched; curriculum copy verified learner-safe against `src/server/defects.ts`; server and client share the single `src/shared/huntCurriculum.ts` source; API compatibility preserved (additive-optional field; exact-key test updated consciously); scenario-detail sections and the static "Recommended path" match the approved scope; no WP2/WP3/later-phase functionality present (`hunt_attempts` only appears in a test's negative assertion). No genuine WP1 defect found; no unrelated refactoring performed.
- **Verification (executed now, not assumed):** `npm run check` clean (lint → typecheck → test; **358 tests passed**); `npm run build` passes; client bundle grep: **zero** defect ids in `dist/`; local preview + `--dump-dom` confirmed curriculum sections and absence of defect ids on `/scenarios/manual-cart-totals`, all seven recommended-path entries on `/practice`; screenshots: light theme at 375 / 768 / 1024 / 1440 px — clean, no clipped content. **Outstanding: dark theme spot check** (headless Chrome could not toggle `prefers-color-scheme`/`qa-practice-lab-theme`; no new colours or tokens were introduced — additions reuse existing token-based components). 768 px and 1024 px verified for the scenario detail page this pass.
- **Commit:** WP1 implementation + tests + `tsconfig.app.json`/`tsconfig.functions.json` adjustments + planning docs (`README.md`, `docs/phase-4-learning-intelligence-plan.md`) + `PROJECT_STATE.md` were staged by explicit path and committed as **`feat: complete phase 4 curriculum foundation`** (the commit landing on `feat/phase-4-learning-intelligence` directly after this PROJECT_STATE.md edit — resolve the exact hash with `git log -1 --oneline`; it is the successor of `30d34241ba39424a4356c58eec8f566aa0ddb3d5`). Nothing else was staged; nothing was amended.
- **Remaining verification limitations:** dark theme (see above); no push/merge/deploy has occurred — branch remains local-only.
- **Exact next action:** **P4-M1 WP2** — migration `0010_hunt_attempts.sql` (`schema_version` → 10), `src/server/attempts.ts` + `src/server/reports.ts`, idempotent attempt creation on hunt start, `report:<iphash>` 30/min scoped limit — in a fresh OpenCode session, only after explicit maintainer approval. Do not start WP2 before this baseline commit is reviewed; do not start P4-M2 before P4-M1 is verified and committed.

### 2026-11-16 — Phase 4 P4-M1 WP1 implemented: scenario curriculum enrichment (branch only, uncommitted)

- **Scope:** P4-M1 WP1 only (scenario curriculum enrichment & hunt learning metadata). No attempts persistence, no migration 0010, no bug-report submission/evaluation, no finding-check detection, no hints/reveal, no scoring, no `/progress`, no auth changes. Nothing committed, pushed, merged or deployed; the pre-existing uncommitted planning docs (PROJECT_STATE.md, README.md, docs/phase-4-learning-intelligence-plan.md) were preserved untouched and remain the only non-WP1 modifications.
- **Git safety:** ran `git status --short` / `branch --show-current` / `log -1 --oneline` — branch `feat/phase-4-learning-intelligence`, HEAD `30d3424`, exactly the three expected uncommitted docs. Nothing reset/stashed/discarded; branch not switched; no commits.
- **What was built:**
  - **Single source of truth — new shared module `src/shared/huntCurriculum.ts`** (`HuntCurriculum`): keyed by hunt id for all seven runnable hunts; fields: `skillArea`, `difficulty` (mirrors the wired scenario; asserted by test), `conceptsPracticed[]`, `expectedOutcomes[]`, `investigationFocus[]`, `reportFocus[]`. Learner-safe by construction — describes what to practise and how to investigate; never names the defect, its fix, the affected implementation, a hidden finding-check term, or any pre-unlock answer. All copy manually reviewed against `src/server/defects.ts` for leakage.
  - **Shared contract `src/shared/practice.ts`:** `HuntSummary` gains optional `curriculum?: HuntCurriculum` — additive-only; existing consumers and the `{ error, message }` envelopes are unchanged; no defect ids anywhere.
  - **Client data:** `Scenario` gains optional `curriculum?: HuntCurriculum` (types.ts); the seven wired entries in `src/data/scenarios.ts` now carry `curriculum: HUNT_CURRICULUM[...]` (single source — no duplication). New export `recommendedHuntScenarioIds` (order: beginner manual/API → intermediate → advanced access-control).
  - **API:** `src/server/practice.ts` attaches `HUNT_CURRICULUM[hunt.id]` to the learner-safe hunt summary on **all** hunt-summary surfaces: `GET /api/v1/practice/hunts`, `POST .../start` (all three paths), `GET /api/v1/practice/session`. Hunt registry defect ids still never leave the server; endpoint behavior, envelopes, caps and activation model unchanged. **Deviation from the plan's "WP1: zero API change" wording — deliberate, per the WP1 task instruction ("expose the new learner-safe metadata through the existing hunt summary/API"); the plan predates the task instruction. The plan document is unchanged (still lists "zero API/DB change" for WP1) — reconcile when the plan is next revised, or leave as-is: the API change is additive and compatible.**
  - **Scenario detail UI:** `ScenarioDetailPage.tsx` renders, only for the wired hunt scenarios: "QA concepts practised" (check-list), "Suggested investigation focus" (prompted list, explicitly method-not-answers copy), "Expected learning outcomes" (check-list), "What a good report covers" (prompted list); plus a "Skill area" row in the Scenario facts panel. Reuses existing Test Bench components (`SectionHeader`, `FactList`, `check-list`/`plain-list` patterns) and existing icons (`check`, `target`); heading levels sequential; placeholder scenarios render nothing new.
  - **/practice UI:** new static "Recommended path" section (ordered, numbered, links to the scenario pages, `difficultyLabels` kicker) — per the approved P4-M1 plan (WP1: "/practice shows the recommended order (static list, no backend)"); rendered above the hunt panel.
- **Testing / verification (all run, all pass):**
  - New/extended tests: `tests/data/content.test.ts` (+ curriculum completeness/shape per hunt, difficulty mirror, **no defect ids/titles/fix strings in curriculum**, `recommendedHuntScenarioIds` wiring and difficulty ordering), `tests/server/hunt-set.test.ts` (hunts list: exact keys now `curriculum,id,scenarioId,summary,title`; curriculum shape per entry; no defect ids or evaluator terms (`finding-check`, `quality_score`, `hint_mask`, `hunt_attempts`) in the payload), `tests/server/hunt.test.ts` (start + session payloads carry curriculum; no evaluator data), new `tests/pages/curriculum-views.test.tsx` (markup: curriculum sections render on `/scenarios/manual-cart-totals`, placeholder scenario renders nothing new, `/practice` recommended path renders all seven in order, links valid, no defect ids).
  - **358 tests green** (344 baseline + 14 new); `npm run check` clean (lint → typecheck → test); `npm run build` passes.
  - Browser probe (Chrome headless vs local `npm run preview` build): `--dump-dom` confirms the curriculum sections on the detail page, absence of defect ids, `/practice` recommended path lists all seven hunt scenarios in order; screenshots at 375 px and 1440 px (light theme) render cleanly, no new visual language, no clipped content. **Not verified: dark theme and 768/1024 px this session** (no new colours/tokens were introduced — additions reuse existing tokens and both are re-verified in the next UI milestone browser probe); 375 px shows Chrome-headless classic scrollbars on both axes (also present on unchanged pages — headless artifact, not page overflow).
- **Notable development issue (fixed):** Vitest transform resolution for `.tsx` test files is keyed by the file being listed in `tsconfig.app.json`'s `include` list (solution-style root `tsconfig.json` — `tsconfck` resolves the referenced project, per-file `jsx` only applied when included). Without that, JSX compiles with the classic runtime and throws `ReferenceError: React is not defined`. Added `tests/pages/curriculum-views.test.tsx` (mirrors the three shop view tests) and excluded the same file from `tsconfig.functions.json`. A stale `node_modules/.vitest-cache` held the earlier classic transform; clearing `node_modules/.vitest-cache` + `node_modules/.vite` is required after fixing jsx resolution. **Do not add `.tsx` view tests outside the app `include` list without clearing `.vitest-cache`.**
- **Unresolved/known issues:** none blocking. The 375 px classic-scrollbar rendering is a Chrome headless artifact, not a page regression. Dark-theme/768–1024 px spot checks are deferred to the next UI milestone's browser probe.
- **Documentation:** `PROJECT_STATE.md` updated (this entry; §1 snapshot; §13 resume prompt; §14). `README.md` untouched (its content stays accurate). Plan document untouched (WP1 API-exposure wording is stricter than the plan's "no API change" — noted above for the next plan revision).
- **Exact next action:** **P4-M1 WP2** — migration `0010_hunt_attempts.sql` (schema_version → 10), `src/server/attempts.ts` + `src/server/reports.ts`, hunt-start attempt creation, `report:<iphash>` 30/min scoped limit — in a fresh OpenCode session, only on explicit maintainer instruction. WP1 is committed as the branch baseline (`feat: complete phase 4 curriculum foundation`; see the baseline review entry above). Do not start WP2 before this baseline commit is reviewed.

### 2026-11-16 — Phase 4 planning decisions resolved; implementation branch prepared (planning/git only)

- **Scope:** planning and Git preparation only. No application source, tests, migrations, dependencies, Cloudflare configuration, or deployment touched. Nothing committed, pushed, merged or deployed; the pre-existing uncommitted docs remain uncommitted on purpose.
- **Precondition checks (all passed):** branch `main`; `HEAD == 30d34241ba39424a4356c58eec8f566aa0ddb3d5`; three pre-existing uncommitted files present and exactly as expected (`PROJECT_STATE.md` modified, `README.md` modified, `docs/phase-4-learning-intelligence-plan.md` untracked); `git diff --stat` matched; no pre-existing `feat/phase-4-learning-intelligence` branch; nothing reset/stashed/discarded.
- **Five planning decisions resolved** (documented in the plan's §14, cross-referenced through the plan, see plan §14 for the authoritative wording):
  1. **Finding-check term groups** — curated, server-side per hunt; reasonable synonyms/equivalent terminology accepted (no brittle exact-string-only matching); input consistently normalized (case/punctuation/whitespace, same pipeline as the rest of the evaluator); expected terms/defect ids/answer patterns never exposed to the client pre-unlock (asserted by test); deterministic and unit-tested with positive/negative/synonym/normalization/unrelated-keyword cases; `finding` is awarded only from the finding fields (title + steps + expected + actual) — unrelated keyword mentions never award `finding` or `discovered`.
  2. **Severity vocabulary** — exactly **Critical|High|Medium|Low**, impact/scope-based; descriptions shown in the UI; `bug_reports.severity` CHECK constraint and the `severity-valid` rubric check updated accordingly.
  3. **Priority vocabulary** — separate from severity: **P1 — Urgent · P2 — High · P3 — Normal · P4 — Low**; severity = impact, priority = urgency; never automatically derived from each other; `p1..p4` enum preserved in DB/rubric.
  4. **Guest progress** — tied to the anonymous `practice_session`; UI states progress is temporary, tied to the session, expires with it (7-day TTL), and never transfers to a signed-in account; ownership, retention and cascade rules preserved; signed-in attribution (`customer_id` stamp at submit) unchanged.
  5. **Deployment pattern** — manual Cloudflare workflow retained; no new Cloudflare products/infra/cron/queue/paid services; existing D1 + Pages architecture preserved; deployment verification and rollback considerations documented in plan §7.5 and in the release/exit-audit requirements (§13 items 6 and 9); **no deployment during implementation** — release is a separate, explicitly approved step.
- **Roadmap unchanged:** no renumbering of Phases 5–10 approved; the deferred API & Identity Lab remains deferred; PROJECT_STATE §9 and plan §12 explicitly record that no renumbering has been approved. All non-goals, deferred capabilities, architecture decisions and the three-milestone structure (P4-M1 Learning Foundation, Attempts & Evaluation → P4-M2 Complete Bug-Hunt Learning Experience → P4-M3 Progress, Scoring & Phase 4 Release) are intact; all original functionality remains in scope.
- **README:** no changes — it contains no milestone counts, severity/priority vocabulary or decision-dependent content; its uncommitted edits are preserved untouched.
- **Branch:** `feat/phase-4-learning-intelligence` created from `main` @ `30d34241ba39424a4356c58eec8f566aa0ddb3d5` via `git switch -c` after the documentation edits and with all pre-existing uncommitted docs carried over intact. No commits were made on it.
- **Verification:** `git diff --check` clean; plan lists exactly three milestone sections; all five decisions consistent across §4.2, §6.4 (incl. new "Severity and priority vocabularies" and "Finding-check term groups" blocks), §7.2/§7.3/§7.5, §8 honesty requirements, §13 exit criteria (items 4, 6, 9), §14; `npm run check` not re-run — no code changed.
- **Next exact action:** begin **P4-M1 WP1** (scenario curriculum enrichment) in a fresh OpenCode session, only after explicit maintainer approval; P4-M1 implementation has **not** been started.

### 2026-11-16 — Phase 4 plan milestone consolidation: eight milestones → exactly three (planning only)

- **Scope:** documentation only. No application source, tests, migrations, dependencies, Cloudflare configuration, or deployment touched. No branch created, no deploy, no push, no commit (docs changes remain in the working tree for the user's review).
- **Precondition checks (all passed):** branch `main`; `HEAD ==` the expected `30d34241ba39424a4356c58eec8f566aa0ddb3d5` (plus no later main commit required); uncommitted changes present and exactly the Phase 4 planning files (`PROJECT_STATE.md`, `README.md`, `docs/phase-4-learning-intelligence-plan.md`); `git diff --check` clean; no unexpected source-code changes (`git status --porcelain` lists only those three docs). Nothing was reset, stashed or discarded.
- **Deliverable:** `docs/phase-4-learning-intelligence-plan.md` restructured — Phase 4 now contains **exactly three milestones**. **P4-M1 — Learning Foundation, Attempts & Evaluation** (combines original P4-M1 scenario curriculum enrichment + P4-M2 attempts & bug-report persistence + P4-M3 deterministic report evaluator; migration `0010_hunt_attempts.sql` sketch and §6.4 rubric unchanged). **P4-M2 — Complete Bug-Hunt Learning Experience** (combines original P4-M4 hint ladder & gated reveal backend + P4-M5 structured bug-report form/evaluation UI + P4-M6 hint/reveal UI & attempt status). **P4-M3 — Progress, Scoring & Phase 4 Release** (combines original P4-M7 real `/progress` aggregate endpoint + P4-M8 scoring transparency & recommended completion path + Phase 4 exit audit).
- **Preservation:** every original milestone's scope, requirements, API/DB/frontend/security/privacy/testing requirements and **all acceptance criteria** were mapped into the three milestones; the consolidation map is recorded in the plan (§6.1). "Minimum viable Phase 4" (old P4-M1…P4-M6) now maps to P4-M1 + P4-M2; full scope (old P4-M1…P4-M8) to P4-M1 + P4-M2 + P4-M3. Security rules kept in force across milestones: server-side reveal gating, no defect ids pre-unlock, `report:<iphash>` 30/min, enum/length/control-char validation, owner-scoped authorization, cascade retention (orders precedent). Endpoint summary (§7.1), exit criteria (§13), testing strategy (§10), risks (§11), dependencies (§11.2) and open questions (§14, now "resolve before P4-M1") updated to the three-milestone structure; dependency order strictly P4-M1 → P4-M2 → P4-M3 with internal WP1→WP3 ordering in each milestone.
- **Deferred/roadmap items unchanged:** §12 table (API & identity lab → suggested Phase 5, maintainer confirmation required), §9 roadmap table (intentionally unrenumbered), open questions, and all architectural decisions preserved verbatim.
- **PROJECT_STATE.md updated:** §1 snapshot, §9 phase-4 status line, §10 repo shape (doc line), §13 resume prompt, this entry, §14 (three-milestone structure + exact next action). README needed no change (its Phase 4 reference is milestone-count-free).
- **Verification:** `npm run check` not re-run — no code changed. `git diff --check` clean; plan lists exactly three milestones; every original requirement has a destination.
- **Next recommended action:** maintainer reviews `docs/phase-4-learning-intelligence-plan.md` and resolves the five open questions in its §14. **Done later on 2026-11-16** — see the decisions-resolved entry above. Then — only on explicit instruction — start **P4-M1** (WP1 scenario enrichment → WP2 attempts/migration → WP3 evaluator). Do not start P4-M2 before P4-M1 is verified and committed.

### 2026-11-16 — Phase 4 planning: Learning & Bug-Hunt Intelligence (design only, no implementation)

- **Scope:** planning and documentation only. No application source, tests, migrations, dependencies, or Cloudflare configuration touched. No branch created, no deploy, no push, no commit (docs changes remain in the working tree for the user's review).
- **Precondition checks (all passed):** branch `main`; `HEAD == origin/main == 30d34241ba39424a4356c58eec8f566aa0ddb3d5`; working tree clean at session start; latest deploy recorded (`1f0847f`, Pages project `qa-practice-lab`, D1 `qa-practice-lab-db`, `schema_version` 9).
- **Inspection:** targeted reads only (AGENTS.md, PROJECT_STATE.md, README.md, Phase 3 plan & exit audit, `src/server/{hunts,defects,practice}.ts`, `src/shared/practice.ts`, scenario data/type modules, `/practice` + scenario-detail + `/progress` surfaces, one wired scenario entry, migration `0007`). The `ui-ux-pro-max` skill was invoked; focused UX queries (form submit feedback, labels/inline validation, progress indicators/focus states) verified relevant guidance for the report form and progress page.
- **Deliverable created:** `docs/phase-4-learning-intelligence-plan.md` — Phase overview & objectives; current-state assessment; scope/non-goals; learner journeys; capability breakdown A–G (reveal, hints, report evaluation, scoring, progress, difficulty/paths, scenario content); milestones **P4-M1…P4-M8** with objective/visibility/backend/frontend/DB/API/testing/dependencies/out-of-scope/acceptance/risks; API & DB considerations (additive migration `0010_hunt_attempts.sql` sketched: `hunt_attempts` + `bug_reports`, `schema_version` → 10, session-cascade ownership mirroring orders, `hint_mask` idempotent levels); security & privacy (server-side reveal gating, no defect ids pre-unlock, report-text handling, `report:<iphash>` 30/min scoped limit); UX requirements (Test Bench extension only); testing strategy; risks; deferred/future phases; Phase 4 exit criteria; open questions for the maintainer.
- **Key decisions recorded (plan §1.1, §3, §12):** Phase 4 is re-scoped from the old "API & identity lab" placeholder to **Learning & Bug-Hunt Intelligence**; the API & identity lab is deferred (suggested renumbering → Phase 5; maintainer confirmation required — §9 table intentionally unrenumbered). Completion = submitted report; "discovered" = sticky finding-check pass; quality is a documented 100-point deterministic rubric (no AI, no speed, hints disclosed never subtracted, best score kept, free resubmission); guest progress remains session-scoped-ephemeral by design (synthetic auth has no cross-session identity); reveal unlocks only after submission or an explicit confirmed give-up; attempts/reports die by cascade with the practice session (orders precedent).
- **Minimum viable Phase 4:** P4-M1…P4-M6 (content → attempts/storage → evaluator → hints/reveal → report UI → hint/reveal UI). Full scope: P4-M1…P4-M8 (adds real `/progress` and the rubric explainer + exit audit). Deferred: AI feedback (never a runtime dependency), real accounts/cross-device progress, cohorts/leaderboards, expanded defect library, enforced paths — see plan §12.
- **PROJECT_STATE.md updated:** §1 snapshot (Phase 4 plan referenced), §9 roadmap (Phase 4 row re-scoped with note; downstream numbering flagged as maintainer decision), §10 repo shape (doc added), §13 resume prompt (Phase 4 plan status), this entry, and new §14 (Phase 4 planning status & decisions). README gained a one-line Phase 4 reference only.
- **Verification:** `npm run check` not re-run — no code changed. `git status --porcelain` lists only documentation files.
- **Next recommended action:** maintainer reviews `docs/phase-4-learning-intelligence-plan.md` and resolves the five open questions in its §14 (finding-check term groups, severity/priority vocabulary, guest-visibility copy, roadmap renumbering, deployment pattern). Then — only on explicit instruction — start **P4-M1** (scenario curriculum enrichment; smallest, no DB, unblocks nothing but everything UI).

### 2026-11-16 — Deployment finalization: review, commit `1796f20`, push to `main`

- **Precondition verification (all passed):** branch `main`; `HEAD == origin/main == 1f0847f38cec5723633057a4f94b35bd84ac04a4`; exactly the five expected files modified (`wrangler.jsonc`, `PROJECT_STATE.md`, `README.md`, `AGENTS.md`, `docs/phase-3-exit-audit.md`). Nothing was reset, stashed or discarded.
- **Review results (per file):** `wrangler.jsonc` — `database_id` `928b4ed6-6284-46a2-b374-f1c569c1affe` matches the created production database; binding `DB` matches `c.env.DB` in the app code; `pages_build_output_dir`/`compatibility_date`/`migrations_dir` preserved; no credentials introduced; JSONC parses. `PROJECT_STATE.md` — URL, SHA, schema 9, smoke results and unverified items accurate. `README.md` — production instructions reflect the actual setup; no stale "not deployed" statements remain. `AGENTS.md` — workflow/state lines now reflect merged + deployed reality; OpenCode workflow guidance preserved. `docs/phase-3-exit-audit.md` — original audit preserved; the dated addendum distinguishes audit-time findings from post-deployment verification.
- **Corrections made during review:** (1) §13 resume prompt had an unmatched `**` in the Phase 3 status sentence (stray bold after "done and verified") — restructured into two clean spans; (2) the §11 "Git state at end of session" file list was missing `docs/phase-3-exit-audit.md` — added.
- **Safety checks:** `git diff --check` clean; no secrets/tokens/keys in the staged diff; no application source, tests, migrations or production data touched; no destructive database commands run.
- **Commit & push:** `1796f20` — `docs: finalize phase 3 production deployment` (exactly the five files). Pushed `1f0847f..1796f20` to `origin/main`. Post-push: local `main` == `origin/main` == `1796f20`; working tree clean.
- **Pages deployment status after push:** the `qa-practice-lab` Pages project has **no Git integration** (`Git Provider: No`), so the push triggered **no automatic deployment**. The only deployment remains `99ef81ca` (source commit `1f0847f`, production branch `main`) and is live; post-push `/api/health` → `schemaVersion: "9"`. The docs/config commit changed no application code; production serves the `1f0847f` bundle, which is identical in behaviour to the reviewed state (the uncommitted `wrangler.jsonc` change from the deployment session is now committed in `1796f20` and does not change the bundle).
- **Note:** GitHub reported the known moderate Dependabot advisory on the default branch (dev-only tooling chain; production deps clean) — unchanged by this push.
- **Next exact action:** user decides the maintenance sweep cadence and any monitoring setup; Phase 4 has not started and must not begin without explicit instruction.

### 2026-11-16 — Phase 3 production deployment to Cloudflare Pages

- **Precondition checks (all passed):** branch `main`; `HEAD == origin/main == 1f0847f38cec5723633057a4f94b35bd84ac04a4` (merge of PR #4); working tree clean at session start; Phase 3 merge commit present; all nine migrations (`0001`–`0009`) present. No branches switched, reset, merged, or pushed.
- **Pre-deployment audit:** `wrangler.jsonc` (Pages config, `pages_build_output_dir: "./dist"`, D1 binding name `DB`, previously a placeholder `database_id` by design); Pages Functions catch-all `functions/api/[[route]].ts` → Hono; `package.json` build/deploy scripts; migrations verified **additive only** (no DROP/DELETE/TRUNCATE/renames; only `app_meta` `schema_version` bumps). No secrets in the repo.
- **Local gates:** `npm run check` — **passed** (ESLint clean; TypeScript clean in all three projects; **344/344 tests green**). `npm run build` — **passed** (JS 478.61 kB / gzip 139.18 kB; CSS 76.55 kB / gzip 14.36 kB).
- **Cloudflare setup (explicit user approval obtained before creating resources):** Wrangler 4.162.0 authenticated via OAuth (account `7769f509e147760becc1711810803069`, owner email ends `gmail.com`). `d1 list` was empty → created **`qa-practice-lab-db`** (region APAC; database_id `928b4ed6-6284-46a2-b374-f1c569c1affe`) and set the real id in `wrangler.jsonc` (binding stays `DB`; the id is not a secret). The remote database was verified empty before migrating (only `_cf_KV` and `d1_migrations` internals). Remote migrations `0001`–`0009` applied; `schema_version` = **9** (verified by remote query and `/api/health`); seed integrity confirmed (42 products / 8 categories / 5 customers). Created Pages project **`qa-practice-lab`** (production branch `main`) — no other project was touched. Deployed `dist/` with `npx wrangler pages deploy dist`; the `d1_databases` binding from `wrangler.jsonc` is applied to the Pages Functions at deploy time (verified: `/api/health` → `schemaVersion: "9"`), so no dashboard binding step was needed or performed.
- **Production URL:** https://qa-practice-lab.pages.dev (this deployment's alias: https://99ef81ca.qa-practice-lab.pages.dev). **Deployed commit SHA:** `1f0847f38cec5723633057a4f94b35bd84ac04a4` (`main`). The deploy was built from a working tree carrying one uncommitted change (`wrangler.jsonc` real `database_id`); no application code differed from the commit. That change is deliberately left uncommitted for review — nothing was pushed or committed in this session.
- **Smoke tests against production (curl-level, synthetic data only) — ALL 15 PASS:**
  1. `/api/health` → 200, `schemaVersion: "9"` — PASS
  2. Shop + product detail pages load (HTML 200 for `/`, `/shop`, `/shop/products/:slug`; product API detail 200; unknown slug → `404 not_found`) — PASS
  3. Categories + filtering (`category=water` → total 5; `q=Kestrel` → 1; description-term search `roll-top` → 1 in clean mode) — PASS
  4. Cart create / update / remove — PASS
  5. Checkout creates an order — PASS (`ORD-50AE62536D3C40B6`, 2× Kestrel Dry Bag, $59.80, `approved`, HTTP 201)
  6. Idempotent checkout replay — PASS (same reference returned; `Idempotent-Replay: true` header)
  7. Customer login and logout — PASS (Amara in/out; `auth/me` 200 → 401)
  8. Cross-customer order access denied — PASS (Ben reading Amara's order → concealed `404 not_found`; guest on account endpoint → `401`; cross-session cancel → `404`)
  9. Staff inventory authorization — PASS (guest `401`, customer `403 staff_required`, staff `200`)
  10. Restock + order cancellation — PASS (product 40 restocked +1, audit row `id 2`, quantity `47`; zero quantity → `400`; guest order `ORD-50AE62536D3C40B6` cancelled → stock restored; Amara's order `ORD-C9A69B0CCED1CD64` cancelled → stock restored)
  11. Bug-hunt session start / reset — PASS (fresh browser jar: `clean` → start `hunt-catalogue-001` → `bug_hunt` → reset → `clean`; `/api/v1/practice/hunts` list is learner-safe)
  12. Clean Mode unaffected by defects — PASS (description-term search and category filter behave cleanly after reset; identical to pre-hunt baselines)
  13. Rate limits → 429 — PASS (5 × `401 invalid_credentials` → 6th attempt `429 login_rate_limited`; correct sign-in after the one-minute window → `200`, budget cleared)
  14. Oversized request → 413 — PASS (40,057-byte JSON body → `413 payload_too_large`)
  15. Staff-only maintenance sweep — PASS (guest `401`, customer `403`, staff `200` with `deleted` all-zero on a fresh deployment)
- **Not tested / not run in this session:** browser-level (headless Chrome) smoke against production — checks were HTTP/API-level; the idempotency **conflict** path (same key + different payload → `409`) and the `checkout`/`mutate` 429 scopes were not exercised against production (the `login` scope was; deliberately no load or repeated checkout testing); the exact-stock `422` boundary was not exercised; the `Retry-After` header body was not asserted (429 body confirmed); the Pages project D1 binding was proven by `/api/health`, not inspected in the dashboard; the first `/api/health` call immediately after project creation briefly returned `error code: 522` (edge propagation) and has been stable on every subsequent check.
- **Production test data (all synthetic):** guest order `ORD-50AE62536D3C40B6` — cancelled, stock restored; Amara Okafor's order `ORD-C9A69B0CCED1CD64` — cancelled, stock restored; one staff restock of **+1 unit** on `sundrift-pocket-compass` (product 40; recorded in `inventory_adjustments` as `id 2`, actor = staff account Rowan Ellison); maintenance sweep reported zero deletions. No other data was created or modified.
- **Known production limitations:** no cron/scheduler on Pages — the sweep is **operator-invoked** (procedure below); rate limits are per-IP fixed windows (exit-audit §8 trade-offs: shared egress IPs share budgets; window seams); hunt starts capped at 20/IP/UTC day; 21 catalogue scenarios remain non-runnable placeholders; no telemetry beyond `/api/health` and `console.error`; free-tier D1 daily read/write ceilings apply (PROJECT_STATE §7) — current usage is trivially within them.
- **Maintenance sweep procedure (operator, no in-product scheduler):** sign in with a staff account (synthetic fixture `rowan.ellison@example.com / demo-rowan-9001`, or a browser session) and `POST /api/v1/admin/maintenance/sweep` with an empty JSON body; the response reports bounded `deleted` counts per table and is idempotent. Recommended cadence: **at least weekly** (daily during active cohorts/classes). If a Workers project is introduced later, it should call the same `sweepExpiredData()` unchanged.
- **Future releases:** `npm run check && npm run build && npx wrangler pages deploy dist` (deploys from the `main` branch working tree; the `DB` binding comes from `wrangler.jsonc`). Local development is unchanged (`npm run db:migrate:local`, `npm run dev`).
- **Git state at end of session:** branch `main`; uncommitted changes — `wrangler.jsonc` (real `database_id`), `README.md`, `PROJECT_STATE.md`, `AGENTS.md`, `docs/phase-3-exit-audit.md` (deployment addendum). Nothing committed, pushed or PR'd in that session.
- **Next exact action:** user reviews and commits the deployment documentation + `wrangler.jsonc` change (only with explicit instruction). **Done on 2026-11-16 — commit `1796f20` pushed to `origin/main`; see the 2026-11-16 finalization entry above. Phase 4 has not started and must not begin without explicit instruction.**

### 2026-11-15 — Phase 3 PR self-review: findings and fixes

- **Branch before work:** `feat/phase-3-commerce-practice` @ `98bcfdf` (P3-M9), tree clean;
  `main` untouched. The Phase 3 branch was confirmed in sync with `origin` (a background
  process outside this session mirrored it — no manual push was performed here).
- **Review:** two adversarial passes over the complete `main...HEAD` diff (115 files,
  +20,292). Server pass: 10 findings (1 latent correctness defect, 2 doc/comment-vs-code
  contradictions, rest informational). Frontend pass: 8 findings (2 Medium, rest Low).
  Every finding was verified against the code before acceptance; severity re-graded honestly.
- **Fixed (commit below):** cart context resyncs on failed checkout (unavailable/empty
  outcomes); hunt-launch panel renders `actionError`; hunt panel clears justStarted/justReset
  on external mode changes (render-phase adjustment, no setState-in-effect); account order
  pages render the auth-error state with retry instead of the guest prompt; HealthStatus
  sequences its retry via a monotonic request id; cancel confirm panel is focusable and takes
  focus (Button now accepts a `ref`, mirroring IconButton); dead symbols removed
  (`MAX_LINE_QUANTITY` re-export, unused `emailRef`, unreachable suspended copy — now wired to
  the context's `suspended` flag); nameless `role="radiogroup"` dropped; cart/checkout/staff
  inventory reads made `LEFT JOIN` fail-closed (missing inventory rows flag out of stock
  instead of silently vanishing — checkout 422s, staff view shows 0 units); cart-item id
  pattern bounded to 16 digits. Regression tests added (LEFT-JOIN fail-closed incl. staff
  view; bounded id) — **344/344 green**. `npm run build` clean. Browser probe re-verified
  **25/25** against the production build after the fixes.
- **Documented, not changed (deliberate):** `inventory_adjustments.product_id` is
  `ON DELETE CASCADE` (contradicts the "audit outlives its subjects" comment — unreachable in
  app since products are deactivated, never deleted; fixing needs a table rebuild, deferred);
  migration 0004's header comment says request_hash binds cart contents (code deliberately
  excludes cart — comment frozen, contract documented in README/checkout.ts/audit §5);
  sequential item ids appear in order payloads (the opaque claim applies to `orders.id`);
  `orders.status` stores only `placed` (by design, derived cancellation); no cap on
  `inventory.quantity` upper bound (restock-only control, documented); `x-forwarded-for`
  trusted only as a dev fallback (soft limiter, documented); D1 statement count per checkout
  is high (~15) — a request-scoped session-resolution optimization is the known follow-up,
  deliberately not bundled into this review; sweep deletes a signed-in customer's order
  history when the practice session expires after 7 days (the designed, documented retention
  policy); account pages still show guest prompt during wishful "loading" windows.
- **Git:** one follow-up commit on the branch (`fix: address PR self-review findings`,
  `cd4865f`); **PR #4 opened** — https://github.com/thisishamza/qa-practice-lab/pull/4
  (`feat/phase-3-commerce-practice` → `main`, 10 commits, 117 files, +20,542/−127,
  mergeable). Note: GitHub's Dependabot banner reports 1 moderate advisory on the default
  branch (README documents the same moderates, dev-only; production deps clean). Branch push
  was performed explicitly (`git push` via the environment's credential flow); no force-push,
  no merge, `main` untouched. Phase 4 remains unstarted.
- **Next exact action:** user opens the PR from the prepared compare URL (body in the final
  report); review thread lands there. Phase 4 remains unstarted.

### 2026-11-15 — Phase 3 P3-M9: hardening, reset & Phase 3 exit audit

- **Branch / commit before work:** `feat/phase-3-commerce-practice` @ `7996c98` (P3-M8), tree
  clean; `main` untouched; nothing pushed. Changes land in the milestone commit at the end of
  this turn (`feat: harden phase 3 and complete exit audit`; hash in the final report).
- **Audit findings (fixed):** (1) no rate limits anywhere except the soft hunt-start cap, and
  that cap could overshoot under concurrency and leak stale-day rows past the bounded delete;
  (2) login had zero brute-force protection — the plan deferred the 5/min/IP limit to M9 and
  it was never built; (3) failed logins minted a throwaway practice session before
  verification; (4) expired sessions/customer-sessions/cap/bucket rows were deleted only
  lazily, never boundedly; (5) no request body-size guard on mutations; (6) no local demo
  reset script (`db:reset:local` required by the plan); (7) expired `customer_sessions` from
  vanished practice sessions were only deleted on contact; (8) frontend fetch/error handling
  re-audited — no new defects found (loading/error/empty/expiry states, idempotency-key
  rotation, suspended-account handling all correct); no UI behaviour changed.
- **Migration `db/migrations/0009_rate_limit_buckets.sql` (additive, applied locally,
  `schema_version` → 9):** `rate_limit_buckets(key, window_start, count)` (PK `(key,
  window_start)`, `count >= 0`, index on `window_start`). `key` = `<scope>:<SHA-256 IP>`.
  One row per scope/IP/UTC-minute window; swept after two hours.
- **`src/server/rateLimit.ts` (new):** fixed-window limiter with one atomic
  `INSERT … ON CONFLICT DO UPDATE … RETURNING` per consume (one D1 statement, no per-request
  prune); `clientIp`/`sha256Hex` shared; `peekRateLimit`/`resetRateLimit` for the login
  budget. Scopes: `mutate` (global backstop, **120/min** per IP — deliberate: 60 was too
  tight for the legitimate ~71 mutating calls a hunt-cap test session issues in a minute;
  scoped budgets do the real work), `login` (**5 failed sign-ins/minute**, PBKDF2 skipped
  once exhausted, budget cleared on success, 429 `login_rate_limited` + `Retry-After`),
  `checkout` (**30 placements/minute**, every attempt counts, 429 `rate_limited`). No visible
  IP (local dev) → limiter skipped entirely. Mounted as middleware in `app.ts` for all
  mutating `/api/v1` requests.
- **Hunt-start cap made exact:** `consumeHuntStart` rewritten — guarded
  `UPDATE … WHERE starts < 20` (fast path, one statement) → single atomic upsert that inserts
  or resets a stale-day row → final guarded bump. Cannot overshoot; a pre-existing stale-day
  row is correctly reset instead of capping the IP forever; day-old rows pruned ≤100/call.
- **Login flow restructured (`auth.ts`):** 429 check first (before any PBKDF2), practice
  session minted only on success (failed brute force no longer creates throwaway sessions),
  `403 account_suspended` unchanged, success clears the failure budget.
- **`src/server/maintenance.ts` (new):** `sweepExpiredData(db, { now?, limit? })` — bounded
  (≤100/table) subquery-DELETE of expired `customer_sessions`, expired `practice_sessions`
  (cascades carts/items/orders/items/idempotency/bound customer sessions), day-old
  `hunt_start_caps`, two-hour-old `rate_limit_buckets`. Idempotent; never touches
  `inventory_adjustments`/`order_cancellations` (audit/exactly-once markers), active sessions,
  catalogue or customer fixtures. Exposed as **`POST /api/v1/admin/maintenance/sweep`**
  (staff-only via `requireStaff`; Pages Functions have no cron — operator-invoked) and as
  **`npm run db:cleanup:local`** (local SQL equivalent, `--local`). **`npm run db:reset:local`**
  (`db/maintenance/reset-local.sql`) restores the seed inventory and deletes ALL local
  learner state; local-only, explicitly destructive, never run by application code.
- **Request body cap:** `app.ts` rejects `Content-Length > 32 KB` with `413
  payload_too_large` before any parsing (lying small bodies are the platform's problem).
- **`tests/server/hardening.test.ts` (+13):** migration 0009 fresh **and** 0001–0008 → 0009
  upgrade paths (data survives), body-size 413, mutate-cap 429 integration (pre-filled
  bucket), checkout-cap 429, login 5×401 → 429 with correct password, per-IP independence,
  budget reset on success, hunt-cap stale-day reset (starts=1), sweep authz (401/403/200),
  sweep deletes expired rows + cascaded order/items/cancellation markers, preserves active
  `bug_hunt` session + `inventory_adjustments`, idempotent second sweep. Fresh-harness
  `createMigratedD1({ through })` + `applyRemainingMigrations` added to `fake-d1.ts`.
  schema_version assertions bumped 8→9. **342/342 tests green** (was 329).
- **Verification:** `npm run check` — passed; `npm run build` — passed (JS 477.54 kB / gzip
  139.01 kB, CSS 76.55 kB / gzip 14.36 kB, no new runtime deps); `db:migrate:local` applied
  0009 (local `/api/health` → `schemaVersion: "9"`); `db:cleanup:local` + `db:reset:local`
  executed (inventory restored, learner state 0, audit rows intact). Browser probe
  (headless Chrome vs production build, port 8791): **25/25 pass** — guest flow
  (home → shop → search Kestrel Dry Bag → add → cart → checkout → reference → cancel →
  cancelled), hunt start/reset banner flips, staff sign-in → inventory → staff sweep
  (401 guest / 200 staff, bounded-count report), login brute-force (5×401 → 429 +
  `Retry-After`), 413 on a real 40 KB body, **zero unexpected console errors**. Probe IP is
  randomized per run (per-minute buckets make repeated runs order-dependent otherwise).
  Port 8791 confirmed closed. No visual/UI changes — `ui-ux-pro-max` checklist applied to
  touched surfaces only (semantics preserved; no layout work).
- **Docs:** `docs/phase-3-exit-audit.md` (new — milestones & commits, schema 0001–0009,
  security controls + limitations, inventory/order accounting guarantees, bug-hunt engine,
  retention/cleanup policy, rate-limit limitations, test/build/browser results, known
  issues, Cloudflare deployment steps, exit criteria verdict), README (commands, architecture
  tree, retention & rate limits section, schema v9, constraints), plan doc (M9 as-built, §3
  table, §4/§7), `docs/bug-hunt-catalogue.md` (exact cap; sweep behaviour), AGENTS.md, this
  file.
- **Known limitations / open items (full list in `docs/phase-3-exit-audit.md` §10):** no
  deployment and no remote resources (user decision); no cron on Pages — sweep is
  operator-invoked; login cap can overshoot slightly under a tight concurrent burst (fixation
  of exactly one statement short — documented); limiters skipped without a visible IP;
  rate-limit buckets and caps are per-IP (shared egress IPs share a budget); `orders.status`
  stores only `placed` (cancellation derived); 21 placeholder scenarios remain non-runnable;
  local D1 accumulates probe state until `db:reset:local`.
- **Git:** single milestone commit `feat: harden phase 3 and complete exit audit`.
  `main` untouched, nothing pushed, Phase 4 not started.
- **Next exact action:** STOP. Phase 3 is implementation-complete and verified. Await user
  instruction — merge/deployment decisions or Phase 4 (do not begin without approval).

### 2026-11-15 — Phase 3 P3-M8: bug-hunt defect set & scenario wiring

- **Branch / commit before work:** `feat/phase-3-commerce-practice` @ `59baeed` (P3-M7), tree
  clean; `main` untouched; nothing pushed. Changes land in the milestone commit at the end of
  this turn (hash in the final report).
- **UI direction:** `ui-ux-pro-max` invoked before frontend work. No new `--design-system` run —
  this is a consistency pass on the existing Test Bench system (hunt rows reuse the index-row
  language; launch/reset follows the M7 panel pattern; filter facet reuses the chip/drawer
  system). Applied web-relevant guidance from the skill's checklist: ≥4.5:1 contrast, visible
  focus rings (`--focus`), `prefers-reduced-motion` render, semantic buttons/links with real
  accessible names, `role="status"`/`role="alert"` announcements, no emoji icons, no new
  dependencies. The `/practice` hunt list is the dense, keyboard-first control surface; the
  scenario badge is visual reinforcement, never the only signal.
- **Migration `db/migrations/0008_hunt_start_caps.sql` (additive, applied locally, `schema_version` → 8):**
  per-IP daily hunt-start cap rows (`hunt_start_caps`: SHA-256-hashed IP as PK, UTC `day`,
  `starts` counter). One row per address; previous-day rows are deleted on write. No defect,
  hunt or session state lives here — activation is still per-request from the caller's session.
- **Hunt registry (`src/server/hunts.ts`):** seven hunts, one defect each, all wired to a
  learner-safe `scenarioId`: `hunt-catalogue-001`→`manual-shop-search` (`CATALOGUE-001`),
  `hunt-catalogue-002`→`api-catalogue-filters` (`CATALOGUE-002`), `hunt-cart-001`→
  `manual-cart-add-quantity` (`CART-001`), `hunt-inventory-001`→`api-checkout-exact-stock`
  (`INVENTORY-001`), `hunt-pricing-001`→`manual-cart-totals` (`PRICING-001`),
  `hunt-checkout-001`→`manual-address-edge-cases` (`CHECKOUT-001`), `hunt-authz-001`→
  `security-object-access` (`AUTHZ-001`). Registry stays code, not data; responses carry only
  `{ id, title, summary, scenarioId }`.
- **Defect sites (one per defect, static branches, `await isDefectActive(c, …)`):**
  catalogue category predicate dropped (`catalogue.ts`); cart upsert replaces instead of
  accumulating quantity (both branches keep the stock guard, `cart.ts`); checkout
  `blockingProblems` boundary off-by-one (`checkout.ts`; one `rejectExactStock` flag shared by
  the pre-batch and post-batch callers so they cannot disagree); order_items snapshot stores
  unit price as line total (`checkout.ts`; id/qty/subtotal/total elsewhere stay correct);
  NAME_PATTERN check skipped in `validateDetails` (`checkout.ts`); account order-detail lookup
  drops the `customer_id` predicate (`auth.ts`). Clean branches untouched and verified
  defect-free per defect.
- **Scenario wiring (data):** three existing placeholders promoted/rewritten
  (`manual-cart-totals`, `manual-address-edge-cases`, `security-object-access`) and four new
  (`manual-shop-search`, `api-catalogue-filters`, `manual-cart-add-quantity`,
  `api-checkout-exact-stock`) — all `ready`/`runnable`, `mode: 'bug-hunt'`, `huntId` set.
  `Scenario.huntId` is optional and learner-safe. Bidirectional `huntId ↔ scenarioId` integrity
  and the two-tier catalogue rule (unwired stay non-runnable) are asserted in
  `tests/data/content.test.ts`; the content suite went from "all placeholders non-runnable" to
  the M8 contract.
- **API:** new `GET /api/v1/practice/hunts` (registry list, no cookie required, always 200).
  `hunt` summaries in `/api/v1/practice/session` and `/api/v1/practice/hunts/.../start` gained
  `scenarioId` (optional, learner-safe). Hunt starts are **softly capped at 20/IP/UTC day**
  (`cf-connecting-ip`, fallback first `x-forwarded-for`; hashed; previous-day rows purged on
  write). Idempotent same-hunt re-starts and resets are exempt; no visible IP (local dev) is
  uncapped; beyond 20 the endpoint answers `429 hunt_start_cap_reached` with `Retry-After`.
- **Frontend:** `HuntPanel` rewritten registry-driven (list from `GET /api/v1/practice/hunts`,
  loading/error/empty/ready states, retry, Start/Switch per row, Active tag + per-row reset,
  scenario deep-links, hunt count in the section header, no defect ids anywhere in the DOM —
  verified in the probe). `HuntLaunchPanel` on wired scenario pages (start/reset in place,
  loading/error/unavailable states). `BugReportExport` — local markdown download generated in
  the browser (nothing uploaded/stored/graded). Catalogue: **Bug-hunt exercise** badge on wired
  cards, `/scenarios?hunt=available` deep link, `Ready` in the status filter, `?hunt=available`
  URL state round-trips through the existing filter system. Both themes × 375/768/1024/1440
  verified (zero overflow, one h1).
- **Tests:** +28 server (`tests/server/hunt-set.test.ts`: per-defect both branches + reset
  semantics, envelope shapes, two-learner different-hunts isolation, all-7 hunts' forged-input
  rejection, per-IP cap matrix (20-cap, different IP, day rollover, idempotent-restart exempt,
  no-IP skip, resets exempt), whole-set reset table, registry integrity/no-leak, list endpoint
  contract); +3 client (`tests/practice/api.test.ts`); +3 lib (`?hunt=available`);
  `tests/data/content.test.ts` rewritten for the two-tier rule (+1 test). schema_version
  assertions bumped 7→8. **329/329 tests green**.
- **Verification:** `npm run check` — **passed** (ESLint clean; all three TS projects clean;
  329/329). `npm run build` — passed (JS **477.54 kB** / gzip 139.01 kB, CSS **76.55 kB** /
  gzip 14.36 kB; no new runtime dependencies). Local D1 migration applied (0008; schema_version
  reads 8; `/api/health` OK). Playwright/Chrome probe against the production build on port
  **8791**: **60/60 checks pass** — two isolated contexts: all seven defects defective-in-hunt +
  clean-outside, per-defect reset round-trips, catalogue discovery (7 wired cards, badge,
  `?hunt=available`, `Ready` facet), scenario launch panel flip, banner flips on start/reset,
  themes × widths, reduced-motion, Tab reachability, bug-report markdown download. **Zero
  unexpected console errors** (by-design 401/404/400/422 filtered). Port 8791 confirmed closed.
- **Docs:** README (status, routes, bug-hunt section rewritten for seven hunts + discovery +
  cap + local export, known constraints), `docs/bug-hunt-catalogue.md` (full maintainer
  registry: engine rules, hunt table, per-defect Expected/Actual/repro/fix/isolation/reset/
  tests), `docs/phase-3-commerce-practice-plan.md` (M8 marked implemented with as-built
  deviations; §3 API table, §6 mapping, risks), AGENTS.md (state lines), this file.
- **Known limitations / open items:** no reveal/scoring flow (Phase 4+); hunt starts are a
  **soft** cap (a request or two may overshoot under concurrency; day-boundary sweep is the
  `DELETE day != today` on write, not a job); 21 non-wired catalogue placeholders remain
  non-runnable; bug-report export is local-only by design; `hunt_start_caps` accumulates one
  row per IP until the day rolls (then it is deleted on the next write); expired sessions still
  swept only lazily (M9); local D1 accumulates probe state (throwaway).
- **Git:** single milestone commit `feat: expand bug-hunt scenarios and defect catalogue`
  (hash in the final report). `main` untouched, nothing pushed, P3-M9 not started.
- **Next exact action:** STOP. Await instruction to start **P3-M9 (hardening, reset & Phase 3
  exit)** — do not begin without approval.

### 2026-11-15 — Phase 3 P3-M7: bug-hunt engine v1

- **Branch / commit before work:** `feat/phase-3-commerce-practice` @ `db71597` (P3-M6), tree
  clean; `main` untouched; nothing pushed. Changes land in the milestone commit at the end of
  this turn (hash in the final report).
- **UI direction:** `ui-ux-pro-max` invoked before frontend work; focused `--domain ux` queries
  (status semantics → visible focus + `role="status"` live regions; submit feedback →
  loading→success/error states; destructive confirm → reset is deliberately NON-destructive, so
  no confirm dialog). Test Bench tokens are authoritative; no new dependencies, no icons package.
  The `--design-system` route was not used — this is a consistency pass on an existing design
  system, not a new page.
- **Migration `db/migrations/0007_bug_hunt.sql` (additive only, applied locally, `schema_version`
  → `7`):** `practice_sessions` gains `mode TEXT NOT NULL DEFAULT 'clean' CHECK (mode IN ('clean',
  'bug_hunt'))` and `hunt_id TEXT NULL CHECK (hunt_id IS NULL OR length(hunt_id) BETWEEN 1 AND
  64)`. `hunt_id` is deliberately NOT a foreign key — hunts are compiled TypeScript
  (`src/server/hunts.ts`), not database rows. Pre-M7 rows default to clean; guest and signed-in
  behaviour is byte-identical.
- **Engine design (as built):** registries are code — `src/server/hunts.ts` exports
  `HUNTS: [{ id: 'hunt-catalogue-001', title, summary, defectIds: ['CATALOGUE-001'] }]`;
  `src/server/defects.ts` exports `DEFECTS` (internal Expected/Actual/repro/fix per defect) and
  `isDefectActive(c, defectId)`, which reads the caller's `mpl_session` cookie exactly like the
  other session-scoped routes, loads the live session (one indexed lookup — `findLiveSession`
  was extended to select `mode`/`hunt_id`), requires `mode='bug_hunt'`, and checks the code
  registry's defect list for the hunt. Clean/expired/unknown-hunt/malformed-cookie sessions all
  resolve to false. No client-supplied defect id, role, owner or activation flag is ever
  consulted; `POST .../hunts/:huntId/start` takes NO body. No global flags, no process memory,
  no shared DB switch. Determinism: defect branches are static; no randomness or wall-clock.
- **API (`src/server/practice.ts`, mounted in `/api/v1`):** `GET /api/v1/practice/session`
  (read-only; never mints; `{ mode, hunt: { id, title, summary } | null }`; never defect ids),
  `POST /api/v1/practice/hunts/:huntId/start` (hunt id format-validated → 400
  `invalid_request`; registry miss → 404 `hunt_not_found`; live session is re-stamped in place —
  cart/orders/customer binding preserved — otherwise a fresh bug-hunt session is minted;
  same-hunt re-start is idempotent), `POST /api/v1/practice/session/reset` (NON-destructive
  re-stamp to clean; with no live session a fresh clean session is minted). Deviation from the
  plan's "expire + fresh session" sketch, documented in the plan + README: expiring the practice
  session would cascade-delete the learner's orders and cart (M4 FKs) and detach their synthetic
  customer session (M5 FKs) — far more destructive than "restores clean mode" promises. Existing
  session-cookie minting (`createSessionWithCart`) gained an optional `{ mode, huntId }` argument.
- **Proof defect `CATALOGUE-001` (hunt `hunt-catalogue-001`, "Catalogue search under-matches"):**
  expected — `GET /api/v1/products?q=` matches name OR description OR category name
  (case-insensitive substring, escaped LIKE, bind params); bug-hunt — the `p.description LIKE`
  clause is dropped in exactly ONE branch (`src/server/catalogue.ts`, guarded by
  `await isDefectActive(c, 'CATALOGUE-001')`); list and count share the predicate. Only the
  hunting session sees it. Repro: start hunt → shop search `vestibules` → 0 hits (clean: 1 —
  Ridgeline 2-Person Tent). Chosen instead of the sketched `PRICE-001` free-shipping off-by-one
  because NO shipping feature exists to hang the defect on; smallest defect demonstrated through
  an existing commerce workflow. Internal repro/fix/isolation in `docs/bug-hunt-catalogue.md`.
- **Frontend:** mode banner in the app shell (`ModeBanner`, `role="status"`; clean = green left
  border + check, bug-hunt = amber + bug icon + hunt title + Reset button; loading skeleton
  reserves space; error state with retry). `/practice` gained a Bug-hunt mode section
  (`HuntPanel`): current mode tag, hunt title/summary, Start button (loading → success
  `role="status"` announcement), Reset button (keeps cart/orders), inline `role="alert"` errors.
  Fresh `PracticeSessionProvider` context reads `/api/v1/practice/session` on mount; nothing in
  localStorage. Both themes verified at 375/768/1024/1440 (zero overflow, one h1, reduced-motion).
- **Tests:** `tests/server/hunt.test.ts` (+24): registry integrity (every hunt defect exists),
  fresh-browser clean read (never mints), start flow (mint/re-stamp/idempotent/legacy-session
  keep cart), malformed/unknown hunt ids, forged defect ids/mode/huntId in the body ignored,
  both defect branches, two-learner isolation, unrelated behaviour intact in hunt mode (sort),
  cart/checkout functional in hunt mode, unknown-hunt_id stamp resolves clean, expired hunt
  session purged → clean, non-destructive reset (cart + order placement survive), guest +
  synthetic Amara sign-in compatibility across start/reset, repeated reset idempotent, no-cookie
  reset mints clean. `tests/practice/api.test.ts` (+7): browser client contracts. schema_version
  assertions bumped 6→7 (catalogue/cart/checkout). Existing suites otherwise untouched and green.
- **Verification:** `npm run check` — **passed** (ESLint clean; all three TS projects clean;
  **294/294 tests**, was 287). `npm run build` — passed (JS **466.40 kB** / gzip 136.42 kB vs
  459.35/134.76 at M6; CSS **74.51 kB** / gzip 14.08 kB; no new runtime dependencies). Local D1
  migration applied (`0007`; `/api/health` reads `schemaVersion: 7`). Playwright/Chrome probe
  against the production build on port **8791**: **40/40 checks pass** — clean defaults both
  contexts, start flow, banner flip, hunt-only description-facet defect (A sees 0 results, B sees
  1, name facet works in hunt, reload persistence), cart functional in hunt + isolated from B,
  reset via banner and via panel round-trips, cart survives reset, keyboard reachability,
  both themes × 375/768/1024/1440 (zero overflow, one h1), reduced-motion render, zero unexpected
  console errors (by-design 401 guest probes filtered). Port 8791 confirmed closed.
- **Docs:** README (route table, mode-banner note, bug-hunt mode section incl. API + learner
  summary + engine guarantees, known constraints), `docs/bug-hunt-catalogue.md` (internal),
  `docs/phase-3-commerce-practice-plan.md` (M7 implemented, deviations recorded, §4/§6/§7
  reconciled), AGENTS.md state lines, PROJECT_STATE.md.
- **Known limitations / open items:** exactly one proof hunt (full 5–7 defect set is P3-M8);
  no reveal/scoring flow (Phase 4+); hunts not discoverable from the catalogue UI yet (M8 wires
  hunt→scenario links; `/practice` hard-codes the single hunt id); no rate limits on hunt
  start/reset (M9); hunt starts are not capped per IP/day (M8/M9); expired bug-hunt sessions are
  purged lazily on next contact only — no sweep (M9); `schema_version` reads 7.
- **Git:** single milestone commit `feat: implement bug-hunt engine v1` (hash in the final
  report). `main` untouched, nothing pushed, P3-M8 not started.
- **Next exact action:** STOP. Await instruction to start **P3-M8 (bug-hunt defect set & scenario
  wiring)** — do not begin without approval.

### 2026-11-15 — Phase 3 P3-M6: inventory depth and stock management

- **Branch / commit before work:** `feat/phase-3-commerce-practice` @ `fb68c78` (P3-M5), tree clean; `main` untouched; nothing pushed. All changes land in the milestone commit at the end of this turn (hash in the final report).
- **UI direction:** `ui-ux-pro-max` invoked before frontend work. The `--design-system` output (industrial slate/green palette, Fira fonts) was rejected as off-direction — the Test Bench token system is authoritative — while its applicable guidance was applied: flat design, dense dashboard, 4.5:1 contrast, visible focus, keyboard access, reduced motion, and a restock form using the same inline-error + `role="alert"` pattern as checkout/login (confirmed via `--domain ux` "focusable error summary"/"inline validation"). The staff list is a dense grid of rows with mono tabular numerals; it degrades to stacked cards ≤1024px.
- **Migration `db/migrations/0006_inventory_depth.sql` (additive only, applied locally, `schema_version` → `6`):** `inventory_adjustments` (id, product_id → products CASCADE, quantity_delta INTEGER CHECK > 0, reason CHECK IN ('restock','order_cancellation'), note NULL, actor_customer_id NULL → customers SET NULL, actor_session_id NULL → practice_sessions SET NULL, order_id NULL → orders SET NULL, created_at default now()) — immutable audit trail; indexes on product and order. `order_cancellations` (order_id PK → orders CASCADE, session_id NULL SET NULL, actor_customer_id NULL SET NULL, created_at) — the exactly-once/idempotency marker for `placed → cancelled`. No existing table altered; orders remain append-only snapshots.
- **Stock accounting decisions (documented in README.md + code comments):** NO reservations and no `inventory.reserved` — available stock is `inventory.quantity`; a cart line never holds stock; the plan's preference for conditional writes over a reservation framework was confirmed, not overridden. Inventory decrements ONLY at order placement (all-or-nothing D1 batch + `inventory.quantity >= 0` CHECK backstop + honest `422 cart_unavailable` re-read on failure), exactly once; declined payments change nothing; retries replay the idempotency record without touching stock. `placed → cancelled` restores stock exactly once: the cancelling batch INSERTs into `order_cancellations` first; a retry/concurrent cancel hits the primary key, rolls the whole batch back, and the handler replays the already-cancelled order with 200. The public order status is DERIVED at read time (`order_cancellations` LEFT JOIN) because D1 cannot alter a CHECK constraint without a table rebuild; `orders.status` therefore only ever stores `placed` (deliberate, documented deviation from the "CHECK may add cancelled" sketch — the transition exists as first-class behavior).
- **Staff restock (`PATCH /api/v1/admin/inventory/:productId`, `src/server/inventory.ts`):** adds units (never absolute set); validated positive integer 1..10,000 per adjustment; absolute ceiling 1,000,000 units per product; atomic guarded `UPDATE … WHERE quantity + ? <= 1000000` + audit INSERT guarded by `changes() = 1` in ONE batch (a rejected adjustment records nothing — `422 stock_limit_exceeded`); immutable `inventory_adjustments` row records product, delta, reason, note (optional, ≤200 chars, no control chars), acting staff customer, acting practice session, timestamp; restocks allowed on discontinued products; unknown id → 404; malformed → 400; response returns the authoritative `{ inventory, adjustment }`. Companion `GET /api/v1/admin/inventory` returns the full staff view (bounded catalogue; quantity, threshold, derived status, active flag). Client-supplied roles/customer ids/body `role` are never consulted — role comes from the stored customer row only.
- **Authorization (`src/server/staff.ts`, reusable `requireStaff`):** guest/invalid/expired/cross-practice-session cookie → 401 `unauthorized`; suspended (incl. mid-session) → 403 `account_suspended`; active customer → 403 `staff_required`; active staff → allowed. Replays a staff session bound to another practice session → 401 (same binding rule as customer protection). Customers see the honest staff-required page; guests a sign-in CTA; neither can call the admin endpoints.
- **Cancellation endpoint (`POST /api/v1/orders/:reference/cancel`):** callable by the placing practice session or (when signed in as an active account) the owning customer; unknown/foreign/unauthorised references → identical 404 `not_found`. Multi-item restores run in the same batch with per-line audit rows (`order_cancellation`). Items whose product was deleted (product_id NULL) cannot restock — by design. Confirmation pages (`/orders/:reference`, `/account/orders/:reference`) gained an inline cancel panel (request → confirm → busy/error; `role="alert"`, keyboard accessible) with the server's answer replacing the displayed order; the Callout/status tag switch to the cancelled state, and `cancelledAt` renders.
- **Frontend:** `/admin/inventory` (guest CTA / staff-required / staff manager), staff-only `Inventory` sidebar + mobile-nav entry (`staffNavItem`, icon `grid`); low-stock badge already existed (M2) and now has a staff management surface.
- **Tests:** `tests/server/inventory.test.ts` (+24): staff authz matrix (incl. body-role forgery ignored, suspended Rowan mid-session 403, cross-session replay 401), catalogue staleness after restock, restock validation matrix, cap with zero-write proof, cancel exactly-once + idempotency (stock, marker, audit rows), ownership matrix (foreign session/customer 404; owning customer from a fresh practice session 200), two-checkout race for the last unit (one 201 one 422, inventory 0, one order), CHECK-constraint rollback proof, `node:sqlite` harness gained `last_row_id` in `meta` (mirrors D1). Existing schema_version assertions bumped 5→6 in catalogue/cart/checkout tests; `checkout-views.test.tsx` OrderDetail fixture gained `cancelledAt: null`.
- **Verification:** `npm run check` — **passed** (ESLint clean; all three TS projects clean; **263/263 tests**, was 239). `npm run build` — passed (JS **459.35 kB** / gzip 134.76 kB vs 448.08/131.88 at M5; CSS **72.61 kB** / gzip 13.82 kB; no new runtime dependencies). Local D1 migration applied (`0006` — additive; pre-existing local orders remain valid, `order_cancellations` empty); schema_version reads `6` (verified via wrangler). Playwright/Chrome probe against the production build on port **8791**: **30/30 checks pass** — guest guard on `/admin/inventory`, staff sign-in + nav entry + 42 rows, restock round-trip with audit-adjustment success copy (local D1 only), inline rejection of 0 / 10,001 units, filter narrowing, both themes × 375/768/1024/1440 (zero overflow, one h1), customer-denied state with hidden nav entry, guest checkout → confirmation → cancel → refresh persistence of cancelled state, zero unexpected console errors. Port 8791 confirmed closed afterwards.
- **Docs:** README.md (admin endpoints + full inventory accounting section + staff fixture note + known constraints: no reservations, no removal adjustments, orders.status stays 'placed'), `docs/phase-3-commerce-practice-plan.md` (M6 marked implemented with as-built deviations), AGENTS.md state lines, PROJECT_STATE.md.
- **Known limitations / open items:** no rate limits (M9); no removal/negative adjustments (restock only); `order_cancellations` and `inventory_adjustments` accumulate forever and are not swept (M9); the staff list returns all rows (bounded by the ~42-row catalogue; paginate if it grows); cancellation of an order whose product was deleted restores nothing; the `changes() = 1` guarded audit insert relies on sequential statement execution on one connection (SQLite semantics; documented; verified in the node:sqlite harness which mirrors D1's batch).
- **Git:** single milestone commit `feat: implement inventory management and stock controls` (hash in the final report). `main` untouched, nothing pushed, P3-M7 not started.
- **Next exact action:** STOP. Await instruction to start **P3-M7 (bug-hunt engine v1)** — do not begin without approval.

### 2026-11-15 — Phase 3 P3-M5: synthetic customers and authentication simulation

- **Branch / commit before work:** `feat/phase-3-commerce-practice` @ `9b00d71` (P3-M4), tree
  clean; `main` untouched; nothing pushed. All changes land in the milestone commit at the end
  of this turn (hash in the final report).
- **UI direction:** `ui-ux-pro-max` invoked before frontend work; verified guidance applied
  (WCAG 2.2 accessible authentication — password managers/paste allowed,
  `autocomplete="current-password"`; focusable error summary at the top of the form with linked
  field errors; `role="alert"`; inline field errors). The login view follows the existing
  Checkout form patterns and tokens (`checkout-form`, `checkout-field`, `checkout-error-summary`,
  `catalogue-availability`, `cart-layout`), so no new design language was introduced.
- **Identity architecture (documented in README.md + code comments):** TWO independent concepts.
  1. **Practice session** — `mpl_session`, opaque 128-bit token, SHA-256 hash in
     `practice_sessions`, 7-day expiry; owns the cart and unassociated orders; the isolation
     boundary for exercises; unchanged from P3-M3/M4.
  2. **Simulated customer identity** — `mpl_customer`, a SEPARATE opaque 128-bit token; only its
     SHA-256 hash is stored, in `customer_sessions`, bound to `practice_session_id`. A customer
     session is honoured only while its owning practice session is live in the same browser; a
     token replayed against another practice session (or without one) resolves to 401 with the
     cookie cleared. The two cookies are never interchangeable, and customer identity never
     replaces the practice session. Deleting the practice cookie or expiry detaches the customer
     session with it.
- **Token lifecycle:** login ALWAYS mints a brand-new customer token and first destroys every
  `customer_sessions` row for the current practice session (rotation — a pre-existing browser
  token can never remain valid after sign-in; fixation impossible by construction). Logout deletes
  the presented token's row (idempotent, `200 {ok:true}`) and clears the cookie. Expired rows are
  deleted on first contact. Cookies: HttpOnly, SameSite=Strict, Path=/, Max-Age 28800 (8 h),
  `Secure` only over HTTPS (same convention as `mpl_session`). Tokens and hashes never appear in
  any API response; DB stores only hashes (verified by test).
- **Password strategy:** PBKDF2-HMAC-SHA256, **100,000 iterations**, 8-byte FIXED salts — the
  fixtures are deterministic (`pbkdf2:<iterations>:<salt_hex>:<hash_hex>`), so a fresh migration
  always yields the same digests; stored hashes were verified against the documented plaintexts
  via `crypto.subtle`. Web Crypto `crypto.subtle` (Workers-compatible) is the only KDF; no new
  dependency, no Node-only crypto API in production paths. Login answers an IDENTICAL
  `401 invalid_credentials` for unknown email and wrong password; the unknown-email path still
  runs a PBKDF2 verification against a dummy digest so response timing does not enumerate
  accounts. Suspended accounts get `403 account_suspended` (only reachable with the correct
  password); suspending mid-session flips protected endpoints to the same 403.
- **Seed data (deterministic, RFC 2606 domains, zero real data):** migration
  `db/migrations/0005_customers.sql` — `customers` (id, email UNIQUE COLLATE NOCASE, name,
  password_hash, role `customer|staff`, status `active|suspended`, synthetic address
  line/city/postcode, created_at), `customer_sessions` (token_hash UNIQUE, customer_id →
  customers ON DELETE CASCADE, practice_session_id → practice_sessions ON DELETE CASCADE,
  expires_at; indexes on customer/practice/expires), and `orders.customer_id` (nullable →
  customers ON DELETE SET NULL; indexed). `schema_version` → `5`. Five fictional fixtures:
  Amara Okafor (`amara.okafor@example.com`, `demo-amara-1001`, customer, active),
  Ben Whitmore (`ben.whitmore@example.net`, `demo-ben-1002`, active),
  Priya Raman (`priya.raman@example.org`, `demo-priya-1003`, active) — two independent active
  identities for IDOR practice; Dana Reyes (`dana.reyes@example.com`, `demo-dana-1004`,
  **suspended** — documented sign-in refusal case); Rowan Ellison
  (`rowan.ellison@example.com`, `demo-rowan-9001`, **staff** — role seeded for M6).
  Credentials documented in README.md ("Training-only synthetic sign-in") — never in the UI bundle.
- **API (`src/server/auth.ts` + `src/server/customer.ts`, mounted in `/api/v1`):**
  `GET /api/v1/auth/accounts` (safe directory — name/email/role/status only, never secrets),
  `POST /api/v1/auth/login` (400 on malformed bodies; identical 401 `invalid_credentials`;
  403 `account_suspended`; lazy-mints a practice session+pair when the browser has neither;
  binds the new customer session to it; anti-fixation rotation),
  `POST /api/v1/auth/logout`, `GET /api/v1/auth/me`, protected `GET /api/v1/account`
  (profile incl. synthetic address + member-since), `GET /api/v1/account/orders` (≤50, newest
  first, scoped to `customer_id`), `GET /api/v1/account/orders/:reference` (own details only).
  Shared guard `requireActiveCustomer` (401 unauthorized / 403 account_suspended); stale or
  malformed/foreign-bound cookies are cleared in the same response.
- **Ownership policy (documented + tested):** 401 = unauthenticated; 403 = authenticated but
  suspended; 404 = unknown OR not owned (existence concealed, consistent with the session-scoped
  confirmation policy). Account order history = orders with this `customer_id` (any practice
  session — it is the same fictional person); account order detail requires BOTH reference AND
  caller's `customer_id`; unknown and not-owned references return the IDENTICAL 404 envelope;
  out-of-format references get 400. `403` is deliberately never used for cross-customer access.
- **Order ownership decision:** orders placed while signed in get `orders.customer_id` set in the
  placement batch (explicit, transactional, practice-session-scoped binding). Orders placed as a
  guest or before sign-in keep `customer_id NULL` and are NEVER silently adopted; they stay
  readable through the session-scoped `/api/v1/orders*` endpoints. Guest cart and guest checkout
  are fully unchanged — sign-in is never a prerequisite for them. Pre-M5 orders in existing local
  D1 remain valid (column added nullable, no backfill).
- **Frontend:** `/login`, `/account`, `/account/orders`, `/account/orders/:reference` inside
  `AppShell`; `AuthProvider` (`src/features/auth/`) reads `/api/v1/auth/me` on mount and after
  sign-in/out — refresh restores identity from the cookie, nothing in localStorage/sessionStorage;
  login page with clearly-labelled fictional demo-account directory (email fill buttons, no
  passwords shown, suspended case labelled), aggregated `role="alert"` error summary with linked
  field errors, `autocomplete="username"/"current-password"`, paste allowed; account profile view
  (FactList, synthetic address card, member since, sign-out, suspended callout, guest state with
  sign-in CTA); order history list (reference links, status/payment tags, item count, total);
  order detail reuses `OrderConfirmationView` (new optional `crumbs` prop only). Top bar gained an
  account indicator (first name when signed in; "Sign in" otherwise; hidden ≤640px where the
  sidebar/mobile drawer instead carries an **Account** entry added to `primaryNav`). New inline
  icons `user`, `logout`. Both themes + 375/768/1024/1440 verified.
- **Compatibility:** anonymous cart and cart UX unchanged; anonymous checkout unchanged (guest
  orders confirmed readable via `/api/v1/orders/:reference` after later sign-in); catalogue
  untouched; 212 pre-existing tests kept green (schema_version assertions bumped 4→5).
- **Verification:** `npm run check` — **passed** (ESLint clean; all three TS projects clean;
  **239/239 tests**, was 212; +27 new auth/ownership/compatibility tests incl. token-hash-only
  storage assertions, rotation, expiry purge, cross-practice-session replay, suspended mid-
  session 403, guest/non-adoption, byte-identical login failure payloads). `npm run build` —
  passed (JS **448.08 kB** / gzip 131.88 kB vs 447.98/448.08 at M4, CSS **68.39 kB** / gzip
  13.27 kB; no new runtime dependencies). Playwright/Chrome probe against the production build on
  port **8791** (8788/5173 untouched): **51/51 checks pass** — guest navigation on all new
  routes, non-enumerating login failure, empty-submit error summary with field links, sign-in,
  refresh persistence, signed-in order placement appearing in account history, Ben unable to see
  Amara's order (history + direct reference → concealed not-found state), Amara's own detail,
  logout → guest state on /account and /account/orders, session scoping of the cart, all new
  routes × 375/768/1024/1440 × light/dark (zero overflow, exactly one h1), reduced-motion render,
  zero unexpected console errors (the by-design 401 guest probe and concealed-order 404 are
  filtered). Port 8791 confirmed closed afterwards. One layout bug found and fixed during
  verification: the extra top-bar control overflowed 375 px by 37 px — the account indicator is
  now hidden ≤640 px and Account lives in the sidebar/mobile drawer (`primaryNav`).
- **Local D1 note:** `npm run db:migrate:local` applied `0005_customers.sql` to the existing
  local database (additive; pre-existing orders keep `customer_id NULL`); seeds verified
  (5 customers, correct roles/statuses) and all fixture digests verify against README passwords.
  Local probes accumulated synthetic signed-in orders in local state (throwaway).
- **Docs:** README.md (routes, training-only credential table, identity architecture, auth +
  account endpoint reference, authorization policy, guest-checkout compatibility, limitations),
  `docs/phase-3-commerce-practice-plan.md` (M5 marked implemented with as-built deviations),
  AGENTS.md (state lines), PROJECT_STATE.md.
- **Known limitations / open items:** NO rate limiting on login (or cart/checkout) — deferred to
  M9 with the rest; no registration/password-reset/MFA (deliberately out of scope); no staff-only
  endpoint yet (`staff` role seeded for M6); customer sessions are not swept until M9 (expired
  rows are deleted lazily on first contact); the staff account's role is stored but unused by any
  endpoint yet; login does not prefill the checkout form (deliberate — keeps the form honest);
  `node:sqlite` harness remains the only database test path; interaction-level auth testing relies
  on the (uncommitted) Playwright probe + SSR markup tests, same convention as before; local dev
  D1 accumulates probe orders (throwaway local state).
- **Git:** single milestone commit `feat: implement synthetic customer authentication` (hash in
  the final report). `main` untouched, nothing pushed, P3-M6 not started.
- **Next exact action:** STOP. Await instruction to start **P3-M6 (inventory depth)** — do not
  begin without approval.

### 2026-11-15 — Phase 3 P3-M4: checkout & order workflow

- **Branch / commit before work:** `feat/phase-3-commerce-practice` @ `58f119d` (P3-M3), tree
  clean; `main` untouched; nothing pushed. All changes land in the milestone commit at the end
  of this turn (hash in the final report).
- **Migration `db/migrations/0004_orders.sql` (applied locally, `schema_version` → `4`):**
  `orders(id PK, session_id → practice_sessions ON DELETE CASCADE, reference TEXT UNIQUE NOT NULL
  /* opaque ORD- + 16 uppercase hex chars — sequential ids never exposed */,
  status CHECK IN ('placed'), payment_status CHECK IN ('approved','declined'),
  customer_name, customer_email, shipping_line, shipping_city, shipping_postcode,
  subtotal_cents, total_cents /* integer cents, >= 0 */, created_at)`,
  `order_items(id PK, order_id → orders ON DELETE CASCADE, product_id nullable → products
  ON DELETE SET NULL /* snapshots survive product deletion */, product_slug, product_name,
  unit_price_cents, quantity CHECK 1..99, line_total_cents)`,
  `checkout_idempotency(session_id → practice_sessions ON DELETE CASCADE, idempotency_key,
  request_hash, outcome CHECK IN ('approved','declined'), order_id NULLABLE → orders
  ON DELETE SET NULL, created_at, PRIMARY KEY (session_id, idempotency_key))`. Orders cascade
  with the anonymous session (same semantics as carts; 7-day expiry). Indexes:
  orders(session_id, created_at DESC), order_items(order_id), checkout_idempotency(order_id).
  Only synthetic name/email/address are stored; no card or banking fields exist anywhere.
- **Simulated payments (documented approach):** `paymentSimulation ∈ {approved, declined}`,
  deterministic, chosen on the checkout form behind an explicit “not a real payment” wording.
  `declined` ⇒ NO order row is created, no stock is touched, cart stays intact; the attempt is
  recorded in `checkout_idempotency` so a retry replays the decline verbatim. `approved` ⇒ the
  practice order is placed. `orders.payment_status` can therefore only ever hold `approved` in
  P3-M4 (the CHECK also allows `declined` for M6 flexibility); `status` and `payment_status`
  are stored separately as the plan required.
- **Transaction design (D1 has no interactive transactions; `batch()` is all-or-nothing):**
  read-only validation first (resolve session → read lines joined to products/inventory →
  verify every line active + stock sufficient → compute totals from DB rows). Approved
  payments then run as ONE `batch()`: INSERT order, INSERT item snapshots (order resolved via
  `(SELECT id FROM orders WHERE reference = ?)` inside the batch), unguarded-but-CHECK-protected
  `UPDATE inventory SET quantity = quantity - ?` (the existing `inventory.quantity >= 0` CHECK
  turns an oversell into a statement failure that aborts the whole batch), DELETE cart lines,
  INSERT idempotency record. Any failure rolls back everything — no partial order, no stock
  decrement without an order, never a cleared cart after failure. Verified against the real
  migration SQL in the node:sqlite harness and live via the API.
- **Idempotency (request-scoped, details fingerprint):** client may send an `Idempotency-Key`
  header (8–128 chars of `[A-Za-z0-9_-]`; an `idempotencyKey` body field is also accepted;
  generated when absent). The fingerprint is SHA-256 over the validated checkout details +
  payment outcome — deliberately NOT the cart contents, because a legitimate retry after the
  first placement finds an empty cart. Behaviour: same key + same payload → the recorded outcome
  replayed verbatim (`201` + original order, or the recorded decline) with header
  `Idempotent-Replay: true`; same key + materially different payload → `409
  idempotency_conflict`; concurrent twins resolve through the PRIMARY KEY — loser’s batch rolls
  back and its response becomes a replay of the winner’s outcome. The idempotency lookup happens
  BEFORE the empty-cart rejection so retry-after-success works. Frontend generates a UUID key per
  form session, rotates it after every settled server response, and keeps it across network
  failures — a double-click can never place two orders.
- **API (`src/server/checkout.ts`):** `GET /api/v1/checkout` (summary + `checkoutable`, never
  mints a session), `POST /api/v1/checkout` (validate → idempotency pre-check → eligibility
  check → batch; envelopes: 400 `invalid_request` + per-field `fields` map, 422 `empty_cart`,
  422 `cart_unavailable` + per-line reasons, 422 `payment_declined`, 409
  `idempotency_conflict`), `GET /api/v1/orders` (session history, ≤50, newest first), `GET
  /api/v1/orders/:reference` (format 400; unknown OR foreign session → identical 404 envelope;
  reference regex `^ORD-[0-9A-F]{16}$`).
- **Frontend:** routes `/checkout` and `/orders/:reference` inside `AppShell`. Checkout page:
  breadcrumb + PageHeader, honest “practice checkout” availability line, two-column layout
  (form + sticky summary with Item lines, subtotal, total), HTML5/`noValidate` form with
  server-mirroring client validation (`src/lib/checkout.ts`, unit-tested), mono-uppercase field
  labels, blur validation, accessible error summary (`role="alert" tabIndex=-1`) whose items
  link to the offending fields, inline field errors (`aria-describedby`/`aria-invalid`),
  explicit Approved/Declined radio cards with practice-only wording, submit disabled while busy,
  success → `refresh()` cart (badge clears) → navigate to `/orders/:reference`. Confirmation
  page: status/payment tags (text, not colour), reference in mono, immutable item snapshots,
  delivery block (synthetic), “No real payment was processed” Callout, links to shop and
  dashboard; unknown/foreign reference renders an honest EmptyState; refresh persists within the
  owning session only. `/cart` summary now has a **Proceed to checkout** button (disabled when
  any line is unavailable) and updated honest copy; ShopPage/ProductDetail copy updated; no new
  dependencies; two icons reused (`lock`, `check`).
- **Verification:** `npm run check` — **passed** (ESLint clean; all three TS projects clean;
  **212/212 tests**, was 155; +30 server checkout tests incl. full-rollback batch proof,
  concurrent same-key/different-key placement, declined replay, payload-drift 409, snapshot
  survival of rename/reprice/deactivation/deletion; +8 views/api tests; +5 lib validation
  tests). `npm run build` — passed (JS **429.38 kB** / gzip 127.83 kB vs 408.70 / 123.21 at M3;
  CSS **64.89 kB** / gzip 12.88 kB; no new runtime dependencies). Playwright/Chrome probe against
  the production build on port **8791** (8788/5173 untouched; curl liveness confirmed 8791 closed
  after): **live flow** — add to cart → checkout → place approved order (redirect, reference,
  tags, snapshot, refresh persistence, foreign-session 404, unknown reference, malformed
  reference) and declined order (notice shown, cart intact); **422/400 by-design API responses**;
  **idempotency replay verified live against the production build** (same key+payload after the
  cart was emptied → `201` + original reference + `Idempotent-Replay: true`; payload drift →
  `409`); **both themes × 375/768/1024/1440** for `/checkout` and `/orders/:reference` (zero
  overflow, exactly one h1), reduced-motion render; client-side validation blocks empty submit
  with linked error summary; zero unexpected console errors. Port 8788/5173 appear down at end of
  session; this turn never started or stopped them (only a pattern-scoped pkill for 8791, which
  also terminated the probe harness shell; nothing owned by the user was touched).
- **Docs:** README.md (M4 functionality, endpoint reference, explicit simulated-payment
  behaviour section, limitations), `docs/phase-3-commerce-practice-plan.md` (M4 marked
  implemented with as-built deviations), AGENTS.md (state lines), PROJECT_STATE.md.
- **Known limitations / open items:** no rate limits yet (deferred to M9); order history UI not
  exposed (API-only; `/orders/:reference` is the only orders UI); expired sessions cascade-delete
  their orders (by design, documented); `react-dom/server` SSR markup tests assert rendering,
  browser probes cover interaction and are not committed (same convention as before); local dev
  D1 accumulates practice orders from probes/tests (throwaway local state; `rm -rf .wrangler` +
  `db:migrate:local` resets); `npm run check` is green but the `node:sqlite` harness remains the
  only database test path.
- **Git:** single milestone commit `feat: implement checkout and order workflow` (hash in the
  final report). `main` untouched, nothing pushed, P3-M5 not started.
- **Next exact action:** STOP. Await instruction to start **P3-M5 (synthetic customers &
  auth simulation)** — do not begin without approval.

### 2026-11-15 — Phase 3 P3-M3: session-keyed shopping cart

- **Branch / commit before work:** `feat/phase-3-commerce-practice` @ `942967c` (P3-M2), tree
  clean; `main` untouched; nothing pushed. All changes land in the milestone commit at the end
  of this turn (hash in final report).
- **Migration `db/migrations/0003_cart.sql` (applied locally, `schema_version` → `3`):**
  `practice_sessions(id, token_hash UNIQUE, created_at, expires_at DEFAULT fixed insert in code,
  index on expires_at)`, `carts(id, session_id UNIQUE → practice_sessions ON DELETE CASCADE,
  created_at, updated_at)`, `cart_items(id, cart_id → carts ON DELETE CASCADE, product_id →
  products, quantity INTEGER CHECK 0 < quantity <= 99, UNIQUE(cart_id, product_id))`. The raw
  session token is never stored — only its SHA-256 hash; 7-day expiry; expired rows are purged
  on contact. M7 will ALTER `practice_sessions` for hunt mode, so M7 touches nothing cart-side.
- **Session design (documented limitation):** lazy mint on the first cart **mutation** (reads
  never create sessions); cookie `mpl_session` (HttpOnly, SameSite=Strict, Path=/, Max-Age
  604800, `Secure` only over HTTPS); token = 16 random bytes as 32 hex chars; fresh session =
  delete the cookie (no login exists until M5). Two rapid first-adds from a cookieless browser
  could mint two sessions; the UI disables cart controls while a mutation is in flight and
  double-submissions therefore can't orphan lines from the learner's perspective.
- **API (`src/server/cart.ts`):** `GET /api/v1/cart` (never mints; clears stale cookie;
  empty cart otherwise), `POST /api/v1/cart/items` (validate slug format → product must exist
  and be active → inventory must be > 0 → mint session if needed → 400 for bad quantity or
  `>99`, 422 `out_of_stock`, 422 `insufficient_stock` with `availableStock`/`maxQuantity`;
  stock-guarded `INSERT … ON CONFLICT … DO UPDATE … WHERE …` clause makes oversell
  impossible even in a race), `PATCH /api/v1/cart/items/:id` and `DELETE …/:id` (id must be a
  positive integer; non-numeric → 400; everything is scoped to the caller's cart — other
  sessions get 404), `DELETE /api/v1/cart` (clear, idempotent). All responses recompute
  `lineTotalCents = price_cents * quantity` and `totalCents = subtotalCents` (integer cents;
  shipping/discounts/tax don't exist until M4) from the **current** catalogue, so adding after
  a price change or deactivation is honest: deactivated/under-stocked lines stay in the cart
  flagged `available: false` / `exceedsStock: true`, cart sets `hasUnavailableItems: true`,
  and the UI surfaces per-line warnings and a summary Callout. Error envelopes stay
  `{ error, message, … }` consistent with the catalogue API.
- **Frontend:** `CartProvider` + `useCart` (context split into `cart-context.ts` /
  `CartContext.tsx` / `useCart.ts` to satisfy react-refresh) — on mount, fetches the cart,
  replaces state with the **server-recomputed** cart after every mutation, exposes
  `pending` to disable controls. `/cart` page (`CartPage` → `CartView` presentational split):
  breadcrumb, `PageHeader`, honest session note, loading/empty/error(`role="alert"` + Try
  again)/ready states, per-line name link, unit price, stock tag, −/number/+ stepper
  (input commits on blur/Enter, Escape resets, +/- respect 99-cap and known stock ceiling),
  line total, Remove, summary panel (Items count, Subtotal, Cart total, *Checkout is not
  implemented yet* note, Clear cart, Continue shopping), `hasUnavailableItems` warning
  Callout, and per-line `role="alert"` notes for deactivated/under-stocked items. Top bar
  gained a cart entry point with an item-count badge (`aria-label` includes the count).
  Product cards and the detail page gained Add to cart (disabled + "Out of stock" when
  unavailable; detail gets a quantity stepper `#product-add-quantity` 1–99). Two inline SVG
  icons added to the existing set (`cart`, `minus`, `plus` — no icon package).
- **`fake-d1.ts` harness extended:** `batch()` now executes statements inside one SQLite
  transaction with all-or-nothing rollback (mirrors D1's contract, used by a rollback test),
  and `PRAGMA foreign_keys = ON` is set to match D1's FK enforcement/cascade behaviour.
- **Verification:** `npm run check` — **passed** (ESLint clean, all three TS projects clean,
  **155/155 tests**, was 98; +35 cart API tests incl. tampering/IDOR/expiry/batch-rollback,
  +23 shop cart-API/view SSR tests, schema guard updated to `schema_version = 3`).
  `npm run build` — passed (JS **408.70 kB** / gzip 123.21 kB, +12.08 kB raw vs P3-M2;
  CSS **59.45 kB** / gzip 12.17 kB; no new runtime dependencies). Playwright/Chrome probe
  against the production build on port **8791** (8788 untouched): **61/61 checks pass** —
  refresh persistence of the badge across reloads, quantity committed via input and buttons,
  removal, clear, empty state, out-of-stock disabled Add, two-browser-context isolation,
  browser-stored cookie attributes (HttpOnly/SameSite=Strict/Path=/Max-Age 7d), both themes
  × 375/768/1024/1440 for `/cart` and `/shop` with zero overflow and exactly one h1, zero
  console errors. Screenshots `/tmp/opencode/p3m3-cart-*.png` (not committed). Port 8788's
  owner process was not modified; my 8791 processes were stopped afterwards.
- **Docs:** README.md (Phase 3 status, cart endpoints + session model, limitations),
  `docs/phase-3-commerce-practice-plan.md` (M3 marked implemented), AGENTS.md (state line),
  PROJECT_STATE.md.
- **Git:** milestone committed as `feat: implement session-based shopping cart` (hash in the
  final report). `main` untouched, nothing pushed, P3-M4 not started.
- **Next exact action:** STOP. Await instruction to start **P3-M4 (checkout & orders)** —
  do not begin without approval.

### 2026-11-15 — Phase 3 P3-M2: storefront catalogue UI

- **Branch / commit before work:** `feat/phase-3-commerce-practice` @ `0841783` (P3-M1), tree
  clean; `main` untouched; nothing pushed. All changes land in the milestone commit at the end
  of this turn (hash in final report).
- **API extension (justified, in agreed scope):** `GET /api/v1/products` gained an optional
  `q` parameter — case-insensitive (SQLite ASCII) match on `p.name`, `p.description` and
  `c.name`, `%q%` pattern with `ESCAPE '\'` and LIKE wildcards (`%`, `_`, `\`) escaped in user
  input; the value is trimmed to 80 chars after whitespace collapse. Bind-parameter only;
  out-of-format input simply matches zero rows. 7 new search tests in
  `tests/server/catalogue.test.ts` (matches on name/description/category, case-insensitivity,
  wildcard literalness, combination with category/sort/pagination, no-match empty page).
  Without this, the storefront's required search would have been frontend-only and misleading.
- **Routes:** `/shop` (catalogue) and `/shop/products/:slug` (detail), both inside `AppShell`.
  Sidebar Workspace section gained a `Shop` item (new inline `shop` shopping-bag icon added to
  the existing inline SVG set; no icon package).
- **Catalogue page:** heading + introduction, honesty mono-line (“Fictional practice
  storefront · API-backed catalogue · no checkout”), 12-up product grid
  (`minmax(260px, 1fr)`), each card = one h3 title link (stable
  `/shop/products/:slug`), 2-line description, price (`Intl.NumberFormat` USD), category meta,
  stock pill with dot + text label (`In stock` / `Low stock` / `Out of stock`, never colour
  alone). Controls: labelled search (`#shop-search-input`, icon, ×-clear, Escape clears,
  200 ms debounce → `replace`), category select fed by `/api/v1/categories`, sort select
  (Newest / Name A–Z / Price: low→high / high→low), Clear-all (disabled when idle), result
  count in `aria-live="polite"`, pagination with prev/numbered/next as real links
  (`aria-current="page"`), out-of-range `?page=` renders an honest “beyond the end of the
  catalogue” recovery state linking to page 1.
- **URL-driven state (mirrors `src/lib/catalog.ts`):** `?q=&category=&sort=&page=`; unknown or
  invalid values fall back to defaults (verified by unit tests, incl. `category=Travel`
  lower-casing and SQL-ish input falling back to `all`); defaults are omitted from the URL;
  refresh preserves state; Back/Forward step through facet/sort/page changes; search typing is
  debounced with `replace`. Detail links are stable slugs.
- **Product detail page:** breadcrumb (Dashboard → Shop → product), PageHeader h1 = product
  name, category fact links back to `/shop?category=<slug>`, `FactList` (Category link +
  catalogue code = slug, shown as a teaching aid for the API), sticky purchase aside with
  price, currency, stock pill, and a “Practice storefront” Callout stating the catalogue is
  fictional with cart/checkout explicitly not implemented (no fake cart/CTA anywhere).
  Loading → `LoadingState` (one h1 kept), unknown/inactive slug → `EmptyState` + “Back to the
  shop”, fetch/HTTP failure → `ErrorState` (`role="alert"`) + “Try again”.
- **Fetch layer (`src/features/shop/api.ts`):** `fetchProducts` / `fetchProduct` /
  `fetchCategories` with `Accept: application/json`, `AbortSignal` support, typed
  `ShopApiError` carrying `status`; 404 on the detail endpoint maps to `null` (not-found)
  rather than an exception. Requests are keyed to the URL query string with derived loading
  state (no synchronous `setState` in effects; continuation-based updates); `categories`
  fetch is separate, and a categories failure degrades to an inline `role="alert"` note with
  retry while products still render. No duplicate requests; Back/Forward is handled by the
  URL being the source of truth.
- **Verification:** `npm run check` — **passed** (ESLint clean; all three TS projects clean;
  **98/98 tests**, was 57; +41 new). `npm run build` — passed: JS **396.62 kB** (120.09 kB
  gzip, +13.30 raw vs P3-M1), CSS **55.45 kB** (11.68 kB gzip, +3.84 raw); no new runtime
  dependencies. `tsconfig.app.json` now includes `tests/shop/views.test.tsx`;
  `tsconfig.functions.json` excludes it; vitest include glob widened to `.tsx`. Browser probe
  (Playwright/`channel: chrome` vs fresh production build on port **8789**, after confirming
  8788 was untouched): **70/70 checks pass** — deep links, refresh persistence, Back/Forward,
  debounce, all filters/sort/pagination paths, empty/error/out-of-range/not-found states and
  their recovery actions, both themes × 375/768/1024/1440 (no overflow, exactly one h1),
  h1 focus after client-side nav, visible 2 px focus ring on card links, sidebar `Shop` entry
  with `aria-current="page"`, all 11 pre-existing routes + deep links still 200, no
  unexpected console errors. Screenshots in `/tmp/opencode/p3m2-*.png` (not committed).
- **Known limitations:** storefront is read-only — no cart, checkout, auth, bug-hunt mode or
  persistence (P3-M3+); product cards are text-first (no photography/icon package yet);
  `sort=newest` remains `id DESC` (seeded `created_at` is a constant); search is LIKE-based
  and name/description/category only; the API has no `SKU` field so the detail page shows the
  slug as “Catalogue code” instead; `npm run check` covers render markup via SSR string
  assertions, not DOM interaction (Playwright probe is not committed, same convention as
  Phase 2/2.5).
- **Git:** milestone committed as `feat: implement e-commerce storefront catalogue` (hash
  recorded in the final report). `main` untouched, nothing pushed.
- **Next exact action:** STOP. Await instruction to start **P3-M3 (cart)** per the plan; do not
  begin it without approval.

### 2026-11-15 — Phase 3 kickoff: branch, plan (P3-M1…P3-M9) and P3-M1 domain foundation

- **Branch:** `feat/phase-3-commerce-practice` created from synchronized `main` @ `394691c` (Phase 2.5 merge `c5eca37`/PR #2 and OpenCode workflow docs `394691c`/PR #3 both confirmed present; working tree was clean; `main` untouched; nothing pushed).
- **Plan doc added:** `docs/phase-3-commerce-practice-plan.md` — full milestone breakdown (P3-M1 domain foundation → P3-M2 storefront catalogue UI → P3-M3 cart → P3-M4 checkout & orders → P3-M5 synthetic auth → P3-M6 inventory depth → P3-M7 bug-hunt engine v1 → P3-M8 defect set & scenario wiring → P3-M9 hardening/exit), bug-hunt engine architecture (server-controlled activation, hunts/defects in code, `practice_sessions` + `mpl_session` cookie isolation, reset flow, M7/M8 implementation), API surface per milestone, scenario sketch, free-tier impact, §12 status summary.
- **P3-M1 implemented:** migration `db/migrations/0002_commerce_domain.sql` (`categories`, `products`, `inventory`; `schema_version` → `2`; 8 categories, 42 products (40 active), 42 inventory rows; fixed `created_at` in seed for full determinism); `src/shared/commerce.ts` (contracts, `stockStatus` from SQL CASE); `src/server/catalogue.ts` (`GET /api/v1/products` with `page`/`perPage`≤48/`category`/`sort`, `GET /api/v1/products/:slug` active-only with 404 envelope, `GET /api/v1/categories`); `src/server/app.ts` mounts `/api/v1`; `tests/helpers/fake-d1.ts` (node:sqlite-backed, applies real migrations — no SQL mocks); `tests/server/catalogue.test.ts` (16 tests). One design fix during verification: an out-of-format `category` filter is now tolerated and simply matches zero rows (parameter-bound) instead of being silently dropped — least-surprising API contract.
- **Verification:** `npm run db:migrate:local` applied 0002 (10 commands); local D1 confirms 8/42/40/42 rows and `schema_version=2`. `npm run check` — passed (ESLint clean, all three TS projects clean, **57/57 tests**). `npm run build` — passed (JS 383.32 kB / gzip 116.54 kB; CSS 51.61 kB — unchanged, no frontend changes). End-to-end through `wrangler pages dev` on **port 8789** (production build): `/api/health` returns `schemaVersion: "2"`; list/detail/categories/404 all correct; seeds return real data. **Port 8788 was already in use by an unrelated local `workerd` process, so verification ran on 8789; the existing process and its 5173 neighbour were not modified, and my 8789 processes were stopped afterwards.** Killing stale 8788 remains the user's call.
- **Docs:** README.md (Phase 3 status, `/api/v1` reference, limitations), PROJECT_STATE.md (§1, §9, §10, §11, new §12, resume prompt → §13), `docs/phase-3-commerce-practice-plan.md`. AGENTS.md updated for Phase 3 in-progress state (still minimal).
- **Not done / deferred:** no storefront UI (P3-M2, unstarted); no cart/orders/auth/inventory runtime; bug-hunt engine is design-only (§12); no remote Cloudflare resources created; no persistence of learner progress; M9 polish still on request only.
- **Next exact action:** STOP. Await instruction to start **P3-M2 (storefront catalogue UI)** — the next milestone per the plan. Do not start it without approval.

### 2026-11-15 — OpenCode token-efficiency configuration (tooling only)

- **No application code, content, tests, or Git history changed.** This turn inspected and tuned the OpenCode configuration for this project's workflow before Phase 3 begins.
- **Documentation preservation:** this optimization was recorded on the `docs/opencode-workflow-optimization` branch and merged into `main` via PR #3 (https://github.com/thisishamza/qa-practice-lab/pull/3). The change reviewed there is this section plus the `AGENTS.md` "Token-efficient workflow" section under `## Workflow`.
- **Inspection:** the project has no `opencode.json(c)`; the global config at `~/.config/opencode/opencode.json` contained only one local MCP server (`rea`). No model or provider configuration exists in files — the model (Inkling 2 Small Free via OpenRouter) is chosen in the TUI and is untouched. `~/.config/opencode/service.json` (OpenCode's own service registration) was deliberately not read or modified.
- **Change:** merged into the global config (after a timestamped backup at `~/.config/opencode/opencode.json.bak-20261115T131319Z`):
  - `$schema: https://opencode.ai/config.json` (editor validation only)
  - `compaction: { auto: true, keep: { tokens: 8000 }, buffer: "20%" }` — automatic compaction on, ~8k tokens of recent conversation retained beside the summary instead of the 15k default, and 20% of the model window kept free instead of the 15% default (applies to every model; compacts at 80% full).
- **Verification:** `mcp.rea` preserved byte-for-byte and asserted programmatically; the merged file re-parses; no other settings were touched.
- **AGENTS.md:** added a "Token-efficient workflow" section (one milestone per session, PROJECT_STATE.md handoff, narrow prompts, check-once discipline, small tool output, no marathon sessions). No useful instruction was removed; the section overlaps deliberately with nothing that already exists.
- **Backups:** the original global config is retained at `~/.config/opencode/opencode.json.bak-20261115T131319Z`.
- **Known limitations:** compaction is lossy by design — if a session grows long, starting a fresh one is still cheaper and cleaner. The compaction config is user-level (all projects); if a project-only scope is preferred later, move the `compaction` block into a project `opencode.json` instead.
- **Next:** Phase 3 (commerce practice app) remains paused awaiting explicit instruction.

### 2026-11-15 — Redesign M8: final consistency, remaining pages and design audit

- **Checkpoint before this milestone:** the M7 diff contained exactly the eight expected files (`ProgressPage`, `PracticePage`, `HealthStatus.tsx`, `styles/{workspace,components,pages}.css`, `AGENTS.md`, `PROJECT_STATE.md`). `npm run check` and `npm run build` were re-run on the M7 state, then M7 was committed as **`c200095`** (`feat: redesign progress and practice experience`, 8 files, +529/−546). Nothing pushed. M1 `b84b210`, M2 `d77a446`, M3 `c89ced0`, M4 `d94f3b1`, M5 `16222ad`, M6 `c1867e9` untouched.
- **Phase 2.5 completion and merge:** M8 was committed as **`5c4a959`** (`feat: redesign track detail, 404 and final consistency audit`, 8 files, +159/−223), with a docs-only follow-up commit **`f014e78`**. A docs-only README correction for Phase 2.5 landed as **`98dbe55`**. On 2026-11-15 the branch was pushed to `origin/feat/phase-2.5-redesign` and **PR #2 (`Complete Phase 2.5 UI redesign`, https://github.com/thisishamza/qa-practice-lab/pull/2) was opened against `main`**; it was clean (`mergeable: true`, `mergeable_state: clean`), with no branch protection and no CI check runs configured on the repository. The redesign was merged into `main` via PR #2 on 2026-11-15. Phase 3 (commerce practice app) is the next milestone and has not been started.
- **Track Detail page (outstanding from M4):**
  - Removed the "Track facts" panel (duplicated LevelMeter/planned/listed already in the meta row) and the boxed "What planned means" callout (now a one-line `.tracks-note`).
  - **"All scenarios" deep link** now points at `/scenarios?track={track.id}` — the catalogue opens pre-filtered to this track (verified: select shows `manual-testing`, 2 cards).
  - "Explore next" (arbitrary first-three tracks) replaced with **Related tracks** derived by shared `categoryIds` — a real, deterministic relationship (manual-testing → API testing, UI automation, Database testing), each row with icon, name and mono meta (level · planned).
  - FactList removed from the page; `aside-link-list` restored in CSS after M6 deleted it in error (it is still used by Scenario Detail and was missing there — a real regression found during M8 inspection and fixed).
  - Learning objectives, getting-started steps and scenario cards unchanged; back-to-tracks via breadcrumb; starting-guide panel kept.
- **404 page:** legacy radial gradient + shadow + giant accent 404 removed. New design: mono `Error · 404` eyebrow, h1, two actions (`Back to the dashboard`, `Search the catalogue`), then three recovery rows in the M4 start-step pattern (catalogue / tracks / guides). No decorative hero, developer details, or gradients. 404 behavior unchanged.
- **Shared State adoption:** the shared `States.tsx` family (Loading/Empty/Error, `.state` patterns) was found already adopted at the only genuine call sites (every not-found/empty path uses `EmptyState`; no ad-hoc empty/loading/error implementations remain anywhere). `ErrorState`'s call sites do not exist yet because there is still no async error surface; it stays exported for the future route error boundary (deferred to M9/M8-review — flag if you want it now). No duplicate state components exist.
- **Token/CSS cleanup:** every compatibility alias (`--bg`, `--bg-elevated`, `--surface-2`, `--surface-3`, `--muted`, `--muted-strong`, `--line`, `--line-strong`, `--accent*`, `--cyan`, `--success*`, `--warning*`, `--info*`) now has zero consumers — removed from `tokens.css` (light defaults, dark overrides, workspace re-declarations); the one consumer (`base.css` skip link) moved to `--canvas`. `.not-found`, `.not-found-code`, `.category-card*`, `.category-grid`, `.category-icon`, `.category-copy`, `.category-count` deleted (orphaned after dashboard in M4 and 404/tracks in M8). `layout.css`, `pages.css` audited — no other orphans found. `workspace.css` untouched.
- **About page:** one line corrected to match M7 ("Progress is not tracked or saved; …labelled sample data" — was the stale "activity figures are labelled demo data").
- **Accessibility & responsive audit (all routes × 375/768/1024/1440 × light/dark):** one `h1` per route, no overflow, unique accessible link names app-wide (**zero ambiguous names** across all 11 routes), focus rings visible on every interactive element tested (the top-bar search input intentionally focuses its container ring), reduced-motion confirmed to neutralise animations (drawer animationName = none under `reduce`), `forced-colors` guard present. Runtime contrast probe: ink/canvas 15.7–16.1:1, muted 7.3–8.1:1, input boundary 3.28–3.68:1, tags ≥6.4:1, primary buttons ≥14.6:1 — all pass.
- **Commands and results:**
  - `npm run check` — **passed** (ESLint clean; all three TS projects clean; **41/41 tests pass**).
  - `npm run build` — passed. Final: JS **383.32 kB** (116.54 kB gzip), CSS **51.61 kB** (11.20 kB gzip). Versus M7: **−0.16 kB JS, −3.15 kB CSS**. No dependency changes.
  - Regression probes vs fresh build: **121/121** (M3/M4), **66/66** (M5), **83/83** (M6), plus M7 workspace/error-state checks — all pass. No console or page errors.
  - Screenshots of the redesigned Track Detail and 404 at 375/1024/1440 in both themes live in `/tmp/opencode/m8-*.png`, not in the repo.
- **Branch / latest commit:** `feat/phase-2.5-redesign`; M8 was committed after verification as **`5c4a959`** (`feat: redesign track detail, 404 and final consistency audit`, 8 files, +159/−223). Latest commits: `5c4a959` (M8), `c200095` (M7). Nothing pushed. The Phase 2.5 redesign (M1–M8) is complete on this branch, ready to merge into `main`.
- **Known limitations / outstanding:**
  - Route error boundary and route-level error UI remain undone (assigned to M7 in the audit, not delivered; a candidate for M9 polish alongside Playwright + axe committed tests).
  - `ErrorState` remains exported but unreferenced; by design until an async surface exists.
  - The theme-color/typography contracts (font licensing lines, fallback metrics) remain open since M1.
- **Blockers:** none. **Phase 2.5 redesign is complete (M1–M8).**
- **Next exact action:** Stop and await instruction. Options, in order of precedence: **M9 (optional polish)** only on explicit request, or **Phase 3 — commerce practice app**, which remains paused until the user approves resuming it. Neither starts without instruction.

### 2026-11-15 — Redesign M7: progress and practice experience

- **Checkpoint before this milestone:** the M6 diff contained exactly the six expected files (`GuidesPage`, `GuideCard`, `GuideDetailPage`, `styles/components.css`, `AGENTS.md`, `PROJECT_STATE.md`). `npm run check` and `npm run build` were re-run on the M6 state, then M6 was committed as **`c1867e9`** (`feat: redesign guides learning experience`, 6 files, +386/−138). Nothing pushed. M1 `b84b210`, M2 `d77a446`, M3 `c89ced0`, M4 `d94f3b1`, M5 `16222ad` untouched.
- **Scope (as instructed):** Practice landing, Progress page, supporting components/styles. **Track-detail redesign remains explicitly deferred and outstanding — not started in M7 either.** Scenario catalogue (M5), guides (M6), dashboard/tracks (M4), 404 (audit M7 also assigns 404 to this milestone but the explicit instruction scoped only practice/progress — 404 and the shared State adoption are not done; M8 or a follow-up should own them; flag if they should be added). No backend, no persistence, no dependencies.
- **Actual persistence status (honest answer):** **none exists.** Nothing on these pages writes learner state; the only browser storage keys in the app are `qa-practice-lab-theme` (theme) and `qa-practice-lab-sidebar-collapsed` (sidebar). Theme preference remains accurate as "the only thing this browser stores" — stated on the page.
- **Practice page:**
  - Header now leads with the real action: `Explore the catalogue` primary CTA → `/scenarios`.
  - **Available now** zone — three ordered steps (guide → scenario → track) linking to real content the learner can use without a runtime, via the M4 start-step rows.
  - **Runtime status** panel — first real use of `data-surface="workspace"` in a shipped route: dark mono header strip (RUNTIME STATUS + status dot), Hono/D1 facts (service version, schema version, checked-at, exercise targets = Not implemented), plain-language body, **Check again** retry button. Error copy is user-facing ("The practice API could not be reached. Learning content still works — only this runtime check fails.") — the `npm run db:migrate:local` / port 8788 developer instructions are gone. `HealthStatus` keeps `aria-live="polite"` and adds continuation-based state updates (effect has no synchronous setState; `react-hooks/set-state-in-effect` clean).
  - **Practice formats** — six planned formats kept, clearly tagged Planned / Not available; no launch controls implied.
  - **Safety boundaries** — kept, condensed (4 rules).
- **Progress page:**
  - Removed all fabricated achievements from view: stat tiles ("Completed/Streak/Weekly goal (demo)"), recent activity list, and the "What is real right now" panel (the About page owns build reality).
  - New structure: header with honest lede → one-line note ("No activity is recorded in this build. Your theme preference is the only thing this browser stores.") → **"What progress will look like"** — a single sample preview panel (4 track rows, `2/8 · 25%` etc., tagged `Sample`, with the demo disclaimer intact) → **"What will be tracked"** — four planned capabilities (completion, attempts/scoring, recently visited, streaks), tagged `Planned`, each one line → **"While you wait"** — the three real learning links (reuse of the start-step rows).
  - **Real vs sample:** nothing on the page is real learner data. The only sample content is inside the `Sample`-tagged panel and is labelled as demonstration data three times (section action tag, section description, panel disclaimer).
- **CSS:** `.workspace-panel` family fills the `workspace.css` scaffold (mono strip head, status dot states run/warn, 2-col fact grid → 1-col ≤640px). Deleted ~250 lines of now-unused rules: `.stats-grid`, `.demo-stat-*`, `.activity-list*`/`.activity-copy`/`.activity-time`, `.reality-list*`/`.reality-*`, `.health-panel`, `.health-heading`, `.status-badge*`, `.muted`, `.health-details*`, `.hint*`. Added `.progress-note`, `.tracked-list` to `pages.css`. **Regression found and fixed:** the rule deletion broke the `.check-list`/`.plain-list`/`.step-list` container rule (invalid selector group → list items laid out in a row and overflowed 375 px); restored the intended `flex-direction: column` rule and verified via computed style + overflow probes.
- **Commands and results:**
  - `npm run check` — **passed** (ESLint clean, all three TS projects clean, **41/41 tests pass**). One lint failure occurred during development (`react-hooks/set-state-in-effect` on `useEffect(() => { void refresh() })`) and was fixed by continuation-based updates before the final run.
  - `npm run build` — passed. Final: JS **383.16 kB** (116.57 kB gzip, −0.49 vs M6), CSS **54.76 kB** (11.55 kB gzip, −1.11 vs M6). No dependency changes.
  - Browser verification (Playwright/Chrome vs fresh production build): **M3/M4 regression probe 121/121 pass, M5 catalogue probe 66/66 pass, M6 guides probe 83/83 pass.** M7-specific probes: both themes × 4 widths × 2 routes with no overflow and one `h1`; workspace panel renders the dark palette inside a light-themed page; simulated `/api/health` 503 exercises the error state (Needs attention, retry keeps working, facts hidden — retry button remains); screenshots `m7-*.png` in `/tmp/opencode`.
  - One overflow regression (375 px, three routes) was caught by the existing probe, root-caused to the selector deletion above, fixed, and re-verified at all widths in both themes.
- **Known limitations / deferred:**
  - **404 redesign + shared `State` family adoption** (audit M7 also assigns these to M7) were NOT done — the explicit instruction scoped M7 to practice/progress; the 404 gradient/shadow remain for M7-follow-up or M8.
  - Sample preview remains by design (single labelled instance) — replace with a real empty state once persistence lands.
  - `/progress` exercise links require the practice runtime; all current rows honestly point at learnable content.
  - HealthStatus "Exercise targets: Not implemented" is hard-coded intentionally (no runtime exists).
- **Branch / latest commit:** `feat/phase-2.5-redesign`; M7 changes uncommitted at report time (`git status`: 6 modified files, nothing untracked). Latest commits: `c1867e9` (M6), `16222ad` (M5). Nothing pushed.
- **Blockers:** none.
- **Next exact action:** Stop and await instruction. On approval, start **M8 — accessibility, responsive verification, tests, docs** from `docs/phase-2.5-ui-ux-audit.md` §11 (run `npm run check` first). Track-detail redesign remains outstanding (audit M4 scope). Do not start Phase 3.

### 2026-11-15 — Redesign M6: guides experience

- **Checkpoint before this milestone:** the M5 diff contained exactly the eight expected files (`catalog.ts`, `ScenariosPage.tsx`, `{ScenarioFilterBar,ScenarioCard}.tsx`, `styles/components.css`, `tests/lib/catalog.test.ts`, `AGENTS.md`, `PROJECT_STATE.md`). `npm run check` and `npm run build` were re-run on the M5 state, then M5 was committed as **`16222ad`** (`feat: redesign scenario catalogue`, 8 files, +988/−126). Nothing pushed. M1 `b84b210`, M2 `d77a446`, M3 `c89ced0`, M4 `d94f3b1` untouched.
- **Scope (as instructed):** Guides listing, Guide Detail reading experience, and guide discovery/navigation. **Track-detail redesign remains explicitly deferred — it was not started in M6 and is still outstanding from the M4 audit.** Scenario catalogue (M5), progress/practice pages (M7), dashboard/track redesign, backend, and dependencies untouched. Scenario/progress pages not in scope and were not touched.
- **Skill:** loaded earlier this session; focused `--domain ux` query on reading line length verified (65–75 ch; implemented as 66ch `--prose-measure` at 1.7 leading — already the approved system). The `--stack react` query for code blocks returned no database match; standard `pre` + `overflow-x: auto` practice applied instead, stated explicitly.
- **Listing changes (`src/pages/GuidesPage.tsx`, `src/features/guides/GuideCard.tsx`):**
  - Header kept (`Learning library` eyebrow, title, self-contained-guides description); the boxed callout was replaced by one honest mono line (`6 guides across 6 disciplines — all readable today`).
  - Index rows replace the card grid: title link (the only link), 1–2 line summary, then `LevelMeter · read time · concepts · steps` meta; chevron-right affordance; hover = border-strong. Grouped by discipline with existing SectionHeader rows (one per discipline, unchanged IA).
  - No search/filters (6 guides across 6 disciplines don't justify them), no fake metrics, no decorative icons.
- **Detail changes (`src/pages/GuideDetailPage.tsx`):**
  - **Reading layout:** article capped at 74ch; prose at 66ch/1.7; `h2` at `--text-h2` with scroll-margin for the sticky top bar; semantic `<article>` + sectioned `h2`s; one `h1`.
  - **Concepts** became a test-report definition list: mono term left, explanation right, hairline row dividers (was: left-rule card boxes).
  - **Code examples:** always-dark `pre` (`--code-bg`) with mono `--text-code`, `white-space: pre`, independent horizontal scroll; figcaption = semibold title + neutral language tag; gold-standard for the Phase 4+ API examples.
  - **Steps:** hairline square mono numerals (were filled rounded chips).
  - **TOC:** scrollspy via `IntersectionObserver` (`rootMargin: -15% 0px -70% 0px`); exactly one `aria-current="true"` + `.is-active` at a time; ≥1180px it stays sticky in the aside; ≤1180px it is a native `<details>` "On this page" disclosure above the article (hidden sidebar), keyboard-operable without JS.
  - **Facts:** the "Guide facts" panel (duplicate of the header meta) was removed; the aside now holds only the TOC.
  - **Navigation:** related scenarios (unchanged rows), sibling guides surfaced at the end of the article as index rows under "More in this discipline", and a **guide-library pager** (Previous / Next, ordered by the data file; real content, no wrap). Breadcrumb remains the back-to-guides path.
  - **Mobile:** single column; mobile TOC above the article; code scrolls independently; no page overflow at 375.
- **CSS:** `.guide-row*`, `.guides-note`, concept-list row styles, step-number chip, code-example dark pre, `.toc-mobile` (details/summary), `.guide-pager*` (2-col → 1-col ≤640), `.guide-article` cap, ≤1180px hide-TOC/show-details rules, `.aside-link-list`, `.guide-grid`, `.guide-card-top/.guide-icon`, `.guide-index-meta` deleted. `.body-copy` now uses `var(--prose-measure)`.
- **Commands and results:**
  - `npm run check` — **passed** (ESLint clean; all three TS projects clean; **41/41 tests pass**, unchanged — no content or logic changed that tests cover).
  - `npm run build` — passed. Final: JS **383.67 kB** (117.06 kB gzip, +0.75 vs M5), CSS **55.87 kB** (11.71 kB gzip, +2.28 vs M5). No dependency changes.
  - Browser probe (`m6-verify.mjs`): **83/83 pass** — all six guide detail routes render with one `h1`, 7 TOC links, mono code blocks; TOC has exactly one active entry ("Introduction"); related scenario and pager navigation work (previous guide appears on the API guide); invalid id → EmptyState + recovery; mobile `<details>` TOC toggles open/closed with 7 links; focus rings on guide row title links and TOC links; no overflow at 375/768/1024/1440 in both themes; zero console errors.
  - M5 regression probe: **66/66 pass**. M3/M4 regression probe: **121/121 pass**.
  - Screenshots (light/dark × 4 widths for listing and detail) live in `/tmp/opencode/m6-*.png`, not in the repo.
- **Fix during verification:** one probe assertion raced client-side navigation (read pager text before React re-rendered); fixed the probe to wait for the destination `h1` — the pager itself was correct.
- **Branch / latest commit:** `feat/phase-2.5-redesign`; M6 changes uncommitted at report time (`git status`: 4 modified files). Latest commits: `16222ad` (M5), `d94f3b1` (M4). Nothing pushed.
- **Known limitations:** the pager uses data-file order (not per-discipline grouping) — acceptable, matches the library index; "More in this discipline" is absent for disciplines with a single guide (currently the norm — by design); no progress/reading-time tracking added (out of scope; M7 owns progress); TOC active state only tracks section starts (no character-level position — adequate).
- **Blockers:** none.
- **Next exact action:** Stop and await instruction. On approval, start **M7 — progress, practice/workspace, 404, states** from `docs/phase-2.5-ui-ux-audit.md` §11 (run `npm run check` first). Track-detail redesign remains outstanding (audit M4 scope). Do not start Phase 3.

### 2026-11-15 — Redesign M5: scenario catalogue

- **Checkpoint before this milestone:** the M4 diff contained exactly the eight expected files (`DashboardPage`, `TracksPage`, `NotFoundPage`, `TrackCard`, `styles/{components,pages}.css`, `AGENTS.md`, `PROJECT_STATE.md`). `npm run check` and `npm run build` were re-run on the M4 state, then M4 was committed as **`d94f3b1`** (`feat: redesign dashboard and learning tracks`, 8 files, +386/−454). Nothing pushed. M1 `b84b210`, M2 `d77a446`, M3 `c89ced0` untouched.
- **Scope (as instructed):** catalogue page only. Scenario detail pages were NOT redesigned. **Track-detail redesign (audit M4 scope) is explicitly deferred and remains outstanding — it was not started in M5 either; it is tracked here and in the M4/M6 handoff, not silently closed.** Dashboard category deep links are not needed (categories are chosen on the catalogue) — `?category=` works directly. Guides (M6), progress/practice (M7), backend, and dependencies untouched.
- **What was built:**
  - **URL is the single source of truth** (`useSearchParams` + pure helpers in `src/lib/catalog.ts`): `?q=&track=&difficulty=&mode=&status=&category=&sort=`. Unknown/invalid values fall back to the default rather than erroring (verified by unit tests). Text edits use `replace` (no history spam); facet changes and sort changes use `push` (Back/Forward step through them). Default values are omitted from the URL.
  - **Search** — matches title, summary, description, objectives, prerequisites, ids, and hyphen/space variants across track/mode/category/difficulty/status (existing matcher, extended with `category`). Labelled input, clear-× control, Escape clears, `role="search"` on the panel. Worked examples verified: `q=cart` → 5 cards, refresh preserves state, top-bar `/` deep link `/scenarios?q=cart` still works.
  - **Filters** — Track, Difficulty, Mode, Status, Category (all real data dimensions; 11 exploratory, 13 clean / 11 bug-hunt, 14 planned / 10 in-design, 0 ready). Multiple filters combine; each active facet renders a removable **chip** (e.g. `Track: API Testing ×`); **Clear all** resets filters + search + sort; result count in an `aria-live` region; the results grid is no longer wrapped in `aria-live` (announced via the count only).
  - **Sorting** — `recommended` (authored order, default), `title` (A–Z), `difficulty` (beginner→intermediate→advanced), `time` (shortest first). Sort persists in the URL; no popularity/rating options exist.
  - **Availability honesty** — a mono line under the header states real data (`Not runnable yet — 10 in design · 14 planned · 0 ready`); the old callout was removed; no metrics imply persistence or execution.
  - **Responsive** — ≥861px: full control grid (search + six labelled selects); ≤860px: facet grid hidden; search stays, a sort select sits inline with a **Filters (n)** trigger that opens a proper drawer: `role="dialog"` + `aria-modal`, `aria-labelledby`, Tab/Shift+Tab trap, initial focus on the close button, Escape/backdrop close, body scroll lock, focus restored to the trigger, `Show N scenarios` CTA, auto-close at ≥1024px. The grid of cards is 3-up at 1440 / 2-up at 1024/768 / 1-up at 375.
  - **Cards** — StatusTag + title link (only link), summary, meta now `Track · Difficulty · Mode · Time · Category`; fully labelled, no color-only signalling.
- **Tests & verification:**
  - `npm run check` — **passed** (ESLint clean; all three TS projects clean; **41/41 tests pass** — 11 new: URL-param parse/serialize/round-trip, invalid-param fallback, sort orders, category filter, status counts). One test assertion was written wrong and fixed during development (`status=bogus` now used for invalid input; `ready` is a valid status).
  - `npm run build` — passed. Final: JS **382.92 kB** (116.75 kB gzip, +6.98 vs M4), CSS **53.31 kB** (11.43 kB gzip, +2.49 vs M4). No dependency changes.
  - Browser probe (`m5-verify.mjs`, Playwright/Chrome vs production build): **66/66 pass** — deep links at all widths, refresh persistence, Back/Forward, chip add/remove, Clear all, empty-state recovery, scenario-card navigation, 375px drawer (scroll lock, focus trap/return, trigger count badge, Show-results), unique accessible card names at 4 widths × 2 themes, one `h1`, no overflow, focus rings, zero console errors.
  - M3/M4 regression probe: **121/121 pass**.
  - Screenshots (light/dark × 375/768/1024/1440 + drawer in both themes) live in `/tmp/opencode/m5-*.png`, not in the repo.
- **Fixes during verification:** MODE default option "Clean and bug hunt" clipped in narrow desktop selects → shortened to "All modes"; probe bug (assumed `q=cart∩beginner` = 5 cards — actually 1) corrected; stale `wrangler pages dev` instances killed so probes ran against the fresh build.
- **Branch / latest commit:** `feat/phase-2.5-redesign`; M5 changes uncommitted at report time (`git status`: 6 modified files, nothing else). Latest commits: `d94f3b1` (M4), `c89ced0` (M3).
- **Known limitations:** catalogue meta separators can start a wrapped line (accepted, aria-hidden); the mobile drawer applies facet changes immediately (URL is the source of truth — there is no staged "Apply"); availability line wraps at 375px (acceptable); no dashboard→catalogue `?category=` deep links because the dashboard no longer shows categories (M4 decision).
- **Blockers:** none.
- **Next exact action:** Stop and await instruction. On approval, start **M6 — guides index and reading page** from `docs/phase-2.5-ui-ux-audit.md` §11 (run `npm run check` first). Track-detail redesign remains outstanding (audit M4 scope) and may be scheduled before or with M6 if instructed. Do not start M7 or Phase 3.

### 2026-11-15 — Redesign M4: dashboard and tracks

- **Checkpoint before this milestone:** all M3 work was verified and belonged to the milestone, so it was committed as **`c89ced0`** (`feat: redesign M3 primitives and cards`, 35 files, +901/−803). Nothing pushed. M1 `b84b210` and M2 `d77a446` untouched.
- **Scope (as instructed):** dashboard, tracks listing, track cards/track discovery, and the dashboard's progress/activity sections. **Track detail pages were not redesigned** (navigation into them verified; they only received the M3 primitive adoption) — the approved audit assigns the track-detail rework to M4 but the explicit instruction enumerated dashboard/tracks/discovery only, so it was left out; flag if the audit's track-detail pass is wanted. Scenario catalog (M5), guides (M6), progress/practice pages (M7) untouched; no backend, no dependencies.
- **Skill:** loaded at session start (M3 turn) and reused; focused `--domain ux` queries only (heading hierarchy, font scale). No new design system — direction already approved.
- **Dashboard, removed:** gradient `.hero-panel` and availability aside, four stat tiles (including "Completed (demo)"), the "Testing categories" grid of dead-end links, the demo progress panel, the recent-activity panel, and the quick-practice panel. No remaining metrics imply persistence or progress.
- **Dashboard, added:**
  - `PageHeader` with `QA learning environment` eyebrow, h1 "Practise testing across the whole stack.", learner-outcome lede, and two CTAs (`Find a scenario` primary → `/scenarios`, `Browse tracks` secondary → `/tracks`).
  - **Your start path** — three ordered steps with mono numerals and real content IDs: read the manual-testing guide → inspect the cart-totals scenario → review the API testing track. One inline honesty line below ("exercises are not runnable yet …").
  - **Curriculum** — six compact track rows (single-tone icon, name, tagline, mono meta `Level · n exercises planned · n listed`, chevron) linking to the track detail pages, plus "All 12 tracks".
  - **Scenario catalogue** — mono counts line (`24 scenarios · 12 tracks · 6 guides`), three recommended scenario rows (curated `recommendedScenarioIds`), each with `StatusTag` and difficulty/time meta, plus "Open the catalogue". No fake metrics anywhere on the page.
- **Tracks listing:** header "Search the catalogue" action removed (top bar covers it); boxed "curriculum preview" callout replaced with one inline line (71 planned exercises; two representative placeholders; not runnable yet). `.track-grid` minimum 300 px → 3 columns at 1440, 2 at ≤1024/768, 1 at <600. `TrackCard` is compact by default: single-tone icon, `LevelMeter`, name link (the only link on the card), tagline, and a mono meta line (`n exercises planned · n listed`). The `compact` prop and card descriptions were removed; decorative per-track hues were already gone in M3.
- **CSS:** `.hero-panel`, `.hero-copy`, `.hero-accent`, `.hero-points`, `.hero-aside*`, `.hero-actions`, `.quick-practice*` and `.track-grid-wide` deleted; new `.start-path-list`/`.start-step*`, `.track-row*`, `.catalogue-counts`, `.scenario-row*`, `.tracks-note`, `.dashboard-note` with matching `.track-row-meta` / `.catalogue-counts` inline-flex separators; ≤640 px rules hide row meta and stack scenario rows; responsive hero references removed. NotFoundPage's `.hero-actions` (class deleted) migrated to `.button-row`.
- **Commands and results:**
  - `npm run check` — **passed**: ESLint clean; all three TypeScript projects clean; 3 files / 30 tests passing.
  - `npm run build` — passed. Final: JS **375.94 kB** (114.64 kB gzip), CSS **50.82 kB** (11.10 kB gzip). Versus M3: **−3.76 kB JS**, +0.63 kB CSS raw.
  - Browser verification (Playwright/Chrome against `wrangler pages dev dist`): **121/121 checks pass** (all 11 routes × 375/768/1024/1440 — overflow, one `h1`, both themes, drawer, search deep link, duplicate link names = 0). Dashboard and tracks reviewed at 375/768/1024/1440 in light and dark (screenshots `m4-*.png` in `/tmp/opencode`, not in the repo). No console or page errors. 1024 px shows an ellipsized tagline on rows without overflow; 375 px wraps page-header CTAs under the lede (intended).
- **Measured heights:** dashboard **1,708 px** at 1440 (Phase 2 was 3,120 px; audit target ~1,600 — missed by ~108 px, noted honestly) and **2,264 px** at 375 (was 6,739 px). Tracks **1,365 px** at 1440 (was 1,939 px) and **3,168 px** at 375 (12 stacked cards).
- **Fixes during verification:** mono meta separators in `.track-row-meta` / `.catalogue-counts` lacked spacing (rendered as `INTERMEDIATE·8 …`); fixed with inline-flex + 0.45rem gaps. Stale `wrangler pages dev` instances on 8788/8789 from earlier sessions were killed so verification ran against the fresh build.
- **Known limitations:** the three "start path" step 02 destination "In design"-labelled scenario opens the detail page (by design — status is shown there); demo progress still lives on `/progress` only (M7); track detail pages keep pre-M4 layout; no horizontal-overflow exception found; one start-path row arrow is top-aligned on ≤640 px by design.
- **Blockers:** none.
- **Next exact action:** Stop and await instruction. On approval, start **M5 — catalog, filters and scenario detail** from `docs/phase-2.5-ui-ux-audit.md` §11 (run `npm run check` first). Do not start M6 or Phase 3 in the same change.

### 2026-11-15 — Redesign M3: primitives and cards

- **Completed:** The third approved redesign milestone (per `docs/phase-2.5-ui-ux-audit.md` §11). No route, page layout, content, or scenario status changed; all 24 scenarios remain non-runnable placeholders and demo progress remains labelled sample data.
- **Commit state noted at takeover:** the handoff described M2 as uncommitted, but the repository shows M2 committed as `d77a446` on `feat/phase-2.5-redesign` with a clean tree; M1 is `b84b210`. Nothing was committed, reset, or pushed in this milestone.
- **Skill:** the `ui-ux-pro-max` skill was loaded before implementation; focused queries only — `--stack react` (focus management, labels, submission handling) and `--domain ux` (status/badge accessible names, compact control semantics, ARIA labels). No `--design-system` run, because the direction (The Test Bench) was already approved. Skill output was treated as recommendation and checked against repo rules.
- **Components implemented (new, `src/components/ui/`):**
  - `Button.tsx` — semantic `<button>` primitive: primary/secondary/ghost/danger variants, md (44 px) / sm (36 px), `loading` prop (spinner + `aria-busy` + disabled), `type="button"` default. Plain-router `<Link>` elements keep the shared class language (`button button-secondary button-small`); no `asChild` helper was added because nothing needs it yet.
  - `IconButton.tsx` — 40 px square, required `label` (accessible name), children aria-hidden by convention; used by ThemeToggle, the top-bar menu trigger, and the drawer close button.
  - `Tag.tsx` — `Tag` (neutral/ready/in-design/planned/warn) and `StatusTag` (status→tone mapping; dot shape + mandatory text label, never colour alone). Status dots: filled (ready), ring (in-design), hollow (planned).
  - `LevelMeter.tsx` — three 3 px bars (ascending height) + mono micro label; bars are `aria-hidden`, the text carries meaning; optional `aria-label` mode when the label is hidden.
  - `Meta.tsx` — inline dot-separated (`·`, aria-hidden separator) meta row; drops null/false children.
  - `FactList.tsx` — test-report rows (mono key left, tabular value right, hairline dividers); replaces hand-written `<dl className="fact-list">` at the four call sites (ScenarioDetail, TrackDetail, GuideDetail, Practice).
  - `StatTile.tsx` — mono micro label, tabular value, optional hint; no icon by design.
  - `workspace.css` (new, `src/styles/`) — scaffold only: comment header describing the workspace-scope contract and why no feature styles exist yet. Imported between `components.css` and `pages.css`.
- **Components updated:** `Callout.tsx` (rule-based: 3 px left rule + sunken surface; full tint only for new `danger` tone; success/warning/info/neutral icon colours, neutral uses the same ink-muted icon), `ProgressBar.tsx` (8 px track, always-visible `value/max · percent` text, `aria-valuetext`, accent fill maps to near-black action / run-green / warn), `ThemeToggle.tsx`, `TopBar.tsx` (menu trigger), `MobileNav.tsx` (close button) now use `IconButton`; `ScenarioFilterBar.tsx` and `ScenariosPage.tsx` (empty-state reset) now use `Button`.
- **Components removed:** `Badge.tsx` (six tones, pill, 10.56 px) → split into `Tag` (status) + `Meta` (text meta). `DomainBadges.tsx` → `StatusTag` + `LevelMeter`. `StatCard.tsx` → `StatTile`. `scenarioStatusTone()` in `lib/labels.ts` removed (only consumer was `DomainBadges`). `scenario.difficulty` raw id in the scenario fact list now renders `difficultyLabels`.
- **Cards de-chipped:** one `StatusTag` per `ScenarioCard` (Difficulty and Mode are plain meta text / gone from the card); `TrackCard` shows `LevelMeter` and drops the duplicate "Level" fact row; `GuideCard` shows `LevelMeter` + neutral track tag and drops the foot link; per-track icon hue CSS (12 rules) deleted — all cards use a single-tone 32 px bordered-square icon; duplicate "Open track"/"View scenario"/"Read guide" foot links removed — one accessible name per card (the title link); card shadows and hover `translateY(-2px)` removed; cards separated by hairline borders + radius 12.
- **CSS regrouped, not reorganized:** `components.css` keeps its file and cascade position; sections were rewritten in place (buttons, tags/meters, panels/callouts, stats/progress, cards, filter panel, lists/state/health). `.scenario-meta`, `.guide-meta`, `.scenario-badges`, `.stat-icon`, `.card-foot-link`, all `.badge*` and hue rules deleted. Mechanical compatibility-alias remap applied where consumers are gone (`--line`→`--border`, `--muted*`→`--ink*`, `--accent-soft`→`--surface-selected`, etc.). Remaining `--accent`/`--cyan` references are the M4 (dashboard hero/quick-practice) and M7 (404) gradients, deliberately untouched. `workspace.css` added to `global.css` import order.
- **Typography/spacing standardisation:** eyebrow is now mono micro ink-muted; card h3 = `--text-h3`; section h2 = `--text-h2`; meta/labels ≥ 12 px (`--text-micro`) / 14 px (`--text-meta`); fact keys mono micro uppercase; code blocks `--text-code` mono; buttons/inputs 44 px (`--control-h`), sm 36 px; filter inputs/selects use `--border-strong` boundary + `--surface`; all remaining sub-12 px text in `components.css` eliminated. Weights 550/650/750/800 removed (400/500/600 only).
- **Accessibility:** dot + text status (never colour alone); visible focus preserved globally; `aria-busy` + disabled for loading buttons; status tags use text as the accessible name; bars `aria-hidden`; ProgressBar `aria-valuetext`; duplicate card link names = 0 (verified); focus ring ≥ 2 px verified on a card title link; top-bar icon target ≥ 40 px; reduced-motion for the button spinner; `forced-colors` untouched from M1.
- **Commands and results:**
  - `npm run check` — **passed**: ESLint clean (one warning found and fixed during the milestone: `buttonClassName` export broke `react-refresh/only-export-components`; the helper was removed before completion), all three TypeScript projects clean, 3 files / 30 tests passing.
  - `npm run build` — passed. Final bundle: JS **379.70 kB** (115.22 kB gzip), CSS **50.19 kB** (11.17 kB gzip). Versus M2 (380.28 kB JS / 49.37 kB CSS): **−0.58 kB JS, +0.82 kB CSS raw**. No dependency changes.
  - Browser verification (Playwright/Chrome from the external install reused in M2, against `wrangler pages dev dist`): **121/121 checks passed** at 375/768/1024/1440 across all 11 routes — no horizontal overflow, exactly one `h1` per route, zero duplicate card accessible names, both themes apply, workspace scope flips the palette (action `#E6EBF5`, tag `#4ADE80`-family), card-link focus ring ≥ 2 px, theme toggle target ≥ 40 px, `/` shortcut + `/scenarios?q=cart` deep link still works (5 filtered cards), mobile drawer opens/closes on Escape, zero console errors. A Reset-filters click cycle (disabled at idle → enabled with a filter → resets to 24 cards, clears the field, re-disables) passed with zero console errors.
  - Screenshots (light + dark, 1440; scenarios 375) live in `/tmp/opencode` (`m3-*.png`), not in the repo. Known cosmetic note: the meta separator dot can start a wrapped line (e.g. guide cards); accepted — Meta separators are aria-hidden.
- **Issue found and fixed during verification:** guide cards' neutral track tag overflowed at 375 px (`white-space: nowrap`, full row width); fixed with `.guide-card-top .tag { min-width: 0; overflow: hidden; text-overflow: ellipsis; }`. Also `.scenario-card > .tag` was `align-self: stretch` (full-width tag banner); fixed to `flex-start`.
- **Known limitations / deferred:** compatibility aliases remain for `layout.css`/`pages.css` (dashboard hero gradient, 404) — removal belongs to the milestones that own those surfaces (M4/M7), then a cleanup pass. No `data-surface="workspace"` element exists in a shipped route yet; scope correctness was verified with a synthetic probe only. `Button`'s `danger` variant, `LevelMeter` hidden-label mode, and `Meta` custom class are unused but reserved (approved in the audit inventory). HealthStatus is unchanged (M7). Route error boundaries, full URL filter state, and catalog layout remain M5/M7.
- **Blockers:** none.
- **Next exact action:** Stop and await instruction. On approval, start **M4 — Dashboard, tracks index, track detail** from `docs/phase-2.5-ui-ux-audit.md` §11 (run `npm run check` first). Do not start M5 or Phase 3 in the same change.

### 2026-11-15 — Redesign M2: shell, navigation, search, route management

- **Completed:** The second approved redesign milestone. Content, scenario statuses, and page bodies were not redesigned. All 24 scenarios remain non-runnable placeholders and demo progress remains labelled sample data. Git checkpoint `b84b210` holds the verified M1 state; M1 and M2 are committed on branch `feat/phase-2.5-redesign`, local `main` remains at `origin/main`, and nothing is pushed.
- **Shell and navigation:** sidebar is 240 px (64 px collapsed), built on surface with 44 px rows, Learn (Overview, Tracks, Catalog, Guides) and Workspace (Practice, Progress) sections, and an ink 2 px active rule. The promo card, the environment pill, the fake search link, and the version/build footer were removed. The sidebar utility footer carries "About this build" and collapse; collapsed headings disappear and links gain `aria-label`/`title` instead of rendering "—". Nav labels were shortened to `Overview`/`Catalog` and Practice now precedes Progress.
- **Top bar:** 60 px solid surface. Desktop search is a real `<form role="search">` with a labelled input, `/` shortcut (`aria-keyshortcuts`), clear control, and Enter submit to `/scenarios?q=…`. A search icon link and the menu trigger replace the field below 1024 px. Theme toggle remains in the top bar at all widths (the sidebar utility adds About and collapse only; no duplicate toggle).
- **Catalog deep link:** `ScenariosPage` reads `?q=` on mount and re-syncs when it changes, updating only the query field. Full URL-driven filters, chips, sort, and the mobile filter drawer remain M5. Clearing search with the field control or Escape removes `q` (using `replace`) and resets results.
- **Drawer accessibility:** the drawer is a labelled `role="dialog"` with `aria-modal`, a non-focusable backdrop, initial focus on close, Tab/Shift+Tab trapping, Escape handling, body scroll lock, and focus return for close/backdrop/Escape. Navigating from a drawer link closes without restoring focus so route focus management takes over. The top bar, app body, and skip link are `inert` while open. Resizing to ≥1024 px closes the drawer.
- **Route management:** new `useRouteManagement` hook sets `history.scrollRestoration = 'manual'`, records scroll per history entry from a passive scroll listener, jumps to top instantly on PUSH/REPLACE, restores on POP, and focuses the page `h1` (adding `tabindex="-1"`, `preventScroll`) after pathname changes only. Reading the listener value instead of `window.scrollY` avoids saving a clamp caused by a shorter destination page; `behavior: 'instant'` avoids the global smooth-scroll animation. Route error boundaries remain M7.
- **Footer, breadcrumbs, About:** footer is one learner-facing line plus the About link. Breadcrumb current items wrap rather than truncating at 46 ch. `/about` is a minimal learner-facing build-status page (what works, what is planned, no-AI note) so the new utility link has a real destination.
- **Bug found and fixed during verification:** the first scroll-restoration implementation saved the destination page's clamped offset (195 px instead of 900 px). Fixed before final verification; Back now restores 900 px exactly in the probe.
- **Files changed:** `src/components/layout/AppShell.tsx`, `TopBar.tsx`, `Sidebar.tsx`, `MobileNav.tsx`; `src/lib/navigation.ts`; `src/lib/useRouteManagement.ts` (new); `src/pages/AboutPage.tsx` (new); `src/pages/ScenariosPage.tsx` (minimal `?q=` only); `src/app/App.tsx`; `src/styles/layout.css`; `src/styles/components.css` (breadcrumb wrap); `src/styles/tokens.css` (top bar 60, sidebar 240/64, content max 1120). Documentation: `PROJECT_STATE.md`, `AGENTS.md`.
- **Commands and verification:**
  - `npm run check` — **passed**: ESLint clean, all three TypeScript projects clean, 3 test files / 30 tests passing.
  - `npm run build` — passed: JS 380.28 kB (114.94 kB gzip), CSS 49.37 kB (11.35 kB gzip). Versus M1: **+6.55 kB JS, +0.81 kB CSS raw**. No new runtime dependency.
  - Playwright/Chrome against the dev server at 1440/1024/768/375: **48/48 primary checks passed** with no console or page errors. Covered deep-link submit from `/guides`, direct `/scenarios?q=`, filter sync, clear, Escape clear/blur, `/` focus, clear/reset to 24 cards, route `h1` focus, Back scroll restore (900 px), About/footer, both themes, the 1024 sidebar/drawer boundary, 375/768 navigation, drawer focus trap/inert/scroll lock/focus return/backdrop, nav-link close without focus return, and horizontal overflow.
  - Supplemental sweep: **55/55 route × width overflow checks passed** across all 11 routes at 320/375/768/1024/1440. A 12-stop keyboard walk showed a visible 2 px focus ring on every stop except the search input, whose visible focus indicator is the 3 px ring on its container (intentional); the drawer close target measures 44 px (44.000015 px subpixel). 63/65 supplemental assertions passed with those two harness-expectation differences only. Screenshots for light/dark 1440/375 and tablet/mobile drawer live in `/tmp/opencode`, not in the repo.
  - Breakpoint/resize, `inert`, body overflow restore, and desktop-drawer auto-close were checked in the browser. Reduced motion continues to remove the drawer animation through the existing global rule.
- **Outstanding / deliberately deferred:**
  - Catalog filters other than `q` are still component state; Back/Forward and deep links do not yet preserve track/difficulty/mode/status/sort. M5 owns full URL state, applied chips, and the mobile filter drawer.
  - Route error boundary and route-level error UI remain M7. Focus on the page `h1` is the current mechanism; no live-region route announcement beyond the document title.
  - Closing the drawer by resizing across 1024 px does not return focus to the now-hidden menu trigger; focus falls back to the document. This is an edge case accepted for M2.
  - No browser tests are committed; M8 owns Playwright + axe coverage and may promote the `/tmp` probes.
  - M1's deferred items (component-level type sizes, badges/card styling, licences, fallback metrics) remain for M3–M8.
- **Blockers:** none.
- **Next exact action:** Stop and await instruction. On approval, start **M3 — primitives and cards** from `docs/phase-2.5-ui-ux-audit.md`, run `npm run check` first, and do not start M4 in the same change.

### 2026-11-15 — Redesign M1: design foundations (tokens, fonts, base type, focus)

- **Completed:** The first approved redesign milestone, scoped to foundations only. No routes, pages, content, interactions, or scenario statuses changed. All 24 scenarios remain non-runnable placeholders and demo progress remains labelled sample data.
- **Baseline verification (before any edit):**
  - `npm run check` **failed at lint** with 143 errors in 7 vendored files under `.opencode/skills/*/scripts/*.cjs` (`no-undef`, `no-require-imports`, `no-unused-vars`). No app-source lint errors.
  - `npm run typecheck` — passed; `npm test` — passed (3 files / 30 tests). The failure was tooling scope, not application code.
  - Fixed by adding `.opencode/**` to the ESLint ignores (the 172 tracked skill files are vendored guidance, not app source).
- **Token system:** rewrote `src/styles/tokens.css` in three documented layers:
  - **Primitives:** slate/blue/run/amber/red/workspace-night palettes, font stacks, nine type roles (`--text-display/h1/h2/h3/body/prose/meta/micro/code` with leading tokens), weights, space 4–64 px, radii 4/8/12/16, overlay-only shadows, motion/easing, focus ring, z-index.
  - **Semantic:** `--canvas`, `--surface(-raised/-sunken/-selected)`, `--ink/-ink-strong/-ink-muted/-ink-subtle`, `--border(-strong)`, `--action(-hover/-ink)`, `--link(-hover)`, `--focus`, `--run/-soft/-ink`, `--warn/-soft/-ink`, `--danger/-soft/-ink`, `--code-bg/-ink`; light palette applied as approved (`#F6F7F8`, `#0F1B2D` action, `#1D4ED8` link/focus, `#15803D` run, `#92400E` warn, `#B42318` danger, `#7C8697` control boundary).
  - **Compatibility:** all old names (`--bg`, `--muted`, `--line`, `--accent*`, `--cyan`, `--success*`, `--warning*`, `--info*`, `--shadow-*`, layout widths) remain for one migration step. `--accent` maps to the near-black action; links in `base.css` and `.card-foot-link` use `--link`; `--cyan` maps to link.
  - **Dark theme:** `[data-theme="dark"]` now uses the same workspace palette (`#0B1220` canvas, `#111A2B` surface, `#E6EBF5` ink, `#9DB8FF` link/focus, `#4ADE80` run, `#5A6C8C` control boundary) and overrides the compatibility values that are not dynamic (notably `--muted-strong` and `--surface-3`).
  - **Workspace scope:** `[data-surface="workspace"]` sets `color-scheme: dark` and the full technical palette. Compatibility aliases are deliberately redeclared inside the scope because custom properties resolve where they are declared; without that, a workspace nested in light mode would inherit light `--accent`/`--line`/`--muted` values.
- **Fonts:** added `@fontsource-variable/ibm-plex-sans@5.3.0` and `@fontsource-variable/jetbrains-mono@5.3.0` as devDependencies; imported their `wght.css` before `global.css`; set exact variable family names (`"IBM Plex Sans Variable"`, `"JetBrains Mono Variable"`) with system fallbacks. `font-display: swap` and unicode-range subsetting come from Fontsource. No CDN or runtime third-party request.
- **Base type and focus:** body is 16 px / 1.65 with the new sans stack; body radial gradients removed; `h1/h2/h3` use the token scale (32/22/17 px, weight 600, `text-wrap: balance`); links use `--link`; `:focus-visible` is `2px solid var(--focus)` with `2px` offset; selection uses the focus colour; inline code/kbd use semantic surfaces and a ≥12 px mono label; `forced-colors` guard added; reduced-motion handling retained.
- **Theme chrome:** added `color-scheme` and a `theme-color` meta (`#f6f7f8` light / `#0b1220` dark), kept in sync by both the pre-paint bootstrap and `applyTheme` via a new `THEME_COLORS` export.
- **Small compatibility fixes caused by the palette remap:** neutralised the indigo brand mark (fixed slate chip with white text), moved `.card-foot-link` to `--link`, and corrected dark `--muted-strong` so inactive navigation/fact labels remain legible (`#C9D2E3`).
- **Files changed:** `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/components.css` (card-foot-link only), `src/styles/layout.css` (brand mark only), `src/main.tsx`, `src/lib/theme.ts`, `index.html`, `eslint.config.js`, `package.json`, `package-lock.json`; documentation: `PROJECT_STATE.md`, `AGENTS.md`. No route/page/data/feature files changed; no commit created.
- **Commands and verification:**
  - `npm run check` — **passed**: ESLint clean (baseline 143 → 0 after the scope fix), all three TypeScript projects clean, 3 test files / 30 tests passing.
  - `npm run build` — passed: JS 373.73 kB (112.80 kB gzip), CSS 48.56 kB (11.28 kB gzip). Baseline Phase 2 was JS 373.62 kB (112.74 kB gzip) and CSS 37.15 kB (7.25 kB gzip): **+0.11 kB JS, +11.41 kB raw / +4.03 kB gzip CSS**, plus 12 emitted woff2 files (260 KB on disk). Only the two latin files are fetched at runtime (45.71 kB Plex Sans + 40.40 kB JetBrains Mono = 86.11 kB); other subsets stay unrequested.
  - Token contrast script — **40/40 audited pairs pass** in light, dark, and workspace values, including body/secondary text, control borders (3:1), action/action-ink, link/focus, run/warn/danger on soft backgrounds, selected surfaces, and code text. `--ink-subtle` was darkened from `#6B7688` to `#5C677A` because the original failed on `--surface-sunken` (4.02:1).
  - Production preview + Playwright/Chrome — 40 screenshots across seven routes at 1440/1024/768/375 (plus dark at 1440/375). No console or page errors, no horizontal overflow at any tested width (20/20 route checks at 768/1024 plus the 1440/375 sweep), exactly one `h1` per route, and the skip link is the first tab stop with a 2 px `#1D4ED8` ring at 2 px offset. Theme toggle updates both `data-theme` and the `theme-color` meta. A synthetic workspace probe confirmed `color-scheme: dark`, `--link` `#9DB8FF`, inverted action `#E6EBF5` with `#0B1220` text, and unchanged light text outside the scope.
  - Font probe — `document.fonts` reports six Plex and six Mono faces with only the latin faces `loaded`; computed body font starts with `"IBM Plex Sans Variable"`. No preload links were added: Vite emits hashed font URLs, the self-hosted CSS is already render-blocking/same-origin, and Fontsource ships `font-display: swap`, so preload would not survive a stable-URL requirement without duplicating binaries. Fallback metric overrides are also deferred.
- **Outstanding / deliberately deferred:**
  - Component-level type sizes are still legacy: 168 dashboard nodes and 238 catalog nodes render below 14 px at 1440 (sidebar labels 10.2 px, brand 11.2–11.5 px, badges ~10.6 px, env pill). M2/M3 replace these with the 12/14 px roles; M1 only established the base and tokens.
  - Dashboard hero `h1` remains 53.6 px at 1440 with `-0.035em` tracking and radial gradients until M4; the tokens already define the 40 px display role and the `-0.02em` limit.
  - Badges/pills, category hues, card shadows, input/select boundaries (still `--line`), and remaining `--accent` link hovers are component migrations for M3–M5. Several component weights (650–800) currently clamp to the variable fonts' 700 maximum and will be normalised with the type roles.
  - Font licence texts (SIL OFL 1.1) are not copied into `public/`; surface them on the About/build page or ship the licence files before any deployment.
  - No browser tests are committed; M8 owns Playwright + axe coverage. The M1 capture/probe scripts live in `/tmp`.
- **Blockers:** none.
- **Next exact action:** Stop and await instruction. On approval, start **M2 — shell, navigation, search, route management** (`AGENTS.md` next-task), run `npm run check` first, and do not start M3 in the same change.

### 2026-11-15 — Phase 2.5 UI/UX audit and redesign plan (no code changes)

- **Completed:** A full audit of the Phase 2 interface and a redesign plan, recorded in `docs/phase-2.5-ui-ux-audit.md`. All ten routes, the shared shell, every UI/feature component, all five stylesheets (2,681 CSS lines), the typed content, and the installed `ui-ux-pro-max` skill were inspected. The production build was served locally and measured with Playwright/Chrome at 375, 768, 1024, and 1440 px in both themes, including focus, scroll, filter, and dialog probes.
- **Chosen direction (user-approved in principle):** **C. Hybrid** — light-first learning interface with a dark technical workspace for API/SQL/logs/debugging. Dark theme adopts the same workspace palette. Concept: **"The Test Bench"** — precision typography, hairline rules, one accent family, mono data labels, no gradients/card shadows.
- **Primary findings:**
  - **Fonts never load:** `document.fonts.size === 0`, zero font requests, and Inter/JetBrains Mono measure identically to the fallback. Typography is OS-dependent.
  - **Type is undersized and fragmented:** 33 distinct sizes (26 under 16 px); badges 10.56 px, track fact labels 9.92 px; body 15 px; guide prose 14.72 px at ~89 characters per line.
  - **Boundaries fail contrast:** `--line` is 1.21–1.58:1 in light and 1.33–1.48:1 in dark (3:1 required for UI boundaries).
  - **Generic SaaS identity:** indigo/cyan gradients, 12 arbitrary track hues, 152 pill elements, 84 card shadows, 3 pills per scenario card (72 on the catalog page).
  - **Duplication:** dashboard repeats 12/24/6 three times across 3,120 px (6,739 px at 375 px); facts repeat in detail headers and asides; demo disclaimers repeat four+ times.
  - **Navigation/state:** top-bar search is a link with a fake `/` shortcut; filters are local `useState` (Back returns 24 cards); no scroll restoration (1600 → 140 px); focus falls to `<body>` after navigation; category cards link unfiltered.
  - **Mobile/tablet:** catalog 7,631 px at 375 px; guide TOC and facts render after the article below 1180 px (TOC at 2,581 px); drawer focus escapes (7th Tab), background not inert, no return focus; topbar/text targets 20–35 px.
  - **States:** `LoadingState`/`ErrorState` unused, no route error boundary, health error exposes `npm run db:migrate:local` and port 8788.
- **Proposed system (documented, not applied):** IBM Plex Sans + JetBrains Mono (self-hosted, decision pending); 16 px base with 9 type roles; near-black action, run-green status, amber in-design, slate planned; `--border-strong #7C8697` (3.4–3.7:1) for controls; dark workspace `#0B1220`/`#111A2B` with `#5A6C8C` boundaries; `data-surface="workspace"` scoping; 4/8/12/16 radii; overlay-only shadows; no new UI library or icon package.
- **Plan:** eight milestones — (M1) tokens/fonts/base/focus, (M2) shell/nav/search/drawer/route focus, (M3) primitives/cards, (M4) dashboard/tracks, (M5) catalog/filters/scenario detail, (M6) guides/reading/TOC, (M7) progress/practice workspace/404/states, (M8) accessibility/responsive verification/tests. M9 polish is optional.
- **Files changed:** `docs/phase-2.5-ui-ux-audit.md` (new), `PROJECT_STATE.md` (this entry, snapshot, roadmap, repo shape), `AGENTS.md` (current-state/next-task alignment).
- **No application code, styles, content, dependencies, or routes were changed.** No commits were made.
- **Commands executed:** `npm run build` (existing `dist/` used for the audit), `npx wrangler pages dev dist --port 8788`, `/api/health` → `200` (`version 0.2.0`, `database ok`, `schemaVersion 1`), Playwright capture and probes (48 screenshots, per-route metrics, contrast math, keyboard/drawer/filter/scroll checks). `npm run check` was **not** rerun because no source changed; run it at the start of M1.
- **Measured verification highlights:** no horizontal overflow at any tested width; one `h1` per route; theme toggle persisted; body text contrast passes; all scenario cards remain non-runnable.
- **Blockers:** awaiting approval of the eight decisions in §12 of the audit (fonts, icon strategy, IA/content restructuring, dark-theme mapping, dev-chrome removal, progress/demo treatment, browser-test tooling, real top-bar search).
- **Next exact action:** User reviews `docs/phase-2.5-ui-ux-audit.md` and approves or amends the direction and decisions. On approval, start **M1 — design foundations (tokens, fonts, base type, focus)** and run `npm run check` first. **Do not start Phase 3** and do not implement later milestones before M1 is verified.

### 2026-11-14 — Repo hygiene: ignore Python cache artifacts

- Added `__pycache__/` and `*.py[cod]` to `.gitignore` and untracked the three committed `__pycache__/*.pyc` files under `.opencode/skills/ui-ux-pro-max/scripts/` (local files left in place; they regenerate on every script run).
- **Files changed:** `.gitignore`, `PROJECT_STATE.md` (this entry).
- **Tests run:** none — repo hygiene only.
- **Note:** `main` was pushed directly after PR #1 was merged on GitHub (merge `e4dd324`).
- **Next exact action:** Unchanged — Phase 3 (commerce practice app), starting with the `ui-ux-pro-max` skill.

### 2026-11-14 — Agent guidance: ui-ux-pro-max skill invocation

- Inspected the installed `ui-ux-pro-max` skill before Phase 3 and documented how to use it so future sessions invoke it consistently instead of improvising UI direction.
- **Findings:** the skill lives at project level in `.opencode/skills/ui-ux-pro-max/` (untracked in git; global `~/.config/opencode/skills` empty). OpenCode discovers it via the project `.opencode/skills/<id>/SKILL.md` convention; the ID is path-derived (`ui-ux-pro-max`). Loading is manual — OpenCode advertises only ID/name/description, and the skill body plus its Python scripts/CSV data enter context only when the `skill` tool is called with `{ "id": "ui-ux-pro-max" }`. Scripts need Python 3 (stdlib only; verified `python3` 3.14.4 works). Persistence (`--persist`, `design-system/<slug>/MASTER.md`) requires explicit user authorization; page overrides beat Master. The skill's Common Rules/checklist target App UI, so only the web-relevant items apply here.
- **No application code was changed.** A read-only `search.py --design-system` query was run to verify the CLI works; nothing was persisted.
- **Files changed:** `AGENTS.md` (new "UI/UX Pro Max skill" section + Workflow pointer), `PROJECT_STATE.md` (this entry).
- **Tests run:** none — documentation-only change.
- **Next exact action:** Unchanged — Phase 3 (commerce practice app), starting by invoking the `ui-ux-pro-max` skill to generate the commerce app design system.

### 2026-11-14 — Phase 2 app shell, learning tracks, catalog, and guides

- **Completed:** A full learner-facing interface on top of the Phase 1 foundation:
  - App shell with sticky top bar, collapsible sidebar (state persisted in `localStorage`), mobile navigation dialog with Escape/focus handling, breadcrumbs, skip link, footer, and a 404 page.
  - Light/dark theme with a pre-paint bootstrap in `index.html`, a `ThemeProvider`, and a persisted `data-theme` choice.
  - Dashboard with welcome hero, availability snapshot, twelve-track preview (six shown), eight testing categories, recommended scenarios, demo progress, recent activity, and quick practice access.
  - Twelve learning tracks, each with description, difficulty, objectives, planned exercise count, getting-started steps, a starting guide where one exists, and two representative scenario placeholders.
  - Searchable/filterable scenario catalog (query, track, difficulty, mode, status), result counts, reset, and a dedicated empty state.
  - Scenario detail pages with objectives, prerequisites, related guides, track/category facts, and an explicit "not runnable yet" callout.
  - Six full guides grouped by discipline, with introduction, concepts, examples, step-by-step instructions, expected results, common mistakes, related exercises, and an on-page table of contents.
  - Progress and practice pages that clearly separate real functionality from demo data and planned formats.
  - Shared loading, empty, and error state components; typed scenario/guide/track content; pure filtering logic covered by tests.
- **Bugs found and fixed during verification:**
  - The dashboard hero and split grids stayed two-column on mobile because `pages.css` loaded after the component media queries; responsive overrides were moved to the end of `pages.css`.
  - The mobile menu trigger leaked onto desktop because `.icon-button { display: inline-grid }` outranked `.topbar-menu { display: none }`; the rule now uses `.topbar .topbar-menu` and was rechecked at 1440, 1024, 981, 980, and 390 px.
  - Filter inputs removed their focus outline; the global focus-visible ring now remains visible on text inputs and selects.
- **Files created:**
  - Content: `src/data/types.ts`, `categories.ts`, `tracks.ts`, `scenarios.ts`, `guides.ts`, `demo.ts`.
  - Logic: `src/lib/catalog.ts`, `labels.ts`, `navigation.ts`, `theme.ts`, `useTheme.ts`, `useDocumentTitle.ts`.
  - UI: `src/components/ui/{Icon,Badge,DomainBadges,PageHeader,PageChrome,ProgressBar,StatCard,States,Callout,ThemeToggle,ThemeProvider,ThemeContext}`.
  - Layout: `src/components/layout/{AppShell,TopBar,Sidebar,MobileNav}.tsx`.
  - Features: `src/features/tracks/TrackCard.tsx`, `src/features/catalog/{ScenarioCard,ScenarioFilterBar}.tsx`, `src/features/guides/GuideCard.tsx`.
  - Pages: `src/pages/{Dashboard,Tracks,TrackDetail,Scenarios,ScenarioDetail,Guides,GuideDetail,Progress,Practice,NotFound}Page.tsx`.
  - Styles: `src/styles/{tokens,base,layout,components,pages}.css`.
  - Tests: `tests/lib/catalog.test.ts`, `tests/data/content.test.ts`.
- **Files modified:** `src/app/App.tsx` (theme provider + nested routes), `src/styles/global.css` (imports the stylesheet layers), `index.html` (theme bootstrap and metadata), `src/server/app.ts` (service version `0.2.0`), `tests/server/health.test.ts` (version expectation), `package.json` / `package-lock.json` (version `0.2.0`).
- **Files removed:** `src/app/HomePage.tsx`, `src/app/NotFoundPage.tsx` (replaced by `src/pages/*`).
- **Decisions:**
  - No new runtime or dev dependencies; the design system is hand-written CSS using custom properties, `color-mix()`, and container-agnostic grid layouts.
  - All Phase 2 scenarios are placeholders with `runnable: false` and a `planned`/`in-design` status. The `ready` status exists in the type so later phases can promote content without changing the UI contract.
  - Each track lists two representative placeholders while `plannedExerciseCount` records the intended total (71 planned across twelve tracks).
  - Six disciplines have a full guide; the other six link to the closest guide or state that a dedicated guide is scheduled.
  - Dashboard progress, streaks, weekly goal, and recent activity are demo data. Every surface that renders them also renders a disclaimer, and nothing is persisted.
  - Search matches across titles, summaries, descriptions, objectives, prerequisites, ids, and hyphen-to-space variants so queries such as "ui automation" and "bug hunt" work.
  - The fictional commerce domain is **Aster Market**; no commerce code exists yet.
  - `role="search"`, labelled filters, `aria-live` result counts, keyboard-operable controls, and visible focus styles were treated as acceptance criteria, not polish.
- **Commands executed and results:**
  - `npm run check` — passed: ESLint clean, all three TypeScript projects clean, 3 test files / 30 tests passing.
  - `npm run build` — passed: JS 373.62 kB (112.74 kB gzip), CSS 37.15 kB (7.25 kB gzip).
  - `npx wrangler pages dev dist --port 8788` route smoke test — `/`, `/tracks`, `/tracks/manual-testing`, `/scenarios`, `/scenarios/api-order-idempotency`, `/guides`, `/guides/guide-api-request-response`, `/progress`, `/practice`, and unknown deep links all returned `200 text/html` via the Pages SPA fallback. `/api/health` returned `200` with `version: "0.2.0"` and `schemaVersion: "1"`; `/api/nope` returned `404` JSON.
  - Playwright against the production preview — 30/30 interaction checks passed (navigation, theme toggle, catalog search/filters/reset/empty state, track/scenario/guide detail, progress, practice health, 404, mobile navigation) with no console or page errors. An additional 7/7 checks passed for dark theme from storage, sidebar collapse and persistence, mobile filtering, and mobile detail stacking.
  - A route sweep at 390 px, 768 px, and 1440 px confirmed exactly one `h1` per page, no horizontal overflow, and no console/page errors. The skip link is the first tab stop, focuses `#main-content`, and filter inputs/selects retain a 3 px focus-visible outline.
  - Screenshot review at 1440 px, 1024 px, 980 px, 390 px, collapsed sidebar, and dark theme confirmed layout coherence and no horizontal overflow.
- **Known issues / deliberate gaps:**
  - Every scenario is a placeholder; no exercise launches, scores, or stores results.
  - Demo progress and activity are not persisted and are not derived from real work.
  - Six of twelve tracks do not yet have a dedicated guide.
  - The Playwright verification scripts live in `/tmp` and are not part of the repository. Automated component/route tests cover content and filtering; browser interaction checks were run manually rather than committed.
  - The Phase 2 working tree is not committed yet; Phase 1 remains commit `2c75168`.
  - `npm audit` still reports seven moderate, development-only advisories; production audit is clean.
  - Pages/Hono deprecation risk from Phase 1 is unchanged.
- **Unfinished work:** Phase 3 onward — no commerce application, practice API, authentication, bug-hunt mode, SQL sandbox, contract lab, performance runner, security exercises, or progress persistence exists.
- **Next exact action:** Start Phase 3 — commerce practice app: build the Aster Market catalog/cart/checkout UI with synthetic data, deterministic clean behaviour, and a resettable bug-hunt mode behind first-party routes. Keep Phase 2 navigation and content intact, and do not add real payments or credentials.

### 2026-11-14 — Phase 1 repository foundation

- **Completed:** React/Vite/TypeScript frontend shell; Hono Pages Functions API; Wrangler Pages + D1 configuration; initial local migration; accessible responsive landing page; `GET /api/health`; lint/typecheck/test/build scripts; README; local smoke tests. No remote resources were created.
- **Files created:**
  - Config: `package.json`, `package-lock.json`, `wrangler.jsonc`, `vite.config.ts`, `vitest.config.ts`, `eslint.config.js`, `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`, `tsconfig.functions.json`, `.gitignore`.
  - App: `index.html`, `src/main.tsx`, `src/app/App.tsx`, `src/app/HomePage.tsx`, `src/app/NotFoundPage.tsx`, `src/features/system/HealthStatus.tsx`, `src/styles/global.css`, `src/vite-env.d.ts`, `public/favicon.svg`.
  - Server: `src/server/app.ts`, `src/shared/health.ts`, `functions/api/[[route]].ts`.
  - Data/tests/docs: `db/migrations/0001_initial_schema.sql`, `tests/server/health.test.ts`, `README.md`.
- **Files modified:** `PROJECT_STATE.md`; `AGENTS.md` (rewritten from its pre-scaffold state to the implemented Phase 1 commands and architecture).
- **Architecture decisions:**
  - Pinned React 19.3.1, Vite 7.3.8, TypeScript 5.9.3, React Router 7.18.5, Hono 4.13.18, Wrangler 4.162.0, Vitest 5.1.0, ESLint 10.15.0. Node >=22.12 because Vitest 5 requires it.
  - Hono app is isolated in `src/server/app.ts` for unit testing; `functions/api/[[route]].ts` uses `handle()` from `hono/cloudflare-pages`. `basePath('/api')`; `/api/v1` remains reserved for later practice APIs.
  - D1 binding `DB`; initial migration creates only `app_meta` and seeds `schema_version = 1`. Health reads that row, so a missing migration produces a controlled 503.
  - Three TypeScript projects keep browser, Node tooling, and Workers/D1 globals separate. Tests run in Node with a mocked D1 binding; the Workers Vitest pool is deferred.
  - Vite dev on `:5173` proxies `/api` to Wrangler on `:8788`. `npm run dev` builds `dist/` once for the Pages server.
  - Removed a `_redirects` catch-all after Wrangler rejected `/* /index.html 200` as an infinite loop. Pages' native SPA fallback serves deep links while no top-level `404.html` exists.
- **Commands executed and results:**
  - `npm install` — succeeded. `npm audit` reports 7 moderate, development-only advisories; `npm audit --omit=dev` reports 0.
  - `npm run db:migrate:local` — applied `0001_initial_schema.sql`; 3 commands executed successfully.
  - `npm run typecheck` — passed (app, node, functions projects).
  - `npm run lint` — passed with no output.
  - `npm test` — passed: 1 test file, 4 tests.
  - `npm run build` — passed; production JS 265.81 kB (84.60 kB gzip), CSS 5.94 kB (1.95 kB gzip).
  - `npx wrangler pages dev dist --port 8788` smoke test — `/api/health` 200 with `schemaVersion: "1"` and correct headers; unknown API route 404 JSON; SPA deep link 200 with the app HTML; no redirect warnings.
  - `wrangler pages dev` against a fresh, unmigrated `--persist-to` directory — `/api/health` 503 `degraded` with `database: "unavailable"`, confirming the controlled failure path.
  - `npm run dev` smoke test — Vite root 200; `/api/health` through the proxy 200; proxy unknown API route 404.
  - `npm run check` — passed (lint -> typecheck -> test).
  - `npm run db:migrations:list` — "No migrations to apply!".
  - `npm run preview` — root 200, health 200, SPA deep link 200.
  - `git diff --check` — clean; secret scan found no credentials (only the phrase "API token" in README).
- **Known issues:**
  - Hono deprecates `hono/cloudflare-pages` in v5 and Cloudflare recommends Workers with static assets for new projects. Pages remains a deliberate project constraint; revisit before a Hono major upgrade or if Pages blocks a later phase.
  - 7 moderate npm advisories remain in the dev-only ESLint/TypeScript tooling chain. Production audit is clean.
  - No remote Cloudflare resources, remote migrations, CI, or deployment configuration exist yet. `wrangler.jsonc` intentionally contains a placeholder `database_id`.
  - `npm run dev` builds `dist/` once; edits to `public/` require a rebuild to appear on `:8788`. Vite on `:5173` is current.
  - npm 11 may block `esbuild`/`workerd` install scripts; README documents `npm install-scripts approve esbuild workerd`.
- **Unfinished work:** Phase 2 onward. No commerce, auth, bug-hunt, SQL playground, async, contract, performance, security, or automation features were started.
- **Next exact action:** Start Phase 2 — app shell & guides: add learning-track navigation and a track/scenario catalogue shell, define the scenario template and guide content structure, and verify it with lint, typecheck, tests, and a build. Do not add commerce or auth yet.

### 2026-11-14 — Agent guidance

- (Before Phase 1) Added `AGENTS.md` to give future OpenCode sessions the hard rules that are easy to miss: no scaffold existed yet, `PROJECT_STATE.md` must be updated in the same turn, target stack, safety invariants, free-tier caps, and MVP discipline.
- **Files changed:** `AGENTS.md` (new), `PROJECT_STATE.md` (this entry).
- **Tests run:** None at the time; no application code existed yet.
- **Next exact action:** Unchanged — Phase 1 scaffold.

### 2026-11-14 — Phase 0 baseline

- Captured the vision, key testing tracks, initial MVP boundary, and phased roadmap.
- Chose React + TypeScript + Vite for the frontend; Pages Functions + Hono for the API; D1 for platform metadata.
- Decided not to expose shared D1 through a general-purpose SQL console; database exercises will run in a browser-isolated SQLite/WASM sandbox.
- Set strict guardrails around performance testing, arbitrary target URLs, user-supplied code execution, and synthetic data.
- Verified Cloudflare free-tier and OpenRouter free-model limits against current official documentation.
- **Files created:** `PROJECT_STATE.md` only. No application source code exists yet.
- **Tests run:** None; implementation has not started.
- **Blockers:** None. Working name and exact UI design remain open and can be chosen during scaffold/design work.
- **Next exact action:** Phase 1 — create the repository scaffold and implement a minimal React shell plus Hono `/api/health` endpoint with a local D1 migration.

### 2026-11-17 — Phase 7 release complete (Contract Testing Lab in production)

- **Source/branch/git preflight (all verified before any mutation):** clean tree; branch `feat/phase-7-contract-testing-lab`; HEAD `8000b77` (documentation-only final review record) containing the reviewed application commit `43a7d3e`; `43a7d3e` and `8000b77` verified ancestors of HEAD; `git diff 43a7d3e..8000b77` → documentation only; `main == origin/main == eeded31`; `backup/unpublished-phase6-7-docs @ a6c5c2a` untouched; maintainer deviation decisions confirmed in writing: **D-P7-8 ACCEPT**, **F-C7 ACCEPT WITH DISCLOSURE**, **D-P7-1 ACCEPT**. Release built in a detached worktree (`/tmp/opencode/release-phase-7 @ 8000b77`) with `npm ci` from the lockfile.
- **Production D1 preflight & backup:** target `qa-practice-lab-db` / `928b4ed6-6284-46a2-b374-f1c569c1affe` (APAC) verified by name and UUID; `/api/health` reported `schemaVersion "12"`; migration history exactly 0001–0012; tables 22 / indexes 34 / triggers 0 / views 0; row counts recorded (products 42, categories 8, customers 5, orders 2, order_items 2, inventory 42, carts 26, cart_items 0, customer_sessions 1, hunt_attempts 24, bug_reports 1, api_tokens 0, practice_sessions 26, rate_limit_buckets 34, hunt_start_caps 1). Migration `0013_contract_lab_schema.sql` inspected — exactly the reviewed zero-DDL `schema_version 12 → 13` marker; only 0013 pending. **Verified export:** `/tmp/opencode/backups/qa-practice-lab-db-pre-0013-2026-11-17T08-13-49Z.sql` — 57,655 B; SHA-256 `225c744464fb3426e291c35cb189a46c582e1ff6b2406c7ef24680b32c780730`; structurally verified (scratch SQLite load: 12 migrations, `schema_version` 12, identical row counts, `PRAGMA integrity_check` ok). Previous Phase 6 backup untouched; backup not in repo.
- **Migration 0013 applied** (`wrangler d1 migrations apply qa-practice-lab-db --remote`): `d1_migrations` gained 0013; `app_meta.schema_version` = **13**; no pending migrations; table count/indexes/triggers/views unchanged; all row counts byte-identical; table definitions 19/19 identical (`d1_migrations` differs only by the export's `IF NOT EXISTS` header); health immediately reported `schemaVersion 13`.
- **Build & deploy:** `npm run check` → lint ✓, typecheck ×3 ✓, **1417/1417 (70 files)**. `npm run build` → clean. Entry `index-KeIJVV6-.js` (raw 417,794 B / gzip 127.74 kB — D-P7-8 stands); 5 contract routes lazy; `@cfworker/json-schema` absent from the entry; SQL WASM (688,197 B) and seed dataset (122,966 B) present; no CONTRACT-00[1-7]/delta/rubric/reveal leakage in `dist/` (2–3 benign allowlisted gate probes only); OpenAPI (served) 3.1.0 / 1.2.0 / 38 paths / exactly **42 operations** / **27 ErrorCodes** / exactly **4** contract paths. First `wrangler pages deploy dist` from the detached worktree landed as **Preview** branch `HEAD` (`2b6b09b5`, source `8000b77`) — production alias did NOT move; root cause understood (branch inference) before any retry; then the same verified `dist/` was deployed with `--branch=main` → **Production deployment `47680bf9-7290-4c8a-a5c9-25490dff7fc4`** (branch `main`, source `8000b77`); production alias now serves `index-KeIJVV6-.js`.
- **Production acceptance (alias, 2026-11-17):** all 15 core routes HTTP 200 (/, /shop, /database, /database/playground, /practice, /tracks, /progress, /openapi.json, /api-reference, /api-lab, /contract, /contract/validate, /contract/compare, /contract/consumer, /contract/exercises/contract-bgn-enum-01). `/api/health` → `schemaVersion "13"`, `database ok`. Contract API accepted: validate (valid/invalid/400/404/24 KB cap/429 at 30/min), compare (review for v1→v2-compatible, breaking for v1→v2-breaking, compatible for a document-shaped additive inline candidate, 400 for dual candidates), verify-consumer (clean holds vs v1/v2-compatible/v2-latest; hunt-007 session exposes drift via assertion-only diagnostics — never the raw payload; explicit v2-drift drill likewise; control holds during hunt), evaluate (401 anonymous; reference answer 100/100; incorrect 0; 404/400 paths). Hunt-contract-002 end-to-end: string `priceCents` defect confirmed on list+detail; reveal locked (403 `reveal_locked`) pre-submission; bug report scored deterministically 68/100; reveal unlocked post-submit; reset restored numeric prices. Hunt-contract-007: drift visible only via the authorized verify-consumer alias/drill; reset restored additive behavior. Phase 3–6 smoke passed (storefront/category filter/guest cart add→remove/checkout GET quote/anon 401/wrong-password 401/suspended 403/demo token lifecycle login→mint→Bearer 200→logout→Bearer 401/progress/hunt catalogue 25 ids/SQL wasm+seed 200).
- **Browser acceptance (headless Chrome 155, raw CDP):** 5 routes × light/dark × 375/768/1024/1440 = **40/40 PASS** — zero document-level horizontal overflow at every width (widest document 366 px @375 px viewport), themes applied, markers present, **zero unexpected console errors, zero page exceptions** (2–3 benign allowlisted probes per page: anonymous `/api/v1/auth/me` 401; exercise pages pre-submit reveal 403); reduced-motion pass (`matchMedia` reduce matches; page renders; no overflow). Functional (light/1440): validate default→VALID, broken payload→INVALID, live `/openapi.json`→VALID; compare renders BREAKING with rule-id findings; consumer guided verify→HOLDS; exercise `contract-bgn-enum-01` → two correct options → Check work → **Passed — 100/100**; hint gate present post-pass; reveal gated pre-submit, unlocked post-submit; Reset restored clean mode. Screenshot evidence: `/tmp/opencode/shots/` (not committed). An earlier Check-work click issued before hydration settled scored 65/100 — re-verified 100/100 with 1.5 s settle; not a product defect.
- **Probe-record cleanup (scoped, verified):** guest sessions 27–40 deleted by exact id (cascade: `hunt_attempts` 25–33, `bug_reports` id 2 via attempt cascade, carts/cart_items; 38 rows written); cart line added+removed via API; demo-ben sessions + API token auto-deleted by logout (verified absent); all table counts byte-identical to the pre-probe baseline except `rate_limit_buckets` (34 → 61; shared hashed-IP windows, self-cleaning). `products 42, customers 5, orders 2, order_items 2, inventory 42, carts 26, hunt_attempts 24, bug_reports 1, api_tokens 0, practice_sessions 26` — identical.
- **Documentation:** `PROJECT_STATE.md`, `README.md`, `AGENTS.md` (stale status lines), and `docs/phase-7-exit-audit.md` §23 (release record) updated in the same turn. Historical sections unchanged. Backup branch untouched. No push performed; migration/deploy used no new resources.
- **Known limitations (disclosed):** F-C7 — regex execution cost is an accepted residual risk (256-char cap bounds size, not cost; no possessive quantifiers in JS RegExp; Pages Functions CPU limit is the server mitigation; the ReDoS-shaped fixture was never implemented — recorded, not claimed). D-P7-8 — eager chunk not byte-identical (+≈5 KB gzip, wiring only). D-P7-1 — 60/65 consumer-rubric caps. Criterion 29 remains PARTIAL (waived by D-P7-8). Phase 7 is deployed but **not merged into git `main`** (merge/PR is a separate maintainer decision).
- **Next exact action:** maintainer decision on merging Phase 7 into `main` (PRs #6–#10 pattern) and whether to keep deployment bookkeeping as-is. Do not start Phase 8 without explicit maintainer instruction.

### 2026-11-17 — Phase 7 Git integration: preflight & review complete; branch pushed; PR blocked on tooling

- **Preflight (all PASS):** clean tree on `feat/phase-7-contract-testing-lab`; HEAD `370ad89`; `main == origin/main == eeded31` (re-fetched and re-verified); merge base is `eeded31` — the branch carries exactly 6 commits ahead of `main` (`14e6a03`, `5c1ca0f` plan/baseline docs → `95e9a2f` implementation → `43a7d3e` review corrections → `8000b77` review record → `370ad89` release docs); `git diff 43a7d3e..8000b77` confirmed documentation-only; `diff --stat` vs `main` = 83 files / +14,440 / −153, all inside the reviewed Phase 7 scope (one new dependency `@cfworker/json-schema`, migration `0013`, contract sources/tests/docs, tsconfig test lists, release docs); nothing unrelated, no secrets, backup branch untouched.
- **Integration review (all PASS):** OpenAPI (source and served doc) — `openapi` 3.1.0, `info.version` 1.2.0, 38 paths, exactly **42 operations**, **27 ErrorCodes**, exactly **four** `/api/v1/contract/*` paths; migration `0013` ordered after `0012`, zero DDL, already applied to production (not re-applied); route registration (`src/app/App.tsx` — five lazy `/contract*` routes; `src/server/app.ts` — `/v1` contract routes); navigation entry after Database; `attemptTargets` registers contract exercises; `hunts` registry carries the seven `hunt-contract-*` entries with `kind: 'contract'`; Phase 3–6 clean-mode paths byte-compatible (additive `isDefectActive` branches only in `catalogue.ts`/`checkout.ts`); additive server wiring (`contract.ts`, `consumerRubric.ts`, `contractRubrics/Hints/Reveals/Exercises/Deltas`); docs align with release reality. No Phase 3–6 functionality regressed in review.
- **Push:** `feat/phase-7-contract-testing-lab` pushed to `origin` (`370ad89`, 6 commits ahead of `main`) — performed after preflight/review passed, per the milestone's Git authorization.
- **BLOCKED — PR creation and merge:** this environment has no GitHub PR tooling or credentials exposed to the agent: no `gh` binary; no `GH_TOKEN`/`GITHUB_TOKEN`; no credential helper in any gitconfig scope; `GIT_ASKPASS` answers git-over-HTTPS prompts (the push itself authenticated through it) but does not yield a usable token for the GitHub REST API, and it is not to be reverse-engineered. No PR could be opened and no checks can be watched from here. **No merge was attempted and `main` is unchanged.** A direct push to `main` would have bypassed the mandated PR/checks/review process and was not performed.
- **Exact next step:** open the PR from `feat/phase-7-contract-testing-lab` into `main` via the GitHub-web link printed by the push (`https://github.com/thisishamza/qa-practice-lab/pull/new/feat/phase-7-contract-testing-lab`) — or run `gh auth login` in a follow-up session and finish the PR/checks/merge there; then verify `main` locally, run `npm run check` and `npm run build`, and update this file with the PR number, merge commit and post-merge verification. (Fulfilled 2026-11-17 — see the next entry.)

### 2026-11-17 — Phase 7 merge complete: PR #11 merged (`e21108a`); post-merge checks green; documentation finalized

- **Merge:** **PR #11** — https://github.com/thisishamza/qa-practice-lab/pull/11 ("Complete Phase 7 Contract Testing"; base `main`, head `feat/phase-7-contract-testing-lab` @ `04a6013` — the expected reviewed head). GitHub API: `state: closed`, `merged: true`, `merged_at` 2026-11-17T09:22:20Z, `merge_commit_sha` `e21108aab833e73f4ac21e5f9783e348f4f8b99d`. Merge commit **`e21108a`** ("Merge pull request #11 from thisishamza/feat/phase-7-contract-testing-lab"), parents `eeded31` (previous `main`) + `04a6013`; repository `merge_method: merge` convention preserved. Local `main` fast-forwarded and verified: `main == origin/main == e21108a`; working tree clean before and after verification. The feature and backup branches were preserved (`feat/phase-7-contract-testing-lab` @ `04a6013`, `backup/unpublished-phase6-7-docs` @ `a6c5c2a`).
- **Merged-source verification (all PASS):** `git diff 04a6013..main` → **empty** (merged tree identical to the reviewed branch head). `git diff 8000b77..main --stat` → **documentation-only** (`AGENTS.md`, `PROJECT_STATE.md`, `README.md`, `docs/phase-7-exit-audit.md`; +391/−45). **Application code (`src/`, `public/`, `db/`, `functions/`, `package.json`, `wrangler.jsonc`) is byte-identical to the deployed release source `8000b77`.** Commits merged since Phase 6 (`eeded31`): exactly the seven reviewed branch commits (`14e6a03`, `5c1ca0f`, `95e9a2f`, `43a7d3e`, `8000b77`, `370ad89`, `04a6013`) plus the merge commit `e21108a` — no unexpected commits or application changes were introduced after review. `db/migrations/0013_contract_lab_schema.sql` remains ordered after `0012` (13 migrations, `0013` present).
- **Post-merge verification:** `npm run check` → ESLint ✓, typecheck ×3 ✓, **1417/1417 tests (70 files)** (Duration 3.29s). `npm run build` → clean; entry `index-KeIJVV6-.js` (417.79 kB / gzip 127.74 kB) — identical filename/size to the entry deployed in production.
- **Production/D1 verification (strictly read-only; nothing applied, migrated or deployed):** `GET /api/health` → `{"status":"ok","service":"qa-practice-lab","version":"0.2.0","database":"ok","schemaVersion":"13"}`. Remote D1 (read-only `SELECT`): `schema_version` = **13**; `d1_migrations` count **13**; `0013_contract_lab_schema.sql` present. Pages deployment list: Production **`47680bf9-7290-4c8a-a5c9-25490dff7fc4`** (branch `main`, source `8000b77`) — unchanged; previous production deployment `2c32a721…` (Phase 6, `eeded31`) and the Preview deployment `2b6b09b5…` (branch `HEAD`, source `8000b77`) both unchanged. **The Phase 7 production release remains authoritative; no redeploy occurred.**
- **Documentation:** `PROJECT_STATE.md`, `README.md`, `AGENTS.md` current-status lines updated to record the merge (PR #11, `e21108a`); `docs/phase-7-exit-audit.md` gained a brief merge addendum pointer (historical release record preserved verbatim). Historical sections and audit entries were not rewritten.
- **Phase 7 is fully integrated into git `main`.** Production remains the 2026-11-17 Phase 7 release (deployment `47680bf9-7290-4c8a-a5c9-25490dff7fc4`, source `8000b77`, `schema_version` 13, migration `0013` already applied). **Phase 8 is not started.** Next exact milestone: **Phase 8 planning** (no implementation without explicit maintainer instruction).
- **Accepted Phase 7 deviations / known limitations (unchanged, carried forward):** D-P7-8 ACCEPT — validator absent from the eager entry (+≈5 KB gzip, wiring only; criterion 29 PARTIAL, waived). F-C7 ACCEPT WITH DISCLOSURE — regex execution cost is an accepted residual risk (256-char cap bounds size, not cost; no possessive quantifiers in JS RegExp; Pages Functions CPU limit is the server mitigation; the ReDoS-shaped fixture was never implemented — recorded, not claimed). D-P7-1 ACCEPT — 60/65 consumer-rubric caps. Firefox/WebKit remain untested (Chrome over CDP only). Production continues to serve the 2026-11-17 release; any future release requires a separately approved deploy step.

## 12. Phase 3 — commerce practice application (implementation-complete, merged and deployed to production)

Phase 3 is implementation-complete and was merged to `main` (PR #4); the working branch was
`feat/phase-3-commerce-practice`. The full plan — milestone breakdown with scope/dependencies/acceptance/testing/risks,
the bug-hunt engine architecture, the API surface, scenario sketch and free-tier impact — lives in
**`docs/phase-3-commerce-practice-plan.md`**. The exit audit is **`docs/phase-3-exit-audit.md`**.
Phase 3 was merged to `main` (PR #4) and **deployed to production on 2026-11-16** (https://qa-practice-lab.pages.dev); see §11 for the deployment record.
Status summary:

### Architecture decisions (Phase 3)

- One original fictional store — **Meridian Outfitters**, outdoor & home goods, synthetic data only.
- Modular services inside the existing Pages Functions/Hono app under `/api/v1/...`; no separate
  Workers yet. D1 remains an implementation detail; no learner-facing SQL surface ever.
- Money is integer cents (`price_cents`); currency constant `USD` (`src/shared/commerce.ts`).
- Integer PKs internally; URL-facing lookups use stable lowercase-hyphen `slug`.
- Catalogue rows are deactivated (`active = 0`), never deleted.
- Seed data lives inside migrations with explicit ids → `npm run db:migrate:local` is the single
  reproducible setup step. Deterministic, no wall-clock in seeds (`created_at` is a fixed constant).
- Shared contracts in `src/shared/commerce.ts`; API error envelope stays `{ error, message }`.
- Inventory is its own table (`inventory.product_id` PK/FK, `quantity >= 0`, per-product
  `low_stock_threshold`); stock status is derived in SQL as `in_stock | low_stock | out_of_stock`.
- Testing: server tests run against an in-memory SQLite (`node:sqlite`) that applies the **real**
  migration files — no hand-mocked SQL (`tests/helpers/fake-d1.ts`).

### Bug-hunt engine (implemented in P3-M7; full catalogue in P3-M8)

- **Clean mode** is the default: zero defect branches execute. **Bug-hunt mode** activates a
  hunt's fixed defect set; never anything else.
- Hunts and defects are **code, not data** (`src/server/hunts.ts`, `src/server/defects.ts` in M7) —
  learners cannot inject defects, SQL or expressions. No endpoint accepts defect ids; activation
  happens only via `POST /api/v1/practice/hunts/:huntId/start` with the server resolving the set.
- Anonymous `practice_sessions` (`mpl_session` httpOnly SameSite=Strict cookie, 7-day expiry,
  SHA-256-hashed token) isolate carts/orders/defect-state per learner session; read-path defects
  apply only to that session's responses; seeded catalogue is identical for everyone.
- Every defect is a single (minimal) code site branching on an `isDefectActive()` check with
  unit tests for both branches; deterministic — no randomness, no wall-clock ordering.
- Reset re-stamps the live session to clean mode non-destructively (cart/orders/customer
  binding kept; hunt state removed); sessions are swept lazily on contact and by the
  maintenance sweep (M9); no admin/teacher activation UI in Phase 3. Internal catalogue
  documents Expected vs Actual, repro and fix in
  `docs/bug-hunt-catalogue.md`. P3-M8 expanded the registry to **seven hunts, one defect each**
  (see the milestone table below) and wires each hunt to a runnable scenario.
- Hunt starts are capped at 20 per IP per UTC day since P3-M8, enforced exactly since P3-M9
  (atomic guarded increments — no overshoot); only a SHA-256 of the IP is stored
  (`hunt_start_caps`, one row per address, day-old rows pruned on write and by the sweep);
  `429 hunt_start_cap_reached` + `Retry-After`; resets and idempotent same-hunt re-starts are not
  capped; local development without a visible client IP is not capped.

### Milestone status

| Milestone | Title | Status |
|---|---|---|
| P3-M1 | Commerce domain foundation (schema, seed, read-only catalogue API) | **Done & verified 2026-11-15** (this branch, `0841783`) |
| P3-M2 | Storefront catalogue UI (`/shop`, filters, detail) | **Done & verified 2026-11-15** (this branch) |
| P3-M3 | Cart (session-keyed, server-side totals) | **Done & verified 2026-11-15** (this branch) |
| P3-M4 | Checkout & orders (simulated payments, transactional D1 placement, idempotency) | **Done & verified 2026-11-15** (this branch) |
| P3-M5 | Synthetic customers & auth simulation (roles, ownership) | **Done & verified 2026-11-15** (this branch) |
| P3-M6 | Inventory depth (stock re-check in order transaction, restock, cancellation) | **Done & verified 2026-11-15** (this branch) |
| P3-M7 | Bug-hunt engine v1 (sessions, registry, one proof defect) | **Done & verified 2026-11-15** (this branch) |
| P3-M8 | Bug-hunt defect set & scenario wiring (7 defects, launch panels, `?hunt=available`) | **Done & verified 2026-11-15** (this branch) |
| P3-M9 | Hardening, reset, Phase 3 exit audit | **Done & verified 2026-11-15** (this branch) |

P3-M1 detail: migration `db/migrations/0002_commerce_domain.sql` (tables `categories`, `products`,
`inventory`; `app_meta.schema_version` → `2`; 8 categories, 42 products of which 40 active,
42 inventory rows; 2 out-of-stock, 5 low-stock products); routes `GET /api/v1/products`
(`page`, `perPage` ≤ 48, `category`, `sort=newest|name|price_asc|price_desc`),
`GET /api/v1/products/:slug` (active only, 404 envelope otherwise), `GET /api/v1/categories`;
`/api/v1/*` inherits the global `no-store`/`nosniff` middleware; all parameters are bound, never
interpolated. 16 new tests in `tests/server/catalogue.test.ts`. Verified end-to-end against the
production build on a separate local port (8789) because 8788 was in use by another local
process; the user's servers were not touched.

P3-M2 detail: storefront UI on top of the M1 API — routes `/shop` (catalogue: 12-per-page grid,
URL-driven `?q=&category=&sort=&page=` with safe fallbacks, refresh/Back/Forward persistence)
and `/shop/products/:slug` (detail: price, stock status from the API, category deep link back
to the filtered catalogue, breadcrumb). `GET /api/v1/products` gained an optional `q` parameter
(case-insensitive match on name/description/category name; LIKE wildcards escaped; bound
parameters only) — the only API change; 7 new search tests (23/23 in `catalogue.test.ts`).
Loading/empty/error/out-of-range/not-found states are all implemented and verified in both
themes at 375/768/1024/1440 via a Playwright/Chrome probe (70/70 checks, production build on
port 8789). 41 new tests total (98/98 suite green); `npm run check` and `npm run build` clean;
no new runtime dependencies. One icon added to the inline SVG set (`shop`, shopping bag); no
icon package. `tsconfig` split adjusted so `tests/shop/views.test.tsx` type-checks under the
app project (JSX + DOM lib) and is excluded from the functions project; vitest glob widened
to `.tsx`.

P3-M3 detail: session cart on top of the M1/M2 stack — migration `0003_cart.sql` (`practice_sessions`,
`carts`, `cart_items`; `schema_version` → `3`; token stored only as a SHA-256 hash; 7-day expiry;
`CHECK 0 < quantity <= 99`). Server: `src/server/session.ts` (token generation/hash, resolve,
lazy mint on first mutation, never on reads) and `src/server/cart.ts` (`GET /api/v1/cart`,
`POST /api/v1/cart/items`, `PATCH`/`DELETE /api/v1/cart/items/:id`, `DELETE /api/v1/cart`).
Every cart query is session-scoped — there is no code path that reads a cart by anything other
than the caller's cookie-resolved session; line ids from other sessions return 404. Prices,
stock and totals are recomputed from `products`/`inventory` on every response (integer cents;
`totalCents == subtotalCents` until M4 adds shipping); client-supplied price/total fields are
ignored by construction; stock-guarded upsert/update reject oversells (`422 insufficient_stock`);
out-of-stock adds get `422 out_of_stock`; unknown/inactive products get the shared `404 not_found`
envelope; failed adds never mint a session. Lines whose product is deactivated or drops below
line quantity stay in the cart flagged `available: false` / `exceedsStock: true` and set
`hasUnavailableItems` — never silently dropped or repriced. Frontend: `CartProvider` context
(`src/features/cart/`) on top of a fetch client; top-bar cart entry point with item-count badge;
Add-to-cart on product cards and the detail page (quantity stepper, disabled when out of stock);
`/cart` route with loading/empty/error/ready states, per-line steppers with Enter-to-commit,
stock-ceiling +/- disable logic, removal, clear-cart, and honest checkout-not-implemented copy.
155/155 tests green (`tests/server/cart.test.ts` 35 tests incl. cross-session IDOR probes,
tampering, expiry, batch-rollback; `tests/shop/cart-api.test.ts`; `tests/shop/cart-views.test.tsx`);
Playwright/Chrome probe **61/61** against the production build on port 8791 (refresh persistence,
two-browser-context isolation, cookie attributes in the browser jar, all 4 widths × light/dark
no overflow, one h1). No new runtime dependencies; one inline icon added (`cart`).

P3-M3 focus (from the brief): cart at `/cart` rather than the plan's sketched `/shop/cart`;
`practice_sessions` created now (M7 will extend it) rather than deferring all session state to M7.
Storefront-wide caveats from M2 still apply — no product photography/icon package; `sort=newest`
is `id DESC` because seeded `created_at` is a constant; the API has no `SKU` field — the detail
page shows the slug as “Catalogue code”; storefront search is LIKE-based (fine at 42 products);
SSR string-markup tests assert rendering, browser probes cover interaction and are not committed;
`npm run check` passes but the Node 26 / `node:sqlite` harness is the only database test path.

Known limitations (recorded at P3-M4; superseded where marked): customer auth/bug-hunt unimplemented at that time
(P3-M5 has since shipped; bug-hunt is P3-M7+); checkout has no
shipping/discounts/tax (total == subtotal); ~~expired sessions/carts are not swept yet~~
(closed in P3-M9 by the maintenance sweep + lazy deletion); stock checks are per-request reads + guarded writes, not a reservation system (M6 owns the
transactional depth); ~~per-request rate limits are deferred to M9~~ (closed in P3-M9); quantity cap is 99/line;
interaction-level cart testing beyond the SSR markup tests + Playwright probe is not automated
(no DOM-test runner installed yet); `practice_sessions` lacks `mode`/`hunt_id` until M7 (shipped).

P3-M4 detail: atomic checkout & orders on top of M1–M3 — migration `0004_orders.sql`
(`orders`, `order_items` nullable `product_id` with `ON DELETE SET NULL` for snapshot survival;
`checkout_idempotency` PRIMARY KEY `(session_id, idempotency_key)`; `schema_version` → `4`).
Server `src/server/checkout.ts`: `GET /api/v1/checkout` (summary + `checkoutable`),
`POST /api/v1/checkout` (validation + fingerprinted idempotency pre-check before the empty-cart
rejection, then either a single all-or-nothing D1 `batch()` — order + item snapshots +
`inventory.quantity >= 0`-CHECK-guarded decrements + cart clear + idempotency record — or a single
idempotency-record insert for `declined`), `GET /api/v1/orders` (≤50, newest first),
`GET /api/v1/orders/:reference` (opaque `ORD-` + 16 hex; unknown/foreign → identical 404).
Client fingerprint = SHA-256 of validated details + payment outcome (excludes cart contents —
legitimate retry-after-success must replay); same key + different payload → 409; concurrent
twins resolve via the PRIMARY KEY.
Frontend: `/checkout` (validated form, error summary with
field links, Approved/Declined simulation radios, duplicate-submit guard, cart badge refresh
on success) and `/orders/:reference` (confirmation, snapshot items, honest “not a real payment”
wording). 212/212 tests green; live probe against the production build incl. a live idempotency
replay after cart-emptying. Known gaps: no rate limits (M9); no order-history UI (API only);
orders cascade-delete with expired sessions; no checkout reservation system (M6 owns depth).

Known limitations: bug-hunt engine still unimplemented (P3-M7+); the cart and checkout have no
shipping/discounts/tax (total == subtotal); expired sessions/carts/orders/customer sessions are
not swept yet (M9); stock checks are per-request reads + guarded writes in one batch, not a
reservation system (M6 owns the transactional depth); per-request rate limits deferred to M9;
quantity cap is 99/line; interaction-level testing beyond SSR markup tests + Playwright probe is
not automated; `practice_sessions` lacks `mode`/`hunt_id` until M7.

P3-M5 detail: synthetic customer auth & ownership on top of M1–M4 — migration
`0005_customers.sql` (`customers` with PBKDF2 digests + fixed salts, RFC 2606 example domains;
`customer_sessions` bound to `practice_sessions`; `orders.customer_id` nullable → explicit,
transactional adoption at placement only). Server `src/server/customer.ts` (token generation,
SHA-256 hashing, practice-session binding check, suspended handling, shared guard
`requireActiveCustomer`) and `src/server/auth.ts` (`/api/v1/auth/accounts|login|logout|me`,
`/api/v1/account`, `/api/v1/account/orders[/:reference]`). Frontend: `AuthProvider` + top-bar
account indicator + `/login` (fictional demo-account directory), `/account` (profile / guest /
suspended states), `/account/orders` (history), `/account/orders/:reference` (reuses
`OrderConfirmationView`). Anti-enumeration login (identical 401, dummy-digest verify), token
rotation on sign-in, HttpOnly `mpl_customer` cookie (8 h). 239/239 tests green; live probe
**51/51** against the production build (port 8791). Known gaps: no login rate limit (M9); no
account registration/recovery/MFA (out of scope); staff role seeded but unused by endpoints (M6);
no checkout prefill from profile; credentials documented in README only (never in the UI); the
plan's sketched 403-for-wrong-owner was refined to 404 (existence concealed) — documented in
README and the plan.

P3-M6 detail: inventory depth on top of M1–M5 — migration `0006_inventory_depth.sql`
(`inventory_adjustments` immutable audit rows + `order_cancellations` exactly-once marker,
additive only; `schema_version` → `6`; nothing rewrites `orders.status`). Server:
`src/server/staff.ts` (`requireStaff`, shared 401/403 guard), `src/server/inventory.ts`
(`GET /api/v1/admin/inventory` staff view; `PATCH /api/v1/admin/inventory/:productId` guarded
UPDATE + `changes() = 1` audit insert in one batch), `src/server/checkout.ts` gained
`POST /api/v1/orders/:reference/cancel` (PK marker → exactly-once stock restore + audit rows;
401/403/404 policy identical to order reads) and read-time derived `status: 'cancelled'` +
`cancelledAt` on detail/history/account history. Checkout decrement unchanged: placement-time
approval, all-or-nothing batch, CHECK-guarded — a race for the last unit yields one 201 + one
422 (test-proven). NO reservation framework (documented). Frontend: `/admin/inventory` (staff
view + restock tool), staff-only nav entries, inline cancel panel on both confirmation pages.
263/263 tests green (+24); production build clean; Playwright/Chrome probe **30/30** on the
production build (port 8791). Known gaps: no rate limits (M9); restock-only adjustments (no
removal path); `order_cancellations` not swept (M9); staff list unpaginated (~42 rows).

P3-M7 detail: additive migration `db/migrations/0007_bug_hunt.sql` (`practice_sessions.mode`
CHECK clean|bug_hunt default 'clean', `hunt_id` nullable, `schema_version` → `7`); registries are
code (`src/server/hunts.ts` — one hunt `hunt-catalogue-001`; `src/server/defects.ts` — defect
`CATALOGUE-001` + `isDefectActive(c, defectId)` resolved per request from the caller's session
row; clean/expired/unknown-hunt sessions resolve to false). Endpoints
`GET /api/v1/practice/session`, `POST /api/v1/practice/hunts/:huntId/start` (no body; live session
re-stamps in place, cart/orders kept; unknown hunt → 404 `hunt_not_found`), `POST
/api/v1/practice/session/reset` (non-destructive re-stamp; cart/orders/sign-in kept). One code
site: the `q` predicate in `GET /api/v1/products` (description facet dropped for hunt sessions).
Frontend: `ModeBanner` in the app shell (role=status, Clean green / Bug-hunt amber + reset) and a
Bug-hunt mode section on `/practice` (`HuntPanel`; start/reset with loading/success/error states).
294/294 tests green (+24 server, +7 client; schema_version assertions 6→7); production build clean;
Playwright/Chrome probe **40/40** against the production build on port 8791 (two isolated contexts:
hunt-vs-clean search results, isolation, reload persistence, cart in hunt mode, reset round-trips,
themes × 375/768/1024/1440, reduced-motion). Local D1 migrated to 0007.

P3-M8 detail: additive migration `db/migrations/0008_hunt_start_caps.sql` (`hunt_start_caps`: one
SHA-256-hashed row per IP, UTC day counter, `schema_version` → `8`); hunt registry carries a
learner-safe `scenarioId` and now lists **seven hunts, one defect each** — `hunt-catalogue-001` →
`CATALOGUE-001` (description facet, shipped in M7), `hunt-catalogue-002` → `CATALOGUE-002` (category
filter dropped; clean 5 vs hunt 40 climbing), `hunt-cart-001` → `CART-001` (upsert replaces instead
of accumulating; both branches stock-guarded), `hunt-inventory-001` → `INVENTORY-001`
(`blockingProblems` boundary off-by-one; exact-stock orders 422'd), `hunt-pricing-001` →
`PRICING-001` (stored `order_items.line_total_cents` = unit price, not × quantity; summary/order
totals stay correct), `hunt-checkout-001` → `CHECKOUT-001` (`NAME_PATTERN` check skipped; other
fields enforced), `hunt-authz-001` → `AUTHZ-001` (ownership predicate dropped from the account
order-detail lookup; unknown references still 404). One code site per defect; activation resolved
per request from the caller's session row. New `GET /api/v1/practice/hunts` (learner-safe list,
`{ data: [{ id, title, summary, scenarioId }] }`, no cookie required); hunt starts softly capped
at **20/IP/UTC day** (resets and idempotent same-hunt re-starts exempt; `429 hunt_start_cap_reached`
+ `Retry-After`; hashed IP only; skipped locally when no client IP is visible). Seven scenarios
wired (three promoted/rewritten, four new): `manual-shop-search`, `api-catalogue-filters`,
`manual-cart-add-quantity`, `api-checkout-exact-stock`, `manual-cart-totals`,
`manual-address-edge-cases`, `security-object-access` — all `ready`/`runnable`, bidirectional
`huntId ↔ scenarioId` verified by `tests/data/content.test.ts`. Scenario pages carry a
`HuntLaunchPanel` (start/reset in place); `/practice` lists all seven hunts (`HuntPanel` rebuilt to
the registry, start/switch/reset, links to the wired scenarios) with a local markdown bug-report
export (`BugReportExport`, browser-only download, no server storage/scoring). Catalogue: wired
cards show a **Bug-hunt exercise** badge, `/scenarios?hunt=available` deep-links the seven, status
filter includes `Ready`, the `PracticeSessionResponse.hunt` now carries optional `scenarioId`.
Content: `tests/data/content.test.ts` rewritten for the two-tier catalogue rule (unwired stay
non-runnable; wired must be ready/bug-hunt/resolvable in the registry). Tests: `hunt-set.test.ts`
(+28: per-defect both branches, envelope shapes, two-learner-different-hunts isolation, reset
restores clean for every defect, forged client input ignored for every hunt, per-IP cap
behaviour incl. idempotent-restart exemption, day rollover, no-IP skip; schema_version assertions
bumped 7→8); `tests/practice/api.test.ts` (+3), `tests/lib/catalog.test.ts` (+3 hunt filter).
**329/329 tests green** (was 294). `npm run build` clean (JS **477.54 kB** / gzip 139.01 kB vs
466.40/136.42 at M7; CSS **76.55 kB** / gzip 14.36 kB; no new runtime dependencies). Browser probe
(Playwright/Chrome vs production build, port 8791): **60/60 checks pass** — two isolated contexts:
all seven defects verified defective-in-hunt/clean-outside, reset restores per defect, catalogue
discovery (7 wired cards, badge, `?hunt=available`, `Ready` filter), scenario launch panel and
banner flips, themes × 375/768/1024/1440 (zero overflow, one h1), reduced-motion, Tab reachability,
bug-report markdown download, zero unexpected console errors. Local D1 migrated to 0008.

Next recommended milestone: **none — Phase 3 is implementation-complete and exit-audited**
(`docs/phase-3-exit-audit.md`). Deployment (Cloudflare) and merging to `main` are user
decisions; Phase 4 requires explicit instruction.

## 13. Resume prompt

Paste this into the next OpenCode/ChatGPT session after placing this file at the repository root:

> Read `PROJECT_STATE.md` and `AGENTS.md` first. Inspect the repository and reconcile the files with actual code and tests. Phase 5 is **released to production** (PR #8, `3ecfb41`; D1 `qa-practice-lab-db`, `schema_version` **11**; https://qa-practice-lab.pages.dev). **Phase 6 — Database & SQL Testing Lab — is merged to `main` and RELEASED TO PRODUCTION (2026-11-17):** M1 merged via PR #9 (`94cc7fa`); M2 merged via PR #10 (merge commit `eeded31fd9fe5cd20789e037ffabbf5811412945`). Migration `0012_sql_lab_schema.sql` was applied to production D1 after a verified pre-migration export (`/tmp/opencode/qa-practice-lab-db-pre-0012.sql`), production `schema_version` is **12**, and the merged `main` (source `eeded31`) was deployed to Cloudflare Pages — deployment `2c32a721-8374-46af-8a20-e560839f88b1` (alias https://qa-practice-lab.pages.dev); production acceptance passed. 36 exercises, 13 SQL-QA scenario tags, eight `hunt-db-001…008` database bug hunts, 1106/1106 tests. **Phase 7 — Contract Testing Lab — is RELEASED TO PRODUCTION (2026-11-17, deployment `47680bf9-7290-4c8a-a5c9-25490dff7fc4`, source `8000b77`; production `schema_version` **13**, migration `0013_contract_lab_schema.sql` applied after a verified pre-migration export) AND MERGED INTO `main` via PR #11 (https://github.com/thisishamza/qa-practice-lab/pull/11, merge commit `e21108aab833e73f4ac21e5f9783e348f4f8b99d`, 2026-11-17).** The merged application code is byte-identical to the deployed release source (`git diff 8000b77..main` is documentation-only); merged tree identical to the reviewed head `04a6013`; post-merge `npm run check` green (lint, typecheck ×3, **1417/1417** tests, 70 files) and `npm run build` clean (entry `index-KeIJVV6-.js`, 417.79 kB / gzip 127.74 kB). Production was NOT redeployed at merge — the existing Phase 7 deployment remains authoritative; read-only verification on 2026-11-17 confirmed `/api/health` → `schemaVersion "13"`, D1 `schema_version` = 13 with `0013` present, and the production deployment list unchanged. 24 exercises, 7 contract bug hunts, four new endpoints → 42 operations (OpenAPI `info.version` 1.2.0), 1417/1417 tests. The backup branch `backup/unpublished-phase6-7-docs` (tip `a6c5c2a`) must NOT be deleted, pushed or merged. **Phase 8 is not started.** The next milestone is **Phase 8 planning** — no implementation without explicit maintainer instruction. Full context is in §11 (2026-11-17 release and merge entries), §15, §16, `docs/phase-7-exit-audit.md` and `docs/phase-7-contract-testing-plan.md`.

## 14. Phase 4 — Learning & Bug-Hunt Intelligence (P4-M1 + P4-M2 + P4-M3 implemented, verified, reviewed, merged (PR #5) and deployed to production 2026-11-16)

Status as of 2026-11-16: **the Phase 4 plan exists — `docs/phase-4-learning-intelligence-plan.md` —
and P4-M1 WP1 (scenario curriculum enrichment) is implemented, reviewed, verified and committed as
the branch baseline (`feat: complete phase 4 curriculum foundation`, `5210ebb`, 2026-11-16 —
it succeeds `30d34241ba39424a4356c58eec8f566aa0ddb3d5`) — WP1: 358 tests green. **P4-M1 WP2 is
implemented, reviewed, verified and committed on the branch** (`feat: add phase 4 attempt and
report persistence`, `968d144`, 2026-11-16 — the
WP2 implementation review/commit details are in §11): migration
`db/migrations/0010_hunt_attempts.sql` (`schema_version` → 10), `src/server/attempts.ts` +
`src/server/reports.ts` (+ `src/shared/learning.ts`), hunt-start attempt creation (idempotent),
`report:<iphash>` 30/min scoped limit — **393 tests green**, `npm run check` clean, production
build passes, local D1 on schema 10. **P4-M1 WP3 is implemented, reviewed, verified and committed
on the branch** (`feat: evaluate phase 4 bug reports`, 2026-11-16 — exact hash via `git log`; review
details in §11): `src/server/reportQuality.ts` (pure deterministic §6.4 evaluator, 53 unit tests),
synchronous evaluation inside the POST report path in the same all-or-nothing D1 batch —
`quality_score`/`feedback` persisted, `best_quality_score` running maximum in SQL, `discovered`
sticky in SQL — **459 tests green**, `npm run check` clean, production build passes, **no
migration** (0010 carries the columns; `schema_version` stays 10), local D1 verified on schema 10.
Nothing has been pushed, merged or deployed; production D1 remains `schema_version` 9 — migration
0010 is applied only to the local D1.**
P4-M3 WP1 was implemented, verified and committed on the branch on 2026-11-16 (see the WP1 entry below and §11); P4-M3 WP2 followed on the same day (see the WP2 entry below and §11); **P4-M3 WP3 (Phase 4 exit audit & release) is complete (2026-11-16) — `docs/phase-4-exit-audit.md` records the audit and the release addendum; **Phase 4 is released (merged via PR #5, deployed and verified in production on 2026-11-16)****. See §11 and the audit document.

**2026-11-16 — milestone consolidation (planning only):** Phase 4 was consolidated from eight
milestones (P4-M1…P4-M8) to **exactly three** (P4-M1 → P4-M2 → P4-M3). This was a restructuring,
not a scope reduction — every original feature, requirement, security rule, acceptance criterion
and intended outcome was mapped into one of the three and nothing was removed. The consolidation
map lives in the plan (§6.1).

### Plan contents (what was decided)

- **Re-scope:** Phase 4 is now Learning & Bug-Hunt Intelligence. The former Phase 4 placeholder
  ("API & identity lab") is deferred, not cancelled; the suggested renumbering (API & identity lab
  → Phase 5) needs maintainer confirmation — the §9 roadmap table intentionally keeps old
  numbering until then.
- **Milestones (exactly three):** **P4-M1 — Learning Foundation, Attempts & Evaluation**
  (combines original P4-M1 scenario curriculum enrichment · original P4-M2 attempts & bug-report
  persistence — additive migration `0010_hunt_attempts.sql`: `hunt_attempts` + `bug_reports`,
  `schema_version` → 10 · original P4-M3 deterministic report evaluator — 100-point transparent
  rubric, no AI) · **P4-M2 — Complete Bug-Hunt Learning Experience** (combines original P4-M4
  progressive hints — 3-level ladder, `hint_mask` idempotent — + gated reveal, locked until
  submitted or an explicit confirmed give-up · original P4-M5 structured bug-report form /
  evaluation feedback UI · original P4-M6 hint/reveal UI + attempt status) · **P4-M3 — Progress,
  Scoring & Phase 4 Release** (combines original P4-M7 real `/progress` aggregate endpoint ·
  original P4-M8 scoring transparency + recommended completion path + Phase 4 exit audit —
  `docs/phase-4-exit-audit.md`).
- **Ordering:** strictly P4-M1 → P4-M2 → P4-M3; each milestone is independently reviewable and
  testable and organizes its work into internal work packages (WP1→WP3, not additional
  milestones). Old minimum viable Phase 4 (P4-M1…P4-M6) maps to P4-M1 + P4-M2; full scope
  (P4-M1…P4-M8) maps to P4-M1 + P4-M2 + P4-M3.
- **Key decisions:** completion = submitted report; "discovered" = sticky finding-check pass;
  best score kept; free resubmission; hints disclosed, never subtracted; no speed/streaks/
  cross-learner comparison; guest progress stays session-scoped-ephemeral (synthetic auth has no
  cross-session identity); attempts/reports cascade with the practice session (orders precedent);
  reveal content lives in a compiled server registry and is served only after unlock; no defect
  ids in any client payload; report submissions carry a scoped `report:<iphash>` 30/min limit.
- **Deferred (plan §12):** AI-assisted feedback (never a runtime dependency), real accounts /
  cross-device progress, cohorts/leaderboards, expanded defect library, enforced learning paths,
  report-triage simulation.
- **Planning decisions — all resolved on 2026-11-16 (plan §14):** (1) finding-check term groups
  are curated, server-side, normalized and synonym-tolerant; never exposed before reveal
  authorization; unrelated keywords cannot award `finding`/`discovered`; (2) severity is exactly
  **Critical|High|Medium|Low** (impact-based); (3) priority is separate: **P1 — Urgent · P2 — High
  · P3 — Normal · P4 — Low**; severity ≠ priority, never cross-derived; (4) guest progress is
  temporary, tied to the anonymous practice session, expires with it, never transfers to a
  signed-in account; (5) deployment keeps the manual Cloudflare workflow — no new products/cron/
  queue/paid services; verification + rollback documented in plan §7.5 and §13 release criteria;
  Phase 4 is not deployed during implementation. **Roadmap renumbering explicitly not approved** —
  Phases 5–10 keep their numbering; the API & Identity Lab stays deferred.
- **Implementation branch:** `feat/phase-4-learning-intelligence` (created 2026-11-16 from
  `main` @ `30d34241ba39424a4356c58eec8f566aa0ddb3d5` with the uncommitted planning docs carried
  over; WP1 + planning docs committed on it as the branch baseline, and WP2 reviewed/reconciled
  and committed on 2026-11-16 — see §11). Nothing has been pushed, merged or deployed.

**2026-11-16 — P4-M2 WP2 implemented on the branch (see §11):** the structured
bug-report experience renders on both wired hunt panels (`/practice` `HuntPanel` and the
scenario-detail `HuntLaunchPanel`) while a hunt is active for the browser session —
`src/features/practice/BugReportForm.tsx` (labelled fields, explicit
`(required)`/`(optional)` markers, blur inline validation, in-flight duplicate guard,
text preserved on failure), `ReportErrorSummary.tsx` (focus-targeted linked summary;
entries name their field), `ReportEvaluationView.tsx` (the server §6.4 evaluation
verbatim — score, verdict band, ten-check checklist, report-quality vs.
finding-the-defect explainer) and `src/lib/reportForm.ts` (pure validation,
framework-free submission controller with injected transport, markdown download builder,
leak-safe escaping and filename). `BugReportExport.tsx` was removed. Server APIs
unchanged; no migration. 546/546 tests green; browser probe 32/32 (both themes ×
375/768/1024/1440, download verified, failure preserves text, zero console errors).
**Committed on the branch** (`feat: add structured bug report evaluation UI`, exact
hash via `git log`; see §11). Nothing pushed, merged, PR'd or deployed.

**2026-11-16 — P4-M1 WP1 implemented on the branch (see §11):** new shared module
`src/shared/huntCurriculum.ts` (learner-safe per-hunt curriculum: `skillArea`, `difficulty`,
`conceptsPracticed`, `expectedOutcomes`, `investigationFocus`, `reportFocus`); `HuntSummary` gains
optional `curriculum` (additive; served by `GET /api/v1/practice/hunts`, `POST .../start`,
`GET /api/v1/practice/session`); the seven wired scenarios carry the curriculum via
`src/data/scenarios.ts` / `Scenario.curriculum`; scenario detail renders new sections;
`/practice` gains the static "Recommended path"; `recommendedHuntScenarioIds` exported; tests
extended (+14; 358 green). **Deviation from the plan's "WP1: zero API change" wording — deliberate,
per the WP1 task instruction; additive and compatible.** Difficulty mirrored, no defect ids or
evaluator internals in any payload or curriculum string (asserted by test).

**2026-11-16 — P4-M1 WP2 implemented on the branch (see §11):** migration
`db/migrations/0010_hunt_attempts.sql` (additive; `schema_version` → 10; `hunt_attempts` +
`bug_reports`; partial unique index enforcing one live attempt per (session, hunt));
`src/server/attempts.ts` (lifecycle, `ensureLiveAttempt`, idempotent hunt-start creation,
`GET …/attempt`, `GET /practice/attempts` bounded ≤50); `src/server/reports.ts` (validated
`POST …/report`; enum/length/control-character checks; guest vs signed-in `customer_id` stamp at
submit; report insert + attempt stamp in one all-or-nothing D1 batch); `report:<iphash>` 30/min
scoped limit in `rateLimit.ts` applied before body parsing; maintenance sweep unchanged
(attempts cascade with the session); **+35 tests (393 green)**, `npm run check` clean,
`npm run build` passes, local D1 verified on schema 10. WP2 stores placeholder
`quality_score=0`/empty feedback — **WP3 replaces the placeholder with the real evaluator in the
same request path.** **Update (review turn, same day): WP2 was reviewed, reconciled and
committed as `feat: add phase 4 attempt and report persistence`; it was never merged, pushed or
deployed.**

**2026-11-16 — P4-M1 WP3 implemented on the branch (see §11):** `src/server/reportQuality.ts`
(the pure deterministic §6.4 evaluator: ten checks / 100 points, verdict bands
≥80 `solid` · 50–79 `needs-work` · <50 `incomplete`, no AI/network/clock/randomness/hint
penalties; curated per-hunt finding-check term groups matched after one shared normalization
pipeline with token boundaries and synonym tolerance; finding evidence confined to title + steps +
expected + actual); wired synchronously into `POST …/report` in the same all-or-nothing D1 batch —
persisted `quality_score`/`feedback`, `hunt_attempts.best_quality_score` as running maximum in
SQL, sticky `discovered` in SQL, revealed attempts stay revealed; client-supplied evaluator fields
ignored; `201 { attempt, report, evaluation }`. Unit suite `tests/server/report-quality.test.ts`
(**53 tests**), `tests/server/attempts.test.ts` extended with a WP3 integration block
(**48 tests**; total **459 green**); `npm run check` clean; `npm run build` passes; client bundle
verified to contain zero defect ids and zero evaluator internals; **no migration** — the WP2
placeholders (`quality_score=0`, empty feedback) are **removed**. **Update (this turn): WP3
reviewed, reconciled and committed as `feat: evaluate phase 4 bug reports`; never merged, pushed
or deployed.**

**2026-11-16 — P4-M2 WP1 implemented on the branch (see §11):** two server-only compiled
registries — `src/server/hints.ts` (`HINTS`, exactly seven runnable hunts × three levels:
Orient → Focus → Narrow; investigation guidance, never the fault; no defect ids, internal
titles, SQL or code identifiers) and `src/server/reveals.ts` (`REVEALS`, seven hunts;
learner-safe `expected`/`actual`/`rootCause`/`reproduction`/`verification`/`concepts`/
`commonMisconceptions`; behaviour-level prose only) — plus `src/server/learning.ts`
(routes mounted under `/v1`): `POST …/hints` (strict `{level:1|2|3}`; server-enforced
ladder ordering through the attempt's `hint_mask` — level N requires N−1, `409
hint_level_locked` otherwise; re-requests idempotent; single guarded atomic bit-set;
attempt-scoped, session-owned, masks never readable across sessions; hints never unlock
the reveal), `GET …/reveal` (`200` with `{ huntId, title, expected, actual, rootCause,
reproduction[], verification[], concepts[], commonMisconceptions[], attempt }` only when
the attempt is `submitted`/`revealed`; otherwise `403 reveal_locked`; no attempt minted
by the read), `POST …/reveal` (explicit confirmed give-up; `{ confirm: true }` required;
atomic `in_progress → revealed` with first-`revealed_at` preserved; submitted attempts
stay submitted; discovery untouched; idempotent). **No migration** — 0010's `hint_mask`,
`status='revealed'`, `revealed_at` carry WP1 unchanged. Report submission unlocks reveal
through the existing atomic batch transition (no report-endpoint changes; the report
response still carries no reveal content). **33 new tests** (`tests/server/hints-reveal.test.ts`);
**492 green** overall; `npm run check` clean; `npm run build` passes; client bundle verified
to contain zero hint/reveal strings. **Update (this turn): P4-M2 WP1 reviewed, reconciled
and committed as `feat: add phase 4 hint and reveal backend`; never merged, pushed or
deployed.** Nothing in WP1 renders; WP2 (report form) and WP3 (hint/reveal UI) are next, in a
fresh session, only on explicit maintainer instruction.

**2026-11-16 — P4-M2 WP3 implemented on the branch (see §11):** the learner-facing hint, reveal
and attempt-status surfaces on both wired hunt panels — `src/components/ui/Modal.tsx` (the
project's first shared accessible dialog primitive: `role="dialog"`, `aria-modal`, labelledby/
describedby wiring, focus moved in on open and trapped, Escape/backdrop cancel, focus restored
to the trigger), `src/features/practice/HintLadder.tsx` (three ordered `aria-expanded`/
`aria-controls` disclosures; sequential unlock via the server's `hint_mask`; previously unlocked
hints re-fetched on mount so refresh/session continuation restores the ladder; live
"N of 3 hints used" counter; single-flight duplicate guard; locked levels disabled and content-
free; learner-safe error mapping, no invented retry durations), `src/features/practice/
RevealPanel.tsx` (403 `reveal_locked` → zero-content locked callout; "Show the solution" opens a
WAI-modal confirm — cancel makes no request, confirm POSTs `{confirm:true}` in a single-flight
guarded path; revealed view distinguishes "give-up" from "report submitted" framing, never
awards discovery, and is never modified by report resubmission), `src/features/practice/
AttemptStatusChip.tsx` (card chips from the server attempt view: Not started / In progress /
Submitted · score / Solution viewed; discovery never inferred) — backed by pure
`src/lib/hintReveal.ts` + `src/lib/attemptStatus.ts` (WP2's `reportForm.ts` pattern) and new
typed clients (`fetchAttempt`, `requestHint`, `fetchReveal`, `giveUpAndReveal`). **One real bug
found and fixed during verification:** report submission did not unlock the reveal in-place (the
panel only fetched on mount) — fixed by `BugReportForm.onSubmitted` → a nonce both panels pass to
`RevealPanel` as `refreshToken`; verified in the browser probe. Both panels are keyed by hunt id,
and the duplicated "Found something?" note was deduped. **78 new tests** (`tests/lib/
hint-reveal.test.ts` incl. the client-source leak lint, `tests/lib/attempt-status.test.ts`,
`tests/practice/hint-reveal-ui.test.tsx`, API client extensions); **624/624 green**; `npm run
check` clean; `npm run build` passes; client bundle verified free of hint/reveal strings.
**Browser probe (Chrome over CDP) against the rebuilt production build: 68/68 checks pass** —
incl. server-enforced ladder skip (`409`), cancel-with-zero-requests assertion, refresh-restored
hints and reveal, give-up vs report-submission reveal framing, chips on `/practice` cards,
both themes × 4 widths with zero overflow, zero console errors. **Update (this turn): P4-M2 WP3
reviewed, reconciled and committed as `feat: add phase 4 hint and reveal UI`; never merged, pushed
or deployed. P4-M2 is complete.**

**2026-11-16 — P4-M3 WP1 implemented on the branch (see §11):** the progress aggregate endpoint `GET /api/v1/practice/progress` (`src/server/progress.ts`; owner-scoped to the caller's session rows plus, when signed in, the active customer binding's rows — `OR` on one table, so no double count and no cross-customer path; `persistence: session|customer`; per-wired-hunt entries in registry order with latest-attempt status, sticky discovery, best score, summed hints, attempt count and last-submitted timestamp; `recent` ≤ 10 newest submissions with score + verdict mapped from the persisted score through the §6.4 bands via the new `verdictForScore` helper; totals with pure status buckets (attempts = inProgress + submitted + revealed), `reports`, `discovered` (DISTINCT hunts; **revealed-status attempts confer no discovery** — a give-up-first attempt stays revealed even when a report is filed after it, while submit-then-reveal keeps its credit), `hintsUsed`, `bestScore` and integer `averageBestScore` over scored attempts only; empty payload when no live session; no ids, no evaluator internals, no defect ids — asserted by test) and the rewritten `/progress` page (loading/error/empty/populated states; guest-durability vs signed-in-attribution banners chosen from the server's `persistence` field; six stat tiles; discovery `ProgressBar`; the seven hunts as link rows with attempt-status chips + discovery tags; recent submissions with verdict tags; refresh + remount-refetch; all sample/demo markup removed). `src/lib/progressDates.ts` (pure timestamp formatters); `src/lib/attemptStatus.ts` and `src/lib/reportForm.ts` reused for chips and verdict tags (no duplicated logic). **662/662 tests green** (+38: `tests/server/progress.test.ts` 22 — ownership, isolation, attribution, customer deletion, idempotent starts/unlocks, bounded history, payload-marker leak lint, pure-aggregator units — and `tests/pages/progress-page.test.tsx` 16 SSR markup tests); `npm run check` clean; `npm run build` passes; client bundle clean of identifiers; **no migration**; production untouched. Browser probe on the rebuilt production build: empty → hunt start → report (score 100, discovered) → populated state; guest and signed-in banners verified; matrix 375/768/1024/1440 × light/dark with zero overflow and one h1; screenshots inspected both themes. **Committed on the branch as `feat: add phase 4 progress dashboard`; never merged, pushed or deployed.**

**2026-11-16 — P4-M3 WP2 implemented on the branch (see §11):** scoring transparency & the recommended completion path. **Canonical evaluation transparency** lives at `/about#evaluation` — a new shared learner-safe module `src/shared/evaluationRubric.ts` (the ten §6.4 checks with actual weights totalling 100, learner-friendly summaries, and the three verdict bands ≥80 `solid` · 50–79 `needs-work` · <50 `incomplete`) is the single source of truth: the server evaluator re-exports it as `RUBRIC_CHECKS`, and the new `src/features/evaluation/EvaluationTransparency.tsx` renders it for learners (checks, total, verdict bands, the explicit "a high report score does not automatically mean the defect was found" statement, behavioural — never term-level — explanation of discovery, hints/reveal honesty, synthetic-environment note). Wired scenario pages carry a "How your report is evaluated" block linking to `/about#evaluation`. **Recommended path** on `/practice`: the old static list upgraded — `getRecommendedPath()` derives the seven wired hunts in approved order from the existing curriculum registry (positions 1–7, difficulty, `skillArea`, "You will be able to:" from `expectedOutcomes[0]`, "Concepts practised: …" from `conceptsPracticed`); completion state comes from `GET /api/v1/practice/progress` via a shared `useProgress()` hook (extracted from the WP1 `ProgressPage`; route-remount refetch, retry/refresh, abort on unmount) and renders chips: Not started / In progress / Solution viewed / Completed (+ `Discovered` tag only when the sticky discovery flag is set, + `Best {score}` when scored). **Completion definition (documented interpretation): a hunt is completed when at least one bug report has been submitted against it — `lastSubmittedAt !== null` in the WP1 payload** ("Completion = a submitted report", sticky, score-independent, never reveal-conferred; discovery is separate and never inferred). Progress failure keeps the path usable — statuses hidden (never guessed) behind a `role="alert"` note with a "Try again" retry; loading shows a non-blocking `role="status"` note. `/about` gained the "How long your progress lasts" durability section (guest: anonymous, session-bound, seven-day TTL, never transferred; signed-in: attribution to the synthetic training customer at submission time, guest rows stay session-bound, no merge/migration, fictional demo accounts) and the "Learning and evaluation" section, and its outdated "exercises unimplemented / sample data / health check only" claims were corrected. `src/lib/recommendedPath.ts` (pure) and `useProgress` reuse the WP1 contracts; **no endpoints added, no scoring/evaluator/lifecycle/discovery behaviour changed, no migration** (`schema_version` stays 10; production untouched). **720/720 tests green** (+58); `npm run check` clean; `npm run build` passes; client bundle clean; **browser probe 32/32** (both themes × 375/768/1024/1440 across `/about`, `/practice`, `/scenarios/manual-cart-add-quantity`, `/progress` — zero overflow, one h1, valid heading hierarchy, focus-visible ring on Tab, zero console errors; element screenshots inspected both themes); `/about#evaluation` hash-scroll verified. **Committed on the branch as `feat: add phase 4 learning transparency`; never merged, pushed or deployed.**

### Exact next action

**Phase 4 is released (2026-11-16).** PR #5 merged (`ac53fd0` — current `main` @ the pre-commit baseline `369c00d` including the release documentation), migration 0010 applied to the production D1 (`schema_version` 10), the merged `main` is deployed to production (`https://qa-practice-lab.pages.dev`, deployment `0b1cd31b.qa-practice-lab.pages.dev`) and the production acceptance passed completely (health schemaVersion 10; full Phase 4 journey smoke 64/64; give-up grants no discovery; themes × 4 widths; leak scan clean — see §11). Phase 5 — API & Identity Testing Lab — is **complete** (`docs/phase-5-api-identity-plan.md`, written and approved 2026-11-16; exit audit `docs/phase-5-exit-audit.md`): exactly three milestones, **one complete milestone per focused OpenCode session** (no WP session boundaries; internal ordered checklists; checkpoint-and-report if context/credits run out). Approved decisions: tokens ship in P5-M2 (`0011_api_tokens.sql`); distinct `401 token_expired`; mint returns `201 Created`; separate API Reference and API Lab navigation entries; schema validation guide-only; `api-token-replay`/`api-mass-assignment` scenarios approved; roadmap renumbering NOT approved (proposed, not applied); **no deployment as part of implementation** — release is a separate, explicitly approved step. **Phase 5 is COMPLETE and RELEASED TO PRODUCTION on 2026-11-16: P5-M1 is merged (PR #6, `05f4870`), P5-M2 is merged (PR #7, merge commit `f7bf1c3`, 2026-11-16), and P5-M3 is merged (PR #8, merge commit `3ecfb41`, 2026-11-16).** The release was executed on explicit maintainer approval: production D1 backed up (`wrangler d1 export` → `/tmp/opencode/qa-practice-lab-db-pre-0011.sql`), migration `0011_api_tokens.sql` applied (`schema_version` 10 → 11), the merged `main` deployed to Cloudflare Pages (deployment `aaa0e2a6-2f13-47e1-91b5-cac38c4d2765`, source `3ecfb41`), and the production acceptance passed (Chrome over CDP; see §11 and `docs/phase-5-exit-audit.md` §14/§17) — **Phase 5 is live at https://qa-practice-lab.pages.dev**. The remaining maintainer actions are operational, not release work: the operator-invoked maintenance sweep cadence (at least weekly; daily in active classes); optional routine monitoring of D1 free-tier usage; and the deferred Hono/Pages deprecation revisit.

## 15. Phase 6 — Database & SQL Testing Lab

**Status:** M1 — SQL Engine, Playground & Datasets — is MERGED to `main` (PR #9, `94cc7fa`) and
verified post-merge (`npm run check` green; `npm run build` clean). M2 — Database Learning,
Testing & Bug Hunts — is **MERGED to `main` via PR #10 (merge commit `eeded31`, 2026-11-17)**:
36 exercises with 36/36 reference-solution passes through the real evaluator, 13
SQL-QA scenario wirings, eight `hunt-db-001…008` database bug hunts (server-only data deltas;
`kind: 'sql'`; no UI hunt-cap consumption), result-based server evaluation, progress
integration (`/progress` Database Testing section), migration `0012` (zero DDL), OpenAPI
extended to 38 operations (1.1.0). `npm run check` green — 1106/1106 tests; `npm run build`
clean; both themes × 4 widths verified in Chrome over CDP; integrated review passed all ten
release gates. `docs/phase-6-database-testing-plan.md` §19 records the implementation
decisions and deviations; the criterion-by-criterion audit (incl. the §13a integrated-review
addendum with the timeout verdict PASS) is `docs/phase-6-exit-audit.md`.

**DEPLOYED TO PRODUCTION (2026-11-17, explicit maintainer authorization):** production D1
migration `0012_sql_lab_schema.sql` applied after a verified pre-migration export
(`npx wrangler d1 export qa-practice-lab-db --remote` → `/tmp/opencode/qa-practice-lab-db-pre-0012.sql`,
41,408 bytes, `schema_version` 11 before the change); production D1 is now at
`schema_version` **12** (`d1_migrations` id 12; no pending migrations; table/data counts
verified intact read-only). The merged `main` (source `eeded31`) was deployed to Cloudflare
Pages — deployment **`2c32a721-8374-46af-8a20-e560839f88b1`**, Production branch `main`,
alias `https://qa-practice-lab.pages.dev`. Production acceptance passed: `/api/health` →
`schemaVersion: "12"`; `/openapi.json` → 1.1.0 / 34 paths / 38 operations; headless-Chrome
CDP probe **18/18** (hub + 36 exercises, playground seed/WASM/timeout-guard/reset, reference
solution 100/100 submitted, incorrect rejected, zero console errors); hint ladder (409 skip
enforcement, ordered unlocks) and gated reveal verified against production; auth boundaries
intact (wrong-password 401; admin 401). Bug-hunt mode deliberately NOT started on production;
both-themes × 4-widths visual regression not re-run (no CSS changes). No unrelated
Cloudflare resources, DNS, domains, secrets or production data were changed or deleted. SQL
remains browser-worker-only.

Full verification evidence (commands, results, files, known limitations) is in §11
(2026-11-17 M2, integrated-review/merge and release entries) and `docs/phase-6-exit-audit.md`
(§14 release addendum is preserved on the backup branch `backup/unpublished-phase6-7-docs`;
this branch's copy intentionally retains the audit-time boundary text). The M1 section below
is retained as history.

### Plan contents (what was decided)

- **Charter scope:** isolated SQLite/WASM SQL playground; realistic commerce datasets; SQL learning
  exercises (beginner→advanced); QA database-testing scenarios; database bug hunts; evaluation/progress
  integration; full UI/UX integration — all inside the existing lab, not a disconnected SQL demo.
- **Architecture:** three planes — (a) data plane in the browser (dedicated Web Worker + sql.js, learner
  SQL never leaves it; no server-side SQL, ever), (b) control plane = existing Hono/Pages Functions + D1
  (attempts, hints, reveals, reports, evaluation, progress, hunt seed deltas only), (c) static plane =
  canonical generated seed committed at `public/datasets/meridian-outfitters.sql` (≤300 KB) served as a
  static asset. No D1 exposure; no new bindings; no cron.
- **SQLite/WASM:** `sql.js@^1.16.0` (MIT, SLSA provenance) behind `src/lib/sql/engine.ts`, in a module
  Web Worker; hard 3 s timeout via worker terminate + reseed; 1,000-row/statement cap (truncation UI);
  50-statement pre-flight cap; 100 KB query cap; `ATTACH`/`DETACH`/`VACUUM INTO`/`writable_schema`
  blocked in the pre-flight classifier (advisory UX layer — the WASM cage is the real boundary);
  ≤1 MB result cap; `PRAGMA` reads allowed (teaching surface). Alternatives (official
  `@sqlite.org/sqlite-wasm`, `wa-sqlite`) documented and rejected for v1 (headers/packaging complexity);
  engine interface keeps a swap possible. Editor is hand-rolled (textarea-over-highlight, no dependency);
  CodeMirror 6 is the documented escape hatch. WASM size budget: ≤600 KB gzip, lazy-loaded on
  `/database*` only. The ui-ux-pro-max `--design-system` query independently confirmed the existing
  dark "code dark + run green" / JetBrains Mono + IBM Plex Sans direction — Phase 6 extends the
  `[data-surface="workspace"]` idiom rather than introducing a new visual language.
- **Dataset:** "Meridian Outfitters" practice snapshot — 8 tables (`customers`, `products`, `categories`,
  `inventory`, `orders`, `order_items`, synthetic `payments`, `addresses`); integer-cent money; ISO-8601
  UTC text timestamps; FK/UNIQUE/CHECK/NOT NULL enforced; ~1,400 rows; deterministic generator
  (`scripts/generate-sql-seed.mjs`, mulberry32(20261117), explicit ids) committed with a byte-identity
  test; 12 documented *logical* anomalies (DQ-01..DQ-12, e.g., line-total drift, total drift,
  case-variant duplicate emails, unrefunded cancelled orders, stale pending orders) — structural
  integrity holds; only logical anomalies exist, feeding the exercises.
- **Exercises & coverage:** 36 exercises (12 beginner / 13 intermediate / 11 advanced — recounted in the
  plan's §7 matrix; the coverage matrix is the contract) covering every charter topic (SELECT/WHERE/
  ORDER BY/LIMIT, DISTINCT, aggregates, GROUP BY/HAVING, INNER/OUTER joins, subqueries + correlated,
  CTEs incl. one recursive stretch flagged with a pre-authorized amendment path, CASE, NULL handling,
  date/text ops, INSERT/UPDATE/DELETE, transactions & rollback, constraints & referential integrity,
  indexes & EXPLAIN QUERY PLAN optimization, window functions, reconciliation). Every exercise: QA-oriented
  scenario, objective, difficulty, tables + constraint chips, expected evidence, **3-level progressive
  hints**, server-only solution + explanation, result-based evaluation — **never exact-string SQL
  matching** — with per-check deterministic feedback, pass threshold ≥70.
- **Database-testing scenarios:** `SQL-QA-01..14` — order↔items↔payments reconciliation, orphan/duplicate
  detection, inventory consistency, referential-integrity sweeps, stale pipeline sweep, cancellation
  hygiene, missing/malformed data, double-charge candidates, deletion behavior, transaction rollback
  verification, post-incident snapshot investigation.
- **Database bug hunts:** 8 hunts (`hunt-db-001..008`) registered in `src/server/hunts.ts` with a
  `kind: 'sql'` discriminator (they do **not** consume the 20/IP/UTC-day UI hunt cap); deterministic,
  browser-scoped corruption deltas compiled server-side and returned **only** to bug-hunt sessions on
  `GET /api/v1/sql/hunts/:id/seed` (403/404 indistinguishable elsewhere); Clean Mode never receives a
  delta; Reset re-applies canonical (+ active delta) and restores the intended broken baseline;
  evaluation reuses the Phase 4 structured bug report → deterministic rubric → `best_quality_score` /
  sticky `discovered`; hints/reveal gated exactly as before. Internal catalog documented in
  `docs/bug-hunt-catalogue.md` at M2.
- **Progress/evaluation integration:** `hunt_attempts` reused as-is (no table changes); SQL exercise
  ids ≤32 chars fit the existing TEXT id column; `buildHuntEntries` iterates `HUNTS + SQL_EXERCISES`
  (progress `scenarioId` becomes optional; response shape otherwise unchanged); `/progress` gains a
  Database Testing section; recommended path gains a database node sequence; guest = session-ephemeral,
  account = customer-scoped — Phase 4/5 semantics unchanged; no streaks/speed pressure.
- **Routes & nav:** `/database` (hub: dataset card, difficulty bands, topic/facet filtering, progress
  rings), `/database/playground` (free workspace: editor/results/explorer), `/database/exercises/:exerciseId`
  (exercise workspace: instructions, hints, Check work, reveal, reset). One new nav entry **Database**
  (icon `database`, existing) after API Lab; all lazy-loaded like every non-index route; route-level
  code splitting keeps existing bundles untouched.
- **Milestones (exactly two):**
  - **M1 — SQL Engine, Playground & Datasets** (no server/schema/production changes): deps `sql.js` +
    `@types/sql.js` only; generator + committed seed; engine/worker/classifier/tokenizer; SqlEditor
    (no editor dependency); Playground + minimal hub; routes/nav; safeguards end-to-end; core tests;
    both-theme 4-width verification.
  - **M2 — Database Learning, Testing & Bug Hunts**: server registry/evaluator/delta/hints/reveals;
    `0012` `app_meta` bump only (zero DDL — attempts reused); 36 exercises + QA scenarios; 8 hunts;
    progress wiring; guide `guide-database-testing-sql`; track/scenario reconciliation; responsive +
    a11y hardening both themes; leak-lint extension; full regression; `docs/phase-6-exit-audit.md`;
    **deployment always a separately, explicitly approved release step** (production migration of 0012
    only inside that release, after pre-migration export).
- **Acceptance criteria:** measurable (npm run check green, ≥90 new tests, 36/36 reference solutions
  pass their own evaluator, 8/8 delta determinism, timeout ≤4 s incl. reseed, seed ≤300 KB, wasm
  ≤600 KB gzip, leak-lint clean, pre-existing tests unmodified, health `schemaVersion: 12` only after
  an approved release).
- **M1 implementation (2026-11-17, branch `feat/phase-6-m1-sql-engine`):** generator +
  committed seed (1,419 rows, 120 KB, DQ-01..12 anomalies, byte-identity test); Web Worker +
  sql.js engine behind `src/lib/sql/engine.ts`; 3 s terminate + auto-reseed (verified live at
  3,262 ms); `/database` hub + `/database/playground` workspace (routes lazy-loaded; Database
  nav entry after API Lab); both themes × 4 widths verified in headless Chrome; `npm run check`
  green (927/927); zero changes under `src/server/` and `db/migrations/`.

### Exact next action

**Phase 6 is merged to `main` and released to production (2026-11-17).** The next authorized
action is **maintainer review of `docs/phase-7-contract-testing-plan.md`** — implementation of
Phase 7 (the single `P7 — Contract Testing Lab` milestone) begins only on explicit instruction.
Do **not** start Phase 7, do not push, merge or deploy without explicit maintainer approval;
production deployment is not authorized as part of Phase 7 implementation. Phase 6 M2's earlier
"review, PR and merge" next-step is complete (PR #10, `eeded31`).

## 16. Phase 7 — Contract Testing Lab (RELEASED TO PRODUCTION 2026-11-17; MERGED into `main` 2026-11-17 via PR #11)

> **Final integration status (2026-11-17):** PR #11 was merged into `main` — merge commit `e21108a`; `main == origin/main`; merged tree identical to reviewed head `04a6013`; application code unchanged from the deployed release source `8000b77`; post-merge `npm run check` green (1417/1417, 70 files) and `npm run build` clean; production NOT redeployed. See §11 ("Phase 7 merge complete" entry) for the full record. The sections below record the pre-merge state as written.

> **Git reconciliation (2026-11-17):** this branch now carries the Phase 7 plan (restored
> 2026-11-17 from `backup/unpublished-phase6-7-docs`, verified byte-for-byte) and the
> reconciled documentation (Phase 6 merged/deployed, production `schema_version` 12). The
> pre-release claims in the sections above were written before the 2026-11-17 release and are
> historical; §11 (2026-11-17 release and Phase 7 preparation entries) and §15 are
> authoritative.

### Verified Git baseline (reconciled 2026-11-17)

- `origin/main` **had not advanced** beyond the expected Phase 6 merge/release baseline:
  `origin/main` == `eeded31fd9fe5cd20789e037ffabbf5811412945` ("Phase 6 M2: Database
  Learning, Testing & Bug Hunts", merge of PR #10) — exactly the commit production runs.
- Local `main` was 5 commits ahead of `origin/main` (all documentation-only — verified by
  `git diff origin/main..main --name-only`: only `AGENTS.md`, `PROJECT_STATE.md`,
  `README.md`, `docs/phase-6-exit-audit.md`, `docs/phase-7-contract-testing-plan.md`; no
  application code, migration or configuration). Local `main` was hard-reset to
  `origin/main` after backup; `main` now resolves to `eeded31`, identical to `origin/main`.
- The five unpublished commits are preserved, in order, on the **local-only** backup branch
  **`backup/unpublished-phase6-7-docs`** (tip `a6c5c2a914bce2ca5b2e6d23e96ed689544f3802`;
  never pushed; never to be deleted):
  1. `c899e17` — docs: record phase 6 m1 merge (`PROJECT_STATE.md`)
  2. `76b0b74` — Merge remote-tracking branch 'origin/main' (merge commit `c899e17` + `eeded31`)
  3. `c5ac252` — docs: record phase 6 merge status in agents and readme (`AGENTS.md`)
  4. `3e0e5e7` — docs: record phase 6 production release (`AGENTS.md`, `README.md`,
     `PROJECT_STATE.md`, `docs/phase-6-exit-audit.md`) — carries the released-production
     record (§14 release addendum)
  5. `a6c5c2a` — docs: add phase 7 contract testing lab plan (`docs/phase-7-contract-testing-plan.md`,
     `AGENTS.md`, `PROJECT_STATE.md`)
- Production reality (authoritative for deployment status, recorded in the backup docs):
  **Phase 6 is deployed** (deployment `2c32a721-8374-46af-8a20-e560839f88b1`, source `eeded31`,
  alias https://qa-practice-lab.pages.dev, migration `0012` applied after a verified
  pre-migration export; production `schema_version` **12**). The Phase 7 plan exists on the
  backup branch (`docs/phase-7-contract-testing-plan.md`).

### This branch

- `feat/phase-7-contract-testing-lab` was created from verified `origin/main`
  (`eeded31fd9fe5cd20789e037ffabbf5811412945`, the Phase 6 merge/release source) on
  2026-11-17, at `14e6a03` (`docs: record phase 7 branch baseline and git reconciliation`).
- **2026-11-17 preparation (docs-only):** `docs/phase-7-contract-testing-plan.md` was restored onto
  this branch from `backup/unpublished-phase6-7-docs` (`git show backup/unpublished-phase6-7-docs:docs/phase-7-contract-testing-plan.md`) and verified byte-for-byte against the backup blob
  (SHA-256 `dabe5bc9edfd1b53c7f23ce90f003e299c49325b`; file 108,380 bytes). The backup's five
  unpublished commits were **not** cherry-picked, the backup branch was **not** merged and no other
  backup file was restored; the documentation here was reconciled in place (Phase 6 merged/deployed,
  production `schema_version` 12, Phase 7 planned/not implemented).
- The five unpublished documentation commits remain preserved, in order, on the **local-only** backup branch
  **`backup/unpublished-phase6-7-docs`** (tip `a6c5c2a914bce2ca5b2e6d23e96ed689544f3802`; never pushed;
  **must not be deleted, pushed or merged**):
  1. `c899e17` — docs: record phase 6 m1 merge (`PROJECT_STATE.md`)
  2. `76b0b74` — Merge remote-tracking branch 'origin/main' (merge commit `c899e17` + `eeded31`)
  3. `c5ac252` — docs: record phase 6 merge status in agents and readme (`AGENTS.md`)
  4. `3e0e5e7` — docs: record phase 6 production release (`AGENTS.md`, `README.md`,
     `PROJECT_STATE.md`, `docs/phase-6-exit-audit.md`) — carries the released-production
     record (§14 release addendum)
  5. `a6c5c2a` — docs: add phase 7 contract testing lab plan (`docs/phase-7-contract-testing-plan.md`,
     `AGENTS.md`, `PROJECT_STATE.md`)
- **Phase 7 is RELEASED TO PRODUCTION (2026-11-17).** The maintainer confirmed D-P7-8 (ACCEPT), F-C7 (ACCEPT WITH DISCLOSURE) and D-P7-1 (ACCEPT) and authorized the release sequence. Migration `0013_contract_lab_schema.sql` (zero DDL) was applied to production D1 after a verified pre-migration export (`/tmp/opencode/backups/qa-practice-lab-db-pre-0013-2026-11-17T08-13-49Z.sql` — 57,655 B, SHA-256 `225c744464fb3426e291c35cb189a46c582e1ff6b2406c7ef24680b32c780730`); production `schema_version` is now **13**. Production deployment **`47680bf9-7290-4c8a-a5c9-25490dff7fc4`** (project `qa-practice-lab`, production branch `main`, source **`8000b77`**) — production alias `https://qa-practice-lab.pages.dev` serves `index-KeIJVV6-.js`. Production acceptance passed: 15/15 core routes 200; OpenAPI 3.1.0 / 1.2.0 / 42 operations / 27 ErrorCodes; contract API (validate/compare/verify-consumer/evaluate) accepted; hunt-contract-002 and hunt-contract-007 end-to-end verified in production with synthetic isolated sessions; browser matrix 40/40 (themes × 375/768/1024/1440) with zero overflow, zero unexpected console errors, zero exceptions; reduced-motion verified; Phase 3–6 smoke passed; probe records cleaned up (counts byte-identical to pre-probe baseline except shared `rate_limit_buckets` windows). Full evidence: `docs/phase-7-exit-audit.md` §23 and §11 (2026-11-17 release entry). Git `main == origin/main == eeded31` (Phase 7 NOT merged — merge/PR is a separate maintainer decision).
- Exact next action: **Phase 8 planning** — Phase 7 was merged into `main` via PR #11 on 2026-11-17 (see §11). Do **not** start Phase 8 without explicit maintainer instruction; do not apply remote migrations beyond `0013`. (Supersedes the pre-merge "maintainer decision on merging" next step.)

## 17. Final development phase — Performance, Security & Microservices/Event-Driven Testing Lab (implemented and verified on branch, NOT released)

**Mission (2026-11-17):** implement the final three integrated testing capabilities in one
session — Performance Testing, Security Testing and Microservices/Event-Driven Testing —
and stop at the release boundary. Plan: `docs/final-phase-performance-security-distributed-testing-plan.md`.
Branch: **`feat/performance-security-distributed-testing-lab`**, created from `main` @ `8258b7e`
(pushed to `origin/main` first under the mission's explicit authorization — see "Part A" below).
Implementation commit: **`36b0ad3`** ("feat: add final phase performance, security and event
labs"; 69 files; base `main` @ `8258b7e`). Documentation of the release boundary stays in
this file; nothing beyond `36b0ad3` exists on the branch.

### Part A — Git synchronization & the pending documentation push (COMPLETE)

- Verified `8258b7e` ("docs: record phase 7 PR #11 merge and post-merge verification"):
  documentation-only (`AGENTS.md`, `PROJECT_STATE.md`, `README.md`,
  `docs/phase-7-exit-audit.md`, +53/−16), parent is exactly the PR #11 merge commit
  `e21108a`, based on the actual merge (`git diff` empty vs reviewed head `04a6013`),
  no application code, no secrets/credentials/local artifacts, no unrelated changes.
- `origin/main` was still `e21108a` — fast-forward push performed:
  `e21108a..8258b7e main -> main`. Local `main == origin/main == 8258b7e`; working tree
  clean; `feat/phase-7-contract-testing-lab` @ `04a6013` and
  `backup/unpublished-phase6-7-docs` @ `a6c5c2a` both intact; Phase 7 production source
  and deployment unchanged (no redeploy, no migration). Nothing else was pushed.
- GitHub reported 1 moderate Dependabot vulnerability on the default branch
  (https://github.com/thisishamza/qa-practice-lab/security/dependabot/1) — recorded,
  not introduced by this phase, left for the maintainer.

### Part B — Plan (COMPLETE)

`docs/final-phase-performance-security-distributed-testing-plan.md` — architecture and
data flow, user journeys, exercise catalogue with difficulty matrix, API endpoints and
schemas, hunt design, hint/reveal/scoring behaviour, security boundaries, migration
requirements, rate limits and resource budgets, test strategy, the acceptance checklist
(§6, reproduced verbatim below) and known limitations (§7). The plan and the
implementation belong to ONE milestone; they landed together. Implementation diverged in
the following ways (as-built addenda are documented in the plan's sibling entries here):

1. **Eleven** new operations shipped instead of nine — `POST /api/v1/microservices/events/{id}/redeliver`
   was added during acceptance so learners can force at-least-once duplicate delivery of
   processed events (the duplicate-delivery drill); `retry` stays failed/dead-only (409 otherwise).
   OpenAPI is therefore **1.3.0 / 53 operations** (was 1.2.0 / 42); **zero new error codes**
   (`exercise_not_found` already existed); tags gain `labs` and `microservices`.
2. **Publish and process mint a clean guest session on demand** (hunt-start semantics) —
   found during browser acceptance: the console previously 401'd for first-time browsers.
   The `/sql/exercises/:id/start` path already mints; the simulator now matches it.
   Reads never mint; retry/redeliver/replay/reset require an existing session.
3. **Progress sections** for the three labs are implemented as a shared
   `LabProgressSection` component (Database/Contract sections unchanged).
4. Performance run history is stored in `localStorage` only (labelled "this browser only");
   no server persistence — metrics are computed from measured samples, never fabricated;
   p90/p95/p99 render as `n/a` when n < 20.
5. The event broker is a **D1-backed deterministic simulation** — no network I/O exists
   anywhere; webhook "delivery" is a scripted outcome to `hooks.meridian-practice.test`.
   Not a production broker; labelled as such in UI, docs and plan.

### Part C — Performance Testing (COMPLETE, pending release)

- `/performance` hub (terminology: baseline/load/stress/spike/soak, percentiles, error budget,
  saturation knee; metrics explainer; 3 seeded hunts; 12 exercises with difficulty bands and
  progress rings fed by the real server-side attempt record).
- `/performance/workspace` — bounded same-origin runner: allowlist of 5 first-party GET
  endpoints (`/api/health`, `/api/v1/products`, `/api/v1/products?perPage=4`,
  `/api/v1/categories`, `/api/v1/cart`); VUs ≤ 8; duration 5–30 s; ramp ≤ 10 s;
  ≤ 150 requests/run; 5 s per-request timeout (AbortController); 1–100 req/s token-bucket
  guard; stop-at-cap control; live progress; report shows measured values only
  (nearest-rank percentiles with the n ≥ 20 gate); Markdown report download; status-class
  distribution; local-only history (last 5 runs, clearable). No external URLs are reachable.
- 12 exercises (4 beginner / 4 intermediate / 4 advanced), scored server-side by the shared
  selection rubric (recall 70 / precision 30, pass ≥ 70): `perf-bgn-baseline-01`,
  `perf-bgn-metric-02`, `perf-bgn-workload-03`, `perf-bgn-result-04`, `perf-int-bottleneck-05`,
  `perf-int-pagination-06`, `perf-int-cache-07`, `perf-int-error-08`, `perf-adv-nplus-09`,
  `perf-adv-capacity-10`, `perf-adv-spike-11`, `perf-adv-soak-12`.
- 3 hunts, `kind: 'ui'` (consume the daily cap like the live-API hunts):
  `hunt-perf-001` (`PERF-001`, flat +350 ms on `GET /api/v1/products`),
  `hunt-perf-002` (`PERF-002`, +600 ms when page > 3 — deep offset represented safely),
  `hunt-perf-003` (`PERF-003`, sequential per-row assembly +120 ms — N+1 represented safely).
  In-browser containment verified: clean ~40 ms → hunt ~400 ms → reset ~40 ms (Chrome over CDP).

### Part D — Security Testing (COMPLETE, pending release)

- `/security` hub (synthetic-environment explanation, Critical–Low severity model matching
  the report flow, 12 exercises, 3 hunts).
- `/security/demos` — four inert demonstrations: (A) SQL string-build vs parameterization
  (string preview, never executed); (B) XSS payload rendered inside `<iframe sandbox="">`
  in both encoded and raw-HTML modes — scripts cannot execute; (C) narrated CSRF walkthrough
  (no requests are ever sent); (D) security-header → risk mapping. Nothing on the page
  performs a network call or executes input.
- 12 exercises (4/4/4): `sec-bgn-authn-01`, `sec-bgn-input-02`, `sec-bgn-headers-03`,
  `sec-bgn-data-04`, `sec-int-bola-05`, `sec-int-session-06`, `sec-int-escalation-07`,
  `sec-int-api-08`, `sec-adv-authz-09`, `sec-adv-chain-10`, `sec-adv-sql-11`, `sec-adv-xss-12`.
- 3 hunts, `kind: 'ui'`:
  `hunt-sec-001` (`SEC-001`, `/api/v1/auth/me` + `/api/v1/account` additionally serialize
  `internalNotes` — synthetic riskScore/segment/analyst note),
  `hunt-sec-002` (`SEC-002`, login/token failure-budget peek skipped — unlimited 401s, no 429),
  `hunt-sec-003` (`SEC-003`, 422 `cart_unavailable` additionally leaks a synthetic `debug`
  object with query text / SQLSTATE / connection label).
  Authorization boundaries reuse the existing server-side `isDefectActive` session scoping;
  clean mode is byte-compatible. Reports reuse the structured bug-report flow with the
  controlled severity field — evaluation never keyword-matches.

### Part E — Microservices & Event-Driven Testing (COMPLETE, pending release)

- `/microservices` hub (topology, guarantees catalogue, 12 exercises, 3 hunts).
- `/microservices/simulator` — the event console: publish synthesized events
  (`order.created`/`inventory.reserved`/`payment.processed`/`webhook.deliver`) with drills
  (`none`, `inventory-short`, `inventory-delay`, `payment-decline`, `payment-transient`,
  `payment-always-fails`, `webhook-timeout`, `webhook-always-fail`, `poison`), process ≤ 10
  due events per call with 1s→2s→4s→8s backoff (cap; `available_at` gated — process never
  blocks), bounded 3 attempts, dead-letter queue with replay (≤ 10), retry (failed/dead),
  redeliver (any non-pending event; preserves attempt counters), event history (50, newest
  first), per-correlation ordered trace + webhook deliveries, service-state counters,
  orders table, cross-service consistency audit
  (`payment_without_reservation`, `overcapture`, `paid_without_webhook`), and a reset that
  deletes only the caller session's rows. Payload synthesis is server-side only; no learner
  input is executed; no network fetch exists anywhere. Quota: 100 events/session;
  publish 20/min/IP; `labs-eval` 30/min/IP; retry/redeliver/replay/reset under the global
  120/min mutate backstop.
- 12 exercises (4/4/4): `evt-bgn-guarantee-01`, `evt-bgn-idempotency-02`, `evt-bgn-order-03`,
  `evt-bgn-dlq-04`, `evt-int-retry-05`, `evt-int-duplicate-06`, `evt-int-eventual-07`,
  `evt-int-webhook-08`, `evt-adv-outbox-09`, `evt-adv-outoforder-10`, `evt-adv-poison-11`,
  `evt-adv-audit-12`.
- 3 hunts, `kind: 'event'` (never consume the daily cap; defects branch inside the simulated
  consumer): `hunt-event-001` (`EVT-001`, payment consumer skips the dedup check → redelivery
  double-captures; audit reports `overcapture`), `hunt-event-002` (`EVT-002`, backoff collapsed
  to 0 ms — zero-spacing retries), `hunt-event-003` (`EVT-003`, unprepared payment applied —
  paid ∧ ¬reserved; audit reports `payment_without_reservation`). Clean mode dead-letters
  with `out_of_order_payment`.
- Simulation state is per `practice_sessions` row with `ON DELETE CASCADE` (migration 0014).

### Part F — Shared learning integration (COMPLETE)

All 36 exercises and 9 hunts reuse the Phase 4 engine verbatim: `attemptTargets` registry
(extended), `resolveAttemptTarget`, attempts/hints (progressive, server-enforced ordering)/
reveals (gated on submit or confirmed give-up)/bug reports/progress. New server registries:
`src/server/labExercises.ts` (answer keys), `src/server/labLearning.ts` (hints + reveals for
all 36 exercises and 9 hunts — LEVELS 1–3 + full reveal bodies). New shared client:
`LabHub` (hub shell with difficulty-band progress), `LabExerciseWorkspace` (checklist +
server evaluation + attempt chip + hints/reveals), `LabProgressSection` (progress sections).
Mutation-isolation: `labExercises` ids validated by pattern; out-of-checklist selection ids
answer 400; unknown exercise ids answer 404 `exercise_not_found`; pass ≥ 70 stamps the attempt
via the same `submissionStatements` path as SQL/contract evaluation.

### Part G — Architecture & free-tier constraints (HELD)

One additive migration (`0014`); no new bindings; no Durable Objects/Queues/brokers;
bounded batches (10/process call); bounded queues (100-event quota, 512 B payload CHECK,
list caps of 20/50); hashed-IP scoped buckets; global mutate backstop; synthetic data only;
no learner code execution; no shared-D1 learner SQL access (unchanged); runner same-origin
allowlist only; AI is not a runtime dependency; the platform remains fully usable offline
(local D1) and on the free Pages tier.

### Part H — Implementation quality (HELD)

React 19 + TS + Vite; hand-written CSS on the existing design tokens (`src/styles/labs.css`,
reuses `contract.css`/`database.css` classes); three new lazy routes per lab area (9 routes
total); no new dependencies; accessibility patterns preserved (aria-pressed checklist buttons,
labels, role=status/alert, keyboard focus); both themes × 375/768/1024/1440 px verified at
runtime with **zero horizontal overflow and zero console errors**; `prefers-reduced-motion`
respected; no placeholder controls — every visible control performs its action.
No Phase 3–7 surface regressed (full suite: 1417 → **1473** tests, all green).

### Part I — Verification & acceptance (COMPLETE)

- Focused during development: `migration-0014` (fresh + upgrade through 0013; FK cascades
  verified), `labs.test` (auth/404/400/pass/fail/attempt stamping/reveal gating/leak boundary),
  `microservices.test` (22 checks incl. full pipeline, transient retry with backoff gating,
  always-fails → DLQ → replay, poison, idempotency vs double-apply, out-of-order vs applied,
  EVT-001/002/003 hunt containment, reset, session isolation), `lab-exercises` matrix tests.
- `npm run check` green (lint, typecheck ×3, **1473/1473 tests, 74 files**) — run twice
  (before and after the acceptance-driven session-mint fix) — and `npm run build` clean
  (entry `index-CLEs4WAj.js`, **448.33 kB / gzip 137.54 kB**; +30.5 kB / +9.8 kB gzip vs Phase 7).
- Browser acceptance (Chrome over raw CDP against `wrangler pages dev dist`, fresh profile):
  - Render matrix **40/40** (10 routes × 375/768/1024/1440): exactly one h1, zero overflow, zero console errors.
  - Simulator end-to-end: publish → 201; reserve → capture → notification → webhook delivered;
    consistency audit OK; trace returns the full pipeline; reset → 200 and zero rows.
  - Runner: real bounded run against `/api/health` completed; results rendered; Markdown report
    download button present; measured values consistent (throughput ≈ 20 req/s, capped at 150 requests).
  - Exercise flow: click-through of `perf-bgn-baseline-01` with the four correct options → **Passed — 100/100** via server evaluation.
  - PERF-001 hunt-vs-reset containment verified **in-browser** (~400 ms → ~40 ms).
  - Themes: dark (`rgb(11, 18, 32)`) and light verified; mobile nav (375 px) lists Performance, Security, Microservices; security demos render inertly.
- Firefox/WebKit remain untested (Chrome only, as all prior phases).

### Part J — Release discipline (HELD)

Work happens on `feat/performance-security-distributed-testing-lab` only. No push, PR, merge,
deploy, remote migration or production data operation has been performed beyond the Part A
documentation push. `backup/unpublished-phase6-7-docs` (tip `a6c5c2a`) and
`feat/phase-7-contract-testing-lab` (tip `04a6013`) are untouched. The production Phase 7
release (deployment `47680bf9-7290-4c8a-a5c9-25490dff7fc4`, source `8000b77`, source `schema_version` 13)
remains authoritative. Migration 0014 is applied to the local D1 only; production D1 is unchanged (0013).

### Part K — Actual counts (authoritative for release notes)

- Exercises: **36** (12/12/12; 4/4/4 per lab). Bug hunts: **34** total (10 pre-existing UI + 6
  Phase 5 UI + 8 SQL + 7 contract + 3 performance + 3 security + 3 event = **34**); **25 defects**
  (16 existing + 9 new: `PERF-001..003`, `SEC-001..003`, `EVT-001..003`).
- API operations: **53** (42 existing + 11 new) across 49 paths; OpenAPI `info.version` **1.3.0**;
  **27 ErrorCodes** (unchanged vocabulary); tags `labs` and `microservices` added.
- Migration: **0014** `db/migrations/0014_final_phase_lab.sql` (schema_version **14**).
  Production: NOT applied. Local: applied.
- New routes (lazy): `/performance`, `/performance/workspace`, `/performance/exercises/:exerciseId`,
  `/security`, `/security/demos`, `/security/exercises/:exerciseId`, `/microservices`,
  `/microservices/simulator`, `/microservices/exercises/:exerciseId` (9).
- Navigation: 3 new sidebar entries (Performance, Security, Microservices) after Contract Testing.
- Progress: 3 new sections (Performance Testing, Security Testing, Microservices & Events).
- Guides: `guide-performance-testing`, `guide-security-testing`, `guide-event-driven-testing`.

### Release requirements (NOT DONE — explicit maintainer approval required)

1. Review the branch; open the PR (no gh credentials in this environment — maintainer to open it or authorize `gh auth login`).
2. After approval to release: pre-migration export of production D1 (`wrangler d1 export`), verify it, then apply `0014_final_phase_lab.sql` (production `schema_version` 13 → **14**).
3. Deploy production (`npm run check && npm run build && npx wrangler pages deploy dist`).
4. Production acceptance: health `schemaVersion` 14; the nine new routes 200; OpenAPI 1.3.0/53 ops; publish→process→webhook pipeline smoke; phase 3–7 smoke; browser matrix; cleanup of probe rows; record in this file and the plan's exit checklist.

### Exact next action

Maintainer review of `feat/performance-security-distributed-testing-lab`. Do NOT merge, push,
deploy or apply remote migrations without explicit authorization. Phase 7 production release
remains authoritative until then.

### Known limitations

- The load runner measures the browser → Pages/D1 path only; it is not a load-generation
  service; treat absolute numbers as session-local.
- p90/p95/p99 are only computed for n ≥ 20; below that the report prints `n/a` rather than an estimate.
- Webhook "delivery" is scripted simulation; HTTP status codes are scripted, not observed.
- Event processing is learner-triggered (no background cron on Pages free tier); backoff is
  observable across process calls, not wall-clock real-time at scale.
- The simulator's stock is a synthetic constant (25/SKU); the runner's endpoints read the shared
  local/practice corpus and are therefore read-only targets.
- Firefox/WebKit remain untested (Chrome over CDP only, as all prior phases).
- Performance run history never leaves the browser; a learner who clears localStorage loses it.

## 18. Final phase — PR preparation: F2 hardening and maintainer handoff (2026-11-17)

**This section supersedes §17's "Exact next action" step 1 for the PR step only; everything
else in §17 stands.**

### Independent review verdict (2026-11-17)

An independent fresh-context, read-only review of the branch at `03a6334` (implementation
`36b0ad3` + documentation `03a6334`) returned **READY FOR PR AND RELEASE** — no BLOCKER,
HIGH or MEDIUM findings; all issues LOW/INFO. Verified independently: `npm run check`
1473/1473 (74 files), `npm run build` clean (entry `index-CLEs4WAj.js`, 448.33 kB /
gzip 137.54 kB), OpenAPI 1.3.0 / 53 operations with zero removed/modified Phase 3–7
operations and 27 unchanged ErrorCodes, working tree clean, production untouched.
Code readiness ≠ production-release authorization.

### F2 hardening (implemented in the F2/handoff commit — the branch tip; see `git log -1`)

Independent-review finding F2: `POST /api/v1/microservices/publish` evaluated the scoped
`events-publish` 20/min budget AFTER `resolveOrMintSession`, so a cookie-less caller over
the limit still minted a fresh guest practice session (row + cart) per request before
answering 429 — unbounded synthetic session accumulation (bounded only by the 120/min
global mutate backstop).

- **Fix** (`src/server/microservices.ts`, publish handler only): the `events-publish`
  budget check now runs BEFORE `resolveOrMintSession`. The mutate backstop was already
  enforced by `app.ts` middleware before the route. Behavior for callers with an existing
  live session is unchanged (same budget, same envelope, same limit value — only the
  evaluation order moved); the 429 envelope (`error: rate_limited`,
  `Too many publish requests…`, `Retry-After` header) is byte-identical; a rate-limited
  caller now receives 429 with **no** `Set-Cookie` and **no** session row.
- **Not changed**: F1 (concurrent `process` claim — left as-is deliberately), F3–F9,
  the `process` handler's mint semantic (it has no scoped limit of its own; only the
  pre-route mutate backstop applies, which was already correct), all limits, all
  endpoints, all dependencies.
- **Tests** (`tests/server/microservices.test.ts`, new describe "publish rate limit
  (F2…)"): (a) rate-limited cookie-less publish → 429, `Retry-After`, no Set-Cookie,
  zero `practice_sessions` rows; (b) rate-limited existing-session publish → 429 in the
  same envelope, session count unchanged; (c) valid cookie-less publish → 201 and mints
  exactly one session; (d) existing-session publish → 201, nothing minted, and the
  `events-publish:<iphash>` bucket is consumed exactly once.

### Verification at this handoff

- Focused: `npx vitest run tests/server/microservices.test.ts` — **26/26 passed**.
- Consolidated: `npm run check` — lint clean · typecheck ×3 clean · **1477/1477 tests,
  74 files** (up from 1473; exactly the 4 new F2 tests).
- Build: `npm run build` — clean; entry bundle **unchanged** (`index-CLEs4WAj.js`,
  448.33 kB / gzip 137.54 kB — the fix is server-only).
- Working tree after commit: clean. Branch: `feat/performance-security-distributed-testing-lab`.
  SHAs at handoff: base `main`/`origin/main` `8258b7e` · implementation `36b0ad3` ·
  review baseline `03a6334` · F2/handoff commit = branch tip (`git log -1`).
  Nothing pushed, no PR opened, no merge/rebase, production untouched.

### Remaining accepted findings (unchanged, accepted at review)

- **F1** (LOW): overlapping `process` calls can double-handle the same due event — no
  claim transaction; bounded, session-scoped, false `overcapture` only; UI disables the
  button mid-run. Deferred hardening option: transactional claim for due events.
- **F3** (LOW): failed selection evaluation returns `missing:`/`not supported:` option
  ids to the client (inherited Phase 4/6/7 rubric pattern; session-scoped).
- **F4** (INFO): OpenAPI documents `401` for publish/process that mint-on-first-use never
  emits; quota-vs-rate-cap 429 distinction undocumented.
- **F5** (INFO): no index on `webhook_deliveries.event_id` (fine at practice scale).
- **F6** (INFO): publish 100-event quota and `seq MAX+1` read are non-transactional
  (small bounded overshoot).
- **F7** (INFO): runner's 150-request cap is cooperative (overshoot ≤ #VUs−1).
- **F8** (INFO): SecurityDemosPage copy nit ("browser engine penalty").
- **F9** (INFO): pre-existing moderate Dependabot alert on the default branch — not
  introduced by this phase, left for the maintainer.

### Production state (unchanged)

Production still runs the **Phase 7** release — deployment `47680bf9-7290-4c8a-a5c9-25490dff7fc4`,
source `8000b77`, production D1 `schema_version` **13**. Migration
`0014_final_phase_lab.sql` is applied to the **local D1 only** and has NOT been applied
remotely. No production commands of any kind were run in this phase preparation.

### Exact next action

1. **Maintainer opens the PR** for `feat/performance-security-distributed-testing-lab`
   (no gh/GitHub credentials are exercised by this session; the maintainer opens or
   authorizes it) against `main` @ `8258b7e`. Suggested title/scope: final development
   phase — Performance, Security & Microservices/Event-Driven Testing Lab; review record
   is this file (§17, §18), the plan (`docs/final-phase-performance-security-distributed-testing-plan.md`)
   and the review findings F1–F9.
2. **Only after explicit maintainer approval**: the release sequence — verified
   pre-migration export of production D1 (`wrangler d1 export`), apply
   `0014_final_phase_lab.sql` (production `schema_version` 13 → **14**), deploy
   (`npm run check && npm run build && npx wrangler pages deploy dist`), then production
   acceptance (health `schemaVersion` 14; nine new routes 200; OpenAPI 1.3.0 / 53 ops;
   publish → process → webhook smoke; Phase 3–7 smoke; browser matrix; cleanup of probe
   rows) and record it in §17/§18 + the plan's exit checklist.

Do NOT push, open, merge, deploy or migrate before explicit maintainer approval. Production
release remains a separate, explicitly authorized operation.

Note: `AGENTS.md` still carries pre-handoff counts (1473 tests, "NOT merged/pushed…");
it was deliberately left untouched to keep this diff minimal — refresh it as part of the
release documentation step, alongside `README.md` if desired. → **Resolved 2026-11-17 (§19).**

## 19. Final phase — merged to `main` (PR #12) and post-merge verification (2026-11-17) — SUPERSEDED by §20 (release executed same day)

### The merge (maintainer-opened and -merged)

- PR: **#12** — https://github.com/thisishamza/qa-practice-lab/pull/12 ("The final
  development phase", final release gate → PR). Maintainer opened, pushed and merged it
  on **2026-11-17**.
- Merge commit: **`e11f66e`** (`e11f66edf7cc6516651a0802c82116bf838a53ae`),
  `Merge pull request #12 from thisishamza/feat/performance-security-distributed-testing-lab`.
  `origin/main` moved `8258b7e` → `e11f66e`.
- Contents: implementation `36b0ad3` + documentation `03a6334` + F2 review hardening
  `3f80b70` (publish rate limit enforced before guest-session mint; independent review
  verdict READY FOR PR AND RELEASE).
- **Merged tree is byte-identical to the reviewed branch.** `git rev-parse 3f80b70^{tree}`
  == `git rev-parse e11f66e^{tree}` == `6a94f5b1fb0811a540f5a0b1e00c1e0e36538af4`;
  `git diff 8258b7e e11f66e` is byte-identical to `git diff 8258b7e 3f80b70`. Zero
  unexpected differences; no secrets; no generated/binary artifacts; migrations 0001–0013
  untouched.
- Local `main` fast-forwarded to `origin/main` (`8258b7e..e11f66e`, `--ff-only`); no
  history rewritten, no force, feature branch untouched, `backup/unpublished-phase6-7-docs`
  untouched. Working tree clean.
- Migration `0014_final_phase_lab.sql` verified present in the merged tree, sequenced after
  `0013`, stamps `schema_version` 14. Applied to the **local D1 only**; **NOT applied to
  production** (production D1 unchanged, `schema_version` **13**).

### Post-merge verification on `main` @ `e11f66e` (2026-11-17)

- `npm run check` — lint clean · typecheck ×3 clean · **1477/1477 tests, 74 files**.
- `npm run build` — clean; entry `index-CLEs4WAj.js`, **448.33 kB / gzip 137.54 kB** (unchanged).
- Working tree: clean at `e11f66e`.

### Documentation refreshed in this pass

`AGENTS.md` (current-state + workflow entries: merged via PR #12, 1477/1477, production
still Phase 7 / `schema_version` 13, release separate-and-explicit), `README.md`
(final-phase entry: merged, counts, release boundary), `docs/final-phase-performance-security-distributed-testing-plan.md`
(§6 release-discipline checkboxes, §8 release handoff sequence, §10 post-merge addendum,
§9 stale counts refreshed), `PROJECT_STATE.md` (§1 snapshot note, §18 AGENTS note resolved,
this section). `AGENTS.md` counts now match reality (1477).

### Accepted findings (preserved verbatim from the independent review — none re-opened)

- **F1 (LOW)** — overlapping `process` calls can double-handle the same due event (no
  claim transaction); false `overcapture` only, session-scoped synthetic data; UI disables
  the button mid-run. Deferred hardening option: transactional claim.
- **F3 (LOW)** — failed selection evaluation returns `missing:`/`not supported:` option ids
  to the client (inherited Phase 4/6/7 rubric pattern; session-scoped).
- **F4 (INFO)** — OpenAPI documents `401` on publish/process that mint-on-first-use never emits.
- **F5 (INFO)** — no index on `webhook_deliveries.event_id` (fine at practice scale).
- **F6 (INFO)** — publish 100-event quota / `seq MAX+1` are non-transactional (tiny bounded overshoot).
- **F7 (INFO)** — runner's 150-request cap is cooperative (overshoot ≤ #VUs−1).
- **F8 (INFO)** — SecurityDemosPage copy nit ("browser engine penalty").
- **F9 (INFO)** — pre-existing moderate Dependabot alert on the default branch (maintainer's, not this phase).

### Production state (unchanged)

Production still runs the **Phase 7** release — deployment `47680bf9-7290-4c8a-a5c9-25490dff7fc4`,
source `8000b77`, production D1 `schema_version` **13**. Migration `0014` has NOT been
applied remotely. No production command of any kind was run in this session.

**No additional feature phases are planned. After the final-phase production release,
only necessary bug fixes and maintenance remain.**

### Exact production release sequence (all steps require explicit maintainer approval; do NOT run unprompted)

1. Verify Cloudflare account/project identity and the exact D1 database (`qa-practice-lab-db`,
   `database_id` in `wrangler.jsonc` — reads/config inspection only).
2. Export production D1: `npx wrangler d1 export qa-practice-lab-db --remote` (or the
   maintainer-approved equivalent); verify the export file's size, readability and integrity
   (e.g. `sqlite3` open + `schema_version` spot check = 13, object counts).
3. Only after separate, explicit approval: apply `db/migrations/0014_final_phase_lab.sql`
   remotely; confirm migration record and production `schema_version` = **14**.
4. `npm run check && npm run build`.
5. Deploy: `npx wrangler pages deploy dist` (maintainer-approved).
6. Production acceptance: `/api/health` reports `schemaVersion` 14 and database healthy;
   nine new routes return 200 (`/performance`, `/performance/workspace`,
   `/performance/exercises/:id`, `/security`, `/security/demos`,
   `/security/exercises/:id`, `/microservices`, `/microservices/simulator`,
   `/microservices/exercises/:id`); OpenAPI reports `info.version` **1.3.0** and **53**
   operations; end-to-end publish → process → webhook delivery → consistency audit;
   Phase 3–7 smoke suite; browser acceptance across themes × 375/768/1024/1440 px with
   zero console errors.
7. Clean up **only** the synthetic probe rows created by acceptance testing (session-scoped
   simulation rows, disposable practice sessions); delete nothing pre-existing.
8. Record deployment ID, source SHA, migration status (`schema_version` 14) and acceptance
   results in `PROJECT_STATE.md` (new §20), the plan's exit checklist and `AGENTS.md`.

### Exact next action

Request **explicit production release authorization** from the maintainer. Until it is
overridden below. **(Superseded by §20 — the release was executed on 2026-11-17.)**

## 20. Final phase — PRODUCTION RELEASE record (2026-11-17)

> **How to read this section.** The explicit maintainer authorization for the production
> release was granted, and the release was **already executed before this session began**
> (approximately 11:00–11:33 UTC on 2026-11-17): the documentation commit was pushed, the
> pre-0014 D1 export was taken, `0014_final_phase_lab.sql` was applied to production, and
> Pages deployment `18db4007` was created from `main` source `981176a`. This session
> independently verified every one of those steps read-only, ran its own production
> acceptance (creating and then cleaning its own synthetic probes), and records the outcome
> here. Nothing about the deployed source or the production schema was changed in this
> session. One reproducible pre-existing defect was found during acceptance (**F10**, below);
> per the release gates it is **not fixed** — **F10 disposition (2026-11-17): accepted by maintainer as a pre-existing maintenance defect; no CSS change and no redeploy. Retain for necessary maintenance only.** The release documentation was pushed to `origin/main` on 2026-11-17 (`a936017`, fast-forward) after the maintainer's acceptance decision.

### Git
- PR #12 merge commit (already merged): **`e11f66e`** (`Merge pull request #12 from thisishamza/feat/performance-security-distributed-testing-lab`), parents `175e3c3`-lineage and branch tip `3f80b70`; merged application tree byte-identical to the reviewed branch tip.
- Documentation commit **`981176a`** (`docs: record final phase PR #12 merge and post-merge verification`), parent `e11f66e`, 4 documentation files only (`AGENTS.md`, `README.md`, `PROJECT_STATE.md`, `docs/final-phase-performance-security-distributed-testing-plan.md`), zero application-code delta.
- **The documentation push had already landed before this session started** (`git ls-remote origin main` → `981176a`; `origin/main == local main == 981176a` at session start; `git push origin main` → `Everything up-to-date`). Stage A completed as a verification no-op. The remote did not move unexpectedly at any point in this session.
- Final release source (what production serves): **`981176a`** (application code identical to merged `e11f66e` — verified `git diff --stat e11f66e 981176a` touches only the four documentation files).
- Release documentation commit: "docs: record final phase production release (deployment 18db4007, schema_version 14)" — committed locally, then **pushed to `origin/main` on 2026-11-17** (`981176a..a936017`, normal fast-forward) after the maintainer's acceptance decision; local `main` == `origin/main` == `a936017be96b19fb09fa830e8734a19b32310bec`.

### Backup and database
- Production D1: `qa-practice-lab-db`, UUID **`928b4ed6-6284-46a2-b374-f1c569c1affe`** (APAC) — verified via `wrangler d1 info` (23 tables post-migration, 324 kB) and the `wrangler.jsonc` binding (`DB` → same UUID).
- **Pre-migration backup:** `/tmp/opencode/backups/qa-practice-lab-db-pre-0014-2026-11-17T10-58-08Z.sql` — 62,161 bytes, created 2026-11-17 15:58:15 +0500 (10:58:08 UTC), SHA-256 **`dd384d6d97c731902630cb50a3e809267d1182fbabb95ca7fedd1e21ccb1021c`**.
  - Contains `d1_migrations` 0001–0013 only; `app_meta.schema_version` = `13`; **zero** occurrences of `0014`/`events`/`service_state`/`webhook_deliveries`; 20 `CREATE TABLE` statements (pre-0014 schema).
  - Integrity verified by importing into a scratch SQLite database (`/tmp/opencode/backup-verify/verify.db`): opens cleanly, `schema_version` = 13, 13 migration rows, 20 application tables + `sqlite_sequence`.
  - Backup association: exported same-hour as the migration window from the same verified production UUID (content-verified); **kept outside Git, never committed, contents not published**. No existing backup was overwritten/deleted.
- Migration `0014_final_phase_lab.sql` was applied to production **before this session**; in-session verification: `d1_migrations` records `0014_final_phase_lab.sql` **exactly once** (14 rows total, no duplicates); `app_meta.schema_version` = **`14`**; the three expected tables exist (`events`, `service_state`, `webhook_deliveries`, all with `ON DELETE CASCADE` to `practice_sessions`); expected indexes present; pre-existing tables intact.
- **Stage E was NOT re-run** (migration already applied; re-applying would violate apply-once). **Stage D was completed as post-hoc verification only** — the pre-migration backup could not be taken by this session retroactively; the existing verified export above is the authoritative pre-0014 snapshot.
- No backup was restored, no other migration was applied, no data was manually patched.

### Deployment
- Cloudflare Pages project: **`qa-practice-lab`** (production branch `main`); alias `https://qa-practice-lab.pages.dev`.
- Deployment **`18db4007-3165-4cc1-a6e7-a0d26b1f8e81`** — Environment Production, Branch `main`, Source **`981176a`**, created ~2026-11-17 11:00 UTC ("35 minutes ago" at first inspection ~11:35 UTC); deployment URL `https://18db4007.qa-practice-lab.pages.dev`; previous production deployment remains `47680bf9-7290-4c8a-a5c9-25490dff7fc4` (Phase 7).
- `/api/health` reports `{"status":"ok","service":"qa-practice-lab","version":"0.2.0","database":"ok","schemaVersion":"14"}` (verified live 2026-11-17T11:39:45Z and re-verified during acceptance).
- **Stage F was NOT re-run** (a deployment from exactly the authorised source already existed); the build was rebuilt from `981176a` in this session and passed the full gate (below), confirming the deployed bundle is reproducible from the authorised source.

### Verification (this session)
- `npm run check` on `981176a`: lint clean; typecheck ×3 clean; **1477/1477 tests** (74 files) — matches the reviewed baseline.
- `npm run build` on `981176a`: clean; entry **`index-CLEs4WAj.js` 448.33 kB / gzip 137.54 kB** (byte-size identical to the reviewed build); `dist/` fresh from the authorised source.
- Health/schema: PASS (`schemaVersion` "14", `database` ok).
- Nine new frontend routes: all return **200** (`/performance`, `/performance/workspace`, `/performance/exercises/perf-bgn-baseline-01`, `/security`, `/security/demos`, `/security/exercises/sec-bgn-authn-01`, `/microservices`, `/microservices/simulator`, `/microservices/exercises/evt-bgn-guarantee-01`).
- OpenAPI: **3.1.0 / `info.version` 1.3.0 / 49 path keys / exactly 53 operations** (`labs/evaluate` = the 11th new operation + 10 microservices routes including `POST /api/v1/microservices/events/{id}/redeliver`); all Phase 3–7 operations present; zero error codes added (spot-checked).
- Performance lab: hub and workspace load and render (h1 “Performance Testing” / “Bounded load runner”); no functional load test was run against production (only inert rendering checks); the allowlist and caps are enforced in code server-side and client-side (unchanged since review).
- Security lab: hub, demos and exercise page render (h1 present); demonstrations are inert as implemented (SQLi preview inert; XSS iframe sandboxed; CSRF/header walkthroughs client-side) — no external calls observed.
- Microservices lab (production, fresh synthetic guest session): publish `order.created` (quantity 2, 12,990 cents) → 4 × process → **inventory reserved (2 units), payment captured 12,990 cents, webhook delivered (simulated HTTP 200), quota 4/100, `waiting` 0, `dead` 0**; `consistency` → `{"ok":true,"checked":1,"violations":[]}`; trace returns the full ordered 1→4 timeline; session isolation confirmed (cookie-less trace → 401 `session_required`; cookie-less overview → empty session-scoped payload, no data leakage).
- Phase 3–7 regression (read-only): storefront catalogue `/api/v1/categories` (8) ✓, `/api/v1/products` (12/page, paginated) ✓, product detail 200 ✓, search 200 ✓, bug-hunt list 34 ✓, synthetic demo accounts listed ✓, `/api/v1/orders` unauth → 200 guest empty ✓, `/api/v1/account` unauth → 401 ✓, `/api/v1/admin/inventory` unauth → 401 ✓, `/api/v1/practice/progress` 200 session-scoped ✓, `/api-reference` 200 ✓, `/api-lab` 200 ✓, `/database/exercises/sql-bgn-select-01` 200 ✓, `/contract` 200 ✓, contract endpoints present in contract ✓.
- Browser matrix (Chrome 155 headless, local machine): 152 route×theme×viewport checks attempted. **142 fully clean**; 145/152 returned HTTP 200; **7 entries hit transient local-network failures** (`net::ERR_QUIC_PROTOCOL_ERROR` / `ERR_CONNECTION_RESET`) concentrated on `/performance*`; **1 favourable re-attempt succeeded** (light/1440 `/performance`: 200, h1 present, no overflow, 0 JS errors) but the machine's egress to the edge hardened into a persistent block for Chrome mid-session, so the remaining 6 network-failed combinations could not be re-verified from this machine (curl against the same URL returned 200 at the time). **F10:** `/api-reference` overflows horizontally by 186 px at exactly 375×812 in both themes (table min-content width from `.property-table` `white-space: nowrap` mono cells → `.api-endpoint` computed width ≈ 495 px) — **reproducible locally against the production build**, **pre-existing since Phase 5** (verified identical in the deployed Phase 7 source `8000b77`; the final phase never touched `src/features/api-reference/` or `src/styles/pages.css`). Found and reproduced by this session; it is **not** one of the accepted F1–F9 findings; it violates the “no horizontal overflow” acceptance item for one route at the smallest width. **Not fixed.**
- No uncaught console errors apart from the network flakes above; all console-error noise is expected 401/403s from signed-out browsing.
- Probe-row cleanup: production contained synthetic rows from the release smoke and from acceptance browsing — 57 guest sessions (ids 27–83; includes the deployer's post-migration smoke session 27 and this session's browsing sessions 33–82 and microservices smoke session 83), 57 empty carts, 8 simulator events, 20 `service_state` rows, 2 `webhook_deliveries` rows, 29 in_progress `hunt_attempts`. Zero orders, zero cart items, zero checkout/customer/inventory linkages. **Deleted `practice_sessions` ids 27–83 (cascading; 167 rows written). Post-cleanup: 26 sessions / 26 carts / 0 events / 0 service_state / 0 webhook_deliveries / 24 hunt_attempts (all pre-existing, ids ≤ 26) / products 42 / customers 5 — all pre-release data intact; `schema_version` remains 14.** Historical/learner data untouched.
- Browser coverage: **Chrome only** (Firefox/WebKit never exercised); headless-Chrome network access to the edge degraded mid-acceptance (QUIC/connection-reset block) and capped re-verification. Record Firefox/WebKit as **untested**.

### Accepted findings (preserved — none fixed in this release)
F1 (LOW — overlapping event processing can race within one learner's session);
F3 (LOW — failed selection evaluation can disclose expected option ids);
F4 (INFO — OpenAPI over-declares an unreachable 401 for publish/process);
F5 (INFO — missing `webhook_deliveries.event_id` index, acceptable at practice scale);
F6 (INFO — bounded overshoot in concurrent publish quota/sequence);
F7 (INFO — cooperative 150-request cap can overshoot by #VUs − 1);
F8 (INFO — minor copy wording in SecurityDemosPage);
F9 (INFO/MODERATE — pre-existing moderate Dependabot alert on the default branch; not re-verified this session — no `gh` CLI available; not addressed).
**F10 (this session; reproducible, pre-existing):** `/api-reference` horizontal overflow at 375 px (see above). **F10 disposition (2026-11-17): accepted by maintainer as a pre-existing maintenance defect; no CSS change and no redeploy. Retain for necessary maintenance only.**

### Dependabot
Moderate alert on default branch pre-exists (F9). No dependency changes were made or may be made in this release.

### Browser coverage & limitations
Chrome 155 headless only. Firefox and WebKit untested (unchanged limitation). Local
network to the edge hardened into a persistent Chrome block mid-acceptance; 6
route×theme×viewport combinations (all `/performance*`) were verified in earlier loads or
via curl but could not be re-rendered after the block. The Cloudflare edge may also
rate-limit headless-browser egress — future acceptance runs should expect this and pace
route visits.

### Project closure
- **All planned feature phases (1, 2, 2.5, 3, 4, 5, 6, 7, 8/final) are implemented, merged, deployed and verified on production.**
- **No additional feature phases are planned.** Only necessary bug fixes and maintenance remain.
- Final production state: `https://qa-practice-lab.pages.dev` — deployment `18db4007-3165-4cc1-a6e7-a0d26b1f8e81`, source `981176a`, D1 `qa-practice-lab-db` (`928b4ed6-6284-46a2-b374-f1c569c1affe`) `schema_version` **14**, migrations 0001–0014.
- Backup retained at `/tmp/opencode/backups/qa-practice-lab-db-pre-0014-2026-11-17T10-58-08Z.sql` (SHA-256 `dd384d6d97c731902630cb50a3e809267d1182fbabb95ca7fedd1e21ccb1021c`) — outside Git; do not delete yet.
- Release documentation is **pushed** to `origin/main` (release record `a936017` on 2026-11-17, plus this F10-acceptance record). Production deliberately remains on deployment `18db4007`, source `981176a`, `schema_version` 14.

### Release documentation
Updated in this pass: `PROJECT_STATE.md` (this §20),
`README.md` (production pointer → release), `AGENTS.md` (final state),
`docs/final-phase-performance-security-distributed-testing-plan.md` (checklist + release record).
The release record was pushed to `origin/main` as `a936017` (2026-11-17, fast-forward) and
this F10-acceptance clarification is committed and pushed on top of it. Working tree clean.

### Exact next action
**Resolved 2026-11-17 (closure).** The maintainer decision was recorded as acceptance:
**F10 disposition (2026-11-17): accepted by maintainer as a pre-existing maintenance defect; no CSS change and no redeploy. Retain for necessary maintenance only.**
**Superseded 2026-12-01:** the maintainer reopened F10 and it is now fixed in
`src/styles/pages.css` (`.api-endpoint { min-width: 0 }`) — see §44. No deploy has been made.
Release documentation (`a936017`) is on `origin/main`; local `main` == `origin/main`.
Production remains on deployment `18db4007`, source `981176a`, `schema_version` 14 — untouched.
All planned feature phases are complete; no additional feature phases are planned; only
necessary bug fixes and maintenance remain.

## 21. Comprehensive UI/UX audit (2026-11-17) — audit-only; NO application changes applied

> **How to read this section.** A full evidence-based UI/UX audit of the completed platform
> was performed on 2026-11-17 (branch `main` @ `297a030`, clean tree, existing local
> `wrangler pages dev` on `:8788` serving the production build of the audited HEAD —
> byte-current by asset hash `index-CLEs4WAj.js`). **Audit-only: no source, CSS, token, route,
> dependency, migration, deploy or production write occurred.** Local browser verification via
> headless Chrome 155 over raw CDP (no installed tooling): 41 routes machine-swept at
> 1440×900 / 1280×800 / 768×1024 / 390×844 / 375×812 in light and dark themes (overflow, h1,
> console errors); 41 screenshots captured in `docs/audit-screenshots/`; keyboard/focus,
> landmark, unlabeled-control and token-contrast probes; one local bug-hunt start→reset cycle
> (local D1 only, restored to clean). All screenshot paths cited in the reports exist on disk.

### Deliverables
- `docs/ui-ux-audit.md` — comprehensive audit (baseline, IA, 12 first-time-user walkthroughs,
  visual/readability, responsive matrix, a11y, design-system review, **24-entry finding register**).
- `docs/ui-ux-route-inventory.md` — route inventory + inspection status/coverage + sweep table.
- `docs/ui-ux-redesign-recommendations.md` — A–H: executive summary (five biggest problems),
  proposed IA (Start / Practise / Labs / My work), visual-hierarchy plan, first-run onboarding
  spec, component consolidation list, significant-vs-targeted pages, R1–R4 roadmap with
  dependencies, and an explicit do-not-change list. Functionality/routes/architecture preserved.

### Findings summary (register F-001…F-024; zero P0)
- **P1 (7):** F-001 flat 15-item sidebar grouping; F-002 "next step" duplicated three ways;
  F-003 systemic stale pre-launch copy (e.g. "Scenario exercises are not runnable yet",
  "twenty-four scenarios / six guides", Tracks "121 exercises not runnable", About describing
  shipped labs as future, nav Progress "Demo progress"); F-004 six competing exercise
  catalogues, no unified index; F-005 lab-hub instruction text renders with **zero separation**
  between bold lead-in and body ("Pick the endpointOnly…") in LabHub + ContractHubPage;
  F-006 `/api-reference` horizontal overflow at 375 px (+186) / 390 px dark (+171) — re-reproduced,
  = accepted F10; F-007 `/progress` and `/practice` are unstructured walls of identical rows.
- **P2 (8):** F-008 no action/result surface distinction; F-009 nav label/spelling mismatches
  ("Catalog" vs "catalogue", opaque "Runtime status"); F-010 clean vs bug-hunt mode never
  explained pre-activation; F-011 missing breadcrumbs on meta pages; F-012 microcopy variance;
  F-014 `READY` tag contrast 4.46 (< 4.5); F-015 global search covers scenarios only; F-016
  About is unnavigable + wrong; F-017 guest durability not signposted; F-021 cart chrome
  blurs platform purpose.
- **P3 (6):** F-013 h1→h3 skip on `/scenarios`, `/shop`; F-018 36 px small-button targets;
  F-019 hand-drawn icon optical inconsistency; F-012/F-020 as logged. Passes: F-022/F-023/F-024
  (console errors: **zero** on all swept routes, both themes; 404 renders branded).
- Verified good & preserved (do-not-change list in recommendations doc §H): token architecture,
  dark theme, workspace-surface panels, self-hosted variable fonts, focus-visible/skip-link/
  reduced-motion/forced-colors, mobile drawer focus trap, empty states, single-h1 discipline,
  server-side rubric transparency, search `/` shortcut, localStorage keys, mode-banner semantics.

### Verdict
Functionally dense, informationally flat: correct-but-unanimated hierarchy, 12 px structural
typography, one card grammar, and pre-launch copy never updated — first-time users cannot
form a truthful mental model of what the platform is or what to do next. Fixable by copy
honesty + IA regroup + two-surface hierarchy; **no design-system replacement needed.**

### Exact next action
Await maintainer decision on audit outcome. Recommended (in order, per recommendations R1–R4):
authorize only R1 (truth & breakage sweep — copy honesty registry, LabHub consolidation,
F10 fix if F10 un-accepted, contrast/heading fixes) as a maintenance-class milestone; treat
R2–R4 as a separately authorized redesign phase. No code changes may land before that decision.
Production remains untouched: deployment `18db4007-…`, source `981176a`, D1 `schema_version` 14.

## 22. R1 — UI/UX trust & presentation fixes (2026-11-17) — IMPLEMENTED, UNCOMMITTED, NOT DEPLOYED

> **How to read this section.** The maintainer authorised R1 only ("R1 —
> UI/UX Trust and Presentation Fixes"), the first authorised UI/UX
> implementation milestone, on the existing `ui-ux-redesign` branch. R2–R4
> remain unauthorised. Work was done against the R1 brief with the audit
> (`docs/ui-ux-audit.md`), recommendations (`docs/ui-ux-redesign-recommendations.md`)
> and route inventory (`docs/ui-ux-route-inventory.md`) as inputs. Every audit
> finding was verified against the current source before changing anything —
> note the audit was run on `main` @ `297a030`, and several copy claims had
> already become stale in different ways by the time R1 ran.

### Scope delivered
- **A. Stale/misleading pre-launch copy corrected (audit F-003/F-009, partial F-016/F-012):**
  - `DashboardPage`: hero now derives counts from data ("Twelve learning tracks,
    53 catalogued scenarios — 39 ready to run — and 11 practical guides"); the
    under-path note now states 39 of 53 are runnable today; the catalogue
    section description no longer calls scenarios "placeholders".
  - `TracksPage`: the note no longer claims exercises are not runnable; states
    121 mapped exercises and the derived 39-of-53 runnable figure.
  - `TrackDetailPage`: generic track note and the "Scenarios in this track"
    description corrected (availability is labelled per card).
  - `AboutPage`: "What works today" rewritten — 34 runnable bug-hunt exercises,
    5 clean non-hunt exercises (catalogue pagination, session expiry,
    contract-consumer drills), 96 scored lab exercises across the five hands-on
    labs, 14 remaining placeholders; "What comes next" no longer describes the
    shipped SQL sandbox or performance exercises as future work.
  - `PracticePage`: "Practice formats" now shows truthful per-format status
    (4 of 6 live: manual lab, API console, SQL sandbox, performance baseline —
    ready tags; UI automation target and accessibility audit — not available);
    safety-boundaries blurb reworded (no longer "later practice features").
  - `GuideDetailPage`: stale "Exercises are still placeholders" callout replaced
    with "Put the guide to work" (related exercises carry real status labels).
  - `RecommendedPath`: "remaining 18" corrected to a derived count (14).
  - `ScenariosPage` header description ("Every planned exercise…" →
    "Search the scenario catalogue…"), `NotFoundPage` recovery link detail,
    `navigation.ts` descriptions made factual (Catalog, Practice, Progress) —
    labels unchanged (renames are R2 scope).
  - `ContractHubPage`: "How to practice" markup fix (see B) and stale
    `Operations` fact corrected 42 → 53 (OpenAPI is now 1.3.0 / 53 operations).
  - No counts were invented; every number above was verified against the data
    modules or `public/openapi.json` in this session.
- **B. Lab instruction spacing fixed (audit F-005):** `LabHub.tsx` and
  `ContractHubPage.tsx` now render `<strong>Title.</strong> detail` with an
  explicit space (matching the already-correct `DatabaseHubPage`), and
  `.database-step-copy` is defined in `src/styles/database.css`
  (`display: block; min-inline-size: 0`) so the separation is enforced at the
  styling layer too. Content, functionality and responsive behaviour preserved.
- **C. Visual/accessibility defects (audit F-014, F-013):** `--green-700`
  darkened to `#146c34` (identical to the existing `--green-800`; light-theme
  `--run` pairs that sat at 4.46:1 on green-50 now measure 5.79:1; comment
  added in `tokens.css`). `sr-only` h2 added before the card grids on
  `/scenarios` and `/shop` — heading-skip probe now reports 0 skips on both
  (was 1 each). Focus-visible, keyboard, screen-reader, forced-colors and
  reduced-motion support untouched.
- **Explicitly excluded and NOT touched: F10** (`/api-reference` 375 px
  horizontal overflow — maintainer-accepted pre-existing maintenance defect).
  `/api-reference` was not modified and was not in the R1 verification matrix.

### Verification
- `npm run check` — ESLint clean; typecheck ×3 clean; **1477/1477 tests pass
  (74 files)**. `npm run build` — clean (entry `index-B9mBnHKz.js`, 448.47 kB /
  gzip 137.59 kB).
- Browser (headless Chrome 155 over raw CDP, local `wrangler pages dev` on
  `:8788` serving the R1 build; 17 R1-affected routes × 1440/375/768 light,
  1440/390 dark — 85 renders): **0 horizontal overflow, 0 console errors,
  single h1 on every render.** Heading-sequence probe: 0 skips on `/scenarios`,
  `/shop`. READY-tag computed contrast on `/scenarios`: light 5.79:1, dark
  11.02:1 (AA pass at 12 px). Visual inspection: `/performance` dark,
  `/security` light, `/contract` light, `/microservices` dark (how-to blocks
  read correctly), `/scenarios` light. Content probes confirmed all new copy
  renders (dashboard hero, tracks note, practice formats, about, recommended
  path, guide callout).
- Not performed/unavailable (do not overclaim): Firefox/WebKit; screen-reader
  testing; 200% zoom; the audit's interactive substates beyond its probes;
  `/orders/:reference` and `/account/orders/:reference` remain unrendered (no
  checkout performed); F10 re-verification deliberately out of scope.
- `docs/ui-ux-route-inventory.md` gained a clearly-labelled **post-change
  verification addendum (R1, 2026-11-17)**; the original audit rows and
  screenshots are preserved verbatim.

### Files touched (all uncommitted, branch `ui-ux-redesign`)
`src/styles/tokens.css`, `src/styles/database.css`, `src/features/labs/LabHub.tsx`,
`src/features/practice/RecommendedPath.tsx`, `src/lib/navigation.ts`,
`src/pages/AboutPage.tsx`, `src/pages/ContractHubPage.tsx`,
`src/pages/DashboardPage.tsx`, `src/pages/GuideDetailPage.tsx`,
`src/pages/NotFoundPage.tsx`, `src/pages/PracticePage.tsx`,
`src/pages/ScenariosPage.tsx`, `src/pages/ShopPage.tsx`,
`src/pages/TrackDetailPage.tsx`, `src/pages/TracksPage.tsx`,
`docs/ui-ux-route-inventory.md`, `PROJECT_STATE.md`.
Audit deliverables (`docs/ui-ux-audit.md`, `docs/ui-ux-redesign-recommendations.md`,
`docs/audit-screenshots/`, this file's audit entry §21) preserved untouched.

### State and next action
No commit, push, merge, PR, deploy or Cloudflare change was made; all R1 work
is uncommitted in the working tree alongside the pre-existing uncommitted audit
deliverables. **F10 remains open and accepted. R2 (navigation & IA regroup,
search scope, dashboard rebuild — per recommendations R2) is the next milestone
and requires separate maintainer authorisation. R3, R4 and M9 remain unauthorised.**

## 23. R2 — Navigation & Information Architecture Redesign (2026-11-17) — IMPLEMENTED, UNCOMMITTED, NOT DEPLOYED

> **How to read this section.** R2 was authorised by the maintainer on 2026-11-17
> ("R2 — Navigation & Information Architecture Redesign") for navigation,
> information architecture, exercise discovery and dashboard guidance only.
> R3, R4, M9 remain unauthorised. R1 and the audit deliverables are
> intentionally uncommitted and were preserved verbatim; R2 layers on top of them.

### Delivered
- **Grouped journey navigation (recommendations §B, Hybrid approach):** `src/lib/navigation.ts`
  now exports `navGroups` (Start → Overview + Learning paths; Practise →
  Exercises + Guides; Labs → Practice Shop, API console, API reference, SQL
  playground, Contract testing, Performance testing, Security testing,
  Microservices & events; My work → Bug hunts, Progress, Account) plus
  `utilityNavItem` (About & scoring, rendered at the shell foot). `primaryNav`
  is kept as a derived flat list. Sidebar and mobile drawer render the same
  four groups with headings; two-level maximum; staff gating unchanged
  (Inventory appended to Labs for staff only — untested without staff
  credentials); no routes removed or renamed — all renames are label-only and
  deep links are untouched. Mobile drawer keeps the focus trap, Escape
  handling, focus restore and scrollability; desktop collapsed mode hides
  headings/labels as before. New CSS: `.side-nav-group`, `.mobile-nav-group(-heading)`.
- **Label-only renames:** Tracks→Learning paths (`/tracks`), Catalog→Exercises
  (`/scenarios`, h1 now "Exercises"), API Lab→API console, API Reference→API
  reference, Database→SQL playground (`/database`), Contract Testing→Contract
  testing, Performance→Performance testing, Security→Security testing,
  Microservices→Microservices & events, Practice→Bug hunts (`/practice`, h1
  now "Bug hunts"), About this build→About & scoring (`/about`, h1 renamed),
  footer link and Progress empty-state link updated to match. Breadcrumb
  snippets aligned (`Exercises`, `Learning paths`, `Practice Shop`) and new
  breadcrumbs added on `/tracks`, `/scenarios`, `/guides`, `/practice`,
  `/shop`, `/about` and the 404 — every non-root page probed now carries one;
  the root dashboard intentionally does not (F-011).
- **Global search (recommendations R2.2):** new pure client-side index
  `src/lib/siteSearch.ts` (scenarios, guides, labs destinations; AND-semantics
  token match, title-weighted scoring, per-type cap of 4, no backend, no
  persistence) with unit tests `tests/lib/site-search.test.ts` (7/7). The top
  bar is now an accessible combobox (`role="combobox"`, `aria-expanded`,
  `aria-controls`, `aria-activedescendant`, `aria-autocomplete="list"`) with a
  `role="listbox"` panel grouped Exercises/Guides/Labs, type identification
  via group headings plus readiness context on every option, ArrowUp/Down
  cycling (wraps), Enter activation, Escape-to-clear (preserved), click-outside
  close, no-results state with a catalogue-search link, and a "See all
  catalogue matches" footer. `/` shortcut and its ≥1024 px gating preserved;
  plain Enter remains a catalogue fallback. Verified end-to-end over CDP.
- **Exercise discovery:** `/scenarios` is now the single user-facing
  discovery hub — breadcrumb, `Exercises` h1, a visible "Scored lab exercises"
  section listing the five hands-on labs with live `.length` counts and
  data-derived hunt counts (`hunt-db-*`, `hunt-contract-*`, `hunt-perf-*`,
  `hunt-sec-*`, `hunt-event-*` from the wired scenario registry) linking to
  each lab, an API-console note, and the existing scenario catalogue grid
  (filters/sort/URL state untouched) beneath. No duplicate catalogue, no new
  route, no backend change. Heading skips on the page: 0.
- **Dashboard guidance (recommendations R2.3, minimally invasive):** the
  duplicated static "Your start path" stepper (F-002) is removed from the
  dashboard; it is replaced by `src/features/dashboard/NextStepPanel.tsx` —
  the first incomplete item on the single canonical recommended path
  (`getRecommendedPath()` + live `useProgress()`), honest
  loading/error/all-caught-up states, completion chip from server data,
  guest 7-day durability note with sign-in link only when `persistence ===
  'session'`, "See the full path" → `/practice`. `/practice` keeps the full
  Progress-aware `RecommendedPath` and is now titled Bug hunts; its duplicated
  "Available now" stepper was removed in R2 as well. Hero CTAs and all
  existing destinations preserved; experienced users keep one-click nav access
  to every lab. The dashboard catalogue-counts line now shows ready-to-run
  counts. Progress remains the frozen R3 target — the progress page itself was
  NOT redesigned.
- **Heading hierarchy (extends R1/F-013):** `/tracks` had the same h1→h3 skip
  (1) as `/scenarios` and `/shop`; fixed with an `sr-only` h2 — probe now
  reports 0 everywhere checked.

### Verification
- `npm run check` — ESLint clean; typecheck ×3 clean; **1484/1484 tests pass
  (75 files, incl. 7 new siteSearch tests)**. `npm run build` — clean (entry
  `index-DpNPjJNz.js`, 456.36 kB / gzip 140.45 kB).
- Machine sweep (17 affected routes × 1440/375/768 light, 1440/390 dark — 85
  renders): **0 overflow, 0 console errors, one h1 each**; heading-skip probe
  0 on /scenarios, /shop, /practice, /about, /guides, /tracks.
- Interactive CDP probes (all pass): breadcrumbs on 10 non-root routes;
  search panel groups/listbox role/activedescendant/Enter/plain-Enter/Escape/
  no-results link/`/` shortcut (≥1024 px)/click-outside close; drawer groups,
  scroll, Escape, focus restore to the menu button; sidebar groups + collapse
  toggle both ways; dashboard next-step panel from live guest progress (an
  IN PROGRESS chip on hunt 03 reflects real local session state); visual
  inspection of 7 screenshots (dashboard light/dark, exercises, bug hunts,
  search panel, drawer, collapsed rail).
- Limitations (do not overclaim): Chrome 155 only; Firefox/WebKit untested;
  screen readers untested; 200% zoom untested; staff-mode drawer/sidebar
  rendering untested (gating unchanged); the two `/orders/:reference` routes
  remain unrendered (no checkout performed); the local D1 gained anonymous
  practice-session rows from page probes (local only, never production).
- F10 (`/api-reference` 375 px overflow) remains excluded and unfixed; the
  route was not in the R2 matrix. `/api-reference` was not modified in R2.
- R1 corrections (copy, READY contrast, how-to spacing, h2 skips) preserved;
  audit deliverables untouched; everything R1+R2 uncommitted on
  `ui-ux-redesign`.

### State and next action
No commits, pushes, merges, PRs, deploys or Cloudflare changes; all work is in
the working tree alongside R1 and the audit deliverables.
**R3 (structure of practice & progress — progress-page rebuild, Bug hunts
consolidation, scenario catalogue redesign, About split) is the next
milestone and requires separate maintainer authorisation. R4 and M9 remain
unauthorised.**

## 24. R2 follow-up — Practice App separated from QA Labs (2026-11-18) — IMPLEMENTED, UNCOMMITTED, NOT DEPLOYED

> **How to read this section.** After R2 (§23), the maintainer authorised a
> focused follow-up on the same day: give the fictional e-commerce application
> (Meridian Outfitters) its own top-level navigation group, visually and
> structurally separate from LABS, and make the two account concepts explicit.
> R3, R4, M9 remain unauthorised. R1, R2 and the audit deliverables were
> preserved verbatim.

### Delivered
- **New PRACTICE APP group** (five journey groups total): `Meridian Storefront`
  (/shop), `Cart` (/cart), `Checkout` (/checkout), `Customer account`
  (/account/orders — `alsoMatch: ['/orders']`, so the order-confirmation page
  marks it active). Staff-only `Inventory` moved here from LABS (it is a
  Meridian Outfitters stock tool; the staff gate is byte-identical — role staff
  + active — and is NOT weakened). Labs now holds only the seven technical
  workbenches; the Shop entry was removed from it completely.
- **Account separation (brief §4):** MY WORK keeps `Account` (/account,
  `end: true`) described as "Demo sign-in and your learning profile" — the QA
  platform identity. PRACTICE APP carries `Customer account` (/account/orders)
  described as "The fictional shopper's order history". No routes changed, no
  new account system, no authentication changes; /account remains the topbar
  sign-in destination. Note the app has ONE synthetic identity shared by both
  surfaces — the distinction is now explicit in labelling, descriptions and
  active state, not duplicated infrastructure (splitting the profile pages
  would be new-feature work and was not authorised).
- **Distinct visual treatment:** PRACTICE APP renders in a dashed, sunken
  container with a shop glyph in the heading in both sidebar and mobile
  drawer; explanatory note "The fictional app under test — Meridian
  Outfitters" (sidebar: hidden in collapsed mode; collapse falls back to an
  icon-only rail as before — collapsed container is borderless/unpadded).
  Group heading icons (`navGroups[].icon`) added; no new tokens, fonts, icons
  or dependencies.
- **Group notes for all groups** (Start/Practise/Labs/Practice App/My work) —
  one plain line each, in sidebar and drawer.
- **Breadcrumbs:** store surfaces now read Dashboard / Practice App / …
  (Storefront, Cart, Checkout, Order confirmation, Order history, Order
  details ×3, Inventory staff). Platform `/account` stays Dashboard / Account.
  No store route inherits a LABS crumb; no lab route inherits a store crumb.
- **Search:** new `store` result type rendered as a "Practice app" group
  (Storefront, Cart, Checkout, Customer account — never as Labs). Labs group
  still matches only QA workbenches. `/` shortcut, listbox semantics,
  keyboard behaviour and ranking unchanged; placeholder now
  "Search exercises, guides, labs, store". Unit tests: 8/8 pass (one existing
  allowed-labels assertion extended with 'Practice app', plus one new
  store-group assertion).
- `isNavItemActive` gained an optional `alsoMatch: string[]` on NavItem
  (used only by Customer account); `primaryNav` stays as the derived flat list;
  staff item is appended to the PRACTICE APP group for staff only.

### Verification
- `npm run check` — ESLint clean; typecheck ×3 clean; **1485/1485 tests pass
  (75 files)**. `npm run build` — clean (entry `index-BMpeB-lo.js`,
  458.06 kB / gzip 140.96 kB).
- Machine sweep (17 affected routes × 1440/375 light, 1440/390 dark — 68
  renders): **0 overflow, 0 console errors, one h1 each** (one dark-seed flake
  re-ran clean).
- Probes (CDP, all pass): sidebar/drawer five groups in order; active states
  on all nested store routes and on platform `/account`; drawer scroll,
  Escape-close, focus-restore pattern (unchanged), five-group order; breadcrumb
  strings on 10 store/staff routes; search "Practice app" group present with
  store-only content, Labs group clean of store entries; collapsed rail
  icons-only; `/orders/ABC123` renders Order confirmation with Practice App
  crumb (direct URL; not followed through checkout).
- Limitations (do not overclaim): Chrome 155 only; Firefox/WebKit untested;
  screen readers untested; 200% zoom untested; staff-mode rendering untested
  (no staff credentials; gate unchanged); no checkout performed (order routes
  probed by URL only); dark-theme Practice App container verified at 1440 px
  via screenshots (`/tmp/opencode/r2-shots/sidebar-*`), not at 375 px.
- F10 (`/api-reference` 375 px overflow) remains excluded and unfixed; the
  route was not in the matrix. R1, R2 and audit deliverables preserved.
- Local D1 may hold anonymous practice-session rows from probes (local state
  only, never production).

### State and next action
No commits, pushes, merges, PRs, deploys or Cloudflare changes; all work is in
the working tree on `ui-ux-redesign`. **R3 and R4 remain unauthorised.**
**R3 is the next milestone and requires separate maintainer authorisation.**

## 25. R3 — Practice experience, progress dashboard & content consolidation (2026-11-18) — IMPLEMENTED, UNCOMMITTED, NOT DEPLOYED

> **How to read this section.** R3 was authorised by the maintainer on
> 2026-11-18 ("R3 — Practice Experience, Progress Dashboard & Content
> Consolidation"). R4 remains unauthorised. R1, R2, the R2 follow-up and
> the audit deliverables were preserved verbatim; R3 layers on top of them.
> F10 remains excluded (see below). No backend, API, D1, migration,
> scoring, hunt-engine or route changes were made.

### Delivered
- **Progress page rebuilt around a prioritised hierarchy (`/progress`, audit F-007):**
  - **Do this next** (`src/features/progress/DoThisNext.tsx`) — one prominent
    panel derived from the already-loaded progress payload (no second fetch):
    first exercise on the canonical recommended path with no submitted report
    (`findNextPathItem` added to `src/lib/recommendedPath.ts`; the dashboard
    `NextStepPanel` now uses the same helper), honest fixed-order/non-AI
    disclosure, guest 7-day durability note (sign-in link) or signed-in
    attribution note, `Start here` framing for zero-progress guests,
    all-caught-up state when every recommended report is submitted. The
    duplicated "Nothing recorded yet" zero-state callout was removed (the
    same starting point is now stated once, by Do this next).
  - **Overview** — existing StatTiles preserved plus a derived line ("reports
    submitted on X of N attemptable exercises") and the discovery progress
    bar. Discovery denominators are now the wired bug-hunt targets only
    (`hunt-*`, 34) — the 96 scored lab exercises carry no defects and would
    otherwise inflate the ceiling (fix applied client-side; the API payload
    is unchanged).
  - **Your work by area** — all seven lists replaced by six native
    `<details>/<summary>` collapsible sections
    (`src/features/progress/ProgressDisclosureSection.tsx`): Bug hunts & shop
    exercises, Database, Contract, Performance, Security, Microservices &
    Events. Each starts expanded only when the learner has at least one
    attempt in it (zero-activity profile renders zero open sections);
    summary shows honest per-area counts (`N of M started · R reported ·
    P in progress · D discovered`, or "Not started yet") plus a
    `reported/total` badge. Keyboard and screen-reader accessible out of the
    box (summary implicit button semantics; chevron rotation respects
    `prefers-reduced-motion`). Grouping and href resolution extracted to
    pure `src/features/progress/progressGroups.ts` (unit-tested); the
    duplicated Database/Contract hand-written sections and
    `LabProgressSection.tsx` were deleted in favour of one row renderer
    (`ProgressEntryRow.tsx`).
  - **Recent submissions** — kept to the 10 newest (server-side limit), the
    honest no-full-history note added; empty and loading/error states
    unchanged; every submission keeps its link to the relevant scenario.
  - **Integrity preserved:** no API/contract/scoring/migration changes;
    progress response shape untouched; guest TTL copy and banners unchanged;
    localStorage keys untouched; route contracts untouched.
- **Bug hunts landing (`/practice`, recommendations R3.2):**
  - New pre-activation explainer **Two modes, one shop** (Clean mode vs
    Bug-hunt mode cards with honest copy) plus a numbered four-step
    "how a bug hunt works" list (start → investigate with 3-level hints →
    file a report scored deterministically, discovery tracked separately →
    reset anytime, cart/orders kept).
  - Hunts are grouped for discovery by first-party surface
    (`src/features/practice/huntGroups.ts`, pure, unit-tested): Storefront &
    cart & checkout, Access/roles & accounts, Database, Contract,
    Performance, Security, Microservices & Events, with per-group hunt
    counts (unknown future ids bucket as "More hunts").
  - Live summary strip from server-side attempt state: "N of 34 attempted ·
    M with a submitted report · D discovered — See your progress" (rendered
    only once per-hunt statuses have loaded; never guessed).
  - Header description and CTA reframed for Bug hunts; the Bug hunts
    page keeps the full progress-aware RecommendedPath (dashboard links to
    it) and the hunt engine/controls/reset/scoring/report gates are
    byte-identical; HuntPanel now renders grouped lists with the same
    rows/actions as before.
- **Scenario catalogue discovery (`/scenarios`):** "How to read this
  catalogue" callout — clean vs bug-hunt modes, what READY means,
  placeholders honesty, quick URL-state links (`?hunt=available`,
  `?mode=clean`, `/about#evaluation`), filters-in-URL note. Search,
  filtering, sort, URL state, R2 labs section and all card behaviour
  preserved; no new routes or data sources.
- **About & scoring (`/about`):** "On this page" anchor nav (What works
  today / What comes next / How long progress lasts / Learning &
  evaluation); sections gained `id` + `tabIndex={-1}`; **What comes next**
  now explicitly labelled "Planned — not shipped" (nothing below the fold
  presented as shipped); scoring section gained a chips sub-nav (The ten
  checks / Verdict bands / Discovery vs score / Hints & reveals) and
  `scroll-margin-top` on rubric headings; rubric, verdict bands and copy
  preserved verbatim; accurate product claims and R1 copy retained.
- **Accessibility:** collapsible controls expose state natively; one h1 per
  page preserved; focus-visible, reduced-motion, forced-colors, landmarks,
  sr-only and single-h1 discipline untouched; touch targets and heading
  order preserved; no colour-alone signalling added.

### Verification
- `npm run check` — ESLint clean; typecheck ×3 clean; **1504/1504 tests
  pass (77 files; 19 new tests across `progress-groups`, `hunt-groups` and
  the extended `progress-page` suite).** One transient failure appeared in a
  single run (1 test in a time-sensitive server suite); four subsequent
  full runs were green (1504/1504 each), consistent with the known
  second-boundary sensitivity of the rate-limit/TTL assertions — no
  R3-related test ever failed. `npm run build` — clean (entry
  `index-HFmx9THp.js`, 458.13 kB / gzip 140.96 kB).
- Machine sweep (7 affected routes × 1440 light, 768 light, 375 light,
  1440 dark, 390 dark — 35 renders): **0 horizontal overflow, one h1, zero
  console errors**. `/progress` renders ~2.2k px (zero state) and ~3.1k px
  (populated) vs ~12.3k px before R3.
- Browser probes over raw CDP (fresh Chrome profile, local `wrangler pages
  dev` on :8788, local D1 only): **100/100 checks** — guest-no-progress
  (Do this next, zero open disclosures, honest counts, empty submissions),
  partial progress (hunt start → report submit through the real UI →
  attempt counted, Do this next advanced past step 1, ≥1 disclosure open,
  recent submissions populated, verdict chip SOLID), discovery earned on the
  submitted hunt, keyboard disclosure toggle (Enter opens/closes), bug-hunt
  start → reset cycle restored to clean, Bug hunts explainer/groups/summary
  rendered, catalogue `?hunt=available` (34 wired hunts) and `?mode=clean`
  quick links plus legend, About anchors (`#what-works`, `#what-comes-next`,
  `#durability`, `#evaluation`, `#rubric-checks`, `#verdict-bands`,
  `#discovery-vs-score`, `#hints-and-reveals`) and `#evaluation` hash
  focus/scroll, console clean on `/`, `/practice`, `/progress`, `/scenarios`,
  `/about`.
- Visual inspection (viewport screenshots): zero + populated `/progress`
  (light 1440), `/progress` 375 px (no overflow, sections stack, badge
  hidden), `/progress` dark 1440, `/practice` explainer + hunt groups
  (1440 light and dark), `/about` header + TOC (light).
- Manipulated local state only: one local hunt start → report submission →
  reset cycle on a throwaway anonymous local session (rows persist in local
  D1 only, never production).
- Limitations (do not overclaim): Chrome 155 only; Firefox/WebKit untested;
  screen readers untested; 200% zoom untested; staff-mode rendering
  untested (gate unchanged); order routes not rendered (no checkout
  performed); interactive hunt substates beyond the start→report→reset
  flow not exhaustively exercised; `/api-reference` untouched and **F10
  remains open, accepted and deliberately unfixed — F10 was explicitly
  excluded from R3 and is unfixed**; local D1 holds anonymous scratch
  session rows from probes (local only).

### Files changed (all uncommitted, branch `ui-ux-redesign`)
`src/features/dashboard/NextStepPanel.tsx`,
`src/features/progress/ProgressDashboard.tsx` (rewritten),
`src/features/progress/LabProgressSection.tsx` (**deleted**),
`src/features/progress/DoThisNext.tsx`,
`src/features/progress/ProgressDisclosureSection.tsx`,
`src/features/progress/ProgressEntryRow.tsx`,
`src/features/progress/progressGroups.ts`,
`src/features/practice/HuntPanel.tsx` (grouped lists + live summary strip),
`src/features/practice/huntGroups.ts`,
`src/lib/recommendedPath.ts` (`findNextPathItem`),
`src/pages/PracticePage.tsx` (explainer + steps),
`src/pages/ScenariosPage.tsx` (legend callout),
`src/pages/AboutPage.tsx` (anchors, TOC, planned-vs-shipped),
`src/styles/pages.css` (disclosure + overview),
`src/styles/components.css` (hunt groups, mode cards, TOC, subhead
scroll-margin),
`tests/pages/progress-page.test.tsx` (extended),
`tests/lib/progress-groups.test.ts`, `tests/lib/hunt-groups.test.ts`,
`PROJECT_STATE.md`, `docs/ui-ux-route-inventory.md` (post-R3 addendum).
Audit deliverables (`docs/ui-ux-audit.md`,
`docs/ui-ux-redesign-recommendations.md`, `docs/audit-screenshots/`, §21)
preserved verbatim.

### State and next action
No commits, pushes, merges, PRs, deploys or Cloudflare changes; everything
is in the working tree on `ui-ux-redesign` alongside R1, R2 and the audit
deliverables. **R1, R2 and the R2 follow-up remain intact. F10 remains open
and accepted. R4 (visual system polish — typography floor, two-surface
grammar, icon normalisation, density) is the next milestone and requires
separate maintainer authorisation.**

## 26. R4 — Visual Polish (2026-11-18) — IMPLEMENTED, UNCOMMITTED, NOT DEPLOYED

> **How to read this section.** R4 was authorised by the maintainer on
> 2026-11-18 ("R4 — Visual Polish") following R1–R3. R1, R2, the R2
> follow-up, R3 and the audit deliverables were preserved; R4 layers on top
> of them. No backend, API, D1, migration, scoring, hunt-engine, auth or
> application-data changes were made. No routes were added, removed or
> redirected; no dependencies were added (no icon package); the existing
> hand-written CSS and inline-SVG icon approach was kept. **F10
> (`/api-reference` 375 px horizontal overflow) was explicitly excluded
> again — it was not investigated, not modified and remains accepted, open
> and unfixed.** Everything remains UNCOMMITTED on `ui-ux-redesign`.

### What changed, by area

**1. Visual hierarchy / two-surface grammar (audit F-008, recommendation
R4.1).**
- New `.panel-sunken` (components.css) — sunken = results/reference/inline
  output; applied to: About & scoring reference panels (×4), guide TOCs,
  code examples, rubric and verdict-band lists. (`.panel-inset` was added,
  then removed — no consumer; no dead CSS shipped.)
- Empty states (`.state`) now render as sunken dashed wells with
  `--text-meta` body text (was 0.84 rem), `--text-h3` heading (was
  1.05 rem) and a 52 ch measure.
- Selected/active surfaces consume the tinted `--surface-selected` step
  consistently: dark + workspace `--surface-selected` retuned `night-600` →
  `night-700` (subtler, matches the light theme's slate-150 step; emphasis
  still carried by the 2 px inset accent bars and semibold weights); the
  active hunt row (`[aria-current='true']`) and the active filter chip
  (`.filter-chip-active`) now use the tinted selection step instead of the
  amber warning tint / sunken surface.
- **One primary (solid) CTA per view audited app-wide**; competing solids
  demoted to `button-secondary`: `/scenarios/:id` header action
  (back-to-catalogue; the hunt/API-Lab slot keeps the solid),
  `/guides/:guideId` and `/tracks/:trackId` header actions, `/api-reference`
  header action ("Go to the API Lab instead"; the list-end "Open the API
  Lab" keeps the solid), Contract Validate error action ("Try again"),
  the microservices simulator's "Process due events" (Publish stays solid),
  and the dashboard's NextStepPanel "Open the exercise" (the hero "Find a
  scenario" remains the dashboard's solid CTA). Verified: lab hubs (
  Contract/Database/Performance/Security/Microservices) each carry exactly
  one solid CTA; 404 carries one solid CTA; error/empty states keep their
  single contextual CTA.
- **Lab-hub page titles** now use `--text-h1-lab` (2.25 rem) via a new
  optional `PageHeader className` prop (SSR-safe); applied in LabHub,
  ContractHubPage, DatabaseHubPage.

**2. Typography & readability (recommendation R4.2, §C.1).**
- New tokens `--text-kicker` (0.8125 rem / 13 px) + `--leading-kicker`; all
  structural mono labels — kickers/eyebrows, tags, stat labels, fact keys,
  field + report + checkout labels, table headers (API property tables, SQL
  results/schema tables), nav/group headings, disclosure badges — moved from
  12 px to 13 px and normalised to weight 600.
- Helper/error text moved to `--text-meta` (0.875 rem):
  `.mode-banner-error-text`, `.hunt-row-link`, `.field-hint`,
  `.hint-toggle-note`, `.api-endpoint-block h4`.
- `.tag` height 1.5 → 1.6 rem (13 px uppercase caps).
- 12 px (`--text-micro`) intentionally retained only for genuinely
  secondary captions/counts (kbd, hint counters, dense SQL table internals,
  schema explorer lists, mono paths).

**3. Density variants (recommendation §C.4, R4.2).** Implemented as an
attribute, never a global setting, with zero persistence:
`[data-density="compact|cozy|spacious"]` override the new component tokens
`--list-gap` (0.4 / 0.6 / 0.9 rem), `--row-pad-y` (0.45 / 0.7 / 1 rem) and
`--row-pad-x` (0.75 / 1 / 1.25 rem) plus `--card-pad` (1 / 1.5 / 2 rem) and
`--panel-gap` (0.75 / 1 / 1.5 rem); cozy is the `:root` default and equals
the previous values. Consumed by shared rows/lists: `.card-stack`,
`.scenario-row(-list)`, `.guide-row`, `.start-step`, `.start-path-list`,
`.progress-exercise`, `.hunt-row`. Applied: **compact** on `/progress`
exercise lists, `/practice` hunt lists and the dashboard recommended-row
list; **spacious** on the guide article (wider section rhythm). Technical
workspaces untouched (SQL playground, simulator, contract/security labs
keep their density).

**4/5. Cards, panels, selected states, icons.** Cards/panels normalised
per the grammar above; `.report-result` (already sunken) untouched; icons
normalised to the two optical sizes **16 px** (inline/rows/chips/controls)
and **20 px** (nav/sidebar/drawer items, top-bar actions, theme toggle,
empty-state glyphs) — the 12/13/14/15/17/18/19/22 px values are gone;
`Icon.tsx` keeps its uniform 1.75 stroke; no icon dependency added;
alignment with labels verified via screenshots.

**6. Interaction & responsive polish (recommendation R4.3).** Footer now
reads `QA Practice Lab · v0.2.0` with a `Changelog & scoring` link to
`/about` (all routes); nav/drawer/sidebar structure, focus-visible ring,
skip link, `sr-only`, forced-colours, reduced-motion, drawer focus trap —
all preserved verbatim; 404 "three popular destinations" (R2) remain in
place — R4.3's 404 item was already satisfied and is unchanged; hover/
focus/active/disabled/selected states kept consistent via the shared
tokens; touch targets unchanged (`--control-h` 2.75 rem).

**7. Guest & empty-state consistency (F-017, recommendation R4.4, D.6).**
Guest durability copy added to the guest empty states on `/account`,
`/account/orders` and `/account/orders/:reference`: guests see the
7-day anonymous practice-session expiry and the no-migration rule. The
7-day durability wording remains accurate (matches `/about#durability`,
`/progress` guest banner and Do this next). **One honest-copy fix:** the
stale `/about` sentence "The dashboard still shows labelled demo figures"
was removed — the dashboard has shown real server progress since Phase 4;
the matching test assertion was inverted.

### Verification run (2026-11-18)

- `npm run check` — **green** (lint → typecheck ×3 → **1504/1504** tests,
  77 files), run three times (after implementation, after the `/about`
  copy + test edit, and after the not-found h1 fix).
- `npm run build` — clean; final entry `index-BA9US9FO.js`, 458.20 kB / gzip
  140.99 kB.
- Headless Chrome (Playwright; no repo dependencies added), fresh
  throwaway profiles, `domcontentloaded` + fixed wait:
  **35 routes** (`/`, `/tracks`, `/tracks/manual-testing`,
  `/tracks/not-a-track`, `/scenarios`, `/scenarios/api-catalog-pagination`,
  `/scenarios/not-a-scenario`, `/guides`, `/guides/guide-manual-test-design`,
  `/guides/not-a-guide`, `/practice`, `/progress`, `/about`,
  `/api-reference`, `/api-lab`, `/database`, `/database/playground`,
  `/database/exercises/not-an-exercise`, `/contract`,
  `/contract/exercises/not-an-exercise`, `/performance`,
  `/performance/exercises/not-an-exercise`, `/security`,
  `/security/exercises/not-an-exercise`, `/microservices`,
  `/microservices/exercises/not-an-exercise`, `/shop`, `/cart`, `/checkout`,
  `/account`, `/account/orders`, `/login`, `/not-a-page`) × {375×812,
  768×1024, 1024×768, 1440×900} × {light, dark} — every page renders
  **exactly one h1** and the `QA Practice Lab · v0.2.0` footer, with
  **zero console/page errors other than the expected unauthenticated
  `GET /api/v1/auth/me` 401 guest probe** and **zero horizontal overflow
  everywhere except `/api-reference` at 375 px in dark — F10,
  maintainer-accepted, excluded from R4; not investigated, not modified,
  not re-measured.** A final confirmation pass on the post-h1-fix build
  (35 app routes + `/api/health`, light 1440 / dark 375; 72 renders)
  reproduced the same result. `/not-a-page` renders the 404 view with
  HTTP 200 (SPA fallback, expected).
- Screenshots reviewed (1440 light/dark): dashboard, practice, progress
  (full page), about, guide detail, account, db playground, microservices,
  performance, contract, api-reference; plus 375 px scenarios/404/mobile
  drawer and 768 px practice. Themes render coherently; sidebar active
  state, kicker sizing, density and the footer were eyeballed in both
  themes.
- **Defect found and fixed during verification (pre-existing):** the
  invalid-id not-found detail branches rendered **zero headings** (no
  h1; `EmptyState` renders only an h2, `Callout` renders none) — breaking
  the site's single-h1-per-route discipline. Eight branches (`/scenarios/:id`,
  `/tracks/:id`, `/guides/:id`, `/contract/exercises/:id`,
  `/database/exercises/:id`, `/performance/exercises/:id`,
  `/security/exercises/:id`, `/microservices/exercises/:id`) now carry a
  visually-hidden `<h1 className="sr-only">`; verified in both themes ×
  four widths. No behaviour change; additive only.
- Keyboard check (headless Chrome, `/` light): Tab order reaches the skip
  link first (it becomes visible on focus), then the brand link, the global
  search, cart, account and theme toggle; every probed control shows the
  global `2 px solid` `:focus-visible` ring (the search field uses its
  designed `:focus-within` box-shadow instead). Reduced-motion emulation
  loaded fine; the reduced-motion CSS is unchanged and was not exhaustively
  re-probed.
- `/progress` guest surface re-read from the R3 build (Do this next +
  durability note + disclosure lists with compact density) — unchanged in
  behaviour; compact density preserves the row layout at 1440 px.

### Limitations (do not overclaim)

Chrome only; **Firefox/WebKit untested**; **screen readers untested**;
**200 % zoom untested**; **reduced-motion not re-probed in a browser**
(the media query and every reduced-motion rule are unchanged); staff-mode
rendering untested (gate unchanged; no staff credentials exercised);
checkout completion and order routes (`/orders/:reference`,
`/account/orders/:reference`) not exercised (no checkout performed);
dark-theme `--surface-selected` eyeballed at 1440 px only; F10 remains
open, accepted and deliberately unverified; probe ran against local
`wrangler pages dev` + local D1, never production.

### Files changed this milestone (all uncommitted, branch `ui-ux-redesign`)
`src/styles/tokens.css` (`--text-kicker`, `--text-h1-lab`, density
component tokens + `[data-density]` blocks, dark/workspace
`--surface-selected`), `src/styles/{components,layout,pages,labs,contract,
database,workspace}.css` (type floor, wells, TOC surfaces, CTA/density
wiring, nav headings), `src/components/ui/PageHeader.tsx` (optional
`className`), `src/components/ui/States.tsx`, `ThemeToggle.tsx`, `Callout.tsx`,
`Tag.tsx` and ~45 app/icon sites (16/20 px normalisation), 
`src/components/layout/{AppShell,MobileNav,Sidebar,TopBar}.tsx`,
`src/pages/AboutPage.tsx`, `AccountPage.tsx`, `AccountOrdersPage.tsx`,
`AccountOrderDetailPage.tsx`, `ScenarioDetailPage.tsx`, `GuideDetailPage.tsx`,
`TrackDetailPage.tsx`, `ApiReferencePage.tsx`, `DashboardPage.tsx`,
`ContractValidatePage.tsx`, `ContractHubPage.tsx`, `DatabaseHubPage.tsx`,
`src/features/dashboard/NextStepPanel.tsx`,
`src/features/microservices/SimulatorConsole.tsx`,
`src/features/practice/HuntPanel.tsx`,
`src/features/progress/ProgressDisclosureSection.tsx`,
`src/features/labs/LabHub.tsx`, `tests/pages/about-page.test.tsx`,
`src/pages/ScenarioDetailPage.tsx`, `TrackDetailPage.tsx`,
`GuideDetailPage.tsx`, `ContractExercisePage.tsx`, `DatabaseExercisePage.tsx`,
`PerformanceExercisePage.tsx`, `SecurityExercisePage.tsx`,
`MicroservicesExercisePage.tsx` (visually-hidden h1 in not-found
branches),
`PROJECT_STATE.md`, `docs/ui-ux-route-inventory.md` (post-R4 addendum).
The full uncommitted tree still contains the R1–R3 milestones and the audit
deliverables verbatim.

### State and next action

No commits, pushes, merges, PRs, deploys or Cloudflare changes were made;
everything is in the working tree on `ui-ux-redesign` alongside R1–R3.
**R1–R4 are now all implemented on the working tree. F10 remains open,
accepted and unfixed. No R5 or further phase exists or is proposed; the
redesign work is complete pending maintainer review and any separate
authorisation for commit/merge/deploy.** The next step requires explicit
maintainer authorisation.

## 27. Post-R4 copy correction — commerce-mode terminology is contextual, not global (2026-11-18)

> **Scope of this entry.** A narrow terminology and UI-placement correction
> authorised after R4 ("UI Copy Correction — Clean Mode and Bug-Hunt
> Mode"). Not a redesign phase. No backend, API, D1, migration, scoring,
> hunt-engine, defect-injection, auth, persistence or routing changes;
> rendering scope and copy only. **All work remains UNCOMMITTED on
> `ui-ux-redesign`.** F10 remains excluded and unfixed.

### What was wrong
`<ModeBanner />` was mounted globally inside the app shell, so every page —
SQL playground, security lab, guides, dashboard, About — displayed
"Clean mode — the commerce app behaves as specified" with a "Hunt controls"
link, implying the whole lab runs in commerce Clean mode.

### What changed
1. **`src/components/layout/AppShell.tsx`** — the banner renders only when
   the current pathname matches the commerce Practice App prefix set
   (`/shop`, `/cart`, `/checkout`, `/orders`, `/account`, `/admin/inventory`,
   `/login`). Everything else — QA labs (database, contract, performance,
   security, microservices), API reference/lab, guides, tracks, dashboard,
   `/practice`, `/progress`, `/about`, 404 — renders no banner. Commerce
   surfaces match `/shop*`, `/cart`, `/checkout`, `/orders/:reference`,
   `/account`, `/account/orders`, `/account/orders/:reference`, `/login`,
   `/admin/inventory`.
2. **`src/features/practice/ModeBanner.tsx`** — copy aligned to the
   intended terminology. Clean:
   "<strong>Clean mode</strong> — shop normally. The commerce app behaves
   as specified; no deliberate defects are enabled." Bug-hunt:
   "<strong>Bug-hunt mode</strong> — {hunt title}. Deliberate defects are
   enabled — find and report unexpected behaviour." plus the
   contract-provider note for `hunt-contract-*` hunts. "Hunt controls →"
   link kept (commerce context only). Header comment rewritten.
3. **`src/pages/PracticePage.tsx`** — the two mode cards and the section
   description now carry the intended concise definitions ("Shop normally.
   The commerce app behaves as specified; no deliberate defects are
   enabled." / "Explore the same app with deliberate defects enabled.
   Find and report unexpected behaviour — wrong totals, stale stock,
   broken filters, boundary slips."); PageHeader description tightened.
4. **Unchanged:** mode activation, defect injection, hunt engine, scoring,
   /practice and /scenarios hunt-panel/mode-launch UIs, the catalogue
   legend callout, other labs' own execution-mode terminology (e.g. the
   microservices simulator's CLEAN status chip, security lab copy).
   Other labs' copy is unchanged.

### Verification (2026-11-18)
- `npm run check` — green (**1504/1504**, 77 files).
- `npm run build` — clean; entry **`index-YGOGZbMN.js`**, 458.41 kB / gzip
  141.09 kB.
- **96 renders** (24 routes × 1440×900 & 375×812 × light/dark): commerce
  routes show the banner; all 16 unrelated routes show none. One h1 and the
  v0.2.0 footer on all; zero unexpected console/page errors (only the
  expected `/api/v1/auth/me` 401 guest probe).
- **Local end-to-end**: started the cart-totals hunt from
  `/scenarios/manual-cart-totals`; `/shop`, `/cart`, `/checkout`, `/account`
  render the compact bug-hunt banner ("Bug-hunt mode — Order totals do not
  add up … find and report unexpected behaviour." + "Reset to clean");
  `/security` and `/database` render no banner; reset restores the clean
  banner. HuntPanel, HuntLaunchPanel and `/practice` mode cards unaffected
  in behaviour (UI verified by eye).
- Screenshots eyeballed (light/dark × 375/768/1440): `/shop` banner wraps
  cleanly on mobile; `/practice` renders both mode cards; security/database
  render with no banner.
- Local D1 only; no production contact.

### Limitations
Chrome only; Firefox/WebKit, screen readers and 200% zoom not re-tested;
`/orders/:reference` exercised only with an unknown reference (no checkout
performed); staff mode untested (gate unchanged); reduced-motion unchanged
and not re-probed; F10 untouched and excluded; local D1 holds throwaway
scratch session rows from the end-to-end probe (local only).

### State and next action
All R1–R4 work plus this correction remains in the working tree on
`ui-ux-redesign`; nothing was committed, pushed, merged, PR'd, deployed or
migrated; no branch was created. The next step requires explicit maintainer
authorisation.

## 28. Post-R4 mobile UI fix — `/shop` storefront (2026-11-18)

> **Scope.** Targeted responsive repair of the Meridian Storefront product
> grid on mobile, plus one adjacent shell fix forced by the same
> 320 px overflow. Not a redesign phase. No backend, API, D1, migration,
> scoring, hunt-engine, auth, persistence, route or content changes; only
> responsive CSS. **All work remains UNCOMMITTED on `ui-ux-redesign`.**
> F10 remains excluded and unfixed.

### Root cause (found by measurement, not by eyeballing margins)
`@media (max-width: 760px)` in `src/styles/components.css` overrode
`.product-grid` with `repeat(auto-fill, minmax(0, 1fr))`. With a zero
minimum track size the auto-fill algorithm created dozens of ~1 px columns
(measured: 17–42 tracks), so every product card rendered ~50 px wide and
~569 px tall, with horizontal overflow at 320–760 px — the "merged",
unreadable catalogue the maintainer reported. (At ≥761 px the desktop
`minmax(260px, 1fr)` rule was unaffected.) A second, smaller overflow
existed in the shared shell: at ≤400 px the topbar (brand mark + brand
copy + hamburger + actions) exceeded 320 px, producing a 46 px horizontal
scrollbar — visible on every route.

### What changed
1. **`.product-grid` (≤760 px)** now uses `minmax(0, 1fr)` — one full-width
   product card per row, deliberate on narrow screens; the broken
   auto-fill override was deleted. Desktop (≥761 px) unchanged.
2. **`.product-card`** gained `min-width: 0` (grid-item shrink
   protection for long unbreakable strings). Card borders, radius,
   `--surface` background, 1 rem grid gap and internal `--card-pad` were
   already correct and are unchanged.
3. **`layout.css`** — below **400 px** the brand copy (name + sub-line)
   hides, leaving the QA mark + actions; the bar fits every 320 px screen.
   At 400–640 px the previous appearance is preserved (brand-sub still
   hidden; wordmark stays).

### Verification (2026-11-18)
- `npm run check` — **green (1504/1504**, 77 files).
- `npm run build` — clean; entry `index-CRWZaeVp.js`, 458.41 kB / gzip
  141.10 kB.
- Computed-style sweep of `/shop` at 320/375/390/414/500/600/760/768/
  1024/1280 (light; dark spot-checked): below 761 px the grid is now a
  single `minmax(0, 1fr)` track; card widths 288–714 px;
  `scrollWidth === innerWidth` at **every** measured width. Pre-fix, the
  320 px viewport overflowed by 46 px and the grid collapsed into dozens
  of ~1 px tracks (cards ~50 px wide, ~569 px tall) at all widths ≤760 px.
  Desktop (≥761 px) layout is unchanged.
- Full-page screenshots reviewed at 320/375/390/500/760 px in light and
  375/500 px in dark: every product is an individual bordered card with
  clean separation; price/stock row, category meta and full-width
  add-to-cart button read clearly; out-of-stock state renders disabled
  correctly; pagination and footer intact; topbar shows mark-only at
  ≤400 px.
- Adjacent routes re-verified at 320 px (`/cart`, `/checkout`, `/security`,
  `/`): `scrollWidth === innerWidth`, one h1 each.
- Visual hierarchy (price `--text-h3` semibold tabular; stock kicker;
  category meta) and both themes unchanged in design language; no new
  colours, shadows, radii or spacing tokens introduced.
- Local `wrangler pages dev` + local D1 only; no production contact.

### Limitations
Chrome only; Firefox/WebKit, screen readers and 200 % zoom not re-tested;
the fix is CSS-only — machine sweeps re-verified overflow and h1 presence
at all measured widths; touch-target behaviour (buttons stay `sm` height /
full-width) unchanged.

### State and next action
All R1–R4 work, the copy correction and this storefront fix remain in the
working tree on `ui-ux-redesign`; nothing was committed, pushed, merged,
PR'd, deployed or migrated; no branch was created. The next step requires
explicit maintainer authorisation.

## 29. Final UI/UX audit closure — verification, disposition of all findings, Git preparation (2026-11-18)

> **Scope.** Closure of the 2026-11-17 comprehensive UI/UX audit
> (`docs/ui-ux-audit.md`) after the authorised R1–R4 redesign (§22–§26), the
> post-R4 commerce-mode copy correction (§27) and the post-R4 `/shop` mobile
> repair (§28). Not a new phase: **no new features, no R5, no backend/API/D1/
> migration/scoring/hunt-engine/auth/persistence/routing changes, no
> dependency changes, no design-direction changes.** The only repository
> changes made in this closure pass are documentation (this file, the
> route-inventory addendum) and one `.gitignore` rule for local audit
> screenshots. **F10 remains excluded.** Nothing was staged, committed,
> pushed, merged, deployed or migrated; no branch was created or changed.

### 29.1 The R1–R4 + follow-up programme — completion status

| Milestone | Delivered | Status |
|---|---|---|
| R1 — Truth & breakage sweep (2026-11-17) | §22: stale copy corrected, LabHub word-separation fix, READY contrast, heading skips | Implemented & verified (then and re-verified now — see 29.4) |
| R2 — Navigation & IA (2026-11-17) | §23: five journey groups (via the R2 follow-up), label renames, breadcrumbs, extended site search, Exercises discovery hub, dashboard NextStepPanel | Implemented & verified |
| R2 follow-up — Practice App separation (2026-11-18) | §24: PRACTICE APP group, `Customer account` vs `Account` split, dashboard/practice de-duplication preserved | Implemented & verified |
| R3 — Practice & progress structure (2026-11-18) | §25: `/progress` rebuilt (Do this next, 6 collapsible lab sections, 10 newest submissions), `/practice` Bug-hunts landing, catalogue legend, About anchors | Implemented & verified |
| R4 — Visual polish (2026-11-18) | §26: two-surface grammar, 13 px kicker floor, density variants, 16/20 px icon normalisation, one-solid-CTA, footer v0.2.0, guest durability notes, sr-only h1 on 8 not-found branches | Implemented & verified |
| Post-R4 copy correction (2026-11-18) | §27: commerce-mode banner is commerce-only; terms contextual | Implemented & re-verified now (banner scope probe, 29.4) |
| Post-R4 mobile fix — `/shop` (2026-11-18) | §28: ≤760 px one full-width column; topbar mark-only ≤400 px | **Implemented & re-verified now** (320/375/390/760 px, light & dark: 1 column, `scrollWidth === innerWidth`, 1 h1, 29.4) |
| Clean/Bug-hunt terminology correction | §27 (same change as above) — verified present in `AppShell.tsx` (commerce prefix set), `ModeBanner.tsx`, `PracticePage.tsx` | Implemented & verified |

### 29.2 Disposition of every audit finding (register F-001…F-024, hypotheses H-1…H-5)

Severity in brackets as logged in the audit.

- **F-001** (P1, flat 15-item sidebar) — **Fixed and verified.** Journey groups render
  (Start / Practise / Labs / Practice App / My work + foot utility entry); group
  headings probed live this session (staff account); collapsed rail and mobile drawer
  re-verified per R2/R2-follow-up.
- **F-002** (P1, three duplicated steppers) — **Fixed and verified.** One canonical
  recommended path (`getRecommendedPath()`) feeds both the dashboard `NextStepPanel`
  and `/practice`'s `RecommendedPath`; the two static duplicates were removed. Real
  server-side completion state shown.
- **F-003** (P1, stale pre-launch copy) — **Fixed and verified.** Copy corrected in R1;
  re-probed in the browser passes (R1–R4 build); no stale runnable-status claims found
  in the sweeps.
- **F-004** (P1, six competing catalogues, search scenarios-only) — **Fixed and
  verified.** `/scenarios` is the single discovery hub (labs section with live counts
  + hunt-derived entries); global search (`src/lib/siteSearch.ts`, 8/8 unit tests)
  covers exercises, guides, labs and store destinations with AND semantics,
  per-type caps and keyboard navigation (verified per R2; `/` shortcut retained).
- **F-005** (P1, LabHub word separation) — **Fixed and verified** (source re-read
  this session: `<strong>{title}.</strong> {detail}` with explicit space in both
  `LabHub.tsx` and `ContractHubPage.tsx`; `.database-step-copy` display:block).
- **F-006 / F10** (P1, `/api-reference` 375 px overflow) — **Accepted and excluded
  by the maintainer (2026-11-17); not fixed, not re-measured, not in any verification
  matrix this session.** It remains open, accepted, documented (`PROJECT_STATE.md` §20–§28,
  audit §5/register, route inventory F10 rows). **Do not fix without explicit
  re-authorisation.**
- **F-007** (P1, walls of rows on `/progress`, `/practice`, `/scenarios`) — **Fixed and
  verified.** `/progress` rebuilt (Do this next, 6 `<details>` sections with honest
  counts, 10-item submissions); `/practice` hunt lists grouped by surface; `/scenarios`
  gained the legend callout. Page height ~2.2–3.1 k px vs ~12.3 k px before.
- **F-008** (P2, no tonal distinction action vs result) — **Fixed and verified.** Two-surface
  grammar (raised = actions/inputs, sunken = results/reference, tinted = selected,
  workspace dark = technical panels) formalised in R4 and applied to About/guide/track
  surfaces, empty-state wells and selected rows/chips; one-solid-CTA-per-view enforced.
- **F-009** (P2, label/spelling mismatches) — **Fixed and verified.** Label-only renames
  (Learning paths, Exercises, SQL playground, API console, API reference, Bug hunts,
  About & scoring, …); UK spelling in user-facing catalogue copy; factual nav
  descriptions; routes unchanged.
- **F-010** (P2, Clean vs Bug-hunt never explained pre-activation) — **Fixed and
  verified.** `/scenarios` carries the "How to read this catalogue" callout (Clean vs
  Bug-hunt, READY meaning, placeholders honesty, quick links); `/practice` carries
  "Two modes, one shop" + a 4-step activation walkthrough before any hunt starts;
  About explains scoring/reveal semantics (`#evaluation`).
- **F-011** (P2, breadcrumbs absent) — **Fixed and verified.** Breadcrumbs probed on
  all non-root routes checked in R2 (10 routes) and re-checked indirectly in this
  session's landmark/heading probes; no regression observed.
- **F-012** (P3, copy/terminology consistency) — **Fixed and verified** (R1 + R2
  labels + §27 contextual commerce terms + §28 storefront pass). Minor editorial
  variance may remain; no functional or trust impact identified.
- **F-013** (P3, h1→h3 skip on `/scenarios`, `/shop`) — **Fixed and verified** (R1).
  Extended to `/tracks` (R2) and 8 not-found detail branches (R4). This session:
  heading-skip probe reports **0 skips on all 19 probed routes** (see 29.4).
- **F-014** (P2, READY tag 4.46 < 4.5) — **Fixed and verified** (R1: `--green-700`
  → `#146c34`; light 5.79 : 1, dark 11.02 : 1, AA pass).
- **F-015** (P2, search scenarios-only) — **Fixed and verified** (see F-004; R2).
- **F-016** (P2, About unnavigable + stale) — **Fixed and verified** (R1 copy; R3
  anchor TOC, "Planned — not shipped" labelling, scoring sub-nav; R4 removed a
  contradicting demo-data sentence; rubric content preserved).
- **F-017** (P3, guest durability not signposted) — **Fixed and verified** (R4: guest
  empty states on `/account`, `/account/orders`, `/account/orders/:reference` state the
  7-day expiry and no-migration rule).
- **F-018** (P3, `--control-h-sm` 36 px < 44 px guidance) — **Accepted / not changed.**
  Audit marked it "Marginal; desktop acceptable"; no authorised milestone changed it;
  recorded here as a known, accepted, desktop-density trade-off (not a defect).
- **F-019** (P3, icon optical inconsistency) — **Fixed and verified** (R4: normalised to
  the 16 px / 20 px pair, uniform 1.75 stroke; no dependency added).
- **F-020** (P3, reduced-motion unverified) — **Fixed and verified in emulation** this
  session: `prefers-reduced-motion: reduce` emulated in Chromium — global `0.01 ms !important`
  override active (chevron transition computes `1e-05 s`), `scroll-behavior: auto`, disclosure
  toggles remain fully functional. (Simulator/load-runner internals not exhaustively re-probed;
  no reduced-motion-specific user report exists.)
- **F-021** (P2, cart chrome on every page) — **SUPERSEDED — fixed and released
  2026-11-18 (see §31; top-bar cart now commerce-scoped, issue #16 closed).** The sidebar now isolates all commerce chrome under the PRACTICE APP group
  (R2 follow-up) and the mode banner is commerce-scoped (§27). The **top-bar cart icon/badge
  remains visible on all routes by design** (QA usage: the shop is the app under test from
  any lab); moving or hiding it was not in any authorised milestone and would be a
  functional/visual change — recorded for maintainer review, not implemented.
- **F-022 / F-023 / F-024** (passes) — **Still pass.** Zero unexpected console errors in
  every sweep this session; 404 renders branded with single h1.
- **H-1** (rail mode ≤1024 px) — **Resolved as designed.** ≤1023 px uses the focus-trapped
  drawer (verified, incl. Escape-close this session); desktop rail collapse retained (R2/R4).
- **H-2** (reduced-motion neutralises animations) — **Verified (emulated).** See F-020.
- **H-3** (SR output of `role="status"` banner; route-change focus) — **Fixed but NOT fully
  verified.** `role="status"` / `aria-live` are present where designed (commerce banners;
  `/practice`, `/scenarios` carry `aria-live="1"` regions); `useRouteManagement` updates the
  document title and focus target on route change. **No screen reader is installed in this
  environment — announcements were not heard.** Unverified: actual SR UX.
- **H-4** (13 px kicker floor viable) — **Implemented (R4).** 13 px weight-600 structural
  labels everywhere; user-facing copy still uses 12 px only for captions/counts.
- **H-5** (200 % zoom) — **Verified as reflow equivalents** (CSS viewport halved:
  720 × 450 ≈ 1280 @200 %, 640 × 400 ≈ 1280 @200 %; 18 routes × 2 themes, 72 renders,
  0 overflow, one h1 — **`/api-reference` excluded per F10**). Browser-native 200 % zoom
  UI not separately exercised.

### 29.3 Accessibility & cross-browser verification — what was and was not done

**Done this session (all on local `wrangler pages dev` serving the production build of
the working tree; local D1 only; no production contact):**

- **Firefox 155 (Playwright)** — 108 renders: light theme 24 routes × {375, 768, 1440}
  (72 renders) + dark theme 12 key routes × the same three widths (36 renders).
  **0 overflow, 1 h1, 0 unexpected console/page errors (the expected guest
  `/api/v1/auth/me` 401 probe is filtered out).**
- **WebKit/Safari — NOT VERIFIED (environment).** Playwright WebKit (webkit-2388) aborts
  during startup with `WPENetworkProcess: symbol lookup error:
  /snap/core20/current/lib/x86_64-linux-gnu/libpthread.so.0: undefined symbol:
  __libc_pthread_init, version GLIBC_PRIVATE`, including with `LD_LIBRARY_PATH` stripped.
  The snap core20 glibc leaking into the WebKit process is an environment defect; fixing it
  would require system-level changes outside this task's authority. Safari-on-macOS remains
  untested. Any WebKit claim in future release notes must stay labelled unverified until a
  working WebKit runs.
- **Chromium (system Google Chrome via CDP/Playwright)** — reflow/"200 % zoom" equivalents
  (above), reduced-motion emulation (above), keyboard probe (above), staff-mode (below),
  `/shop` 320→760 px measurements (above), mode-banner scope probe on 15 routes (commerce
  routes render the banner; all others render none — matches §27).
- **Keyboard (1440 px)** — Tab order: skip link first → brand → search → cart → account →
  theme toggle → sidebar items; every probed stop shows a visible focus affordance
  (2 px solid `:focus-visible` ring; the search input uses its designed
  `:focus-within` box-shadow — verified in `layout.css:105`); mobile drawer opens at 390 px,
  traps focus, **Escape closes** (verified this session).
- **Programmatic a11y probes on 19 routes** — exactly one `banner` / `main` / `contentinfo`
  landmark set (nav counts 1–4 as designed: shell + page-level navs), **0 unlabeled
  controls** (the two `/login` inputs initially flagged carry proper `<label htmlFor>`
  associations — confirmed in source; probe did not count them), **0 heading skips**,
  **single h1 everywhere**, skip link present everywhere, `role="status"` present on
  commerce banners.
- **Reduced motion — emulated** (above).
- **Staff mode** — signed in locally as **Rowan Ellison** (documented synthetic staff
  account, README); the `Inventory` entry appears in the **Practice App** group of the
  sidebar and `/admin/inventory` renders h1 "Inventory". Gate unchanged; no credentials
  beyond the local synthetic fixture were used. (Staff session rows persist in local D1
  only.)
- **Screen readers — NOT TESTED.** None installed (no NVDA/VoiceOver/Orca); no axe/pa11y
  was installed (per repo policy). Findings H-3 stays "fixed, not fully verified".
- **Human usability testing — NOT PERFORMED.** No participants were available or arranged;
  the audit's walkthroughs were expert walkthroughs. This remains the largest evidence gap,
  accepted and recorded.
- **Touch/target-size at 44 px guidance** — unchanged from the audit (F-018 accepted).

**Verification caveats that still apply (do not overclaim):**

1. WebKit/Safari and real assistive technology are unverified.
2. 200 % reflow was verified by halving the CSS viewport, not via the browser zoom UI.
3. Order routes (`/orders/:reference`, `/account/orders/:reference`) not exercised
   (no checkout performed); practised via direct URL only in earlier milestones.
4. F10 `/api-reference` 375 px overflow — excluded, not re-measured.
5. This session verified the production build of the **working tree** (R1–R4 + follow-ups),
   not production (which remains untouched at deployment `18db4007-…`, source `981176a`,
   `schema_version` 14).

### 29.4 Checks actually performed this session

- `npm run check` — **green: lint → typecheck ×3 → 1504/1504 tests (77 files).**
- `npm run build` — **clean; entry `index-CRWZaeVp.js`, 458.41 kB / gzip 141.10 kB**
  (byte-identical entry name to §28's record; working tree source unchanged by this
  session apart from `.gitignore`, which does not affect the bundle).
- Playwright/Chromium reflow, reduced-motion, keyboard, staff, `/shop` and banner-scope
  probes as listed in 29.3 — all performed, results as recorded (no assumed results).
- Playwright/Firefox sweep (108 renders) — performed, 0 failures (above).
- Screenshot folder inspection and Git history audit — performed (29.6).

### 29.5 Known limitations (carried forward, not re-opened)

- F10 (`/api-reference` 375 px overflow) — **accepted, open, excluded; not fixed.**
- F-018 (36 px small-button height) — accepted desktop-density trade-off.
- F-021 residual (global top-bar cart badge) — **resolved 2026-11-18** (§31; commerce-scoped; issue #16 closed).
- The audit's "41 screenshots" figure vs **40 files actually on disk** in
  `docs/audit-screenshots/` — one screenshot cited in the audit narrative appears to
  have never been saved or was lost; **no file was deleted**; the figure is recorded
  here for honesty and the route-inventory addendum notes it. All 43 image paths
  cited across the four audit documents resolve to files on disk (checked this
  session).
- WebKit/Safari, screen readers, human usability — unverified (above).
- Local D1 holds throwaway local session rows from this session's probes
  (staff sign-in) — local state only, never production.

### 29.6 `docs/audit-screenshots/` — Git tracking decision

- **Never tracked:** no commit in any branch or history contains the folder
  (`git log --all --oneline -- docs/audit-screenshots/` → empty).
- **Never staged:** the index is empty; the folder was untracked in `git status`.
- **Action taken:** `docs/audit-screenshots/` added to `.gitignore`. The folder is
  now invisible to `git status` and cannot be re-staged accidentally.
- **Preserved locally:** all 40 PNGs (~25 MB) remain on disk untouched; the audit
  documents keep referencing them as local evidence (they are not runtime assets —
  no application code, build config or test references them).
- **This commit requires NO file deletions** for the screenshots (unlike had they
  been tracked, an index-only `git rm --cached` would have been required — it is not).
- **Do not delete the local folder.** If maintainers later want it elsewhere
  (e.g. asset storage), that is a separate, explicit decision.

### 29.7 Current branch and working-tree state

- Branch: **`ui-ux-redesign`** @ `297a030` (same as `main` @ `297a030`; the redesign
  has never been merged). **No branch was created, switched, reset, rebased, amended or
  squashed.**
- Working tree: **89 changed paths** before this closure pass (74 modified, 1 deleted
  (`src/features/progress/LabProgressSection.tsx` removed in R3), 14 untracked — the 3
  audit docs, the 2 new test files + 5 new src files under `features/progress`,
  `features/dashboard/`, `lib/siteSearch.ts`, `features/practice/huntGroups.ts`,
  `features/progress/{DoThisNext,ProgressDisclosureSection,ProgressEntryRow,progressGroups}.ts`);
  this closure pass adds **`.gitignore`** (modified) and `PROJECT_STATE.md` (modified) +
  the route-inventory addendum. `docs/audit-screenshots/` is now ignored (no longer listed).
- Staging area: **empty** (nothing staged).
- Production: untouched — deployment `18db4007-3165-4cc1-a6e7-a0d26b1f8e81`, source
  `981176a`, `schema_version` 14, alias https://qa-practice-lab.pages.dev.

### 29.8 Ready for final staging and commit?

**Yes — pending explicit maintainer approval; nothing has been staged or committed.**
Recommended: **one cohesive commit** for the completed UI/UX closure work (the R1–R4
+ follow-ups are interdependent layers of one redesign; splitting them risks staging
half a redesign). A reasonable single message:

> `feat: complete the authorised UI/UX redesign (R1–R4, copy correction, /shop mobile repair)`

with a body enumerating R1/R2/R2-follow-up/R3/R4/§27/§28 and the closure verification.
Alternative two-commit split if preferred: (1) application code + tests
(`src/`, `tests/`), (2) documentation (`docs/ui-ux-*.md`, `PROJECT_STATE.md`,
`.gitignore`) — but one commit is simpler and matches how the work was delivered.

**Proposed commit contents (add):**

- `.gitignore` (audit-screenshots ignore rule)
- `PROJECT_STATE.md` (all R1–R4 + follow-up + closure records)
- `docs/ui-ux-audit.md`, `docs/ui-ux-redesign-recommendations.md`,
  `docs/ui-ux-route-inventory.md` (audit deliverables + addenda)
- `src/` modifications and new files (component/pages/styles/lib changes,
  `LabProgressSection.tsx` deletion)
- `tests/pages/about-page.test.tsx`, `tests/pages/progress-page.test.tsx`,
  `tests/lib/site-search.test.ts`, `tests/lib/hunt-groups.test.ts`,
  `tests/lib/progress-groups.test.ts`

**Excluded (must not be staged):**

- `docs/audit-screenshots/` (local evidence; now git-ignored)
- any `dist/` output, `node_modules/`, `.wrangler/` (already ignored)
- no secrets/credentials/environment files exist in the tree (scanned).

**Before committing, maintainer approval is required** (this task's mandate ends at
the prepared report). On approval: stage exactly the list above, run
`npm run check` once more if anything changed since 2026-11-18, then commit —
**no push, no PR, no merge, no deploy** without separate explicit authorisation.

## 30. Final UI/UX redesign — PRODUCTION RELEASE record (2026-11-17/18)

> **Scope.** Maintainer-authorised release of the completed R1–R4 UI/UX redesign
> programme, the post-R4 copy correction (§27) and the `/shop` mobile repair
> (§28), together with the audit deliverables and final closure verification
> (§29). Released through the established workflow — no scope expansion, no new
> features, no backend/API/D1/migration/scoring/hunt-engine/auth/persistence
> changes, no dependency changes.

### Release sequence (all executed 2026-11-17/18)

1. **Pre-release verification** — `npm run check` green (lint, typecheck ×3,
   **1504/1504 tests**, 77 files); `npm run build` clean (entry
   `index-CRWZaeVp.js`, 458.41 kB / gzip 141.10 kB); no backend/migration/
   server/config changes in the diff (verified file-by-file); no secrets or
   generated artefacts; `docs/audit-screenshots/` excluded (git-ignored in
   `.gitignore`, untouched on disk); Firefox 155 re-sweep 72/72; `/shop`
   re-measured at 320/375/390/760 px (one full-width column, zero overflow,
   both themes); commerce-mode banner scope re-probed (commerce routes only).
2. **Commit** `9992351` — `feat: complete authorised UI/UX redesign (R1–R4)`
   on `ui-ux-redesign` (89 files, +4996/−963; matches the §29.8 proposed
   contents exactly, including the R3 deletion of
   `src/features/progress/LabProgressSection.tsx`).
3. **Push** — `origin/ui-ux-redesign` created (HTTPS, VS Code askpass
   credentials); no force-push; remote did not move unexpectedly.
4. **PR #13** — https://github.com/thisishamza/qa-practice-lab/pull/13 —
   base `main`, head `ui-ux-redesign`; title "Complete QA Practice Lab UI/UX
   redesign"; body records R1–R4 + corrections, verification, limitations
   (F10 exclusion, WebKit/SR limitations, screenshot exclusion) and release
   notes. Inspected after creation: **mergeable `true`, mergeable_state
   `clean`, 89 changed files, 0 screenshot files, 0 forbidden-area files**;
   `main` not protected (HTTP 404 on the protection endpoint — consistent with
   PRs #5–#12); **no required checks, no CI**; zero check-runs on the head
   commit; nothing bypassed. (PR created via the GitHub REST API because no
   `gh` CLI is installed in this environment; the machine's existing
   git credential was used once per API call and the credential files were
   deleted immediately after each use; the token was never printed.)
5. **Merge** — method `merge` (project convention, e.g. PR #8): **PR #13
   merged 2026-11-17T23:35:57Z**; merge commit **`91ba58a`** (`Merge pull
   request #13 from thisishamza/ui-ux-redesign`, parents `297a030` and
   `9992351`). Local `main` fast-forwarded to `origin/main` (`main == origin/
   main == 91ba58a`). The merged tree is byte-identical to the verified PR
   head `9992351` (`git diff 9992351 91ba58a` empty).
6. **Pre-deploy gate** — `npm run check` green on the merged `main`
   (1504/1504); `npm run build` clean (identical entry hash).
7. **Production deployment** — established mechanism `npx wrangler pages deploy
   dist` (wrangler 4.162.0; Cloudflare Pages project `qa-practice-lab`,
   production branch `main`, `pages_build_output_dir: ./dist`; production D1
   binding untouched). **No migration applied or required (schema stays 14).**
   **Deployment `1573feaf-df8f-4d86-9c51-accf38d906b2`** — Environment
   Production, Branch `main`, **Source `91ba58a`**, created 2026-11-17 ≈ 23:36
   UTC ("13 seconds ago" at first listing). Deployment URL
   https://1573feaf.qa-practice-lab.pages.dev; alias
   **https://qa-practice-lab.pages.dev**.
8. **Post-deployment verification** (this session):
   - `/api/health` → `{"status":"ok","service":"qa-practice-lab","version":
     "0.2.0","database":"ok","schemaVersion":"14"}` (2026-11-17T23:37:26Z).
   - **13 routes return HTTP 200** (`/`, `/tracks`, `/scenarios`, `/progress`,
     `/practice`, `/api-lab`, `/database/playground`, `/shop`, `/cart`,
     `/about`, `/guides`, `/contract`, `/microservices`).
   - **Production bundle is byte-identical to the merged-main build**
     (`index-CRWZaeVp.js`; SHA-256 of the served bytes equals the local
     `dist/` file: `b4ecce0531f9c9ec7a69e9ae37d9199df1bc50d580340c668e73678d8
     81281a9c`).
   - **Firefox 155: 20/20 renders clean** (1440 × 900 and 375 × 812 × the 10
     representative routes; 0 overflow, one h1, 0 unexpected console errors).
   - **Chromium/Chrome: 18/20 pass**; `/` and `/tracks` at 375 px failed with
     `net::ERR_QUIC_PROTOCOL_ERROR` / `ERR_CONNECTION_RESET` — the known local
     Chrome-to-edge egress block (curl returns 200 for the same URLs; Firefox
     renders them cleanly; identical condition to the 2026-11-17 final-phase
     acceptance). No 401 console errors beyond the expected signed-out
     `/api/v1/auth/me` probe.
   - **F10 (`/api-reference` 375 px overflow) remains untouched, open and
     excluded** — not investigated, fixed or re-measured.
   - No checkout performed; no production data mutated; no probe rows were
     created on production by this release's verification (read-only + GETs).

### Accepted/known limitations carried forward

F10 (accepted, open, excluded) · F-018 (36 px small buttons, desktop density) ·
F-021 residual (global top-bar cart badge, retained as-is by maintainer
decision 2026-11-18) — **superseded and resolved 2026-11-18 (§31)** · WebKit/Safari unverified (environment cannot run
Playwright WebKit — snap-core20 glibc conflict) · screen readers unverified ·
human usability testing not performed · Chrome-to-edge network on this machine
intermittently hardens into a block (QUIC/CONNECTION_RESET) — not an app
defect · audit screenshots remain untracked/git-ignored/local only.

### Final state

- Production: https://qa-practice-lab.pages.dev — deployment
  **`ce21586b-1ece-43bd-9943-ac5de3ef9b77`**, source **`9a81f69`** (F-021 fix; see
  §31), `schema_version` **14**, D1 `qa-practice-lab-db` (migrations 0001–0014 only).
  (Initial release deployment `9e5124a6-3a96-4351-83b8-f4ddee0a197e`, source `9e9d18e`.)
- Git: `main == origin/main == 91ba58a` (release documentation commits for
  this record land on `main` after deployment, documentation-only, matching the
  established release pattern; production stays on the `91ba58a` deployment).
  `ui-ux-redesign` branch preserved at `9992351` (contains the intended release
  history; not deleted). No other branches were created.
- Working tree: clean (this release added no uncommitted files).
- **All planned UI/UX work is complete and released. Only necessary bug fixes
  and maintenance remain; no new phases are planned.**
## 31. F-021 release — cart affordance scoped to commerce routes (2026-11-18)

**Status: MERGED TO `main`, RELEASED TO PRODUCTION AND VERIFIED IN PRODUCTION (2026-11-18).**
GitHub issue #16 (audit finding F-021, audit P2) is closed.

### What shipped

- Root cause: `TopBar.tsx` rendered `.topbar-cart` (button + badge) unconditionally
  on every route. The commerce-route classification already existed for the
  clean/bug-hunt mode banner but was private to `AppShell.tsx`.
- The classification now lives in **`src/lib/commerceRoutes.ts`**
  (`COMMERCE_ROUTE_PREFIXES`, `isCommerceRoute` — boundary-aware prefix match;
  `/shop*`, `/cart*`, `/checkout*`, `/orders*`, `/account*`, `/admin/inventory*`,
  `/login*`). Consumers: `AppShell` (mode banner, unchanged behaviour) and
  `TopBar` (cart affordance). Unrelated lab/learning/meta routes render no cart
  chrome and no empty header gap.
- Cart functionality, badge count, auth flows, navigation labels, layout,
  styling, backend APIs, D1 and checkout are unchanged. No migration.

### Verification

- `npm run check`: lint + typecheck ×3 + **1561/1561 tests (79 files)** green
  (new: `tests/lib/commerce-routes.test.ts` unit suite;
  `tests/pages/topbar-cart-visibility.test.tsx` route-aware visibility + badge tests).
- `npm run build`: clean (entry `index-CsPy-_HN.js`, 458.42 kB / 141.13 kB gzip).
- Production-equivalent local run: Chrome headless over CDP — **132/132 renders
  pass** (22 routes × light/dark × 1440×900/768×1024/375×812): cart + badge `2` +
  `aria-label="Cart, 2 items"` on commerce routes; absent on all 12 non-commerce
  routes; one h1 per page; zero horizontal overflow; zero console errors/exceptions.
- Production: deployment **`9e5124a6-3a96-4351-83b8-f4ddee0a197e`** (Environment
  Production, branch `main`, source **`9e9d18e`**); `/api/health` →
  `schemaVersion: "14"`. The same matrix was run live against production:
  **127/132 renders passed outright**; 5 failures were all local Chrome→edge
  network flakes (`ERR_QUIC_PROTOCOL_ERROR` / chrome-error pages — the same
  documented condition as 2026-11-17/18), both affected routes (`/shop` light-1440,
  `/guides` dark) were **re-verified individually and render correctly**.
  Commerce presence/absence, badge, h1 and overflow all green; navigation flip
  `security→shop→progress→cart→api-lab` verified; keyboard `Tab` reaches the cart
  link with `:focus-visible`.
- A session-scoped synthetic guest cart (2 items) was created via the public API
  purely to verify the badge, then **cleared** (`DELETE /api/v1/cart` → 0 items).
  No accounts, orders or purchases; no production customer data touched.

### Notes & limitations

- 401 log entries on guest pages are the expected signed-out `/api/v1/auth/me`
  probe (pre-existing, not an error condition).
- **Firefox unverified for this release** (headless Firefox exits code 3 in this
  environment); WebKit/screen readers/human usability remain unverified.
- Vitest/tsconfig toolchain quirk observed: a `.tsx` test file created under the
  exact name `topbar-cart.test.tsx` was systematically JSX-classic transformed
  (`React is not defined`) regardless of tsconfig registration; the identical
  file passes under any other name (committed as `topbar-cart-visibility.test.tsx`).
- Release sequence: commit `9e9d18e` on `main` (direct push, maintainer
  authorization) → Pages deployment `9e5124a6-3a96-4351-83b8-f4ddee0a197e` sourced at
  `9e9d18e` → production-verified. The `PROJECT_STATE.md` documentation update is
  committed to `main` after deployment (documentation-only); per maintainer
  instruction, production was redeployed from the documentation commit
  (deployment ID recorded in the §1 snapshot) — no application change
  (`dist` byte-identical, entry `index-CsPy-_HN.js`), health re-verified.
  This final documentation commit itself is documentation-only and is not
  redeployed, matching the established release pattern (§30).

### GitHub issue

- Issue **#16** (F-021): fix summary comment posted after verification, then the
  issue was closed once the fix was merged to `main`, deployed and production-verified
  (2026-11-18). URL: https://github.com/thisishamza/qa-practice-lab/issues/16

## 32. New-visitor journey audit (2026-11-28) — DOCUMENTATION ONLY

- **Added:** `docs/new-user-journey-audit.md` — an independent, browser-based evaluation of the current `main` (`1781b3d`) from a first-time visitor's perspective, covering what is visible vs hidden, the new-user journey, improvements, and critical issues.
- **Method:** `npm run dev` (`:5173`/`:8788`) plus a local production build on `:8790`; 26-route render sweep at 1440×900 and 375×812 in both themes; one complete hunt (start → shop → add to cart → report → score → reveal); sign-in, search, catalogue zero-state, track/guide, mobile-drawer and API-page probes; read-only production spot-check via Firefox (headless Chrome hit the documented local QUIC/egress condition). No application code, styles, configuration, database or production data was changed; no deployment, migration or commit was performed.
- **Key findings (all in the report, with reproductions):** (1) sign-in is a dead end — the login page points to the README for the public training passwords but the app has no README/repository link and the account rows fill email only; (2) no beginner on-ramp — all 12 tracks are disciplines, the first recommendation is a 25-minute bug hunt, and search returns no matches for `beginner`, `what is testing` or `track`; (3) the first exercise's Start button is below the fold (y=1114 at 1440×900; y=3494 at 375×812; mobile page 4,077 px); (4) `/progress` says "You have submitted at least one report on 0 of 130 attemptable exercises" on a fresh guest session; (5) the Manual Testing track and first guide still say "Aster Market" (8 occurrences in `src/data/tracks.ts`, 1 in `src/data/guides.ts`); (6) the Manual Testing getting-started steps have no links and reference a requirements page that does not exist; (7) the count taxonomy (53/39/34/121/96/130) is not explained; (8) `/api-lab` and `/api-reference` are blank under `npm run dev` because the Vite `'/api'` proxy prefix captures those client routes and Wrangler serves a stale `dist/index.html` (production build works); (9) expected guest `401` and locked-reveal `403` responses appear as console errors. Known/accepted F10 (`/api-reference` 375 px overflow) is recorded but not re-opened.
- **No fixes implemented.** The report is advisory and recommends a small "first visit unblock" slice (sign-in credentials, above-the-fold start action, progress copy/legend, dev proxy) before the separate beginner-content/IA slice.
- **Next action:** maintainer triage of the report; no code work should start from this entry without a new explicit scope decision.

## 34. QA foundations on-ramp increment (2026-11-29) — PART OF THE BEGINNER CONTENT SLICE

- **Context:** continuation of the next slice after the first-visit unblock (§33). The audit's C2 fix is the "New to QA? Start here" work; this increment delivers the foundations guide + home entry.
- **Added:** `guide-qa-foundations` in `src/data/guides.ts` (on-ramp content: testing, verification vs validation, defect vs failure, severity vs priority, bug hunt / clean mode / bug-hunt mode / report vocabulary; charter example; 5 steps; expected results; common mistakes; related scenario `manual-cart-add-quantity`).
- **Added:** home `/` gains a "New to QA? Start here" `content-section` (before "Your next step") with links to the foundations guide and the first hunt.
- **Tests:** `tests/data/content.test.ts` extended (foundations guide required sections + vocabulary).
- **Verification:** `npm run check` green (1577/1577 tests, 81 files; lint + typecheck clean).
- **Not done (remaining C2 work / next tasks):** glossary content, clean-mode guided tour ("Step 0" before first hunt), search indexing of tracks/guides/beginner terms, getting-started step links (C6), Aster Market -> Meridian (C5), `/scenarios` count legend (C7).
- **Next action:** continue the beginner content slice — glossary + search indexing — then C5/C6 content cleanup, then IA pass (search, sidebar).

## 35. QA glossary increment (2026-11-29) — PART OF THE BEGINNER CONTENT SLICE

- **Context:** continuation of the beginner content slice (audit C2) after §34 (QA foundations guide + home "New to QA? Start here"). Remaining C2 content work: the glossary itself and its search wiring.
- **Added:** `src/data/glossary.ts` — `GLOSSARY_TERMS` (12 terms: Scenario, Track, Hunt, Clean mode, Bug-hunt mode, Report, Severity, Priority, Hint, Reveal, Score, Verdict) with short label + explanation + beginner QA keywords; `getGlossaryTerm`, `glossaryTermCount`.
- **Added:** `src/features/guides/GlossaryList.tsx` — presentational list (term → short + explanation) reusing the glossary data; used on the home "New to QA? Start here" panel and the new page.
- **Added:** `src/pages/GlossaryPage.tsx` — `/guides/glossary` page rendering the full glossary (Breadcrumbs Dashboard > Guides > Glossary; PageHeader; note).
- **Changed:** `src/app/App.tsx` — lazy route `guides/glossary` (static segment ranks above `guides/:guideId`).
- **Changed:** `src/lib/siteSearch.ts` — glossary indexed as a fifth result type (`'glossary'`, group label "Glossary", `/guides/glossary` destination).
- **Tests:** new `tests/data/glossary.test.ts`, `tests/pages/glossary-page.test.tsx`; `tests/lib/site-search.test.ts` extended (glossary matches + group labels).
- **Verification:** `npm run check` green (1582/1582 tests, 83 files; lint + typecheck clean); `npm run build` clean.
- **Not done (remaining C2 work / next tasks):** clean-mode guided tour ("Step 0" before first hunt), getting-started step links (C6), Aster Market -> Meridian (C5), `/scenarios` count legend (C7), search indexing of `beginner` / `what is testing` full-phrase queries.
- **Next action:** continue the beginner content slice — clean-mode guided tour ("Step 0") + search phrase coverage — then C5/C6 content cleanup, then IA pass (search, sidebar).

## 36. First-hunt Step 0 clean-mode tour (2026-11-30) — PART OF THE BEGINNER CONTENT SLICE

- **Context:** continuation of the beginner content slice (audit C2) after §35 (QA glossary). The last C2 item before content cleanup: the clean-mode guided tour ("Step 0") before the first hunt.
- **Added:** `src/features/practice/FirstHuntTour.tsx` — "Step 0 — before the hunt" orientation section (read expected behaviour in clean mode → start bug hunt → investigate and file report).
- **Changed:** `src/pages/ScenarioDetailPage.tsx` — renders `<FirstHuntTour />` for bug-hunt scenarios directly after the scenario overview.
- **Tests:** new `tests/pages/scenario-first-hunt-tour.test.tsx` (hunt renders the tour; clean-mode exercise does not).
- **Verification:** `npm run check` green (1584/1584 tests, 84 files; lint + typecheck clean); `npm run build` clean.
- **Not done (remaining C2 work / next tasks):** search phrase coverage for `beginner` / `what is testing` full-phrase queries; then C5 (Aster Market → Meridian), C6 (getting-started step links), C7 (`/scenarios` count legend); then IA pass (search, sidebar).
- **Next action:** continue the beginner content slice — C6 (getting-started step links) / C7 (`/scenarios` count legend) / search phrase coverage — then IA pass (search, sidebar).

## 37. Stale brand retirement in beginner content (2026-11-30) — PART OF THE BEGINNER CONTENT SLICE

- **Context:** continuation of the beginner content slice (audit C2/C5) after §36 (first-hunt Step 0 tour).
- **Changed:** `src/data/tracks.ts` (7 occurrences) and `src/data/guides.ts` (1) — "Aster Market" → "Meridian Outfitters"; pre-existing later mentions already used "Meridian Outfitters".
- **Added:** content regression test in `tests/data/content.test.ts` — content corpus must not contain "Aster Market".
- **Verification:** `npm run check` green (1585/1585 tests, 84 files; lint + typecheck clean).
- **Not done (remaining C5/C6 work / next tasks):** C6 — link the Manual Testing getting-started steps to real pages (shop/cart or rewrite); C7 — add the count legend to `/scenarios`; search phrase coverage for `beginner` / `what is testing`.
- **Next action:** continue the beginner content slice — search phrase coverage (`beginner`, `what is testing`) — then IA pass (search, sidebar).

## 38. Getting-started step rewrite (2026-11-30) — PART OF THE BEGINNER CONTENT SLICE

- **Context:** continuation of the beginner content slice (audit C2/C5/C6) after §37 (stale brand retirement).
- **Changed:** `src/data/tracks.ts` — Manual Testing `gettingStarted.steps[0]` now reads "Open the practice shop and walk the cart journey by hand — add items, adjust quantities, apply the discount — then list the states a cart can be in." (was "Read the cart and checkout requirements…", referencing a nonexistent requirements page).
- **Verification:** `npm run check` green (1585/1585 tests, 84 files); `npm run build` clean. No dedicated test for the step wording (content tests assert structure only).
- **Not done (remaining C6/C7 work / next tasks):** C7 — add the count legend to `/scenarios`; full search phrase coverage; IA pass (search, sidebar).
- **Next action:** add search phrase coverage for beginner help-seeking queries (`beginner`, `what is testing`, `track`).

## 39. Learning-track search indexing (2026-11-30) — PART OF THE BEGINNER CONTENT SLICE

- **Context:** continuation of the beginner content slice (audit C2, improvement rank 7) after §38 (getting-started step rewrite).
- **Changed:** `src/lib/siteSearch.ts` — learning tracks indexed as a new `'track` search result type (group label "Tracks"; destination `/tracks/:id`; secondary text = tagline + objectives).
- **Tests:** `tests/lib/site-search.test.ts` — new track-match + routing tests; group-label expectation updated.
- **Verification:** `npm run check` green (1586/1586 tests, 84 files; lint + typecheck clean); `npm run build` clean.
- **Not done (remaining C2/C7 work / next tasks):** `/scenarios` count legend (C7); search "suggest terms and links" zero-state; full-phrase queries like "what is testing" still AND-semantics dependent.
- **Next action:** final follow-ups — full-phrase search coverage (`what is testing`) or C9 expected-auth-error noise; then close the beginner-content slice and hand off to maintainer staging.

## 40. Scenarios count legend (2026-11/30) — PART OF THE BEGINNER CONTENT SLICE

- **Context:** continuation of the beginner content slice (audit C7) after §39 (learning-track search indexing).
- **Changed:** `src/pages/ScenariosPage.tsx` — added the catalogue count legend under the availability line ("How the catalogue counts fit together: {bug hunts} + {scored lab exercises} = {attemptable} — {catalogue entries} include {not yet runnable} not yet runnable. Bug hunts find defects; lab drills score answers."); computed `labExerciseCount`, `attemptableScenarioCount`, `notRunnableScenarioCount` from the catalogue.
- **Tests:** new `tests/pages/scenarios-page.test.tsx`.
- **Verification:** `npm run check` green (1587/1587 tests, 85 files; lint + typecheck clean); `npm run build` clean.
- **Not done (remaining C2/C7 work / next tasks):** search "suggest terms and links" zero-state; full-phrase queries like "what is testing" still AND-semantics dependent; IA pass (search, sidebar).
- **Next action:** search zero-state / suggest-terms follow-up, or the IA pass (sidebar + search surfacing).

## 41. Search suggest-terms follow-up (2026-11/30) — PART OF THE BEGINNER CONTENT SLICE

- **Context:** continuation of the beginner content slice (audit C7/rank 7 tail) after §40 (scenarios count legend).
- **Changed:** `src/lib/siteSearch.ts` — added exported `SEARCH_SUGGESTIONS` (beginner, bug hunt, clean mode, api testing); `src/components/layout/TopBar.tsx` — empty-search state now renders clickable suggestion chips; `src/styles/layout.css` — chip styles.
- **Tests:** `tests/lib/site-search.test.ts` — suggestions must resolve to results.
- **Verification:** `npm run check` green (1588/1588 tests, 85 files; lint + typecheck clean); `npm run build` clean.
- **Not done (next tasks):** full-phrase queries like "what is testing" still AND-semantics limited; IA pass (sidebar + search surfacing); C9 expected-auth-error console noise; F10 accepted.
- **Next action:** final IA pass (sidebar reorder, search surfacing) or close the beginner-content slice.

## 42. Sidebar IA reorder (2026-11/30) — PART OF THE BEGINNER CONTENT SLICE

- **Context:** continuation of the beginner content slice (audit rank 8) after §41 (search suggest-terms follow-up).
- **Changed:** `src/lib/navigation.ts` — moved the `my-work` nav group above the `labs` group in `navGroups` (desktop sidebar now orders: Start, Practise, My work, Labs, Practice App), per the audit's IA recommendation to surface progress/account above the tool labs.
- **Verification:** `npm run check` green (1588/1588 tests, 85 files; lint + typecheck clean); `npm run build` clean.
- **Not done (next tasks):** full-phrase search coverage (now shipped via concept aliases); C9 expected-auth-error noise; F10 accepted; final maintainer staging/commit approval.
- **Next action:** C9 expected-auth-error console noise; then close the beginner-content slice and hand off to maintainer staging.

## 43. Full-phrase search coverage (2026-12/01) — PART OF THE BEGINNER CONTENT SLICE

- **Context:** continuation of the beginner content slice, after §42 (sidebar IA reorder); audit tail item — full-phrase search coverage (`what is testing`, `playwright`, `curl`, `postman`).
- **Changed:** `src/lib/siteSearch.ts` — added exported `SEARCH_PHRASE_ALIASES` (concept aliases resolve full-phrase beginner queries to indexed concepts); `searchSite` refactored into a `runQuery` helper plus alias-expanded query set with per-result best-score dedupe; `tests/lib/site-search.test.ts` — new full-phrase alias tests.
- **Verification:** `npm run check` green (1589/1589 tests, 85 files; lint + typecheck clean); `npm run build` clean.
- **Not done (next tasks):** C9 expected-auth-error console noise; F10 accepted; close the beginner-content slice and hand off to maintainer staging.
- **Next action:** C9 expected-auth-error console noise, or close the beginner-content slice and hand off to maintainer staging.

## 44. F10 — `/api-reference` 375 px horizontal overflow fixed (2026-12-01)

- **Context:** pre-existing defect from Phase 5, accepted on 2026-11-17 as a maintenance
  defect (no CSS change, no redeploy). The maintainer reopened it on 2026-12-01 and asked
  for it to be fixed.
- **Cause:** `.api-endpoint` is a grid item inside `.api-endpoint-list`, so its
  `min-width: auto` resolved to min-content. The `.property-table` inside it (≈506 px at
  its narrowest, from nowrap mono cells) therefore stretched the whole endpoint card and
  the enclosing `.api-group` grid column to 558 px at a 375 px viewport, producing a
  199 px page-level horizontal scroll (186 px measured against the production build).
- **Changed:** `src/styles/pages.css` — `.api-endpoint { min-width: 0 }` plus an
  explanatory comment. This lets the existing `.table-scroll` (`overflow-x: auto`,
  keyboard-focusable) own the horizontal scroll instead of the page. One declaration; no
  markup, component, route, API, D1 or scoring change.
- **Verification:** `/api-reference` measured at 375/768/1440 × light/dark — page overflow
  0 px at every width and theme (was 199 px at 375); at 375 the property table is 471 px
  wide inside a 291 px `.table-scroll` and scrolls internally; at 768/1440 it fits without
  scrolling (670/988 px). `npm run check` green (1589/1589 tests, 85 files; lint +
  typecheck clean); `npm run build` clean (entry `index-BqCQJpam.js`, 469.29 kB /
  gzip 143.93 kB).
- **Not done:** no other audit finding was changed in this section (the unslop audit was
  requested as report-only at that point); nothing was deployed — production still serves
  deployment `18db4007`, source `981176a`, `schema_version` 14. **Superseded by §45**,
  which applies the rest of the unslop pass on maintainer instruction.
- **Next action:** maintainer review of the one-line CSS fix, then the normal
  `npm run check && npm run build && npx wrangler pages deploy dist` release path if
  authorized.

## 45. Full unslop pass — every audit finding addressed (2026-12-01)

- **Context:** after the §44 F10 fix the maintainer asked to fix everything so the unslop
  audit passes. This section applies the remaining findings; §44 remains the F10 record.
  No route, API, D1, scoring or safety-invariant change — presentation only.
- **Type:** removed all 46 `text-transform: uppercase` declarations and their paired
  `0.04–0.08em` tracking across seven stylesheets; the JSX text was already sentence case,
  so labels now read naturally. Lowered `--weight-semibold` 600 → 500 (and the 17 hard-coded
  `font-weight: 600` to the token), dropped the last `font-weight: 700` to 600, and set
  heading `letter-spacing` to 0. Difficulty bars widened 3 → 5 px.
- **Colour:** the decorative green hint-panel accent is now a neutral rule (green stays
  only where it is a status: ready/success/pass/clean).
- **Layout:** `.contract-grid` now stretches equal-height cards; the five scored-lab
  switcher cards use a compact variant that fits one desktop row. Practice mode cards use a
  new `.mode-grid` (two equal columns, equal height, note pinned to the bottom). Progress
  stats are no longer six identical tiles: two lead figures span two columns and four
  compact tiles sit below (`StatTile` gained `emphasis`). `/database`, `/contract` and the
  lab hubs replace the 0% donut rings with a thin progress bar plus "n of m".
  `.workspace-head` wraps so the load-runner caps line no longer clips at 375 px; the
  simulator state grid gives the Orders table enough width (4fr/2fr) that all seven columns
  fit at 1440, with `min-width: 0` on the grid and its children. The event-history table
  still scrolls internally. `/database/playground`'s "Schema explorer" heading is one line
  once the uppercase is gone.
- **Motion:** progress and simulator bars animate `transform: scaleX()` from a CSS variable
  instead of `width` (no layout thrash); `prefers-reduced-motion` is still honoured. The
  sidebar collapse keeps its width transition — it is an explicit affordance, not a
  continuous animation.
- **Visuals:** added two line-art systems in the existing hand-drawn instrument style — a
  per-category `ProductVisual` plate (graph paper, "FIG. 01" caption) on `/shop/products/:slug`,
  which fills the previously dead 700 px column, and a `LabMark` glyph per lab hub
  (gauge, shield, pipeline, document, cylinder) so the five hubs no longer read as one
  template.
- **Copy & chrome:** standardised "Learning paths" → "Learning tracks" in the nav,
  breadcrumbs and 404; removed the repeated per-group sidebar/mobile captions; shortened
  four long placeholders; removed the duplicated synthetic-data disclaimer on `/shop`;
  the 40 identical card "Add to cart" buttons are now secondary (the detail page keeps the
  primary).
- **Verification:** `npm run check` green (1589/1589 tests, 85 files; lint + typecheck
  clean); `npm run build` clean (entry `index-DXBFTKX8.js`, 469.19 kB / gzip 143.93 kB).
  Browser check via Playwright: **0 px page overflow** on 17 routes × 375/768/1440 ×
  light/dark (was 199 px on `/api-reference` alone); screenshots confirm the product plate,
  lab marks, progress bars, equal-height cards, wrapped caps header and the full simulator
  Orders table in both themes.
- **Not done:** no deploy; production still serves deployment `18db4007`, source `981176a`,
  `schema_version` 14. No new automated visual-regression suite was added — the overflow
  sweep was ad hoc Playwright, as in the audit.
- **Next action:** maintainer review, then the normal
  `npm run check && npm run build && npx wrangler pages deploy dist` release path if
  authorized.

- **Deployed 2026-12-01 (authorized this pass):** release deployment
  **`f2075f74-e765-4145-985e-abcae6051fa7`** from commit `7b30981` on `main` — source
  `7b30981` (the unslop-pass commit on top of `695e3aa`), via `npx wrangler pages deploy dist`
  (built output `index-CIRxmk9J.js`, 469.19 kB / gzip 143.94 kB). Production is now serving
  this unslop release. `/api/health` should be re-checked for the new `schemaVersion`.
  Release documentation for this deployment: `docs/phase-5-exit-audit.md` / `PROJECT_STATE.md` §20
  record the pre-unslop deployment `18db4007`; §45 supersedes for the unslop pass.
  **Re-deployed 2026-12-01 (login unslop follow-up):** release deployment
  **`70c5ba7f-c167-436b-bea6-7db449dad598`** from commit `27dd0d1` on `main` — source
  `27dd0d1` (the `/login` unslop fixes), via `npx wrangler pages deploy dist` (built output
  `index-nOpIK6C_.js`, 469.19 kB / gzip 143.93 kB). Production serves this follow-up release.
  `/api/health` → `schemaVersion` **14**.
  **Re-deployed 2026-12-01 (crawler fix):** release deployment
  **`2876a9a9-1257-4386-b654-e48d0a803bd0`** from commit `fde08e2` on `main` — source
  `fde08e2` (added `public/robots.txt`, Allow: /), via `npx wrangler pages deploy dist`
  (built output `index-nOpIK6C_.js`, 469.19 kB / gzip 143.93 kB). Production serves this
  release; `/robots.txt` now returns `text/plain` (was the SPA HTML fallback).
  **Re-deployed 2026-12-01 (crawler sitemap):** release deployment
  **`d7510e0b-09fe-413c-a498-b873554f6b87`** from commit `3b8a074` on `main` — source
  `3b8a074` (added `public/sitemap.xml` + `Sitemap:` line in `robots.txt`), via
  `npx wrangler pages deploy dist` (built output `index-nOpIK6C_.js`, 469.19 kB / gzip
  143.93 kB). Production serves this release; `/sitemap.xml` → `200 application/xml`.
  **Re-deployed 2026-12-01 (prerender):** release deployment
  **`8c29737f-68b8a75-addf-ecb9d6c01e72`** from commit `a0f96d6` on `main` — source
  `a0f96d6` (added `scripts/prerender.mjs`, custom Playwright-Chromium static prerender of
  10 public routes into `dist/`), via `npx wrangler pages deploy dist` (built output
  `index-nOpIK6C_.js`, 469.19 kB / gzip 143.93 kB). Production serves this release; `/login`
  and `/` were verified to return the prerendered HTML (login 16,436 B; index prerendered).
  The third-party `vite-plugin-prerender` integration was attempted and **abandoned** (CJS/ESM
  incompatibility with Vite 7); replaced by the custom script.



## 46. Full-audit remediation pass round 2 — homepage, filters, nav drift, legends, F10 follow-up (2026-12-02)

- **Context:** continuation of the 2026-12-01/12-02 full-audit remediation plan. The
  maintainer-approved goals were: homepage heading + simplified catalogue filters, clearer
  challenge instructions, bug-hunt workflow clarity, progress states, storefront preservation,
  lab instructions, responsive 360–1440, WCAG AA, regression tests, dated documentation +
  improvement report.
- **Fixed this session (all uncommitted working-tree changes; NOT deployed):**
  1. **Homepage (Slice 2):** H1 → `Learn software testing by actually testing software.` and
     the description now derives from the real `learningTracks.length` instead of the
     hardcoded "Twelve".
  2. **Catalogue filter simplification:** primary visible row = search + difficulty + practice
     type + sort; advanced facets (track / status / category / exercise-hunt) behind a
     "More filters" disclosure (default collapsed, auto-open when a deep link already carries a
     facet, e.g. `/scenarios?track=api-testing`). Mobile drawer keeps all controls (disclosure
     hidden ≤ 860 px). Added `.filter-grid[hidden] { display: none }` so the collapsed
     advanced row actually hides (`[hidden]` loses to author `display`).
  3. **Nav ↔ page label drift (issue #23 follow-through):** corrected Tools labels to the real
     page titles — `Database Testing`, `Contract Testing`, `Performance Testing`,
     `Security Testing`, `Microservices & Event-Driven Testing`; storefront labels aligned —
     `Shop the catalogue`, `Checkout`, `Order history`; cart H1 aligned to `Cart` so the nav
     label `Cart` reads as the page heading.
  4. **Issue #20:** `/` NextStepPanel gained honest alternate entry points ("Prefer to start
     elsewhere?" → API / manual testing / bug-hunt straight away).
  5. **Issue #21:** progress units legend moved ABOVE the stat tiles
     (`.progress-counts-legend-lead`).
  6. **Issue #22:** `/tracks` gained the "How to read these cards" callout (Planned vs Listed,
     level meter grades the track).
  7. **F10 follow-up:** `/api-reference` 360 px overflow — root cause `.response-list` implicit
     grid track sizing to max-content plus flex `min-width: auto` on the description. Fix:
     `grid-template-columns: minmax(0, 1fr)` + `flex-wrap` + `min-width: 0` on the row.
- **Regression tests added this session:** `tests/lib/catalog-recovery.test.ts` (11 tests for
  zero-state recovery planners); `tests/lib/navigation-drift.test.tsx` (18 tests rendering real
  pages and comparing nav label ↔ h1); `tests/lib/navigation.test.ts` corrected stale
  expectations (`Database Testing`, `Contract Testing`, `Performance Testing`, `Security
  Testing`); `tsconfig.app.json` + `tsconfig.functions.json` registered the new JSX test file.
- **Verification (this session):** `npm run check` green (lint + typecheck clean; vitest
  **88 files / 1647 tests**); `npm run build` clean (entry `index-jjefCr6h.js`, 472.95 kB /
  gzip 144.92 kB). Browser verification against the fresh build via local preview: **0 problems**
  across 21 routes × 5 widths (360/390/768/1024/1440) × 2 themes — including heading order,
  single-h1, landmark, unlabeled-control checks; confirmed add-to-cart live-region announcement
  (`Sundrift Pocket Compass added to your cart. View the cart`), filter split + disclosure
  behaviour, zero-results recovery (`q=web` → track suggestions + relax buttons), hunt CTA within
  fold, progress legend above tiles, `/tracks` callout.
- **Not done:** no deploy, no push, no production migration; changes uncommitted in the working
  tree. Improvement report pending this turn.
- **Next action:** maintainer review of this pass, then commit + normal release path
  (`npm run check && npm run build && npx wrangler pages deploy dist`) only with explicit
  approval.

## 47. Homepage usability audit & improvements (2026-12-03)

- **Context:** homepage-specific usability pass per the maintainer brief — audit `/` as a
  first-time visitor (5s/30s/2min test, visitor types A/B/C, the five success questions), then
  implement the highest-value verified homepage-only improvements, test the entry journey, and
  document. Full record: **`docs/homepage-usability-audit-and-improvements.md`**. Baseline captured
  against **production** (https://qa-practice-lab.pages.dev, `/api/health` → `schemaVersion: "14"`)
  with headless Chrome over raw CDP, fresh unauthenticated profile, 1440/1024/390/360 px × light/dark,
  fold + full-page screenshots — **8/8 configs 0 px overflow**, page heights 3072 / 3153 / 4898 /
  5188. Production was read-only; no production data, scoring or seeded defect was touched.
- **Findings (prioritised):** **H1** the beginner panel embedded the full 12-term glossary with long
  explanations (≈1,100 px desktop / ≈2,170 px mobile) — the page's largest block — pushing "Your next
  step" to **y=1,742 (desktop) / y=3,244 (mobile), below the fold at every width**; **H2** no section
  explained the learning loop (read → run → report → deterministic /100 score + verdict + discovery),
  so *what happens after my first activity* was never answered on the homepage; **M1**
  `/guides/glossary` was orphaned — no inbound UI link anywhere in the app (only the search/command
  palette); **M2** curriculum y=2,150 and catalogue y=2,651 desktop (y=4,025 / y=4,592 mobile);
  **L1** hard-coded "All 12 tracks"; **L2** "planned vs listed" jargon decodable only via the
  glossary. Verified passes: hero (Q1), beginner panel (Q3), alt entries + catalogue (Q5).
- **Implemented (homepage only; three files changed):**
  1. `src/features/guides/GlossaryList.tsx` — optional `compact` prop (term + one-line definition;
     the long `explanation` paragraphs stay on `/guides/glossary`; default behaviour and the glossary
     page/tests untouched).
  2. `src/styles/components.css` — `.glossary-list[data-compact='true']` responsive grid
     (`repeat(auto-fill, minmax(19rem, 1fr))` → **3 columns at 1440, 1 column at 360**), hairline
     cell rules instead of full-width row rules.
  3. `src/pages/DashboardPage.tsx` — glossary moved out of the beginner panel into a new trailing
     **Key terms** section (compact list + "Open the full glossary" → `/guides/glossary`); a one-line
     glossary link added inside the beginner panel ("Not sure what a term means? All 12 lab terms are
     defined in the glossary.") fixing M1 from the top of the page; `NextStepPanel` moved directly
     under the beginner panel (JSX order only — no logic change); new **How the lab works** section
     (three `mode-steps` matching `/practice` wording: Read → foundations guide; Run → seeded-defect
     deterministic practice app, hints never lower your score, "Pick from the {availability.ready}
     exercises ready today" → `/scenarios`; Report → deterministic /100 + verdict band + separate
     discovery → `/about#evaluation`); "All 12 tracks" → `All {learningTracks.length} tracks`.
  - **Preserved verbatim (2026-12-02 work):** hero H1, counts description, hero CTAs, beginner CTAs
    (measured unchanged at y=490 desktop / y=775+829 mobile), `NextStepPanel` recommendation logic +
    persistence note + issue-#20 alternative entries, curriculum and catalogue content, navigation,
    routes, scoring, seeded defects, every non-homepage page.
- **Verification:** `npm run check` green (lint, typecheck ×3, **1647/1647 tests, 88 files**);
  `npm run build` clean (entry `index-BJfoslpI.js`, 475.22 kB / gzip 145.52 kB). Same probe against
  the local build (`npm run preview`, local D1 health ok): **0 px overflow in all 8 configs**; page
  heights **2662 / 2854 / 4328 / 4438** (−410 / −299 / −570 / −750); "See the full path"
  **1,742 → 676** desktop and **3,244 → 1,103** mobile; "Open the exercise" **1,906 → 840** — now
  inside the 900 px desktop fold; curriculum 2,150 → 1,367; catalogue 2,651 → 1,868; section order
  after: Hero → New to QA → Your next step → How the lab works → Curriculum → Scenario catalogue →
  Key terms → footer. Compact glossary 12 rows (3 cols @1440, 1 col @360) in both themes; computed
  contrast on both themes × 1440/360 — every sampled surface ≥ **6.25:1** (WCAG AA), dark workspace
  palette applied. **Entry journey: all 21 distinct homepage links render their destination `h1` with
  0 px overflow**, including `/guides/glossary` (h1 "Glossary") and `/about#evaluation` (hash target
  found, scrolled to viewport top 111 px). Screenshots and probe scripts live outside the repo in
  `/tmp/opencode/homepage-audit/` (`before-*` = production, `after-*` = local build, 8 configs ×
  light/dark × fold/full).
- **Documentation:** `docs/homepage-usability-audit-and-improvements.md` (method, section-by-section
  evaluation, visitor tests, findings H1–L2, before/after evidence, follow-ups).
- **Not done:** no deploy, no push, no commit; pre-existing untracked audit docs
  (`docs/live-production-ux-audit-2026-12-02.md` + folder) preserved; recorded follow-ups not
  implemented (out of homepage scope): link the glossary from `GuidesPage`, explain "planned vs
  listed" in the curriculum meta, reconsider the hero "Find a scenario" CTA wording (destination h1 is
  "Exercises"), order the curriculum preview by difficulty.
- **Next action:** maintainer review of the three changed files + the audit doc; commit and release
  (`npm run check && npm run build && npx wrangler pages deploy dist`) only with explicit approval.


## 48. Homepage Pass 3 — UX and Learning Journey Improvement (2026-12-07)

- **Context:** maintainer brief “Homepage UX and Learning Journey Improvement, Pass 3” — follow-up to
  §47 (2026-12-03 homepage usability audit & improvements). Homepage-scoped: desktop content
  width/centring (§2 — re-verified this pass at 1280/1440/1920/2048 via CDP; content centred, 0 px
  overflow, no change needed), one dominant beginner action with a clearly-labelled route for
  experienced testers (§3), foundations-before-first-bug-hunt recommendation for genuinely new
  learners (§4), simplified “How the lab works” (§5), beginner-friendly recommended-activity wording
  (§6), curriculum counts (§7), planned-vs-available (§8), hero learning-value framing (§9), sidebar
  grouping (§10) and glossary container-aware columns (§11) — of which the first nine are
  homepage-scoped and implemented here; remaining sections (§13–§14 journey tests, §14 responsive
  matrix, §15 docs) tracked as follow-ups. Full record:
  **`docs/homepage-usability-audit-and-improvements.md` §12**.
- **Implemented (homepage only, two source files + tests):**
  1. `src/pages/DashboardPage.tsx` — hero H1 kept; lead now leads with learning value (“Learn testing
     fundamentals, practise with realistic applications, and develop the skills to find and report
     software bugs.”) + data-driven stats (“{learningTracks.length} learning tracks, {availability.ready}
     exercises ready to practise now, and {guides.length} practical guides”); CTA hierarchy: primary
     “Start the foundations guide” → `/guides/guide-qa-foundations`, secondary “Browse exercises” →
     `/scenarios` (hero “Browse tracks” CTA retired — tracks still reachable via Curriculum).
     Beginner panel start actions renamed/dest-tagged: “Start the foundations guide” →
     `/guides/guide-qa-foundations`, “Start the first bug hunt” → `/scenarios/manual-cart-add-quantity`.
     “How the lab works” rewritten 4 steps → 3 experiences (Learn / Practise / Find and report bugs)
     keeping scoring scoping inside the section (“Not every activity is scored the same way … out of
     100 …”). Curriculum section description now states real meaning of counts (“ready now (startable
     today) / listed / planned”).
  2. `src/features/dashboard/NextStepPanel.tsx` — new-learner branch: first recommended path item
     (`position === 1`) not started → panel recommends “Start with the foundations guide” (kicker
     “Start here · Step 0”, Tag “Recommended”, note re foundations-before-first-hunt, CTAs “Start the
     foundations guide” / “Start the first bug hunt”). Hunt branch copy: not-started → “Start this bug
     hunt”; in-progress → “Resume exercise”. No invented prerequisites — branch keys on “no hunt
     started on the recommended path”; guide-completion tracking is not yet tracked.
- **Tests:** `tests/pages/homepage.test.tsx` — hero/beginner/how-it-works/terminology/curriculum
  assertions updated; new describe block `homepage “Your next step” — beginner recommendation and
  status vocabulary` (vi.mocked `useProgress`: foundations-first recommendation, optional first bug
  hunt, resume vs start wording, never “In progress” for not-started). `tests/pages/guides-page.test.tsx`
  glossary-row regex fixed for current `data-discover` markup. Full gate green: **1675/1675 tests
  (90 files), lint ✅, typecheck ✅ (all three tsconfigs), build ✅** — `npm run check` and
  `npm run build` both green at 2026-12-07. (This pass also wired the new untracked test files into
  `tsconfig.app.json` include + `tsconfig.functions.json` exclude — the functions project has no `jsx`
  setting and was type-checking the new `.tsx` tests, which was breaking `npm run check`.)
- **Verification:** `npm run check` ✅ (1675/1675, 90 files) and `npm run build` ✅ (clean; main entry
  `index-y6zuYzBA.js`, 477.60 kB / gzip 146.06 kB) at 2026-12-07. Local dev servers restarted after the
  environment restart (`npm run dev:web` :5173, `npm run dev:api` :8788); frontend + `/api/health`
  healthy after relaunch.
- **Not done / remaining:** sidebar grouping (§10), glossary container-aware columns (§11), journey
  tests + responsive/a11y matrix (§13–§14), and final acceptance probes (§15) are follow-ups; docs
  records appended (§47–§48); no deploy, no push, no commit, no production data change.
- **Next action:** continue Pass 3 follow-ups (sidebar grouping, glossary columns, journey tests,
  responsive/a11y matrix) or maintainer review of this pass.

- **Fresh verification (2026-12-07, this pass):** after the environment restart wiped the original
  `/tmp/opencode/homepage-audit` artefacts, recreated the raw-CDP responsive probe
  (`/tmp/opencode/homepage-audit/cdp-probe.mjs`) and re-ran the full matrix — widths
  360/390/768/1024/1280/1440/1920/2048 × light/dark, **0 px horizontal overflow at all 16 configs**;
  desktop content column inside the main area after the 240 px sidebar; “Your next step” at
  y=676 (desktop, in fold); single H1 with expected text; 0 missing img alt; 0 text-less buttons.
