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
      <section className="apple-surface p-4 sm:p-[var(--surface-padding)]">
        <h1 className="type-heading text-[var(--text-primary)]">
          Project not found
        </h1>
        <p className="mt-[var(--space-2)] type-body text-[var(--text-secondary)]">
          No project matched the path{' '}
          <code className="font-mono text-[var(--text-primary)]">/projects/{slug}</code>.
        </p>
        <div className="mt-[var(--space-4)] flex flex-wrap gap-[var(--space-2)]">
          <Link to="/projects" className="apple-btn apple-btn-primary apple-btn-compact">
            Back to Projects
          </Link>
          <Link to="/" className="apple-btn apple-btn-secondary apple-btn-compact">
            Home
          </Link>
        </div>
      </section>
    );
  }

  return <ProjectDetails project={project} />;
}
