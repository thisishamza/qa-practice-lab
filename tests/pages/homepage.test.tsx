// Homepage regression coverage (homepage usability pass 2, 2026-12-03).
//
// The previous audit found that no automated test asserted homepage section
// copy or information hierarchy. These tests render the real DashboardPage
// through renderToStaticMarkup (with the provider stubs its hooks require)
// and assert the structural promises the page makes to a first-time visitor:
// headline, beginner on-ramp, glossary placement, recommendation-before-
// curriculum order, the "How the lab works" activity/scoping distinction,
// data-driven counts, curriculum preview ordering, and exercise terminology
// consistency with the destination page and navigation.
import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement, type ReactElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { DashboardPage } from '../../src/pages/DashboardPage'
import { ScenariosPage } from '../../src/pages/ScenariosPage'
import { learningTracks } from '../../src/data/tracks'
import { scenarios } from '../../src/data/scenarios'
import { GLOSSARY_TERMS } from '../../src/data/glossary'
import { difficultyLabels, difficultyOrder } from '../../src/lib/labels'
import { navGroups } from '../../src/lib/navigation'
import { getRecommendedPath } from '../../src/lib/recommendedPath'
import { PracticeSessionContext } from '../../src/features/practice/practice-context'
import type { PracticeSessionContextValue } from '../../src/features/practice/practice-context'
import { AuthContext, type AuthContextValue } from '../../src/features/auth/auth-context'
import { CartProvider } from '../../src/features/cart/CartContext'
import { NextStepPanel } from '../../src/features/dashboard/NextStepPanel'
import { useProgress } from '../../src/features/progress/useProgress'
import type { ProgressDashboardState } from '../../src/features/progress/progress-types'
import type { ProgressHuntEntry } from '../../src/shared/learning'
import type { ProgressResponse } from '../../src/shared/learning'

const GUEST_AUTH: AuthContextValue = {
  loadState: { status: 'ready' },
  customer: null,
  suspended: false,
  refresh: () => {},
  signIn: () => Promise.resolve({ ok: false, message: 'not used' }),
  signOut: () => Promise.resolve(),
}

const PRACTICE_CONTEXT: PracticeSessionContextValue = {
  loadState: { status: 'ready' },
  mode: 'clean',
  hunt: null,
  busy: null,
  actionError: null,
  refresh: () => {},
  startHunt: async () => true,
  resetSession: async () => true,
}

function renderPage(element: ReactElement, route: string): string {
  return renderToStaticMarkup(
    createElement(
      PracticeSessionContext.Provider,
      { value: PRACTICE_CONTEXT },
      createElement(
        AuthContext.Provider,
        { value: GUEST_AUTH },
        createElement(
          CartProvider,
          null,
          createElement(MemoryRouter, { initialEntries: [route] }, element),
        ),
      ),
    ),
  )
}

function h1Text(html: string): string {
  const match = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)
  if (!match) return ''
  return match[1].replace(/&amp;/g, '&').replace(/<[^>]+>/g, '').trim()
}

function sliceBetween(html: string, from: string, to: string): string {
  const start = html.indexOf(from)
  const end = html.indexOf(to, start + from.length)
  expect(start, `marker "${from}" missing from homepage`).toBeGreaterThanOrEqual(0)
  expect(end, `marker "${to}" missing after "${from}"`).toBeGreaterThan(start)
  return html.slice(start, end)
}

function stripTags(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
}

vi.mock('../../src/features/progress/useProgress', () => ({
  useProgress: vi.fn(() => ({ status: 'loading' })),
}))

const useProgressMock = vi.mocked(useProgress)

function renderNextStep(): string {
  return renderToStaticMarkup(
    createElement(
      MemoryRouter,
      { initialEntries: ['/'] },
      createElement(NextStepPanel),
    ),
  )
}

