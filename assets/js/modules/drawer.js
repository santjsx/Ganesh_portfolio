/**
 * NAVIGATION DRAWER MODULE
 * Handles slide-over navigation menu drawer, keyboard traps, and link clicks.
 */
(function (root) {
  'use strict';

  let lastDrawerFocus = null;

  function initNavDrawer() {
    const drawer = document.getElementById('nav-drawer');
    const openMenuBtn = document.getElementById('menu-open-btn');
    const closeMenuBtn = document.getElementById('menu-close-btn');
    const utils = root.Portfolio?.Utils;
    if (!drawer) return;

    function openDrawer(triggerEl) {
      lastDrawerFocus = triggerEl || document.activeElement;
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
      if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', 'true');
      if (utils) utils.syncScrollLock();
      if (closeMenuBtn) closeMenuBtn.focus();
    }

    function closeDrawer(restoreFocus) {
      if (!drawer.classList.contains('is-open')) return;
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
      if (openMenuBtn) openMenuBtn.setAttribute('aria-expanded', 'false');
      if (utils) utils.syncScrollLock();
      if (restoreFocus && lastDrawerFocus && typeof lastDrawerFocus.focus === 'function') {
        lastDrawerFocus.focus();
      }
    }

    document.querySelectorAll('[data-open-menu="true"]').forEach((btn) => {
      btn.addEventListener('click', () => openDrawer(btn));
    });

    if (closeMenuBtn) {
      closeMenuBtn.addEventListener('click', () => closeDrawer(true));
    }

    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) closeDrawer(true);
    });

    drawer.querySelectorAll('.drawer-link').forEach((link) => {
      link.addEventListener('click', () => closeDrawer(false));
    });

    root.Portfolio = root.Portfolio || {};
    root.Portfolio.Drawer = {
      open: openDrawer,
      close: closeDrawer,
      isOpen: () => drawer.classList.contains('is-open')
    };
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Drawer = root.Portfolio.Drawer || {
    initNavDrawer
  };
})(typeof window !== 'undefined' ? window : this);
