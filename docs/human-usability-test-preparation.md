# QA Practice Lab — Human Usability Test Preparation & First-Visitor Evaluation

**Date:** 2026-11-18 · **Evaluator:** OpenCode agent session (acting as senior UX researcher)
**Product under evaluation:** https://qa-practice-lab.pages.dev (production deployment `1573feaf-df8f-4d86-9c51-accf38d906b2`, source `91ba58a`, D1 `schema_version` 14)
**Perspective:** a first-time visitor with no prior knowledge of the lab, its tracks, hunts, labs or terminology.
**Method:** browser-based walkthrough (Firefox 155 primary; 375 px and 1440 px checks; keyboard and DOM inspection). Five scripted tasks, performed against production, plus DOM/landmark/focus inspection.

> **Mandatory statement.** This report is an *expert, automated, criteria-based* evaluation.
> **It is not a substitute for testing with real human participants.** No human was observed
> using this product. Every finding and every "completable" verdict must be re-validated in a
> moderated human usability session before it informs design decisions. Section 7 lists the
> questions real participants must answer; Section 8 defines the recommended follow-up plan.

---

## 1. Executive summary

A first-time visitor can complete all five assigned tasks on production today. The recently
released UI/UX redesign (R1–R4) shows its value: the navigation explains the product before it
asks for action, honest status labelling holds everywhere a task was exercised, and the
bug-hunt and progress models are explained pre-activation. The remaining problems are
**findability and feedback**, not capability: the catalogue's literal search zeroes out on the
mildly-unexpected word "web"; adding to the cart gives no confirmation beyond a badge count;
and the single most important action on a wired hunt page sits over a thousand pixels below
the fold after a wall of educational prose. None of these is release-blocking. The highest-risk
gap is methodological, not functional: **no human has ever used this build**, and this
evaluation must not be read as human evidence.

**Task completion: 5 / 5 completable** (with guidance quality varying by entry point — see §4).
No critical or high severity findings were observed. **Six findings recorded: 2 medium, 4 low** (see §5).

## 2. Testing environment and limitations

| Item | Detail |
|---|---|
| URL | https://qa-practice-lab.pages.dev (production) |
| Primary browser | Firefox 155 (Playwright-driven); headless |
| Viewports | 1440×900 (desktop), 375×812 (mobile) |
| Session | Fresh anonymous guest sessions per context (clean cookies/localStorage semantics); **no sign-in performed**; demo accounts not used |
| Production mutation | One "Add to cart" interaction was performed (task 5 explicitly requires it). A single anonymous practice cart row exists in production D1 (no order, no checkout, no personal data; expires with the practice session — ≤ 7 days). No checkout, purchase or data change was made. |
| Not exercised | Checkout/payment, order confirmation, sign-in/registration, hunt activation (would mutate prod), defect injection, admin surfaces, API-Lab execution of live mutating calls |
| Console noise | Signed-out `GET /api/v1/auth/me` 401 probe on every page load is expected and filtered out of all error readings |
| Network | This machine's Chrome egress to the Cloudflare edge intermittently hardens into QUIC/CONNECTION_RESET blocks (documented 2026-11-17); Firefox was used throughout and renders cleanly |
| Evidence | Screenshots saved locally at `/tmp/opencode/human-usability-shots/` (13 files, ~MB each). **They are reference material for this document and are deliberately NOT committed, pushed or deployed.** Paths cited below are local paths that will not resolve on another machine |
| F10 (`/api-reference` 375 px overflow) | Maintainer-accepted, excluded from the redesign release; **not investigated, not re-measured, not reopened** in this evaluation. A first-time visitor on a phone may still meet it |
| Known limits of evidence | No screen reader installed; no axe/pa11y installed; reduced-motion emulated previously (not re-emulated here); DOM probes cover structure, not lived SR experience; no timing instrumentation; click counts approximate |

## 3. Scenario results

For each task: exact path taken, outcome, and evaluation against the nine criteria.

### Task 1 — Find where a beginner should start learning API testing

**Path:** `/` → sidebar `Learning paths` (`/tracks`) → card `API Testing` (`/tracks/api-testing`).
Expected path taken by a literal-minded visitor: Hero CTA `Find a scenario` → `/scenarios` →
search `api` (15 ready matches) → `API console` lab. Both converge on the same place: the API Testing track and its beginner-runnable catalogue entries.

