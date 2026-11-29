# QA Practice Lab — New-Visitor Journey & Learning Audit

**Date:** 2026-11-28
**Build under test:** `main` @ `1781b3d` (clean working tree), served locally two ways:
`npm run dev` (Vite `:5173` + Wrangler `:8788`) and a production build on `:8790`.
**Live spot-check:** https://qa-practice-lab.pages.dev (read-only; no production data mutated).
**Perspective:** a first-time visitor with no QA background, no repository access, and no knowledge of the lab's vocabulary.

**Method:** scripted browser walkthrough, DOM measurement, network/console capture, and a 26-route render sweep at 1440×900 and 375×812 in light and dark themes. One complete hunt was performed end to end (start → shop → add to cart → report → score → solution reveal). Sign-in, search, catalogue zero states, track/guide content, mobile navigation, and the API pages were probed separately. Prior audits (`docs/human-usability-test-preparation.md`, `docs/simulated-usability-study.md`, `docs/github-issue-backlog-report.md`) were read for context; this review is independent and focused on the learning journey.

> **This is an expert, automated review, not moderated human usability testing.** No real beginner was observed. Findings should be re-validated with first-time users before they drive design decisions. Section 8 lists what was not tested.

---

## 1. Executive verdict

The lab is visually coherent, technically substantial, and the core practice loop genuinely works. A visitor can land on the home page, open a recommended exercise, start a bug hunt, use the shop, submit a structured report, receive a score, and unlock the solution. That is more than most QA practice sites deliver.

The problem is the first ten minutes, not the product. The lab assumes the visitor already knows what QA is, what a bug hunt is, and where the demo passwords live. Three avoidable dead ends sit on the beginner path:

1. **Sign-in cannot be completed from the product.** The login page tells users the passwords are in the README, but the app contains no link to the README or the repository.
2. **There is no beginner on-ramp.** All 12 tracks are disciplines; the first recommendation is a 25-minute bug hunt; searching for "beginner" or "what is testing" returns nothing.
3. **The primary action is below the fold.** On the first exercise page, the "Start the bug-hunt exercise" button is at y=1114 on a 900 px-tall desktop viewport and y=3494 on a 375×812 phone, after a 4,077 px page.

### Scorecard

| Dimension | Verdict | Notes |
|---|---|---|
| First impression | **Strong** | Clear value proposition, honest availability counts, polished visual language. |
| Finding the first exercise | **Adequate** | "Your next step" and "Open the exercise" are above the fold. |
| Starting the first exercise | **Weak** | Start CTA is 214 px below the desktop fold; 2,682 px below the mobile fold. |
| Understanding what to do | **Adequate** | Objectives, concepts, and investigation focus are good; no requirements/spec page. |
| Completing the loop | **Strong** | Start → shop → report → score → reveal works and is transparent. |
| Signing in | **Broken** | Public demo passwords exist only in `README.md`; no in-app link. |
| Progress trust | **Mixed** | Real data, but the first-run sentence is false and the counts do not reconcile conceptually. |
| Search and help | **Weak** | No track/level indexing; beginner queries return "No matches"; no glossary. |
| Visual/accessibility baseline | **Strong** | Both themes, responsive, visible focus, skip link; one known 375 px overflow (F10). |
| Content consistency | **Mixed** | Beginner track and guide still say "Aster Market"; the app is "Meridian Outfitters". |

### Top five changes

1. **Unblock sign-in** by showing the public training passwords in the demo-accounts panel and filling both fields with one click.
2. **Add a "New to QA? Start here" block** on the home page, with a short "what testing is" guide, a glossary, and a clean-mode guided tour before the first hunt.
3. **Move the start action above the fold** on exercise pages, and put the action panel before the long content column on mobile.
4. **Fix the first-run progress sentence** and add a plain-language legend for the 53 / 39 / 34 / 96 / 130 counts.
5. **Fix the beginner content dead ends**: replace "Aster Market", link the "Getting started" steps to real pages, and either publish the referenced requirements or stop referring to them.

---

## 2. What a new visitor sees

### 2.1 Above the fold at 1440×900

The home page is immediately legible:

- H1: **"Practise testing across the whole stack."**
- Description: **"Twelve learning tracks, 53 catalogued scenarios — 39 ready to run — and 11 practical guides. Start with the path below — every page is labelled with exactly what is usable today."**
- Primary actions: **"Find a scenario"** (y=196) and **"Browse tracks"**.
- The **"Your next step"** panel (y=275) names a first exercise and offers **"Open the exercise"** at y=492, comfortably above the fold.

This is the strongest part of the journey. The visitor knows what the site is, how much is usable, and where to click next. The honesty of "39 ready" is a real differentiator.

### 2.2 Navigation

The sidebar has six labelled groups:

