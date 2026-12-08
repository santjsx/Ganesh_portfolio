import { Component, type ErrorInfo, type ReactNode, useEffect, useLayoutEffect, useRef } from 'react';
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
  const { scrollToTop } = useLenis(location.pathname);

  useEffect(() => {
    const mapped = LEGACY_HASH_MAP[location.hash];
    if (mapped && location.pathname !== mapped) navigate(mapped, { replace: true });
  }, [location.hash, location.pathname, navigate]);

  useLayoutEffect(() => {
    const key = location.key;
    const previous = positions.current.get(key);
    if (navigationType === 'POP' && previous !== undefined) {
      window.scrollTo(0, previous);
      document.getElementById('main-content')?.focus({ preventScroll: true });
    } else if (navigationType !== 'POP') {
      document.getElementById('main-content')?.focus({ preventScroll: true });
    }
    const save = () => { positions.current.set(key, window.scrollY); };
    window.addEventListener('scroll', save, { passive: true });
    return () => window.removeEventListener('scroll', save);
  }, [location.key, navigationType]);

  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="notch-offset-main">
        <div key={location.pathname} className="editorial-stack view-transition-enter">
          <RouteErrorBoundary><Outlet /></RouteErrorBoundary>
        </div>
      </main>
      <SiteFooter onScrollToTop={scrollToTop} />
      <div role="status" className="feedback-note">{feedback?.message}</div>
    </div>
  );
}