function readyStateFor(huntId: string, overrides: Partial<ProgressHuntEntry> = {}): ProgressDashboardState {
  const path = getRecommendedPath()
  const hunts = path.map((item) => ({
    huntId: item.huntId,
    scenarioId: item.scenario.id,
    title: item.scenario.title,
    status: 'none' as const,
    discovered: false,
    bestScore: null,
    hintsUsed: 0,
    attempts: 0,
    lastSubmittedAt: null,
    ...(item.huntId === huntId ? overrides : {}),
  }))
  const data: ProgressResponse = {
    persistence: 'session',
    hunts,
    recent: [],
    totals: {
      attempts: hunts.reduce((sum, hunt) => sum + hunt.attempts, 0),
      inProgress: hunts.filter((hunt) => hunt.status === 'in_progress').length,
      submitted: hunts.filter((hunt) => hunt.status === 'submitted').length,
      revealed: hunts.filter((hunt) => hunt.status === 'revealed').length,
      reports: 0,
      discovered: 0,
      hintsUsed: 0,
      bestScore: null,
      averageBestScore: null,
    },
  }
  return {
    status: 'ready',
    data,
    refreshing: false,
    onRefresh: () => {},
  }
}

const html = renderPage(createElement(DashboardPage), '/')

describe('homepage headline and structure', () => {
  it('keeps the product headline as the h1', () => {
    expect(h1Text(html)).toBe('Learn software testing by actually testing software.')
  })

  it('orders the sections the audit promised: beginner panel → next step → how it works → curriculum → catalogue → key terms', () => {
    const markers = [
      'Learn software testing by actually testing software.',
      'id="new-to-qa-title"',
      'id="next-step-title"',
      'id="how-the-lab-works-title"',
      'id="curriculum-title"',
      'id="catalogue-title"',
      'id="key-terms-title"',
    ]
    let previous = -1
    for (const marker of markers) {
      const index = html.indexOf(marker)
      expect(index, `section marker "${marker}" missing or out of order`).toBeGreaterThan(previous)
      previous = index
    }
  })

  it('places the next-step recommendation before the curriculum', () => {
    expect(html.indexOf('id="next-step-title"')).toBeLessThan(html.indexOf('id="curriculum-title"'))
  })
})

describe('homepage beginner starting section', () => {
  const beginner = sliceBetween(html, 'id="new-to-qa-title"', 'id="next-step-title"')

  it('is present with its two start actions', () => {
    expect(beginner).toContain('New to QA? Start here')
    expect(beginner).toContain('Start the foundations guide')
    expect(beginner).toContain('Start the first bug hunt')
  })

  it('makes the foundations guide the dominant beginner action', () => {
    const primary = beginner.match(
      /<a class="button" href="\/guides\/guide-qa-foundations"[\s\S]*?<\/a>/,
    )
    expect(primary, 'beginner primary CTA to the foundations guide missing').not.toBeNull()
    const secondary = beginner.match(
      /<a class="button button-secondary" href="\/scenarios\/manual-cart-add-quantity"[\s\S]*?<\/a>/,
    )
    expect(secondary, 'beginner secondary CTA to the first bug hunt missing').not.toBeNull()
  })

  it('links to the full glossary instead of embedding it', () => {
    expect(beginner).toContain('href="/guides/glossary"')
    expect(beginner).not.toContain('glossary-list')
    expect(beginner).not.toContain('glossary-item')
  })

  it('never renders a glossary term or long explanation inside the beginner panel', () => {
    for (const entry of GLOSSARY_TERMS) {
      expect(beginner, `term "${entry.term}" leaked into the beginner panel`).not.toContain(
        entry.term,
      )
      expect(beginner).not.toContain(entry.explanation)
    }
  })
})

describe('homepage glossary wiring', () => {
  it('links the full glossary from more than one place', () => {
    const hrefs = html.match(/href="\/guides\/glossary"/g) ?? []
    expect(hrefs.length).toBeGreaterThanOrEqual(2)
  })

  it('renders exactly one glossary list, compact, outside the beginner panel', () => {
    const lists = html.match(/class="glossary-list"/g) ?? []
    expect(lists.length).toBe(1)
    expect(html).toContain('data-compact="true"')
    // Compact mode shows term + one-line definition only — the long-form
    // explanations live on /guides/glossary.
    expect(html).not.toContain(GLOSSARY_TERMS[0].explanation)
    expect(html).toContain('Open the full glossary')
  })
})

