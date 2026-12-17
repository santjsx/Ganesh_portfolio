export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export async function api<T>(
  route: 'session' | 'editor',
  method = 'GET',
  data?: unknown,
): Promise<T> {
  const response = await fetch('/api/' + route, {
    method,
    credentials: 'same-origin',
    cache: 'no-store',
    headers: { 'Content-Type': 'application/json' },
    body: data ? JSON.stringify(data) : undefined,
    signal: AbortSignal.timeout(18000),
  });
  if (!response.headers.get('content-type')?.includes('application/json'))
    throw new Error('Admin service unavailable. Start the full site with npm run dev.');
  const result = await response.json();
  if (!response.ok) throw new ApiError(result.error || 'Request failed.', response.status);
  return result;
}

export function message(error: unknown) {
  return error instanceof Error ? error.message : 'Unable to connect. Try again.';
}
