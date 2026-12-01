export interface SkillGroup {
  readonly id: 'backend' | 'database' | 'auth' | 'tools';
  readonly label: string;
  readonly value: string;
}

export const PROFILE = {
  name: 'Ganesh Seshagiri',
  initials: 'GS',
  role: 'Junior Backend Developer',
  headline: 'Building reliable backend systems.',
  summary:
    'I build REST APIs and backend applications with Node.js, Express, and PostgreSQL.',
  availability: 'Open to junior backend roles and internships.',
  technologies: ['Node.js', 'Express.js', 'PostgreSQL', 'Git'] as const,
  about: [
    "I'm a junior backend developer focused on building structured APIs, working with relational databases, and understanding how server-side applications work.",
    'I design PostgreSQL schemas, write Express routes and middleware, and verify edge cases and status codes directly with Postman.',
  ] as const,
  infoHighlights: [
    { label: 'Primary focus', value: 'Backend Development' },
    { label: 'Core stack', value: 'Node.js, Express, PostgreSQL' },
    { label: 'Availability', value: 'Open to junior roles and internships' },
  ] as const,
  skillGroups: [
    { id: 'backend', label: 'Backend Development', value: 'Node.js, Express.js, REST APIs' },
    { id: 'database', label: 'Database', value: 'PostgreSQL, SQL, Relational Modeling' },
    { id: 'auth', label: 'Authentication', value: 'JWT, bcrypt, RBAC' },
    { id: 'tools', label: 'Development Tools', value: 'Git, GitHub, Postman' },
  ] satisfies readonly SkillGroup[],
} as const;
