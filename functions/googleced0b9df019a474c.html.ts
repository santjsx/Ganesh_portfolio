// Pages normally redirects .html files to extensionless URLs.
export function onRequest() {
  return new Response('google-site-verification: googleced0b9df019a474c.html', {
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
