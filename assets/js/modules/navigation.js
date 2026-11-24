/**
 * NAVIGATION & SCROLL MODULE
 * Handles buttery Lenis smooth scroll, floating compact sticky header bar, scroll spy, and smooth anchors.
 */
(function (root) {
  'use strict';

  function scrollToTarget(selector) {
    const target = selector ? document.querySelector(selector) : null;
    if (!target) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const utils = root.Portfolio?.Utils;
    const lenis = utils ? utils.getLenis() : null;

    if (lenis && !reducedMotion) {
      lenis.scrollTo(target, { offset: -74, duration: 1.1 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top: Math.max(0, top), behavior: reducedMotion ? 'auto' : 'smooth' });
    }
  }

  function initSmoothAnchors() {
    document.querySelectorAll('[data-scroll-to]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const sel = anchor.getAttribute('data-scroll-to');
        if (!sel || !document.querySelector(sel)) return;
        e.preventDefault();
        scrollToTarget(sel);
      });
    });
  }

  function initLenis() {
    const utils = root.Portfolio?.Utils;
    if (utils && utils.getLenis()) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof window.Lenis !== 'function') return;

    try {
      const lenis = new window.Lenis({
        lerp: 0.082,
        wheelMultiplier: 0.95,
        smoothWheel: true,
        touchMultiplier: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });

      if (utils) {
        utils.setLenis(lenis);
        lenis.on('scroll', () => {
          utils.getScrollHandlers().forEach((fn) => fn());
        });
      }

      const rafLoop = (time) => {
        if (lenis) lenis.raf(time);
        requestAnimationFrame(rafLoop);
      };
      requestAnimationFrame(rafLoop);

      if (utils) {
        utils.syncScrollLock();
      }
    } catch (err) {
      if (utils) utils.setLenis(null);
    }
  }

  function initStickyBarAndSpy() {
    const stickyBar = document.getElementById('sticky-bar');
    const openingEl = document.getElementById('opening');
    const stickyLinks = Array.from(document.querySelectorAll('.sticky-link[data-section]'));
    const trackedSections = stickyLinks
      .map((link) => ({
        id: link.getAttribute('data-section'),
        link: link,
        el: document.getElementById(link.getAttribute('data-section'))
      }))
      .filter((item) => item.el);

    function updateStickyAndSpy() {
      if (stickyBar && openingEl) {
        const threshold = Math.max(220, openingEl.offsetHeight - 70);
        stickyBar.classList.toggle('is-visible', window.scrollY > threshold);
      }

      if (!trackedSections.length) return;
      const marker = window.scrollY + 180;
      let activeId = null;

      for (let i = 0; i < trackedSections.length; i++) {
        const top = trackedSections[i].el.offsetTop;
        if (marker >= top) activeId = trackedSections[i].id;
      }

      trackedSections.forEach((item) => {
        const isActive = item.id === activeId;
        item.link.classList.toggle('is-active', isActive);
        if (isActive) item.link.setAttribute('aria-current', 'location');
        else item.link.removeAttribute('aria-current');
      });
    }

    const utils = root.Portfolio?.Utils;
    if (utils) {
      utils.registerScrollHandler(updateStickyAndSpy);
    }

    window.addEventListener('scroll', updateStickyAndSpy, { passive: true });
    window.addEventListener('resize', updateStickyAndSpy, { passive: true });
    updateStickyAndSpy();
  }

  function initNavigation() {
    initSmoothAnchors();
    initStickyBarAndSpy();
    initLenis();
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Navigation = {
    scrollToTarget,
    initSmoothAnchors,
    initLenis,
    initStickyBarAndSpy,
    initNavigation
  };
})(typeof window !== 'undefined' ? window : this);
