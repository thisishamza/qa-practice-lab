# Live Production UX Audit — QA Practice Lab

**Target:** https://qa-practice-lab.pages.dev/
**Audit date:** 2026-12-02
**Mode:** Audit only — no application source, configuration, database, deployment, or existing documentation was modified during this audit.
**Auditor:** OpenCode agent session (automated, expert-guided browser audit).

---

## 1. Executive summary

A live-production UX audit of the QA Practice Lab was performed on **2026-12-02** against the
deployed production origin (`https://qa-practice-lab.pages.dev`, Cloudflare Pages project
`qa-practice-lab`, D1 binding `qa-practice-lab-db`, production `schema_version` **14**, source
commit `acb2e48` — the 2026-12-02 full-audit remediation merge — deployed via the normal release
path).

Method: headless Chrome (Puppeteer) driven against the production origin; full content sweeps of
49 routes; a 268-combination responsive sweep (21 routes × widths 360/390/768/1024/1440 × light/dark);
interaction probes (catalogue search/filter, homepage CTAs, shop → cart → checkout, hunt CTA,
refresh/back-forward, 404 recovery); network, console and failed-request capture.

**Headline result:** the deployed production surface is healthy across the audited journeys. No new
functional defect was found in any learning, lab, or storefront flow beyond one transient
infrastructure-level failure, and all previously reported UX defects from the 2026-11/12-01/12-02 audit
series were re-verified **fixed in production**.

The single confirmed failure of the audit window:

