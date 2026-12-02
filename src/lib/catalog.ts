import type {
  CategoryId,
  Difficulty,
  Scenario,
  ScenarioMode,
  ScenarioStatus,
  TrackId,
} from '../data/types'
import { difficultyOrder } from './labels'

export type FilterValue<T extends string> = T | 'all'

export type HuntFilter = 'all' | 'available'

export interface ScenarioFilters {
  query: string
  trackId: FilterValue<TrackId>
  difficulty: FilterValue<Difficulty>
  mode: FilterValue<ScenarioMode>
  status: FilterValue<ScenarioStatus>
  category: FilterValue<CategoryId>
  hunt: HuntFilter
}

export type ScenarioSort = 'recommended' | 'title' | 'difficulty' | 'time'

export const defaultScenarioFilters: ScenarioFilters = {
  query: '',
  trackId: 'all',
  difficulty: 'all',
  mode: 'all',
  status: 'all',
  category: 'all',
  hunt: 'all',
}

export const defaultScenarioSort: ScenarioSort = 'recommended'

export const scenarioSortLabels: Record<ScenarioSort, string> = {
  recommended: 'Recommended',
  title: 'Title A–Z',
  difficulty: 'Difficulty',
  time: 'Time (shortest)',
}

const trackIds: readonly TrackId[] = [
  'manual-testing',
  'api-testing',
  'ui-automation',
  'api-automation',
  'database-testing',
  'contract-testing',
  'performance-testing',
  'security-testing',
  'microservices-testing',
  'async-testing',
  'auth-testing',
  'accessibility-testing',
]
const categoryIds: readonly CategoryId[] = [
  'functional',
  'exploratory',
  'automation',
  'data',
  'integration',
  'nonfunctional',
  'security-access',
  'accessibility',
]
const difficulties: readonly Difficulty[] = ['beginner', 'intermediate', 'advanced']
const modes: readonly ScenarioMode[] = ['clean', 'bug-hunt']
const statuses: readonly ScenarioStatus[] = ['planned', 'in-design', 'ready']
const hunts: readonly HuntFilter[] = ['all', 'available']
const sorts: readonly ScenarioSort[] = ['recommended', 'title', 'difficulty', 'time']

function parseEnum<T extends string>(
  value: string | null,
  allowed: readonly T[],
): FilterValue<T> {
  return allowed.includes(value as T) ? (value as T) : 'all'
}

function parseSort(value: string | null): ScenarioSort {
  return sorts.includes(value as ScenarioSort)
    ? (value as ScenarioSort)
    : defaultScenarioSort
}

/**
 * Parse catalogue state from the URL. Unknown or invalid values fall back to
 * the default rather than throwing or producing an empty catalogue by accident.
 */
export function filtersFromSearchParams(searchParams: URLSearchParams): ScenarioFilters {
  return {
    query: searchParams.get('q') ?? '',
    trackId: parseEnum(searchParams.get('track'), trackIds),
    difficulty: parseEnum(searchParams.get('difficulty'), difficulties),
    mode: parseEnum(searchParams.get('mode'), modes),
    status: parseEnum(searchParams.get('status'), statuses),
    category: parseEnum(searchParams.get('category'), categoryIds),
    hunt: parseEnum(searchParams.get('hunt'), hunts),
  }
}

export function sortFromSearchParams(searchParams: URLSearchParams): ScenarioSort {
  return parseSort(searchParams.get('sort'))
}

/** Serialize catalogue state back to the URL, dropping default values. */
export function buildSearchParams(
  filters: ScenarioFilters,
  sort: ScenarioSort = defaultScenarioSort,
): URLSearchParams {
  const params = new URLSearchParams()
  const query = filters.query.trim()

  if (query) {
    params.set('q', query)
  }
  if (filters.trackId !== 'all') {
    params.set('track', filters.trackId)
  }
  if (filters.difficulty !== 'all') {
    params.set('difficulty', filters.difficulty)
  }
  if (filters.mode !== 'all') {
    params.set('mode', filters.mode)
  }
  if (filters.status !== 'all') {
    params.set('status', filters.status)
  }
  if (filters.category !== 'all') {
    params.set('category', filters.category)
  }
  if (filters.hunt !== 'all') {
    params.set('hunt', filters.hunt)
  }
  if (sort !== defaultScenarioSort) {
    params.set('sort', sort)
  }

  return params
}

export function hasActiveFilters(filters: ScenarioFilters): boolean {
  return (
    filters.query.trim().length > 0 ||
    filters.trackId !== 'all' ||
    filters.difficulty !== 'all' ||
    filters.mode !== 'all' ||
    filters.status !== 'all' ||
    filters.category !== 'all' ||
    filters.hunt !== 'all'
  )
}

