/// <reference types="node" />
import { readFileSync } from 'node:fs';
import { renderHome } from '../../functions';
import { onRequest } from '../../functions/googleced0b9df019a474c.html';
import { initialContent } from '@/data/content';
import { published } from '@/data/schema';
import { onRequest as getLlms, renderLlms } from '../../functions/llms.txt';

const template = readFileSync('index.html', 'utf8');

it('advertises the canonical homepage through robots.txt and the sitemap', () => {
  const robots = readFileSync('public/robots.txt', 'utf8');
  expect(robots).toContain('Sitemap: https://sganesh.pages.dev/sitemap.xml');
  const xml = new DOMParser().parseFromString(readFileSync('public/sitemap.xml', 'utf8'), 'application/xml');
  const urls = [...xml.querySelectorAll('loc')].map(loc => loc.textContent);
  expect(urls).toEqual(['https://sganesh.pages.dev/']);
  expect(readFileSync('public/sitemap.txt', 'utf8').trim().split(/\r?\n/)).toEqual(urls);
});

it('returns a plain-text public profile for AI tools without duplicating the email', async () => {
  const response = await getLlms({ request: new Request('https://sganesh.pages.dev/llms.txt'), env: {} });
  expect(response.headers.get('content-type')).toContain('text/plain');
  const text = await response.text();
  expect(text).toMatch(/^# Ganesh Seshagiri/);
  expect(text).toContain(initialContent.projects[0].repoUrl);
  expect(text).not.toContain('@gmail.com');
  const hidden = renderLlms(published({ ...initialContent, hidden: ['projects', 'contact', 'about'] }));
  expect(hidden).not.toMatch(/Fullstack Ledger|github\.com|linkedin\.com/i);
});

it('serves the uploaded verification file without a redirect', async () => {
  const response = onRequest();
  expect(response.status).toBe(200);
  expect(await response.text()).toBe(readFileSync('public/googleced0b9df019a474c.html', 'utf8'));
});

it('includes the public profile and projects before JavaScript runs', () => {
  const html = renderHome(template, initialContent);
  const doc = new DOMParser().parseFromString(html, 'text/html');
  expect(doc.title).toBe('Ganesh Seshagiri | Backend Developer');
  expect(doc.querySelector('h1')?.textContent).toBe(initialContent.profile.name);
  expect(doc.querySelector('h2')?.textContent).toBe(initialContent.projects[0].title);
  const graph = JSON.parse(doc.querySelector('[type="application/ld+json"]')!.textContent!);
  expect(graph['@graph'][1].mainEntity.name).toBe(initialContent.profile.name);
  expect(JSON.parse(doc.getElementById('portfolio-content')!.textContent!)).toEqual(initialContent);
});

it('escapes studio values and excludes hidden content from the homepage', () => {
  const content = published({ ...initialContent, hidden: ['projects', 'contact', 'about'] });
  content.profile.name = '</script><script>oops()</script>$&';
  const html = renderHome(template, content);
  expect(html).not.toContain('Fullstack Ledger');
  expect(html).not.toContain('github.com');
  expect(html).not.toContain('<script>oops()');
  const doc = new DOMParser().parseFromString(html, 'text/html');
  expect(doc.querySelector('h1')?.textContent).toBe(content.profile.name);
});
