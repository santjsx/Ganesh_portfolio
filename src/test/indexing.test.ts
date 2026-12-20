/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { onRequest as api } from '../../functions/api/[endpoint]';
import { onRequest as xml } from '../../functions/sitemap.xml';
import { onRequest as text } from '../../functions/sitemap.txt';
import { onRequest as profile } from '../../functions/llms.txt';

it('allows crawlers to discover the site-wide noindex directive', () => {
  const html = readFileSync('index.html', 'utf8');
  const doc = new DOMParser().parseFromString(html, 'text/html');
  expect(doc.querySelector('meta[name="robots"]')?.getAttribute('content')).toContain('noindex');
  expect(html).not.toMatch(/canonical|application\/ld\+json|property="og:|twitter:card/);
  expect(readFileSync('public/robots.txt', 'utf8')).not.toMatch(/sitemap|disallow/i);
  expect(readFileSync('public/_headers', 'utf8')).toMatch(/^\/\*\s+X-Robots-Tag: noindex/);
});

it('keeps the public content endpoint out of search results', async () => {
  const response = await api({ request: new Request('https://example.org/api/content'), env: {} });
  expect(response.headers.get('X-Robots-Tag')).toContain('noindex');
});

it('retires the sitemap and profile feeds', () => {
  for (const handler of [xml, text, profile]) expect(handler().status).toBe(410);
});
