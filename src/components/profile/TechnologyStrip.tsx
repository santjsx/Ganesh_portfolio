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
    <section aria-label="Core Technologies" className="apple-surface px-4 py-3">
      <ul className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {PROFILE.technologies.map((tech) => {
          const Icon = ICONS[tech];
          return (
            <li
              key={tech}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[var(--text-primary)]"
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
