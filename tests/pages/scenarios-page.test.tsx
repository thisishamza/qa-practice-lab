// Markup tests for the /scenarios catalogue count legend (new-user journey
// audit C7 — the count taxonomy is unexplained).
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { ScenariosPage } from '../../src/pages/ScenariosPage'

function renderScenarios(): string {
  return renderToStaticMarkup(
    createElement(MemoryRouter, { initialEntries: ['/scenarios'] }, createElement(ScenariosPage)),
  )
}

describe('ScenariosPage — count legend', () => {
  const html = renderScenarios()

  it('renders the catalogue count legend', () => {
    expect(html).toContain('How the catalogue counts fit together')
    expect(html).toContain('bug hunts +')
    expect(html).toContain('scored lab exercises')
    expect(html).toContain('attemptable')
  })
})
