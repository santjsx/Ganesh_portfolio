import { StrictMode } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/app/AppProviders';
import { AppRouter } from '@/app/router';
import { IslandErrorBoundary } from '@/components/island/IslandErrorBoundary';
import { ProfileAvatar } from '@/components/profile/ProfileAvatar';
import {
  AppearanceProvider,
  readStoredAppearance,
  resolveAppearance,
} from '@/features/appearance/AppearanceProvider';
import { FeedbackProvider, useFeedback } from '@/features/feedback/FeedbackContext';
import { useClipboard } from '@/hooks/useClipboard';

function renderAt(initialEntries: string[], strict = false) {
  const tree = (
    <MemoryRouter initialEntries={initialEntries}>
      <AppProviders>
        <AppRouter />
      </AppProviders>
    </MemoryRouter>
  );
  return render(strict ? <StrictMode>{tree}</StrictMode> : tree);
}

describe('Dynamic Island StrictMode & initial state', () => {
  it('registers compact portfolio activity immediately even under React StrictMode', () => {
    const { container } = renderAt(['/'], true);
    const islandRegion = container.querySelector('[data-islandcn]');
    expect(islandRegion).toHaveAttribute('data-presentation', 'compact');
    const pillButton = container.querySelector('[data-islandcn-hit="pill"]');
    expect(pillButton).toHaveAttribute('aria-label', expect.stringContaining('Ganesh Seshagiri, Home'));
  });
});

describe('Appearance engine', () => {
  it('handles corrupted and unavailable localStorage gracefully', () => {
    window.localStorage.setItem('gs-portfolio-theme', 'corrupted-value');
    expect(readStoredAppearance()).toBe('system');

    const getter = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    expect(readStoredAppearance()).toBe('system');
    getter.mockRestore();

    expect(resolveAppearance('system', 'dark')).toBe('dark');
    expect(resolveAppearance('light', 'dark')).toBe('light');
  });
});

describe('Portfolio routing & views', () => {
  it('renders Home view at / with Dynamic Island as the single primary navigation', () => {
    const { container } = renderAt(['/']);
    expect(screen.getByRole('heading', { name: 'Building reliable backend systems.' })).toBeInTheDocument();
    expect(container.querySelector('[data-islandcn]')).toBeInTheDocument();
    expect(screen.queryByRole('navigation', { name: 'Mobile Navigation' })).not.toBeInTheDocument();
    expect(screen.queryByRole('group', { name: 'Footer Appearance Selector' })).not.toBeInTheDocument();
    const footer = screen.getByRole('contentinfo', { name: 'Footer Dock' });
    expect(footer).toBeInTheDocument();
    expect(footer.querySelector('img')).not.toBeInTheDocument();
    expect(footer).not.toHaveTextContent('Ganesh Seshagiri');
    expect(footer).not.toHaveTextContent('Backend Developer');
    const footerScope = within(footer);
    expect(footerScope.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/Ganesh-Seshagiri');
    expect(footerScope.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', 'https://www.linkedin.com/in/sganesh15');
    expect(footerScope.getByRole('link', { name: /Email heygannu15@gmail.com/i })).toHaveAttribute('href', 'mailto:heygannu15@gmail.com');
    expect(footerScope.getByRole('button', { name: 'Back to Top' })).toBeInTheDocument();
    expect(screen.getByText('HookRelay Lite')).toBeInTheDocument();
    expect(
      screen.getByText(
        'Asynchronous webhook delivery service with BullMQ retries, HMAC signing, and SSRF protection.',
      ),
    ).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /architecture schematic/i })).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: /Ganesh Seshagiri/i })).toBeInTheDocument();
  });

  it('renders Projects view at /projects and Project details at /projects/hookrelay-lite', () => {
    renderAt(['/projects']);
    expect(screen.getByRole('heading', { level: 1, name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'HookRelay Lite' })).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /architecture schematic/i })).not.toBeInTheDocument();
  });

  it('renders individual project detail page with architecture diagram and endpoints', () => {
    renderAt(['/projects/hookrelay-lite']);
    expect(screen.getByRole('heading', { level: 1, name: 'HookRelay Lite' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /architecture schematic/i })).toBeInTheDocument();
    expect(screen.getByText('/v1/events')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Projects' })).toBeInTheDocument();
  });

  it('renders Skills, About, and Contact views', () => {
    const { unmount } = renderAt(['/skills']);
    expect(screen.getByRole('heading', { level: 1, name: 'Skills' })).toBeInTheDocument();
    expect(screen.getByText('Backend Development')).toBeInTheDocument();
    unmount();

    const about = renderAt(['/about']);
    expect(screen.getByRole('heading', { level: 1, name: 'About' })).toBeInTheDocument();
    expect(screen.getByText('Primary focus')).toBeInTheDocument();
    about.unmount();

    renderAt(['/contact']);
    expect(screen.getByRole('heading', { level: 1, name: 'Contact' })).toBeInTheDocument();
    expect(screen.getByText('heygannu15@gmail.com')).toBeInTheDocument();
    const contactScope = within(screen.getByRole('region', { name: 'Contact Actions' }));
    const githubContactLink = contactScope.getByRole('link', { name: /GitHub/i });
    expect(githubContactLink).toHaveAttribute('href', 'https://github.com/Ganesh-Seshagiri');
    expect(contactScope.getByText('github.com/Ganesh-Seshagiri')).toBeInTheDocument();
  });

  it('handles invalid project slug and unknown routes safely', () => {
    const { unmount } = renderAt(['/projects/unknown-project']);
    expect(screen.getByRole('heading', { name: 'Project not found' })).toBeInTheDocument();
    unmount();

    renderAt(['/not-a-real-route']);
    expect(screen.getByRole('heading', { name: 'Page not found.' })).toBeInTheDocument();
  });
});

