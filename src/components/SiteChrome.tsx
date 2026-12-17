import type { CSSProperties } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { destinations, Monogram } from './Identity';
import { LINKS } from '@/data/links';

export function SiteHeader() {
  const { pathname } = useLocation();
  if (pathname === '/') return null;

  const activeIndex = destinations.findIndex(
    ({ to }) => pathname === to || pathname.startsWith(`${to}/`),
  );

  return (
    <nav className="page-nav" aria-label="Primary">
      <NavLink to="/" aria-label="Home" className="page-nav-home">
        <Monogram />
      </NavLink>
      <div
        className="page-nav-track"
        style={{ '--active-index': activeIndex } as CSSProperties}
        data-has-active={activeIndex >= 0}
      >
        <span className="page-nav-indicator" aria-hidden="true" />
        {destinations.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `page-nav-link${isActive ? ' active' : ''}`
            }
          >
            <span>{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export function SiteFooter({ onScrollToTop }: { onScrollToTop: () => void }) {
  const path = useLocation().pathname;
  if (path === '/contact') return null;
  return (
    <footer className="networks">
      <a href={LINKS.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a>
      <a href={LINKS.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
      <a href={`mailto:${LINKS.email}`} aria-label="Email Ganesh">Email <ArrowUpRight /></a>
      {path.startsWith('/projects/') && <button onClick={onScrollToTop} aria-label="Back to top"><ArrowUp /></button>}
    </footer>
  );
}
