export interface ProjectItem {
  readonly slug: 'fullstack-ledger';
  readonly legacyId: string;
  readonly title: string;
  readonly shortTitle: string;
  readonly shortDescription: string;
  readonly description: string;
  readonly features: readonly string[];
  readonly stack: readonly string[];
  readonly repoUrl: string;
  readonly liveUrl: string;
  readonly details: {
    readonly architecture: string;
  };
}

export const PROJECTS: readonly ProjectItem[] = [
  {
    slug: 'fullstack-ledger',
    legacyId: 'fullstack_ledger',
    title: 'Fullstack Ledger',
    shortTitle: 'Fullstack Ledger',
    shortDescription:
      'Banking and transaction ledger app with atomic money transfers, live debit/credit balance calculation, idempotent transactions, and JWT auth.',
    description:
      'Banking and transaction ledger app with atomic money transfers, live debit/credit balance calculation, idempotent transactions, and JWT auth.',
    features: [
      'Atomic money transfers',
      'Live debit/credit balance calculation',
      'Idempotent transactions',
      'JWT authentication & authorization',
    ],
    stack: ['Node.js', 'Express', 'MongoDB', 'JWT', 'Next.js'],
    repoUrl: 'https://github.com/Ganesh-Seshagiri/Fullstack_ledger',
    liveUrl: 'https://backend-ledger-web.onrender.com/login',
    details: {
      architecture:
        'Built with a Next.js client communicating with an Express and Node.js REST API backed by MongoDB. Protected routes verify JWT authentication, enforce idempotent transaction keys to prevent duplicate transfers, execute atomic debit and credit ledger updates, and compute live balances directly from ledger entries.',
    },
  },
] as const;

export function getProjectBySlug(slug: string | undefined): ProjectItem | undefined {
  if (!slug) return undefined;
  const normalized = slug.toLowerCase();
  return PROJECTS.find(
    (p) => p.slug === normalized || p.legacyId === normalized,
  );
}