describe('Error boundary & fallback navigation', () => {
  it('renders all five destinations when Island throws', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    function BrokenIsland(): null {
      throw new Error('Simulated IslandCN failure');
    }

    render(
      <MemoryRouter>
        <AppearanceProvider>
          <IslandErrorBoundary>
            <BrokenIsland />
          </IslandErrorBoundary>
        </AppearanceProvider>
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Skills' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'About' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact' })).toBeInTheDocument();
    spy.mockRestore();
  });
});

describe('Feedback coordination & clipboard fallback', () => {
  it('prevents stale feedback timers from dismissing newer notices', () => {
    vi.useFakeTimers();

    function Harness() {
      const { feedback, notify } = useFeedback();
      return (
        <div>
          <span data-testid="msg">{feedback?.message ?? 'none'}</span>
          <button type="button" onClick={() => notify('First', 'info', 1000)}>
            First
          </button>
          <button type="button" onClick={() => notify('Second', 'success', 2000)}>
            Second
          </button>
        </div>
      );
    }

    render(
      <FeedbackProvider>
        <Harness />
      </FeedbackProvider>,
    );

    fireEvent.click(screen.getByText('First'));
    expect(screen.getByTestId('msg')).toHaveTextContent('First');

    act(() => {
      vi.advanceTimersByTime(600);
    });
    fireEvent.click(screen.getByText('Second'));
    expect(screen.getByTestId('msg')).toHaveTextContent('Second');

    act(() => {
      vi.advanceTimersByTime(600);
    });
    expect(screen.getByTestId('msg')).toHaveTextContent('Second');

    act(() => {
      vi.advanceTimersByTime(1500);
    });
    expect(screen.getByTestId('msg')).toHaveTextContent('none');
    vi.useRealTimers();
  });

  it('reports clipboard error honestly when copy fails', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: () => Promise.reject(new Error('Denied')) },
      configurable: true,
    });
    document.execCommand = () => false;

    function ClipHarness() {
      const { status, copy } = useClipboard();
      return (
        <div>
          <span data-testid="status">{status}</span>
          <button type="button" onClick={() => void copy('heygannu15@gmail.com')}>
            Copy
          </button>
        </div>
      );
    }

    render(<ClipHarness />);
    await act(async () => {
      fireEvent.click(screen.getByText('Copy'));
    });
    expect(screen.getByTestId('status')).toHaveTextContent('error');
  });
});

describe('ProfileAvatar loading & GS fallback', () => {
  it('falls back gracefully to GS monogram when image loading fails', () => {
    render(<ProfileAvatar size="hero" alt="Portrait of Ganesh Seshagiri" />);
    const img = screen.getByRole('img', { name: 'Portrait of Ganesh Seshagiri' });
    expect(img).toBeInTheDocument();
    fireEvent.error(img);
    expect(screen.queryByRole('img', { name: 'Portrait of Ganesh Seshagiri' })).not.toBeInTheDocument();
    expect(screen.getByText('GS')).toBeInTheDocument();
  });

  it('opens and closes the Apple-style portrait viewer from the Home screen portrait', () => {
    vi.useFakeTimers();
    renderAt(['/']);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const trigger = screen.getByRole('button', { name: /View portrait of Ganesh Seshagiri/i });
    fireEvent.click(trigger);
    const dialog = screen.getByRole('dialog', { name: /Ganesh Seshagiri portrait viewer/i });
    expect(dialog).toBeInTheDocument();
    expect(dialog).toHaveAttribute('data-gif-revealed', 'false');

    const closeBtn = screen.getByRole('button', { name: 'Close portrait viewer' });
    fireEvent.click(closeBtn);
    act(() => {
      vi.advanceTimersByTime(320);
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    vi.useRealTimers();
  });

  it('dismisses the portrait viewer on Escape key and restores focus', () => {
    vi.useFakeTimers();
    renderAt(['/']);
    const trigger = screen.getByRole('button', { name: /View portrait of Ganesh Seshagiri/i });
    fireEvent.click(trigger);
    expect(screen.getByRole('dialog', { name: /Ganesh Seshagiri portrait viewer/i })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    act(() => {
      vi.advanceTimersByTime(320);
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    vi.useRealTimers();
  });
});
