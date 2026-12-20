// Prevent the SPA fallback from serving the portfolio at retired URLs.
export function onRequest() {
  return new Response(null, { status: 410, headers: { 'X-Robots-Tag': 'noindex' } });
}