describe('homepage "How the lab works" accuracy', () => {
  const section = sliceBetween(html, 'id="how-the-lab-works-title"', 'id="curriculum-title"')

  it('is visible and states that activities are not all scored the same way', () => {
    expect(section).toContain('How the lab works')
    expect(section).toContain('Not every activity is scored the same way')
  })

  it('scopes reading, practising, hunting and reporting as separate activities', () => {
    // Reading a guide — never scored.
    expect(section).toContain('reading is not scored')
    // Ordinary practical exercise — clean mode practice + answer-checking drills.
    expect(section).toContain('clean mode')
    expect(section).toContain('lab drills check your answers server-side')
    // Entering a bug hunt — the seeded defect.
    expect(section).toContain('seeded defect')
    expect(section).toContain('never lower your score')
    // Defect report → evaluator score + verdict, discovery tracked separately.
    expect(section).toContain('file a defect report')
    expect(section).toContain('verdict band')
    expect(section).toContain('tracked separately as discovery')
  })

  it('does not imply every exercise is scored out of 100', () => {
    // The how-it-works section is the only place that frames scoring, and it
    // scopes it to bug hunts — guides and ordinary practice are not scored.
    const outsideHowItWorks = html.replace(section, '')
    expect(section).not.toMatch(/every exercise[^.]*scored/i)
    expect(section).toContain('Not every activity is scored the same way')
    expect(section).toContain('reading is not scored')
    expect(section).toContain('out of 100')
    // No other homepage section claims a universal score.
    expect(outsideHowItWorks).not.toContain('Not every activity is scored')
  })

  it('links the scoring explanation and the ready-exercise count', () => {
    const readyCount = scenarios.filter((scenario) => scenario.status === 'ready').length
    expect(section).toContain(`Pick from the ${readyCount} exercises ready today`)
    expect(section).toContain('href="/about#evaluation"')
  })
})

describe('homepage curriculum', () => {
  const curriculum = sliceBetween(html, 'id="curriculum-title"', 'id="catalogue-title"')

  it('takes the track count from the data, not a hard-coded number', () => {
    expect(html).toContain(`All ${learningTracks.length} tracks`)
    expect(html).toContain(`${learningTracks.length} learning tracks`)
    const action = html.match(/<a class="text-link" href="\/tracks"[^>]*>([\s\S]*?)<\/a>/)
    expect(action).not.toBeNull()
    expect(stripTags(action![1]).trim()).toBe(`All ${learningTracks.length} tracks`)
  })

  it('previews at most six tracks', () => {
    const rows = html.match(/<a class="track-row"/g) ?? []
    expect(rows.length).toBe(Math.min(6, learningTracks.length))
  })

  it('previews beginner-first and names the recommended starting track', () => {
    const expected = [...learningTracks]
      .sort(
        (a, b) => difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty),
      )
      .slice(0, 6)
    const rows = [...html.matchAll(/<a class="track-row"[\s\S]*?<\/a>/g)].map(
      (match) => match[0],
    )
    expect(rows.length).toBe(expected.length)
    rows.forEach((row, index) => {
      expect(row, `row ${index} should be ${expected[index].name}`).toContain(
        `<strong>${expected[index].name}</strong>`,
      )
    })
    // The copy names the start of the path, and it is the first row shown.
    expect(curriculum).toContain('start with Manual Testing')
    expect(expected[0].id).toBe('manual-testing')
    // No implied prerequisites: the copy says the rest can be taken freely.
    expect(curriculum).toContain('in any order')
  })

  it('explains ready now / listed / planned per row with real data', () => {
    expect(curriculum).toContain('Ready now: exercises you can open and start today.')
    expect(curriculum).toContain('how many exercises are ready now')
    const featured = [...learningTracks]
      .sort(
        (a, b) => difficultyOrder.indexOf(a.difficulty) - difficultyOrder.indexOf(b.difficulty),
      )
      .slice(0, 6)
    const rows = [...html.matchAll(/<a class="track-row"[\s\S]*?<\/a>/g)].map(
      (match) => match[0],
    )
    featured.forEach((track, index) => {
      const row = rows[index]
      const listed = scenarios.filter((scenario) => scenario.trackId === track.id).length
      const ready = scenarios.filter(
        (scenario) => scenario.trackId === track.id && scenario.status === 'ready',
      ).length
      expect(row).toContain(difficultyLabels[track.difficulty])
      expect(row, `${track.name} ready count`).toContain(`${ready} ready now`)
      expect(row, `${track.name} listed count`).toContain(`${listed} listed`)
      expect(row, `${track.name} planned count`).toContain(`${track.plannedExerciseCount} planned`)
    })
  })
})

