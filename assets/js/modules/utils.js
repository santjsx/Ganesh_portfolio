/**
 * UTILITIES MODULE
 * Centralized focus trapping, scroll locking, Lenis coordination, and clipboard utilities.
 */
(function (root) {
  'use strict';

  let lenisInstance = null;
  const scrollHandlers = [];

  function setLenis(instance) {
    lenisInstance = instance;
  }

  function getLenis() {
    return lenisInstance;
  }

  function registerScrollHandler(fn) {
    if (typeof fn === 'function') {
      scrollHandlers.push(fn);
    }
  }

  function getScrollHandlers() {
    return scrollHandlers;
  }

  function getOpenOverlays() {
    return Array.from(document.querySelectorAll('.overlay-sheet.is-open'));
  }

  function syncScrollLock() {
    const hasOpen = getOpenOverlays().length > 0;
    document.body.style.overflow = hasOpen ? 'hidden' : '';
    if (lenisInstance) {
      if (hasOpen) lenisInstance.stop();
      else lenisInstance.start();
    }
  }

  function trapFocusInOverlay(e) {
    if (e.key !== 'Tab') return;
    const openSheets = getOpenOverlays();
    if (!openSheets.length) return;
    const activeSheet = openSheets[openSheets.length - 1];
    const focusable = Array.from(
      activeSheet.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => el.offsetParent !== null);

    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function copyReliable(text) {
    try {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '0';
      area.style.left = '0';
      area.style.opacity = '0';
      area.style.pointerEvents = 'none';
      document.body.appendChild(area);
      area.focus({ preventScroll: true });
      area.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return ok;
    } catch (err) {
      return false;
    }
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Utils = {
    setLenis,
    getLenis,
    registerScrollHandler,
    getScrollHandlers,
    getOpenOverlays,
    syncScrollLock,
    trapFocusInOverlay,
    copyReliable
  };
})(typeof window !== 'undefined' ? window : this);
