import { useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GitHubLogo } from '@/components/icons/BrandIcons';
import { LINKS } from '@/data/links';
import { PROJECTS } from '@/data/projects';
import { ProjectRow } from '@/components/projects/ProjectRow';

export function ProjectsPage() {
  useEffect(() => {
    document.title = 'Projects — Ganesh Seshagiri';
  }, []);

  return (
    <>
      <header className="ed-card-dark subpage-hero-pad">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="ed-display-title">
              Projects
            </h1>
            <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-white/75 max-w-[54ch]">
              Backend and full stack work built with Node.js, Express, MongoDB, JWT, and Next.js.
            </p>
          </div>

          <a
            href={LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="ed-pill-btn ed-pill-ghost-dark ed-pill-compact"
          >
            <GitHubLogo size={15} />
            <span>GitHub</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </header>

      <section aria-label="Backend Projects" className="grid gap-[var(--section-gap)]">
        {PROJECTS.map((project) => (
          <ProjectRow key={project.slug} project={project} variant="detailed" />
        ))}
      </section>
    </>
  );
}
