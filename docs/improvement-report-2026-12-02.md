# Improvement Report — QA Practice Lab (2026-12-02)

**Audit / remediation pass:** full-audit round 2 — homepage, catalogue filters, navigation
label drift, progress/tracks legends, storefront cart heading, and the `/api-reference` mobile
overflow follow-up.

**Date:** 2026-12-02 · **Status:** implemented in working tree, **not deployed, not pushed**

## Scope of this pass

Continuing the full-audit remediation plan (see `docs/new-user-journey-audit.md`,
`docs/ui-ux-audit.md`, `docs/human-usability-test-preparation.md`,
`docs/github-issue-backlog-report.md`). This pass closed the remaining low-severity findings
from the round-2 fix list:

| # | Finding | Issue | Fix applied | File(s) |
|---|---------|-------|-------------|---------|
| 1 | Homepage heading was generic / description hardcoded | HU / goal | H1 → `Learn software testing by actually testing software.`; description now uses the real `learningTracks.length` | `src/pages/DashboardPage.tsx` |
| 2 | Catalogue filter row too wide for beginners | usability brief | Primary row = search + difficulty + practice type + sort; advanced facets behind a "More filters" disclosure (default collapsed, auto-open on deep link with an applied facet) | `src/features/catalog/ScenarioFilterBar.tsx`, `src/styles/components.css` |
| 3 | Sidebar ↔ page heading drift for Tools entries | #23 | Labels corrected to real page titles (`Database Testing`, `Contract Testing`, `Performance Testing`, `Security Testing`, `Microservices & Event-Driven Testing`); storefront labels aligned (`Shop the catalogue`, `Checkout`, `Order history`); cart H1 → `Cart` | `src/lib/navigation.ts`, `src/features/cart/CartView.tsx` |
| 4 | "Do this next" always pinned to manual testing | #20 | Honest alternate entry links added | `src/features/dashboard/NextStepPanel.tsx`, `src/styles/pages.css` |
| 5 | Progress tiles mixed three units with no legend above them | #21 | Units legend moved above the tiles | `src/features/progress/ProgressDashboard.tsx`, `src/styles/pages.css` |
| 6 | Track cards mixed planned/listed + level-meter semantics | #22 | "How to read these cards" callout added | `src/pages/TracksPage.tsx` |
| 7 | `/api-reference` horizontal overflow at 360 px (F10 follow-up) | F10 reopened | `.response-list` implicit grid track clamped with `minmax(0, 1fr)`; flex row wraps; description `min-width: 0` | `src/styles/pages.css` |

## How each fix was verified

- **Homepage:** rendered heading confirmed via browser probe — `Learn software testing by
  actually testing software.`; description count derives from catalogue data.
- **Filters:** primary labels observed `["Difficulty", "Practice type", "Sort by"]`; disclosure
  collapsed by default; advanced hidden when no facet applied; mobile drawer retains all
  controls.
- **Nav drift:** new render-based drift guard (`tests/lib/navigation-drift.test.tsx`) renders real
  pages and asserts the nav label is the rendered `<h1>`; it caught three stale expectations in
  `tests/lib/navigation.test.ts` that had drifted to the old `SQL playground` / `Performance
  testing` / `Security testing` labels.
- **Legends:** progress legend measured above the stat grid; `/tracks` callout present.
- **Overflow:** full responsive sweep re-run — **0 px overflow** on the previously failing
  surface at 360/768/1440 × light/dark.

## Regression coverage added

- `tests/lib/catalog-recovery.test.ts` — zero-results recovery planners (facet reset choices,
  novice query aliases, suggestion sanity).
- `tests/lib/navigation-drift.test.tsx` — real-page nav ↔ heading drift guard.
- `tests/lib/navigation.test.ts` — refreshed label/heading expectations.

## Verification commands (this pass)

- `npm run check` → green (lint + typecheck clean; vitest **88 files / 1647 tests**).
- `npm run build` → clean (entry `index-jjefCr6h.js`, 472.95 kB / gzip 144.92 kB).
- Browser sweep (local preview serving fresh build, puppeteer): 21 routes × widths
  **360/390/768/1024/1440** × themes **light/dark** → **0 problems** (console errors filtered to
  expected guest-auth 401s; page errors / overflow / heading order / landmarks / unlabeled
  controls all clean).

## Not done / non-goals respected

- No deploy, no push, no production migration this pass.
- No safety-invariant, API-contract, D1, scoring, or seeded-defect behaviour changed.
- Training defects in the Meridian Outfitters sandbox were left intact.

## Remaining backlog (unchanged)

- #14 (F10) — resolved 2026-12-01/12-02 via §44 + this pass's `.response-list` fix; regression
  swept at 360 px.
- #16–#36 backlog items not selected for this pass remain open (see
  `docs/github-issue-backlog-report.md`).
- Maintainer follow-up: commit + release path
  (`npm run check && npm run build && npx wrangler pages deploy dist`) only with explicit
  approval.

## Reproduce / re-verify

```bash
npm run check && npm run build
# serve locally (preview) and sweep:
node .tmp-probe/verify.mjs   # 21 routes x 5 widths x 2 themes
npx vitest run tests/lib/navigation-drift.test.tsx tests/lib/catalog-recovery.test.ts
```
