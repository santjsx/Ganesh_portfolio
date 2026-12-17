import { useEffect } from 'react';
import { WorkSheet } from '@/components/Sheet';
import { PROJECTS } from '@/data/projects';
import { ProjectRow } from '@/components/projects/ProjectRow';

export function ProjectsPage() {
  useEffect(() => { document.title = 'Projects — Ganesh Seshagiri'; }, []);
  return (
    <WorkSheet title="Projects" label="Backend Projects">
      {PROJECTS.map(project => <ProjectRow key={project.slug} project={project} />)}
    </WorkSheet>
  );
}
