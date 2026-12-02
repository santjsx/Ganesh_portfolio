import { Database, GitBranch, Layers, Server } from 'lucide-react';
import { PROFILE } from '@/data/profile';

const ICONS = {
  'Node.js': Server,
  'Express.js': Layers,
  PostgreSQL: Database,
  Git: GitBranch,
} as const;

export function TechnologyStrip() {
  return (
    <section aria-label="Core Technologies" className="apple-surface px-4 py-[var(--space-3)] sm:px-[var(--surface-padding)]">
      <ul className="grid grid-cols-2 min-[440px]:flex min-[440px]:items-center min-[440px]:justify-between gap-x-[var(--space-4)] gap-y-[var(--space-2)]">
        {PROFILE.technologies.map((tech) => {
          const Icon = ICONS[tech];
          return (
            <li
              key={tech}
              className="inline-flex items-center gap-[var(--space-2)] type-body font-medium text-[var(--text-primary)]"
            >
              <Icon
                className="w-3.5 h-3.5 text-[var(--text-tertiary)] shrink-0"
                strokeWidth={1.85}
                aria-hidden="true"
              />
              <span>{tech}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