- **Start** — Overview, Learning paths
- **Practise** — Exercises, Guides
- **Labs** — API console, API reference, SQL playground, Contract testing, Performance testing, Security testing, Microservices & events
- **Practice App** — Meridian Storefront, Cart, Checkout, Customer account
- **My work** — Bug hunts, Progress, Account
- **About & scoring**

At 1440×900 the first four groups (Start, Practise, Labs, Practice App) are visible; **"My work" starts at y=1108 and "About & scoring" is below that**. The sidebar is scrollable (`scrollHeight` 1302 vs `clientHeight` 840), so the links are technically reachable, but there is no visible cue that the navigation itself scrolls. A learner looking for "Progress" sees eight lab entries and may conclude the page has no progress section.

On mobile the drawer contains all 19 links, including "My work" and "About & scoring". The mobile navigation is complete; the desktop ordering is the problem.

### 2.3 The first recommendation

The home page's "Your next step" says:

> "The recommended order through the bug-hunt curriculum — first incomplete exercise, based on your progress on this server."

Step 1 is **Beginner · Manual testing · functional & state behaviour**, the hunt **"Bug hunt: adding the same item again does not add up"**, with the outcome **"Design a repeated-add sequence that exposes quantity arithmetic errors."**

This is a reasonable first hunt for someone who already knows what a cart, a quantity, and a defect are. It is not an introduction to QA. The visitor is asked to find incorrect behaviour before being shown what correct behaviour looks like, and before being told what a bug hunt is. The lab already has the perfect teaching device for this — **Clean mode** — but the first recommendation skips it.

### 2.4 What is hidden

| Hidden thing | Where it is | Why it matters |
|---|---|---|
| The actual **Start** button | Scenario page, y=1114 desktop / y=3494 mobile | The home CTA opens a detail page, not the exercise; the real action is below the fold. |
| **My work** (Bug hunts, Progress, Account) | Desktop sidebar below y=1108 | A new learner's progress and account links are invisible at common laptop heights. |
| **Demo passwords** | `README.md` § "Training-only synthetic sign-in" | The login page cannot be completed without leaving the product; the app has no repository link. |
| **The requirements** referenced by the beginner track | Does not exist as a page | "Read the cart and checkout requirements" is step 1 of the Manual Testing track, with no link and no document. |
| **"What is QA?" / glossary** | Does not exist | The 12 tracks are all disciplines; there is no foundations content. |
| **Search scope** | Search box | It searches exercises, guides, labs, and the store — not track names, levels, or "start here". |
| **The API pages in local dev** | `/api-lab`, `/api-reference` on `:5173` | Both render blank under the documented `npm run dev` workflow (production build works). |

---

## 3. The new-visitor journey, step by step

| Stage | Visitor question | What the product answers | Verdict |
|---|---|---|---|
| Landing | "What is this?" | Clear value proposition, inventory, next step | **Strong** |
| Choose a first exercise | "Where do I start?" | "Your next step" → a bug hunt | **Adequate** |
| Open the exercise | "What will I learn?" | Objectives, concepts, investigation focus, facts | **Strong** |
| Start | "How do I begin?" | Start button below the fold | **Weak** |
| Do the exercise | "What is correct?" | Shop, hints, report form; no spec | **Adequate** |
| Report | "How did I do?" | Nine-field report, score, discovery, reveal | **Strong** |
| Sign in | "How do I keep this?" | Told to read the README; no link | **Broken** |
| Check progress | "What have I done?" | Real data; false first-run sentence | **Mixed** |
| Get help | "What does this mean?" | No glossary; search fails on beginner terms | **Weak** |

### 3.1 Landing (0–30 seconds)

**Works.** The visitor sees a clear H1, a one-sentence inventory, two entry actions, and a named first step. The "39 ready to run" label sets an honest expectation. The theme toggle and search are visible. No sign-up wall.

**Friction.** The inventory is dense: 12 tracks, 53 catalogued scenarios, 39 ready, 11 guides. The visitor does not yet know what a "track", a "scenario", or a "bug hunt" is. The page explains *how much* there is before it explains *what it is for*.

### 3.2 Choosing the first exercise

**Works.** "Your next step" is specific and bounded: one exercise, 25 minutes, beginner, manual testing. "Open the exercise" is above the fold.

**Friction.** The label "Open the exercise" opens a detail page, not the exercise. The first recommendation is a bug hunt, which presumes vocabulary the visitor may not have. There is no "start with a guided tour" or "what is a bug hunt?" link in the panel.

### 3.3 Opening the exercise

**Works.** The detail page is informative: scenario overview, three learning objectives, QA concepts practised, suggested investigation focus, expected outcomes, "What a good report covers", and a facts panel (track, category, skill area, difficulty, estimated time, availability). This is genuinely well-designed instructional content.

