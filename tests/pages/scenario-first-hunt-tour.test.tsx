// Markup tests for the first-hunt "Step 0" orientation (new-user journey
// audit C2, improvement rank 2) rendered on the scenario detail page.
import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { createElement } from 'react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { PracticeSessionContext } from '../../src/features/practice/practice-context'
import type { PracticeSessionContextValue } from '../../src/features/practice/practice-context'
import { ScenarioDetailPage } from '../../src/pages/ScenarioDetailPage'

const contextStub: PracticeSessionContextValue = {
  loadState: { status: 'ready' },
  mode: 'clean',
  hunt: null,
  busy: null,
  actionError: null,
  refresh: () => {},
  startHunt: async () => true,
  resetSession: async () => true,
}

function renderScenario(scenarioId: string): string {
  return renderToStaticMarkup(
    createElement(
      PracticeSessionContext.Provider,
      { value: contextStub },
      createElement(
        MemoryRouter,
        { initialEntries: [`/scenarios/${scenarioId}`] },
        createElement(
          Routes,
          null,
          createElement(
            Route,
            { path: '/scenarios/:scenarioId', element: createElement(ScenarioDetailPage) },
          ),
        ),
      ),
    ),
  )
}

describe('ScenarioDetailPage — first-hunt Step 0', () => {
  it('renders the clean-mode orientation before the bug hunt', () => {
    const html = renderScenario('manual-cart-add-quantity')

    expect(html).toContain('Step 0')
    expect(html).toContain('before the hunt')
    expect(html).toContain('clean mode')
    expect(html).toContain('Start the bug hunt')
    expect(html).toContain('Investigate and file the report')
  })

  it('does not render the tour for clean-mode exercises', () => {
    const html = renderScenario('api-catalog-pagination')

    expect(html).not.toContain('Step 0')
  })
})
