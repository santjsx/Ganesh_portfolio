import { TechLogoImg } from '@/components/icons/BrandIcons';
import { PROFILE } from '@/data/profile';

export function TechnologyStrip() {
  const items = PROFILE.skillGroups.flatMap((group) => group.items);
  return (
    <section aria-label="Core Technologies" className="ed-card-silver !py-4">
      <ul className="flex flex-wrap items-center gap-2 m-0 p-0 list-none">
        {items.map((tech) => (
          <li key={tech} className="stack-pill stack-pill-silver">
            <TechLogoImg name={tech} size={14} tone="dark" />
            <span>{tech}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