**Outcome: completable, ~2 clicks to the track; ~3 to a runnable beginner exercise.**

- Navigation: `Learning paths` label predicts a catalogue of tracks; correct.
- The API Testing track page ("Read the contract, then challenge it.") opens with `Getting started` copy ("Begin with catalogue search…") and lists 5 catalogue scenarios with availability badges, including **READY — Bug hunt: the category filter changes nothing** (Beginner) and **READY — Validate catalogue pagination and filters** (Beginner; also a learning-by-API-console target).
- Dashboard's "Do this next" steers everyone to the *manual-testing* cart-totals hunt — truthful fixed order, but offers no API-testing-specific starting affordance (see HU-004).
- Labels: "INTERMEDIATE" on the API Testing track card vs Beginner-level content *within* it is honest but slightly self-contradictory for a beginner (see HU-006).
- Hierarchy/Next action: good — one page, one question answered.
- Accessibility: skip link, landmarks, single h1, 0 heading skips, 0 unlabeled controls on the route (probed this session).
- Confusion points: "8 exercises planned / 5 listed" — PLANNED counts include placeholders; a beginner may misread the ratio as failure risk (see HU-006).
- **Rating: completable, good quality.** (Track content itself was not re-audited for pedagogic accuracy — out of scope.)

**Evidence:** `01-home-full.png`, `02-tracks.png`, `03-api-testing-track.png`. DOM: tracks route passes landmark/heading probes (19-route sweep, closure record §29.3).

### Task 2 — Find a practical exercise for practising web application testing

**Path:** `/` → sidebar `Exercises` (`/scenarios`) → type `web` in catalogue search → **0 results**. Recovery path: clear, notice **"No scenarios match those filters — Nothing matches 'web'… Try a broader term or clear the filters"** with a `Clear all` link. Alternative recovery: filter `TESTING TRACK = Manual Testing` + `MODE = Bug hunt` → 4 READY beginner/intermediate cards (functional web-testing practice: cart totals, blank customer name, shop search, adding items) — e.g. **"Bug hunt: shop search misses products that should match" (READY, Intermediate)**.

**Outcome: completable, but the most natural query term fails the visitor.** (HU-002)

- Navigation: `Exercises` predicts one place for exercises — correct (R2 redesign working as intended). The scored lab drills (Database/Contract/Performance/Security/Microservices) are surfaced as separate cards — visible, not buried.
- Terminology: "Scenario", "Bug hunt", "Clean mode", "READY" all carry definitions in situ ("How to read this catalogue" callout, visible without scrolling; `READY · BUG-HUNT EXERCISE` badges).
- Global search (`/` shortcut or top bar) for `api` (tested for the adjacent task) returns an grouped Exercises/Guides/Labs panel — e.g. "Validate API token expiry and revocation", "Read an API response like a tester", "API console" — strong.
- Information hierarchy: the two-column lab grid + 3-up scenario cards is dense but structured; counts (`39 READY · 7 PLANNED · 7 IN DESIGN`) are shown before the fold.
- Accessibility: `role="combobox"` search panel with grouped listbox; tested lightly here (not exhaustively re-probed).
- Confusion points: **zero-results state offers no "did you mean" or popular alternatives**; "web" is arguably the single most probable novice query for web app testing.
- **Rating: completable with one avoidable dead end (HU-002).**

**Evidence:** `04-scenarios.png`, `05-search-web-zero.png`; catalogue search results `q=api` → 15 cards; `q=web` → 0; `q=bug` → 41; DOM probe set.

### Task 3 — Find a bug-hunt exercise and determine what the visitor is expected to do

**Path (visitor A, curious):** sidebar `Bug hunts` (`/practice`) → reads "Two modes, one shop" and the four numbered steps before any hunt starts → `Bug hunt: order line totals at checkout`.
**Path (visitor B):** `Exercises` → `Bug hunt: order line totals at checkout` scenario card → scenario page.

**Outcome: completable. Expectations are set before activation — the ambiguity the audit originally flagged (F-010) is resolved in production.**

