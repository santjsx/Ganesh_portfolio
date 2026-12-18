import { onRequest as readApi } from './api/[endpoint]';
import { initialContent } from '../src/data/content';
import type { Portfolio } from '../src/data/schema';

const home = 'https://sganesh.pages.dev/';
const escapeHtml = (value: string) =>
  value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const json = (value: unknown) => JSON.stringify(value).replaceAll('<', '\\u003c');

// Use the same public snapshot for the initial HTML and the interactive page.
export function renderHome(html: string, content: Portfolio) {
  const { profile, contacts, projects } = content;
  const { name, role, headline, about } = profile;
  const title = [name, role].filter(Boolean).join(' | ') || 'Portfolio';
  const description = [
    ([name, role].filter(Boolean).join(', ') || title) + '.',
    headline || about,
    projects[0] && `Explore ${projects[0].title}${projects[0].repoUrl ? ' and its source code' : ''}.`,
  ].filter(Boolean).join(' ');
  const image = name && !profile.photo ? home + 'ganesh-seshagiri.webp' : undefined;
  const sameAs = contacts.filter(c => c.kind === 'link' && /^(github|linkedin)$/i.test(c.label)).map(c => c.value);
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': home + '#website', url: home, name: name || title },
      {
        '@type': name ? 'ProfilePage' : 'WebPage', url: home, name: title,
        isPartOf: { '@id': home + '#website' },
        mainEntity: name ? {
          '@type': 'Person', '@id': home + '#person', name, url: home,
          jobTitle: role || undefined, image, sameAs, knowsAbout: profile.stack,
        } : undefined,
      },
    ],
  };
  const head = `<title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    ${image ? `<meta property="og:image" content="${image}" />
    <meta property="og:image:alt" content="Portrait of ${escapeHtml(name)}" />` : ''}
    <script type="application/ld+json">${json(graph)}</script>`;
  const link = (url: string, label: string) =>
    url ? `<a href="${escapeHtml(url)}">${escapeHtml(label)}</a>` : '';
  const summary = `<main style="max-width:40rem;margin:auto;padding:3rem 1rem">
    <h1>${escapeHtml(name || title)}</h1>
    <p>${escapeHtml(role)}</p><p>${escapeHtml(headline)}</p><p>${escapeHtml(about)}</p>
    <p>${escapeHtml(profile.stack.join(', '))}</p>
    ${projects.map(p => `<h2>${escapeHtml(p.title)}</h2><p>${escapeHtml(p.description)}</p>
      ${link(p.repoUrl, 'Source code')} ${link(p.liveUrl, 'Live demo')}`).join('')}
    <footer>${contacts.map(c => link(c.kind === 'email' ? 'mailto:' + c.value : c.value, c.label)).join(' · ')}</footer>
  </main>`;
  return html
    .replace(/<title>.*?<\/title>\s*<meta name="description"[^>]*>/, () => head)
    .replace('<div id="root"></div>', () =>
      `<script id="portfolio-content" type="application/json">${json(content)}</script><div id="root">${summary}</div>`);
}

type Context = Parameters<typeof readApi>[0] & { next(): Promise<Response> };

export async function onRequestGet(context: Context) {
  const [page, data] = await Promise.all([
    context.next(),
    readApi({ request: new Request(new URL('/api/content', context.request.url)), env: context.env }),
  ]);
  if (page.status !== 200 || !data.ok) return page;
  const content = await data.json() as Portfolio | null;
  const headers = new Headers(page.headers);
  for (const key of ['etag', 'last-modified', 'content-length', 'content-encoding']) headers.delete(key);
  headers.set('Cache-Control', 'no-store');
  return new Response(renderHome(await page.text(), content ?? initialContent), { headers });
}
