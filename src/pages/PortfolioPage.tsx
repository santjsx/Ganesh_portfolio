import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronUp,
  Copy,
  Heart,
  Menu,
  Plus,
} from 'lucide-react';
import { TechLogoImg } from '@/components/icons/BrandIcons';
import { ProfileAvatar } from '@/components/profile/ProfileAvatar';
import { Signature } from '@/components/Signature';
import { Interests } from '@/components/Interests';
import { ThemeSwitcher } from '@/components/ThemeControl';
import { LINKS } from '@/data/links';
import { PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { useFeedback } from '@/features/feedback/FeedbackContext';
import { useClipboard } from '@/hooks/useClipboard';
import { useLenis } from '@/hooks/useLenis';

type SectionId = 'profile' | 'stack' | 'projects' | 'about' | 'likes' | 'contact';

const SECTIONS: readonly { id: SectionId; label: string }[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'stack', label: 'Stack' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'likes', label: 'Likes' },
  { id: 'contact', label: 'Contact' },
];

const MOBILE_QUERY = '(max-width: 859px)';

function subscribeViewport(onChange: () => void): () => void {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => undefined;
  }
  const media = window.matchMedia(MOBILE_QUERY);
  if (typeof media.addEventListener === 'function') {
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }
  media.addListener(onChange);
  return () => media.removeListener(onChange);
}

function getMobileSnapshot(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(MOBILE_QUERY).matches;
}

function normalizeTechKey(name: string): string {
  if (name === 'Authentication & Authorization (JWT)') return 'JWT';
  return name;
}

function isTechMatch(a: string | null, b: string): boolean {
  if (!a) return false;
  return normalizeTechKey(a) === normalizeTechKey(b);
}

