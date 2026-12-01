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
        className="apple-row apple-row-interactive group flex items-center gap-3.5 px-4 py-3.5 min-h-[72px] hover:bg-[var(--surface-hover)]"
      >
        <ProjectIcon slug={project.slug} />

        <div className="min-w-0 flex-1">
          <h3 className="text-[15.5px] font-semibold tracking-tight text-[var(--text-primary)] leading-snug">
            {project.title}
          </h3>
          <p className="mt-0.5 text-[13.5px] text-[var(--text-secondary)] leading-[1.45]">
            {project.shortDescription}
          </p>
        </div>

        <ChevronRight
          className="w-4 h-4 text-[var(--text-tertiary)] group-hover:text-[var(--text-primary)] group-hover:translate-x-0.5 transition-all shrink-0"
          aria-hidden="true"
        />
      </Link>
    );
  }

  return (
    <article className="apple-row p-4 flex items-start gap-3.5 sm:gap-4">
      <div className="pt-0.5 shrink-0">
        <ProjectIcon slug={project.slug} />
      </div>

      <div className="min-w-0 flex-1 flex flex-col justify-between gap-3">
        <div>
          <h2 className="text-[16.5px] font-semibold tracking-tight text-[var(--text-primary)] leading-snug">
            {project.title}
          </h2>
          <p className="mt-1 text-[14px] text-[var(--text-secondary)] leading-[1.5]">
            {project.description}
          </p>

          <ul className="mt-2.5 space-y-1">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2 text-[13px] text-[var(--text-primary)] leading-snug"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>

          <p className="mt-2.5 text-[12px] text-[var(--text-tertiary)]">
            {project.stack.join(', ')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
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
