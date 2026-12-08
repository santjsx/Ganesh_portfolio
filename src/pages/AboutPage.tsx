import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PortraitButton } from '@/components/profile/PortraitButton';
import { PROFILE } from '@/data/profile';

export function AboutPage() {
  useEffect(() => {
    document.title = 'About — Ganesh Seshagiri';
  }, []);

  return (
    <>
      <header className="ed-card-dark subpage-hero-pad">
        <div className="flex flex-wrap items-center gap-4">
          <PortraitButton />
          <div>
            <h1 className="ed-display-title">
              About
            </h1>
            <p className="mt-1 text-[0.88rem] text-white/75">
              {PROFILE.name} — {PROFILE.role}
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-3 text-[0.92rem] leading-[1.68] text-white/80 max-w-[64ch]">
          {PROFILE.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <Link to="/projects" className="ed-pill-btn ed-pill-light ed-pill-compact">
            <span>View Projects</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <Link to="/contact" className="ed-pill-btn ed-pill-ghost-dark ed-pill-compact">
            <span>Contact</span>
          </Link>
        </div>
      </header>

      <section aria-label="Profile Summary" className="ed-card-silver">
        <div className="ed-two-col">
          <div>
            <h2 className="ed-section-title !mt-0">Profile</h2>
          </div>

          <dl className="ed-row-list m-0">
            {PROFILE.infoHighlights.map((item) => (
              <div key={item.label} className="ed-row-item py-4">
                <div className="ed-row-grid-head">
                  <dt className="ed-row-label">{item.label}</dt>
                  <dd className="ed-row-value m-0">{item.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
