# Homepage Usability Audit & Improvements — QA Practice Lab

**Target:** the homepage (`/`) of QA Practice Lab
**Production:** https://qa-practice-lab.pages.dev/ (audited pre-change)
**Audit date:** 2026-12-03
**Mode:** audit + homepage-scoped implementation. No deployment, no push, no commit, no production
data change, no scoring or seeded-defect change, no redesign beyond the homepage surface.
**Auditor:** OpenCode agent session (headless-Chrome evidence + source review).

---

## 1. Executive summary

The homepage was audited against a first-time visitor's five questions — *what is this, what can I
learn, where do I start if I'm new, what happens after my first activity, where do I go if I already
know the basics* — using a JS-enabled headless Chrome against the live production origin
(unauthenticated, fresh profile), at 1440/1024/390/360 px in both themes, plus source inspection of
`DashboardPage`, `NextStepPanel` and the data layer.

**Headline finding:** the homepage answered *what it is* and *where beginners start* well, but the
single largest block on the page was a 12-term glossary with full explanations embedded inside the
beginner panel — ≈1,100 px on desktop and ≈2,200 px on mobile. It pushed the personalised
recommendation ("Your next step") to **y=1,742 px on desktop and y=3,244 px on mobile**, i.e. below
the fold at every tested width, and pushed the curriculum and catalogue down by ~780 px (desktop) and
~1,600 px (mobile). The homepage read as a glossary with a product attached.

Four further verified findings: no section explained the learning loop (read → run → report →
score), so *what happens after my first activity* was only inferable; the `/guides/glossary` route
was orphaned (reachable only through search/command palette — no UI link anywhere); the recommended
IA's "how learning works" section was missing; and a hardcoded "All 12 tracks" label could drift
from the data.

**Implemented (homepage only):** the glossary moved out of the beginner panel into a compact
"Key terms" reference strip at the end of the page (term + one-line definition, 3 columns desktop /
1 column mobile) with a link to the full glossary; a new 3-step "How the lab works" section using
the app's real flow; "Your next step" moved directly under the beginner panel; a glossary link added
inside the beginner panel; the track count made data-driven.

**Result (same probe, local build):** "Your next step" now starts at **y=676** and its primary CTA
"Open the exercise" at **y=840** — both inside the 900 px desktop fold (previously 1,742 / 1,906).
Mobile: 3,244 → 1,103 (−2,141 px). Page height fell at every width (1440: 3,072 → 2,662;
360: 5,188 → 4,438). Zero horizontal overflow in all 8 configurations, all sampled text ≥ 6.25:1
contrast (WCAG AA) in both themes, all 21 homepage links verified to render their destination, and
`npm run check` (1,647/1,647) + `npm run build` green.

---

## 2. Method and evidence

### 2.1 What was inspected

| Layer | Artefact |
| --- | --- |
| Live production homepage | headless Chrome (`/usr/bin/google-chrome`, raw CDP), fresh unauthenticated profile, `localStorage` theme set per run |
| Configs | 1440×900, 1024×768, 390×844, 360×800 × light/dark = 8 runs, fold + full-page PNG each |
| Destination pages | every distinct link the homepage offers (21), each loaded and checked for `h1` + overflow |
| Source | `src/pages/DashboardPage.tsx`, `src/features/dashboard/NextStepPanel.tsx`, `src/features/guides/GlossaryList.tsx`, `src/styles/{components,pages}.css`, `src/data/{tracks,scenarios,guides,glossary,demo}.ts`, `src/lib/navigation.ts`, `src/app/App.tsx` |
| Tests | `tests/lib/navigation-drift.test.tsx` (renders `DashboardPage`), `tests/pages/glossary-page.test.tsx`, `tests/data/glossary.test.ts` — no test asserts homepage section copy |

### 2.2 Environment and integrity

- Production at capture time: `/` → 200, `/api/health` → `{"status":"ok","schemaVersion":"14"}`,
  build `index` served normally. Before-screenshots are of **production**; after-screenshots are of
  the **local build of this working tree** (`npm run preview` on `:8788`, local D1, health ok).
- Probe scripts and all captures live outside the repository, in
  `/tmp/opencode/homepage-audit/` (`probe.mjs`, `journey.mjs`, `themecheck.mjs`, `before-*.png`,
  `after-*.png`, `before-extract.json`, `after-extract.json`, `journey.json`).
