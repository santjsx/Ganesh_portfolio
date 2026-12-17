import { ArrowRight } from 'lucide-react';
import type { ProjectItem } from '@/data/projects';

export function ProjectPreview({ project }: {project: ProjectItem}) {
  return (
    <div role="img" className="diagram"
      aria-label={`${project.title} architecture schematic: Next.js sends authenticated requests to the Express API, which updates the MongoDB ledger.`}>
      <span>Next.js</span><ArrowRight /><span>Express</span><ArrowRight /><span>MongoDB</span>
    </div>
  );
}
