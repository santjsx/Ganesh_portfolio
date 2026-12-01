export interface ProjectEndpoint {
  readonly method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  readonly route: string;
  readonly summary: string;
}

export interface ProjectItem {
  readonly slug: 'finance-dashboard' | 'url-shortener';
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
    slug: 'finance-dashboard',
    legacyId: 'finance-backend',
    title: 'Finance Dashboard Backend',
    shortTitle: 'Finance API',
    shortDescription: 'Financial records API with authentication and role-based access.',
    description:
      'REST API for managing financial records with secure authentication and access control.',
    features: [
      'JWT authentication',
      'Role-based authorization',
      'Financial record CRUD operations',
      'Filtering and analytics',
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JWT', 'bcrypt'],
    repoUrl: 'https://github.com/GaneshSeshagiri/finance-backend',
    details: {
      architecture:
        'Requests pass through Express routing and Zod validation into JWT and role-check middleware (viewer, analyst, admin) before running parameterized PostgreSQL queries for financial records and dashboard summaries.',
      endpoints: [
        { method: 'POST', route: '/api/auth/register', summary: 'Registers a user with bcryptjs password hashing' },
        { method: 'POST', route: '/api/auth/login', summary: 'Verifies credentials and issues a 7-day JWT' },
        { method: 'GET', route: '/api/records', summary: 'Filters records by type, category, and date' },
        { method: 'POST', route: '/api/records', summary: 'Creates income or expense records (admin)' },
        { method: 'GET', route: '/api/dashboard/summary', summary: 'Aggregates total income, expenses, and balance' },
      ],
    },
  },
  {
    slug: 'url-shortener',
    legacyId: 'url-shortener',
    title: 'URL Shortener',
    shortTitle: 'URL Shortener',
    shortDescription: 'Short links, redirects, and click analytics.',
    description: 'URL shortening service with redirects and click tracking.',
    features: [
      'Unique short-link generation',
      'Redirect handling',
      'Click tracking and statistics',
    ],
    stack: ['Node.js', 'Express', 'PostgreSQL', 'JavaScript'],
    repoUrl: 'https://github.com/GaneshSeshagiri/url-shortener',
    details: {
      architecture:
        'Submitting a long URL to POST /shorten generates a unique nanoid short code stored in PostgreSQL. Visiting /:shortId looks up the destination URL, increments the click counter, and issues an HTTP redirect.',
      endpoints: [
        { method: 'POST', route: '/shorten', summary: 'Generates a unique short code and saves the URL' },
        { method: 'GET', route: '/:shortId', summary: 'Increments click count and redirects visitor' },
        { method: 'GET', route: '/stats/:shortId', summary: 'Returns URL metadata and tracked click total' },
        { method: 'GET', route: '/all', summary: 'Lists all shortened URLs and click counts' },
        { method: 'DELETE', route: '/delete/:shortId', summary: 'Deletes a stored short-link mapping' },
      ],
    },
  },
] as const;

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((p) => p.slug === slug || p.legacyId === slug);
}
