// Drift guard for the primary navigation (2026-12-02 full-audit pass, issue
// #23): the label a learner clicks in the sidebar must be the heading the
// destination page actually shows. These tests render the real pages through
// renderToStaticMarkup (with the provider stubs their hooks require) and
// compare the rendered <h1> against the nav item, so renaming either side
// without updating the other fails here instead of surfacing as a UX bug.
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement, type ReactElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { navGroups } from '../../src/lib/navigation'
import { Sidebar } from '../../src/components/layout/Sidebar'
import { NotFoundPage } from '../../src/pages/NotFoundPage'
import { TracksPage } from '../../src/pages/TracksPage'
import { GuidesPage } from '../../src/pages/GuidesPage'
import { ScenariosPage } from '../../src/pages/ScenariosPage'
import { PracticePage } from '../../src/pages/PracticePage'
import { ApiLabPage } from '../../src/pages/ApiLabPage'
import { ApiReferencePage } from '../../src/pages/ApiReferencePage'
import { DatabaseHubPage } from '../../src/pages/DatabaseHubPage'
import { ContractHubPage } from '../../src/pages/ContractHubPage'
import { PerformanceHubPage } from '../../src/pages/PerformanceHubPage'
import { SecurityHubPage } from '../../src/pages/SecurityHubPage'
import { MicroservicesHubPage } from '../../src/pages/MicroservicesHubPage'
import { ShopPage } from '../../src/pages/ShopPage'
import { CheckoutPage } from '../../src/pages/CheckoutPage'
import { AccountOrdersPage } from '../../src/pages/AccountOrdersPage'
import { AccountPage } from '../../src/pages/AccountPage'
import { CartPage } from '../../src/pages/CartPage'
import { AboutPage } from '../../src/pages/AboutPage'
import { DashboardPage } from '../../src/pages/DashboardPage'
import { ProgressDashboard } from '../../src/features/progress/ProgressDashboard'
import type { ProgressDashboardState } from '../../src/features/progress/progress-types'
import { PracticeSessionContext } from '../../src/features/practice/practice-context'
import type { PracticeSessionContextValue } from '../../src/features/practice/practice-context'
import { AuthContext, type AuthContextValue } from '../../src/features/auth/auth-context'
import { CartProvider } from '../../src/features/cart/CartContext'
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

const EMPTY_PROGRESS: ProgressResponse = {
  persistence: 'session',
  hunts: [],
  recent: [],
  totals: {
    attempts: 0,
    inProgress: 0,
    submitted: 0,
    revealed: 0,
    reports: 0,
    discovered: 0,
    hintsUsed: 0,
    bestScore: null,
    averageBestScore: null,
  },
}

const EMPTY_PROGRESS_STATE: ProgressDashboardState = {
  status: 'ready',
  data: EMPTY_PROGRESS,
  refreshing: false,
  onRefresh: () => {},
}

function renderWithProviders(element: ReactElement, route: string): string {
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
  // renderToStaticMarkup escapes & as &amp; — decode for comparison.
  return match[1].replace(/&amp;/g, '&').replace(/<[^>]+>/g, '').trim()
}

function renderHeading(item: { label: string; to: string }): string {
  const element: ReactElement =
    item.to === '/' ? createElement(DashboardPage) :
    item.to === '/tracks' ? createElement(TracksPage) :
    item.to === '/guides' ? createElement(GuidesPage) :
    item.to === '/scenarios' ? createElement(ScenariosPage) :
    item.to === '/practice' ? createElement(PracticePage) :
    item.to === '/api-lab' ? createElement(ApiLabPage) :
    item.to === '/api-reference' ? createElement(ApiReferencePage) :
    item.to === '/database' ? createElement(DatabaseHubPage) :
    item.to === '/contract' ? createElement(ContractHubPage) :
    item.to === '/performance' ? createElement(PerformanceHubPage) :
    item.to === '/security' ? createElement(SecurityHubPage) :
    item.to === '/microservices' ? createElement(MicroservicesHubPage) :
    item.to === '/progress' ? createElement(ProgressDashboard, { state: EMPTY_PROGRESS_STATE }) :
    item.to === '/shop' ? createElement(ShopPage) :
    item.to === '/checkout' ? createElement(CheckoutPage) :
    item.to === '/account' ? createElement(AccountPage) :
    item.to === '/account/orders' ? createElement(AccountOrdersPage) :
    item.to === '/about' ? createElement(AboutPage) :
    item.to === '/cart' ? createElement(CartPage) :
    createElement(NotFoundPagePlaceholder)

  const route = item.to === '/' ? '/' : item.to.split('?')[0]
  return renderWithProviders(element, route)
}

