/**
 * CASE STUDY MODAL MODULE
 * Manages full-screen reader modal, scroll reading progress bar, and hash synchronizer.
 */
(function (root) {
  'use strict';

  let lastFocus = null;

  function initCaseStudyModal() {
    const modal = document.getElementById('case-study-modal');
    const body = document.getElementById('cs-body');
    const closeBtn = document.getElementById('cs-close-btn');
    const topLabel = document.getElementById('cs-topbar-label');
    const topRepo = document.getElementById('cs-topbar-repo');
    const progressFill = document.getElementById('cs-progress-fill');
    if (!modal || !body || !closeBtn) return;

    const data = root.Portfolio?.PORTFOLIO_DATA;
    const diagrams = root.Portfolio?.Diagrams;
    const utils = root.Portfolio?.Utils;

    function updateReaderProgress() {
      if (!progressFill) return;
      const scrollable = modal.scrollHeight - modal.clientHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (modal.scrollTop / scrollable) * 100)) : 0;
      progressFill.style.width = pct.toFixed(1) + '%';
    }

    modal.addEventListener('scroll', updateReaderProgress, { passive: true });

    function renderReader(project) {
      const other = data.projects.find((p) => p.id !== project.id);
      if (topLabel) topLabel.textContent = project.title;
      if (topRepo) topRepo.setAttribute('href', project.repoUrl);

      body.innerHTML = `
        <header class="space-y-4 pb-8 border-b border-line">
          <h1 id="cs-modal-title" class="font-display font-semibold tracking-[-0.03em] text-ink leading-[1.1]" style="font-size: clamp(1.85rem, 4.2vw, 2.85rem);">
            ${project.title}
          </h1>
          <p class="text-base sm:text-lg text-muted leading-relaxed max-w-[660px]">
            ${project.subtitle}
          </p>
          <p class="text-xs font-medium text-ink/80 pt-1">
            Stack: ${project.stack.join(', ')}
          </p>
        </header>

        <div class="my-8 project-stage">
          ${diagrams ? diagrams.getProjectDiagramSVG(project.id) : ''}
        </div>

        <div class="space-y-10">
          <section class="space-y-2.5">
            <h2 class="font-display font-semibold text-lg text-ink">Premise</h2>
            <p class="text-sm sm:text-base text-muted leading-[1.75]">${project.caseStudy.premise}</p>
          </section>

          <section class="space-y-2.5">
            <h2 class="font-display font-semibold text-lg text-ink">System Architecture</h2>
            <p class="text-sm sm:text-base text-muted leading-[1.75]">${project.caseStudy.architecture}</p>
          </section>

          <section class="space-y-4">
            <h2 class="font-display font-semibold text-lg text-ink">Core Endpoint Flows</h2>
            <div class="bento-surface divide-y divide-line px-5 sm:px-6">
              ${project.caseStudy.endpoints
                .map(
                  (ep) => `
                <div class="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                  <span class="sm:col-span-2 text-xs font-semibold tracking-wide text-ink">${ep.method}</span>
                  <span class="sm:col-span-4 font-display font-medium text-sm text-ink">${ep.route}</span>
                  <span class="sm:col-span-6 text-sm text-muted leading-relaxed">${ep.detail}</span>
                </div>
              `
                )
                .join('')}
            </div>
          </section>

          <section class="space-y-3">
            <h2 class="font-display font-semibold text-lg text-ink">Engineering Decisions</h2>
            <ul class="space-y-2.5">
              ${project.caseStudy.decisions
                .map(
                  (item) => `
                <li class="flex items-start gap-3 text-sm sm:text-base text-muted leading-[1.7]">
                  <span class="w-1.5 h-1.5 rounded-full bg-ink mt-2.5 shrink-0" aria-hidden="true"></span>
                  <span>${item}</span>
                </li>
              `
                )
                .join('')}
            </ul>
          </section>

          <section class="space-y-3">
            <h2 class="font-display font-semibold text-lg text-ink">Challenges &amp; Lessons</h2>
            <ul class="space-y-2.5">
              ${project.caseStudy.lessons
                .map(
                  (item) => `
                <li class="flex items-start gap-3 text-sm sm:text-base text-muted leading-[1.7]">
                  <span class="w-1.5 h-1.5 rounded-full bg-subtle mt-2.5 shrink-0" aria-hidden="true"></span>
                  <span>${item}</span>
                </li>
              `
                )
                .join('')}
            </ul>
          </section>

          <section class="pt-8 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-solid">
              View Repository on GitHub
            </a>
            ${
              other
                ? `<button type="button" data-open-case="${other.id}" class="btn-soft">Next Case Study: ${other.title}</button>`
                : ''
            }
          </section>
        </div>
      `;

      modal.scrollTop = 0;
      updateReaderProgress();
    }

    function open(id, skipHashUpdate) {
      if (!data || !Array.isArray(data.projects)) return;
      const proj = data.projects.find((p) => p.id === id);
      if (!proj) return;

      if (!modal.classList.contains('is-open')) {
        lastFocus = document.activeElement;
      }

      renderReader(proj);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');

      if (utils) utils.syncScrollLock();
      closeBtn.focus();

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

      if (utils) utils.syncScrollLock();

      if (!skipHashUpdate && window.location.hash.startsWith('#case-')) {
        try {
          history.replaceState(null, '', '#work');
        } catch (e) {}
      }

      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    }

    closeBtn.addEventListener('click', () => close(false));

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-case]');
      if (trigger) open(trigger.getAttribute('data-open-case'), false);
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
