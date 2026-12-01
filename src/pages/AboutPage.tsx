import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '@/data/profile';
import { ProfileAvatar } from '@/components/profile/ProfileAvatar';

export function AboutPage() {
  useEffect(() => {
    document.title = 'About — Ganesh Seshagiri';
  }, []);

  return (
    <>
      <header className="apple-surface p-4 sm:p-[var(--surface-padding)]">
        <div className="flex items-center gap-3.5">
          <ProfileAvatar size="md" decorative eager />
          <div>
            <h1 className="text-[clamp(1.5rem,3.5vw,1.75rem)] font-semibold tracking-[-0.025em] leading-tight text-[var(--text-primary)]">
              About
            </h1>
            <p className="text-[13px] text-[var(--text-secondary)]">
              {PROFILE.name} — {PROFILE.role}
            </p>
          </div>
        </div>

        <div className="mt-3.5 space-y-2.5 text-[14.5px] leading-[1.6] text-[var(--text-secondary)]">
          {PROFILE.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <Link to="/projects" className="apple-btn apple-btn-primary apple-btn-compact">
            View Projects
          </Link>
          <Link to="/contact" className="apple-btn apple-btn-secondary apple-btn-compact">
            Contact
          </Link>
        </div>
      </header>

      <section aria-label="Profile Summary">
        <dl className="apple-group m-0">
          {PROFILE.infoHighlights.map((item) => (
            <div
              key={item.label}
              className="apple-row px-4 py-3 flex flex-col min-[380px]:flex-row min-[380px]:items-center min-[380px]:justify-between gap-0.5 min-[380px]:gap-4"
            >
              <dt className="text-[13px] text-[var(--text-secondary)] shrink-0">
                {item.label}
              </dt>
              <dd className="m-0 text-[13.5px] font-medium text-[var(--text-primary)] min-[380px]:text-right">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