export function PortfolioPage() {
  const isMobile = useSyncExternalStore(subscribeViewport, getMobileSnapshot, () => false);
  const [activeSection, setActiveSection] = useState<SectionId>('profile');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [openProjectSlug, setOpenProjectSlug] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0.14);
  const [markerY, setMarkerY] = useState(0);
  const [reply, setReply] = useState<string | null>(null);
  const taps = useRef({ time: 0, count: 0 });

  const railNavRef = useRef<HTMLElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const pfpTimerRef = useRef<number | null>(null);
  const navLockedRef = useRef(false);
  const navLockTimerRef = useRef<number | null>(null);
  const emailCopy = useClipboard();
  const { feedback, notify } = useFeedback();
  const { scrollToTop, scrollToTarget } = useLenis();

  const stackItems = PROFILE.skillGroups.flatMap((group) => group.items);
  const activeLabel =
    SECTIONS.find((section) => section.id === activeSection)?.label ?? 'Profile';

  useEffect(() => {
    document.title = `${PROFILE.name} — ${PROFILE.role}`;
  }, []);

  useEffect(() => {
    return () => {
      if (pfpTimerRef.current !== null) {
        window.clearTimeout(pfpTimerRef.current);
      }
      if (navLockTimerRef.current !== null) {
        window.clearTimeout(navLockTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) return undefined;
    const panel = document.getElementById('mobile-nav-panel');
    panel?.querySelector<HTMLElement>('[aria-current]')?.focus({ preventScroll: true });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileNavOpen(false);
        requestAnimationFrame(() => {
          mobileTriggerRef.current?.focus({ preventScroll: true });
        });
      }
    };
    const unsubscribe = subscribeViewport(() => setMobileNavOpen(false));
    window.addEventListener('keydown', onKeyDown);
    return () => {
      unsubscribe();
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileNavOpen]);

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    let rafId: number | null = null;

    const updateScrollState = () => {
      rafId = null;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const viewHeight = window.innerHeight;
      const maxScroll = Math.max(0, docHeight - viewHeight);

      if (maxScroll > 0) {
        setScrollProgress(Math.min(1, Math.max(0.14, scrollY / maxScroll)));
      } else {
        setScrollProgress(1);
      }

      if (navLockedRef.current) return;

      if (scrollY <= 4) {
        setActiveSection(SECTIONS[0].id);
        return;
      }

      if (maxScroll > 0 && scrollY + viewHeight >= docHeight - 24) {
        setActiveSection(SECTIONS[SECTIONS.length - 1].id);
        return;
      }

      const anchorY = Math.min(200, viewHeight * 0.28);
      let current: SectionId = SECTIONS[0].id;
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= anchorY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = requestAnimationFrame(updateScrollState);
      }
    };

    const clearNavLock = () => {
      navLockedRef.current = false;
      if (navLockTimerRef.current !== null) {
        window.clearTimeout(navLockTimerRef.current);
        navLockTimerRef.current = null;
      }
    };

    updateScrollState();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('wheel', clearNavLock, { passive: true });
    window.addEventListener('touchstart', clearNavLock, { passive: true });
    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('wheel', clearNavLock);
      window.removeEventListener('touchstart', clearNavLock);
    };
  }, []);

  useLayoutEffect(() => {
    const nav = railNavRef.current;
    if (!nav) return;
    const activeLink = nav.querySelector<HTMLAnchorElement>('[data-active="true"]');
    const idx = Math.max(
      0,
      SECTIONS.findIndex((section) => section.id === activeSection),
    );
    const measuredTop = activeLink ? activeLink.offsetTop : 0;
    setMarkerY(measuredTop > 0 || idx === 0 ? measuredTop : idx * 32);
  }, [activeSection, isMobile]);

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault();
    if (navLockTimerRef.current !== null) {
      window.clearTimeout(navLockTimerRef.current);
    }
    navLockedRef.current = true;
    navLockTimerRef.current = window.setTimeout(() => {
      navLockedRef.current = false;
      navLockTimerRef.current = null;
    }, 650);
    setActiveSection(id);
    setMobileNavOpen(false);
    mobileTriggerRef.current?.focus({ preventScroll: true });
    scrollToTarget(`#${id}`);
  };

  const handlePfpClick = () => {
    if (pfpTimerRef.current !== null) window.clearTimeout(pfpTimerRef.current);
    const now = Date.now();
    const previous = taps.current;
    const count = now - previous.time < 6000 ? previous.count + 1 : 1;
    taps.current = { time: now, count };

    const greeting = previous.count ? 'Hey, welcome back!' : 'Hey, I’m Ganesh!';
    const followUps = [
      'Yep, still here.',
      'Testing my API?',
      '200 OK. You got me.',
      'Your turn. Say hi?',
    ];
    const message = count === 1 ? greeting : followUps[(count - 2) % followUps.length];

    setReply('');
    pfpTimerRef.current = window.setTimeout(() => {
      setReply(message);
      pfpTimerRef.current = window.setTimeout(() => {
        setReply(null);
        pfpTimerRef.current = null;
      }, 3000);
    }, count === 1 ? 480 : 300);
  };

  const handleCopyEmail = async () => {
    const ok = await emailCopy.copy(LINKS.email);
    notify(
      ok ? 'Email copied' : 'Select the email address to copy it manually',
      ok ? 'success' : 'error',
      2200,
    );
  };

  const toggleTech = (tech: string) => {
    setSelectedTech((prev) => (isTechMatch(prev, tech) ? null : tech));
  };

  const toggleProject = (slug: string) => {
    setOpenProjectSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="page-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="page-frame">
        {/* Desktop left rail */}
        {!isMobile && (
          <aside className="rail" aria-label="Section navigation">
            <div className="rail-nav-wrap">
              <div className="rail-progress-track" aria-hidden="true">
                <div
                  className="rail-progress-fill"
                  style={{ '--scroll-progress': scrollProgress } as CSSProperties}
                />
              </div>

              <nav
                ref={railNavRef}
                className="rail-nav"
                aria-label="Primary"
                style={{ '--marker-y': `${markerY}px` } as CSSProperties}
              >
                <span className="rail-marker" aria-hidden="true">
                  ▸
                </span>
                {SECTIONS.map(({ id, label }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    data-active={activeSection === id}
                    aria-current={activeSection === id ? 'location' : undefined}
                    onClick={(e) => handleNavClick(e, id)}
                    className="rail-link"
                  >
                    <span>{label}</span>
                  </a>
                ))}
              </nav>
            </div>

            <div className="rail-theme">
              <ThemeSwitcher />
            </div>
          </aside>
        )}

        {/* Open-canvas single-page sheet */}
        <main id="main-content" tabIndex={-1} className="sheet sheet-stagger">
          <section
            id="profile"
            aria-labelledby="profile-name"
            className="profile-section sheet-section"
          >
            <div className="profile-avatar-wrap">
              <span className="profile-avatar-aura" aria-hidden="true" />
              <button
                type="button"
                onClick={handlePfpClick}
                data-acknowledged={reply !== null}
                aria-description="Tap to say hello"
                aria-label={`${PROFILE.name}`}
                className="profile-avatar-btn"
              >
                <ProfileAvatar
                  size="hero"
                  eager
                  alt={`Portrait of ${PROFILE.name}`}
                  className="profile-avatar-img"
                />
              </button>
              <span role="status" aria-atomic="true" className="portrait-response">
                {reply !== null && (
                  <span className="portrait-bubble">
                    {reply || (
                      <span className="portrait-typing" aria-hidden="true">
                        <i /><i /><i />
                      </span>
                    )}
                  </span>
                )}
              </span>
            </div>

            <div className="profile-identity">
              <h1
                id="profile-name"
                data-highlighted={reply !== null}
                className="profile-name"
              >
                {PROFILE.name}
              </h1>
              <p className="profile-role">
                {PROFILE.role}<span aria-hidden="true">{'\u00a0{}'}</span>
              </p>
            </div>

            <div className="profile-status">
              <span className="status-dot" aria-hidden="true" />
              <span>Open to work</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.availability}</span>
            </div>

            <p className="profile-headline">{PROFILE.headline}</p>
          </section>

          {/* Minimal, Uncategorized Stack */}
          <section id="stack" aria-label="Stack" className="sheet-section">
            <div className="sheet-row">
              <h2 className="row-label">Stack</h2>
              <div className="row-content">
                <div className="stack-list">
                  {stackItems.map((item) => {
                    const isSelected = isTechMatch(selectedTech, item);
                    const isDimmed = selectedTech !== null && !isSelected;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={isSelected}
                        data-dimmed={isDimmed}
                        onClick={() => toggleTech(item)}
                        className="stack-item"
                      >
                        <TechLogoImg name={item} size={16} />
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Compact & Scalable Projects */}
          <section id="projects" aria-label="Projects" className="sheet-section">
            <div className="sheet-row">
              <h2 className="row-label">Projects</h2>
              <div className="row-content">
                <div className="projects-list">
                  {PROJECTS.map((project) => {
                    const isOpen = openProjectSlug === project.slug;
                    const matchesSelected =
                      selectedTech === null ||
                      project.stack.some((tech) => isTechMatch(selectedTech, tech));

                    return (
                      <article
                        key={project.slug}
                        data-dimmed={!matchesSelected}
                        className="project-entry"
                      >
                        <div className="project-header">
                          <div className="project-title-group">
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              onClick={() => toggleProject(project.slug)}
                              className="project-title-btn"
                            >
                              <span>{project.title}</span>
                              <Plus size={14} aria-hidden="true" />
                            </button>
                          </div>

                          <div className="project-links">
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="project-ext-link"
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="project-ext-link"
                            >
                              <span>GitHub</span>
                              <ArrowUpRight size={13} aria-hidden="true" />
                            </a>
                          </div>
                        </div>

                        <p className="project-desc">{project.description}</p>

                        <div className="project-meta-strip">
                          <div
                            className="project-stack-row"
                            role="group"
                            aria-label={`${project.title} stack`}
                          >
                            {project.stack.map((tech) => {
                              const active = isTechMatch(selectedTech, tech);
                              return (
                                <button
                                  key={tech}
                                  type="button"
                                  data-active={active}
                                  aria-pressed={active}
                                  onClick={() => toggleTech(tech)}
                                  className="project-stack-link"
                                >
                                  <TechLogoImg name={tech} size={14} />
                                  <span>{tech}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        <div className="disclosure-panel" data-open={isOpen}>
                          <div className="disclosure-inner">
                            <div className="disclosure-body">
                              <ul className="disclosure-features">
                                {project.features.map((feature) => (
                                  <li key={feature}>{feature}</li>
                                ))}
                              </ul>
                              <p className="disclosure-arch">{project.details.architecture}</p>
                            </div>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* About */}
          <section id="about" aria-label="About" className="sheet-section">
            <div className="sheet-row">
              <h2 className="row-label">About</h2>
              <div className="row-content">
                <p className="row-prose">
                  I build Node.js APIs. In Fullstack Ledger, I designed the transfer logic so
                  retrying a request won’t move money twice.
                </p>
              </div>
            </div>
            <div className="sheet-row">
              <h2 className="row-label">Role</h2>
              <div className="row-content">
                <p className="row-prose">Looking for my first backend role</p>
              </div>
            </div>
            <div className="sheet-row">
              <h2 className="row-label">Focus</h2>
              <div className="row-content">
                <p className="row-prose">Authentication, REST APIs and database design</p>
              </div>
            </div>
          </section>

          <section id="likes" aria-labelledby="likes-heading" className="sheet-section">
            <div className="sheet-row">
              <h2 id="likes-heading" className="row-label likes-heading">
                Things I like
                <Heart size={14} fill="currentColor" aria-hidden="true" />
              </h2>
              <Interests />
            </div>
          </section>

          {/* Contact */}
          <section id="contact" aria-label="Contact" className="sheet-section">
            <div className="sheet-row">
              <h2 className="row-label">Contact</h2>
              <div className="row-content">
                <div className="channel-list">
                  <div className="channel-row">
                    <a href={`mailto:${LINKS.email}`} className="channel-link">
                      <TechLogoImg name="Gmail" size={17} />
                      <span className="channel-meta">
                        <span className="channel-title">Email</span>
                        <span className="channel-handle select-all">{LINKS.email}</span>
                      </span>
                    </a>
                    <button
                      type="button"
                      aria-label="Copy email"
                      data-testid="copy-email-btn"
                      onClick={handleCopyEmail}
                      className="channel-action"
                    >
                      {emailCopy.status === 'copied' ? (
                        <span className="copy-icon-enter">
                          <Check size={15} />
                        </span>
                      ) : (
                        <Copy size={15} />
                      )}
                    </button>
                  </div>

                  <div className="channel-row">
                    <a
                      href={LINKS.github}
                      target="_blank"
                      rel="noreferrer"
                      className="channel-link"
                    >
                      <TechLogoImg name="GitHub" size={17} />
                      <span className="channel-meta">
                        <span className="channel-title">GitHub</span>
                        <span className="channel-handle">
                          {LINKS.github.replace('https://', '')}
                        </span>
                      </span>
                      <ArrowUpRight size={15} aria-hidden="true" className="channel-arrow" />
                    </a>
                  </div>

                  <div className="channel-row">
                    <a
                      href={LINKS.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="channel-link"
                    >
                      <TechLogoImg name="LinkedIn" size={17} />
                      <span className="channel-meta">
                        <span className="channel-title">LinkedIn</span>
                        <span className="channel-handle">linkedin.com/in/sganesh15</span>
                      </span>
                      <ArrowUpRight size={15} aria-hidden="true" className="channel-arrow" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <footer className="sheet-footer">
            <Signature />
            <button
              type="button"
              onClick={() => {
                navLockedRef.current = false;
                if (navLockTimerRef.current !== null) {
                  window.clearTimeout(navLockTimerRef.current);
                  navLockTimerRef.current = null;
                }
                scrollToTop();
              }}
              aria-label="Back to top"
              className="back-top-btn"
            >
              <ArrowUp size={14} aria-hidden="true" />
              <span>Top</span>
            </button>
          </footer>
        </main>
      </div>

      {/* Mobile Floating Dock + Expandable Navigation Panel */}
      {isMobile && (
        <>
          <div
            aria-hidden="true"
            data-open={mobileNavOpen}
            onClick={() => setMobileNavOpen(false)}
            className="mobile-nav-backdrop"
          />

          <div
            className="mobile-dock"
            role="region"
            aria-label="Mobile navigation"
            onBlur={(event) => {
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setMobileNavOpen(false);
            }}
          >
            <nav
              id="mobile-nav-panel"
              aria-label="Primary"
              inert={!mobileNavOpen}
              aria-hidden={!mobileNavOpen}
              data-open={mobileNavOpen}
              className="mobile-nav-panel"
            >
              <div className="mobile-panel-list">
                {SECTIONS.map(({ id, label }) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    tabIndex={mobileNavOpen ? undefined : -1}
                    data-active={activeSection === id}
                    aria-current={activeSection === id ? 'location' : undefined}
                    onClick={(e) => handleNavClick(e, id)}
                    className="mobile-panel-link"
                  >
                    <span>{label}</span>
                    <Check className="mobile-panel-marker" size={15} aria-hidden="true" />
                  </a>
                ))}
              </div>
              <div className="mobile-theme">
                Theme
                <ThemeSwitcher />
              </div>
            </nav>

            <div className="mobile-dock-bar">
              <button
                ref={mobileTriggerRef}
                type="button"
                aria-expanded={mobileNavOpen}
                aria-controls="mobile-nav-panel"
                aria-label={`Section menu, current section ${activeLabel}`}
                onClick={() => setMobileNavOpen((open) => !open)}
                className="mobile-dock-trigger"
              >
                <Menu size={16} aria-hidden="true" />
                <span key={activeSection} className="mobile-dock-label">{activeLabel}</span>
                <ChevronUp size={15} aria-hidden="true" className="mobile-dock-chevron" />
              </button>
            </div>
          </div>
        </>
      )}

      <div role="status" className="feedback-note">
        {feedback?.message}
      </div>
    </div>
  );
}
