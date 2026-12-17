import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import './styles/globals.css';
import './styles/sheet.css';

async function start() {
  const admin = location.pathname.replace(/\/$/, '') === '/admin';
  const content = admin
    ? null
    : await fetch('/api/content', { signal: AbortSignal.timeout(5000) })
        .then(async (response) => {
          if (!response.ok) throw new Error('Unavailable');
          return response.headers.get('content-type')?.includes('application/json')
            ? response.json()
            : null;
        })
        .catch(() => undefined);
  if (!admin && content === undefined) {
    document.getElementById('root')!.textContent =
      'Portfolio unavailable. Please refresh to try again.';
    return;
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App content={content ?? undefined} />
    </StrictMode>,
  );
}
void start();
