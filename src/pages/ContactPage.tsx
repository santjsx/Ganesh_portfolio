import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Link2 } from 'lucide-react';
import { GitHubLogo, GmailLogo, LinkedInLogo } from '@/components/icons/BrandIcons';
import { PortraitButton } from '@/components/profile/PortraitButton';
import { LINKS } from '@/data/links';
import { PROFILE } from '@/data/profile';
import { useFeedback } from '@/features/feedback/FeedbackContext';
import { useClipboard } from '@/hooks/useClipboard';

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
  const portfolioUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://ganeshseshagiri.pages.dev';

  useEffect(() => {
    document.title = 'Contact — Ganesh Seshagiri';
  }, []);

  const handleCopyEmail = async () => {
    const ok = await emailCopy.copy(LINKS.email);
    notify(ok ? 'Email copied' : 'Unable to copy', ok ? 'success' : 'error', 2200);
  };

  const handleCopyLink = async () => {
    const ok = await linkCopy.copy(portfolioUrl);
    notify(ok ? 'Link copied' : 'Unable to copy', ok ? 'success' : 'error', 2200);
  };

  return (
    <>
      <header className="ed-card-dark subpage-hero-pad">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <PortraitButton />
            <div>
              <h1 className="ed-display-title">
                {PROFILE.name}
              </h1>
              <p className="mt-1 text-[0.88rem] text-white/75">{PROFILE.role}</p>
            </div>
          </div>

          <a href={`mailto:${LINKS.email}`} className="ed-pill-btn ed-pill-light ed-pill-compact">
            <GmailLogo size={14} />
            <span>Email Directly</span>
          </a>
        </div>

        <p className="mt-6 inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-white/[0.08] border border-white/[0.12] text-[0.8rem] text-white/90">
          <span className="availability-dot" aria-hidden="true" />
          <span>{PROFILE.availability}</span>
        </p>
      </header>

      <section aria-label="Contact Actions" className="contact-cards-grid">
        <div className="ed-card-silver flex flex-col justify-between gap-6 min-h-[168px]">
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/[0.06] text-[var(--silver-ink)]">
              <GmailLogo size={17} />
            </span>
            <button
              type="button"
              data-testid="copy-email-btn"
              onClick={() => {
                void handleCopyEmail();
              }}
              className="ed-pill-btn ed-pill-dark ed-pill-compact"
            >
              {emailCopy.status === 'copied' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#30d158]" aria-hidden="true" />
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

          <a href={`mailto:${LINKS.email}`} className="group block">
            <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-[var(--silver-quiet)]">
              Email
            </span>
            <span className="block mt-1 text-[0.98rem] font-semibold text-[var(--silver-ink)] group-hover:underline underline-offset-4 break-all">
              {LINKS.email}
            </span>
          </a>
        </div>

        <a
          href={LINKS.github}
          target="_blank"
          rel="noopener noreferrer"
          className="ed-card-dark flex flex-col justify-between gap-6 min-h-[168px] transition-transform duration-200 hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.1] text-white">
              <GitHubLogo size={18} />
            </span>
            <ArrowUpRight className="w-4 h-4 text-white/65" aria-hidden="true" />
          </div>
          <div>
            <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-white/60">
              GitHub
            </span>
            <span className="block mt-1 text-[0.98rem] font-semibold text-white break-all">
              {LINKS.github.replace(/^https?:\/\//, '')}
            </span>
          </div>
        </a>

        <a
          href={LINKS.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="ed-card-dark flex flex-col justify-between gap-6 min-h-[168px] transition-transform duration-200 hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.1] text-white">
              <LinkedInLogo size={17} />
            </span>
            <ArrowUpRight className="w-4 h-4 text-white/65" aria-hidden="true" />
          </div>
          <div>
            <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-white/60">
              LinkedIn
            </span>
            <span className="block mt-1 text-[0.98rem] font-semibold text-white break-all">
              linkedin.com/in/sganesh15
            </span>
          </div>
        </a>

        <div className="ed-card-silver flex flex-col justify-between gap-6 min-h-[168px]">
          <div className="flex items-start justify-between gap-3">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-black/[0.06] text-[var(--silver-ink)]">
              <Link2 className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
            </span>
            <button
              type="button"
              data-testid="copy-link-btn"
              onClick={() => {
                void handleCopyLink();
              }}
              className="ed-pill-btn ed-pill-ghost-silver ed-pill-compact"
            >
              {linkCopy.status === 'copied' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#30d158]" aria-hidden="true" />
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
          <div>
            <span className="block text-[0.72rem] uppercase tracking-[0.1em] text-[var(--silver-quiet)]">
              Portfolio Link
            </span>
            <span className="block mt-1 text-[0.95rem] font-semibold text-[var(--silver-ink)] break-all">
              {portfolioUrl}
            </span>
          </div>
        </div>

        {showManualCopy ? (
          <div
            role="status"
            className="ed-card-silver col-span-full flex flex-col gap-1 text-[0.84rem] text-[var(--silver-quiet)]"
          >
            <span>Clipboard unavailable. Copy manually:</span>
            {(emailCopy.status === 'error' || stateError) && (
              <code className="font-mono text-[var(--silver-ink)] select-all">{LINKS.email}</code>
            )}
            {linkCopy.status === 'error' && (
              <code className="font-mono text-[var(--silver-ink)] select-all">{portfolioUrl}</code>
            )}
          </div>
        ) : null}
      </section>
    </>
  );
}
