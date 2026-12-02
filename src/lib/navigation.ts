import type { IconName } from '../data/types'

export interface NavItem {
  label: string
  to: string
  icon: IconName
  description: string
  end?: boolean
  /** Extra path prefixes that also mark this entry active (nested store routes). */
  alsoMatch?: string[]
}

export interface NavGroup {
  id: 'start' | 'practise' | 'labs' | 'practice-app' | 'my-work'
  label: string
  /** One plain line explaining what the group is — shown in sidebar and drawer. */
  note: string
  icon?: IconName
  items: NavItem[]
}

/**
 * Primary navigation, grouped by the learner's journey (R2 / redesign
 * recommendations §B; re-grouped into Learn / Practice / Tools / My progress /
 * Practice store in the 2026-12-02 full-audit pass). Labels were renamed
 * label-only — routes and deep links are unchanged, and every destination that
 * existed before the re-grouping is still present exactly once. Keep groups to
 * two levels (group → entry) and descriptions plain enough for beginners while
 * keeping direct access for experienced QA.
 *
 * Label rule (issue #23 — nav ↔ page drift): every entry label matches the
 * destination page's own title, so the sidebar never disagrees with the h1 it
 * lands on.
 */
export const navGroups: readonly NavGroup[] = [
  {
    id: 'start',
    label: 'Learn',
    note: 'Foundations, tracks and guides',
    items: [
      {
        label: 'Overview',
        to: '/',
        icon: 'home',
        description: 'Your next step in the lab',
        end: true,
      },
      {
        label: 'Learning tracks',
        to: '/tracks',
        icon: 'tracks',
        description: 'Twelve testing disciplines',
      },
      {
        label: 'Guides',
        to: '/guides',
        icon: 'guides',
        description: 'Concepts, examples, and walkthroughs',
      },
      {
        label: 'QA foundations',
        to: '/guides/guide-qa-foundations',
        icon: 'book',
        description: 'New to testing? Start with the basics',
      },
    ],
  },
  {
    id: 'practise',
    label: 'Practice',
    note: 'Challenges and bug hunts',
    items: [
      {
        label: 'Exercises',
        to: '/scenarios',
        icon: 'scenarios',
        description: 'All challenges — the catalogue and lab drills',
      },
      {
        label: 'Bug hunts',
        to: '/practice',
        icon: 'practice',
        description: 'Start a hunt and track your attempts',
      },
      {
        label: 'Manual testing',
        to: '/tracks/manual-testing',
        icon: 'manual',
        end: true,
        description: 'The beginner track — cart, checkout and UI practice',
      },
      {
        label: 'API practice',
        to: '/scenarios?track=api-testing',
        icon: 'api',
        description: 'Exercises for testing the practice API',
      },
    ],
  },
  {
    id: 'labs',
    label: 'Tools',
    note: 'The technical QA workbenches',
    items: [
      {
        label: 'API Lab',
        to: '/api-lab',
        icon: 'api',
        description: 'Send requests to the practice API',
      },
      {
        label: 'API Reference',
        to: '/api-reference',
        icon: 'contract',
        description: 'The documented API contract',
      },
      {
        label: 'Database Testing',
        to: '/database',
        icon: 'database',
        description: 'Query the practice dataset in your browser',
      },
      {
        label: 'Contract Testing',
        to: '/contract',
        icon: 'contract',
        description: 'Validate and diff API contracts',
      },
      {
        label: 'Performance Testing',
        to: '/performance',
        icon: 'performance',
        description: 'Measured load testing, safely bounded',
      },
      {
        label: 'Security Testing',
        to: '/security',
        icon: 'security',
        description: 'Synthetic security practice',
      },
      {
        label: 'Microservices & Event-Driven Testing',
        to: '/microservices',
        icon: 'microservices',
        description: 'Event-driven simulation and testing',
      },
    ],
  },
  {
    id: 'my-work',
    label: 'My progress',
    note: 'Your learning record',
    items: [
      {
        label: 'Progress',
        to: '/progress',
        icon: 'progress',
        description: 'Attempts, scores, discoveries and recent activity',
      },
      {
        label: 'Account',
        to: '/account',
        icon: 'user',
        end: true,
        description: 'Demo sign-in and your learning profile',
      },
    ],
  },
  {
    id: 'practice-app',
    label: 'Practice store',
    note: 'The fictional app under test — Meridian Outfitters',
    icon: 'shop',
    items: [
      {
        label: 'Shop the catalogue',
        to: '/shop',
        icon: 'shop',
        description: 'The app under test — browse the fictional catalogue',
      },
      {
        label: 'Cart',
        to: '/cart',
        icon: 'cart',
        description: 'Review your practice basket',
      },
      {
        label: 'Checkout',
        to: '/checkout',
        icon: 'cart',
        description: 'Simulated checkout — nothing is really paid',
      },
      {
        label: 'Order history',
        to: '/account/orders',
        icon: 'user',
        alsoMatch: ['/orders'],
        description: 'The fictional shopper’s order history',
      },
    ],
  },
]

/** Flat list kept for places that need every primary destination (e.g. tests). */
export const primaryNav: NavItem[] = navGroups.flatMap((group) => group.items)

/** Deliberately separated utility destination — rendered at the foot of the shell. */
export const utilityNavItem: NavItem = {
  label: 'About & scoring',
  to: '/about',
  icon: 'info',
  description: 'How scoring works, and how the lab is built',
}

/**
 * Active-state matching for a nav entry.
 *
 * A plain path entry matches by pathname (prefix-matched unless `end`), and
 * may widen to extra prefixes via `alsoMatch`. An entry whose `to` carries a
 * query (e.g. `/scenarios?track=api-testing`) only matches when its pathname
 * matches *and* every query pair it declares is present with the same value in
 * the current search — so a filtered deep link lights up only on its own
 * filtered view, never on the unfiltered page.
 */
export function isNavItemActive(item: NavItem, pathname: string, search = ''): boolean {
  const [itemPath, itemQuery = ''] = item.to.split('?')

  const matchesPath = (prefix: string) =>
    item.end ? pathname === prefix : pathname === prefix || pathname.startsWith(`${prefix}/`)

  const pathMatches = matchesPath(itemPath) || (item.alsoMatch ?? []).some(matchesPath)

  if (!pathMatches) {
    return false
  }

  if (itemQuery === '') {
    return true
  }

  // Query-scoped entry: every pair it declares must be present and equal.
  const current = new URLSearchParams(search)
  return [...new URLSearchParams(itemQuery)].every(([key, value]) => current.get(key) === value)
}

/** Staff-only navigation entry — rendered only when the signed-in account has the staff role. */
export const staffNavItem: NavItem = {
  label: 'Inventory',
  to: '/admin/inventory',
  icon: 'grid',
  description: 'Staff-only stock controls',
}
