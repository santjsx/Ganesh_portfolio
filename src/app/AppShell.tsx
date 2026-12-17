import { Component, ViewTransition, type ErrorInfo, type ReactNode, useEffect, useLayoutEffect, useRef } from 'react';
import { Link, Outlet, useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { SiteHeader, SiteFooter } from '@/components/SiteChrome';
import { useFeedback } from '@/features/feedback/FeedbackContext';
import { useLenis } from '@/hooks/useLenis';

class RouteErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('RouteErrorBoundary caught an error:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="ed-card-silver subpage-hero-pad">
          <h1 className="ed-section-title">
            Unable to render this view
          </h1>
          <p className="ed-section-copy">
            Something unexpected happened while loading this screen.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="ed-pill-btn ed-pill-dark ed-pill-compact"
            >
              Return Home
            </Link>
            <Link
              to="/projects"
              onClick={() => this.setState({ hasError: false })}
              className="ed-pill-btn ed-pill-ghost-silver ed-pill-compact"
            >
              View Projects
            </Link>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}

const LEGACY_HASH_MAP: Record<string, string> = {
  '#case-fullstack-ledger': '/projects/fullstack-ledger',
  '#case-hookrelay-lite': '/projects/fullstack-ledger',
  '#case-finance-backend': '/projects',
  '#case-url-shortener': '/projects',
  '#work': '/projects',
  '#projects': '/projects',
  '#skills': '/skills',
  '#capabilities': '/skills',
  '#about': '/about',
  '#contact': '/contact',
};

export function AppShell() {
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const positions = useRef(new Map<string, number>());
  const { feedback } = useFeedback();
  const { scrollToTop, restoreScroll } = useLenis();

  useEffect(() => {
    const mapped = LEGACY_HASH_MAP[location.hash];
    if (mapped && location.pathname !== mapped) navigate(mapped, { replace: true });
  }, [location.hash, location.pathname, navigate]);

  useLayoutEffect(() => {
    const previous = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    return () => { history.scrollRestoration = previous; };
  }, []);

  // Restore once before paint. A second reset after paint would undo Back/Forward.
  useLayoutEffect(() => {
    const key = location.key;
    const saved = positions.current.get(key);
    if (navigationType !== 'POP' || saved !== undefined) {
      restoreScroll(navigationType === 'POP' ? saved ?? 0 : 0);
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
    const save = () => { positions.current.set(key, window.scrollY); };
    save();
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [location.key, navigationType, restoreScroll]);

  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <SiteHeader />
      <ViewTransition key={location.pathname} enter="route-in" exit="route-out">
        <div className="view-transition-enter">
          <main id="main-content" tabIndex={-1} className="editorial-stack">
            <RouteErrorBoundary><Outlet /></RouteErrorBoundary>
          </main>
          <SiteFooter onScrollToTop={scrollToTop} />
        </div>
      </ViewTransition>
      <div role="status" className="feedback-note">{feedback?.message}</div>
    </div>
  );
}
