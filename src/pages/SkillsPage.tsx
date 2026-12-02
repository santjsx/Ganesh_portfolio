import { useEffect } from 'react';
import { Database, Server, ShieldCheck, Terminal } from 'lucide-react';
import { PROFILE, type SkillGroup } from '@/data/profile';

const SKILL_ICON_META: Record<
  SkillGroup['id'],
  { Icon: typeof Server; tintClass: string }
> = {
  backend: {
    Icon: Server,
    tintClass: 'bg-[#007AFF]/12 text-[var(--accent)]',
  },
  database: {
    Icon: Database,
    tintClass: 'bg-[#34C759]/14 text-[var(--success)]',
  },
  auth: {
    Icon: ShieldCheck,
    tintClass: 'bg-[#5856D6]/14 text-[#5856D6] dark:text-[#8E8CF8]',
  },
  tools: {
    Icon: Terminal,
    tintClass: 'bg-[var(--surface-secondary)] text-[var(--text-primary)] border border-[var(--separator)]',
  },
};

export function SkillsPage() {
  useEffect(() => {
    document.title = 'Skills — Ganesh Seshagiri';
  }, []);

  return (
    <>
      <header className="apple-surface p-4 sm:p-[var(--surface-padding)]">
        <h1 className="type-heading text-[var(--text-primary)]">
          Skills
        </h1>
        <p className="mt-[var(--space-1)] type-body text-[var(--text-secondary)]">
          Core backend technologies and tools used across projects.
        </p>
      </header>

      <section aria-label="Technical Capabilities">
        <dl className="apple-group m-0">
          {PROFILE.skillGroups.map((group) => {
            const { Icon, tintClass } = SKILL_ICON_META[group.id];
            return (
              <div
                key={group.id}
                className="apple-row px-4 py-[var(--space-3)] sm:px-[var(--surface-padding)] flex flex-col min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between gap-[var(--space-1)] min-[420px]:gap-[var(--space-4)]"
              >
                <dt className="flex items-center gap-[var(--space-2)] type-body font-medium text-[var(--text-primary)] shrink-0">
                  <span
                    className={`w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0 ${tintClass}`}
                    aria-hidden="true"
                  >
                    <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                  </span>
                  <span>{group.label}</span>
                </dt>
                <dd className="m-0 pl-9 min-[420px]:pl-0 type-body text-[var(--text-secondary)] min-[420px]:text-right">
                  {group.value}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>
    </>
  );
}
