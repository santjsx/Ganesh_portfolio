/**
 * NAVIGATION, LENIS SMOOTH SCROLL & SUBTLE SECTION ENTRANCE MODULE
 * - Single Lenis instance on desktop fine-pointer devices only (native scroll on mobile touch)
 * - Visibility-aware RAF loop (zero CPU when tab hidden)
 * - Respects prefers-reduced-motion dynamically
 * - Supports hash links, anchor navigation, and Back to Top
 */
(function (root) {
  'use strict';

  let rafId = null;
  let lenisInstance = null;

  function isReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function isCoarsePointer() {
    return window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  }

  function stopRaf() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function startRaf() {
    if (rafId !== null || !lenisInstance || document.visibilityState === 'hidden') return;
    const tick = (time) => {
      if (!lenisInstance || document.visibilityState === 'hidden') {
        rafId = null;
        return;
      }
      lenisInstance.raf(time);
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function destroyLenis() {
    stopRaf();
    if (lenisInstance) {
      try {
        lenisInstance.destroy();
      } catch (e) {}
      lenisInstance = null;
    }
    const utils = root.Portfolio?.Utils;
    if (utils) utils.setLenis(null);
  }

  function initLenis() {
    if (lenisInstance) return;
    if (isReducedMotion() || isCoarsePointer() || typeof window.Lenis !== 'function') return;

    try {
      lenisInstance = new window.Lenis({
        lerp: 0.1,
        wheelMultiplier: 0.95,
        smoothWheel: true
      });

      const utils = root.Portfolio?.Utils;
      if (utils) {
        utils.setLenis(lenisInstance);
        lenisInstance.on('scroll', () => {
          utils.notifyScrollListeners();
        });
      }

      startRaf();
    } catch (err) {
      destroyLenis();
    }
  }

  function scrollToTarget(selector) {
    if (!selector) return;
    const target = document.querySelector(selector);
    if (!target) return;

    const offset = selector === '#hero' ? -120 : -80;
    const reduced = isReducedMotion();

    if (lenisInstance && !reduced) {
      lenisInstance.scrollTo(target, { offset: offset, duration: 0.9 });
    } else {
      const top = selector === '#hero' ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY + offset);
      window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
    }
  }

  function initAnchors() {
    document.querySelectorAll('[data-scroll-to]').forEach((el) => {
      el.addEventListener('click', (e) => {
        const selector = el.getAttribute('data-scroll-to');
        if (!selector || !document.querySelector(selector)) return;
        e.preventDefault();

        const island = root.Portfolio?.Island;
        if (island && island.isExpanded && island.isExpanded()) {
          island.setExpanded(false, { restoreFocus: false });
        }

        scrollToTarget(selector);

        if (history.replaceState && selector.startsWith('#')) {
          try {
            history.replaceState(null, '', selector === '#hero' ? window.location.pathname : selector);
          } catch (err) {}
        }
      });
    });

    const footerTopBtn = document.getElementById('footer-back-top');
    if (footerTopBtn) {
      footerTopBtn.addEventListener('click', () => {
        scrollToTarget('#hero');
        const island = root.Portfolio?.Island;
        if (island && island.showNotice) {
          island.showNotice('Back to top');
        }
      });
    }
  }

  function initRevealSections() {
    const sections = Array.from(document.querySelectorAll('.reveal-section'));
    if (!sections.length) return;

    if (isReducedMotion() || typeof IntersectionObserver !== 'function') {
      return;
    }

    document.documentElement.classList.add('motion-enabled');
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        sec.classList.add('is-visible');
      } else {
        sec.classList.add('is-pending');
      }
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('is-pending');
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    sections.forEach((sec) => {
      if (sec.classList.contains('is-pending')) {
        observer.observe(sec);
      }
    });
  }

  function initNavigation() {
    initAnchors();
    initRevealSections();
    initLenis();

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        stopRaf();
      } else {
        startRaf();
      }
    });

    if (window.matchMedia) {
      const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      const onMotionChange = () => {
        if (motionQuery.matches) {
          destroyLenis();
        } else {
          initLenis();
        }
      };
      if (typeof motionQuery.addEventListener === 'function') {
        motionQuery.addEventListener('change', onMotionChange);
      }
    }
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Navigation = {
    initNavigation,
    initLenis,
    destroyLenis,
    scrollToTarget
  };
})(typeof window !== 'undefined' ? window : this);
