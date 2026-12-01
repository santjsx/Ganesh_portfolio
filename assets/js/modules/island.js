/**
 * SIGNATURE DYNAMIC ISLAND NAVIGATION MODULE
 * Context-aware floating navigation island with smooth expand/collapse,
 * hysteresis-based section tracking, temporary notifications, and full keyboard support.
 */
(function (root) {
  'use strict';

  const SECTION_LABELS = {
    hero: 'Ganesh',
    projects: 'Projects',
    skills: 'Tech Stack',
    about: 'About',
    contact: 'Get in Touch'
  };

  let isExpanded = false;
  let activeSection = 'hero';
  let noticeTimer = null;
  let swapTimer = null;
  let lastTriggerFocus = null;

  function getElements() {
    return {
      anchor: document.getElementById('dynamic-island'),
      shell: document.getElementById('island-shell'),
      toggleBtn: document.getElementById('island-toggle-btn'),
      identityBtn: document.getElementById('island-identity-btn'),
      sectionLabel: document.getElementById('island-section-label'),
      noticePill: document.getElementById('island-toast-pill'),
      noticeText: document.getElementById('island-notice-text'),
      liveRegion: document.getElementById('island-live-region'),
      panel: document.getElementById('island-panel'),
      navLinks: Array.from(document.querySelectorAll('.island-nav-link[data-section]')),
      copyEmailBtn: document.getElementById('island-copy-email'),
      backTopBtn: document.getElementById('island-back-top')
    };
  }

  function setExpanded(next, options) {
    const opts = options || {};
    const els = getElements();
    if (!els.anchor || !els.toggleBtn || !els.panel) return;
    if (isExpanded === next) return;

    isExpanded = next;
    els.anchor.classList.toggle('is-expanded', isExpanded);
    els.toggleBtn.setAttribute('aria-expanded', String(isExpanded));
    els.panel.setAttribute('aria-hidden', String(!isExpanded));

    if (isExpanded) {
      lastTriggerFocus = document.activeElement;
      const firstLink = els.panel.querySelector('a, button');
      if (firstLink && opts.focusFirst) {
        requestAnimationFrame(() => firstLink.focus());
      }
    } else if (opts.restoreFocus && lastTriggerFocus && typeof lastTriggerFocus.focus === 'function') {
      lastTriggerFocus.focus();
    }
  }

  function toggleExpanded() {
    setExpanded(!isExpanded, { focusFirst: !isExpanded, restoreFocus: isExpanded });
  }

  function showNotice(message, type) {
    const els = getElements();
    if (!els.shell || !els.noticeText) return;

    els.noticeText.textContent = message;
    els.shell.setAttribute('data-notice-type', type === 'info' ? 'info' : 'ok');
    els.shell.classList.add('has-notice');
    if (els.liveRegion) {
      els.liveRegion.textContent = message;
    }

    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => {
      els.shell.classList.remove('has-notice');
      els.shell.removeAttribute('data-notice-type');
    }, 2200);
  }

  function setActiveSection(sectionId) {
    if (!sectionId || sectionId === activeSection) return;
    activeSection = sectionId;
    const label = SECTION_LABELS[sectionId] || 'Ganesh';
    const els = getElements();

    if (els.sectionLabel) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        els.sectionLabel.textContent = label;
      } else {
        els.sectionLabel.classList.add('is-swapping');
        clearTimeout(swapTimer);
        swapTimer = setTimeout(() => {
          els.sectionLabel.textContent = label;
          els.sectionLabel.classList.remove('is-swapping');
        }, 100);
      }
    }

    els.navLinks.forEach((link) => {
      const isCurrent = link.getAttribute('data-section') === sectionId;
      if (isCurrent) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function updateSectionFromScroll() {
    const sectionIds = Object.keys(SECTION_LABELS);
    const scrollY = window.scrollY;
    const viewportBottom = scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;

    // Bottom of page always resolves to contact
    if (viewportBottom >= docHeight - 36) {
      setActiveSection('contact');
      return;
    }

    if (scrollY < 48) {
      setActiveSection('hero');
      return;
    }

    const probe = scrollY + Math.min(200, window.innerHeight * 0.28);
    const hysteresis = 36;
    let candidate = 'hero';

    for (let i = 0; i < sectionIds.length; i++) {
      const el = document.getElementById(sectionIds[i]);
      if (!el) continue;
      const top = el.offsetTop;
      const threshold = sectionIds[i] === activeSection ? top - hysteresis : top + hysteresis;
      if (probe >= threshold) {
        candidate = sectionIds[i];
      }
    }

    setActiveSection(candidate);
  }

  function initIsland() {
    const els = getElements();
    if (!els.anchor || !els.toggleBtn) return;

    els.toggleBtn.addEventListener('click', toggleExpanded);

    if (els.identityBtn) {
      els.identityBtn.addEventListener('click', toggleExpanded);
    }

    els.navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        setExpanded(false, { restoreFocus: false });
      });
    });

    if (els.copyEmailBtn) {
      els.copyEmailBtn.addEventListener('click', async () => {
        const contact = root.Portfolio?.Contact;
        if (contact && typeof contact.copyEmail === 'function') {
          await contact.copyEmail();
        }
        setExpanded(false, { restoreFocus: false });
      });
    }

    if (els.backTopBtn) {
      els.backTopBtn.addEventListener('click', () => {
        const nav = root.Portfolio?.Navigation;
        setExpanded(false, { restoreFocus: false });
        if (nav && typeof nav.scrollToTarget === 'function') {
          nav.scrollToTarget('#hero');
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        showNotice('Back to top');
      });
    }

    document.addEventListener('click', (e) => {
      if (isExpanded && !els.anchor.contains(e.target)) {
        setExpanded(false, { restoreFocus: false });
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isExpanded) {
        const caseStudy = root.Portfolio?.CaseStudy;
        if (caseStudy && caseStudy.isOpen && caseStudy.isOpen()) return;
        e.preventDefault();
        setExpanded(false, { restoreFocus: true });
      }
    });

    const utils = root.Portfolio?.Utils;
    if (utils) {
      utils.registerScrollListener(updateSectionFromScroll);
    }

    let rafScheduled = false;
    const onScrollOrResize = () => {
      if (rafScheduled) return;
      rafScheduled = true;
      requestAnimationFrame(() => {
        rafScheduled = false;
        updateSectionFromScroll();
      });
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });
    updateSectionFromScroll();
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Island = {
    initIsland,
    setExpanded,
    isExpanded: () => isExpanded,
    showNotice,
    updateSectionFromScroll
  };
})(typeof window !== 'undefined' ? window : this);