/** Number of non-default facet selects (q excluded; search has its own control). */
export function countActiveFacetFilters(
  filters: ScenarioFilters,
  sort: ScenarioSort = defaultScenarioSort,
): number {
  let count =
    Number(filters.trackId !== 'all') +
    Number(filters.difficulty !== 'all') +
    Number(filters.mode !== 'all') +
    Number(filters.status !== 'all') +
    Number(filters.category !== 'all') +
    Number(filters.hunt !== 'all')

  if (sort !== defaultScenarioSort) {
    count += 1
  }

  return count
}

function searchableText(scenario: Scenario): string {
  return [
    scenario.title,
    scenario.summary,
    scenario.description,
    scenario.id,
    scenario.trackId,
    scenario.trackId.replaceAll('-', ' '),
    scenario.categoryId,
    scenario.categoryId.replaceAll('-', ' '),
    scenario.difficulty,
    scenario.mode,
    scenario.mode.replaceAll('-', ' '),
    scenario.status,
    ...scenario.objectives,
    ...scenario.prerequisites,
  ]
    .join(' ')
    .toLowerCase()
}

/**
 * Pure, UI-independent filtering so the catalogue behaviour can be tested without
 * rendering React.
 */
export function filterScenarios(
  scenarios: readonly Scenario[],
  filters: ScenarioFilters,
): Scenario[] {
  const query = filters.query.trim().toLowerCase()

  return scenarios.filter((scenario) => {
    if (query && !searchableText(scenario).includes(query)) {
      return false
    }

    if (filters.trackId !== 'all' && scenario.trackId !== filters.trackId) {
      return false
    }

    if (filters.difficulty !== 'all' && scenario.difficulty !== filters.difficulty) {
      return false
    }

    if (filters.mode !== 'all' && scenario.mode !== filters.mode) {
      return false
    }

    if (filters.status !== 'all' && scenario.status !== filters.status) {
      return false
    }

    if (filters.category !== 'all' && scenario.categoryId !== filters.category) {
      return false
    }

    if (filters.hunt === 'available' && !scenario.huntId) {
      return false
    }

    return true
  })
}

const difficultyRank: Record<Difficulty, number> = Object.fromEntries(
  difficultyOrder.map((difficulty, index) => [difficulty, index]),
) as Record<Difficulty, number>

/** Stable sort; 'recommended' preserves the authored catalogue order. */
export function sortScenarios(
  filtered: readonly Scenario[],
  sort: ScenarioSort,
): Scenario[] {
  const result = [...filtered]

  switch (sort) {
    case 'title':
      return result.sort((a, b) => a.title.localeCompare(b.title))
    case 'difficulty':
      return result.sort(
        (a, b) =>
          difficultyRank[a.difficulty] - difficultyRank[b.difficulty] ||
          a.title.localeCompare(b.title),
      )
    case 'time':
      return result.sort(
        (a, b) => a.estimatedMinutes - b.estimatedMinutes || a.title.localeCompare(b.title),
      )
    default:
      return result
  }
}

export function countScenariosByTrack(
  scenarios: readonly Scenario[],
): Record<string, number> {
  return scenarios.reduce<Record<string, number>>((counts, scenario) => {
    counts[scenario.trackId] = (counts[scenario.trackId] ?? 0) + 1
    return counts
  }, {})
}

export function countScenariosByCategory(
  scenarios: readonly Scenario[],
): Record<string, number> {
  return scenarios.reduce<Record<string, number>>((counts, scenario) => {
    counts[scenario.categoryId] = (counts[scenario.categoryId] ?? 0) + 1
    return counts
  }, {})
}

export function countScenariosByStatus(
  scenarios: readonly Scenario[],
): Record<ScenarioStatus, number> {
  return scenarios.reduce<Record<ScenarioStatus, number>>(
    (counts, scenario) => {
      counts[scenario.status] += 1
      return counts
    },
    { planned: 0, 'in-design': 0, ready: 0 },
  )
}

/* --------------------------------------------------------------------------
 * Zero-results recovery (issue #18 / HU-002 / SIM-NEW-1)
 *
 * A dead end — "0 results, clear the filters" — teaches a beginner that the
 * lab has nothing for them. These planners return *suggestions*, never fake
 * results: every suggestion is a real link into a real, non-empty view.
 * ----------------------------------------------------------------------- */

/** A facet that, if reset, would yield at least one result. */
export type RelaxableFacetKey = 'query' | 'trackId' | 'difficulty' | 'mode' | 'status' | 'category' | 'hunt'

export interface RelaxableFacet {
  key: RelaxableFacetKey
  /** How many scenarios would match if only this facet were reset. */
  count: number
}

const RELAX_ORDER: readonly RelaxableFacetKey[] = [
  'query',
  'trackId',
  'category',
  'mode',
  'difficulty',
  'status',
  'hunt',
]

function resetFacet(filters: ScenarioFilters, key: RelaxableFacetKey): ScenarioFilters {
  switch (key) {
    case 'query':
      return { ...filters, query: '' }
    case 'trackId':
      return { ...filters, trackId: 'all' }
    case 'difficulty':
      return { ...filters, difficulty: 'all' }
    case 'mode':
      return { ...filters, mode: 'all' }
    case 'status':
      return { ...filters, status: 'all' }
    case 'category':
      return { ...filters, category: 'all' }
    case 'hunt':
      return { ...filters, hunt: 'all' }
  }
}

