import { StrictMode } from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/app/AppProviders';
import { AppRouter } from '@/app/router';
import { ProfileAvatar } from '@/components/profile/ProfileAvatar';
import {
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

describe('Single-page portfolio', () => {
  it('scrolls to a directly linked section once the portfolio mounts', () => {
    const originalUrl = window.location.href;
    const originalScroll = HTMLElement.prototype.scrollIntoView;
    const scroll = vi.fn();
    HTMLElement.prototype.scrollIntoView = scroll;
    try {
      window.history.replaceState(null, '', '/#projects');
      renderAt(['/#projects']);
      expect(scroll.mock.contexts).toContain(screen.getByRole('region', { name: 'Projects' }));
    } finally {
      window.history.replaceState(null, '', originalUrl);
      HTMLElement.prototype.scrollIntoView = originalScroll;
    }
  });

  it('varies greetings with local time and keeps rapid taps from queuing replies', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 5, 5, 9));
    try {
      const { container } = renderAt(['/']);
      const button = screen.getByRole('button', { name: 'Ganesh Seshagiri' });
      const response = container.querySelector('.portrait-response')!;
      fireEvent.click(button);
      act(() => void vi.advanceTimersByTime(650));
      expect(response).toHaveTextContent(/morning/i);

      const seen = new Set([response.textContent]);
      for (let i = 0; i < 6; i++) {
        fireEvent.click(button);
        fireEvent.click(button);
        act(() => void vi.advanceTimersByTime(250));
        expect(response.textContent).toBeTruthy();
        expect(seen.has(response.textContent)).toBe(false);
        seen.add(response.textContent);
      }

      fireEvent.click(screen.getByRole('button', { name: 'TypeScript' }));
      fireEvent.click(button);
      act(() => void vi.advanceTimersByTime(700));
      expect(response).toHaveTextContent('TypeScript');
      act(() => void vi.advanceTimersByTime(6000));
      expect(response).toBeEmptyDOMElement();
    } finally {
      vi.useRealTimers();
    }
  });

  it('renders the stack and contact icons', () => {
    vi.useFakeTimers();
    const { container } = renderAt(['/'], true);

    expect(screen.queryByText(/sganesh\.is-a\.dev/i)).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1, name: 'Ganesh Seshagiri' })).toBeInTheDocument();
    expect(screen.getAllByText('Backend Developer')).toHaveLength(1);
    expect(screen.getByText('Open to work')).toBeInTheDocument();
    const signature = screen.getByRole('button', { name: 'Replay Gannu signature' });
    expect(signature.closest('footer')).toBeInTheDocument();
    const firstStroke = signature.querySelector('path');
    fireEvent.click(signature);
    expect(signature.querySelector('path')).not.toBe(firstStroke);

    expect(screen.queryByRole('tablist')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Languages & Runtime' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Backend & Databases' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Security & Validation' })).not.toBeInTheDocument();

    const pfpButton = screen.getByRole('button', { name: 'Ganesh Seshagiri' });
    expect(within(pfpButton).getByRole('img', { name: 'Portrait of Ganesh Seshagiri' })).toBeInTheDocument();
    fireEvent.click(pfpButton);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    act(() => void vi.advanceTimersByTime(700));
    expect(screen.getByText(/Gannu’s my nickname|found my signature/)).toBeInTheDocument();
    act(() => void vi.advanceTimersByTime(6000));
    expect(container.querySelector('.portrait-response')).toBeEmptyDOMElement();
    vi.useRealTimers();

    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    expect(within(primaryNav).getAllByRole('link')).toHaveLength(6);
    expect(within(primaryNav).getByRole('link', { name: 'Likes' })).toHaveAttribute('href', '#likes');
    const likes = screen.getByRole('region', { name: 'Things I like' });
    expect(within(likes).getAllByRole('listitem').map((item) => item.textContent)).toEqual([
      'Movies & web series', 'Biryani', 'Chai',
    ]);

    const stackRegion = screen.getByRole('region', { name: 'Stack' });
    expect(within(stackRegion).getAllByRole('button', { name: 'Node.js' })).toHaveLength(1);
    expect(within(stackRegion).getAllByRole('button', { name: 'Zod' })).toHaveLength(1);
    expect(container.querySelectorAll('img.thesvg-mark').length).toBeGreaterThanOrEqual(8);

    const projectsRegion = screen.getByRole('region', { name: 'Projects' });
    expect(within(projectsRegion).getByRole('button', { name: 'Fullstack Ledger' })).toBeInTheDocument();

    const contactRegion = screen.getByRole('region', { name: 'Contact' });
    const emailLink = within(contactRegion).getByRole('link', { name: /heygannu15@gmail\.com/i });
    expect(emailLink).toHaveAttribute('href', 'mailto:heygannu15@gmail.com');
    for (const link of within(contactRegion).getAllByRole('link')) {
      expect(link.firstElementChild).toHaveAttribute('aria-hidden', 'true');
      expect(link.firstElementChild?.matches('img, svg')).toBe(true);
    }
  });

  it('syncs stack selection with project stack and expands project details on title click', () => {
    renderAt(['/']);

    const stackRegion = screen.getByRole('region', { name: 'Stack' });
    const jwtItem = within(stackRegion).getByRole('button', {
      name: 'Authentication & Authorization (JWT)',
    });
    fireEvent.click(jwtItem);
    expect(jwtItem).toHaveAttribute('aria-pressed', 'true');

    const projectStack = screen.getByRole('group', { name: 'Fullstack Ledger stack' });
    expect(within(projectStack).getByRole('button', { name: 'JWT' })).toHaveAttribute(
      'data-active',
      'true',
    );

    const projectTitleBtn = screen.getByRole('button', { name: 'Fullstack Ledger' });
    expect(projectTitleBtn).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(projectTitleBtn);
    expect(projectTitleBtn).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Atomic money transfers')).toBeInTheDocument();
  });

  it('renders floating mobile navigation panel without clipping and only one theme switcher', () => {
    const originalMatchMedia = window.matchMedia;
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === '(max-width: 859px)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    try {
      renderAt(['/']);
      expect(screen.queryByRole('radiogroup')).toBeNull();

      const mobileNavRegion = screen.getByRole('region', { name: 'Mobile navigation' });
      const trigger = within(mobileNavRegion).getByRole('button', {
        name: /Section menu, current section Profile/i,
      });
      expect(trigger).toHaveAttribute('aria-expanded', 'false');

      fireEvent.click(trigger);
      expect(trigger).toHaveAttribute('aria-expanded', 'true');

      const panel = within(mobileNavRegion).getByRole('navigation', { name: 'Primary' });
      expect(within(panel).getByRole('link', { name: 'Likes' })).toHaveAttribute('href', '#likes');
      expect(within(panel).getByRole('radiogroup', { name: 'Color theme' })).toBeInTheDocument();
      expect(within(panel).getByRole('link', { name: /Contact/i })).toBeInTheDocument();

      fireEvent.click(within(panel).getByRole('link', { name: /Projects/i }));
      expect(trigger).toHaveAttribute('aria-expanded', 'false');
      expect(trigger).toHaveTextContent('Projects');
    } finally {
      window.matchMedia = originalMatchMedia;
    }
  });

  it('redirects legacy multi-page routes cleanly to the single-page portfolio', () => {
    renderAt(['/projects']);
    expect(screen.getByRole('heading', { level: 1, name: 'Ganesh Seshagiri' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'Projects' })).toBeInTheDocument();
  });
});

