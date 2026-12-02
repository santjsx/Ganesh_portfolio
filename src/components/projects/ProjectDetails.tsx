import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { ProjectPreview } from './ProjectPreview';

interface ProjectDetailsProps {
  project: ProjectItem;
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <article className="space-y-[var(--space-3)]">
      <div className="flex items-center justify-between gap-[var(--space-2)]">
        <Link to="/projects" className="apple-btn-text">
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="apple-btn apple-btn-secondary apple-btn-compact"
        >
          Source Code
        </a>
      </div>

      <header className="apple-surface p-4 sm:p-[var(--surface-padding)]">
        <h1 className="type-heading text-[var(--text-primary)]">
          {project.title}
        </h1>
        <p className="mt-[var(--space-2)] type-body text-[var(--text-secondary)]">
          {project.description}
        </p>
        <p className="mt-[var(--space-3)] type-secondary text-[var(--text-tertiary)]">
          {project.stack.join(' · ')}
        </p>
      </header>

      <section aria-label="Architecture overview" className="apple-surface p-4 sm:p-[var(--surface-padding)] space-y-[var(--space-3)]">
        <ProjectPreview project={project} />
        <p className="type-body text-[var(--text-secondary)]">
          {project.details.architecture}
        </p>
      </section>

      <div className="apple-group">
        <section className="apple-row p-4 sm:p-[var(--surface-padding)]">
          <h2 className="type-body font-semibold text-[var(--text-primary)]">
            Key features
          </h2>
          <ul className="mt-[var(--space-2)] space-y-[var(--space-2)]">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-[var(--space-2)] type-body text-[var(--text-secondary)]"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-2 shrink-0"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="apple-row p-4 sm:p-[var(--surface-padding)]">
          <h2 className="type-body font-semibold text-[var(--text-primary)]">
            API endpoints
          </h2>
          <ul className="mt-[var(--space-3)] rounded-[12px] bg-[var(--surface-secondary)] border border-[var(--separator)] divide-y divide-[var(--separator)] overflow-hidden">
            {project.details.endpoints.map((ep) => (
              <li key={`${ep.method}-${ep.route}`} className="px-[var(--space-3)] py-[var(--space-2)] flex flex-col gap-0.5">
                <div className="flex items-baseline gap-[var(--space-2)] min-w-0">
                  <span className="font-mono type-secondary font-semibold text-[var(--accent)] shrink-0">
                    {ep.method}
                  </span>
                  <span className="font-mono type-secondary text-[var(--text-primary)] truncate">
                    {ep.route}
                  </span>
                </div>
                <span className="type-secondary text-[var(--text-secondary)]">
                  {ep.summary}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