- Working tree at start: `main` @ `acb2e48`, only pre-existing untracked audit docs
  (`docs/live-production-ux-audit-2026-12-02.md` + folder) — **preserved untouched**.
- Counts used in copy are computed from the data files, never hard-coded: 12 tracks, 53 scenarios,
  39 `ready`, 12 guides, 12 glossary terms (verified by parsing `src/data/*.ts`).

### 2.3 Baseline measurements (production, before)

| Anchor (link text) | 1440×900 | 360×800 |
| --- | --- | --- |
| H1 top | y=117 | y≈90 |
| Hero CTAs ("Find a scenario" / "Browse tracks") | y=206 | y≈386 |
| Beginner CTAs ("Read the foundations guide" / "Jump to the first hunt") | y=490 | y=775 / 829 |
| "See the full path" (Your next step) | **y=1,742** | **y=3,244** |
| "Open the exercise" (primary recommendation CTA) | **y=1,906** | **y=3,549** |
| "All 12 tracks" (Curriculum) | y=2,150 | y=4,025 |
| "Open the catalogue" (Scenario catalogue) | y=2,651 | y=4,592 |
| Page height | 3,072 | 5,188 |
| Horizontal overflow (all 8 configs) | 0 px | 0 px |

---

## 3. Section-by-section evaluation (before)

Homepage order as rendered: **Hero → New to QA? Start here (panel + embedded glossary) → Your next
step → Curriculum → Scenario catalogue → footer.**

| # | Section | What it does well | Problem found |
| --- | --- | --- | --- |
| 1 | **Hero** — eyebrow "QA learning environment", H1 *"Learn software testing by actually testing software."*, counts description, CTAs "Find a scenario" / "Browse tracks" | Answers *what is it* instantly; real counts (12/53/39/12); honest "labelled with exactly what is usable today" | Minor: CTA "Find a scenario" uses a term the beginner doesn't know yet (destination h1 is "Exercises"); "Start with the path below" points at content ~1,000 px further down than it implies. Copy is 2026-12-02 work → **left as is** |
| 2 | **New to QA? Start here** — panel with question, explanation, 2 CTAs, then `GlossaryList` (all 12 terms, full explanations) | The two CTAs are exactly right for a beginner (foundations guide / first hunt); panel is the clearest start signal on the page | **The glossary is the page's largest block** (≈1,100 px desktop / ≈2,200 px mobile) and sits *inside* the panel, so the section is ~1,300 px tall on desktop. It is reference material presented as onboarding, and it buries everything after it |
| 3 | **Your next step** (`NextStepPanel`) | Correctly derived from live progress; shows Step 1 · Beginner, outcome, CTAs, persistence note, and the issue-#20 alternative entries ("I want to test an API…" ) — the best answer to *where do I go if I know the basics* | Position: y=1,742 desktop / y=3,244 mobile — **below the fold at every width**, behind a glossary the visitor did not ask for |
| 4 | **Curriculum** — 6 of 12 track rows + "All 12 tracks" | Real per-track data: level, "8 exercises planned · 4 listed" (honest planned-vs-listed labelling) | Starts at y=2,150 desktop. Terminology "planned / listed" needs a glossary the visitor has to hunt for. Hard-coded "All 12 tracks" |
| 5 | **Scenario catalogue** — counts line + 3 recommended rows | Counts (53 · 39 ready · 12 tracks · 12 guides) reinforce the offer; status badges show real availability | Below everything else (y=2,651 desktop / y=4,592 mobile); "recommended" is unexplained (acceptable — they are seeded picks) |
| 6 | **Missing vs recommended IA** | — | No "how learning works" section and no "practical outcomes" explanation anywhere on the page: nothing says what actually happens after a visitor opens an exercise (report → deterministic score → verdict → discovery) |
| 7 | **Footer** — "Changelog & scoring" | Fine | Fine |

**Information-architecture defect found during source review:** `/guides/glossary` had **no inbound
link anywhere in the UI**. `grep` over `src/` found only `siteSearch.ts` (command palette/search
index) referencing the route; `GuidesPage` does not link it and neither did the dashboard. A
beginner could only reach the glossary by knowing to search for it.

---

## 4. First-time-visitor test (production, before)

