export interface ProjectEndpoint {
  readonly method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  readonly route: string;
  readonly summary: string;
}

export interface ProjectItem {
  readonly slug: 'hookrelay-lite';
  readonly legacyId: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly shortDescription: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly stack: readonly string[];
  readonly repoUrl: string;
  readonly details: {
    readonly architecture: string;
    readonly endpoints: readonly ProjectEndpoint[];
  };
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    slug: 'hookrelay-lite',
    legacyId: 'hookrelay',
    title: 'HookRelay Lite',
    shortTitle: 'HookRelay',
    shortDescription:
      'Asynchronous webhook delivery service with BullMQ retries, HMAC signing, and SSRF protection.',
    description:
      'Webhook delivery service built with Node.js, TypeScript, Express, PostgreSQL (Prisma), and Redis (BullMQ) for durable event ingestion, signed delivery, and manual replay.',
    features: [
      'Idempotent event ingestion with transactional Postgres + BullMQ fan-out',
      'Exponential-backoff retry worker with per-attempt logs and auto-disabling',
      'HMAC-SHA256 payload signing (X-Webhook-Signature) and secret rotation',
      'DNS-resolved SSRF protection and SHA-256 hashed API keys',
    ],
    stack: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Redis', 'BullMQ'],
    repoUrl: 'https://github.com/Ganesh-Seshagiri/hookrelay-lite',
    details: {
      architecture:
        'Events sent to POST /v1/events (authenticated with a SHA-256 hashed hr_live_ API key and optional Idempotency-Key) are persisted with PENDING delivery rows in one PostgreSQL transaction before jobs are enqueued in BullMQ on Redis and 202 Accepted is returned. A separate worker process validates endpoints against SSRF, signs payloads with HMAC-SHA256, dispatches HTTP POST requests with redirects disabled, logs each DeliveryAttempt, and retries failures with exponential backoff.',
      endpoints: [
        { method: 'POST', route: '/v1/auth/register', summary: 'Registers a developer account with bcrypt password hashing' },
        { method: 'POST', route: '/v1/auth/login', summary: 'Verifies credentials and issues a 1-hour JWT' },
        { method: 'POST', route: '/v1/api-keys', summary: 'Generates a SHA-256 hashed hr_live_ API key (shown once)' },
        { method: 'POST', route: '/v1/endpoints', summary: 'Registers an SSRF-validated webhook URL and event subscriptions' },
        { method: 'POST', route: '/v1/endpoints/:id/rotate-secret', summary: 'Rotates the endpoint whsec_ HMAC signing secret' },
        { method: 'POST', route: '/v1/events', summary: 'Ingests events idempotently, creates deliveries, and enqueues BullMQ jobs (202)' },
        { method: 'GET', route: '/v1/deliveries/:id', summary: 'Inspects delivery status and ordered DeliveryAttempt logs' },
        { method: 'POST', route: '/v1/deliveries/:id/replay', summary: 'Resets a failed delivery to PENDING and re-enqueues it' },
      ],
    },
  },
] as const;

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((p) => p.slug === slug || p.legacyId === slug);
}
