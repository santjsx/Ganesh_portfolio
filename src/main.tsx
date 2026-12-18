import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import './styles/globals.css';
import './styles/sheet.css';

let intro = document.getElementById('signature-intro');
const events = new AbortController();

function dismissIntro() {
  events.abort();
  intro?.remove();
  intro = null;
}

if (intro?.hasAttribute('data-playing') && typeof intro.getAnimations === 'function') {
  for (const event of ['pointerdown', 'keydown', 'wheel', 'hashchange']) {
    window.addEventListener(event, dismissIntro, { passive: true, signal: events.signal });
  }
} else {
  dismissIntro();
}

async function revealPortfolio(overlay: HTMLElement) {
  const signature = overlay.querySelector('svg');
  const heading = document.getElementById('profile-name');
  if (signature && heading) {
    // Measure the actual letters, since the heading spans the whole column.
    const range = document.createRange();
    range.selectNodeContents(heading);
    const target = range.getBoundingClientRect();
    const source = signature.getBoundingClientRect();
    if (target.width && source.width && target.top >= 0 && target.bottom <= innerHeight) {
      const x = target.left + target.width / 2 - (source.left + source.width / 2);
      const y = target.top + target.height / 2 - (source.top + source.height / 2);
      await signature.animate(
        [
          { transform: 'none' },
          { transform: `translate(${x}px, ${y}px) scale(${target.width / source.width})` },
        ],
        { delay: 120, duration: 440, easing: 'cubic-bezier(.55, 0, .16, 1)', fill: 'forwards' },
      ).finished;
      if (!overlay.isConnected) return;
      // Clear the ink before the typeset name appears in the same space.
      signature.animate({ opacity: [1, 0] }, { duration: 80, fill: 'forwards' });
      heading.animate({ opacity: [0, 1] }, { delay: 80, duration: 180, fill: 'backwards' });
    }
  }
  if (!overlay.isConnected) return;
  overlay.dataset.playing = 'reveal';
  await overlay.animate({ opacity: [1, 0] }, { duration: 240, easing: 'ease-out' }).finished;
}

// Wait for both the real page commit and the pen strokes, in either order.
function IntroHandoff() {
  useEffect(() => {
    if (!intro?.isConnected) return;
    let active = true;
    const strokes = intro.getAnimations({ subtree: true });
    Promise.allSettled(strokes.map(stroke => stroke.finished)).then(() => {
      if (!active || !intro?.isConnected) return;
      if (!intro.getClientRects().length) return dismissIntro();
      revealPortfolio(intro).then(dismissIntro, dismissIntro);
    });
    return () => { active = false; };
  }, []);
  return null;
}

async function loadPortfolio() {
  const snapshot = document.getElementById('portfolio-content');
  if (snapshot?.textContent) {
    snapshot.remove();
    return JSON.parse(snapshot.textContent);
  }
  // The standalone Vite server serves the static shell without Pages Functions.
  return fetch('/api/content', { signal: AbortSignal.timeout(5000) })
    .then((response) => {
      if (!response.ok) throw new Error('Unavailable');
      return response.headers.get('content-type')?.includes('application/json')
        ? response.json()
        : null;
    })
    .catch(() => undefined);
}

async function start() {
  const admin = location.pathname.replace(/\/$/, '') === '/admin';
  const content = admin ? null : await loadPortfolio();
  if (!admin && content === undefined) {
    dismissIntro();
    document.getElementById('root')!.textContent =
      'Portfolio unavailable. Please refresh to try again.';
    return;
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App content={content ?? undefined} />
      <IntroHandoff />
    </StrictMode>,
  );
}
void start();
