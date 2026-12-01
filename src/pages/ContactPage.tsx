import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Link2, Mail } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { LINKS } from '@/data/links';
import { ProfileAvatar } from '@/components/profile/ProfileAvatar';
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
  const linkCopy = useClipboard();
  const { notify } = useFeedback();

  const stateError =
    typeof location.state === 'object' &&
    location.state !== null &&
    'clipboardFailed' in location.state &&
    Boolean((location.state as { clipboardFailed?: boolean }).clipboardFailed);

  const showManualCopy = emailCopy.status === 'error' || linkCopy.status === 'error' || stateError;
  const portfolioUrl = typeof window !== 'undefined' ? window.location.origin : 'https://ganeshseshagiri.pages.dev';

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

  const handleCopyLink = async () => {
    const ok = await linkCopy.copy(portfolioUrl);
    if (ok) {
      notify('Link copied', 'success', 2200);
    } else {
      notify('Unable to copy', 'error', 2600);
    }
  };

  return (
    <>
      <header className="apple-surface p-4 sm:p-[var(--surface-padding)]">
        <div className="flex items-center gap-3.5">
          <ProfileAvatar size="md" decorative eager />
          <div>
            <h1 className="text-[clamp(1.5rem,3.5vw,1.75rem)] font-semibold tracking-[-0.025em] leading-tight text-[var(--text-primary)]">
              {PROFILE.name}
            </h1>
            <p className="text-[13px] text-[var(--text-secondary)]">
              {PROFILE.role}
            </p>
          </div>
        </div>

        <p className="mt-3 inline-flex items-center gap-2 text-[13px] text-[var(--text-secondary)]">
          <span className="w-2 h-2 rounded-full bg-[var(--success)] shrink-0" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </p>
      </header>

      <section aria-label="Contact Actions" className="apple-group">
        <div className="apple-row p-4 flex flex-wrap items-center justify-between gap-3">
          <a
            href={`mailto:${LINKS.email}`}
            className="flex items-center gap-3 min-w-0 flex-1 group"
          >
            <span
              className="w-9 h-9 rounded-[10px] bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Mail className="w-4 h-4" strokeWidth={2} />
            </span>
            <span className="min-w-0">
              <span className="block text-[12px] text-[var(--text-tertiary)]">Email</span>
              <span className="block text-[14px] font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate">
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
          className="apple-row p-4 flex items-center justify-between gap-3 hover:bg-[var(--surface-hover)] transition-colors"
        >
          <span className="flex items-center gap-3 min-w-0">
            <span
              className="w-9 h-9 rounded-[10px] bg-[var(--surface-secondary)] border border-[var(--separator)] text-[var(--text-primary)] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <GitHubGlyph />
            </span>
            <span className="min-w-0">
              <span className="block text-[12px] text-[var(--text-tertiary)]">GitHub</span>
              <span className="block text-[14px] font-medium text-[var(--text-primary)] truncate">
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
          className="apple-row p-4 flex items-center justify-between gap-3 hover:bg-[var(--surface-hover)] transition-colors"
        >
          <span className="flex items-center gap-3 min-w-0">
            <span
              className="w-9 h-9 rounded-[10px] bg-[var(--surface-secondary)] border border-[var(--separator)] text-[var(--text-primary)] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <LinkedInGlyph />
            </span>
            <span className="min-w-0">
              <span className="block text-[12px] text-[var(--text-tertiary)]">LinkedIn</span>
              <span className="block text-[14px] font-medium text-[var(--text-primary)] truncate">
                linkedin.com/in/sganesh15
              </span>
            </span>
          </span>
          <ArrowUpRight className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" aria-hidden="true" />
        </a>

        <div className="apple-row p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <span
              className="w-9 h-9 rounded-[10px] bg-[var(--surface-secondary)] border border-[var(--separator)] text-[var(--text-primary)] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Link2 className="w-4 h-4" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <span className="block text-[12px] text-[var(--text-tertiary)]">Portfolio Link</span>
              <span className="block text-[13.5px] font-medium text-[var(--text-primary)] truncate">
                {portfolioUrl}
              </span>
            </div>
          </div>

          <button
            type="button"
            data-testid="copy-link-btn"
            onClick={() => {
              void handleCopyLink();
            }}
            className="apple-btn apple-btn-secondary apple-btn-compact shrink-0"
          >
            {linkCopy.status === 'copied' ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--success)]" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>

        {showManualCopy ? (
          <div
            role="status"
            className="apple-row px-4 py-3 bg-[var(--surface-secondary)] text-[12.5px] text-[var(--text-secondary)] flex flex-col gap-1"
          >
            <span>Clipboard unavailable. Copy manually:</span>
            <code className="font-mono text-[var(--text-primary)] select-all">{LINKS.email}</code>
          </div>
        ) : null}
      </section>
    </>
  );
}
