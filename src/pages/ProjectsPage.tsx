import { useEffect } from 'react';
import { LINKS } from '@/data/links';
import { PROJECTS } from '@/data/projects';
import { ProjectRow } from '@/components/projects/ProjectRow';

export function ProjectsPage() {
  useEffect(() => {
    document.title = 'Projects — Ganesh Seshagiri';
  }, []);

  return (
    <>
      <header className="apple-surface p-4 sm:p-[var(--surface-padding)] flex flex-wrap items-end justify-between gap-[var(--space-3)]">
        <div>
          <h1 className="type-heading text-[var(--text-primary)]">
            Projects
          </h1>
          <p className="mt-[var(--space-1)] type-body text-[var(--text-secondary)]">
            Backend systems built with Node.js, TypeScript, Express, PostgreSQL, and Redis.
          </p>
        </div>

        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="apple-btn apple-btn-secondary apple-btn-compact"
        >
          GitHub
        </a>
      </header>

      <section aria-label="Backend Projects" className="apple-group">
        {PROJECTS.map((project) => (
          <ProjectRow key={project.slug} project={project} variant="detailed" />
        ))}
      </section>
    </>
  );
}