### 5-second test — "what is this?"
Sees: the eyebrow, the H1 *"Learn software testing by actually testing software."*, the counts line,
"New to QA? Start here" with its two buttons. **Verdict: passes Q1** — it is a place to learn
software testing by doing exercises. What a tester notices in the same glance: the fold (900 px)
ends *inside* a list of vocabulary definitions (Scenario / Track / Hunt / Clean mode visible, 8 more
cut off), so the first impression after "start here" is "documentation".

### 30-second test — "where do I start, what is this place?"
Scrolls the glossary wall (12 entries × 2–3 lines each), finally reaches "Your next step" at
1,742 px, which names a concrete first exercise. **Verdict:** the answer exists but arrives after
~1.9 screens of reference material; on mobile it arrives after ~4 screens (y=3,244). Two competing
"start" signals ("New to QA? Start here" panel vs "Your next step") are not visibly related — the
visitor cannot tell whether they are alternatives or steps 1 and 2.

### 2-minute test — "what can I learn, what happens next, where do I go?"
Can now assemble the full offer: 12 disciplines, 53 exercises (39 runnable now), 12 guides, a
recommended order, alternative entry points, and the vocabulary. **Verdict: passes Q2/Q5 with
effort.** Residual friction: the learning *loop* is never stated (what happens when you file the
report?), and "planned vs listed" in the curriculum rows is only decodable via the glossary.

### After the improvements (same test, local build)

- **5 s:** unchanged top of page — hero + beginner panel. Nothing was taken away from the first
  screen; the fold now also shows the *start* of "Your next step" instead of glossary entry 4.
- **30 s:** the visitor now reaches a concrete recommendation ("Step 1 · Beginner · Manual
  testing … Open the exercise") **within the first screen-and-a-half** (y=676/840 desktop) and, one
  section later, the three-step loop that explains what filing that exercise produces. The glossary
  is no longer in the path — it is a labelled reference at the end with a link to the full page.
- **2 min:** everything the before-test found is reachable with less scrolling: recommendation
  (y=676), loop (y≈1,150), curriculum (y=1,367), catalogue (y=1,868), all 12 key terms (y=2,243) —
  page height 2,662 vs 3,072. On mobile the same journey compresses from 5,188 to 4,438 px, with
  the recommendation moving from y=3,244 to y=1,103.

---

## 5. Visitor-type evaluation (before)

| Type | Can they start? | Evidence | Gap |
| --- | --- | --- | --- |
| **A — complete QA beginner** | Yes, but the page works against them | The beginner panel's two CTAs are unambiguous and land on verified pages (`/guides/guide-qa-foundations` h1 *"What is QA? Foundations before the first bug hunt"*, `/scenarios/manual-cart-add-quantity` h1 *"Bug hunt: adding the same item again does not add up"* with a "Start the bug-hunt exercise" CTA) | The glossary overload arrives exactly when the beginner needs orientation, not reference; the recommended next step is below the fold |
| **B — knows the basics, wants to practise** | Yes, with scrolling | Hero CTAs + "Prefer to start elsewhere?" (API / manual / hunt-now) + catalogue counts give three fast routes | All practice routes sit at y≥1,742 desktop / y≥3,244 mobile — a returning visitor must scroll past beginner content to reach them |
| **C — experienced QA, advanced subjects** | Yes, via sidebar/search | Sidebar exposes API Lab, API Reference, Database, Contract, Performance, Security, Microservices; curriculum rows show Advanced tracks (API Automation, Contract) | The homepage itself is beginner-weighted; advanced entry is not surfaced in the page body (acceptable — navigation covers it, and the brief forbids redesigning advanced functionality away) |

---

## 6. Five success questions (before → after)

| Question | Before | After |
| --- | --- | --- |
| 1. What is this platform? | ✅ H1 + eyebrow + counts | ✅ unchanged |
| 2. What can I learn? | ⚠️ counts + curriculum, but vocabulary/terms unexplained until y≈1,700 | ✅ counts + curriculum + "How the lab works" + Key terms with all 12 terms |
| 3. Where do I start if I'm new? | ✅ beginner panel (CTAs at y=490 desktop) | ✅ unchanged (y=490 / y=775 mobile — prior work preserved) |
| 4. What happens after their first activity? | ❌ never stated; the next-step panel existed but sat at y=1,742 / y=3,244 | ✅ "How the lab works" (read → run → report → scored /100 + verdict + discovery) **and** "Your next step" at y=676 / y=1,103 |
| 5. Where do I go if I already know the basics? | ⚠️ alt entries exist but at y=2,042 desktop | ✅ alt entries now directly under the recommendation at **y=975** desktop (y=1,669 mobile); hero CTAs and catalogue unchanged |

---

## 7. Findings (prioritised)

| ID | Severity | Finding | Evidence |
| --- | --- | --- | --- |
| **H1** | High | 12-term glossary with full explanations embedded in the beginner panel pushed "Your next step" below the fold at every width and made the homepage read as a glossary | y=1,742 (desktop) / 3,244 (mobile) before; glossary ≈1,100 / ≈2,200 px of page height |
| **H2** | High | Nothing on the page explained what happens after the first activity (report → deterministic score → verdict → discovery) | Recommended-IA section "how learning works" absent; only reachable on `/practice` and `/about#evaluation` |
| **M1** | Medium | `/guides/glossary` was orphaned — no inbound UI link in the whole app | `grep -rn "'/guides/glossary'" src/` → only `siteSearch.ts` |
| **M2** | Medium | Recommendation and catalogue buried: curriculum at y=2,150, catalogue at y=2,651 (desktop); y=4,025 / y=4,592 (mobile) | `before-extract.json` |
| **L1** | Low | Hard-coded "All 12 tracks" label in the Curriculum action could drift from `learningTracks` | `DashboardPage.tsx` |
| **L2** | Low | Curriculum jargon ("8 exercises planned · 4 listed") decodable only via the glossary | `DashboardPage.tsx` rows |

---

## 8. Improvements implemented (homepage only)

Files changed: `src/pages/DashboardPage.tsx`, `src/features/guides/GlossaryList.tsx`,
`src/styles/components.css`. Nothing else.

1. **Glossary moved out of the beginner panel → new "Key terms" section** at the end of the page.
   `GlossaryList` gained an optional `compact` prop (term + one-line definition only — the long
   `explanation` paragraphs stay on `/guides/glossary`), rendered as a responsive grid
   (`repeat(auto-fill, minmax(19rem, 1fr))`): **3 columns at 1440, 1 column at 360** — verified
   12 rows in both. The full glossary page and its tests are untouched (prop defaults to existing
   behaviour).
2. **Beginner panel keeps its promise with a link, not a wall:** *"Not sure what a term means? All
   12 lab terms are defined in the glossary."* → `/guides/glossary` (fixes M1 from the top of the
   page).
