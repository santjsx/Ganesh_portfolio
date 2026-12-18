import { onRequest as readApi } from './api/[endpoint]';
import { initialContent } from '../src/data/content';
import type { Portfolio } from '../src/data/schema';

const home = 'https://sganesh.pages.dev/';
const line = (value: string) => value.replace(/\s+/g, ' ').trim();
const link = (label: string, url: string) =>
  `- [${line(label).replace(/[\\[\]]/g, '\\$&')}](<${new URL(url).href}>)`;

export function renderLlms({ profile, projects, contacts }: Portfolio) {
  const { name, role, headline, about, stack } = profile;
  const blocks = [`# ${line(name || 'Portfolio')}`];
  const summary = [role, headline].filter(Boolean).map(line).join('. ');
  if (summary) blocks.push(`> ${summary}`);
  if (about) blocks.push(line(about));
  if (stack.length) blocks.push(`Technologies and skills: ${stack.map(line).join(', ')}.`);

  blocks.push('## Portfolio and profiles', [
    link(name ? `${name}’s portfolio` : 'Portfolio', home),
    ...contacts.filter(c => c.kind === 'link').map(c => link(c.label, c.value)),
  ].join('\n'));

  if (projects.length) {
    blocks.push('## Projects', projects.map(p => {
      const project = link(p.title, p.repoUrl || p.liveUrl || home + '#projects');
      return `${project}: ${line(p.description)}`;
    }).join('\n'));
  }
  return blocks.join('\n\n') + '\n';
}

export async function onRequest({ request, env }: Parameters<typeof readApi>[0]) {
  const data = await readApi({ request: new Request(new URL('/api/content', request.url)), env });
  if (!data.ok) return data;
  const content = await data.json() as Portfolio | null;
  return new Response(renderLlms(content ?? initialContent), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      Link: `<${home}>; rel="canonical"`,
    },
  });
}
