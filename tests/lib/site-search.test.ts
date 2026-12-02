import { describe, expect, it } from 'vitest'
import { searchSite, SEARCH_SUGGESTIONS, SEARCH_PHRASE_ALIASES } from '../../src/lib/siteSearch'

describe('searchSite', () => {
  it('returns no groups for an empty or whitespace-only query', () => {
    expect(searchSite('')).toEqual([])
    expect(searchSite('   ')).toEqual([])
  })

  it('matches scenarios by title and routes to the scenario page', () => {
    const groups = searchSite('cart totals')
    const exercises = groups.find((group) => group.type === 'exercise')

    expect(exercises).toBeDefined()
    const hit = exercises?.results.find((result) => result.id === 'manual-cart-totals')
    expect(hit).toBeDefined()
    expect(hit?.to).toBe('/scenarios/manual-cart-totals')
  })

  it('matches guides by title and routes to the guide page', () => {
    const groups = searchSite('manual tests')
    const guides = groups.find((group) => group.type === 'guide')

    expect(guides).toBeDefined()
    const hit = guides?.results.find((result) => result.id === 'guide-manual-test-design')
    expect(hit).toBeDefined()
    expect(hit?.to).toBe('/guides/guide-manual-test-design')
  })

  it('matches store destinations in the Practice store group, not Labs', () => {
    const groups = searchSite('cart')
    const labs = groups.find((group) => group.type === 'lab')
    const store = groups.find((group) => group.type === 'store')

    expect(labs?.results.map((result) => result.id) ?? []).not.toContain('store-cart')
    expect(store?.results.map((result) => result.id)).toContain('store-cart')
    expect(store?.label).toBe('Practice store')
    expect(store?.results.find((result) => result.id === 'store-cart')?.to).toBe('/cart')
  })

  it('matches lab destinations by keyword and routes to the lab', () => {
    const byKeyword = searchSite('sqlite')
    const sql = byKeyword.find((group) => group.type === 'lab')?.results.find((r) => r.id === 'lab-sql')
    expect(sql).toBeDefined()
    expect(sql?.to).toBe('/database')

    const byName = searchSite('performance')
    const perf = byName.find((group) => group.type === 'lab')?.results.find((r) => r.id === 'lab-performance')
    expect(perf).toBeDefined()
  })

  it('matches learning tracks by name and routes to the track page', () => {
    const groups = searchSite('api testing')
    const tracks = groups.find((group) => group.type === 'track')

    expect(tracks).toBeDefined()
    expect(tracks?.results.map((result) => result.id)).toContain('api-testing')
    expect(tracks?.results.find((result) => result.id === 'api-testing')?.to).toBe(
      '/tracks/api-testing',
    )
  })

  it('matches glossary terms for QA vocabulary queries', () => {
    const cleanMode = searchSite('clean mode').find((group) => group.type === 'glossary')
    expect(cleanMode?.results.map((result) => result.id)).toContain('glossary-clean-mode')

    const bugHunt = searchSite('bug hunt').find((group) => group.type === 'glossary')
    expect(bugHunt?.results.map((result) => result.id)).toContain('glossary-bug-hunt-mode')

    const testing = searchSite('testing')
    const glossaryGroup = testing.find((group) => group.type === 'glossary')
    expect(glossaryGroup).toBeDefined()
    expect(glossaryGroup?.results.length).toBeGreaterThan(0)
  })

  it('caps each group at four results and reports group labels', () => {
    const groups = searchSite('a')

    for (const group of groups) {
      expect(group.results.length).toBeLessThanOrEqual(4)
      expect(['Exercises', 'Guides', 'Labs', 'Practice store', 'Glossary', 'Tracks']).toContain(group.label)
    }
  })

  it('offers beginner-friendly suggestions that resolve', () => {
    expect(SEARCH_SUGGESTIONS.length).toBeGreaterThan(0)

    for (const suggestion of SEARCH_SUGGESTIONS) {
      const groups = searchSite(suggestion)
      expect(groups.length).toBeGreaterThan(0)
    }
  })

  it('returns nothing for a query that matches no content', () => {
    expect(searchSite('zzzzqqqqxxyy')).toEqual([])
  })

  it('produces stable ids across groups', () => {
    const groups = searchSite('api')
    const ids = groups.flatMap((group) => group.results.map((result) => result.id))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('resolves full-phrase beginner queries through concept aliases', () => {
    expect(SEARCH_PHRASE_ALIASES['what is testing']).toContain('qa')

    const whatIsTesting = searchSite('what is testing').find((group) => group.type === 'guide')
    expect(whatIsTesting?.results.map((result) => result.id)).toContain('guide-qa-foundations')

    const playwright = searchSite('playwright').find((group) => group.type === 'guide')
    expect(playwright?.results.map((result) => result.id)).toContain('guide-ui-automation-first-test')

    const curl = searchSite('curl').find((group) => group.type === 'guide')
    expect(curl?.results.map((result) => result.id)).toContain('guide-api-request-response')

    const postman = searchSite('postman').find((group) => group.type === 'guide')
    expect(postman?.results.map((result) => result.id)).toContain('guide-api-request-response')
  })
})
