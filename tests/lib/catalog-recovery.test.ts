// Zero-results recovery (issue #18 / HU-002 / SIM-NEW-1). These planners must
// only ever suggest real, non-empty destinations — a suggestion that leads to
// another empty page is a worse dead end than no suggestion at all.
import { describe, expect, it } from 'vitest'
import {
  defaultScenarioFilters,
  filterScenarios,
  planFacetRecovery,
  suggestTracksForQuery,
  type ScenarioFilters,
} from '../../src/lib/catalog'
import { scenarios } from '../../src/data/scenarios'
import { learningTracks } from '../../src/data/tracks'

describe('planFacetRecovery', () => {
  it('offers nothing when the result set is not empty', () => {
    // Not a zero-result state — recovery must stay out of the way entirely.
    const recovery = planFacetRecovery(scenarios, defaultScenarioFilters)

    expect(recovery).toEqual([])
  })

  it('identifies the single facet whose reset recovers results', () => {
    // "PAGINATION" matches real scenarios, but only in one track.
    const filters: ScenarioFilters = {
      ...defaultScenarioFilters,
      query: 'PAGINATION',
      trackId: 'manual-testing',
    }
    expect(filterScenarios(scenarios, filters)).toHaveLength(0)

    const recovery = planFacetRecovery(scenarios, filters)
    const keys = recovery.map((entry) => entry.key)

    expect(keys).toContain('trackId')
    expect(keys).toContain('query')
    for (const entry of recovery) {
      expect(entry.count).toBeGreaterThan(0)
    }
  })

  it('never suggests a facet that is already at its default', () => {
    // Only the query is active, so "clear the search" is the sole honest
    // suggestion — offering to reset difficulty would change nothing.
    const filters: ScenarioFilters = { ...defaultScenarioFilters, query: 'zzz-no-such-scenario' }
    expect(filterScenarios(scenarios, filters)).toHaveLength(0)

    const recovery = planFacetRecovery(scenarios, filters)

    expect(recovery.map((entry) => entry.key)).toEqual(['query'])
    expect(recovery[0]?.count).toBe(scenarios.length)
  })

  it('always recovers at least one result when a filter is active', () => {
    // Every suggestion is evaluated against the real catalogue and only kept
    // when it yields results, so the empty state can never offer a button that
    // leads to another empty page.
    const combinations: ScenarioFilters[] = [
      { ...defaultScenarioFilters, query: 'zzz-no-match' },
      { ...defaultScenarioFilters, query: 'zzz-no-match', difficulty: 'advanced' },
      { ...defaultScenarioFilters, trackId: 'manual-testing', difficulty: 'advanced', mode: 'clean' },
      { ...defaultScenarioFilters, category: 'accessibility', hunt: 'available', status: 'planned' },
    ]

    for (const filters of combinations) {
      const recovery = planFacetRecovery(scenarios, filters)
      expect(recovery.length).toBeGreaterThan(0)
      for (const entry of recovery) {
        expect(entry.count).toBeGreaterThan(0)
      }
    }
  })

  it('reports a count that matches the recovered result set', () => {
    const filters: ScenarioFilters = { ...defaultScenarioFilters, query: 'PAGINATION' }
    const recovery = planFacetRecovery(scenarios, filters)
    const queryEntry = recovery.find((entry) => entry.key === 'query')

    // Resetting the query with these facets default returns the whole catalogue.
    expect(queryEntry?.count).toBe(scenarios.length)
  })
})

describe('suggestTracksForQuery', () => {
  function suggest(query: string) {
    return suggestTracksForQuery(query, scenarios, learningTracks)
  }

  it('returns nothing for a blank query', () => {
    expect(suggest('   ')).toEqual([])
  })

  it('maps the novice term "web" onto tracks that really list scenarios', () => {
    // HU-002: "web" appears nowhere in the catalogue vocabulary, so the raw
    // search returns zero. The suggestions must be real, non-empty tracks.
    const suggested = suggest('web')

    expect(suggested).toContain('manual-testing')
    expect(suggested).toContain('ui-automation')

    const listed = new Set(scenarios.map((scenario) => scenario.trackId))
    for (const trackId of suggested) {
      expect(listed.has(trackId)).toBe(true)
    }
  })

  it('never suggests a track with no listed scenarios', () => {
    const listed = new Set(scenarios.map((scenario) => scenario.trackId))

    for (const query of ['web', 'api', 'sql', 'security', 'queue', 'cart']) {
      for (const trackId of suggest(query)) {
        expect(listed.has(trackId)).toBe(true)
      }
    }
  })

  it('falls back to token overlap against track descriptions', () => {
    // Not in the alias table — resolved by matching the track's own copy.
    const suggested = suggest('accessibility')

    expect(suggested).toContain('accessibility-testing')
  })

  it('returns a stable, ordered subset of the real track list', () => {
    const suggested = suggest('api')
    const order = learningTracks.map((track) => track.id)

    expect(suggested.length).toBeGreaterThan(0)
    // Suggestions keep catalogue order so the links do not shuffle.
    expect(suggested).toEqual(order.filter((id) => suggested.includes(id)))
  })

  it('returns nothing for a query that matches no track at all', () => {
    expect(suggest('qqqqzzzz')).toEqual([])
  })
})
