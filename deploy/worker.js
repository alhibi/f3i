const HTML_ACCEPT = 'text/html'

function isNavigation(request, url) {
  if (request.method !== 'GET') return false
  const accept = request.headers.get('Accept') ?? ''
  if (!accept.includes(HTML_ACCEPT)) return false
  // Paths with a file extension are assets, never app routes.
  return !/\.[a-z0-9]+$/i.test(url.pathname)
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    const response = await env.ASSETS.fetch(request)
    if (response.status !== 404 || !isNavigation(request, url)) return response

    // The app is hash-routed, but a path deep link (for example /verbs) is
    // still a navigation: hand it the document so the client can boot.
    const index = await env.ASSETS.fetch(new URL('/index.html', url))
    if (!index.ok) return response

    const headers = new Headers(index.headers)
    headers.delete('content-length')
    headers.delete('content-encoding')
    headers.set('cache-control', 'public, max-age=0, must-revalidate')
    return new Response(index.body, { status: 200, headers })
  },
}