**Friction.** The page is 2,192 px tall on desktop and 4,077 px on mobile. The right-hand "Bug-hunt exercise" panel starts at y=372, but its **Start** button is at y=1114 — 214 px below a 900 px viewport. On mobile the two-column layout stacks the main content first, so the action panel starts at y=2848 and the Start button at y=3494. The visitor must scroll through the entire lesson before they can begin the exercise.

### 3.4 Starting the hunt

**Works.** Clicking Start switches the session to bug-hunt mode, shows the mode banner, and exposes "Reset to clean mode", "Open /practice", the hint ladder, the report form, and the solution panel. The activation is server-controlled and session-scoped.

**Friction.** The button is below the fold (see above). The page also logs a `403` for `GET /api/v1/practice/hunts/hunt-cart-001/reveal` with `{"error":"reveal_locked"}` before the user clicks anything. This is correct server behaviour — the solution is locked until a report or an explicit give-up — but it appears as a red console error and can make a tester think the start action failed. It did not: the UI switched to bug-hunt mode correctly.

### 3.5 Doing the exercise

**Works.** The shop is a coherent fictional storefront. Adding an item gives immediate feedback ("Added to cart"), the badge increments, and the cart is reachable. The hunt's seeded defect (re-adding an item does not accumulate quantity) is reproducible. The hint ladder is sequential and server-enforced.

**Friction.** The learner is told to "compare what the page shows with what the cart actually holds" but there is no specification page describing what the cart *should* do. The scenario overview provides the expected behaviour in prose, which is enough for this hunt, but the Manual Testing track's first step explicitly says "Read the cart and checkout requirements" — and no such page exists. A beginner cannot follow the track's own instructions.

**Accessibility note.** The add-to-cart confirmation is a button-label change, not a live-region announcement. A screen-reader user may not hear that the item was added. The only live regions observed on the shop were the hunt mode banner and the product-count filter.

### 3.6 Reporting

**Works.** The report form is the strongest learning surface in the product. It has nine labelled fields (title, environment, preconditions, steps, expected, actual, severity, priority, reproducibility), persistent required/optional markers, inline errors, and a server-side evaluation. Submitting returns a score out of 100, a verdict, a per-check checklist, and a clear explanation that **report quality** and **finding the defect** are scored separately. The solution is revealed only after submission or an explicit give-up. The markdown download contains only the learner's report and the rule-based score.

**Friction.** The form is long for a first exercise, and the page does not offer a short "what a minimal report looks like" example next to the fields (the scenario page has a "What a good report covers" section above, but it is far from the form on mobile). This is a polish issue, not a blocker.

### 3.7 Signing in — the dead end

The top bar has a visible **"Sign in"** button. The login page explains that the accounts are fictional and lists five demo accounts with name, email, role, and status. Each row has a **"Use this email"** button that fills the email field and focuses the password field.

The page then says:

> "Passwords are documented in the project README (training-only) and must never be used for any real service."

There is **no link to the README**, no link to the repository, and no password shown anywhere in the app. The passwords exist only in `README.md`:

| Account | Password |
|---|---|
| Amara Okafor | `demo-amara-1001` |
| Ben Whitmore | `demo-ben-1002` |
| Priya Raman | `demo-priya-1003` |
| Dana Reyes (suspended) | `demo-dana-1004` |
| Rowan Ellison (staff) | `demo-rowan-9001` |

A visitor who arrives from a search engine or a link has no way to obtain these. The sign-in path is therefore **not completable from the product**, which blocks the account, order-history, staff-inventory, RBAC, token/session, and "sign in to keep your progress" learning paths. The passwords are intentionally public, so hiding them behind an unlinked README adds no security; it only adds a dead end.

### 3.8 Checking progress

**Works.** The progress page is real, server-backed, and honest about guest durability: 7 days, never copied into an account, never carried over on sign-in. The "Do this next" panel is bounded and explains that it follows a fixed order, not AI. The activity tiles (attempts, reports, defects discovered, hints, best score, average best score) are derived from persisted data.

**Friction.** On a brand-new guest session the page says:

> **"You have submitted at least one report on 0 of 130 attemptable exercises — each section below keeps its own count."**

That sentence is false on its face. It should be conditional: with zero reports, it should say "No reports submitted yet" (or similar). The same block labels the denominator **"Defects discovered 0/34"**, but 34 is the number of wired hunts, not a count of distinct defects; the hunt registry populates explicit defect ids for 25 of the 34 entries, the eight database hunts use data deltas, and `hunt-contract-007` is a server-only drill. The label and denominator need a plain-language explanation.

