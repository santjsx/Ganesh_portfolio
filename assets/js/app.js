/**
 * APPLICATION BOOTSTRAPPER
 * Coordinates modular initialization in deterministic order.
 */
(function (root) {
  'use strict';

  function boot() {
    const {
      Projects,
      CaseStudy,
      Theme,
      Island,
      Contact,
      Navigation
    } = root.Portfolio || {};

    if (Projects && Projects.renderProjects) Projects.renderProjects();
    if (CaseStudy && CaseStudy.initCaseStudyModal) CaseStudy.initCaseStudyModal();
    if (Theme && Theme.initTheme) Theme.initTheme();
    if (Island && Island.initIsland) Island.initIsland();
    if (Contact && Contact.initContact) Contact.initContact();
    if (Navigation && Navigation.initNavigation) Navigation.initNavigation();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.addEventListener('load', () => {
    const nav = root.Portfolio?.Navigation;
    if (nav && nav.initLenis) {
      nav.initLenis();
    }
  });
})(typeof window !== 'undefined' ? window : this);
