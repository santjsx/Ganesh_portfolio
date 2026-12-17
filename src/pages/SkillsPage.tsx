import { useEffect } from 'react';
import { WorkSheet } from '@/components/Sheet';
import { TechLogoImg } from '@/components/icons/BrandIcons';
import { PROFILE } from '@/data/profile';

export function SkillsPage() {
  useEffect(() => { document.title = 'Skills — Ganesh Seshagiri'; }, []);
  return (
    <WorkSheet title="Skills" label="Technical Capabilities">
      {PROFILE.skillGroups.map(group => (
        <section key={group.id} className="skill-group">
          <h2>{group.label}</h2>
          <ul className="tools">
            {group.items.map(item => (
              <li key={item}><TechLogoImg tone="light" name={item} size={16} /><span>{item}</span></li>
            ))}
          </ul>
        </section>
      ))}
    </WorkSheet>
  );
}