The page also asks the visitor to reconcile five different totals: 53 catalogued scenarios, 39 ready, 34 hunts, 96 scored lab exercises, and 130 attemptable exercises. The arithmetic is consistent (34 + 96 = 130), but the taxonomy is not explained anywhere on the page. A newcomer cannot tell whether "130 attemptable" means 130 things they should do, 130 things that exist, or 130 things that are scored.

### 3.9 Searching for help

The global search is fast and keyboard-accessible (`/` focuses it), and groups results by Exercises, Guides, and Labs. But it does not index track names, difficulty levels, or onboarding content:

| Query | Result |
|---|---|
| `qa` | One guide: "Test databases with queries, not hope" |
| `beginner` | **"No matches for “beginner”. Search the scenario catalogue"** |
| `what is testing` | **No matches** |
| `track` | **No matches** |
| `playwright` | **No matches** |
| `curl` | **No matches** |
| `postman` | **No matches** |
| `bug` | Four bug-hunt exercises |
| `api` | Exercises and a clean exercise |

The zero state offers only a link to the scenario catalogue — the same catalogue that has no match — with no suggested terms, no link to the tracks or guides, and no "new to QA?" fallback. For a beginner, the search box is a confirmation that the site does not have what they are looking for.

The catalogue zero state is similarly bare: `?q=web` shows "Showing 0 of 53 scenarios", "No scenarios match those filters. The current filters exclude everything. Try removing some of them to see more of the catalogue. Clear all". There is no "try a broader term" or "browse by track" escape hatch.

### 3.10 Tracks and guides

The tracks page is well-structured: 12 disciplines, objectives, a getting-started path, and a representative set of scenarios. But:

- The Manual Testing track's **"Getting started"** steps are plain prose with **zero links**. Step 1 says "Read the cart and checkout requirements, then list the states a cart can be in." There is no requirements page, no link to the cart, and no link to a guide.
- The first guide, **"Design manual tests that find real problems"**, opens with: "This guide uses the **Aster Market** cart as a worked example." The app under test is **Meridian Outfitters**. The same stale name appears in the track descriptions (8 occurrences in `src/data/tracks.ts`, plus `src/data/guides.ts`). A beginner reading the first track and first guide is introduced to a shop that does not exist anywhere in the product.
- The guides are otherwise strong: concepts, worked examples, step-by-step instructions, expected results, common mistakes, and related exercises. They are the right place to add the missing "what is QA?" foundation.

---

## 4. Critical issues

Severity legend: **Blocker** = stops a new visitor completing a core path; **High** = significant confusion or wasted effort; **Medium** = friction or inconsistency; **Low** = polish; **Dev-only** = local development only.

| # | Severity | Issue | Evidence | Impact |
|---|---|---|---|---|
| C1 | **Blocker** | Sign-in is a dead end | `/login` says passwords are in the README; no README/GitHub link anywhere in the app; account rows fill email only | Account, orders, staff/RBAC, token/session learning paths unreachable |
| C2 | **Blocker** (learning goal) | No beginner on-ramp; search cannot compensate | 12 discipline tracks, no foundations/glossary; first step is a 25-min hunt; `beginner`, `what is testing`, `track` → no matches | A true beginner has no conceptual entry point |
| C3 | **High** | Primary CTA below the fold | Start at y=1114 on 1440×900; y=3494 on 375×812; mobile page 4,077 px | Visitors may not find the action they came for |
| C4 | **High** | Progress makes a false first-run statement | "You have submitted at least one report on 0 of 130 attemptable exercises" | Undermines the "real numbers" promise and confuses the first visit |
| C5 | **Medium–High** | Beginner content refers to a shop that does not exist | 8 "Aster Market" occurrences in `src/data/tracks.ts`, 1 in `src/data/guides.ts`; app brand is Meridian Outfitters | Trust and comprehension damage in the first track/guide |
| C6 | **Medium** | Getting-started steps are not actionable | Manual Testing `gettingStarted` has 0 links; step 1 references a requirements page that does not exist | The track tells beginners to do something they cannot do |
| C7 | **Medium** | Count taxonomy is unexplained | 53 catalogued / 39 ready / 34 hunts / 121 planned / 96 scored / 130 attemptable | Newcomer cannot tell what to do first or how big the lab is |
| C8 | **High (dev-only)** | API pages are blank under `npm run dev` | Vite proxies `/api` (prefix), so `/api-lab` and `/api-reference` hit Wrangler; SPA fallback serves a stale `dist/index.html` referencing `/assets/index-CsPy-_HN.js` → 404 | The documented local workflow hides two flagship labs; production build works |
| C9 | **Low** | Expected auth errors look like failures | Every guest route logs `401 /api/v1/auth/me`; hunt page logs `403 reveal_locked` on mount | Console noise; testers may misdiagnose a working flow |

### C1 — Sign-in cannot be completed from the product