describe('homepage exercise terminology consistency', () => {
  it('labels the hero primary action with the beginner destination’s own vocabulary', () => {
    const hero = html.match(
      /<a class="button" href="\/guides\/guide-qa-foundations"[^>]*>([\s\S]*?)<\/a>/,
    )
    expect(hero, 'hero primary action to the foundations guide missing').not.toBeNull()
    const label = stripTags(hero![1]).trim()
    expect(label.toLowerCase()).toContain('foundations')
    expect(label.toLowerCase()).not.toContain('exercise')
  })

  it('keeps a practice entry point as the hero secondary action', () => {
    const secondary = html.match(
      /<a class="button button-secondary" href="\/scenarios"[^>]*>([\s\S]*?)<\/a>/,
    )
    expect(secondary, 'hero secondary action to /scenarios missing').not.toBeNull()
    const label = stripTags(secondary![1]).trim()
    expect(label.toLowerCase()).toContain('exercise')
    expect(label.toLowerCase()).not.toContain('scenario')
  })

  it('agrees with the navigation label and the destination page heading', () => {
    const navItem = navGroups
      .flatMap((group) => group.items)
      .find((item) => item.to === '/scenarios')
    expect(navItem).toBeDefined()
    const destinationH1 = h1Text(renderPage(createElement(ScenariosPage), '/scenarios'))
    expect(destinationH1).toContain('Exercises')
    expect(destinationH1).toContain(navItem!.label)
    // The homepage section that links there uses the same noun.
    expect(html).toContain('id="catalogue-title"')
    expect(sliceBetween(html, 'id="catalogue-title"', 'id="key-terms-title"')).toContain(
      'Exercise catalogue',
    )
  })
})

