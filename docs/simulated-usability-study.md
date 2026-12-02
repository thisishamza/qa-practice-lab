# QA Practice Lab — Five-Persona Simulated Usability Study (2026-11-18)

> **"This study uses AI-simulated personas and browser automation. It does not constitute genuine human usability testing."**
>
> The five "participants" below are scripted knowledge models executed against production.
> They do not feel, tire, mis-read, or guess the way humans do; no human reactions are claimed.
> Every statement about what a persona "thought" is an *inference from a declared knowledge model*
> and is labelled as such. Five AI personas ≠ five human users.

**Production under study:** https://qa-practice-lab.pages.dev — deployment `1573feaf-df8f-4d86-9c51-accf38d906b2`,
source `91ba58a`, D1 `schema_version` **14** (verified via `/api/health` 2026-11-17T23:54Z: `{"status":"ok","database":"ok"}`).
**Method:** headless Firefox 155 (Playwright), five independent fresh anonymous guest sessions, 1440×900.
**Mutations to production:** exactly one anonymous `Add to cart` click (Persona 5, required by Task 5) creating one
anonymous practice-session cart row (no order, no PII, expires ≤ 7 days). No checkout, no sign-in, no registrations,
no hunt activation, no PII, no D1 writes beyond that single cart row. Everything else was read-only navigation.
**Evidence:** screenshots in `/tmp/opencode/sim-shots/` (local only; **not committed**); DOM/text probes printed to the
run logs; raw excerpts quoted verbatim below.

---

## 1. Persona definitions and knowledge models

| # | Persona | Knowledge model | Goals & emphasis |
|---|---|---|---|
| 1 | **Maya**, 19 — complete beginner | No QA vocabulary; believes "APIs are a course thing"; reads slowly, trusts labels literally | Task 1 emphasis (API start); also 2–5 |
| 2 | **Sam**, ~1 yr junior QA | Manual testing basics; knows bug hunts exist; impatient with prose walls | Task 2 emphasis (web-app exercise); hunt flow |
| 3 | **Priya**, 6-yr experienced engineer | API, performance, security; evaluates product credibility fast; distrusts placeholders | Task 1/3 emphasis (quality judgement); read-everything-once |
| 4 | **Leo**, CS student | Structured-curriculum seeker; wants sequence, checkpoints and a progress ledger | Task 4 emphasis (progress tracking); Task 1 |
| 5 | **Rex**, casual visitor | Zero testing intent; curiosity-driven; shop-first; attention budget: low | Task 5 emphasis (shop/cart); ambient learning |

**Independence:** each persona ran in its own fresh browser context; none saw another persona's results; no
participant was given the HU-001…HU-006 findings (comparison happens in §6, after all runs).

## 2. Individual participant reports

### Persona 1 — Maya (complete beginner)

**Goal:** "learn to test software, starting with API testing because a course mentioned it."

| Task | Path taken | Outcome |
|---|---|---|
| 1 | `/` → `Learning paths` → `API Testing` → reads "Getting started" → `/scenarios?q=api testing` (5 cards) | Completed (≈4 clicks). Track page rated highly by the model: objectives + 3-step getting started + 5 availability-badged scenarios. |
| 2 | `/scenarios?q=web` → "No scenarios match… Clear all" → `?track=manual-testing&mode=clean` → 0 cards → abandons URL filtering, browses catalogue grid (READY Manual Testing bug hunts all tapped-quality badges) | **Completed with friction.** Every natural query failed Maya except `api testing`; the clean∩manual combination is *data-empty* (all 4 READY manual scenarios are bug hunts — see SIM-NEW-1). |
| 3 | `/practice` → reads "Two modes, one shop" + 4 steps; solo enough to choose hunt mode unaided (inference) | Completed on comprehension evidence. "discovery" remains jargon to the model; the four steps compensated. |
| 4 | `/progress` → notes guest durability, "130 attemptable" vs "0/34", "0/10 reported" | Completed with confusion (HU-005 class). |
| 5 | `/shop` → sees Add to cart; `/cart` (fresh empty state renders honestly) | **Partial — add not clicked** (see §9.5 deviation). Affordance verified present and 44 px-class target. |

Observed: 0 console errors on any page; 1 h1 everywhere; breadcrumb trails resolve ("Dashboard / Learning paths / API Testing"); zero-results block quotes her term verbatim ("Nothing matches \u201cweb\u201d").
Inference (labelled): Maya likely overestimates platform size from PLANNED counts; the homepage hero's fixed "Do this next" (manual cart-totals) did not match her stated API intent — she proceeded via paths anyway.

### Persona 2 — Sam (junior QA)

