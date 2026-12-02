import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { LINKS } from '@/data/links';
import { useClipboard } from '@/hooks/useClipboard';
import { useFeedback } from '@/features/feedback/FeedbackContext';

function GitHubGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedInGlyph() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function ContactPage() {
  const location = useLocation();
  const emailCopy = useClipboard();
  const { notify } = useFeedback();

  const stateError =
    typeof location.state === 'object' &&
    location.state !== null &&
    'clipboardFailed' in location.state &&
    Boolean((location.state as { clipboardFailed?: boolean }).clipboardFailed);

  const showManualCopy = emailCopy.status === 'error' || stateError;

  useEffect(() => {
    document.title = 'Contact — Ganesh Seshagiri';
  }, []);

  const handleCopyEmail = async () => {
    const ok = await emailCopy.copy(LINKS.email);
    if (ok) {
      notify('Email copied', 'success', 2200);
    } else {
      notify('Unable to copy', 'error', 2600);
    }
  };

  return (
    <>
      <header className="apple-surface p-4 sm:p-[var(--surface-padding)]">
        <h1 className="type-heading text-[var(--text-primary)]">
          Contact
        </h1>
        <p className="mt-[var(--space-1)] type-body text-[var(--text-secondary)]">
          {PROFILE.availability}
        </p>
      </header>

      <section aria-label="Contact Actions" className="apple-group">
        <div className="apple-row p-4 sm:px-[var(--surface-padding)] flex flex-wrap items-center justify-between gap-[var(--space-3)]">
          <a
            href={`mailto:${LINKS.email}`}
            className="flex items-center gap-[var(--space-3)] min-w-0 flex-1 group touch-manipulation"
          >
            <span
              className="w-9 h-9 rounded-[10px] bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Mail className="w-4 h-4" strokeWidth={2} />
            </span>
            <span className="min-w-0">
              <span className="block type-secondary text-[var(--text-tertiary)]">Email</span>
              <span className="block type-body font-medium text-[var(--text-primary)] [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-[var(--accent)] transition-colors truncate">
                {LINKS.email}
              </span>
            </span>
          </a>

          <button
            type="button"
            data-testid="copy-email-btn"
            onClick={() => {
              void handleCopyEmail();
            }}
            className="apple-btn apple-btn-secondary apple-btn-compact shrink-0"
          >
            {emailCopy.status === 'copied' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--success)]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="apple-row apple-row-interactive p-4 sm:px-[var(--surface-padding)] flex items-center justify-between gap-[var(--space-3)]"
        >
          <span className="flex items-center gap-[var(--space-3)] min-w-0">
            <span
              className="w-9 h-9 rounded-[10px] bg-[var(--surface-secondary)] border border-[var(--separator)] text-[var(--text-primary)] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <GitHubGlyph />
            </span>
            <span className="min-w-0">
              <span className="block type-secondary text-[var(--text-tertiary)]">GitHub</span>
              <span className="block type-body font-medium text-[var(--text-primary)] truncate">
                {LINKS.github.replace(/^https?:\/\//, '')}
              </span>
            </span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" aria-hidden="true" />
        </a>

        <a
          href={LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="apple-row apple-row-interactive p-4 sm:px-[var(--surface-padding)] flex items-center justify-between gap-[var(--space-3)]"
        >
          <span className="flex items-center gap-[var(--space-3)] min-w-0">
            <span
              className="w-9 h-9 rounded-[10px] bg-[var(--surface-secondary)] border border-[var(--separator)] text-[var(--text-primary)] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <LinkedInGlyph />
            </span>
            <span className="min-w-0">
              <span className="block type-secondary text-[var(--text-tertiary)]">LinkedIn</span>
              <span className="block type-body font-medium text-[var(--text-primary)] truncate">
                linkedin.com/in/sganesh15
              </span>
            </span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" aria-hidden="true" />
        </a>

        {showManualCopy ? (
          <div
            role="status"
            className="apple-row px-4 py-[var(--space-3)] sm:px-[var(--surface-padding)] bg-[var(--surface-secondary)] type-secondary text-[var(--text-secondary)] flex flex-col gap-[var(--space-1)]"
          >
            <span>Clipboard unavailable. Copy manually:</span>
            <code className="font-mono text-[var(--text-primary)] select-all">{LINKS.email}</code>
          </div>
        ) : null}
      </section>
    </>
  );
}
