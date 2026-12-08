import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUp, Copy, Menu, X } from 'lucide-react';
import { LINKS } from '@/data/links';
import { PROFILE } from '@/data/profile';
import { useFeedback } from '@/features/feedback/FeedbackContext';
import { useClipboard } from '@/hooks/useClipboard';

const NAV_LEFT = [
  { to: '/', label: 'Home', end: true },
  { to: '/projects', label: 'Work', end: false },
  { to: '/skills', label: 'Skills', end: false },
] as const;

const NAV_RIGHT = [
  { to: '/about', label: 'About', end: false },
  { to: '/contact', label: 'Contact', end: false },
] as const;

const ALL_NAV_ITEMS = [...NAV_LEFT, ...NAV_RIGHT] as const;

function isCompactViewport(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false;
  return window.matchMedia('(max-width: 719px)').matches;
}

export function SgSvgLogo({ className = 'notch-svg-logo' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 46 28"
      fill="none"
      aria-hidden="true"
    >
      <text
        x="23"
        y="22"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: 'var(--font-monogram)',
          fontSize: '25px',
          fontWeight: 400,
          letterSpacing: '-0.04em',
        }}
      >
        SG
      </text>
    </svg>
  );
}

export function SiteHeader() {
  const location = useLocation();
  const [navRevealed, setNavRevealed] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === location.pathname;
  const { notify } = useFeedback();
  const { copy } = useClipboard();

  useEffect(() => {
    if (!menuOpen && !navRevealed) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
        setNavRevealed(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen, navRevealed]);

  const handleCopyEmail = async () => {
    const ok = await copy(LINKS.email);
    setOpenPath(null);
    notify(ok ? 'Email copied' : 'Unable to copy email', ok ? 'success' : 'error', 2200);
  };

  return (
    <>
      <div
        className="notch-drawer-backdrop"
        data-open={menuOpen ? 'true' : 'false'}
        aria-hidden="true"
        onClick={() => setOpenPath(null)}
      />

      <header className="notch-header-wrap">
        <div className="notch-top-bezel" aria-hidden="true" />
        <div className="notch-row">
          <nav
            aria-label="Primary"
            className="notch-bar"
            data-revealed={navRevealed ? 'true' : 'false'}
            data-mobile-open={menuOpen ? 'true' : 'false'}
            onMouseLeave={() => setNavRevealed(false)}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                setNavRevealed(false);
                setOpenPath(null);
              }
            }}
          >
            <svg
              className="notch-ear notch-ear-left"
              viewBox="0 0 22 20"
              shapeRendering="geometricPrecision"
              aria-hidden="true"
            >
              <path d="M 0 0 L 22 0 L 22 20 C 22 8.95, 13.05 0, 0 0 Z" fill="currentColor" />
            </svg>

            <div className="notch-head-row">
              <div className="notch-side notch-side-left" aria-hidden={!navRevealed}>
                <div className="notch-nav-group">
                  {NAV_LEFT.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      tabIndex={navRevealed ? 0 : -1}
                      onClick={() => setNavRevealed(false)}
                      className="notch-link"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>

              <Link
                to="/"
                className="notch-logo-trigger"
                aria-label={`${PROFILE.name}, Home`}
                aria-expanded={navRevealed || menuOpen}
                onMouseEnter={() => {
                  if (!isCompactViewport()) {
                    setNavRevealed(true);
                  }
                }}
                onFocus={() => {
                  if (!isCompactViewport()) {
                    setNavRevealed(true);
                  }
                }}
                onClick={() => {
                  setNavRevealed(false);
                  setOpenPath(null);
                }}
              >
                <SgSvgLogo />
                <span className="sr-only">{PROFILE.initials}</span>
              </Link>

              <button
                type="button"
                className="notch-mobile-toggle"
                aria-expanded={menuOpen}
                aria-controls="mobile-notch-drawer"
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() =>
                  setOpenPath((prev) => (prev === location.pathname ? null : location.pathname))
                }
              >
                {menuOpen ? (
                  <X size={15} strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Menu size={16} strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>

              <div className="notch-side notch-side-right" aria-hidden={!navRevealed}>
                <div className="notch-nav-group">
                  {NAV_RIGHT.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.end}
                      tabIndex={navRevealed ? 0 : -1}
                      onClick={() => setNavRevealed(false)}
                      className="notch-link"
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile integrated downward notch expansion */}
            <div
              id="mobile-notch-drawer"
              className="notch-mobile-panel"
              aria-hidden={!menuOpen}
            >
              <div className="notch-mobile-inner">
                <div className="notch-mobile-content">
                  <div className="flex flex-col gap-0.5 pt-2 border-t border-white/10">
                    {ALL_NAV_ITEMS.map((item) => (
                      <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        tabIndex={menuOpen ? 0 : -1}
                        onClick={() => setOpenPath(null)}
                        className={({ isActive }) =>
                          `flex items-center justify-between px-3 py-2.5 rounded-xl text-[0.86rem] font-medium transition-colors ${
                            isActive
                              ? 'bg-white/[0.09] text-white'
                              : 'text-white/65 hover:text-white hover:bg-white/[0.04]'
                          }`
                        }
                      >
                        <span>{item.label}</span>
                        <span className="text-[0.7rem] opacity-45">→</span>
                      </NavLink>
                    ))}
                  </div>

                  <div className="mt-2.5 pt-2.5 border-t border-white/10 flex items-center justify-between gap-3">
                    <div className="min-w-0 text-left">
                      <span className="block truncate text-[0.75rem] font-semibold text-white">
                        {PROFILE.name}
                      </span>
                      <span className="block truncate text-[0.67rem] text-white/55">
                        {PROFILE.role}
                      </span>
                    </div>
                    <button
                      type="button"
                      tabIndex={menuOpen ? 0 : -1}
                      onClick={() => {
                        void handleCopyEmail();
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[30px] px-3 rounded-full bg-white/[0.09] border border-white/10 text-[0.7rem] font-medium text-white shrink-0 cursor-pointer hover:bg-white/[0.15] transition-colors"
                    >
                      <Copy size={11} aria-hidden="true" />
                      <span>Email</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <svg
              className="notch-ear notch-ear-right"
              viewBox="0 0 22 20"
              shapeRendering="geometricPrecision"
              aria-hidden="true"
            >
              <path d="M 22 0 L 0 0 L 0 20 C 0 8.95, 8.95 0, 22 0 Z" fill="currentColor" />
            </svg>
          </nav>
        </div>
      </header>
    </>
  );
}

export function SiteFooter({ onScrollToTop }: { onScrollToTop?: () => void }) {
  return (
    <footer className="ed-footer">
      <div className="ed-footer-brand">
        <span className="ed-footer-monogram" aria-hidden="true">
          <SgSvgLogo className="w-11 h-7" />
        </span>
        <div className="ed-footer-meta">
          <strong>{PROFILE.name}</strong>
          <span>
            {PROFILE.role} · © {new Date().getFullYear()}
          </span>
        </div>
      </div>

      <div className="footer-tools">
        <button
          type="button"
          className="footer-tool-btn footer-top-btn"
          aria-label="Back to top"
          onClick={() => {
            if (onScrollToTop) {
              onScrollToTop();
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  );
}
