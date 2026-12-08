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

describe('Home composition', () => {
  it('renders the SG SVG logo notch at rest and reveals navigation only on hovering the logo', () => {
    renderAt(['/'], true);
    expect(screen.getByRole('heading', { level: 1, name: 'Ganesh Seshagiri' })).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'Introduction' })).getByText(
        'Backend Developer',
      ),
    ).toBeInTheDocument();

    const navigation = screen.getByRole('navigation', { name: 'Primary' });
    const homeMonogram = within(navigation).getByRole('link', { name: 'Ganesh Seshagiri, Home' });
    expect(homeMonogram.querySelector('svg.notch-svg-logo')).toBeInTheDocument();
    expect(navigation).toHaveAttribute('data-revealed', 'false');
    expect(within(navigation).queryByRole('link', { name: 'Work' })).not.toBeInTheDocument();

    fireEvent.mouseEnter(homeMonogram);
    expect(navigation).toHaveAttribute('data-revealed', 'true');
    expect(within(navigation).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/projects');

    fireEvent.mouseLeave(navigation);
    expect(navigation).toHaveAttribute('data-revealed', 'false');
  });
});

describe('Appearance engine', () => {
  it('handles corrupted and unavailable localStorage gracefully', () => {
    window.localStorage.setItem('gs-portfolio-theme', 'corrupted-value');
    expect(readStoredAppearance()).toBe('dark');

    const getter = vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError');
    });
    expect(readStoredAppearance()).toBe('dark');
    getter.mockRestore();

    expect(resolveAppearance('system', 'dark')).toBe('dark');
    expect(resolveAppearance('light', 'dark')).toBe('light');
  });
});

describe('Portfolio routing & views', () => {
  it('links the Home page notch navigation and bands to all routes and contacts', () => {
    renderAt(['/']);
    expect(screen.getByRole('heading', { level: 1, name: 'Ganesh Seshagiri' })).toBeInTheDocument();
    const navEl = screen.getByRole('navigation', { name: 'Primary' });
    const homeMonogram = within(navEl).getByRole('link', { name: 'Ganesh Seshagiri, Home' });
    expect(homeMonogram).toHaveAttribute('href', '/');

    fireEvent.mouseEnter(homeMonogram);
    const navigation = within(navEl);
    expect(navigation.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(navigation.getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/projects');
    expect(navigation.getByRole('link', { name: 'Skills' })).toHaveAttribute('href', '/skills');
    expect(navigation.getByRole('link', { name: 'About' })).toHaveAttribute('href', '/about');
    expect(navigation.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
    expect(screen.getAllByRole('link', { name: 'About Ganesh Seshagiri' })[0]).toHaveAttribute('href', '/about');
    expect(screen.getByRole('link', { name: /Fullstack Ledger case study/ })).toHaveAttribute('href', '/projects/fullstack-ledger');
    expect(screen.getByRole('link', { name: 'Live Demo' })).toHaveAttribute('href', 'https://backend-ledger-web.onrender.com/login');
    expect(screen.getByText('Looking for my first role.')).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'GitHub' })[0]).toHaveAttribute('href', 'https://github.com/Ganesh-Seshagiri');
    expect(screen.getAllByRole('link', { name: 'LinkedIn' })[0]).toHaveAttribute('href', 'https://www.linkedin.com/in/sganesh15');
    expect(screen.getByRole('link', { name: 'Email Ganesh' })).toHaveAttribute('href', 'mailto:heygannu15@gmail.com');
    expect(screen.queryByRole('button', { name: /Switch theme/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('radiogroup', { name: 'Appearance' })).not.toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /architecture schematic/i })).not.toBeInTheDocument();
  });

  it('renders Projects view at /projects and Project details at /projects/fullstack-ledger', () => {
    renderAt(['/projects']);
    expect(screen.getByRole('heading', { level: 1, name: 'Projects' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Fullstack Ledger' })).toBeInTheDocument();
    expect(screen.queryByRole('img', { name: /architecture schematic/i })).not.toBeInTheDocument();
  });

  it('renders individual project detail page with architecture diagram and features', () => {
    renderAt(['/projects/fullstack-ledger']);
    expect(screen.getByRole('heading', { level: 1, name: 'Fullstack Ledger' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /architecture schematic/i })).toBeInTheDocument();
    expect(screen.getByText('Atomic money transfers')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to Projects' })).toBeInTheDocument();
  });

  it('renders Skills, About, and Contact views with exact profile details', () => {
    const { container, unmount } = renderAt(['/skills']);
    expect(screen.getByRole('heading', { level: 1, name: 'Skills' })).toBeInTheDocument();
    expect(screen.getByText('Languages & Runtime')).toBeInTheDocument();
    expect(screen.getByText('Backend & Databases')).toBeInTheDocument();
    expect(screen.getByText('Security & Validation')).toBeInTheDocument();
    expect(screen.getByText('Zod')).toBeInTheDocument();
    expect(screen.getByText('MongoDB')).toBeInTheDocument();
    expect(container.querySelectorAll('img.thesvg-mark').length).toBeGreaterThanOrEqual(8);
    unmount();

    const about = renderAt(['/about']);
    expect(screen.getByRole('heading', { level: 1, name: 'About' })).toBeInTheDocument();
    expect(screen.getByText('Role')).toBeInTheDocument();
    expect(screen.getByText('Focus')).toBeInTheDocument();
    about.unmount();

    renderAt(['/contact']);
    expect(screen.getByRole('heading', { level: 1, name: 'Ganesh Seshagiri' })).toBeInTheDocument();
    expect(screen.getByText('heygannu15@gmail.com')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /View portrait of Ganesh Seshagiri/i })).toBeInTheDocument();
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

describe('ProfileAvatar loading & SG fallback', () => {
  it('falls back gracefully to SG monogram when image loading fails', () => {
    render(<ProfileAvatar size="hero" alt="Portrait of Ganesh Seshagiri" />);
    const img = screen.getByRole('img', { name: 'Portrait of Ganesh Seshagiri' });
    expect(img).toBeInTheDocument();
    fireEvent.error(img);
    expect(screen.queryByRole('img', { name: 'Portrait of Ganesh Seshagiri' })).not.toBeInTheDocument();
    expect(screen.getByText('SG')).toBeInTheDocument();
  });

  it('opens and closes the Apple-style portrait viewer from About', () => {
    vi.useFakeTimers();
    renderAt(['/about']);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    const trigger = screen.getByRole('button', { name: /View portrait of Ganesh Seshagiri/i });
    fireEvent.click(trigger);
    expect(screen.getByRole('dialog', { name: /Ganesh Seshagiri portrait viewer/i })).toBeInTheDocument();

    const closeBtn = screen.getByRole('button', { name: 'Close portrait viewer' });
    fireEvent.click(closeBtn);
    act(() => {
      vi.advanceTimersByTime(320);
    });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    vi.useRealTimers();
  });
});
