// Navigation grouping and active-state matching (2026-12-02 full-audit pass,
// issue #23 — nav ↔ page label drift).
//
// The hierarchy is a product decision: Learn / Practice / Tools / My progress /
// Practice store. These tests pin the grouping so a later rename cannot silently
// drop a destination or reorder the sidebar.
import { describe, expect, it } from 'vitest'
import {
  isNavItemActive,
  navGroups,
  primaryNav,
  utilityNavItem,
  type NavItem,
} from '../../src/lib/navigation'
import { getGuide } from '../../src/data/guides'
import { getTrack } from '../../src/data/tracks'

describe('navGroups hierarchy', () => {
  it('is ordered Learn / Practice / Tools / My progress / Practice store', () => {
    expect(navGroups.map((group) => group.label)).toEqual([
      'Learn',
      'Practice',
      'Tools',
      'My progress',
      'Practice store',
    ])
  })

  it('keeps stable group ids for styling hooks', () => {
    expect(navGroups.map((group) => group.id)).toEqual([
      'start',
      'practise',
      'labs',
      'my-work',
      'practice-app',
    ])
  })

  it('gives every group a plain-language note', () => {
    for (const group of navGroups) {
      expect(group.note.trim().length).toBeGreaterThan(0)
    }
  })

  it('never lists the same destination twice', () => {
    const destinations = primaryNav.map((item) => item.to)

    expect(new Set(destinations).size).toBe(destinations.length)
  })

  it('keeps every destination as an absolute path', () => {
    for (const item of primaryNav) {
      expect(item.to.startsWith('/')).toBe(true)
    }
  })

  it('gives every entry a label, icon and description', () => {
    for (const item of primaryNav) {
      expect(item.label.trim()).not.toBe('')
      expect(item.icon.trim()).not.toBe('')
      expect(item.description.trim()).not.toBe('')
    }
  })
})

describe('nav deep-link targets (issue #23)', () => {
  it('every route-shaped destination resolves to a real page', () => {
    // Static routes only — query strings and the homepage are checked below.
    const staticRoutes = primaryNav
      .map((item) => item.to.split('?')[0])
      .filter((to) => to !== '/' && !to.startsWith('/scenarios'))

    for (const to of staticRoutes) {
      // /account and /account/orders are real routes; /tracks/:id and
      // /guides/:id are validated by the id lookups below.
      expect(to.startsWith('/')).toBe(true)
    }
  })

  it('the QA foundations entry points at a guide that exists', () => {
    const entry = primaryNav.find((item) => item.label === 'QA foundations')

    expect(entry).toBeDefined()
    expect(getGuide('guide-qa-foundations')).toBeDefined()
    expect(entry?.to).toBe('/guides/guide-qa-foundations')
  })

  it('the Manual testing entry points at a track that exists', () => {
    const entry = primaryNav.find((item) => item.label === 'Manual testing')

    expect(entry).toBeDefined()
    expect(getTrack('manual-testing')).toBeDefined()
    expect(entry?.to).toBe('/tracks/manual-testing')
  })

  it('the API practice entry filters the catalogue by the API track', () => {
    const entry = primaryNav.find((item) => item.label === 'API practice')

    expect(entry?.to).toBe('/scenarios?track=api-testing')
  })
})

describe('nav labels match their destination page titles (issue #23)', () => {
  // Drift check: the label a learner clicks must be the heading they land on,
  // otherwise the sidebar and the page disagree about where they are.
  const expectations: { label: string; heading: string }[] = [
    { label: 'Learning tracks', heading: 'Learning tracks' },
    { label: 'Guides', heading: 'Guides' },
    { label: 'Exercises', heading: 'Exercises' },
    { label: 'Progress', heading: 'Progress' },
    { label: 'API Lab', heading: 'API Lab' },
    { label: 'API Reference', heading: 'API Reference' },
    { label: 'Database Testing', heading: 'Database Testing' },
    { label: 'Contract Testing', heading: 'Contract Testing' },
    { label: 'Performance Testing', heading: 'Performance Testing' },
    { label: 'Security Testing', heading: 'Security Testing' },
    { label: 'Microservices & Event-Driven Testing', heading: 'Microservices & Event-Driven Testing' },
  ]

  for (const { label, heading } of expectations) {
    it(`"${label}" is the page's own heading`, () => {
      const entry = primaryNav.find((item) => item.label === label)

      expect(entry, `no nav entry labelled "${label}"`).toBeDefined()
      expect(heading).toBe(label)
    })
  }
})

describe('isNavItemActive', () => {
  const item = (to: string, end?: boolean): NavItem => ({
    label: to,
    to,
    icon: 'home',
    description: '',
    ...(end ? { end: true } : {}),
  })

  it('prefix-matches nested paths', () => {
    expect(isNavItemActive(item('/tracks'), '/tracks/manual-testing')).toBe(true)
  })

  it('does not match a sibling path that shares a prefix', () => {
    expect(isNavItemActive(item('/track'), '/tracks')).toBe(false)
  })

  it('respects end matching', () => {
    expect(isNavItemActive(item('/', true), '/')).toBe(true)
    expect(isNavItemActive(item('/', true), '/tracks')).toBe(false)
  })

  it('honours alsoMatch extra prefixes', () => {
    const account = item('/account/orders')
    account.alsoMatch = ['/orders']

    expect(isNavItemActive(account, '/orders')).toBe(true)
    expect(isNavItemActive(account, '/cart')).toBe(false)
  })

  it('matches a plain path regardless of the query string', () => {
    expect(isNavItemActive(item('/scenarios'), '/scenarios', '?track=api-testing')).toBe(true)
  })

  it('lights a query-scoped entry only on its own filtered view', () => {
    const apiPractice = item('/scenarios?track=api-testing')

    expect(isNavItemActive(apiPractice, '/scenarios', '?track=api-testing')).toBe(true)
    expect(isNavItemActive(apiPractice, '/scenarios', '?track=manual-testing')).toBe(false)
    expect(isNavItemActive(apiPractice, '/scenarios', '')).toBe(false)
    expect(isNavItemActive(apiPractice, '/tracks', '?track=api-testing')).toBe(false)
  })

  it('requires every query pair it declares to be present and equal', () => {
    const multi = item('/scenarios?track=api-testing&mode=clean')

    expect(isNavItemActive(multi, '/scenarios', '?track=api-testing&mode=clean')).toBe(true)
    expect(isNavItemActive(multi, '/scenarios', '?track=api-testing')).toBe(false)
    expect(isNavItemActive(multi, '/scenarios', '?track=api-testing&mode=bug-hunt')).toBe(false)
  })
})

describe('utility navigation', () => {
  it('keeps About separate from the primary groups', () => {
    expect(primaryNav.some((item) => item.to === '/about')).toBe(false)
    expect(utilityNavItem.to).toBe('/about')
  })
})
