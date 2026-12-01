import { Component, type ErrorInfo, type ReactNode, useEffect } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Island } from '@/lib/island';
import { useAppearance } from '@/features/appearance/AppearanceProvider';
import { useLenis } from '@/hooks/useLenis';
import { PortfolioIsland } from '@/components/island/PortfolioIsland';
import { IslandErrorBoundary } from '@/components/island/IslandErrorBoundary';
import { FooterDock } from '@/components/footer/FooterDock';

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
        <section className="apple-surface p-5">
          <h1 className="text-[20px] font-semibold text-[var(--text-primary)]">
            Unable to render this view
          </h1>
          <p className="mt-1.5 text-[14px] text-[var(--text-secondary)]">
            Something unexpected happened while loading this screen.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              to="/"
              onClick={() => this.setState({ hasError: false })}
              className="apple-btn apple-btn-primary apple-btn-compact"
            >
              Return Home
            </Link>
            <Link
              to="/projects"
              onClick={() => this.setState({ hasError: false })}
              className="apple-btn apple-btn-secondary apple-btn-compact"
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
  '#case-hookrelay-lite': '/projects/hookrelay-lite',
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
  const { resolved } = useAppearance();

  const { scrollToTop } = useLenis(location.pathname);

  useEffect(() => {
    const mapped = LEGACY_HASH_MAP[location.hash];
    if (mapped && location.pathname !== mapped) {
      navigate(mapped, { replace: true });
    }
  }, [location.hash, location.pathname, navigate]);

  return (
    <>
      <div className="ambient-backdrop" aria-hidden="true" />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <IslandErrorBoundary>
        <Island
          placement="viewport"
          label="Portfolio Dynamic Island"
          keyline="auto"
          backdrop={resolved === 'dark' ? '#040508' : '#EEF1F6'}
        />
        <PortfolioIsland />
      </IslandErrorBoundary>

      <div className="portfolio-shell">
        <div className="portfolio-stack">
          <main id="main-content" tabIndex={-1} className="focus:outline-none">
            <div key={location.pathname} className="portfolio-stack view-transition-enter">
              <RouteErrorBoundary>
                <Outlet />
              </RouteErrorBoundary>
            </div>
          </main>

          <FooterDock onScrollToTop={scrollToTop} />
        </div>
      </div>
    </>
  );
}