- `/practice` opens with an explicit primer: clean vs bug-hunt mode definitions, defect scoping ("scoped to your browser session… cart and orders are kept"), a 4-step "how a bug hunt works" list (start → investigate with 3-level hints → report scored deterministically → reset anytime), and the recommended path with live completion state ("NOT STARTED").
- The wired scenario page states its objective in one sentence ("A live defect report says the confirmation line totals do not match the quantities ordered…"), lists objectives, concepts, suggested investigation focus, expected outcomes, and a "How your report is evaluated" rubric pointer — a visitor can determine precisely what is expected **without starting anything**.
- Friction (verified, pre-existing pattern from the audit's task 3, still accurate): the **`Start the bug-hunt exercise` CTA is ~1,076 px down a 2,182 px page** — behind a full learning ladder (scenario overview → objectives → concepts → focus → outcomes → report expectations → prerequisites → facts). A motivated visitor will scroll; an impatient one may read the catalogue as passive documentation (see HU-003).
- Copy quality is the strongest surface on the site: plain, concrete, nothing threatening; the "Reset to clean whenever you want" reassurance is explicit.
- Accessibility: `/practice` carries `aria-live` region; collapsible sections not required here; single h1; breadcrumbs present (`Dashboard / Bug hunts`).
- **Rating: completable, excellent expectation-setting (one friction point, HU-003).**

**Evidence:** `06-bughunts.png`, `07-wired-hunt-scenario.png`, `07b-wired-hunt-scenario-head.png`; CTA offset measured via DOM probe (`top: 1076, pageHeight: 2182`).

### Task 4 — Find where a visitor can view their learning progress

**Path:** sidebar `My work` → `Progress` (`/progress`). Breadcrumbs `Dashboard / Progress`.

**Outcome: completable; the page both reports and orients.**

- Header states plainly: "Real numbers from your own practice attempts on this server…" and a **Guest progress — temporary by design** callout (7-day expiry, sign in to attribute).
- "Do this next" panel names the next exercise with a fixed, disclosed order (explicitly "not intelligent personalisation") — answers the visitor's real question, not just "what have I done".
- Six stat tiles (attempts, reports, defects 0/34, hints, best/avg score) + discovery bar; six collapsible `<details>` area sections ("Not started yet") and "Recent submissions".
- Friction: attribute denominators vary by scope ("130 attemptable exercises", "0 of 34", "0/10 reported" per section, "0/44 Database"); a first-time visitor may misread which unit counts what (HU-005). Zero-state wordiness is a deliberate trade-off (honesty over brevity).
- Accessibility: expandable sections use native `<summary>` semantics; 0 heading skips; focus visible; keyboard disclosure toggle works (verified in the redesign; spot-checked here only).
- **Rating: completable, strong.**

**Evidence:** `08-progress.png`; DOM probes (landmarks, h1, heading order).

### Task 5 — Find the practice shop, add an item to the cart, and determine the next step

**Path:** sidebar `Practice App` → `Meridian Storefront` (`/shop`) → `Add to cart` on the first product (Sundrift Pocket Compass, $22.50) → cart badge becomes `1` → sidebar `Cart` (`/cart`) → item, server-calculated totals, session-scoping note, `Proceed to checkout` CTA visible → **stopped before checkout, as required.**

**Outcome: completable. Commerce flow is legible; feedback is the weak link.**

- Storefront opens with the honesty triad: clean-mode banner, "MERIDIAN OUTFITTERS — Shop the catalogue… nothing here can be purchased", prices/stock synthetic.
- `Add to cart` (44 px control; keyboard-reachable — found at Tab stop ~13 in the 375 px probe).
- **No toast, no button state change, no live-region announcement on add.** The only feedback is the badge in the top bar (`Cart, 1 item`, `aria-label` updated). A screen-reader user hears nothing; a sighted mouse user must look up to notice (HU-001).
- Cart page: item, price, quantity controls, "Clear cart", "Proceed to checkout", plus the simulated-payment disclosure — the next step (checkout) is unmissable.
- Accessibility: `.cart-badge` carries `aria-hidden` with the count exposed via the link's `aria-label`; mode banner `role="status"`.
- **Rating: completable; next action highly visible; single confirmation-feedback defect (HU-001).**

**Evidence:** `09-shop.png`, `10-after-add.png`, `11-cart.png`, `12-home-mobile.png`; add-click DOM probe (live regions before/after — none mutated); keyboard probe.

## 4. Task completion table

| # | Task | Completed | Steps | Quality of path | Blocking issues |
|---|---|---|---|---|---|
| 1 | Beginner start for API testing | ✅ | 2–3 | Good | None (HU-004 minor) |
| 2 | Web application testing exercise | ✅ | 2 (recovery) | Fair–good | HU-002 (dead-end query) |
| 3 | Bug-hunt exercise expectations | ✅ | 1–2 | Excellent | HU-003 (CTA below fold) |
| 4 | View learning progress | ✅ | 1 | Strong | HU-005 (units mix) |
| 5 | Add item to cart, see next step | ✅ | 3 | Good | HU-001 (no add confirmation) |

No task failed. Two tasks needed one recovery step (2: zero-results; 3: scroll). Click counts approximate (no instrumentation).

## 5. Usability findings ranked by severity

| ID | Related task | Page/route | Observed behaviour | Why it may cause difficulty | Severity | Evidence | Suggested improvement |
|---|---|---|---|---|---|---|---|
| HU-001 | 5 | `/shop` | Clicking `Add to cart` changes nothing on screen except the top-bar badge count (`.cart-badge`); no toast, no button feedback, no `aria-live` announcement | Novice and SR users cannot confirm the action happened; drives second-clicks and uncertainty | **Medium** (a11y + feedback) | Live-region probe pre/post add; badge 0→1; `.mode-banner` is the only status region present | Add a brief inline confirmation (button state "Added ✓" and/or toast + `role="status"` message) announced once |
| HU-002 | 2 | `/scenarios` | Catalogue search `web` → "No scenarios match those filters… Try a broader term"; zero cards; natural novice term yields a dead end | A beginner concludes "the app has no web testing exercises" — most likely first-session bounce cause | **Medium** | `05-search-web-zero.png`; `q=web` → 0 cards; `q=api` → 15; `q=bug` → 41 | Seed zero-state with related matches ("Manual testing", "UI"), or map common synonyms to tracks; show READY manual-track results as fallback |
| HU-003 | 3 | `/scenarios/:id` (wired hunts) | `Start the bug-hunt exercise` CTA at ~1,076 px of a 2,182 px page, behind 8 prose sections | Motivation decays before the action; hunt start reads as optional reading — inconsistent with the page's goal | **Low–Medium** | DOM probe (top/pageHeight) | Pin the CTA in the right rail / sticky footer below the fold, or duplicate a compact CTA after the scenario overview |
| HU-004 | 1 | `/` (Dashboard) | "Your next step" always proposes the manual-testing cart-totals hunt (fixed order); nothing API-specific on the home surface | API-oriented visitor sees their intent is ranked second-class; entry friction | **Low** | `01-home-full.png` (NextStepPanel) | Offer 2–3 persona seeds ("I want to test an API…" → API Testing track) or a manual/API toggle on the panel — requires maintainer authorisation |
| HU-005 | 4 | `/progress` | Numeric denominators change unit per scope (130 attemptable, 0/34 discovery ceiling, per-area "0/10", "0/44") | Visitors can't tell what "0 of 130" vs "0 of 34" mean at a glance; erodes trust in an otherwise excellent page | **Low** | `08-progress.png` | One-line legend above the tiles, or consistent unit labels ("hunts", "lab drills", "submissions") |
| HU-006 | 1, 2 | `/tracks`, track pages | Track cards mix "PLANNED/EXERCISES PLANNED" placeholders with runnable "LISTED"; no legend like the one on `/scenarios`; "API Testing — INTERMEDIATE" contains Beginner content | Novices can't decode the badging system without prior exposure; self-contradictory difficulty signal | **Low** | `02-tracks.png`, `03-api-testing-track.png` | Replicate the "How to read this" legend (or a compact one) on `/tracks`; align difficulty badges with content level |

**No Critical or High findings** were observed on production in this pass.
**Verified observations vs hypotheses.** HU-001/002/003/005/006 are *observed* (DOM/probe/screenshot). HU-004's "self-contradictory difficulty" phrasing is an *interpretation* pending human validation (a track being above its beginner content may be deliberate sequencing). No hypothesis is presented as verified behaviour beyond its evidence line.

### Deliberately out of scope / not performed
- F10 (`/api-reference` mobile overflow) — excluded by maintainer acceptance; not evaluated.
- Hunt activation on production — would mutate production data; expectations were evaluated from copy and DOM only.
- Checkout flow beyond the cart — explicitly stopped as instructed.
- Visual regression on 200 % zoom, reduced-motion, screen readers — previously recorded (closure §29); not re-done here.
- Performance — first rendering was felt-fast (FCP not instrumented); no claim made.

## 6. Screenshots and evidence references (local, not committed)

All artefacts live in `/tmp/opencode/human-usability-shots/` on the evaluating machine only:

| ID | File | Shows |
|---|---|---|
| EV-01 | `01-home-full.png` | Dashboard: hero, Next step panel (manual cart-totals), curriculum, tracks |
| EV-02 | `02-tracks.png` | Learning paths: 12 tracks, BEGINNER/INTERMEDIATE badges |
| EV-03 | `03-api-testing-track.png` | API Testing track: Getting started, 5 listed scenarios w/ READY badges |
| EV-04 | `04-scenarios.png` | Exercises hub: lab cards, 39 READY count, filter rail, catalogue |
| EV-05 | `05-search-web-zero.png` | `web` zero-results state |
| EV-06 | `06-bughunts.png` | Bug hunts page: two modes + 4 steps + Recommended path |
| EV-07/07b | `07-wired-hunt-scenario.png`, `07b-…-head.png` | Wired hunt page: objectives → rubric → CTA offset |
| EV-08 | `08-progress.png` | Progress: guest banner, Do this next, tiles, collapsible areas |
| EV-09 | `09-shop.png` | Storefront: 40 products, add-to-cart |
| EV-10 | `10-after-add.png` | Post-add state (badge only; no toast) |
| EV-11 | `11-cart.png` | Cart: item, session note, "Proceed to checkout" |
| EV-12 | `12-home-mobile.png` | Mobile (375 px) dashboard |

Raw probes (DOM dumps, Tab sequences, live-region diffs) were printed to this session's log; scripts retained alongside screenshots. None of these files are referenced by the application, committed, pushed or deployed.

## 7. Questions to ask real human participants

For the five tasks, ask participants to think aloud and then compare with this evaluation:

1. Without any prior context, what does the hero line "Practise testing across the whole stack" make you expect this product to do? Where do you click first?
2. If you wanted to become job-ready for **API** testing specifically, where would you start and why? (Do they notice "Learning paths", the API Testing track, or the API console?)
3. Search for something to practice. What do you type, and what do you do when the results are empty? Would you try again here, or leave?
4. What does **"READY"**, **"IN DESIGN"**, **"Bug hunt"**, **"Clean mode"**, **"Discovery"** mean to you — before reading any help text? Where did you read about them?
5. How a bug hunt works — can you explain back what "discovery" and "hints never lower your score" mean in your own words before starting one?
6. After adding an item to the cart, how would you confirm it worked? What would make you check out here vs abandon?
7. Looking at Progress, tell me what "0 of 34" and "0 of 130" mean. Which one matters to you?
8. You have 7 minutes and no instructions — show me the one thing you'd do first and narrate what the site tells you along the way.
9. What would make you distrust a score on this site?
10. Is anything scary about "sign in with a demo account"? What would you need to see to feel safe?

## 8. Recommended follow-up human testing plan

1. **Recruitment:** 6–8 participants across two profiles — (a) junior QA (< 2 yrs, learning manual/API testing) and (b) experienced tester evaluating the platform's breadth. Include at least one screen-reader user.
2. **Setting:** remote moderated sessions, 45 min, think-aloud + post-task questionnaire (confidence 1–5) and SUS.
3. **Tasks:** the five above, verbatim; then one "free exploration" cold open.
4. **Instrumentation:** screen + audio capture (with consent); moderator observation sheet per criterion in §3; record time-to-first-click, abandon points, misclicks, verbalisations.
5. **Success criteria:** task 1–5 completion ≥ 80 % without moderator rescue; "Two modes" explainer correctly restated by ≥ 80 %; zero participants treat cart adds as real purchases unprompted; SUS ≥ 68.
6. **Analysis:** severity-rank themes against HU IDs; add **H**-prefixed human-only findings; do not mark any HU-00x as resolved by this automated pass alone.
7. **Iteration loop:** maintainer review of findings → scoped, authorised fixes only → repeat with 2 fresh participants. No code changes may follow from this document without separate authorisation.
8. **Cadence:** one baseline round before any further feature phase is contemplated.

---

**Prepared 2026-11-18. Automated evaluation ≠ human evidence.** This document exists to structure
the human test; it must not be quoted as user research. All findings are unvalidated until
Section 8 completes.