3. **"Your next step" moved directly under the beginner panel** — no component or logic change;
   only JSX order. The issue-#20 alternative entries move up with it.
4. **New "How the lab works" section** — three numbered steps (`mode-steps`, the same pattern
   `/practice` uses), each grounded in verified app behaviour:
   - *Read.* 12 short guides … foundations guide → `/guides/guide-qa-foundations`
   - *Run.* start an exercise → bug-hunt mode runs a deterministic practice app with one seeded
     defect; hints never lower your score → "Pick from the 39 exercises ready today" → `/scenarios`
     (count is `availability.ready`, not hard-coded)
   - *Report.* deterministic evaluator scores /100 + verdict band, discovery tracked separately →
     "See how scoring works" → `/about#evaluation`
5. **"All 12 tracks" → `All {learningTracks.length} tracks`** (L1).

### Deliberately not changed

- Hero H1, description with real counts, and hero CTAs — 2026-12-02 work, evidence says they pass.
- `NextStepPanel` recommendation logic, persistence note, alternative entries (2026-12-02 work).
- Curriculum/catalogue content, track rows, scenario rows, navigation, routes, scoring, seeded
  defects, any non-homepage page, any test.
- Section title "Curriculum" and "Scenario catalogue" wording (working; renaming would ripple into
  nav-drift expectations for no measured gain).

---

## 9. Verification (after)

### 9.1 Gates

- `npm run check` → lint ✅, typecheck ✅ (all three tsconfigs), tests **1,647/1,647 (88 files)** ✅
- `npm run build` → clean production build ✅
- No test asserts homepage section copy; `navigation-drift` still renders `DashboardPage` and passes
  (`/` remains exempt as the product headline).

### 9.2 Responsive × theme matrix (local build, same probe as baseline)

