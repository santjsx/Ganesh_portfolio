/**
 * THEME ENGINE
 * Manages System / Light / Dark appearance, live OS detection, cross-tab sync,
 * browser theme-color metadata, and segmented control interactions.
 */
(function (root) {
  'use strict';

  const STORAGE_KEY = 'gs-portfolio-theme';
  const LEGACY_KEY = 'gs-norden-theme';
  const MODES = ['system', 'light', 'dark'];
  const THEME_COLORS = {
    light: '#F5F5F7',
    dark: '#000000'
  };

  let mediaQuery = null;

  function readSavedMode() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (MODES.includes(saved)) return saved;
      const legacy = localStorage.getItem(LEGACY_KEY);
      if (legacy === 'light' || legacy === 'dark') return legacy;
    } catch (e) {}
    return 'system';
  }

  function saveMode(mode) {
    try {
      localStorage.setItem(STORAGE_KEY, mode);
    } catch (e) {}
  }

  function resolveTheme(mode) {
    if (mode === 'light' || mode === 'dark') return mode;
    if (!mediaQuery && window.matchMedia) {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    }
    return mediaQuery && mediaQuery.matches ? 'dark' : 'light';
  }

  function updateMetaThemeColor(resolved) {
    const color = THEME_COLORS[resolved] || THEME_COLORS.light;
    let meta = document.querySelector('meta[name="theme-color"]:not([media])');
    if (!meta) {
      meta = document.createElement('meta');
      meta.setAttribute('name', 'theme-color');
      document.head.appendChild(meta);
    }
    meta.setAttribute('content', color);
  }

  function syncControls(mode, resolved) {
    const index = MODES.indexOf(mode);
    const control = document.getElementById('appearance-control');
    if (control && index !== -1) {
      control.setAttribute('data-active-index', String(index));
      const buttons = control.querySelectorAll('[role="radio"]');
      buttons.forEach((btn) => {
        const isChecked = btn.getAttribute('data-theme-mode') === mode;
        btn.setAttribute('aria-checked', String(isChecked));
        btn.setAttribute('tabindex', isChecked ? '0' : '-1');
      });
    }

    const quickBtn = document.getElementById('island-theme-quick');
    if (quickBtn) {
      const nextLabel = resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
      quickBtn.setAttribute('aria-label', nextLabel);
      quickBtn.setAttribute('title', nextLabel);
      const sunIcon = quickBtn.querySelector('[data-icon="sun"]');
      const moonIcon = quickBtn.querySelector('[data-icon="moon"]');
      if (sunIcon && moonIcon) {
        sunIcon.style.display = resolved === 'dark' ? 'block' : 'none';
        moonIcon.style.display = resolved === 'dark' ? 'none' : 'block';
      }
    }
  }

  function applyMode(mode, options) {
    const opts = options || {};
    const validMode = MODES.includes(mode) ? mode : 'system';
    const resolved = resolveTheme(validMode);

    document.documentElement.setAttribute('data-theme-mode', validMode);
    document.documentElement.setAttribute('data-theme', resolved);
    updateMetaThemeColor(resolved);
    syncControls(validMode, resolved);

    if (opts.persist !== false) {
      saveMode(validMode);
    }

    if (opts.announce) {
      const island = root.Portfolio?.Island;
      if (island && typeof island.showNotice === 'function') {
        const label =
          validMode === 'system'
            ? 'Appearance: System'
            : validMode === 'dark'
              ? 'Appearance: Dark'
              : 'Appearance: Light';
        island.showNotice(label);
      }
    }
  }

  function cycleQuickTheme() {
    const resolved = document.documentElement.getAttribute('data-theme') || 'light';
    const next = resolved === 'dark' ? 'light' : 'dark';
    applyMode(next, { persist: true, announce: true });
  }

  function initTheme() {
    if (window.matchMedia) {
      mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const onSystemChange = () => {
        const currentMode = document.documentElement.getAttribute('data-theme-mode') || 'system';
        if (currentMode === 'system') {
          applyMode('system', { persist: false, announce: false });
        }
      };
      if (typeof mediaQuery.addEventListener === 'function') {
        mediaQuery.addEventListener('change', onSystemChange);
      } else if (typeof mediaQuery.addListener === 'function') {
        mediaQuery.addListener(onSystemChange);
      }
    }

    window.addEventListener('storage', (e) => {
      if (e.key === STORAGE_KEY) {
        const nextMode = MODES.includes(e.newValue) ? e.newValue : 'system';
        applyMode(nextMode, { persist: false, announce: false });
      }
    });

    const control = document.getElementById('appearance-control');
    if (control) {
      const options = Array.from(control.querySelectorAll('[role="radio"]'));
      options.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          const mode = btn.getAttribute('data-theme-mode');
          applyMode(mode, { persist: true, announce: true });
        });

        btn.addEventListener('keydown', (e) => {
          let nextIdx = null;
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            nextIdx = (idx + 1) % options.length;
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            nextIdx = (idx - 1 + options.length) % options.length;
          }
          if (nextIdx !== null) {
            e.preventDefault();
            const target = options[nextIdx];
            target.focus();
            applyMode(target.getAttribute('data-theme-mode'), { persist: true, announce: true });
          }
        });
      });
    }

    const quickBtn = document.getElementById('island-theme-quick');
    if (quickBtn) {
      quickBtn.addEventListener('click', cycleQuickTheme);
    }

    const initialMode = readSavedMode();
    applyMode(initialMode, { persist: false, announce: false });

    requestAnimationFrame(() => {
      document.documentElement.classList.add('theme-ready');
    });
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Theme = {
    initTheme,
    applyMode,
    cycleQuickTheme
  };
})(typeof window !== 'undefined' ? window : this);
