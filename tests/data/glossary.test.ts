import { describe, expect, it } from 'vitest'
import { GLOSSARY_TERMS, getGlossaryTerm, glossaryTermCount } from '../../src/data/glossary'

describe('glossary', () => {
  it('ships unique terms, each with a short label and explanation', () => {
    expect(glossaryTermCount).toBeGreaterThan(5)
    expect(GLOSSARY_TERMS.length).toBeGreaterThan(0)
    expect(new Set(GLOSSARY_TERMS.map((term) => term.term)).size).toBe(GLOSSARY_TERMS.length)

    for (const term of GLOSSARY_TERMS) {
      expect(term.term.trim().length).toBeGreaterThan(0)
      expect(term.short.trim().length).toBeGreaterThan(0)
      expect(term.explanation.trim().length).toBeGreaterThan(0)
    }
  })

  it('looks up terms case-insensitively', () => {
    expect(getGlossaryTerm('clean mode')?.term).toBe('Clean mode')
    expect(getGlossaryTerm('Clean Mode')).toBeDefined()
    expect(getGlossaryTerm('bug-hunt mode')?.term).toBe('Bug-hunt mode')
    expect(getGlossaryTerm('not-a-term')).toBeUndefined()
  })
})