| Config | Overflow | Page height (before → after) |
| --- | --- | --- |
| 1440 light / dark | 0 px / 0 px | 3,072 → **2,662** |
| 1024 light / dark | 0 px / 0 px | 3,153 → **2,854** |
| 390 light / dark | 0 px / 0 px | 4,898 → **4,328** |
| 360 light / dark | 0 px / 0 px | 5,188 → **4,438** |

### 9.3 Position deltas (same anchors)

| Anchor | 1440 before → after | 360 before → after |
| --- | --- | --- |
| Beginner CTAs | 490 → **490** (unchanged) | 775 / 829 → **775 / 829** |
| "See the full path" | 1,742 → **676** (−1,066) | 3,244 → **1,103** (−2,141) |
| "Open the exercise" | 1,906 → **840** (inside the 900 px fold) | 3,549 → **1,408** |
| "All 12 tracks" | 2,150 → **1,367** | 4,025 → **2,429** |
| "Open the catalogue" | 2,651 → **1,868** | 4,592 → **2,995** |
| "Open the full glossary" (new) | — → 2,243 | — → 3,605 |

Section order after (1440): Hero → New to QA? Start here → Your next step → How the lab works →
Curriculum → Scenario catalogue → Key terms → footer.

### 9.4 Contrast and rendering (computed styles, both themes × 1440/360)

All sampled surfaces pass WCAG AA (≥4.5:1); the minimum observed ratio is **6.25:1** (light-theme
links), typical values 6.8–18.3:1. Dark theme applies the workspace palette (`bg rgb(11,18,32)`,
text `rgb(230,235,245)`). Compact glossary: **12 rows, 3 columns @1440, 1 column @360** in both
themes. Screenshots for all 8 configs (fold + full, both themes) are in
`/tmp/opencode/homepage-audit/shots/{before,after}-*`.

### 9.5 Entry journey (every link the homepage offers)

21 distinct in-page links visited in a fresh browser: **21/21 rendered their destination `h1` with
0 px overflow**, including the two new ones —
`/guides/glossary` → h1 "Glossary"; `/about#evaluation` → h1 "About & scoring" with the hash target
found and scrolled to viewport top 111 px. Existing destinations re-verified: foundations guide,
first hunt, Exercises, Learning tracks, practice path, the three alternative entry queries
(`?track=api-testing`, `?track=manual-testing`, `?hunt=available`), all six curriculum tracks and
all three catalogue rows.

---

## 10. Recommended follow-ups (not implemented — out of homepage scope)

1. **Link the glossary from `GuidesPage`** (one line): the route is now linked from the homepage,
   but the Guides index — the obvious home for it — still does not list it.
2. **Explain "planned vs listed"** in the curriculum row meta (a tooltip or a phrase in the section
   description) — L2.
3. **Hero CTA wording** ("Find a scenario" → destination h1 "Exercises") — measure before changing;
   the 2026-12-02 copy passes the 5-second test.
4. **Order the curriculum preview by difficulty** (Beginner first) or label the first row as the
   start of the path — currently Manual (Beginner) happens to be first, but the order is data order,
   not a stated progression.

---

## 11. Evidence index

| What | Where |
| --- | --- |
| Before/after screenshots (8 configs × light/dark × fold/full) | `/tmp/opencode/homepage-audit/shots/before-*.png`, `after-*.png` |
| Extracted structure, links, positions, overflow | `/tmp/opencode/homepage-audit/{before,after}-extract.json` |
| Entry-journey results (21 links) | `/tmp/opencode/homepage-audit/journey.json` |
| Probe/contrast scripts | `/tmp/opencode/homepage-audit/{probe,journey,themecheck,cdp,dest}.mjs` |
| Baseline production audit (context) | `docs/live-production-ux-audit-2026-12-02.md` |
| Prior homepage remediation (preserved) | `docs/improvement-report-2026-12-02.md` |

---

## 12. Pass 3 — Homepage UX and Learning Journey Improvement (2026-12-07)

**Scope of this pass** (maintainer brief: “Homepage UX and Learning Journey Improvement, Pass 3”):
desktop content width/centring (§2 — re-verified this pass, no change needed), one visually dominant
beginner action with a clearly-labelled route for experienced testers (§3), foundations-before-first-
bug-hunt recommendation for genuinely new learners (§4), simplified “How the lab works” (§5),
beginner-friendly recommended-activity wording (§6), curriculum counts (§7), planned-vs-available
presentation (§8), hero learning-value framing (§9), sidebar grouping (§10) and glossary
container-aware columns (§11) — of which the first nine were homepage-scoped and are recorded here.

