/**
 * CASE STUDY MODAL MODULE
 * Accessible project detail view with deep-link hash support, focus management,
 * and Scroll/Lenis coordination.
 */
(function (root) {
  'use strict';

  let lastFocus = null;

  function initCaseStudyModal() {
    const modal = document.getElementById('case-study-modal');
    const sheet = document.getElementById('case-sheet');
    const body = document.getElementById('cs-body');
    const closeBtn = document.getElementById('cs-close-btn');
    const topLabel = document.getElementById('cs-topbar-label');
    const topRepo = document.getElementById('cs-topbar-repo');

    if (!modal || !sheet || !body || !closeBtn) return;

    const data = root.Portfolio?.PORTFOLIO_DATA;
    const diagrams = root.Portfolio?.Diagrams;
    const utils = root.Portfolio?.Utils;

    function renderCaseStudy(project) {
      const other = data.projects.find((p) => p.id !== project.id);
      if (topLabel) topLabel.textContent = project.title;
      if (topRepo) topRepo.setAttribute('href', project.repoUrl);

      body.innerHTML = `
        <header>
          <h2 id="cs-modal-title" class="case-title">${project.title}</h2>
          <p class="case-subtitle">${project.description}</p>
          <p class="case-stack">${project.stack.join(' · ')}</p>
        </header>

        ${diagrams ? diagrams.renderDiagramHTML(project) : ''}

        <section>
          <h3 class="case-section-title">What it does</h3>
          <p class="case-copy">${project.caseStudy.whatItDoes}</p>
        </section>

        <section>
          <h3 class="case-section-title">How it works</h3>
          <p class="case-copy">${project.caseStudy.howItWorks}</p>
          <div class="endpoint-list" style="margin-top: 12px;">
            ${project.caseStudy.endpoints
              .map(
                (ep) => `
              <div class="endpoint-row">
                <span class="endpoint-method">${ep.method}</span>
                <span class="endpoint-route">${ep.route}</span>
                <span class="endpoint-detail">${ep.detail}</span>
              </div>
            `
              )
              .join('')}
          </div>
        </section>

        <section>
          <h3 class="case-section-title">Technical decisions</h3>
          <ul class="decision-list">
            ${project.caseStudy.decisions
              .map(
                (item) => `
              <li>
                <span class="decision-bullet" aria-hidden="true"></span>
                <span>${item}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </section>

        <footer class="case-footer-actions">
          <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-compact">
            Repository on GitHub
          </a>
          ${
            other
              ? `<button type="button" class="btn btn-secondary btn-compact" data-open-case="${other.id}">Next: ${other.title}</button>`
              : ''
          }
        </footer>
      `;

      if (diagrams && diagrams.bindDiagramInteractions) {
        diagrams.bindDiagramInteractions(body);
      }
      body.scrollTop = 0;
    }

    function open(id, skipHashUpdate) {
      if (!data || !Array.isArray(data.projects)) return;
      const project = data.projects.find((p) => p.id === id);
      if (!project) return;

      const island = root.Portfolio?.Island;
      if (island && island.isExpanded && island.isExpanded()) {
        island.setExpanded(false, { restoreFocus: false });
      }

      if (!modal.classList.contains('is-open')) {
        lastFocus = document.activeElement;
      }

      renderCaseStudy(project);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');

      if (utils) utils.syncScrollLock(true);
      requestAnimationFrame(() => closeBtn.focus());

      if (!skipHashUpdate) {
        try {
          history.pushState({ caseId: id }, '', '#case-' + id);
        } catch (e) {}
      }
    }

    function close(skipHashUpdate) {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');

      if (utils) utils.syncScrollLock(false);

      if (!skipHashUpdate && window.location.hash.startsWith('#case-')) {
        try {
          history.replaceState(null, '', '#projects');
        } catch (e) {}
      }

      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    }

    closeBtn.addEventListener('click', () => close(false));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) close(false);
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-case]');
      if (trigger) {
        open(trigger.getAttribute('data-open-case'), false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        close(false);
      } else if (utils && utils.trapFocus) {
        utils.trapFocus(sheet, e);
      }
    });

    window.addEventListener('hashchange', () => {
      if (window.location.hash.startsWith('#case-')) {
        open(window.location.hash.replace('#case-', ''), true);
      } else if (modal.classList.contains('is-open')) {
        close(true);
      }
    });

    if (window.location.hash.startsWith('#case-')) {
      open(window.location.hash.replace('#case-', ''), true);
    }

    root.Portfolio = root.Portfolio || {};
    root.Portfolio.CaseStudy = {
      open,
      close,
      isOpen: () => modal.classList.contains('is-open')
    };
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.CaseStudy = root.Portfolio.CaseStudy || {
    initCaseStudyModal
  };
})(typeof window !== 'undefined' ? window : this);
