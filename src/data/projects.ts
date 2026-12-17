export interface ProjectItem {
  readonly slug: string;
  readonly title: string;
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
    title: 'Fullstack Ledger',
    description:
      'A banking app that calculates balances from ledger entries and prevents duplicate transfers when a request is retried.',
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
