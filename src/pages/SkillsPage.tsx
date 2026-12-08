import { useEffect } from 'react';
import { TechLogoImg } from '@/components/icons/BrandIcons';
import { PROFILE } from '@/data/profile';

export function SkillsPage() {
  useEffect(() => {
    document.title = 'Skills — Ganesh Seshagiri';
  }, []);

  return (
    <>
      <header className="ed-card-dark subpage-hero-pad">
        <h1 className="ed-display-title">
          Skills
        </h1>
        <p className="mt-2.5 text-[0.9rem] leading-[1.6] text-white/75 max-w-[54ch]">
          {PROFILE.summary}
        </p>
      </header>

      <section aria-label="Technical Capabilities" className="ed-card-silver">
        <dl className="ed-row-list m-0">
          {PROFILE.skillGroups.map((group) => (
            <div key={group.id} className="ed-row-item py-6">
              <div className="ed-two-col items-center">
                <dt>
                  <h2 className="ed-section-title !mt-0">
                    {group.label}
                  </h2>
                </dt>
                <dd className="m-0">
                  <div className="stack-pills">
                    {group.items.map((item) => (
                      <span key={item} className="stack-pill stack-pill-silver">
                        <TechLogoImg name={item} size={15} tone="dark" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
