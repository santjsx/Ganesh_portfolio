import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function NotFoundPage() {
  const location = useLocation();

  useEffect(() => {
    document.title = 'Page Not Found — Ganesh Seshagiri';
  }, []);

  return (
    <section className="apple-surface p-4 sm:p-[var(--surface-padding)]">
      <h1 className="type-heading text-[var(--text-primary)]">
        Page not found.
      </h1>
      <p className="mt-[var(--space-2)] type-body text-[var(--text-secondary)]">
        The route{' '}
        <code className="font-mono text-[var(--text-primary)] break-all">
          {location.pathname}
        </code>{' '}
        could not be found.
      </p>
      <div className="mt-[var(--space-4)] flex flex-wrap items-center gap-[var(--space-2)]">
        <Link to="/" className="apple-btn apple-btn-primary apple-btn-compact">
          Return Home
        </Link>
        <Link to="/projects" className="apple-btn apple-btn-secondary apple-btn-compact">
          View Projects
        </Link>
      </div>
    </section>
  );
}