describe('Appearance engine & light/dark mode toggle', () => {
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

  it('switches between light, dark, and system themes via single UI control', () => {
    window.localStorage.removeItem('gs-portfolio-theme');
    renderAt(['/']);

    const radiogroup = screen.getByRole('radiogroup', { name: 'Color theme' });
    expect(screen.getAllByRole('radiogroup', { name: 'Color theme' })).toHaveLength(1);

    fireEvent.click(within(radiogroup).getByRole('radio', { name: 'Dark theme' }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme-mode')).toBe('dark');

    fireEvent.click(within(radiogroup).getByRole('radio', { name: 'Light theme' }));
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.documentElement.getAttribute('data-theme-mode')).toBe('light');
  });

  it('highlights Contact when scrolled to the bottom of the page', () => {
    vi.useFakeTimers();
    renderAt(['/']);

    Object.defineProperty(document.documentElement, 'scrollHeight', {
      value: 2000,
      configurable: true,
    });
    Object.defineProperty(window, 'innerHeight', {
      value: 800,
      configurable: true,
    });
    Object.defineProperty(window, 'scrollY', {
      value: 1200,
      configurable: true,
    });

    fireEvent.scroll(window);
    act(() => {
      vi.advanceTimersByTime(32);
    });

    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    expect(within(primaryNav).getByRole('link', { name: 'Contact' })).toHaveAttribute(
      'aria-current',
      'location',
    );
    vi.useRealTimers();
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

describe('ProfileAvatar fallback', () => {
  it('falls back gracefully to GS monogram when image loading fails', () => {
    render(<ProfileAvatar />);
    const img = screen.getByRole('img', { name: 'Portrait of Ganesh Seshagiri' });
    expect(img).toBeInTheDocument();
    fireEvent.error(img);
    expect(screen.queryByRole('img', { name: 'Portrait of Ganesh Seshagiri' })).not.toBeInTheDocument();
    expect(screen.getByText('GS')).toBeInTheDocument();
  });
});
