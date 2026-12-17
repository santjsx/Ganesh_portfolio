import { Sheet } from '@/components/Sheet';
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
      <Sheet title="Project not found" subtitle="HTTP 404" label="Project not found">
        <p className="block-row">No project exists at /projects/{slug}.</p>
        <div className="actions">
          <Link to="/projects">Back to Projects</Link>
          <Link to="/">Home</Link>
        </div>
      </Sheet>
    );
  }

  return <ProjectDetails project={project} />;
}
