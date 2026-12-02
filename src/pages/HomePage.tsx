import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '@/data/projects';
import { ProfileHeader } from '@/components/profile/ProfileHeader';
import { TechnologyStrip } from '@/components/profile/TechnologyStrip';
import { ProjectRow } from '@/components/projects/ProjectRow';

export function HomePage() {
  useEffect(() => {
    document.title = 'Ganesh Seshagiri — Backend Developer';
  }, []);

  return (
    <>
      <ProfileHeader />

      <TechnologyStrip />

      <section aria-labelledby="selected-projects-heading">
        <div className="flex items-baseline justify-between gap-[var(--space-2)] px-[var(--space-1)] mb-[var(--space-2)]">
          <h2
            id="selected-projects-heading"
            className="type-body font-semibold text-[var(--text-primary)]"
          >
            Selected Project
          </h2>
          <Link to="/projects" className="apple-btn-text min-h-0">
            All Projects
          </Link>
        </div>

        <div className="apple-group">
          {PROJECTS.map((project) => (
            <ProjectRow key={project.slug} project={project} variant="compact" />
          ))}
        </div>
      </section>
    </>
  );
}