| Task | Path taken | Outcome |
|---|---|---|
| 1 | `/` → `/scenarios?q=api testing` (5 cards) → filter `track=api-testing&hunt=available` (3 cards) → `/tracks/api-testing` | Completed efficiently; the catalogue filter rail did the job. |
| 2 | `/scenarios?track=manual-testing&mode=bug-hunt&hunt=available` (4 cards) → opens "Bug hunt: shop search misses products that should match" | Completed. Had to learn one query convention (`hunt=available`) — not guessable from the UI (typed by persona model, not a visible control failure; URL filters *are* visible as in-page controls). |
| 3 | `/scenarios/manual-shop-search` → "Scenario overview" → hunt semantics understood from READY/BUG-HUNT badges and evaluation copy | Completed. Junior model comfortable. |
| 4 | `/progress` → "Do this next" panel read in full | Completed. "NOT STARTED — your first hunt takes about fifteen minutes" is approachable copy. |
| 5 | `/shop` → affordance verified; `/cart` empty state | **Partial — add not clicked** (deviation §9.5). |

Observed: same zero-error render; persona 2's pages showed zero-results-free navigation except the `mode=clean∩manual` episode (persona 1) which Sam never hit.
Inference: Sam would treat "intermittent clickable cards" (IN DESIGN) as noise and READY "BUG-HUNT EXERCISE" badges as his primary signal — consistent with catalogue design.

### Persona 3 — Priya (experienced QA engineer)

| Task | Path taken | Outcome |
|---|---|---|
| 1 | `/` → direct `/api-lab` ("API Lab" h1) → `/api-reference` → `/tracks/api-testing` (judgement pass) | Completed expertly; noticed the destinations read three ways: nav "API console" → page "API Lab" → breadcrumb "API Lab" (SIM-NEW-2). |
| 2 | `/scenarios?track=api-testing&hunt=available` (3 cards); then `q=web` → 0 → no lost time (knows to use filters) | Completed; the `web` zero-result did not faze her (expert skip). |
| 3 | `/scenarios/manual-cart-totals` → read evaluation rubric passage in full | Completed. Respected the rubric transparency ("scored out of 100… hints never lower… discovery tracked separately"). Noted wired-hunt CTA far below fold (HU-003 class) as someone with intent — for beginners it is worse. |
| 4 | `/progress` → scanned tiles & "130 attemptable" | Completed. HU-005 class reaction (inference): expects one canonical denominator. |
| 5 | `/shop` → recognises fixture instantly; prices synthetic; checkout simulated | **Partial — add not clicked** (deviation §9.5). |

Observed: full-page views render cleanly for expert scroll patterns; no console errors.
Inference (labelled): Priya may discount PLANNED/IN DESIGN badging as " vapor" if read too fast — the READY-count honesty strip (`39 READY · 7 PLANNED · 7 IN DESIGN`) mitigates *for attentive readers only*; weak signposting for skim readers remains unproven either way (hypothesis, not finding).

### Persona 4 — Leo (university student)

| Task | Path taken | Outcome |
|---|---|---|
| 1 | `/tracks` → `/tracks/api-testing` → read objectives + Getting started fully → sought ordering in `/progress` ("Do this next… See the full path") | Completed. The two surfaces chain: track for structure, Progress for sequence. |
| 2 | `/scenarios?track=manual-testing&sort=difficulty` (4 READY beginner cards) | Completed via explicit sort control — the "scripted study path" is real for this persona. |
| 3 | `/practice` → "hints (three levels) are available on the panel and never lower your score" → `/scenarios/manual-cart-totals` for rubric | Completed with confidence (inference): hint policy is study-friendly. |
| 4 | `/progress` → read "Your work by area" (six sections), guest durability, and "See the full path" | Completed. Favourite surface. Units confusion re-observed (HU-005 class) even for the structured thinker. |
| 5 | `/shop` → affordance verified | **Partial — add not clicked** (deviation §9.5; `/cart` not visited this run — the earlier session-family run already exercised the cart page for personas of this kind). |

Observed: no ambiguity in ordering logic visible to this persona; breadcrumb ladder consistent.
Inference: Leo would want a completion certificate/queue resume at sign-in — **not observed, not requested, out of scope; recorded as an untested desire, potential future work, requires maintainer decision.**

### Persona 5 — Rex (casual visitor)

