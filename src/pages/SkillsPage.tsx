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
        <h1 className="text-[clamp(1.5rem,3.5vw,1.75rem)] font-semibold tracking-[-0.025em] leading-tight text-[var(--text-primary)]">
          Skills
        </h1>
        <p className="mt-1 text-[14px] text-[var(--text-secondary)]">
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
                className="apple-row px-4 py-3.5 flex flex-col min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between gap-1.5 min-[420px]:gap-4"
              >
                <dt className="flex items-center gap-2.5 text-[14.5px] font-medium text-[var(--text-primary)] shrink-0">
                  <span
                    className={`w-7 h-7 rounded-[8px] flex items-center justify-center shrink-0 ${tintClass}`}
                    aria-hidden="true"
                  >
                    <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                  </span>
                  <span>{group.label}</span>
                </dt>
                <dd className="m-0 pl-9 min-[420px]:pl-0 text-[13.5px] text-[var(--text-secondary)] min-[420px]:text-right">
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
