/**
 * Deployment drift gate. The browser weather fetch needs its origin in the
 * production CSP, and a missing origin only shows up after a deploy. Read the
 * API origin from src/lib/weather.ts, run the worker's request path with a stub
 * ASSETS binding to get the headers it really sends, and require the same CSP
 * in public/_headers.
 */
import { readFileSync } from 'node:fs'

let problems = 0
const fail = (message: string) => {
  problems += 1
  console.error('✗', message)
}

const weather = readFileSync('src/lib/weather.ts', 'utf8')
const apiUrl = /const API_URL = '([^']+)'/.exec(weather)?.[1]
let origin = ''
if (!apiUrl) {
  fail('src/lib/weather.ts has no API_URL constant to guard')
} else {
  try {
    origin = new URL(apiUrl).origin
  } catch {
    fail(`src/lib/weather.ts API_URL is not a valid URL: ${apiUrl}`)
  }
}
if (origin && !origin.startsWith('https://')) {
  fail(`weather API origin must use https: ${origin}`)
}

function connectSources(csp: string): string[] {
  for (const part of csp.split(';')) {
    const [name, ...values] = part.trim().split(/\s+/)
    if (name?.toLowerCase() === 'connect-src') return values
  }
  return []
}

type WorkerFetch = (
  request: Request,
  env: { ASSETS: { fetch: (request: Request) => Promise<Response> } },
) => Promise<Response>

const worker = (
  (await import('../deploy/worker.js')) as { default: { fetch: WorkerFetch } }
).default
const response = await worker.fetch(new Request('https://k3.freebuff.site/'), {
  ASSETS: {
    fetch: async () =>
      new Response('<!doctype html>', {
        status: 200,
        headers: { 'content-type': 'text/html' },
      }),
  },
})
const workerCsp = response.headers.get('content-security-policy') ?? ''
if (!workerCsp) fail('deploy/worker.js sends no Content-Security-Policy header')
if (origin && !connectSources(workerCsp).includes(origin)) {
  fail(`deploy/worker.js connect-src does not allow ${origin}`)
}

const headersFile = readFileSync('public/_headers', 'utf8')
const staticCsp =
  /^\s*Content-Security-Policy:\s*(.+?)\s*$/im.exec(headersFile)?.[1] ?? ''
if (!staticCsp) fail('public/_headers has no Content-Security-Policy line')
if (origin && !connectSources(staticCsp).includes(origin)) {
  fail(`public/_headers connect-src does not allow ${origin}`)
}

const normalise = (csp: string) => csp.replace(/\s+/g, ' ').trim()
if (workerCsp && staticCsp && normalise(workerCsp) !== normalise(staticCsp)) {
  fail('deploy/worker.js and public/_headers send different CSP strings')
}

if (problems > 0) {
  console.error(`\n${problems} deployment CSP problem(s)`)
  process.exit(1)
}
console.log(
  `deploy CSP gate passed: connect-src allows ${origin}; worker and public/_headers agree`,
)