**Reproduce:** open `/login` in a fresh browser. Click "Use this email" on Amara Okafor. The email fills, the password field focuses, and the page says the passwords are in the README. No link is provided. The app's footer links to "Changelog & scoring", not the repository. A visitor with no repo access cannot proceed.

**Why it is critical:** the login is the gateway to the account, order-history, staff-inventory, RBAC, token/session, and "keep your progress" lessons. It is also the first thing a returning learner needs. The passwords are intentionally public training fixtures; showing them in the demo-accounts panel would not weaken any security property.

**Suggested fix:** show each account's public password in the panel, change "Use this email" to "Use this account" (fill both fields), and add a visible "View the training credentials" link to the README section. Keep the suspended-account exercise; label it clearly.

### C2 — No beginner on-ramp, and search cannot compensate

**Reproduce:** land on `/`, search `beginner` or `what is testing`; both return "No matches". Open `/tracks`; all 12 tracks are disciplines (Manual, API, UI Automation, API Automation, Database, Contract, Performance, Security, Microservices, Event-Driven, Auth, Accessibility). There is no "Foundations", "QA 101", or glossary. The first recommended exercise is a bug hunt with a 25-minute estimate.

**Why it is critical:** the product's own name is "QA Practice Lab", but the first-time experience assumes the visitor already knows the vocabulary. A career-changer or a developer new to QA has no path from "what is testing?" to the first exercise.

**Suggested fix:** add a short "New to QA? Start here" block on `/` and a Foundations guide covering: what testing is, verification vs validation, a defect vs a failure, severity vs priority, and the vocabulary used across the lab (track, scenario, hunt, clean mode, bug-hunt mode, report, reveal). Add a clean-mode guided tour as "Step 0" before the first hunt. Index the guide and the tracks in search.

### C3 — The primary action is below the fold

**Reproduce:** at 1440×900, open `/scenarios/manual-cart-add-quantity` from the home "Open the exercise" CTA. The page header and main column fill the viewport; the "Start the bug-hunt exercise" button is at y=1114. At 375×812, the two-column layout stacks main first; the start button is at y=3494 and the page is 4,077 px tall.

**Why it is high:** the home page promises a first step, then the detail page hides the action. On mobile the scroll is extreme. A visitor who does not scroll may conclude the exercise is read-only.

**Suggested fix:** put the launch action in the page header (or at the top of the action panel) on desktop. On mobile, render the action panel before the long main column, or add a sticky "Start exercise" bar. Consider making the home CTA "Start the first hunt" with a confirmation, rather than "Open the exercise".

### C4 — The progress page states something false on first load

**Reproduce:** open `/progress` in a fresh guest session. The activity section says: "You have submitted at least one report on **0 of 130** attemptable exercises — each section below keeps its own count."

**Why it is high:** the page's credibility rests on "Real numbers from your own practice attempts on this server — nothing sampled." A false sentence in the first view undermines that. The sentence also conflates hunt reports with lab exercise answers; the 96 scored lab exercises are not "reports".

**Suggested fix:** make the sentence conditional:
- zero reports: "No reports submitted yet — 0 of 130 attemptable exercises."
- one or more: "You have submitted at least one report on X of 130 attemptable exercises."
- or split the metric: "Hunt reports: X of 34 · Lab answers: Y of 96."

### C5 — "Aster Market" vs "Meridian Outfitters"

**Reproduce:** open `/tracks/manual-testing` and read the description; open `/guides/guide-manual-test-design` and read the introduction. Both say "Aster Market". The shop, the login page, and the rest of the app say "Meridian Outfitters".

**Why it matters:** the first track and first guide are exactly where a beginner forms their mental model. A different shop name reads as stale content or a broken link, and it makes the worked examples harder to follow.

**Suggested fix:** replace all 8 `tracks.ts` occurrences and the `guides.ts` occurrence with "Meridian Outfitters" (or a neutral "the practice shop"). Add a content lint or test that fails on "Aster Market".

### C6 — The getting-started steps are not actionable

**Reproduce:** open `/tracks/manual-testing`, read "Getting started". Step 1: "Read the cart and checkout requirements, then list the states a cart can be in." The section contains no links. There is no requirements page in the app.

**Why it matters:** the track's own first instruction cannot be followed. The same pattern appears in the guide step "Read the requirement and list states" — the guide teaches a method that depends on a requirement the lab never provides.

**Suggested fix:** either publish a short "Cart & checkout requirements" page (a synthetic spec is a legitimate QA artifact) and link it, or rewrite the step to "Open the cart and checkout pages, then list the states a cart can be in" with links to `/cart` and `/checkout`. Link every getting-started step to the guide, scenario, or shop surface it references.

### C7 — The counts do not reconcile conceptually

**Reproduce:** compare the home page, `/tracks`, `/practice`, `/scenarios`, `/progress`, and `/about`:

| Surface | Count |
|---|---|
| Home | 12 tracks, 53 catalogued, 39 ready, 11 guides |
| Tracks | 121 exercises planned; 39 of 53 runnable |
| Practice | 34 hunts |
| Scenarios | 96 scored lab exercises (36 SQL + 24 contract + 12 performance + 12 security + 12 microservices) |
| Progress | 130 attemptable |
| About | 53 catalogued, 34 runnable bug hunts, 96 scored |

The arithmetic is consistent, but the labels are not: "catalogued", "ready", "planned", "scored", "attemptable", and "hunts" are six different units. A newcomer cannot tell whether 130 is the total they should complete, or a superset.

**Suggested fix:** add a one-line legend on `/progress` and `/scenarios`: "34 bug hunts + 96 scored lab exercises = 130 attemptable; 53 catalogue entries include 14 not yet runnable; 121 planned across tracks." Use one primary "start here" number on the home page (e.g. "Start with 1 exercise · 15 minutes") and keep the inventory as secondary detail.

### C8 — API pages are blank in the documented local workflow

**Reproduce:** run `npm run dev`, open `http://localhost:5173/api-lab` or `/api-reference`. Both are blank. The Vite proxy key `'/api'` prefix-matches these client routes and forwards them to Wrangler on `:8788`, which serves the SPA fallback `dist/index.html`. That HTML references a stale built asset (`/assets/index-CsPy-_HN.js`) that Vite does not serve, so the script 404s and nothing renders. The production build on `:8790` renders both pages correctly.

**Why it is high (dev-only):** the README tells contributors and evaluators to use `:5173`. Two flagship labs are invisible there. This is not a production user-facing defect, but it is a real defect in the development experience.

**Suggested fix:** change the proxy key to `'/api/'` (trailing slash) or a regex such as `'^/api/'` so only the API namespace is proxied. Add a dev smoke test that requests `/api-lab` and `/api-reference` through Vite and asserts a non-empty root. Document the distinction in the README troubleshooting section.

### C9 — Expected auth errors look like failures

**Reproduce:** open any route as a guest and watch the console: `401 GET /api/v1/auth/me`. Open a hunt page: `403 GET /api/v1/practice/hunts/hunt-cart-001/reveal` with `reveal_locked` before any click. Both are correct server behaviour. Both appear as red errors.

**Why it matters:** a QA learner is explicitly training to watch the network panel. Showing expected 401/403 responses as unlabelled errors teaches the wrong lesson and makes real failures harder to spot.

**Suggested fix:** treat the guest `/auth/me` 401 as an expected state in the client (no console error), and fetch the reveal only after a report/give-up (or handle `reveal_locked` silently). If the requests must stay, add a dev-only comment or a "expected" marker in the network documentation.

### Known/accepted, not newly discovered

- **F10 — `/api-reference` horizontal overflow at 375 px.** Reproduced locally on the production build: `scrollWidth` 574 vs `innerWidth` 375 (199 px overflow; the production record says 186 px). The maintainer accepted this as a pre-existing maintenance defect on 2026-11-17; no CSS change or redeploy was authorised. It remains a real mobile defect, but it is not a new finding from this audit.

---

## 5. What works well

These are not consolation prizes; they are the parts a redesign should protect.

1. **The core loop is real.** Start → shop → add to cart → report → score → reveal works end to end. The seeded cart defect is reproducible, the report is evaluated server-side, and the solution stays locked until it is earned.
2. **Scoring is transparent.** The report-quality vs defect-discovery distinction is explained in plain language, the rubric is visible, and the result view shows a per-check checklist. This is better than a single opaque score.
3. **Progress is honest.** Guest progress is real, server-backed, and clearly labelled as 7-day, non-transferable, and never copied into an account. No fake streaks or demo data on `/progress`.
4. **Availability is labelled.** "Ready", "runnable", "placeholder", and "planned" are used consistently on cards and detail pages. The "39 of 53" honesty is a trust signal.
5. **The instructional content is strong.** Objectives, concepts, investigation focus, expected outcomes, "what a good report covers", hints, and reveals form a coherent learning scaffold once the visitor is inside an exercise.
6. **The labs are substantive.** SQL, contract, performance, security, and microservices are real, bounded, first-party exercises, not mockups. The safety model (synthetic data, no arbitrary URLs, no user code on Workers) is visible in the product design.
7. **Visual and accessibility baseline.** Both themes render cleanly, the layout is responsive, focus states are visible, the skip link works, and no new overflow was observed in the 26-route sweep; F10 remains the one known 375 px case.
8. **Search is fast and keyboard-friendly.** `/` focuses the box, results are grouped, and the listbox semantics are present. The gap is coverage, not mechanics.
9. **The mobile drawer exposes every destination.** The desktop sidebar ordering hides "My work"; the mobile drawer does not. The fix is IA, not a new component.
10. **No sign-up wall.** A visitor can practise immediately, which is the right default for a practice lab.

