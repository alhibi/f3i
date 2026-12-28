const HTML_ACCEPT = 'text/html'

/**
 * Hashed Vite output never changes under the same name, so it is the one place
 * where a year-long immutable cache is safe. The shell, the manifest and the
 * service worker must stay revalidated or a deploy would never be picked up.
 */
const IMMUTABLE = /^\/assets\/[^/]+-[A-Za-z0-9_-]{8,}\.[a-z0-9]+$/
const REVALIDATE = new Set(['/', '/index.html', '/sw.js', '/manifest.webmanifest'])
const WEEK = /\.(?:woff2|png|svg|ico|webp|jpg)$/

const SECURITY_HEADERS = {
  // Two inline bootstrap scripts (intro gating and the update reload) cannot be
  // hashed without a build step, so inline script stays allowed; everything
  // else is same-origin. Cloudflare may append its insights beacon.
  'content-security-policy': [
    "default-src 'self'",
    "base-uri 'none'",
    "object-src 'none'",
    "form-action 'none'",
    "frame-ancestors 'none'",
    "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    // The Today card reads Open-Meteo straight from the browser.
    "connect-src 'self' https://api.open-meteo.com https://cloudflareinsights.com",
    "media-src 'self'",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    'upgrade-insecure-requests',
  ].join('; '),
  'cross-origin-opener-policy': 'same-origin',
  'permissions-policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), serial=()',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'DENY',
}

function isNavigation(request, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false
  const accept = request.headers.get('Accept') ?? ''
  if (!accept.includes(HTML_ACCEPT)) return false
  // Paths with a file extension are assets, never app routes.
  return !/\.[a-z0-9]+$/i.test(url.pathname)
}

function cachePolicy(url) {
  if (IMMUTABLE.test(url.pathname)) {
    return 'public, max-age=31536000, immutable'
  }
  if (REVALIDATE.has(url.pathname)) return 'public, max-age=0, must-revalidate'
  if (WEEK.test(url.pathname)) return 'public, max-age=604800'
  return null
}

/**
 * Re-wrap the asset response only when a header actually changes. The body is
 * passed through untouched, so content-encoding stays valid; content-length is
 * dropped because the stream is now framed by the edge.
 */
function withHeaders(response, request, url) {
  const cache = response.ok ? cachePolicy(url) : null
  const headers = new Headers(response.headers)
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(name, value)
  }
  if (cache) headers.set('cache-control', cache)
  if (request.method === 'HEAD') headers.delete('content-length')
  return new Response(request.method === 'HEAD' ? null : response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  })
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const response = await env.ASSETS.fetch(request)
    if (response.status !== 404 || !isNavigation(request, url)) {
      return withHeaders(response, request, url)
    }

    // The hash-routed shell canonicalizes path links itself, which keeps the
    // client hash (never sent to the server) intact. The edge only boots it.
    const index = await env.ASSETS.fetch(
      new Request(new URL('/index.html', url), {
        method: 'GET',
        headers: request.headers,
      }),
    )
    if (!index.ok) return withHeaders(response, request, url)

    const headers = new Headers(index.headers)
    headers.delete('content-length')
    headers.delete('content-encoding')
    headers.set('cache-control', 'public, max-age=0, must-revalidate')
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      headers.set(name, value)
    }
    return new Response(request.method === 'HEAD' ? null : index.body, {
      status: 200,
      headers,
    })
  },
}
