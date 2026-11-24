/**
 * PROCESS MODULE
 * Renders the engineering workflow accordion with smooth grid row transitions.
 */
(function (root) {
  'use strict';

  function renderProcess() {
    const container = document.getElementById('process-accordion');
    const data = root.Portfolio?.PORTFOLIO_DATA;
    if (!container || !data || !Array.isArray(data.process)) return;

    container.innerHTML = data.process
      .map((step, idx) => {
        const isFirst = idx === 0;
        const panelId = `process-panel-${idx}`;
        return `
          <div class="process-item ${isFirst ? 'is-open' : ''}">
            <button type="button" class="process-trigger w-full py-5 text-left grid grid-cols-12 gap-4 items-center group" aria-expanded="${isFirst}" aria-controls="${panelId}">
              <span class="col-span-9 sm:col-span-3 font-display font-semibold text-base sm:text-lg text-ink">${step.stage}</span>
              <span class="hidden sm:block sm:col-span-8 text-sm text-muted group-hover:text-ink transition-colors">${step.headline}</span>
              <span class="col-span-3 sm:col-span-1 text-right text-xl leading-none text-muted group-hover:text-ink">
                <span class="process-plus" aria-hidden="true">+</span>
              </span>
            </button>

            <div id="${panelId}" class="process-body">
              <div class="process-inner">
                <div class="pb-6 grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div class="sm:col-start-4 sm:col-span-8 space-y-2.5">
                    <p class="sm:hidden text-sm font-medium text-ink">${step.headline}</p>
                    <p class="text-sm text-muted leading-relaxed">${step.summary}</p>
                    <p class="text-xs font-medium text-ink/80 pt-1">Key focus: ${step.focus}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    container.addEventListener('click', (e) => {
      const trigger = e.target.closest('.process-trigger');
      if (!trigger) return;
      const item = trigger.closest('.process-item');
      const wasOpen = item.classList.contains('is-open');

      container.querySelectorAll('.process-item').forEach((el) => {
        el.classList.remove('is-open');
        const btn = el.querySelector('.process-trigger');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Process = {
    renderProcess
  };
})(typeof window !== 'undefined' ? window : this);
