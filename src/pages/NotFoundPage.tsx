import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function NotFoundPage() {
  const location = useLocation();

  useEffect(() => {
    document.title = 'Page Not Found — Ganesh Seshagiri';
  }, []);

  return (
    <section className="ed-card-silver subpage-hero-pad">
      <p className="font-mono text-[0.75rem] font-medium text-[var(--silver-quiet)]">HTTP 404</p>
      <h1 className="ed-section-title mt-1">Page not found.</h1>
      <p className="ed-section-copy">
        The route{' '}
        <code className="font-mono text-[var(--silver-ink)] break-all">
          {location.pathname}
        </code>{' '}
        could not be found.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <Link to="/" className="ed-pill-btn ed-pill-dark ed-pill-compact">
          Return Home
        </Link>
        <Link to="/projects" className="ed-pill-btn ed-pill-ghost-silver ed-pill-compact">
          View Projects
        </Link>
      </div>
    </section>
  );
}
