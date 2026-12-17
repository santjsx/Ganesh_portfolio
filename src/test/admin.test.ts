/// <reference types="node" />
// @vitest-environment node
import { DatabaseSync } from 'node:sqlite';
import { onRequest } from '../../functions/api/[endpoint]';
import { initialContent } from '@/data/content';
import { schema } from '@/data/schema';

const origin = 'https://portfolio.test';
function setup(password: string = crypto.randomUUID()) {
  const db = new DatabaseSync(':memory:');
  const env = {
    ADMIN_PASSWORD: password,
    DB: {
      prepare(query: string) {
        const sql = db.prepare(query);
        function statement(...values: (string | number)[]) {
          return {
            bind: statement,
            async run() {
              return sql.run(...values);
            },
            async first<T>() {
              return (sql.get(...values) as T | undefined) ?? null;
            },
          };
        }
        return statement();
      },
    },
  };
  let cookie = '';
  function request(path: string, method = 'GET', data?: unknown, source = origin) {
    return onRequest({
      env,
      request: new Request(origin + '/api/' + path, {
        method,
        headers: { cookie, origin: source, 'content-type': 'application/json' },
        body: JSON.stringify(data),
      }),
    });
  }
  async function login() {
    const response = await request('session', 'POST', { password });
    expect(response.status).toBe(200);
    const header = response.headers.get('set-cookie')!;
    expect(header).toMatch(/^__Host-gannu=.*HttpOnly.*SameSite=Strict.*Secure/);
    cookie = header.split(';')[0];
  }
  return { env, request, login, close: () => db.close() };
}

it('requires the configured secret and revokes sessions on logout or password rotation', async ({
  onTestFinished,
}) => {
  const { env, request, login, close } = setup();
  onTestFinished(close);
  expect((await request('editor')).status).toBe(401);
  expect((await request('editor', 'PUT', {})).status).toBe(401);
  await login();
  expect((await request('editor', 'PUT', {}, 'https://other.test')).status).toBe(403);
  expect((await request('session', 'DELETE')).status).toBe(200);
  expect((await request('editor')).status).toBe(401);
  await login();
  env.ADMIN_PASSWORD = crypto.randomUUID();
  expect((await request('editor')).status).toBe(401);
  env.ADMIN_PASSWORD = '';
  expect((await request('editor')).status).toBe(503);
});

it('accepts a nine-character secret and refuses shorter configurations', async ({ onTestFinished }) => {
  const password = crypto.randomUUID().slice(0, 9);
  const { env, request, login, close } = setup(password);
  onTestFinished(close);
  await login();
  expect((await request('editor')).status).toBe(200);
  env.ADMIN_PASSWORD = password.slice(1);
  expect((await request('session', 'POST', { password: env.ADMIN_PASSWORD })).status).toBe(503);
});

it('limits failed sign-ins', async ({ onTestFinished }) => {
  const { request, close } = setup();
  onTestFinished(close);
  for (let i = 0; i < 7; i++) {
    expect((await request('session', 'POST', { password: 'wrong' })).status).toBe(
      i < 6 ? 401 : 429,
    );
  }
});

it('publishes optional links, omits hidden content and rejects conflicting updates', async ({
  onTestFinished,
}) => {
  const { request, login, close } = setup();
  onTestFinished(close);
  await login();
  const content = structuredClone(initialContent);
  content.hidden = ['about'];
  content.contacts[0].hidden = true;
  content.projects[0].repoUrl = '';
  content.projects[0].liveUrl = '';
  const put = (revision: number) => request('editor', 'PUT', { content, revision });
  expect((await put(0)).status).toBe(200);
  expect((await put(0)).status).toBe(409);
  expect((await put(1)).status).toBe(200);
  expect((await put(1)).status).toBe(409);
  const site = await (await request('content')).json();
  expect(site.profile.about).toBe('');
  expect(site.contacts).toEqual(content.contacts.slice(1));
  expect((await (await request('editor')).json()).content).toEqual(content);
  content.projects[0].repoUrl = 'javascript:alert(1)';
  expect((await put(2)).status).toBe(422);
  content.projects[0].repoUrl = 'bad url';
  expect(schema.safeParse(content).success).toBe(false);
});
