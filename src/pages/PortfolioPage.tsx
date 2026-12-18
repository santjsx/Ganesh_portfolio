import { AsciiBackdrop } from '@/components/AsciiBackdrop';
import {
  type CSSProperties,
  useEffect,
  useLayoutEffect,
  useMemo,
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
  Link2,
  Plus,
} from 'lucide-react';
import { TechLogoImg } from '@/components/icons/BrandIcons';
import { PassTrigger } from '@/components/profile/PassTrigger';
import { PortraitGreeting, type PortraitTopic } from '@/components/profile/PortraitGreeting';
import { Signature } from '@/components/Signature';
import { Interests } from '@/components/Interests';
import { ThemeSwitcher } from '@/components/ThemeControl';
import { initialContent, sections } from '@/data/content';
import type { Portfolio } from '@/data/schema';
import { useFeedback } from '@/features/feedback/FeedbackContext';
import { useClipboard } from '@/hooks/useClipboard';
import { useLenis } from '@/hooks/useLenis';

type SectionId = (typeof sections)[number]['id'];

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

export function PortfolioPage({ content = initialContent }: { content?: Portfolio }) {
  const { profile: PROFILE, projects: PROJECTS, contacts } = content;
  const SECTIONS = useMemo(
    () =>
      sections.filter(({ id }) => {
        if (content.hidden.includes(id)) return false;
        if (id === 'stack') return PROFILE.stack.length > 0;
        if (id === 'projects') return PROJECTS.length > 0;
        if (id === 'contact') return contacts.length > 0;
        if (id === 'about') return Boolean(PROFILE.about || PROFILE.focus || PROFILE.targetRole);
        return true;
      }),
    [content.hidden, PROFILE, PROJECTS, contacts],
  );
  const visible = (id: SectionId) => SECTIONS.some((s) => s.id === id);
  const [copiedId, setCopiedId] = useState('');

  const isMobile = useSyncExternalStore(subscribeViewport, getMobileSnapshot, () => false);
  const [activeSection, setActiveSection] = useState<SectionId>(SECTIONS[0].id);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedTech, setSelectedTech] = useState<string | null>(null);
  const [openProjectSlug, setOpenProjectSlug] = useState<string | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [markerY, setMarkerY] = useState(0);
  const topic = useRef<PortraitTopic | null>(null);

  const railNavRef = useRef<HTMLElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);
  const navLockedRef = useRef(false);
  const navLockTimerRef = useRef<number | null>(null);
  const emailCopy = useClipboard();
  const { feedback, notify } = useFeedback();
  const { scrollToTop, scrollToTarget } = useLenis();

  const activeLabel = SECTIONS.find((section) => section.id === activeSection)?.label ?? 'Profile';

  // Direct links can arrive before the content request has mounted the sections.
  useLayoutEffect(() => {
    const target = window.location.hash.slice(1);
    if (SECTIONS.some(({ id }) => id === target)) {
      document.getElementById(target)?.scrollIntoView?.({ block: 'start' });
    }
  }, [SECTIONS]);

  useEffect(() => {
    return () => {
      if (navLockTimerRef.current !== null) {
        window.clearTimeout(navLockTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) return undefined;
    const panel = document.getElementById('mobile-nav-panel');
    const active = panel?.querySelector<HTMLElement>('[aria-current]');
    active?.focus({ preventScroll: true });
    if (panel && active && panel.scrollHeight > panel.clientHeight) {
      panel.scrollTop = active.offsetTop - (panel.clientHeight - active.offsetHeight) / 2;
    }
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

      if (progressRef.current) {
        const progress = maxScroll ? Math.min(1, Math.max(0.14, scrollY / maxScroll)) : 1;
        progressRef.current.style.setProperty('--scroll-progress', String(progress));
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
  }, [SECTIONS]);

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
  }, [activeSection, isMobile, SECTIONS]);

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

  const takeTopic = () => {
    const latest = topic.current;
    topic.current = null;
    return latest;
  };

  const handleCopyEmail = async (id: string, value: string) => {
    setCopiedId(id);
    const ok = await emailCopy.copy(value);
    if (ok) topic.current = 'email';
    notify(
      ok ? 'Email copied' : 'Select the email address to copy it manually',
      ok ? 'success' : 'error',
      2200,
    );
  };

  const toggleTech = (tech: string) => {
    topic.current = isTechMatch(selectedTech, tech) ? null : { tech: normalizeTechKey(tech) };
    setSelectedTech((prev) => (isTechMatch(prev, tech) ? null : tech));
  };

  const toggleProject = (slug: string) => {
    if (slug === 'fullstack-ledger' && openProjectSlug !== slug) topic.current = 'ledger';
    setOpenProjectSlug((prev) => (prev === slug ? null : slug));
  };

  return (
    <div className="page-shell">
      <AsciiBackdrop />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="page-frame">
        {!isMobile && (
          <aside className="rail" aria-label="Section navigation">
            <div className="rail-nav-wrap">
              <div className="rail-progress-track" aria-hidden="true">
                <div ref={progressRef} className="rail-progress-fill" />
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

        <main id="main-content" tabIndex={-1} className="sheet sheet-stagger">
          {visible('profile') && (
            <section
              id="profile"
              aria-labelledby="profile-name"
              className="profile-section sheet-section"
            >
              <PortraitGreeting profile={PROFILE} takeTopic={takeTopic} />

              <div className="profile-identity">
                <h1 id="profile-name" className="profile-name">
                  {PROFILE.name}
                </h1>
                <p className="profile-role">
                  <span>{PROFILE.role}</span>
                  {' '}<PassTrigger profile={PROFILE} />
                </p>
              </div>

              {(PROFILE.status || PROFILE.availability) && (
                <div className="profile-status">
                  {PROFILE.status && (
                    <>
                      <span className="status-dot" aria-hidden="true" />
                      <span>{PROFILE.status}</span>
                    </>
                  )}
                  {PROFILE.status && PROFILE.availability && <span aria-hidden="true">·</span>}
                  <span>{PROFILE.availability}</span>
                </div>
              )}

              <p className="profile-headline">{PROFILE.headline}</p>
            </section>
          )}

          {visible('stack') && (
            <section id="stack" aria-label="Stack" className="sheet-section">
              <div className="sheet-row">
                <h2 className="row-label">Stack</h2>
                <div className="row-content">
                  <div className="stack-list">
                    {PROFILE.stack.map((item) => {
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
          )}

          {visible('projects') && (
            <section id="projects" aria-label="Projects" className="sheet-section">
              <div className="sheet-row">
                <h2 className="row-label">Projects</h2>
                <div className="row-content">
                  <div className="projects-list">
                    {PROJECTS.map((project) => {
                      const isOpen = openProjectSlug === project.slug;
                      const expandable = !!(
                        project.features.length || project.details.architecture
                      );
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
                                disabled={!expandable}
                                aria-expanded={expandable ? isOpen : undefined}
                                onClick={() => toggleProject(project.slug)}
                                className="project-title-btn"
                              >
                                <span>{project.title}</span>
                                {expandable && <Plus size={17} strokeWidth={2.4} aria-hidden="true" />}
                              </button>
                            </div>

                            <div className="project-links">
                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="project-ext-link"
                                >
                                  <span>Live Demo</span>
                                  <ArrowUpRight size={15} strokeWidth={2.25} aria-hidden="true" />
                                </a>
                              )}
                              {project.repoUrl && (
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="project-ext-link"
                                >
                                  <span>GitHub</span>
                                  <ArrowUpRight size={15} strokeWidth={2.25} aria-hidden="true" />
                                </a>
                              )}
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
          )}

          {visible('about') && (
            <section id="about" aria-label="About" className="sheet-section">
              {PROFILE.about && (
                <div className="sheet-row">
                  <h2 className="row-label">About</h2>
                  <div className="row-content">
                    <p className="row-prose">{PROFILE.about}</p>
                  </div>
                </div>
              )}
              {PROFILE.targetRole && (
                <div className="sheet-row">
                  <h2 className="row-label">Role</h2>
                  <div className="row-content">
                    <p className="row-prose">{PROFILE.targetRole}</p>
                  </div>
                </div>
              )}
              {PROFILE.focus && (
                <div className="sheet-row">
                  <h2 className="row-label">Focus</h2>
                  <div className="row-content">
                    <p className="row-prose">{PROFILE.focus}</p>
                  </div>
                </div>
              )}
            </section>
          )}

          {visible('likes') && (
            <section id="likes" aria-labelledby="likes-heading" className="sheet-section">
              <div className="sheet-row">
                <h2 id="likes-heading" className="row-label likes-heading">
                  Things I like
                  <Heart size={14} fill="currentColor" aria-hidden="true" />
                </h2>
                <Interests
                  onClap={() => {
                    topic.current = 'movies';
                  }}
                />
              </div>
            </section>
          )}

          {visible('contact') && (
            <section id="contact" aria-label="Contact" className="sheet-section">
              <div className="sheet-row">
                <h2 className="row-label">Contact</h2>
                <div className="row-content">
                  <div className="channel-list">
                    {contacts.map(({ id, kind, value, label }) => {
                      const email = kind === 'email';
                      const icon = email
                        ? 'Gmail'
                        : /^(www\.)?github\.com$/.test(new URL(value).hostname)
                          ? 'GitHub'
                          : /^(www\.)?linkedin\.com$/.test(new URL(value).hostname)
                            ? 'LinkedIn'
                            : null;
                      return (
                        <div className="channel-row" key={id}>
                          <a
                            className="channel-link"
                            href={email ? 'mailto:' + value : value}
                            target={email ? undefined : '_blank'}
                            rel="noreferrer"
                          >
                            {icon ? (
                              <TechLogoImg name={icon} size={17} />
                            ) : (
                              <Link2 size={17} aria-hidden="true" />
                            )}
                            <span className="channel-meta">
                              <span className="channel-title">{label}</span>
                              <span className="channel-handle">
                                {value.replace(/^https?:\/\/(www\.)?/, '')}
                              </span>
                            </span>
                            {!email && (
                              <ArrowUpRight
                                size={15}
                                aria-hidden="true"
                                className="channel-arrow"
                              />
                            )}
                          </a>
                          {email && (
                            <button
                              type="button"
                              className="channel-action"
                              aria-label={'Copy ' + label.toLowerCase()}
                              onClick={() => handleCopyEmail(id, value)}
                            >
                              {copiedId === id && emailCopy.status === 'copied' ? (
                                <Check size={15} />
                              ) : (
                                <Copy size={15} />
                              )}
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </section>
          )}

          <footer className="sheet-footer">
            <Signature
              onReplay={() => {
                topic.current = 'signature';
              }}
            />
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
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
                setMobileNavOpen(false);
            }}
          >
            <nav
              id="mobile-nav-panel"
              data-lenis-prevent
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
                <span key={activeSection} className="mobile-dock-label">
                  {activeLabel}
                </span>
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
