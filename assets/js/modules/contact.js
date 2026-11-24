/**
 * CONTACT MODAL MODULE
 * Handles contact dialog sheet, dynamic verified profiles, and quick note clipboard composer.
 */
(function (root) {
  'use strict';

  let lastContactFocus = null;
  let submitResetTimer = null;

  function initContactModal() {
    const contactModal = document.getElementById('contact-modal');
    const closeContactBtn = document.getElementById('contact-close-btn');
    const emailSlot = document.getElementById('contact-email-slot');
    const noteForm = document.getElementById('quick-note-form');
    const noteSubmitBtn = document.getElementById('note-submit-btn');
    if (!contactModal) return;

    const data = root.Portfolio?.PORTFOLIO_DATA;
    const utils = root.Portfolio?.Utils;
    const toast = root.Portfolio?.Toast;
    const drawer = root.Portfolio?.Drawer;

    // Populate contact slot
    if (emailSlot && data?.contact) {
      if (data.contact.verifiedEmail) {
        const addr = data.contact.verifiedEmail;
        emailSlot.innerHTML = `
          <div class="rounded-2xl bg-surface p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p class="text-xs text-muted">Direct Email</p>
              <a href="mailto:${addr}" class="text-sm font-medium text-ink hover:opacity-75">${addr}</a>
            </div>
            <button type="button" id="copy-email-btn" class="btn-soft min-h-[36px] px-3 text-xs">Copy Email</button>
          </div>
        `;
        const copyEmailBtn = document.getElementById('copy-email-btn');
        if (copyEmailBtn) {
          copyEmailBtn.addEventListener('click', () => {
            if (utils && utils.copyReliable(addr)) {
              if (toast) toast.showToast('Email address copied');
              copyEmailBtn.textContent = 'Copied';
              copyEmailBtn.style.transform = 'scale(0.97)';
              setTimeout(() => { copyEmailBtn.style.transform = ''; }, 140);
              setTimeout(() => { copyEmailBtn.textContent = 'Copy Email'; }, 1800);
            }
          });
        }
      } else {
        emailSlot.innerHTML = `
          <div class="rounded-2xl bg-surface p-4 space-y-3">
            <p class="text-xs text-muted leading-relaxed">
              Direct profiles are verified below. Use LinkedIn or GitHub to message immediately, or draft a quick note below to copy to your clipboard.
            </p>
            <div class="flex flex-wrap gap-2">
              <a href="${data.contact.linkedin}" target="_blank" rel="noopener noreferrer" class="btn-soft min-h-[38px] px-3.5 text-xs">LinkedIn Profile</a>
              <a href="${data.contact.github}" target="_blank" rel="noopener noreferrer" class="btn-soft min-h-[38px] px-3.5 text-xs">GitHub Profile</a>
            </div>
          </div>
        `;
      }
    }

    function openContact(triggerEl) {
      lastContactFocus = triggerEl || document.activeElement;
      contactModal.classList.add('is-open');
      contactModal.setAttribute('aria-hidden', 'false');
      if (utils) utils.syncScrollLock();
      if (closeContactBtn) closeContactBtn.focus();
    }

    function closeContact() {
      if (!contactModal.classList.contains('is-open')) return;
      contactModal.classList.remove('is-open');
      contactModal.setAttribute('aria-hidden', 'true');
      if (utils) utils.syncScrollLock();
      if (lastContactFocus && typeof lastContactFocus.focus === 'function') {
        lastContactFocus.focus();
      }
    }

    document.querySelectorAll('[data-open-contact="true"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (drawer && drawer.isOpen && drawer.isOpen()) {
          drawer.close(false);
        }
        openContact(btn);
      });
    });

    if (closeContactBtn) closeContactBtn.addEventListener('click', closeContact);

    contactModal.addEventListener('click', (e) => {
      if (e.target === contactModal) closeContact();
    });

    if (noteForm) {
      noteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const sender = document.getElementById('note-sender')?.value.trim() || 'A visitor';
        const message =
          document.getElementById('note-message')?.value.trim() ||
          'Hi Ganesh, I reviewed your backend portfolio and would like to connect about an opportunity.';
        const formatted = `Hi Ganesh,\n\n${message}\n\nBest,\n${sender}`;

        if (utils && utils.copyReliable(formatted)) {
          if (toast) toast.showToast('Message copied to clipboard');
          if (noteSubmitBtn) {
            noteSubmitBtn.textContent = 'Copied';
            clearTimeout(submitResetTimer);
            submitResetTimer = setTimeout(() => {
              noteSubmitBtn.textContent = 'Copy Message';
            }, 1800);
          }
        }

        if (data?.contact?.verifiedEmail) {
          window.location.href = `mailto:${data.contact.verifiedEmail}?subject=${encodeURIComponent(
            `Portfolio Inquiry — ${sender}`
          )}&body=${encodeURIComponent(formatted)}`;
        }
      });
    }

    root.Portfolio = root.Portfolio || {};
    root.Portfolio.Contact = {
      open: openContact,
      close: closeContact,
      isOpen: () => contactModal.classList.contains('is-open')
    };
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Contact = root.Portfolio.Contact || {
    initContactModal
  };
})(typeof window !== 'undefined' ? window : this);
