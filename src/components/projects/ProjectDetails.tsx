import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { GitHubLogo, TechLogoImg } from '@/components/icons/BrandIcons';
import type { ProjectItem } from '@/data/projects';
import { ProjectPreview } from './ProjectPreview';

interface ProjectDetailsProps {
  project: ProjectItem;
}

export function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <article className="grid gap-[var(--section-gap)]">
      <header className="ed-card-dark subpage-hero-pad">
        <div className="flex flex-wrap items-center justify-between gap-2.5 mb-6">
          <Link to="/projects" className="ed-pill-btn ed-pill-ghost-dark ed-pill-compact">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ed-pill-btn ed-pill-light ed-pill-compact"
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
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <h1 className="ed-display-title">
          {project.title}
        </h1>
        <p className="mt-3 text-[0.92rem] leading-[1.65] text-white/75 max-w-[60ch]">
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
      </header>

      <section aria-label="Architecture overview" className="ed-card-silver space-y-5">
        <div className="ed-two-col">
          <div>
            <h2 className="ed-section-title !mt-0">
              Architecture overview
            </h2>
          </div>
          <p className="text-[0.9rem] leading-[1.65] text-[var(--silver-quiet)]">
            {project.details.architecture}
          </p>
        </div>

        <ProjectPreview project={project} variant="detail" />
      </section>

      <section className="ed-card-silver" aria-label="Key Features">
        <div className="ed-two-col">
          <div>
            <h2 className="ed-section-title !mt-0">
              Key features
            </h2>
          </div>

          <ul className="feature-bullets">
            {project.features.map((feat) => (
              <li key={feat}>
                <span className="feature-dot" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </article>
  );
}
