import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { GitHubLogo, TechLogoImg } from '@/components/icons/BrandIcons';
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
        className="ed-card-silver flex items-center gap-3.5 !p-4 transition-transform duration-200 hover:-translate-y-0.5"
      >
        <ProjectIcon slug={project.slug} />

        <div className="min-w-0 flex-1">
          <h3 className="text-[1rem] font-semibold tracking-tight text-[var(--silver-ink)] leading-snug">
            {project.title}
          </h3>
          <p className="mt-0.5 text-[0.84rem] text-[var(--silver-quiet)] leading-[1.45]">
            {project.shortDescription}
          </p>
        </div>

        <ChevronRight className="w-4 h-4 text-[var(--silver-quiet)] shrink-0" aria-hidden="true" />
      </Link>
    );
  }

  return (
    <article className="ed-work-card">
      <div className="ed-work-grid">
        <div>
          <h2 className="ed-display-title">
            {project.title}
          </h2>
          <p className="mt-3 text-[0.9rem] leading-[1.62] text-white/75 max-w-[46ch]">
            {project.description}
          </p>

          <div className="stack-pills mt-5">
            {project.stack.map((tech) => (
              <span key={tech} className="stack-pill">
                <TechLogoImg name={tech} size={14} tone="light" />
                <span>{tech}</span>
              </span>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <Link
              to={`/projects/${project.slug}`}
              aria-label={`Open ${project.title} case study`}
              className="ed-pill-btn ed-pill-light ed-pill-compact"
            >
              <span>View Details</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-pill-btn ed-pill-ghost-dark ed-pill-compact"
            >
              <span>Live Demo</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-pill-btn ed-pill-ghost-dark ed-pill-compact"
            >
              <GitHubLogo size={15} />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <ul className="m-0 p-0 list-none divide-y divide-white/10">
            {project.features.map((feat, index) => (
              <li
                key={feat}
                className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0 text-[0.86rem] text-white/85"
              >
                <span>{feat}</span>
                <span className="font-mono text-[0.72rem] text-white/40">0{index + 1}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
