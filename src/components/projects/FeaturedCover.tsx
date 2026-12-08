import type { ProjectItem } from '@/data/projects';

export function FeaturedCover({ project }: { project: ProjectItem }) {
  return (
    <div
      className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5 sm:p-6"
      aria-hidden="true"
    >
      <ul className="m-0 p-0 list-none divide-y divide-white/10">
        {project.features.map((feature, index) => (
          <li
            key={feature}
            className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0 text-[0.86rem] text-white/85"
          >
            <span>{feature}</span>
            <span className="font-mono text-[0.72rem] text-white/40">0{index + 1}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