### 12.1 Implemented (homepage only)

1. **Hero (§9).** H1 kept verbatim (“Learn software testing by actually testing software.”). Lead now
   leads with the learning value — “Learn testing fundamentals, practise with realistic applications,
   and develop the skills to find and report software bugs.” — followed by data-driven secondary
   detail (“{learningTracks.length} learning tracks, {availability.ready} exercises ready to practise
   now, and {guides.length} practical guides”) instead of the inventory phrasing. CTA hierarchy set:
   **primary** “Start the foundations guide” → `/guides/guide-qa-foundations`;
   **secondary** “Browse exercises” → `/scenarios` (the “Browse tracks” hero CTA retired — tracks
   remain reachable via the Curriculum section).
2. **Beginner panel (§3, §6).** Start actions renamed to destination vocabulary and made dominant:
   primary “Start the foundations guide” → `/guides/guide-qa-foundations`;
   secondary “Start the first bug hunt” → `/scenarios/manual-cart-add-quantity` (was “Read the
   foundations guide” / “Jump to the first hunt”).
3. **“How the lab works” (§5).** Rewritten from four steps (Read / Practise / Hunt / Report) to three
   **experiences** — **Learn.** (guides; reading is not scored) → **Practise.** (clean-mode practice +
   lab drills server-side answer-checking; “Pick from the {availability.ready} exercises ready
   today”) → **Find and report bugs.** (deterministic practice app, seeded defect, hints never lower
   your score; file a defect report → scored against a verdict band; finding tracked separately as
   discovery → “See how scoring works” → `/about#evaluation`). Scoring framing kept inside this
   section only (“Not every activity is scored the same way … out of 100 …”).
4. **“Your next step” (§4).** New-learner branch added: when the first recommended path item
   (`position === 1`) is not started, the panel recommends the foundations guide first (“Start here ·
   Step 0”, title “Start with the foundations guide”, Tag “Recommended”, note: foundations before the
   first bug hunt; first bug hunt is the practical activity that follows; CTAs “Start the foundations
   guide” / “Start the first bug hunt”). Hunt branch copy updated: not-started → “Start this bug
   hunt”; in-progress → “Resume exercise”. Guide completion is not tracked yet, so the branch keys on
   “first recommended hunt not started” — foundations remain the recommended starting action without
   inventing prerequisites.
5. **Curriculum counts (§7).** Section description now states the real meaning of the row figures:
   “how many exercises are ready now (startable today), how many are listed, and how many are
   planned”.

### 12.2 Tests

- `tests/pages/homepage.test.tsx`: updated hero/beginner/how-it-works/terminology/curriculum
  assertions; added a new describe block — `homepage “Your next step” — beginner recommendation and
  status vocabulary` — with `vi.mock`ed `useProgress`: foundations-first recommendation for a new
  learner; optional first bug hunt as the next practical activity; “Resume exercise” for a genuinely
  in-progress hunt; “Start this bug hunt” (never “In progress”) for a later not-started path item.
- `tests/pages/guides-page.test.tsx`: glossary-row regex updated for the existing `data-discover`
  attribute.
- Full gate at this pass: **lint ✅, typecheck ✅ (all three tsconfigs), tests 1675/1675 (90 files) ✅,
  build ✅** — `npm run check` and `npm run build` both green.

### 12.3 Not done / remaining limitations (this pass)

- Guide-completion tracking is not part of the product yet; the foundations-first recommendation is
  derived from “first recommended hunt not started” only.
- Curriculum row meta retained the per-row “ready now / listed / planned” figures; the task-suggested
  simpler phrasing (“Beginner · 4 available · More planned”) was not adopted wholesale — the clarified
  per-figure meaning is now stated in the section description instead.
- Sidebar grouping (§10), glossary container-aware columns (§11), and the responsive/a11y journey
  matrix (§13–§14) were scoped out of this pass and remain for follow-up work.

### 12.4 Fresh verification (2026-12-07 re-run)

After the environment restart wiped the original `/tmp/opencode/homepage-audit` artefacts, the
responsive/overflow probe was **recreated** (raw CDP over WebSocket to headless Chrome
`--headless=new`, viewport matrix 360/390/768/1024/1280/1440/1920/2048 × light/dark via
`Emulation.setDeviceMetricsOverride`, against the live Vite dev server on :5173) and re-run.

