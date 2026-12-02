import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '@/data/profile';

export function AboutPage() {
  useEffect(() => {
    document.title = 'About — Ganesh Seshagiri';
  }, []);

  return (
    <>
      <header className="apple-surface p-4 sm:p-[var(--surface-padding)]">
        <h1 className="type-heading text-[var(--text-primary)]">
          About
        </h1>

        <div className="mt-[var(--space-3)] space-y-[var(--space-3)] type-body leading-[1.6] text-[var(--text-secondary)]">
          {PROFILE.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-[var(--space-4)] flex flex-wrap gap-[var(--space-2)]">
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
              className="apple-row px-4 py-[var(--space-3)] sm:px-[var(--surface-padding)] flex flex-col min-[380px]:flex-row min-[380px]:items-center min-[380px]:justify-between gap-0.5 min-[380px]:gap-[var(--space-4)]"
            >
              <dt className="type-body text-[var(--text-secondary)] shrink-0">
                {item.label}
              </dt>
              <dd className="m-0 type-body font-medium text-[var(--text-primary)] min-[380px]:text-right">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