/**
 * Which single facet is responsible for the empty result set, and how many
 * scenarios resetting it would reveal. Only *active* facets are considered,
 * and only those that actually recover results — so the caller never offers a
 * button that leaves the page empty.
 */
export function planFacetRecovery(
  scenarios: readonly Scenario[],
  filters: ScenarioFilters,
): RelaxableFacet[] {
  const active: RelaxableFacetKey[] = [
    ...(filters.query.trim() ? (['query'] as const) : []),
    ...(filters.trackId !== 'all' ? (['trackId'] as const) : []),
    ...(filters.difficulty !== 'all' ? (['difficulty'] as const) : []),
    ...(filters.mode !== 'all' ? (['mode'] as const) : []),
    ...(filters.status !== 'all' ? (['status'] as const) : []),
    ...(filters.category !== 'all' ? (['category'] as const) : []),
    ...(filters.hunt !== 'all' ? (['hunt'] as const) : []),
  ]

  const recovery: RelaxableFacet[] = []
  for (const key of RELAX_ORDER) {
    if (!active.includes(key)) {
      continue
    }
    const count = filterScenarios(scenarios, resetFacet(filters, key)).length
    if (count > 0) {
      recovery.push({ key, count })
    }
  }
  return recovery
}

/**
 * Novice query → catalogue destinations, for the zero-results state.
 *
 * Terms like "web" are how a beginner describes the work, but they appear
 * nowhere in the catalogue's own vocabulary, so a literal substring match
 * finds nothing. This is a small, explicit alias table — a search aid, not
 * content: each target is a real track that really has scenarios.
 */
const NOVICE_QUERY_ALIASES: Record<string, readonly TrackId[]> = {
  web: ['manual-testing', 'ui-automation', 'accessibility-testing'],
  website: ['manual-testing', 'ui-automation'],
  browser: ['manual-testing', 'ui-automation'],
  frontend: ['ui-automation', 'manual-testing'],
  ui: ['ui-automation', 'accessibility-testing'],
  ux: ['ui-automation', 'accessibility-testing'],
  e2e: ['ui-automation'],
  api: ['api-testing', 'api-automation'],
  rest: ['api-testing'],
  endpoint: ['api-testing'],
  endpoints: ['api-testing'],
  backend: ['api-testing', 'database-testing'],
  sql: ['database-testing'],
  database: ['database-testing'],
  data: ['database-testing'],
  security: ['security-testing'],
  vuln: ['security-testing'],
  injection: ['security-testing'],
  auth: ['auth-testing'],
  login: ['auth-testing'],
  session: ['auth-testing'],
  performance: ['performance-testing'],
  load: ['performance-testing'],
  stress: ['performance-testing'],
  slow: ['performance-testing'],
  contract: ['contract-testing'],
  schema: ['contract-testing'],
  integration: ['contract-testing'],
  microservice: ['microservices-testing'],
  microservices: ['microservices-testing'],
  event: ['microservices-testing', 'async-testing'],
  queue: ['async-testing'],
  async: ['async-testing'],
  accessibility: ['accessibility-testing'],
  a11y: ['accessibility-testing'],
  screenreader: ['accessibility-testing'],
  keyboard: ['accessibility-testing'],
  cart: ['manual-testing'],
  checkout: ['manual-testing'],
  shop: ['manual-testing'],
  storefront: ['manual-testing'],
  bug: ['manual-testing'],
  defect: ['manual-testing'],
  exploratory: ['manual-testing'],
}

function queryTokens(query: string): string[] {
  return query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 2)
}

/**
 * Tracks a zero-result query plausibly points at: alias hits first, then a
 * token overlap against track names, taglines and descriptions. Returns only
 * tracks that actually list scenarios, so a suggestion is never a dead link.
 */
export function suggestTracksForQuery(
  query: string,
  scenarios: readonly Scenario[],
  tracks: readonly { id: TrackId; name: string; tagline: string; description: string }[],
): TrackId[] {
  const tokens = queryTokens(query)
  if (tokens.length === 0) {
    return []
  }

  const listed = countScenariosByTrack(scenarios)
  const suggested = new Set<TrackId>()

  for (const token of tokens) {
    for (const trackId of NOVICE_QUERY_ALIASES[token] ?? []) {
      suggested.add(trackId)
    }
  }

  if (suggested.size === 0) {
    for (const track of tracks) {
      const haystack = `${track.name} ${track.tagline} ${track.description}`.toLowerCase()
      if (tokens.some((token) => haystack.includes(token))) {
        suggested.add(track.id)
      }
    }
  }

  return tracks.filter((track) => suggested.has(track.id) && (listed[track.id] ?? 0) > 0).map((track) => track.id)
}
