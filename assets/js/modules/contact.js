/**
 * CONTACT MODULE
 * Handles email copy interaction with Dynamic Island feedback and honest clipboard fallback.
 */
(function (root) {
  'use strict';

  let resetTimer = null;

  async function copyEmail() {
    const data = root.Portfolio?.PORTFOLIO_DATA;
    const utils = root.Portfolio?.Utils;
    const island = root.Portfolio?.Island;
    const email = data?.contact?.email;
    const copyBtn = document.getElementById('copy-email-btn');
    const copyTextEl = document.getElementById('copy-email-text');
    const fallbackEl = document.getElementById('email-fallback');

    if (!email) return false;

    const ok = utils ? await utils.copyText(email) : false;

    if (ok) {
      if (fallbackEl) fallbackEl.setAttribute('hidden', '');
      if (island && island.showNotice) {
        island.showNotice('Email copied');
      }
      if (copyBtn && copyTextEl) {
        copyTextEl.textContent = 'Copied';
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          copyTextEl.textContent = 'Copy Email';
        }, 2000);
      }
      return true;
    }

    // Clipboard blocked or unavailable: reveal selectable email fallback instead of faking success
    if (fallbackEl) {
      fallbackEl.removeAttribute('hidden');
    }
    if (island && island.showNotice) {
      island.showNotice('Copy unavailable', 'info');
    }
    return false;
  }

  function initContact() {
    const copyBtn = document.getElementById('copy-email-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', copyEmail);
    }

    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Contact = {
    initContact,
    copyEmail
  };
})(typeof window !== 'undefined' ? window : this);
