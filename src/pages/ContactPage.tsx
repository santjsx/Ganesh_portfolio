import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Link2 } from 'lucide-react';
import { GitHubLogo, GmailLogo, LinkedInLogo } from '@/components/icons/BrandIcons';
import { ProfileSheet } from '@/components/Sheet';
import { LINKS } from '@/data/links';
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

  const portfolioUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://sganesh.is-a.dev';

  useEffect(() => {
    document.title = 'Contact — Ganesh Seshagiri';
  }, []);

  const handleCopyEmail = async () => {
    const ok = await emailCopy.copy(LINKS.email);
    notify(ok ? 'Email copied' : 'Select the email address to copy it manually', ok ? 'success' : 'error', 2200);
  };

  const handleCopyLink = async () => {
    const ok = await linkCopy.copy(portfolioUrl);
    notify(ok ? 'Link copied' : 'Select the portfolio link to copy it manually', ok ? 'success' : 'error', 2200);
  };

  return (
    <ProfileSheet title="Contact" label="Contact Actions">
      <div className="channel">
        <a href={`mailto:${LINKS.email}`}>
          <GmailLogo size={18} /><span>Email<small className="select-all">{LINKS.email}</small></span>
        </a>
        <button aria-label="Copy email" data-testid="copy-email-btn" onClick={handleCopyEmail}>
          {emailCopy.status === 'copied' ? <Check /> : <Copy />}
        </button>
      </div>
      <a className="channel" href={LINKS.github} target="_blank" rel="noreferrer">
        <GitHubLogo size={18} /><span>GitHub<small>{LINKS.github.replace('https://', '')}</small></span>
        <ArrowUpRight />
      </a>
      <a className="channel" href={LINKS.linkedin} target="_blank" rel="noreferrer">
        <LinkedInLogo size={18} /><span>LinkedIn<small>linkedin.com/in/sganesh15</small></span>
        <ArrowUpRight />
      </a>
      <div className="channel">
        <Link2 /><span>Portfolio<small className="select-all">{portfolioUrl}</small></span>
        <button aria-label="Copy portfolio link" data-testid="copy-link-btn" onClick={handleCopyLink}>
          {linkCopy.status === 'copied' ? <Check /> : <Copy />}
        </button>
      </div>
      {stateError && <span role="status" className="sr-only">Select the email address to copy it manually.</span>}
    </ProfileSheet>
  );
}