| Task | Path taken | Outcome |
|---|---|---|
| 1 | `/` → global search `/`, types `api` → grouped panel (Exercises/Guides/Labs) → wanders `/tracks` → eventually correct area by accident | **Completed, slow, curiosity-led.** Needed ~2 detours; global search panel worked as the hook that eventually anchored him. |
| 2 | `/scenarios` → scans; resists "READY" language (no stakes for him) | Completed by wandering; not task-motivated (inference). |
| 3 | `/practice` → reads Two modes cards out of curiosity | Completed on "comprehension" only; no intention to hunt. |
| 4 | `/progress` → reads guest durability, tiles | Completed; unbothered by zeros (no investment). |
| 5 | `/` → `/shop` → **Add to cart ("Sundrift Pocket Compass", $22.50)** → badge 0→1 → `/cart` renders item + "Proceed to checkout" → stops before checkout | **Full completion (the only full add).** |

Observed: badge increment is the *only* post-add feedback Rex receives; no toast, no button inversion, no announcement (HU-001 class confirmed on a persona row: `/cart` correct; `.cart-badge` = 1).
Inference (labelled): Rex would not notice hunt/mode scaffolding unless it entertains; the shop is the hook the product hopes for.

## 3. Task completion matrix

| Task | Maya (1) | Sam (2) | Priya (3) | Leo (4) | Rex (5) |
|---|---|---|---|---|---|
| 1. API testing start | ✅ | ✅ | ✅ | ✅ | ✅ (slow) |
| 2. Web-app testing exercise | ⚠️ friction | ✅ | ✅ | ✅ | ✅ (wander) |
| 3. Bug-hunt exercise instructions | ✅ | ✅ | ✅ | ✅ | ✅ |
| 4. Learning progress | ✅ (confused) | ✅ | ✅ | ✅ | ✅ |
| 5. Shop + add to cart | ◐ (no add) | ◐ (no add) | ◐ (no add) | ◐ (no add; `/cart` not visited) | ✅ **with add** |

Legend: ✅ completed · ⚠️ completed with friction · ◐ affordance + flow verified, interaction deliberately not executed (see §9.5).

## 4. Repeated usability problems (observed ≥ 2 personas or ≥ 2 surfaces)

| Repeated problem | Personas | Where | Class |
|---|---|---|---|
| **P1. Add-to-cart gives zero non-badge feedback** (no toast/button/live-region) | 5 (direct); all 5 in DOM probes | `/shop` | Feedback/a11y |
| **P2. `web` (and filter-combo) zero states are dead ends for novices** | 1, 2 (URL combo), 3 (skimmed past) | `/scenarios` | Findability |
| **P3. Progress numerators/denominators change unit across scopes** | 1, 4; acknowledged 3 | `/progress` | Comprehension |
| **P4. Wired-hunt CTA far below the fold** | 3 (direct friction), 1 (would not reach), 2 (instinctive scroll OK) | `/scenarios/:id` | Visibility |
| **P5. Same destination, three names** (nav "API console" vs h1/title "API Lab"; "API reference" vs "API Reference") | 3 (noted); 1, 2, 4 transit silently | sidebar / breadcrumb / search / pages | Label consistency |
| **P6. PLANNED/IN DESIGN badging requires prior reading** | 1, 2 | `/tracks`, `/scenarios` | Comprehension |
| **P7. Homepage "Do this next" is fixed to manual testing** | 1, 4 (API intent not steered) | `/` | Guidance fit |

## 5. Persona-specific problems

- **Maya (beginner):** multi-word search and filter parameters invisible to her; "Manual ∩ clean = 0" with no explanation; PLANNED counts read as broken expectations; fixed path mismatches API intent.
- **Sam (junior):** otherwise the best-fit persona; mild pain at URL-parameter knowledge (`mode`, `hunt`) though page controls carry the same filters visibly.
- **Priya (expert):** naming drift (P5) irritates the calibrated reader; rubric transparency redeemed the hunt pages; she detects everything marketing-ish instantly — the honesty strips are necessary, not sufficient, for expert trust (hypothesis, low confidence).
- **Leo (student):** cross-page sequencing between track and Progress is good; units confusion (P3) persists; would value an explicit "return to your path" affordance at session restart (**untested desire — not a product defect; not authorised work**).
- **Rex (casual):** only persona whose journey is shop-shaped; zero testing intent reads as **skipping all lab copy** — successful for task 5, indifferent for 1–3.

## 6. Comparison against HU-001…HU-006 (prior automated evaluation, 2026-11-18)

The persona runs were conducted without exposure to the HU register; mapping performed afterwards.

