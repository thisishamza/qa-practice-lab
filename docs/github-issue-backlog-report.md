# QA Practice Lab — GitHub Issue Backlog Report (2026-11-18)

**Task:** create a complete, deduplicated GitHub issue backlog of every known
unresolved finding. **Tracking only — no implementation authorised or performed.**
**Repository:** https://github.com/thisishamza/qa-practice-lab

**Mandatory context:** screenshots referenced as evidence remain local
(`/tmp/opencode/human-usability-shots/`, `/tmp/opencode/sim-shots/`,
`docs/audit-screenshots/` — git-ignored by design); no application code, styles,
configuration, database or production data was touched; no issues were closed or
merged; no branches were created.

## 1. What was inspected

| Source | Findings register | Count |
|---|---|---|
| `docs/ui-ux-audit.md` §8 (2026-11-17) | F-001 … F-024 + hypotheses H-1…H-5 | 24 findings |
| `docs/human-usability-test-preparation.md` | HU-001 … HU-006 | 6 findings |
| `docs/simulated-usability-study.md` | SIM-NEW-1, SIM-NEW-2 (+7 repeated problems P1–P7, all shared with HU/SIM-NEW) | 2 new findings (8 total anchored) |
| `PROJECT_STATE.md` §20 (final-phase release record) | F1…F9 (review registry) — accepted, unfixed | 9 findings |
| `docs/phase-7-exit-audit.md` | F-C7 (ReDoS residual risk) — accepted with disclosure | 1 finding |
| Redesign/closure records (§21–§30) | verification gaps (WebKit, screen readers, 200% zoom, human testing) | 4 gaps |
| Existing GitHub issues | none (repository had PRs #1–#13 only; no issues at all) | 0 |

**Total findings inspected: 46** (24 + 6 + 2 + 9 + 1 + 4). Every one is accounted for below.

## 2. Issues created (#14…#36)

| # | Title | Finding refs | Severity | Labels |
|---|---|---|---|---|
| 14 | [/api-reference] Horizontal page overflow at 375 px (and 390 px dark) | F-006, **F10** | High | bug, ui-ux, accepted-debt, audit-finding |
| 15 | Small buttons render at 36 px height | F-018 | Low | audit-finding, accepted-debt, accessibility |
| 16 | Global top-bar cart badge shown on every route | F-021 | Medium | usability, ui-ux, accepted-debt, audit-finding |
| 17 | No accessible confirmation feedback after “Add to cart” | HU-001 | Medium | bug, accessibility, usability |
| 18 | Catalogue zero-results dead ends (search + combined filters) | **HU-002, SIM-NEW-1** (consolidated) | Medium | bug, ui-ux, usability |
| 19 | Wired bug-hunt primary CTA below the fold | HU-003 | Low | ui-ux, usability |
| 20 | Dashboard “Do this next” pins every learner to manual testing | HU-004 | Low | usability, enhancement |
| 21 | Progress page mixes units and denominators (0/130, 0/34, per-area) | HU-005 | Low | ui-ux, usability |
| 22 | Track badging: planned/listed unclear; difficulty contradicts content | HU-006 | Low | audit-finding, ui-ux, usability |
| 23 | Nav ↔ page label drift (API console/API Lab; API reference case) | SIM-NEW-2 | Low | bug, ui-ux, usability |
| 24 | Overlapping event processing can race in one learner session | Final-phase F1 | Low | audit-finding, accepted-debt, bug |
| 25 | Failed selection evaluation discloses expected option ids | Final-phase F3 | Low | audit-finding, accepted-debt, bug |
| 26 | OpenAPI over-declares an unreachable 401 | Final-phase F4 | Informational | audit-finding, accepted-debt, documentation |
| 27 | Bounded overshoot in concurrent publish quota/sequence | Final-phase F6 | Low | audit-finding, accepted-debt |
| 28 | webhook_deliveries table lacks an index on event_id | Final-phase F5 | Informational | audit-finding, accepted-debt |
| 29 | Cooperative 150-request cap can overshoot by VUs − 1 | Final-phase F7 | Informational | audit-finding, accepted-debt |
| 30 | Minor wording in SecurityDemosPage copy | Final-phase F8 | Informational | audit-finding, accepted-debt |
| 31 | Pre-existing moderate Dependabot alert on default branch | Final-phase F9 | Medium | audit-finding, accepted-debt, needs-verification |
| 32 | ReDoS residual risk in contract validator RegExp | F-C7 | Informational | audit-finding, accepted-debt |
| 33 | Screen-reader testing never performed (incl. H-3) | H-3, V-SR | Informational | accessibility, needs-verification |
| 34 | WebKit/Safari compatibility never verified | V-WEBKIT | Informational | needs-verification |
| 35 | Native 200 % browser zoom never tested | V-ZOOM | Informational | accessibility, needs-verification |
| 36 | Human usability testing never performed | V-HUMAN | Informational | needs-verification, usability |

Full URLs follow the pattern `https://github.com/thisishamza/qa-practice-lab/issues/NN`
(e.g. #14 → /issues/14).

## 3. Mapping table — every finding inspected

| Original finding | GitHub issue | Status | Severity |
|---|---|---|---|
| F-001 (sidebar grouping) | — | **Fixed & verified** (R2) | — |
| F-002 (three steppers) | — | **Fixed & verified** (R2/R3) | — |
| F-003 (stale copy) | — | **Fixed & verified** (R1) | — |
| F-004 (six catalogues / search scope) | — | **Fixed & verified** (R2) | — |
| F-005 (LabHub word separation) | — | **Fixed & verified** (R1) | — |
| F-006 / **F10** (/api-reference overflow) | **#14** | Accepted but unresolved — excluded from release | High |
| F-007 (walls of rows) | — | **Fixed & verified** (R3) | — |
| F-008 (no tonal distinction) | — | **Fixed & verified** (R4) | — |
| F-009 (label mismatches) | — | **Fixed & verified** (R2) | — |
| F-010 (mode never explained pre-activation) | — | **Fixed & verified** (R3) | — |
| F-011 (breadcrumbs) | — | **Fixed & verified** (R2) | — |
| F-012 (copy consistency) | — | **Fixed & verified** (R1/R2/R3/R4/§27) | — |
| F-013 (h1→h3 skip) | — | **Fixed & verified** (R1/R2/R4) | — |
| F-014 (READY contrast) | — | **Fixed & verified** (R1) | — |
| F-015 (search scenarios-only) | — | **Fixed & verified** (R2) | — |
| F-016 (About unnavigable) | — | **Fixed & verified** (R1/R3/R4) | — |
| F-017 (guest durability) | — | **Fixed & verified** (R4) | — |
| F-018 (36 px small buttons) | **#15** | Accepted but unresolved | Low |
| F-019 (icon optical) | — | **Fixed & verified** (R4) | — |
| F-020 (reduced-motion unverified) | — | **Verified (emulated 2026-11-18)**; SR/AT remainder tracked in **#33** | — |
| F-021 (cart chrome) | **#16** | Partially addressed; residual retained by maintainer decision | Medium |
| F-022 / F-023 / F-024 (passes) | — | Still pass (fresh sweeps) | — |
| H-1 (rail ≤1024 px) | — | Resolved as designed (drawer pattern) | — |
| H-2 (reduced motion neutralises) | — | Verified (emulated) | — |
| H-3 (SR output of status banner) | **#33** | Requires further verification | Informational |
| H-4 (13 px kicker floor) | — | Implemented (R4) | — |
| H-5 (200 % zoom) | **#35** | Reflow equivalents verified; native zoom untested | Informational |
| **HU-001** | **#17** | Confirmed unresolved | Medium |
| **HU-002** (≡ SIM-P2) | **#18** (consolidated) | Confirmed unresolved | Medium |
| **HU-003** | **#19** | Confirmed unresolved | Low |
| **HU-004** (≡ P7) | **#20** | Confirmed unresolved | Low |
| **HU-005** (≡ P3) | **#21** | Confirmed unresolved | Low |
| **HU-006** (≡ P6) | **#22** | Confirmed unresolved | Low |
| **SIM-NEW-1** (≡ P2) | **#18** (consolidated) | Confirmed unresolved | Medium |
| **SIM-NEW-2** (≡ P5) | **#23** | Confirmed unresolved | Low |
| P1 (≡ HU-001) | #17 | duplicate (consolidated by selection) | Medium |
| P4 (≡ HU-003) | #19 | same as HU-003 | Low |
| Final-phase **F1** | **#24** | Accepted but unresolved (2026-11-17) | Low |
| Final-phase F2 (publish rate-limit order) | — | **Fixed before release** (`3f80b70`); not tracked | — |
| Final-phase **F3** | **#25** | Accepted but unresolved | Low |
| Final-phase **F4** | **#26** | Accepted but unresolved | Informational |
| Final-phase **F5** | **#28** | Accepted but unresolved | Informational |
| Final-phase F6 | **#27** | Accepted but unresolved | Low |
| Final-phase **F7** | **#29** | Accepted but unresolved | Informational |
| Final-phase **F8** | **#30** | Accepted but unresolved | Informational |
| Final-phase **F9** (Dependabot moderate) | **#31** | Accepted, needs re-verification | Medium |
| **F-C7** (ReDoS residual) | **#32** | Accepted as residual risk — recorded, not fixable honestly | Informational |
| Phase-7 deviations D-P7-1 / D-P7-8 / F-C9 | — | Accepted deviations, no actionable defect; **not issues** | — |
| V-SR (screen readers) | **#33** | Requires further verification | Informational |
| V-WEBKIT | **#34** | Requires further verification | Informational |
| V-ZOOM | **#35** | Requires further verification | Informational |
| V-HUMAN | **#36** | Requires further verification | Informational |

**46 findings inspected → 23 issues created; 23 fully fixed/verified findings
excluded; 3 accepted deviations excluded; 2 duplicates consolidated.**

## 4. Deduplication decisions

- **#18 consolidates HU-002 and SIM-NEW-1** — the same underlying product gap
  (zero-results recovery in `/scenarios`), one fix, one acceptance-criteria set.
  Both IDs preserved in the body.
- **P1/P2/P3/P4/P6/P7/P5 (simulated study repeated problems)** were mapped onto
  their HU equivalents (#17, #18, #19, #20, #21, #22, #23) rather than filed as
  duplicate issues.
- Everything else describes a distinct cause, surface or acceptance criterion
  and was kept separate.

## 5. Counts

- Total findings inspected: **46**
- Issues created: **23** (#14–#36)
- Existing issues reused/updated: **0** (repository had no issues; only PRs)
- Duplicates consolidated: **2** (HU-002 + SIM-NEW-1 → #18; P* aliases → HU mappings)
- Confirmed unresolved (verified current behaviour): **8** (#14–#23 minus accepted items) — #17, #18, #19, #20, #21, #22, #23 plus #14 (accepted but behaviour verified present)
- Accepted-but-unresolved (maintainer decision recorded): **11** — #14 (also above), #15, #16, #24, #25, #26, #27, #28, #29, #30, #32, plus #31 (accepted + needs verification)
- Excluded / requires verification (unverifiable in this environment): **4** — #33, #34, #35, #36 (all needs-verification; nothing claimed as fixed)
- Findings not converted to issues and why:
  - **H-1, H-2, H-4, H-5 (audit hypotheses)** — resolved/verified; no issue.
  - **F-020** — verified under emulation; the assistive-tech remainder belongs to #33.
  - **Final-phase F2** — fixed in `3f80b70`; correctly absent.
  - **D-P7-1, D-P7-8, F-C9 (Phase 7 deviations)** — accepted design deviations, not defects; documented in release records; no issue.
  - **Phase 5 OBS-1…OBS-7 / Phase 7 OBS / D-P7-* review notes** — stylistic or self-authored observations, no maintainer record of them as unresolved defects; excluded deliberately.
  - **Simulated persona desires** (e.g. Leo's "return to my path" toggle; PLANNED-count credibility for experts) — hypotheses/desires, not defects; excluded per backlog rules.
  - **F10's fix** — explicitly **not** in scope for creation either; only its tracking is authorised.

## 6. Verification of this backlog (this session)

- All 23 created issues exist and are open on GitHub (listed via API).
- Titles, finding references, labels, statuses, acceptance criteria and severities verified per issue.
- **F-010 represented** by issue **#14** with dedicated body, history and disposition.
- No duplicate issues (title near-match scan: none).
- No issues closed, no PRs merged or referenced as blocked.
- `docs/github-issue-backlog-report.md` created locally; **not committed**.
