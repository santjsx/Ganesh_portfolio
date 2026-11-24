/**
 * APPLICATION BOOTSTRAPPER (MAIN ENTRY POINT)
 * Coordinates modular initialization, global keyboard events, and lifecycle orchestration.
 */
(function (root) {
  'use strict';

  function setupGlobalShortcuts() {
    const utils = root.Portfolio?.Utils;

    // Accessible Focus Trapping on Tab key
    if (utils && utils.trapFocusInOverlay) {
      document.addEventListener('keydown', utils.trapFocusInOverlay);
    }

    // Unified Escape-key stack priority (Topmost sheet closes first)
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;

      const contact = root.Portfolio?.Contact;
      const caseStudy = root.Portfolio?.CaseStudy;
      const drawer = root.Portfolio?.Drawer;

      if (contact && contact.isOpen && contact.isOpen()) {
        contact.close();
      } else if (caseStudy && caseStudy.isOpen && caseStudy.isOpen()) {
        caseStudy.close(false);
      } else if (drawer && drawer.isOpen && drawer.isOpen()) {
        drawer.close(true);
      }
    });
  }

  function bootDOM() {
    const {
      Projects,
      Capabilities,
      Process,
      CaseStudy,
      Navigation,
      Theme,
      Drawer,
      Contact
    } = root.Portfolio || {};

    // 1. Render data-driven markup
    if (Projects && Projects.renderProjects) Projects.renderProjects();
    if (Capabilities && Capabilities.renderCapabilities) Capabilities.renderCapabilities();
    if (Process && Process.renderProcess) Process.renderProcess();

    // 2. Initialize interactive sheets and overlays
    if (CaseStudy && CaseStudy.initCaseStudyModal) CaseStudy.initCaseStudyModal();
    if (Drawer && Drawer.initNavDrawer) Drawer.initNavDrawer();
    if (Contact && Contact.initContactModal) Contact.initContactModal();

    // 3. Initialize theme and navigation chrome
    if (Theme && Theme.initTheme) Theme.initTheme();
    if (Navigation && Navigation.initNavigation) Navigation.initNavigation();

    // 4. Setup global keyboard controls
    setupGlobalShortcuts();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootDOM);
  } else {
    bootDOM();
  }

  window.addEventListener('load', () => {
    const nav = root.Portfolio?.Navigation;
    if (nav && nav.initLenis) {
      nav.initLenis();
    }
  });
})(typeof window !== 'undefined' ? window : this);