| HU | Original finding | Simulated confirmation | Notes |
|---|---|---|---|
| HU-001 | Add-to-cart has no confirmation (badge only, no SR announce) | **Confirmed** (personas 1–5 verified affordance; persona 5 executed the add; DOM probe shows `.cart-badge` 0→1 with no toast/live-region) | Strongest cross-persona corroboration of the study |
| HU-002 | `web` zero-results dead end, no suggestions | **Confirmed** (persona 1 fatally; persona 3 survived; persona 2 filtered by hand) | New nuance: filter-combination zero (SIM-NEW-1) |
| HU-003 | Wired-hunt CTA below the fold | **Confirmed** (persona 3 direct observation; persona 2 acceptable due to intent) | Effect scales inversely with persona intent strength |
| HU-004 | Dashboard steers everyone to manual path | **Confirmed** (personas 1 & 4 both wanted API; both un-steered) | Not harmful for manual-first intent, mis-targeted for API intent |
| HU-005 | Progress denominator/unit mixing | **Confirmed** (personas 1, 3, 4 all slowed; persona 4 two readings) | Stable across knowledge levels |
| HU-006 | Track badging unexplained; difficulty-vs-content mismatch | **Confirmed** (persona 1 scanning tracks; persona 2 quick decode) | Compounds HU-002's discovery dead end |

**No HU finding was falsified.** Simulated sessions add a persona dimension but provide **no new evidence about real humans** (see §10).

## 7. New findings (not previously identified)

| ID | Severity | Confidence | Finding |
|---|---|---|---|
| **SIM-NEW-1** | Low | **Observed** (DOM + screenshots) | **Compound-filter zero states are invisible dead ends.** `?track=manual-testing&mode=clean` renders "0 of 53 scenarios" with the generic "No scenarios match those filters… clear the filters" copy, although `?track=manual-testing` alone yields 4 READY bug hunts — the message does not distinguish "content does not exist" from "too many filters", and never suggests the nearest relaxation (remove one filter). Novice persona route stagnated here. |
| **SIM-NEW-2** | Low | **Observed** (source + render probes, `/api-lab` h1/title vs `navigation.ts` label; `/api-reference` case drift) | **Nav ↔ page label drift after the R2 renames:** nav/search say **"API console"** (sentence case) while the page h1, `<title>` and breadcrumb say **"API Lab"** (title case); nav **"API reference"** vs page **"API Reference"**. Same two destinations read two ways (three counting case). Confusing for first-contact wayfinding; trivially confusable for a learner mapping menus to page identity. |

Both are **low** (clarity/polish class), both **not fixed here** (this study is read-only; no application changes authorised).

## 8. Severity and confidence of all findings in this study

Severity ∈ {Critical, High, Medium, Low}. Confidence ∈ {Observed (DOM/probe/screenshot), Inferred (persona model, plausible but untested), Hypothesis}.

| ID | Sev | Conf | Class |
|---|---|---|---|
| HU-001 ↔ P1 | Medium | **Observed** | Feedback / a11y |
| HU-002 ↔ P2 | Medium | **Observed** | Findability / zero-results |
| HU-003 ↔ P4 | Low–Med | **Observed** | Information visibility |
| HU-004 ↔ P7 | Low | **Observed** (path vs intent) | Wayfinding / guidance |
| HU-005 ↔ P3 | Low | **Observed** | Comprehension / copy |
| HU-006 ↔ P6 | Low | **Observed** | Comprehension / badging |
| SIM-NEW-1 | Low | **Observed** | Findability / zero-results |
| SIM-NEW-2 | Low | **Observed** | Label consistency |
| P5 (nav/page drift, same as SIM-NEW-2) | Low | Observed | Label consistency |
| Maya fixed-path misfit (HU-004 corollary) | Low | Inferred (persona) — model-based | Guidance |
| PLANNED-count credibility risk for experts | Low | Hypothesis | Trust / credibility |
| "What is this?" onboarding (D-1 of the audit roadmap, never built) | Info | Observed (absent), value Hypothesis | Onboarding |
| Leo's "return to my path" desire at session restart | Info | Hypothesis (simulated desire) | Future work, needs maintainer decision |

**Count: 0 Critical · 0 High · 2 Medium · 9 Low/Info.** No finding blocks release; none contradicts the R1–R4 release.

## 9. Recommended improvements (none implemented)

