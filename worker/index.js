/**
 * Serves the invitation page and writes the site's own address into the
 * WhatsApp / Facebook link-preview tags (they need full https:// links).
 * Works on any address — workers.dev, preview links or a custom domain.
 */
export default {
  async fetch(request, env) {
    const response = await env.ASSETS.fetch(request);
    const type = response.headers.get('content-type') || '';
    if (!type.includes('text/html')) return response;

    const origin = new URL(request.url).origin;
    const html = (await response.text()).replaceAll('__SITE_ORIGIN__', origin);
    const headers = new Headers(response.headers);
    headers.delete('content-length');
    return new Response(html, { status: response.status, headers });
  },
};
