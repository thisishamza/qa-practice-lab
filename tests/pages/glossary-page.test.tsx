// Markup tests for the /guides/glossary beginner vocabulary surface
// (new-user journey audit C2 — glossary content + on-ramp wiring).
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { GlossaryPage } from '../../src/pages/GlossaryPage'
import { GLOSSARY_TERMS, glossaryTermCount } from '../../src/data/glossary'

function renderGlossary(): string {
  return renderToStaticMarkup(
    createElement(
      MemoryRouter,
      { initialEntries: ['/guides/glossary'] },
      createElement(
        Routes,
        null,
        createElement(Route, { path: '/guides/glossary', element: createElement(GlossaryPage) }),
      ),
    ),
  )
}

describe('GlossaryPage', () => {
  const html = renderGlossary()

  it('renders the glossary with the shipped terms and definitions', () => {
    expect(html).toContain('Glossary')
    expect(glossaryTermCount).toBe(GLOSSARY_TERMS.length)
    expect(html).toContain('Clean mode')
    expect(html).toContain('Bug-hunt mode')
    expect(html).toContain('Severity')
    expect(html).toContain('Priority')
  })

  it('renders each term with a short label and explanation', () => {
    for (const term of GLOSSARY_TERMS) {
      expect(html).toContain(term.term)
      expect(html).toContain(term.short)
    }
  })
})
