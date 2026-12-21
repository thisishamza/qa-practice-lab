// Guides index regression coverage (homepage usability pass 2, 2026-12-03):
// the full glossary must be listed on the Guides page with a clearly
// described entry, on the existing /guides/glossary route, without distorting
// the guide count or presenting the glossary as a practical lesson.
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { GuidesPage } from '../../src/pages/GuidesPage'
import { guides } from '../../src/data/guides'
import { glossaryTermCount } from '../../src/data/glossary'

function renderGuides(): string {
  return renderToStaticMarkup(
    createElement(MemoryRouter, { initialEntries: ['/guides'] }, createElement(GuidesPage)),
  )
}

describe('GuidesPage glossary entry', () => {
  const html = renderGuides()

  it('links the glossary on the existing route from a guide-card row', () => {
    expect(html).toContain('href="/guides/glossary"')
    expect(html).toMatch(/<h3><a href="\/guides\/glossary"[^>]*>Glossary<\/a><\/h3>/)
    // The row follows the existing guide-card design.
    expect(html).toContain('class="guide-list"')
    expect(html).toMatch(/<article class="guide-row">[\s\S]*?Glossary[\s\S]*?<\/article>/)
  })

  it('describes the glossary as terminology help for the lab', () => {
    const section = html.slice(html.indexOf('id="guides-reference-title"'))
    expect(section).toContain('Every QA Practice Lab term in plain language')
    expect(section).toContain('stop reading like jargon')
    expect(section).toContain(`${glossaryTermCount} terms`)
  })

  it('does not distort the guide count', () => {
    // The guides note still counts only real guides…
    expect(html).toContain(`${guides.length} guides across`)
    // …and the glossary adds exactly one extra card, outside that count.
    const cards = html.match(/class="guide-row"/g) ?? []
    expect(cards.length).toBe(guides.length + 1)
  })

  it('does not present the glossary as a practical lesson', () => {
    const section = html.slice(html.indexOf('id="guides-reference-title"'))
    expect(section).toContain('Reference')
    expect(section).toContain('not a practical lesson')
    // No lesson metadata (level meter, read time, concept/step counts).
    expect(section).not.toContain('level-meter')
    expect(section).not.toContain('min read')
  })
})