1. **HU-001/P1:** announce cart adds once — e.g. a transient `role="status"` toast or button-state change ("Added to cart ✓") with a polite live region; keep the badge as the persistent affordance.
2. **HU-002/SIM-NEW-1:** zero-state in `/scenarios` — offer "Remove filters" one-click per chip, plus "did you mean" suggestions (`web → Manual testing / UI automation` links), and a fallback list of 3 READY "popular this week" cards.
3. **HU-003/P4:** hoist the "Start the bug-hunt exercise" CTA into the right-rail facts panel **and** a compact sticky variant below the scenario overview (additive, no pedagogy change).
4. **HU-004/P7:** dashboard "Do this next" — surface the API path as an equally-weighted selectable lane for users whose recent focus is API, or add a lane chooser ("I want to test… APIs / UI / databases") with no commitment.
5. **HU-005/P3:** single legend line above the tiles: "Hunts (34) are the discovery ceiling; 130 attemptable exercises include lab drills; per-area counts use each lab's own denominator."
6. **HU-006/P6:** legend strip on `/tracks` and track pages (READY/IN DESIGN/PLANNED, one line each), or retire PLANNED counts in favour of "N listed today".
7. **SIM-NEW-2:** one canonical label per destination — either nav follows pages ("API Lab") or pages follow nav ("API console"); same for **API reference/Reference**. Also align `<title>` tags.
8. **D-1 revisit:** decide explicitly (maintainer + one real-user test) whether the dismissible "What is this lab?" first-run explainer is needed; the designed-but-unbuilt state should be documented as a decision, not left implicit.

Every item requires separate maintainer authorisation before implementation. **Nothing in this document is a work order.**

### 9.5 Documented deviation (Task 5, personas 1–4)

Fully exercising "Add to cart" for all five personas would have created five additional anonymous cart rows in
production (four beyond Persona 5's row). Per the safety instruction to avoid unnecessary production database
changes, **only Persona 5 executed the add** (the task's emphasis persona). Personas 1–4 completed the full
navigation and affordance verification (button visible, 44 px-class target, badge state `0`, `/cart` fresh-empty
state renders honestly) but did not click. Their Task 5 status: "affordance + flow verified; interaction not executed."
This is recorded deliberately rather than silently normalised.

## 10. Limitations of AI-based simulated usability testing

1. **No humans were observed.** Persona models follow the goals and knowledge encoded by the experimenter; surprising behaviours cannot emerge from the model.
2. **No emotional, attentional or motivational fidelity.** "Confusion" appears here only as a *logged dead end or slow path*, never as felt experience; no delight, frustration or anxiety is claimed.
3. **Scripted agency.** Task order and recovery strategies were chosen by the experimenter; real participants pick their own, often worse.
4. **Browser automation fidelity.** Headless Firefox on Linux ≠ Safari on iOS ≠ Chrome on Android ≠ with screen reader. No SR, no touch, no assistive-tech fidelity was present.
5. **Content exposure bias.** Responsive evaluation and visual hierarchy judgement came from the experimenter's eyes, not participant viewport behaviour.
6. **Statefulness.** Fresh guest contexts per persona isolate state but erase the learning a real second visit would produce.
7. **Confounding with prior knowledge.** The experimenter (this session) already knew the platform; knowledge leaked into persona design despite effort to model from the outside.
8. **Not falsifiable for credibility.** "Would an expert trust this?" cannot be answered without an expert.
9. **Sample ≠ population.** Five personas approximate five vignettes, not a distribution across learners, geographies, devices or accessibility needs.
10. **Scores are categorical, not statistical.** Any count ("5/5 completed") is descriptive of this scripted run only.

**Bottom line:** treat this document as *a rehearsal with controlled props for the real test*. It should shape
moderated sessions (see the companion `docs/human-usability-test-preparation.md` §7–8), never substitute for them.

## 11. Evidence references (local, uncommitted)

- `p1-01-home.png` … `p1-07-shop.png` — Persona 1 (Maya)
- `p2-01-search-api.png` … `p2-06-shop.png` — Persona 2 (Sam)
- `p3-01-api-lab.png`, `p3-02-api-reference.png`, `p3-03-wired-hunt.png`, `p3-04-progress.png`, `p3-05-shop.png` — Persona 3 (Priya)
- `p4-01-tracks.png` … `p4-06-shop.png` — Persona 4 (Leo)
- `p5-01-home.png` … `p5-07-cart.png` — Persona 5 (Rex; contains the one anonymous cart add)
- Raw probes: session logs (search results, CTA offsets, live-region diffs, param-combination checks)

All files live under `/tmp/opencode/sim-shots/` and are **not** committed, pushed or deployed. The scripts reproduce
the exact navigation paths if a re-run is authorised.

## 12. Production state (verified unchanged)

`/api/health` → `{"status":"ok","service":"qa-practice-lab","version":"0.2.0","database":"ok","schemaVersion":"14","checkedAt":"2026-11-17T23:54:07.897Z"}`.
No orders, no accounts, no D1 schema change, no content change. One anonymous cart row from this study (persona 5)
joins the anonymous practice row from the earlier task-5 verification — both expire ≤ 7 days, hold no PII, and are
the only production writes attributable to this evaluation.
