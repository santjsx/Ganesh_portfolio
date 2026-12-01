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
        <div className="flex flex-wrap items-baseline justify-between gap-2 px-1 mb-1.5">
          <h2
            id="selected-projects-heading"
            className="text-[17px] font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Selected Projects
          </h2>
          <Link
            to="/projects"
            className="text-[13px] font-medium text-[var(--accent)] hover:opacity-80 transition-opacity"
          >
            View All Projects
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
