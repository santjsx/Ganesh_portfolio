import { schema, published, type Snapshot } from '../../src/data/schema';

interface Statement {
  bind(...values: (string | number)[]): Statement;
  first<T>(): Promise<T | null>;
  run(): Promise<unknown>;
}
type Env = { DB?: { prepare(sql: string): Statement }; ADMIN_PASSWORD?: string };
type Context = { request: Request; env: Env };
const lifetime = 3600;
const encoder = new TextEncoder();
const json = (body: unknown, status = 200, cookie?: string) =>
  Response.json(body, {
    status,
    headers: {
      'X-Robots-Tag': 'noindex, nofollow, nosnippet',
      'Cache-Control': 'private, no-store',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'",
      ...(cookie ? { 'Set-Cookie': cookie } : {}),
    },
  });
const error = (message: string, status: number) => json({ error: message }, status);

async function keyFor(value: string) {
  return crypto.subtle.importKey(
    'raw',
    await crypto.subtle.digest('SHA-256', encoder.encode(value)),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify'],
  );
}
async function digest(key: CryptoKey, value: string) {
  const bytes = await crypto.subtle.sign('HMAC', key, encoder.encode(value));
  return Array.from(new Uint8Array(bytes), (n) => n.toString(16).padStart(2, '0')).join('');
}

// Bound both chunked uploads and requests with declared lengths.
async function readBody(request: Request, limit: number) {
  if (Number(request.headers.get('content-length')) > limit) return null;
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let text = '';
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    limit -= value.byteLength;
    if (limit < 0) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
  try {
    return JSON.parse(text + decoder.decode());
  } catch {
    return null;
  }
}

async function handle({ request, env }: Context) {
  const url = new URL(request.url);
  const { method } = request;
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  const { DB, ADMIN_PASSWORD } = env;
  const publicRead = method === 'GET' && url.pathname === '/api/content';
  if (!DB) return publicRead ? json(null) : error('Admin database is not configured.', 503);
  if (!local && url.protocol !== 'https:') return error('HTTPS required.', 403);
  if (
    method !== 'GET' &&
    (request.headers.get('origin') !== url.origin ||
      request.headers.get('content-type')?.split(';')[0] !== 'application/json')
  ) {
    return error('Invalid request origin or format.', 403);
  }
  const sql = (query: string, ...args: (number | string)[]) =>
    args.length ? DB.prepare(query).bind(...args) : DB.prepare(query);
  const read = async (): Promise<Snapshot> => {
    const row = await sql('SELECT revision, data FROM portfolio WHERE id=1').first<{
      revision: number;
      data: string;
    }>();
    return row
      ? { revision: row.revision, content: JSON.parse(row.data) }
      : { revision: 0, content: null };
  };
  if (publicRead) {
    let content;
    try {
      ({ content } = await read());
    } catch (err) {
      if (err instanceof Error && err.message.includes('no such table: portfolio'))
        return json(null);
      throw err;
    }
    return json(content ? published(content) : null);
  }
  if (!ADMIN_PASSWORD || ADMIN_PASSWORD.length < 9)
    return error('Set ADMIN_PASSWORD to at least 9 characters and redeploy.', 503);
  const now = Math.floor(Date.now() / 1000);
  const key = await keyFor(ADMIN_PASSWORD);
  const secure = url.protocol === 'https:';
  const name = secure ? '__Host-gannu' : 'local-gannu';
  const cookie = (value: string, age: number) =>
    name +
    '=' +
    value +
    '; HttpOnly; SameSite=Strict; Path=/; Max-Age=' +
    age +
    (secure ? '; Secure' : '');
  const token = request.headers
    .get('cookie')
    ?.split(/;\s*/)
    .find((pair) => pair.startsWith(name + '='))
    ?.slice(name.length + 1);
  const session =
    token && /^[a-f0-9]{64}$/.test(token) ? await digest(key, 'session:' + token) : null;
  const unauthorized = () => error('Sign in to continue.', 401);

  if (url.pathname === '/api/session' && method === 'POST') {
    const body = await readBody(request, 2048);
    if (typeof body?.password !== 'string') return error('Enter your password.', 400);
    const ip = await digest(key, 'ip:' + (request.headers.get('CF-Connecting-IP') || 'local'));
    await sql(
      'CREATE TABLE IF NOT EXISTS attempts (ip TEXT PRIMARY KEY, hits INTEGER, expires INTEGER)',
    ).run();
    await sql('DELETE FROM attempts WHERE expires<=?', now).run();
    const count = await sql(
      'INSERT INTO attempts VALUES(?,1,?) ON CONFLICT(ip) DO UPDATE SET hits=hits+1 RETURNING hits',
      ip,
      now + 600,
    ).first<{ hits: number }>();
    if (!count || count.hits > 6)
      return error('Too many sign-in attempts. Try again in 10 minutes.', 429);
    const challenge = crypto.getRandomValues(new Uint8Array(32));
    const proof = await crypto.subtle.sign('HMAC', key, challenge);
    if (
      !body.password ||
      body.password.length > 512 ||
      !(await crypto.subtle.verify('HMAC', await keyFor(body.password), proof, challenge))
    )
      return error('Incorrect password.', 401);
    await sql('DELETE FROM attempts WHERE ip=?', ip).run();
    await sql(
      'CREATE TABLE IF NOT EXISTS sessions (hash TEXT PRIMARY KEY, expires INTEGER NOT NULL)',
    ).run();
    await sql('DELETE FROM sessions WHERE expires<=? OR hash=?', now, session || '').run();
    const fresh = await digest(key, crypto.randomUUID());
    await sql(
      'INSERT INTO sessions VALUES (?,?)',
      await digest(key, 'session:' + fresh),
      now + lifetime,
    ).run();
    return json({ expires: now + lifetime }, 200, cookie(fresh, lifetime));
  }
  if (!session) return unauthorized();
  const valid = await sql(
    'SELECT expires FROM sessions WHERE hash=? AND expires>?',
    session,
    now,
  ).first<{ expires: number }>();
  if (!valid) return unauthorized();
  if (url.pathname === '/api/session' && method === 'DELETE') {
    await sql('DELETE FROM sessions WHERE hash=?', session).run();
    return json({ ok: true }, 200, cookie('', 0));
  }
  if (url.pathname !== '/api/editor') return error('Unknown endpoint.', 404);
  await sql(
    'CREATE TABLE IF NOT EXISTS portfolio (id INTEGER PRIMARY KEY, revision INTEGER NOT NULL, data TEXT NOT NULL)',
  ).run();
  if (method === 'GET') return json({ ...(await read()), expires: valid.expires });
  if (method !== 'PUT') return error('Method not allowed.', 405);
  const input = await readBody(request, 700000);
  if (!Number.isSafeInteger(input?.revision) || input.revision < 0)
    return error('Invalid or oversized update.', 400);
  const parsed = schema.safeParse(input.content);
  if (!parsed.success) return error('Check the fields before publishing.', 422);
  const data = JSON.stringify(parsed.data);
  const updated =
    input.revision === 0
      ? await sql(
          'INSERT INTO portfolio VALUES(1,1,?) ON CONFLICT DO NOTHING RETURNING revision',
          data,
        ).first()
      : await sql(
          'UPDATE portfolio SET revision=revision+1,data=? WHERE id=1 AND revision=? RETURNING revision',
          data,
          input.revision,
        ).first();
  return updated
    ? json(updated)
    : error('Another session published changes. Reload before editing again.', 409);
}

export async function onRequest(context: Context) {
  try {
    return await handle(context);
  } catch {
    return error('Storage unavailable. Please try again.', 503);
  }
}
