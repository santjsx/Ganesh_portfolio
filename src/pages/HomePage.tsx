import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GitHubLogo, TechLogoImg } from '@/components/icons/BrandIcons';
import { PortraitButton } from '@/components/profile/PortraitButton';
import { LINKS } from '@/data/links';
import { PROFILE } from '@/data/profile';
import { PROJECTS } from '@/data/projects';
import { useReveal } from '@/hooks/useReveal';

function HeroBand() {
  return (
    <section className="ed-hero" aria-label="Introduction">
      <div className="hero-atmosphere-glow" aria-hidden="true" />
      <div className="ed-hero-spacer" aria-hidden="true" />

      <div className="ed-hero-split">
        <h1 className="ed-hero-name">{PROFILE.name}</h1>
        <span className="ed-hero-role">{PROFILE.role}</span>
      </div>

      <div className="ed-hero-footer">
        <p className="ed-hero-statement">{PROFILE.summary}</p>
      </div>
    </section>
  );
}

function SkillsBand() {
  const { ref, revealProps } = useReveal<HTMLElement>();
  return (
    <section ref={ref} {...revealProps} className="ed-card-silver" aria-label="Skills">
      <div className="ed-two-col">
        <div>
          <h2 className="ed-section-title !mt-0">Skills</h2>
          <p className="ed-section-copy">
            Core stack for building REST APIs, auth flows, and database backed services.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Link to="/skills" className="ed-pill-btn ed-pill-dark ed-pill-compact">
              <span>View Skills</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
            <Link to="/about" className="ed-pill-btn ed-pill-ghost-silver ed-pill-compact">
              <span>About {PROFILE.name}</span>
            </Link>
          </div>
        </div>

        <dl className="ed-row-list m-0">
          {PROFILE.skillGroups.map((group) => (
            <div key={group.id} className="ed-row-item py-5">
              <div className="grid grid-cols-1 sm:grid-cols-[minmax(160px,0.36fr)_minmax(0,0.64fr)] items-center gap-3">
                <dt className="ed-row-label">{group.label}</dt>
                <dd className="m-0">
                  <div className="stack-pills">
                    {group.items.map((item) => (
                      <span key={item} className="stack-pill stack-pill-silver">
                        <TechLogoImg name={item} size={14} tone="dark" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function FeaturedWorkBand() {
  const { ref, revealProps } = useReveal<HTMLElement>();
  const project = PROJECTS[0];

  return (
    <section ref={ref} {...revealProps} aria-label="Featured Project">
      <div className="ed-work-card">
        <div className="ed-work-grid">
          <div>
            <h2 className="ed-display-title">
              {project.title}
            </h2>
            <p className="mt-3 text-[0.92rem] leading-[1.65] text-white/75 max-w-[46ch]">
              {project.description}
            </p>

            <div className="stack-pills mt-5">
              {project.stack.map((tech) => (
                <span key={tech} className="stack-pill">
                  <TechLogoImg name={tech} size={14} tone="light" />
                  <span>{tech}</span>
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <Link
                to={`/projects/${project.slug}`}
                aria-label={`View ${project.title} case study`}
                className="ed-pill-btn ed-pill-light ed-pill-compact"
              >
                <span>View Project</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-pill-btn ed-pill-ghost-dark ed-pill-compact"
              >
                <span>Live Demo</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ed-pill-btn ed-pill-ghost-dark ed-pill-compact"
              >
                <GitHubLogo size={14} />
                <span>Source Code</span>
              </a>
            </div>
          </div>

          <div className="rounded-[20px] border border-white/10 bg-white/[0.03] p-5 sm:p-6">
            <ul className="m-0 p-0 list-none divide-y divide-white/10">
              {project.features.map((feature, index) => (
                <li
                  key={feature}
                  className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0 text-[0.86rem] text-white/85"
                >
                  <span>{feature}</span>
                  <span className="font-mono text-[0.72rem] text-white/40">
                    0{index + 1}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactBand() {
  const { ref, revealProps } = useReveal<HTMLElement>();

  return (
    <section ref={ref} {...revealProps} className="ed-card-silver" aria-label="Contact">
      <div className="ed-two-col">
        <div>
          <div className="flex items-center gap-3.5">
            <PortraitButton />
            <h2 className="ed-section-title !mt-0">
              Get in touch
            </h2>
          </div>
          <p className="ed-section-copy mt-4">{PROFILE.availability}</p>
        </div>

        <div className="ed-row-list">
          <div className="ed-row-item">
            <a
              href={`mailto:${LINKS.email}`}
              aria-label="Email Ganesh"
              className="ed-row-trigger"
            >
              <div className="ed-row-grid-head">
                <span className="ed-row-label">Email</span>
                <span className="ed-row-value">{LINKS.email}</span>
              </div>
              <ArrowUpRight size={15} className="text-[var(--silver-quiet)]" aria-hidden="true" />
            </a>
          </div>

          <div className="ed-row-item">
            <a
              href={LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="ed-row-trigger"
            >
              <div className="ed-row-grid-head">
                <span className="ed-row-label">GitHub</span>
                <span className="ed-row-value">github.com/Ganesh-Seshagiri</span>
              </div>
              <ArrowUpRight size={15} className="text-[var(--silver-quiet)]" aria-hidden="true" />
            </a>
          </div>

          <div className="ed-row-item">
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="ed-row-trigger"
            >
              <div className="ed-row-grid-head">
                <span className="ed-row-label">LinkedIn</span>
                <span className="ed-row-value">linkedin.com/in/sganesh15</span>
              </div>
              <ArrowUpRight size={15} className="text-[var(--silver-quiet)]" aria-hidden="true" />
            </a>
          </div>

          <div className="ed-row-item">
            <Link
              to="/contact"
              aria-label="Open Contact Page"
              className="ed-row-trigger"
            >
              <div className="ed-row-grid-head">
                <span className="ed-row-label">Contact</span>
                <span className="ed-row-value">Copy email &amp; share link</span>
              </div>
              <ArrowUpRight size={15} className="text-[var(--silver-quiet)]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomePage() {
  useEffect(() => {
    document.title = `${PROFILE.name} | ${PROFILE.role}`;
  }, []);

  return (
    <>
      <HeroBand />
      <SkillsBand />
      <FeaturedWorkBand />
      <ContactBand />
    </>
  );
}
