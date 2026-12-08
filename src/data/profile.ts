export interface SkillGroup {
  readonly id: 'languages' | 'databases' | 'security';
  readonly label: string;
  readonly items: readonly string[];
  readonly value: string;
}

export const PROFILE = {
  name: 'Ganesh Seshagiri',
  initials: 'SG',
  role: 'Backend Developer',
  headline: 'Building REST APIs, auth flows, and database-backed services.',
  summary:
    'Backend developer building REST APIs, auth flows, and database backed services. Looking for my first role.',
  availability: 'Looking for my first role.',
  about: [
    'Backend developer building REST APIs, auth flows, and database backed services. Looking for my first role.',
  ] as const,
  infoHighlights: [
    { label: 'Role', value: 'Backend Developer' },
    { label: 'Focus', value: 'REST APIs, auth flows & database backed services' },
  ] as const,
  skillGroups: [
    {
      id: 'languages',
      label: 'Languages & Runtime',
      items: ['JavaScript', 'TypeScript', 'Node.js'],
      value: 'JavaScript, TypeScript, Node.js',
    },
    {
      id: 'databases',
      label: 'Backend & Databases',
      items: ['Backend Development', 'Express', 'PostgreSQL', 'MongoDB'],
      value: 'Backend Development, Express, PostgreSQL, MongoDB',
    },
    {
      id: 'security',
      label: 'Security & Validation',
      items: ['Authentication & Authorization (JWT)', 'Zod'],
      value: 'Authentication & Authorization (JWT), Zod',
    },
  ] satisfies readonly SkillGroup[],
} as const;