function NotFoundPagePlaceholder(): ReactElement {
  return createElement(NotFoundPage)
}

describe('primary nav ↔ page heading drift (issue #23)', () => {
  const checks: { item: { label: string; to: string }; heading: string }[] = []

  for (const group of navGroups) {
    for (const item of group.items) {
      if (item.to.startsWith('/scenarios?')) continue
      if (item.to === '/guides/guide-qa-foundations') continue
      if (item.to === '/tracks/manual-testing') continue
      if (item.to === '/about') continue // utility entry, covered separately
      if (item.to === '/inventory') continue // staff-only entry, out of scope
      if (item.to === '/') continue // home reads as the product headline, not a nav label
      checks.push({ item, heading: h1Text(renderHeading(item)) })
    }
  }

  for (const { item, heading } of checks) {
    it(`nav "${item.label}" reads as the page heading`, () => {
      expect(heading).toContain(item.label)
    })
  }

  it('renders the sidebar in the same groups as the navigation model', () => {
    const html = renderToStaticMarkup(
      createElement(
        AuthContext.Provider,
        { value: GUEST_AUTH },
        createElement(MemoryRouter, { initialEntries: ['/api-lab'] }, createElement(Sidebar, { collapsed: false, onToggleCollapsed: () => {} })),
      ),
    )
    const headings = [...html.matchAll(/class="side-nav-heading"[^>]*>([\s\S]*?)<\/p>/g)].map(
      (match) => match[1].replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').trim(),
    )
    expect(headings).toEqual(navGroups.map((group) => group.label))
    // Every primary destination renders once, with the active route marked.
    const decoded = html.replace(/&amp;/g, '&')
    for (const group of navGroups) {
      for (const item of group.items) {
        expect(decoded).toContain(`href="${item.to}"`)
        expect(decoded).toContain(item.label)
      }
    }
    const active = html.match(/<a[^>]*aria-current="page"[^>]*>([\s\S]*?)<\/a>/)
    expect(active).not.toBeNull()
    expect(active![0]).toContain('href="/api-lab"')
    expect(html).toContain('href="/about"')
  })

  it('names collapsed sidebar links for assistive tech', () => {
    const html = renderToStaticMarkup(
      createElement(
        AuthContext.Provider,
        { value: GUEST_AUTH },
        createElement(MemoryRouter, { initialEntries: ['/'] }, createElement(Sidebar, { collapsed: true, onToggleCollapsed: () => {} })),
      ),
    )
    // Collapsed: visible labels are hidden by CSS, so each link keeps its
    // accessible name via aria-label and title.
    expect(html).toMatch(/<a[^>]*aria-label="API Lab"[^>]*title="API Lab"[^>]*>/)
    expect(html).toContain('aria-label="Expand sidebar"')
  })

  it('gives every non-deep-link primary nav item a rendered drift case', () => {
    const covered = new Set(checks.map((c) => c.item.label))
    for (const group of navGroups) {
      for (const item of group.items) {
        if (covered.has(item.label)) continue
        const exempt = item.to === '/' || item.to.startsWith('/scenarios?') || item.to === '/guides/guide-qa-foundations' || item.to === '/tracks/manual-testing' || item.to === '/about' || item.to === '/inventory'
        expect(
          exempt || covered.has(item.label),
          `nav item "${item.label}" has no rendered drift case — add one to tests/lib/navigation-drift.test.tsx`,
        ).toBe(true)
      }
    }
  })
})