---

## 6. Improvements, ranked

| Rank | Improvement | Why | Effort | Where |
|---|---|---|---|---|
| 1 | **Unblock sign-in** — show public passwords, fill both fields, link the README | Removes a hard dead end on a core path; the passwords are already public | S | `LoginPage.tsx`, `README.md` |
| 2 | **Add "New to QA? Start here"** — short foundations guide + glossary + clean-mode tour | Gives a true beginner a conceptual entry point before the first hunt | M | `src/data/guides.ts`, `DashboardPage.tsx`, new route/content |
| 3 | **Move the start action above the fold** — header CTA; action panel first on mobile | The first exercise's primary action is 214 px / 2,682 px below the fold | S–M | `ScenarioDetailPage`, `HuntLaunchPanel`, CSS order |
| 4 | **Fix the progress first-run sentence and counts legend** | The page currently states a falsehood and mixes six units | S | `ProgressDashboard.tsx`, `ProgressPage.tsx` |
| 5 | **Fix beginner content dead ends** — Aster → Meridian; link getting-started steps; add a requirements page or rewrite step 1 | The first track and first guide currently send beginners to a nonexistent shop and a nonexistent spec | S–M | `tracks.ts`, `guides.ts`, `TrackDetailPage.tsx` |
| 6 | **Fix the dev proxy** — `/api/` or `^/api/`; add a dev smoke test | Two flagship labs are blank in the documented local workflow | S | `vite.config.ts`, README |
| 7 | **Improve search coverage and zero states** — index tracks, levels, and "start here"; suggest terms and links | A beginner's first help-seeking action currently returns nothing | M | `TopBar.tsx`, search index |
| 8 | **Reorder the desktop sidebar** — move "My work" above "Labs", or collapse "Labs" | Progress/account are below the fold at 900 px | S | `navigation.ts`, `Sidebar` |
| 9 | **Reduce expected-error noise** — lazy reveal fetch; expected 401 handling | A QA lab should model clean network expectations | S | `RevealPanel.tsx`, auth provider |
| 10 | **Announce add-to-cart in a live region** | Screen-reader users may miss the confirmation | S | `ProductCard.tsx`, `ProductDetail.tsx` |
| 11 | **Fix F10** — `property-table` mobile overflow | Known, accepted mobile defect; fix when maintenance allows | M | `pages.css` / `components.css` |

**Sequencing suggestion:** do 1, 3, 4, and 6 as a single "first-visit unblock" slice. They are small, independent, and remove the three hardest stops. Then do 2 and 5 as a "beginner content" slice, followed by 7–8 as an IA pass. Do not combine the content rewrite with the layout changes; the verification burden is different.

---

## 7. Evidence and reproductions

### 7.1 Environment

- `npm run dev` — Vite `:5173`, Wrangler `:8788`; local D1 migrated; `/api/health` → `schemaVersion: "14"`.
- Local production build — `http://localhost:8790`; both `/api-lab` and `/api-reference` render with their h1s; `/api-reference` at 375 px overflows to 574 px (known F10).
- Live production spot-check — `https://qa-practice-lab.pages.dev`; Firefox used for the production pass because headless Chrome hit `ERR_QUIC_PROTOCOL_ERROR` on this network. Read-only; no reports submitted and no sessions mutated.
- Browsers: headless Chromium (Playwright build 1255) for local measurements, Firefox (Playwright build 1572) for the production spot-check. No WebKit, no screen reader.

### 7.2 Measurements

| Measurement | 1440×900 | 375×812 |
|---|---|---|
| Home H1 | y=117 | visible |
| "Open the exercise" | y=492 | above fold |
| Scenario page height | 2,192 px | 4,077 px |
| "Start the bug-hunt exercise" | y=1114 | y=3494 |
| Action panel top | y=372 | y=2848 |
| Progress link in sidebar | y=1154 | in drawer |
| Sidebar scroll height / client height | 1302 / 840 | n/a |
| `/api-reference` scroll width | 1440 (no overflow) | 574 (199 px overflow) |

### 7.3 Network observations

- `401 GET /api/v1/auth/me` on every guest route — expected auth probe, logged as a console error.
- `403 GET /api/v1/practice/hunts/hunt-cart-001/reveal` with `{"error":"reveal_locked"}` on hunt-page mount, before any click — expected solution lock, logged as a console error.
- No 5xx responses or console exceptions were observed in the routes exercised; the only errors were the expected 401/403 responses.
- Dev-only: `/api-lab` and `/api-reference` on `:5173` return `dist/index.html` referencing `/assets/index-CsPy-_HN.js` → 404 → blank page.

