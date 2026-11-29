// Regression guard for the documented `npm run dev` workflow (new-user
// journey audit C8): a bare '/api' proxy key also captures the client
// routes '/api-lab' and '/api-reference', which then render blank because
// Wrangler serves a stale dist/index.html fallback.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

const source = readFileSync('vite.config.ts', 'utf8')

describe('Vite dev proxy', () => {
  it('proxies only the /api/ namespace, not every /api* path', () => {
    expect(source).toMatch(/['"]\^\/api\/['"]\s*:/)
    expect(source).not.toMatch(/['"]\/api['"]\s*:/)
  })

  it('leaves the API Lab and API Reference client routes to the SPA', () => {
    const matcher = /^\/api\//
    expect(matcher.test('/api/health')).toBe(true)
    expect(matcher.test('/api/v1/products')).toBe(true)
    expect(matcher.test('/api-lab')).toBe(false)
    expect(matcher.test('/api-reference')).toBe(false)
  })
})
