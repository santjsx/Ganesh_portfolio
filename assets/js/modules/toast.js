/**
 * TOAST NOTIFICATION MODULE
 * Lightweight, accessible status feedback bar.
 */
(function (root) {
  'use strict';

  let toastTimer = null;

  function showToast(message) {
    const el = document.getElementById('toast-bar');
    if (!el) return;
    el.textContent = message;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2200);
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Toast = {
    showToast
  };
})(typeof window !== 'undefined' ? window : this);
