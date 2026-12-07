const HTML_ACCEPT = 'text/html'

function isNavigation(request, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return false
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

    // The app is hash-routed. A path deep link belongs at its hash form, not
    // at a 200 home page: /verb/sein -> /#/verb/sein.
    if (url.pathname !== '/') {
      const target = new URL('/', url)
      target.search = url.search
      target.hash = url.pathname
      return Response.redirect(target.toString(), 302)
    }

    const index = await env.ASSETS.fetch(
      new Request(new URL('/index.html', url), {
        method: 'GET',
        headers: request.headers,
      }),
    )
    if (!index.ok) return response

    const headers = new Headers(index.headers)
    headers.delete('content-length')
    headers.delete('content-encoding')
    headers.set('cache-control', 'public, max-age=0, must-revalidate')
    return new Response(request.method === 'HEAD' ? null : index.body, {
      status: 200,
      headers,
    })
  },
}
