import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useAppearance } from '@/features/appearance/AppearanceProvider';

interface FallbackNavProps {
  errorMessage?: string;
}

function FallbackNav({ errorMessage }: FallbackNavProps) {
  const { mode, setMode } = useAppearance();
  const nextMode = mode === 'system' ? 'light' : mode === 'light' ? 'dark' : 'system';

  return (
    <header
      aria-label="Fallback Navigation"
      className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[min(520px,calc(100vw-24px))] rounded-full bg-[#1C1C1E] text-white border border-white/15 px-3 py-1.5 shadow-lg flex items-center justify-between gap-2"
      title={errorMessage}
    >
      <Link to="/" className="text-[length:var(--text-secondary-size)] font-semibold px-2 py-1 rounded-full hover:bg-white/10">
        GS
      </Link>
      <nav aria-label="Primary" className="flex items-center gap-1 overflow-x-auto">
        <Link to="/" className="text-[length:var(--text-secondary-size)] px-2 py-1.5 rounded-full hover:bg-white/10">
          Home
        </Link>
        <Link to="/projects" className="text-[length:var(--text-secondary-size)] px-2 py-1.5 rounded-full hover:bg-white/10">
          Projects
        </Link>
        <Link to="/skills" className="text-[length:var(--text-secondary-size)] px-2 py-1.5 rounded-full hover:bg-white/10">
          Skills
        </Link>
        <Link to="/about" className="text-[length:var(--text-secondary-size)] px-2 py-1.5 rounded-full hover:bg-white/10">
          About
        </Link>
        <Link to="/contact" className="text-[length:var(--text-secondary-size)] px-2 py-1.5 rounded-full hover:bg-white/10">
          Contact
        </Link>
      </nav>
      <button
        type="button"
        onClick={() => setMode(nextMode)}
        className="text-[length:var(--text-secondary-size)] font-medium px-2.5 py-1.5 rounded-full bg-white/12 hover:bg-white/20 capitalize cursor-pointer"
      >
        {mode}
      </button>
    </header>
  );
}

interface State {
  hasError: boolean;
  errorMessage?: string;
}

export class IslandErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, errorMessage: error.message };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.error('IslandErrorBoundary caught an error:', error, info);
    }
  }

  render() {
    if (this.state.hasError) {
      return <FallbackNav errorMessage={this.state.errorMessage} />;
    }
    return this.props.children;
  }
}
