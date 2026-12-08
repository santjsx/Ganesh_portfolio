import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProjectBySlug } from '@/data/projects';
import { ProjectDetails } from '@/components/projects/ProjectDetails';

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getProjectBySlug(slug);

  useEffect(() => {
    document.title = project
      ? `${project.title} — Ganesh Seshagiri`
      : 'Project Not Found — Ganesh Seshagiri';
  }, [project]);

  if (!project) {
    return (
      <section className="ed-card-silver subpage-hero-pad">
        <h1 className="ed-section-title !mt-0">Project not found</h1>
        <p className="ed-section-copy">
          No project matched the path{' '}
          <code className="font-mono text-[var(--silver-ink)]">/projects/{slug}</code>.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link to="/projects" className="ed-pill-btn ed-pill-dark ed-pill-compact">
            Back to Projects
          </Link>
          <Link to="/" className="ed-pill-btn ed-pill-ghost-silver ed-pill-compact">
            Home
          </Link>
        </div>
      </section>
    );
  }

  return <ProjectDetails project={project} />;
}
