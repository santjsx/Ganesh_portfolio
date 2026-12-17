import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';
import { TechLogoImg } from '@/components/icons/BrandIcons';

type Props = { project: ProjectItem };

export function ProjectLinks({ project }: Props) {
  return (
    <div className="actions">
      <a href={project.liveUrl} target="_blank" rel="noreferrer">Live Demo <ArrowUpRight /></a>
      <a href={project.repoUrl} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
    </div>
  );
}

export function ProjectStack({ project }: Props) {
  return (
    <ul className="tools">
      {project.stack.map(name => <li key={name}><TechLogoImg tone="light" name={name} size={15} />{name}</li>)}
    </ul>
  );
}

export function ProjectRow({ project }: Props) {
  return (
    <article>
      <Link className="block-row case-link" to={`/projects/${project.slug}`}
        aria-label={`Open ${project.title} case study`}>
        <h2>{project.title}</h2>
        <p>{project.description}</p>
        <ProjectStack project={project} />
        <span className="case-label">View case study <ArrowRight /></span>
      </Link>
      <ProjectLinks project={project} />
    </article>
  );
}
