/**
 * THEME MODULE
 * Manages light/dark mode toggling, state synchronization, and localStorage persistence.
 */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'gs-norden-theme';

  function getThemeSwitches() {
    return Array.from(document.querySelectorAll('[data-theme-toggle="true"]'));
  }

  function syncSwitches(theme) {
    const isDark = theme === 'dark';
    getThemeSwitches().forEach((sw) => sw.setAttribute('aria-checked', String(isDark)));
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (e) {}

    syncSwitches(next);

    const toast = root.Portfolio?.Toast;
    if (toast && typeof toast.showToast === 'function') {
      toast.showToast(next === 'dark' ? 'Dark mode enabled' : 'Light mode enabled');
    }
  }

  function initTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    syncSwitches(currentTheme);

    getThemeSwitches().forEach((sw) => {
      // Avoid duplicate bindings
      sw.removeEventListener('click', toggleTheme);
      sw.addEventListener('click', toggleTheme);
    });
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Theme = {
    initTheme,
    toggleTheme,
    syncSwitches
  };
})(typeof window !== 'undefined' ? window : this);