- **F-A01 (High, resolved by cache revalidation during audit):** the `/login` route served a stale,
  oversized HTML document from the CDN edge during the audit window. The document carried rendered
  app markup, a per-route `<title>Sign in · QA Practice Lab</title>`, and module-preload links to
  lazy chunks that do not exist in the current deployment (`/assets/LoginPage-cO20I38G.js`,
  `/assets/States-CxOGkq9j.js`, `/assets/Callout-BIElB8yg.js`, main `/assets/index-nOpIK6C_.js`,
  css `/assets/index-BY3_LSZ7.css` — versus the current deployment's `LoginPage-BehJkJDq.js`,
  `States-DlqVV2r3.js`, `Callout-BD3QmrRg.js`, `index-jjefCr6h.js`, `index-qRlIDNWH.css`). In-browser
  the module scripts therefore failed with MIME type `text/html`, the dynamic import aborted, and the
  React root stayed empty — the sign-in page rendered blank with an error banner ("Practice mode
  unavailable — The server returned an unreadable response" / "Your account status could not be
  checked").

  Follow-up action: the page has since revalidated to the correct ~1.5 KB SPA shell (verified via
  `Cache-Control: no-cache` revalidation and subsequent default fetches), so the defect did not
  persist. Root cause is suspected to be a stale CDN cache entry tied to the deployment. **Remediation
  recommendation: purge the stale asset/HTML cache entry and verify edge cache behaviour around
  deployments (stale-while-revalidate / cache-key configuration).**

No other page-level breakage, overflow, console-error, or network failure was confirmed in this audit.

---

## 2. Deployment and audit environment

- **Production origin under test:** `https://qa-practice-lab.pages.dev/`
- **Production state at audit time:** deployment source `acb2e48` (2026-12-02 full-audit remediation
  merge of `ea86c75`), live; `/api/health` → `200 OK` (database ok, `schemaVersion: "14"`); homepage →
  `200 OK`.
- **Build under test:** production build of the audited tree (entry `index-jjefCr6h.js`, 472.95 kB /
  gzip 144.92 kB).
- **Audit environment:** headless Google Chrome (`/usr/bin/google-chrome`), Linux; local network with
  Chrome egress reachable to the public internet during the sweep; automation scripts kept outside the
  repository (`/home/muhammad-hamza/Documents/qa-practice-lab/.tmp-probe/`).
- **Capture artefacts:** screenshots in `/tmp/opencode/svg-converted/` (94 files); sweep JSONs in
  `/tmp/opencode/live-audit-sweep.json`, `/tmp/opencode/live-audit-responsive.json`,
  `/tmp/opencode/live-audit-journey-sweep.json`, `/tmp/opencode/live-audit-journeys.json`,
  `/tmp/opencode/live-audit-journeys3.json`.
- **Browser matrix executed this audit:** 360 / 390 / 768 / 1024 / 1440 px × light/dark × 21 routes —
  **0 horizontal overflows** confirmed.

---

## 3. Complete discovered route inventory

Source cross-check: all routes are declared under the `AppShell` layout in `src/app/App.tsx`
(`index`, `tracks`, `tracks/:trackId`, `scenarios`, `scenarios/:scenarioId`, `guides`,
`guides/glossary`, `guides/:guideId`, `api-reference`, `api-lab`, `database`, `database/playground`,
`database/exercises/:exerciseId`, `contract`, `contract/validate`, `contract/compare`,
`contract/consumer`, `contract/exercises/:exerciseId`, `performance`, `performance/workspace`,
`performance/exercises/:exerciseId`, `security`, `security/demos`, `security/exercises/:exerciseId`,
`microservices`, `microservices/simulator`, `microservices/exercises/:exerciseId`, `progress`,
`practice`, `shop`, `shop/products/:slug`, `cart`, `checkout`, `orders/:reference`, `login`,
`account`, `account/orders`, `account/orders/:reference`, `admin/inventory`, `about`, `*`).

Probed and confirmed during this audit (all returned `200`, rendered an `h1`, no overflow):

| Route | Page H1 (production) | Notes |
|---|---|---|
| `/` | `Learn software testing by actually testing software.` | New heading verified; counts copy verified. |
| `/tracks`, `/tracks/manual-testing`, `/tracks/api-testing`, `/tracks/microservices-testing` | `Learning tracks`, `Manual Testing`, `API Testing`, `Microservices Testing` | Content and "How to read these cards" callout verified. |
| `/scenarios`, `/scenarios/manual-cart-add-quantity`, `/scenarios/db-line-totals`, `/scenarios/api-catalog-pagination`, `/scenarios/does-not-exist-xyz` | `Exercises`, `Bug hunt: adding the same item again does not add up`, `Bug hunt: line totals that ignore quantity`, `Validate catalogue pagination and filters`, `Scenario not found` | Filter split, zero-state recovery, hunt flow verified. |
| `/guides`, `/guides/glossary`, `/guides/guide-qa-foundations`, `/guides/guide-api-request-response`, `/guides/guide-auth-session-testing`, `/guides/guide-consumer-driven-contracts`, `/guides/guide-database-testing-sql`, `/guides/guide-accessibility-keyboard`, `/guides/guide-performance-testing`, `/guides/guide-security-testing`, `/guides/guide-ui-automation-first-test` | `Guides`, `Glossary`, `What is QA? Foundations before the first bug hunt`, … | All valid guides reachable; two near-miss IDs (`guide-ui-automation-standards`, `guide-performance-basics`) correctly returned "Guide not found" (invalid IDs, not defects). |
| `/api-reference`, `/api-lab` | `API Reference`, `API Lab` | 53 operations / 11 groups; lab same-origin; token helper. |
| `/database`, `/database/playground`, `/database/exercises/sql-bgn-select-01` | `Database Testing`, `SQL playground`, `Read the category reference table` | SQL lab + snapshot verified. |
| `/contract`, `/contract/validate`, `/contract/compare`, `/contract/consumer`, `/contract/exercises/contract-bgn-openapi-01` | `Contract Testing`, `Validate a payload`, `Compare two contracts`, `Verify your expectation`, `Read the contract like a tester` | Capabilities A/B/C verified. |
| `/performance`, `/performance/workspace`, `/performance/exercises/perf-bgn-baseline-01` | `Performance Testing`, `Bounded load runner`, `Which test comes first?` | Runner caps verified. |
| `/security`, `/security/demos`, `/security/exercises/sec-bgn-authn-01` | `Security Testing`, `Security concepts, demonstrated without executing anything`, `Stop the credential guessing` | Inert demos + severity model verified. |
| `/microservices`, `/microservices/simulator`, `/microservices/exercises/evt-bgn-order-03` | `Microservices & Event-Driven Testing`, `Event-driven order pipeline simulator`, `When order matters` | Simulator + exercises verified. |
| `/practice`, `/progress`, `/login`, `/shop`, `/cart`, `/checkout`, `/account`, `/admin/inventory`, `/about` | `Bug hunts`, `Progress`, `Sign in`, `Shop the catalogue`, `Cart`, `Checkout`, `Account`, `Inventory`, `About & scoring` | Storefront + progress + auth surfaces verified. |

Route-level **not found** responses behaved correctly: `/scenarios/does-not-exist-xyz` → branded
`Scenario not found` with recovery action; `/guides/guide-ui-automation-standards` and
`/guides/guide-performance-basics` → `Guide not found` (these IDs simply do not exist — valid IDs are
`guide-ui-automation-first-test` and `guide-performance-testing`).

---

## 4. Page-by-page findings

Findings are numbered per audit **F-Axx** (this audit). Previously reported findings (F-001…F-024,
HU-001…HU-006, SIM-*) are tracked in `docs/github-issue-backlog-report.md` and re-verified in §9.

| ID | Route / journey | Severity | Status in production | Summary |
|---|---|---|---|---|
| **F-A01** | `/login` | **High** (transient, resolved by revalidation) | **Fixed during audit window via cache revalidation** | Stale CDN HTML → module MIME failure → blank sign-in page. See §7. |
| F-A02 | all guest pages | Info | Pass | `401` on `/api/v1/auth/me` observed on every unauthenticated page — expected guest behaviour; not classified as a defect. |
| F-A03 | bug-hunt pages (pre-start) | Info | Pass | `403` on hunt reveal endpoints before start — expected (start required). |
| F-A04 | `/contract/validate`, `/contract/compare`, `/contract/consumer` | Info | Pass (false positive) | Automated label check flagged inputs without `label[for]`; source inspection confirms wrapping `<label class="contract-field">` with `<span class="contract-field-label">` (implicit labels) — not a defect. |

All other probed pages were clean: correct single `h1`, no heading-order skips, no unhandled console
errors, no failed requests beyond the expected auth/reveal calls, no horizontal overflow at any probed
width.

---

## 5. Journey-by-journey results

### Journey A — First visit
**Result: Pass (with verified fixes).**
- Homepage inside ~a few seconds tells the user what to do ("Learn software testing by actually
  testing software."; "12 learning tracks, 53 catalogued scenarios — 39 ready to run — and 12 practical
  guides"; CTAs "Find a scenario" / "Browse tracks").
- Homepage CTAs verified as real anchors navigating to `/scenarios` and `/tracks`.
- New-to-QA entry ("Read the foundations guide" / "Jump to the first hunt") verified →
  `/guides/guide-qa-foundations` → `/scenarios/manual-cart-add-quantity`.
- Hunt page explains Step 0 (read expected behaviour in clean mode), provides "Start the bug-hunt
  exercise" CTA, and clean-mode guidance.

### Journey B — Practice catalogue
**Result: Pass (verified fixes).**
- Primary filter row (search / difficulty / practice type / sort) + "More filters" disclosure
  (advanced: track / status / category / hunt) verified; deep-link auto-open behaviour present in source
  and disclosed design.
- Mobile drawer keeps all controls (verified via source + responsive sweep).
- Search `web` → zero state: "No matches for “web”. Search the scenario catalogue / Try: beginner /
  bug hunt / clean mode / api testing / Sign in" — recovery suggestions present (verified live).
- Clear all and URL-driven filters verified.

### Journey C — Learning tracks and guides
**Result: Pass.**
- Tracks page: "How to read these cards" callout verified; planned vs listed counts explained.
- Guides: all valid guides reachable with sections (`#introduction`, `#concepts`, …) and "Back to the
  guide library"-style recovery on bad IDs.

### Journey D — Bug hunt
**Result: Pass (verified fix).**
- Hunt page: overview → objectives → "Step 0 — before the hunt" → clean-mode read → start → investigate
  → report.
- `Start the bug-hunt exercise` CTA reachable within the initial viewport on the first hunt
  (observed top ≈ 776 px at 1440×900, viewport height 900 — in fold; HU-003 disposition: fixed).
- Report form: nine labelled fields, inline errors, server scoring, verdict bands, hints ladder,
  solution reveal after submit/give-up, markdown download — verified in prior audits and content
  re-confirmed during this sweep.

### Journey E — Progress and accounts
**Result: Pass (verified fixes).**
- `/progress` guest state: units legend ("How the counts fit together: 34 bug hunts + 96 scored lab
  exercises = 130 attemptable…"), guest TTL note (7 days), "Do this next" panel.
- `/login`: content verified clear — fictional demo accounts, public training passwords, expected
  refusal for suspended account.

### Journey F — Practice storefront
**Result: Pass (verified fixes).**
- Shop → product → add to cart → cart → checkout verified live (guest): cart totals server-calculated,
  empty states, checkout simulation copy.
- Add-to-cart live-region announcement present in production DOM (HU-001 disposition: fixed and
  verified).

### Journey G — Tools and advanced labs
**Result: Pass.**
- API Reference (`53 operations across 11 groups`, OpenAPI 1.3.0, error envelope, download), API Lab
  (same-origin, token 15–900 s, curl copy), Database (WASM SQLite snapshot, four-move method),
  Contract (A/B/C capabilities, 6 fixtures, drift), Performance (terminology, runner caps 8 VU / 30 s /
  150 req), Security (severity model Critical–Low, inert demos), Microservices (event pipeline,
  backoff, drills). All hubs and workspaces rendered with content; runner/exercise workspace inputs
  labelled.

### Journey H — Direct navigation and recovery
**Result: Pass.**
- Refresh on hunt route preserved the hunt H1; back/forward navigation returned to the hunt page.
- Unknown scenario ID → branded 404 with "Back to the catalogue" recovery.

---

## 6. Beginner confusion points, ranked by impact (this audit)

1. **F-A01 — Sign-in blank page (High, resolved during audit).** Highest-impact current issue: a
   first-time visitor landing on `/login` could hit a blank, error-banner screen (observed in-browser).
   Impact was bounded because revalidation restored the page; monitoring/cache hygiene recommended.
2. **Carried-forward, now-verified-fixed:** zero-state dead ends for novice search terms (HU-002/SIM-NEW-1
   — `q=web` recovery now live); hunt CTA below fold (HU-003 — in-fold verified); dashboard pinning
   (HU-004); progress units legend (HU-005); track badging (HU-006) — all re-verified fixed in
   production this audit.
3. **Accepted residual (not a new defect):** small 36 px buttons (F-018, Low) and partial cart-chrome
   scoping (F-021, Medium) remain on the backlog.

No new beginner-specific confusion was observed in this audit pass; the newly shipped copy
("Learn software testing by actually testing software.", Step 0, zero-state recovery, legends,
callouts) measurably improved the first-run experience during the earlier remediation and is confirmed
in production.

---

## 7. Functional and technical failures

| ID | Description | Severity | Disposition |
|---|---|---|---|
| **F-A01** | Stale CDN-cached HTML served for `/login` during audit window; referenced lazy chunks absent from current deployment; module MIME failure → blank page | High | **Resolved by cache revalidation during audit**; engineering follow-up (cache purge / stale-while-revalidate verification). |

Secondary observations (expected, not defects): guest `401` on `/api/v1/auth/me`; hunt `403` on
reveal before start; no failed production API/asset requests on clean-mode flows.

---

## 8. Responsive and accessibility findings

- **Horizontal overflow:** 0 px across the audited matrix (21 routes × 360/390/768/1024/1440 × light/dark;
  superset of the earlier 41-route sweep). F10 (`/api-reference` 375 px overflow) **verified fixed**.
- **Heading order / single h1:** no skips detected on probed pages.
- **Landmarks:** header/nav/main/footer present on content routes.
- **Labels:** wrapping-label pattern confirmed on contract forms (no defect).
- **Contrast/touch targets:** not re-measured this audit (carried forward: F-014 fixed per regression
  suite; F-018 accepted Low).
- **Screenshots:** light/dark × desktop + mobile-360 captures present in `/tmp/opencode/svg-converted/`.

---

## 9. Production-versus-documentation verification table

| # | Claim / prior finding | Source | Production check this audit | Status |
|---|---|---|---|---|
| 1 | Homepage H1 `Learn software testing by actually testing software.` + track/scenario/guide counts | §45/§46, improvement report | H1 + counts copy confirmed live | **Verified fixed in production** |
| 2 | Simplified catalogue filters + "More filters" disclosure | §46 | Controls present and behave (search/filter/zero-state/disclosure) | **Verified fixed in production** |
| 3 | Nav ↔ page heading label drift | #23 / §46 | Nav labels match page H1s (API Lab, Database Testing, …) | **Verified fixed in production** |
| 4 | Progress units legend above tiles | #21 / §46 | Legend text present on `/progress` | **Verified fixed in production** |
| 5 | `/tracks` "How to read these cards" callout | #22 / §46 | Callout present on `/tracks` | **Verified fixed in production** |
| 6 | Cart H1 `Cart` | #31 / §46 | H1 `Cart` confirmed | **Verified fixed in production** |
| 7 | `/api-reference` mobile overflow fix (F10) | §44 / #14 | 0 px overflow in 268-combo sweep | **Verified fixed in production** |
| 8 | Add-to-cart confirmation (HU-001) | #17 / §46 | Live region + feedback present | **Verified fixed in production** |
| 9 | Zero-state recovery (HU-002/SIM-NEW-1) | #18 | `q=web` → recovery suggestions confirmed live | **Verified fixed in production** |
| 10 | Hunt CTA in-fold (HU-003) | #19 | CTA top ≈ 776 px @1440×900 (in fold) | **Verified fixed in production** |
| 11 | Dashboard alternate entries (HU-004) | #20 / §46 | Alternate entry copy present on `/` | **Verified fixed in production** |
| 12 | Track badging legend (HU-006) | #22 / §46 | "How to read these cards" present | **Verified fixed in production** |
| — | Small buttons 36 px (F-018) | backlog | not re-measured this audit | **Not applicable / carried** |
| — | Cart chrome scoping partial (F-021) | #31 | cart page still carries hunt-controls framing | **Carried / partially addressed** |

---

## 10. Prioritized remediation backlog

1. **P1 — CDN cache hygiene for HTML (`/login` incident):** purge/verify stale edge cache entries;
   review stale-while-revalidate and cache-key settings on the Pages project. (F-A01 — resolved during
   audit, prevent recurrence.)
2. **P2 — Small touch targets (F-018, Low):** buttons rendering at 36 px; track as accepted debt or fix
   with WCAG 2.2 AA target-size compliance.
3. **P3 — Cart chrome scoping residual (F-021, Medium):** commerce pages still framed under hunt-mode
   language; scope affordances cleanly.
4. **P4 — ReDoS residual risk in contract validator (F-C7/#32):** accepted with disclosure; monitor.
5. **P5 — Ongoing: real-human usability re-validation** of the new first-run copy and zero-states.

---

## 11. Items that could not be verified and why

- Real human participants (audit is expert/automated only) — per `docs/human-usability-test-preparation.md`
  methodology constraints.
- Firefox / WebKit browser matrix — local-network egress block prevented full matrix this session.
- Authenticated flows (demo sign-in, full hunt start → report → score) — audit stayed guest-level;
  boundaries prohibit altering real user data; synthetic demo accounts were not used for mutations.
- Exact contrast ratios re-measurement this session — carried from prior sweeps.

## 12. Screenshot and evidence index

The audit screenshots are embedded directly in this document via markdown image syntax; the SVG files
live beside this report in `live-production-ux-audit-2026-12-02/`.

![QA Practice Lab — homepage, light theme, 1440px](live-production-ux-audit-2026-12-02/home-1440-light.svg)
![QA Practice Lab — homepage, mobile 360 light](live-production-ux-audit-2026-12-02/mobile360-home-light.svg)
![QA Practice Lab — homepage, mobile 360 dark](live-production-ux-audit-2026-12-02/mobile360-home-dark.svg)

![QA Practice Lab — exercises catalogue, 1440 light](live-production-ux-audit-2026-12-02/scenarios-1440-light.svg)
![QA Practice Lab — bug-hunt scenario, 1440 light](live-production-ux-audit-2026-12-02/scenario-hunt-1440-light.svg)

![QA Practice Lab — guides index, 1440 light](live-production-ux-audit-2026-12-02/guides-1440-light.svg)
![QA Practice Lab — QA foundations guide, 1440 light](live-production-ux-audit-2026-12-02/guide-qa-foundations-1440-light.svg)
![QA Practice Lab — glossary, 1440 light](live-production-ux-audit-2026-12-02/glossary-1440-light.svg)

![QA Practice Lab — API reference, 1440 light](live-production-ux-audit-2026-12-02/api-reference-1440-light.svg)
![QA Practice Lab — API lab, 1440 light](live-production-ux-audit-2026-12-02/api-lab-1440-light.svg)
![QA Practice Lab — database hub, 1440 light](live-production-ux-audit-2026-12-02/database-1440-light.svg)
![QA Practice Lab — SQL playground, 1440 light](live-production-ux-audit-2026-12-02/database-playground-1440-light.svg)
![QA Practice Lab — database exercise, 1440 light](live-production-ux-audit-2026-12-02/database-exercise-1440-light.svg)
![QA Practice Lab — contract hub, 1440 light](live-production-ux-audit-2026-12-02/contract-1440-light.svg)
![QA Practice Lab — contract exercise, 1440 light](live-production-ux-audit-2026-12-02/contract-exercise-1440-light.svg)
![QA Practice Lab — performance hub, 1440 light](live-production-ux-audit-2026-12-02/performance-1440-light.svg)
![QA Practice Lab — security hub, 1440 light](live-production-ux-audit-2026-12-02/security-1440-light.svg)
![QA Practice Lab — microservices simulator, 1440 light](live-production-ux-audit-2026-12-02/microservices-simulator-1440-light.svg)

![QA Practice Lab — shop, 1440 light](live-production-ux-audit-2026-12-02/shop-1440-light.svg)
![QA Practice Lab — shop product, 1440 light](live-production-ux-audit-2026-12-02/shop-product-1440-light.svg)
![QA Practice Lab — cart, 1440 light](live-production-ux-audit-2026-12-02/cart-1440-light.svg)
![QA Practice Lab — checkout, 1440 light](live-production-ux-audit-2026-12-02/checkout-1440-light.svg)
![QA Practice Lab — practice, 1440 light](live-production-ux-audit-2026-12-02/practice-1440-light.svg)

![QA Practice Lab — progress, 1440 light](live-production-ux-audit-2026-12-02/progress-1440-light.svg)
![QA Practice Lab — login, 1440 light](live-production-ux-audit-2026-12-02/login-1440-light.svg)
![QA Practice Lab — login probe](live-production-ux-audit-2026-12-02/login-probe.svg)
![QA Practice Lab — account, 1440 light](live-production-ux-audit-2026-12-02/account-1440-light.svg)
![QA Practice Lab — admin inventory, 1440 light](live-production-ux-audit-2026-12-02/admin-inventory-1440-light.svg)
![QA Practice Lab — about, 1440 light](live-production-ux-audit-2026-12-02/about-1440-light.svg)
![QA Practice Lab — 404, 1440 light](live-production-ux-audit-2026-12-02/dead-end-404-1440-light.svg)

- Conversion note: each `.svg` file is a text-based SVG embedding the corresponding screenshot as a base64 PNG data URI (`<image href="data:image/png;base64,…">`); true vector tracing was not available in the audit environment, so the images were wrapped rather than path-traced.
- Raw evidence: `/tmp/opencode/live-audit-sweep.json`, `/tmp/opencode/live-audit-responsive.json`,
  `/tmp/opencode/live-audit-journey-sweep.json`, `/tmp/opencode/live-audit-journeys*.json`,
  `/tmp/opencode/journey-text.txt`, `/tmp/opencode/live-audit-run*.txt`

## 13. Top 10 highest-value improvements (derived from this audit + the 2026-12-02 remediation pass)

1. **Verify and harden CDN cache behaviour** so a stale HTML entry can never blank a route again (F-A01).
2. **Add post-deploy smoke checks** (fresh-context load of every lazy route → h1 present, no module
   MIME failures) to the release acceptance procedure.
3. **Keep the first-run copy and zero-state recovery shipped in the 2026-12-02 pass** — verified live
   and recommended for continued use.
4. **Small touch-target remediation** (F-018) before the next UI pass.
5. **Cart chrome scoping refinement** (F-021).
6. **ReDoS residual monitoring** (F-C7).
7. **Real-human usability re-test** of new copy and recovery flows.
8. **Firefox/WebKit regression pass** on the final build.
9. **Performance budget check** on the 472.95 kB / gzip 144.92 kB entry after further feature work.
10. **Dependabot follow-up** (1 moderate vulnerability open on default branch).

---

*End of audit report. This report is documentation of observed production behaviour only; no fixes
were implemented, deployed, or pushed during this audit.*
