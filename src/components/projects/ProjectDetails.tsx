import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { ProjectPreview } from './ProjectPreview';

interface ProjectDetailsProps {
  project: ProjectItem;
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <article className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/projects"
          className="inline-flex items-center gap-1 min-h-[38px] px-1 text-[13.5px] font-medium text-[var(--accent)] hover:opacity-80 transition-opacity"
        >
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

      <header className="apple-surface p-4 sm:p-5">
        <h1 className="text-[clamp(1.5rem,3.5vw,1.75rem)] font-semibold tracking-[-0.025em] leading-tight text-[var(--text-primary)]">
          {project.title}
        </h1>
        <p className="mt-1.5 text-[14.5px] text-[var(--text-secondary)] leading-[1.55]">
          {project.description}
        </p>
        <p className="mt-2.5 text-[12.5px] text-[var(--text-tertiary)]">
          {project.stack.join(', ')}
        </p>
      </header>

      <section aria-label="Architecture overview" className="apple-surface p-4 space-y-3">
        <ProjectPreview project={project} variant="detail" />
        <p className="text-[14px] text-[var(--text-secondary)] leading-[1.55]">
          {project.details.architecture}
        </p>
      </section>

      <div className="apple-group">
        <section className="apple-row p-4">
          <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
            Key features
          </h2>
          <ul className="mt-2 space-y-1.5">
            {project.features.map((feat) => (
              <li
                key={feat}
                className="flex items-start gap-2 text-[13.5px] text-[var(--text-secondary)] leading-snug"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-1.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="apple-row p-4">
          <h2 className="text-[15px] font-semibold text-[var(--text-primary)]">
            API endpoints
          </h2>
          <ul className="mt-2.5 rounded-[12px] bg-[var(--surface-secondary)] border border-[var(--separator)] divide-y divide-[var(--separator)] overflow-hidden">
            {project.details.endpoints.map((ep) => (
              <li key={`${ep.method}-${ep.route}`} className="px-3 py-2 flex flex-col gap-0.5">
                <div className="flex items-baseline gap-2 min-w-0">
                  <span className="font-mono text-[11px] font-semibold text-[var(--accent)] shrink-0">
                    {ep.method}
                  </span>
                  <span className="font-mono text-[12px] text-[var(--text-primary)] truncate">
                    {ep.route}
                  </span>
                </div>
                <span className="text-[12.5px] text-[var(--text-secondary)]">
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