- **0 px horizontal overflow** at all 8 widths × both themes (360 / 390 / 768 / 1024 / 1280 / 1440 /
  1920 / 2048; both themes).
- **Mobile (<768):** main column spans the full client width (345 px @360, 375 px @390, 753 px @768) —
  no overflow, no horizontal scroll.
- **Desktop (≥1024):** content column renders inside the main area after the 240 px sidebar
  (`main` left/width/right = 240 / (client−240) / client) — no overflow, nothing off-canvas.
- Section positions @1440 desktop, light, post-implementation: hero h1 y=117 h=74; New to QA y=338;
  **Your next step y=676** (inside the 900 px fold); How the lab works y=1106; Curriculum y=1416;
  Catalogue y=1963; Key terms y=2314.

Probe scripts: `/tmp/opencode/homepage-audit/cdp-probe.mjs`; raw measurements:
`/tmp/opencode/homepage-audit/probe-out.json` (16 configs: 8 widths × 2 themes, 0 px overflow each).

---

### 12.5 Pass 3 final acceptance status (2026-12-07)

Final acceptance items from the Pass 3 brief, with current status:

- **First-time visitor understands the offer, starting point, learning/practise/hunt distinction,
  available exercises, next activity, feedback, next learning step:** implemented and covered by the
  new homepage regression tests (`tests/pages/homepage.test.tsx` — hero CTAs, beginner start actions,
  how-it-works accuracy, next-step beginner recommendation/status vocabulary, curriculum counts,
  terminology consistency) plus live rendering checks in the CDP probe (hero CTAs, how-it-works copy,
  next-step panel copy, catalogue counts).
- **Desktop content centred with comfortable reading widths:** verified — content column inside the
  main area, no overflow at any tested width, no off-canvas content.
- **Remaining limitations:** full WCAG/compliance claim still rests on pass-2 computed-style checks
  plus the spot-checks above; sidebar grouping (§10), glossary container-aware columns (§11) and the
  remaining journey/a11y matrix (§13–§14) are follow-ups.

---

## 13. Follow-up completion (2026-12-08)

Committed and pushed to `main` as `77e3e7b`, with the remaining Pass 3 follow-ups in the
2026-12-08 maintenance pass:

- **Guides index → glossary (Pass 2 follow-up §10.1):** confirmed live in `GuidesPage.tsx` —
  the full glossary is linked from a "Reference" row using the guide-card pattern, pinned by
  `tests/pages/guides-page.test.tsx`.
- **Sidebar grouping (§10):** confirmed in the navigation model — five labelled groups
  (Learn / Practice / Tools / My progress / Practice store) rendered by `Sidebar` and
  `MobileNav`, with the staff Inventory entry scoped to the Practice store. Added regression
  coverage in `tests/lib/navigation-drift.test.tsx` (group headings, every destination, active
  state, collapsed `aria-label`/`title`).
- **Glossary container-aware columns (§11):** the compact homepage strip now uses
  `repeat(auto-fill, minmax(min(19rem, 100%), 1fr))` and wraps term + definition on narrow
  columns, so it follows its container width without overflow at 320 px. Measured columns:
  1 @ 320/360, 2 @ 768/1024, 3 @ 1440.
- **Journey and accessibility tests (§13–§14):** `tests/pages/homepage.test.tsx` now checks that
  every internal homepage link resolves to a route in the app route table (including
  `/guides/guide-qa-foundations`, `/scenarios`, `/guides/glossary`, `/about#evaluation`), that
  the page keeps one `h1`, and that images/links/buttons have accessible names.
- **Verification (2026-12-08):** `npm run check` green **1679/1679** (90 files); `npm run build`
  clean; `npm run prerender` rendered all 21 public routes (Playwright loaded from
  `PLAYWRIGHT_PATH`, cached Chromium auto-detected); headless Chromium probe of the homepage at
  320/360/768/1024/1440 × light/dark — 0 px overflow at all 10 configs, 1 `h1`, glossary columns
  1/1/2/2/3.
- **Still open (not blocking):** guide-completion tracking (the foundations-first recommendation
  is derived from "first recommended hunt not started"); hero CTA wording measured before changing;
  full WCAG audit outside the homepage still rests on the earlier pass-2 checks.
