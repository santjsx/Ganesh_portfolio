/**
 * CAPABILITIES MODULE
 * Renders technical capabilities 2x2 grid with signature concave folder cutout tabs.
 */
(function (root) {
  'use strict';

  function renderCapabilities() {
    const grid = document.getElementById('capabilities-grid');
    const data = root.Portfolio?.PORTFOLIO_DATA;
    if (!grid || !data || !Array.isArray(data.capabilities)) return;

    grid.innerHTML = data.capabilities
      .map(
        (cap) => `
        <article class="capability-card bento-surface relative flex flex-col justify-between">
          <!-- Signature Top-Left Concave Tab Cutout -->
          <div class="flex items-start">
            <div class="notch-tab-tl pr-5 pb-3 pt-1 pl-1">
              <h3 class="font-display font-medium text-sm sm:text-[0.95rem] text-ink">
                ${cap.title}
              </h3>
              <svg class="notch-fillet fillet-right-top" viewBox="-1 -1 21 21" aria-hidden="true">
                <path d="M-1 -1 L20 -1 L20 0 A20 20 0 0 0 0 20 L-1 20 Z" />
              </svg>
              <svg class="notch-fillet fillet-left-bottom" viewBox="-1 -1 21 21" aria-hidden="true">
                <path d="M-1 -1 L20 -1 L20 0 A20 20 0 0 0 0 20 L-1 20 Z" />
              </svg>
            </div>
          </div>

          <div class="px-6 sm:px-8 pt-6 pb-8 space-y-5 flex-1 flex flex-col justify-between">
            <p class="font-display text-base sm:text-[1.0625rem] text-muted leading-[1.6]">
              ${cap.desc}
            </p>
            <p class="text-xs font-medium text-ink/80 pt-3 border-t border-line">
              ${cap.tags}
            </p>
          </div>
        </article>
      `
      )
      .join('');
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Capabilities = {
    renderCapabilities
  };
})(typeof window !== 'undefined' ? window : this);
