import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function NotFoundPage() {
  const location = useLocation();

  useEffect(() => {
    document.title = 'Page Not Found — Ganesh Seshagiri';
  }, []);

  return (
    <section className="apple-surface p-5">
      <p className="font-mono text-[12px] font-medium text-[var(--text-tertiary)]">HTTP 404</p>
      <h1 className="mt-1 text-[24px] font-semibold tracking-tight text-[var(--text-primary)]">
        Page not found.
      </h1>
      <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
        The route{' '}
        <code className="font-mono text-[var(--text-primary)] break-all">
          {location.pathname}
        </code>{' '}
        could not be found.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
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
