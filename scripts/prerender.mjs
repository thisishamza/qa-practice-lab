// Prerender key public routes to static HTML in dist/ for crawler/AI visibility.
// Serves the built app locally, renders each route in headless Chromium, and
// writes the resulting HTML next to the built assets.

import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
// Playwright is not a project dependency (it is a large dev-only tool). Load it
// from the project when installed, else from PLAYWRIGHT_PATH. Run with:
//   npm run prerender
// Optional: CHROMIUM_EXECUTABLE_PATH overrides the browser binary.
async function loadPlaywright() {
  const candidates = [
    'playwright',
    process.env.PLAYWRIGHT_PATH,
    process.env.PLAYWRIGHT_PATH ? path.join(process.env.PLAYWRIGHT_PATH, 'index.js') : null,
  ].filter(Boolean)
  for (const candidate of candidates) {
    try {
      const mod = await import(candidate)
      return mod.default ?? mod
    } catch {
      // try the next candidate
    }
  }
  throw new Error(
    'Playwright is not installed. Install it (npm i -D playwright && npx playwright install chromium) ' +
      'or set PLAYWRIGHT_PATH to the playwright package entry file, then run npm run prerender.',
  )
}

const distDir = path.resolve(process.cwd(), 'dist')
const routes = [
  { route: '/', output: 'index.html' },
  { route: '/login', output: 'login.html' },
  { route: '/shop', output: 'shop.html' },
  { route: '/about', output: 'about.html' },
  { route: '/guides', output: 'guides.html' },
  { route: '/tracks', output: 'tracks.html' },
  { route: '/scenarios', output: 'scenarios.html' },
  { route: '/progress', output: 'progress.html' },
  { route: '/practice', output: 'practice.html' },
  { route: '/api-reference', output: 'api-reference.html' },
  { route: '/api-lab', output: 'api-lab.html' },
  { route: '/guides/glossary', output: 'guides/glossary.html' },
  { route: '/database', output: 'database.html' },
  { route: '/contract', output: 'contract.html' },
  { route: '/contract/validate', output: 'contract/validate.html' },
  { route: '/contract/compare', output: 'contract/compare.html' },
  { route: '/contract/consumer', output: 'contract/consumer.html' },
  { route: '/performance', output: 'performance.html' },
  { route: '/security', output: 'security.html' },
  { route: '/microservices', output: 'microservices.html' },
]

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
}

function startServer() {
  const server = http.createServer((req, res) => {
    let urlPath = req.url.split('?')[0]
    if (urlPath.length > 1 && urlPath.endsWith('/')) urlPath = urlPath.slice(0, -1)
    const filePath = path.normalize(path.join(distDir, urlPath))
    if (!filePath.startsWith(distDir)) {
      res.writeHead(403).end('forbidden')
      return
    }
    const candidates = [filePath, path.join(filePath, 'index.html')]
    for (const candidate of candidates) {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        res.writeHead(200, { 'content-type': MIME[path.extname(candidate)] ?? 'application/octet-stream' })
        fs.createReadStream(candidate).pipe(res)
        return
      }
    }
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' })
    fs.createReadStream(path.join(distDir, 'index.html')).pipe(res)
  })
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve(server))
  })
}

const pw = await loadPlaywright()

// Resolve the Chromium binary: explicit env var, Playwright's own default,
// then any cached chromium-* build under the Playwright browsers directory
// (the npx Playwright version can differ from the cached browser build).
function chromiumCandidates() {
  const candidates = []
  if (process.env.CHROMIUM_EXECUTABLE_PATH) candidates.push(process.env.CHROMIUM_EXECUTABLE_PATH)
  const cacheDir =
    process.env.PLAYWRIGHT_BROWSERS_PATH ??
    path.join(process.env.HOME ?? process.env.USERPROFILE ?? '', '.cache', 'ms-playwright')
  try {
    const versions = fs
      .readdirSync(cacheDir)
      .filter((name) => /^chromium-\d+$/.test(name))
      .sort((a, b) => Number(b.split('-')[1]) - Number(a.split('-')[1]))
    for (const version of versions) {
      candidates.push(path.join(cacheDir, version, 'chrome-linux64', 'chrome'))
    }
  } catch {
    // no cache directory — keep the default resolution
  }
  return candidates
}

async function launchBrowser() {
  try {
    return await pw.chromium.launch()
  } catch (error) {
    for (const executablePath of chromiumCandidates()) {
      if (!fs.existsSync(executablePath)) continue
      try {
        return await pw.chromium.launch({ executablePath })
      } catch {
        // try the next cached build
      }
    }
    throw error
  }
}

const browser = await launchBrowser()
const server = await startServer()
const port = server.address().port
const results = []

try {
  for (const { route, output } of routes) {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    try {
      await page.goto(`http://127.0.0.1:${port}${route}`, { waitUntil: 'load', timeout: 30000 })
      await page.waitForTimeout(1800)
      const html = await page.content()
      const outputPath = path.join(distDir, output)
      fs.mkdirSync(path.dirname(outputPath), { recursive: true })
      fs.writeFileSync(outputPath, html)
      results.push({ route, output, bytes: html.length, hasDoctype: /<!doctype/i.test(html) })
    } finally {
      await page.close()
    }
  }
} finally {
  await browser.close()
  await new Promise((resolve) => server.close(resolve))
}

console.log(JSON.stringify(results, null, 2))
