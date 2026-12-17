import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react';
import { Signature } from '@/components/Signature';
import type { Snapshot } from '@/data/schema';
import { api, ApiError, message } from './api';
import './admin.css';

const Editor = lazy(() => import('./Editor'));
type Session = Snapshot & { expires: number };

export default function Admin() {
  const [session, setSession] = useState<Session | null>(null);
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState('');
  const [show, setShow] = useState(false);

  useEffect(() => {
    document.title = 'Studio · Gannu';
    let active = true;
    api<Session>('editor')
      .then((result) => {
        if (active) setSession(result);
      })
      .catch((err) => {
        if (active && (!(err instanceof ApiError) || err.status !== 401)) setError(message(err));
      })
      .finally(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    if (!session) return;
    function lock() {
      setSession(null);
      setError('Session ended. Sign in again.');
    }
    const channel =
      typeof BroadcastChannel === 'function' ? new BroadcastChannel('studio-session') : null;
    if (channel) channel.onmessage = lock;
    const timer = window.setTimeout(lock, Math.max(0, session.expires * 1000 - Date.now()));
    function check() {
      if (document.visibilityState === 'visible' && Date.now() >= session!.expires * 1000) lock();
    }
    document.addEventListener('visibilitychange', check);
    return () => {
      channel?.close();
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', check);
    };
  }, [session]);

  if (session)
    return (
      <Suspense fallback={<p className="studio-wait">Opening editor…</p>}>
        <Editor
          session={session}
          onLock={() => {
            setSession(null);
            if (typeof BroadcastChannel === 'function') {
              const channel = new BroadcastChannel('studio-session');
              channel.postMessage('logout');
              channel.close();
            }
          }}
        />
      </Suspense>
    );
  return (
    <main className="studio login-screen">
      <a href="/" className="studio-back">
        <ArrowLeft size={16} />
        Portfolio
      </a>
      <form
        className="studio-login"
        onSubmit={async (e) => {
          e.preventDefault();
          if (busy) return;
          const form = e.currentTarget;
          const password = new FormData(form).get('password');
          setBusy(true);
          setError('');
          try {
            await api('session', 'POST', { password });
            form.reset();
            setShow(false);
            setSession(await api<Session>('editor'));
          } catch (err) {
            setError(message(err));
          } finally {
            setBusy(false);
          }
        }}
      >
        <Signature onReplay={() => {}} />
        <h1>Portfolio studio</h1>
        <p>Sign in to edit your portfolio.</p>
        <input name="username" autoComplete="username" value="admin" type="hidden" />
        <label htmlFor="password">Password</label>
        <div className="password-field">
          <LockKeyhole size={16} />
          <input
            required
            id="password"
            name="password"
            autoComplete="current-password"
            type={show ? 'text' : 'password'}
            placeholder="Enter password"
            maxLength={512}
          />
          <button
            aria-label={show ? 'Hide password' : 'Show password'}
            type="button"
            onClick={() => setShow(!show)}
          >
            {show ? <EyeOff size={17} /> : <Eye size={17} />}
          </button>
        </div>
        {error && <p role="alert">{error}</p>}
        <button type="submit" className="primary" disabled={busy}>
          {busy ? 'Checking…' : 'Sign in'}
          <ArrowRight size={16} />
        </button>
      </form>
    </main>
  );
}