### 7.4 Key reproductions

1. **Sign-in dead end:** `/login` → "Use this email" on any active account → read "Passwords are documented in the project README" → search the page and footer for a README/repository link → none.
2. **Beginner search:** `/` → press `/` → type `beginner` → "No matches for “beginner”. Search the scenario catalogue" → click the catalogue link → "No scenarios match those filters."
3. **Start below fold:** `/` → "Open the exercise" → measure the Start button at y=1114 (desktop) / y=3494 (mobile).
4. **Progress falsehood:** fresh guest → `/progress` → read "You have submitted at least one report on 0 of 130 attemptable exercises."
5. **Aster Market:** `/tracks/manual-testing` description and `/guides/guide-manual-test-design` introduction.
6. **Dev proxy:** `npm run dev` → `/api-lab` and `/api-reference` are blank; `npm run preview` (or the `:8790` production build) works.

### 7.5 Files inspected

`src/pages/DashboardPage.tsx`, `src/pages/LoginPage.tsx`, `src/pages/TrackDetailPage.tsx`, `src/pages/ScenariosPage.tsx`, `src/pages/ProgressPage.tsx`, `src/pages/AboutPage.tsx`, `src/features/dashboard/NextStepPanel.tsx`, `src/features/practice/HuntLaunchPanel.tsx`, `src/features/practice/BugReportForm.tsx`, `src/features/practice/RevealPanel.tsx`, `src/features/progress/ProgressDashboard.tsx`, `src/features/progress/DoThisNext.tsx`, `src/data/tracks.ts`, `src/data/guides.ts`, `src/data/scenarios.ts`, `src/components/layout/TopBar.tsx`, `src/components/layout/AppShell.tsx`, `src/lib/navigation.ts`, `src/lib/commerceRoutes.ts`, `src/server/progress.ts`, `src/server/hunts.ts`, `src/server/attemptTargets.ts`, `vite.config.ts`, `README.md`, `PROJECT_STATE.md`.

### 7.6 Artifacts

Screenshots, the route sweep JSON, the journey transcript, and the probe scripts are in `/tmp/opencode/newuser/` (local only, not committed). Key files: `sweep.json`, `journey.log`, `shots/home-1440.png`, `shots/catalogue-web-zero.png`, `shots/login-1440.png`, `shots/progress-1440.png`, `shots/scenario-detail-1440.png`, `shots/mobile-drawer.png`, `shots/prod-api-ref-375.png`.

---

## 8. Limitations

- **No human participants.** This is an expert, automated review. It cannot measure comprehension, motivation, or frustration the way a moderated session can. The prior simulated study is also not a substitute.
- **No screen reader.** The add-to-cart live-region observation is based on DOM inspection, not assistive-technology testing.
- **No WebKit.** Safari behaviour is unverified. Firefox was used for the production spot-check; Chromium for local measurements.
- **Local D1 and synthetic sessions.** The journey used the local database; production was read-only. Findings about server behaviour (locks, scores, progress) are based on the local build and the documented API contract.
- **Not exercised:** checkout completion/payment, staff inventory/RBAC (blocked by C1), the full SQL/contract/performance/security/microservices exercise flows, and the 14 placeholder scenarios. These were render-checked, not completed.
- **F10 is known and accepted.** The 375 px `/api-reference` overflow is recorded, not re-litigated. The local measurement (199 px) differs from the production record (186 px), likely because of build/font metrics; the class of defect is confirmed.
- **The production deployment may lag `main`.** The local production build is the current tree (`1781b3d`); the live site was spot-checked for the home, login, and API pages. Findings rooted in `src/data` (Aster Market, getting-started prose) ship with any build of this tree.

---

## 9. Recommended next slice

If the maintainer wants the smallest change with the largest beginner impact, take this slice:

**"First visit unblock" (one focused session):**

1. Show the five public training passwords in the login page's demo-accounts panel; make "Use this account" fill both fields; add a README link.
2. Put the hunt start action at the top of the scenario action panel; on mobile, order the action panel before the main content.
3. Make the progress first-run sentence conditional and add the count legend.
4. Fix the Vite proxy to `/api/` (or `^/api/`) and add a two-route dev smoke check.

**Acceptance criteria:**

- A fresh visitor can sign in as Amara in under 30 seconds without leaving the site.
- At 375×812, the "Start the bug-hunt exercise" button is visible within one viewport of the exercise title.
- A fresh guest sees "No reports submitted yet" (not "You have submitted at least one report on 0 of 130").
- `npm run dev` renders `/api-lab` and `/api-reference` with non-empty h1s.
- `npm run check` is green; no production data is touched.

The content and onboarding work (items 2 and 5 in §6) should follow as a separate slice, because it needs editorial review, not just layout changes.

---

*End of report.*