describe('homepage link journeys and accessibility guards', () => {
  // Same route table as src/app/App.tsx (static routes + one dynamic segment).
  // A homepage link to a missing route would send a first-time visitor to the
  // 404 page — this test catches that before it ships.
  const ROUTE_PATTERNS = [
    '/',
    '/tracks',
    '/tracks/:trackId',
    '/scenarios',
    '/scenarios/:scenarioId',
    '/guides',
    '/guides/glossary',
    '/guides/:guideId',
    '/api-reference',
    '/api-lab',
    '/database',
    '/database/playground',
    '/database/exercises/:exerciseId',
    '/contract',
    '/contract/validate',
    '/contract/compare',
    '/contract/consumer',
    '/contract/exercises/:exerciseId',
    '/performance',
    '/performance/workspace',
    '/performance/exercises/:exerciseId',
    '/security',
    '/security/demos',
    '/security/exercises/:exerciseId',
    '/microservices',
    '/microservices/simulator',
    '/microservices/exercises/:exerciseId',
    '/progress',
    '/practice',
    '/shop',
    '/shop/products/:slug',
    '/cart',
    '/checkout',
    '/orders/:reference',
    '/login',
    '/account',
    '/account/orders',
    '/account/orders/:reference',
    '/admin/inventory',
    '/about',
  ]

  function matchesRoute(path: string): boolean {
    const actual = path.split('/').filter(Boolean)
    return ROUTE_PATTERNS.some((pattern) => {
      const expected = pattern.split('/').filter(Boolean)
      if (expected.length !== actual.length) return false
      return expected.every(
        (segment, index) =>
          segment === actual[index] || (segment.startsWith(':') && actual[index].length > 0),
      )
    })
  }

  it('routes every internal homepage link to a defined page', () => {
    const hrefs = [...html.matchAll(/href="(\/[^"]*)"/g)].map((match) => match[1])
    const internal = [...new Set(hrefs)]
    expect(internal.length).toBeGreaterThanOrEqual(8)
    for (const href of internal) {
      const path = href.split('#')[0].split('?')[0]
      expect(matchesRoute(path), `homepage link "${href}" does not match any app route`).toBe(true)
    }
    expect(internal).toContain('/guides/guide-qa-foundations')
    expect(internal).toContain('/scenarios')
    expect(internal).toContain('/guides/glossary')
    expect(internal).toContain('/about#evaluation')
  })

  it('keeps a single h1 and accessible image/link/button text', () => {
    const h1s = html.match(/<h1[\s>]/g) ?? []
    expect(h1s.length).toBe(1)

    for (const match of html.matchAll(/<img\b[^>]*>/g)) {
      expect(match[0], `image without alt: ${match[0].slice(0, 80)}`).toMatch(/\balt=/)
    }
    for (const match of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
      const attrs = match[1]
      const text = stripTags(match[2])
      const labelled = /aria-label="[^"]+"/.test(attrs)
      expect(labelled || text.length > 0, `link without accessible name: ${match[0].slice(0, 80)}`).toBe(true)
    }
    for (const match of html.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)) {
      const attrs = match[1]
      const text = stripTags(match[2])
      const labelled = /aria-label="[^"]+"/.test(attrs)
      expect(labelled || text.length > 0, `button without accessible name: ${match[0].slice(0, 80)}`).toBe(true)
    }
  })
})

describe('homepage "Your next step" — beginner recommendation and status vocabulary', () => {
  it('recommends the foundations guide as the starting action for a new learner', () => {
    useProgressMock.mockReturnValue(readyStateFor('hunt-cart-001'))
    const nextHtml = renderNextStep()

    expect(nextHtml).toContain('Start with the foundations guide')
    expect(nextHtml).toContain('Recommended')
    expect(nextHtml).toContain('Start the foundations guide')
    expect(nextHtml).toContain('Start the first bug hunt')
    // The beginner journey is recommended before the first bug hunt.
    expect(nextHtml).not.toContain('Bug hunt: adding the same item again does not add up')
  })

  it('keeps the first bug hunt as the optional next practical activity', () => {
    useProgressMock.mockReturnValue(readyStateFor('hunt-cart-001'))
    const nextHtml = renderNextStep()

    expect(nextHtml).toContain('href="/scenarios/manual-cart-add-quantity"')
    expect(nextHtml).toContain('I want to hunt bugs straight away')
  })

  it('resumes the exercise when a hunt is genuinely in progress', () => {
    const state = readyStateFor('hunt-cart-001', { status: 'in_progress', attempts: 1 })
    useProgressMock.mockReturnValue(state)
    const nextHtml = renderNextStep()

    expect(nextHtml).toContain('Resume exercise')
    expect(nextHtml).toContain('In progress')
    expect(nextHtml).toContain('Bug hunt: adding the same item again does not add up')
  })

  it('uses "Start this bug hunt" for a later, not-started path item — never "In progress"', () => {
    const state = readyStateFor('hunt-cart-001', {
      status: 'submitted',
      attempts: 1,
      lastSubmittedAt: '2026-11-16T10:00:00.000Z',
    })
    useProgressMock.mockReturnValue(state)
    const nextHtml = renderNextStep()

    // The first hunt is complete, so the next incomplete one is recommended.
    expect(nextHtml).toContain('Start this bug hunt')
    expect(nextHtml).not.toContain('In progress')
  })
})
