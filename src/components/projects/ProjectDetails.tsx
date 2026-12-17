import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Sheet } from '@/components/Sheet';
import type { ProjectItem } from '@/data/projects';
import { ProjectLinks, ProjectStack } from './ProjectRow';
import { ProjectPreview } from './ProjectPreview';

export function ProjectDetails({ project }: {project: ProjectItem}) {
  return (
    <Sheet title={project.title} label="Project details" subtitle={
      <><Link to="/projects"><ArrowLeft size={16} /> Back to Projects</Link><span>Case study</span></>
    }>
      <div className="block-row">
        <h2>Key features</h2>
        <ul className="features">{project.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
        <ProjectStack project={project} />
      </div>
      <section className="block-row" aria-label="Architecture overview">
        <h2>Architecture overview</h2>
        <ProjectPreview project={project} />
        <p>{project.details.architecture}</p>
      </section>
      <ProjectLinks project={project} />
    </Sheet>
  );
}
