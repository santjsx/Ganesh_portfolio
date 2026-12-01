/**
 * SHARED UTILITIES
 * Focus trapping, scroll locking, Lenis reference, and resilient clipboard copying.
 */
(function (root) {
  'use strict';

  let lenisInstance = null;
  const scrollListeners = [];

  function setLenis(instance) {
    lenisInstance = instance;
  }

  function getLenis() {
    return lenisInstance;
  }

  function registerScrollListener(fn) {
    if (typeof fn === 'function') {
      scrollListeners.push(fn);
    }
  }

  function notifyScrollListeners() {
    for (let i = 0; i < scrollListeners.length; i++) {
      scrollListeners[i]();
    }
  }

  function syncScrollLock(locked) {
    document.body.style.overflow = locked ? 'hidden' : '';
    if (lenisInstance) {
      if (locked) lenisInstance.stop();
      else lenisInstance.start();
    }
  }

  function trapFocus(container, e) {
    if (e.key !== 'Tab' || !container) return;
    const focusable = Array.from(
      container.querySelectorAll(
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

  function copyWithTextarea(text) {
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
      area.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(area);
      return Boolean(ok);
    } catch (err) {
      return false;
    }
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (err) {
        return copyWithTextarea(text);
      }
    }
    return copyWithTextarea(text);
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Utils = {
    setLenis,
    getLenis,
    registerScrollListener,
    notifyScrollListeners,
    syncScrollLock,
    trapFocus,
    copyText
  };
})(typeof window !== 'undefined' ? window : this);
