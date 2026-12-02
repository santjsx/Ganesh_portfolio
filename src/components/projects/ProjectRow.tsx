import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { ProjectIcon } from './ProjectIcon';

interface ProjectRowProps {
  project: ProjectItem;
  variant?: 'compact' | 'detailed';
}

export function ProjectRow({ project, variant = 'detailed' }: ProjectRowProps) {
  if (variant === 'compact') {
    return (
      <Link
        to={`/projects/${project.slug}`}
        className="apple-row apple-row-interactive group flex items-center gap-[var(--space-3)] px-4 py-[var(--space-4)] sm:px-[var(--surface-padding)] min-h-[72px]"
      >
        <ProjectIcon slug={project.slug} />

        <div className="min-w-0 flex-1">
          <h3 className="type-body font-semibold text-[var(--text-primary)]">
            {project.title}
          </h3>
          <p className="mt-[var(--space-1)] type-body text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>
        </div>

        <ChevronRight
          className="w-4 h-4 text-[var(--text-tertiary)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[var(--text-primary)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:translate-x-0.5 transition-[color,transform] duration-150 shrink-0"
          aria-hidden="true"
        />
      </Link>
    );
  }

  return (
    <article className="apple-row p-4 sm:p-[var(--surface-padding)] flex items-start gap-[var(--space-3)] sm:gap-[var(--space-4)]">
      <div className="pt-0.5 shrink-0">
        <ProjectIcon slug={project.slug} />
      </div>

      <div className="min-w-0 flex-1 flex flex-col gap-[var(--space-3)]">
        <div>
          <h2 className="type-body font-semibold text-[var(--text-primary)]">
            {project.title}
          </h2>
          <p className="mt-[var(--space-1)] type-body text-[var(--text-secondary)]">
            {project.shortDescription}
          </p>
          <p className="mt-[var(--space-2)] type-secondary text-[var(--text-tertiary)]">
            {project.stack.join(' · ')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-[var(--space-2)]">
          <Link
            to={`/projects/${project.slug}`}
            className="apple-btn apple-btn-primary apple-btn-compact"
          >
            View Details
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
      </div>
    </article>
  );
}
