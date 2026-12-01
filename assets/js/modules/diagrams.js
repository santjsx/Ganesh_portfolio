/**
 * ARCHITECTURE DIAGRAMS MODULE
 * Minimal, theme-aware, keyboard-accessible architecture flow diagrams
 * with subtle pathway highlighting on hover, focus, or tap.
 */
(function (root) {
  'use strict';

  function renderDiagramHTML(project) {
    if (!project || !project.diagram || !Array.isArray(project.diagram.nodes)) return '';
    const { label, defaultCaption, nodes } = project.diagram;
    const count = nodes.length;

    const nodesMarkup = nodes
      .map((node, index) => {
        const arrow =
          index < count - 1
            ? `<span class="diagram-arrow" data-connector-after="${index}" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8H12.5M9.5 4.5L13 8L9.5 11.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>`
            : '';

        return `
          <div class="diagram-step">
            <button
              type="button"
              class="diagram-node-btn"
              data-diagram-project="${project.id}"
              data-node-index="${index}"
              data-node-detail="${node.detail}"
              aria-pressed="false"
            >
              <span class="diagram-node-title">${node.title}</span>
              <span class="diagram-node-sub">${node.sub}</span>
            </button>
            ${arrow}
          </div>
        `;
      })
      .join('');

    return `
      <div class="diagram-frame" data-diagram-container="${project.id}" role="region" aria-label="${project.title} architecture diagram">
        <div class="diagram-header">
          <span class="diagram-label">${label}</span>
        </div>
        <div class="diagram-flow diagram-flow-${count}">
          ${nodesMarkup}
        </div>
        <p class="diagram-caption" data-diagram-caption="${project.id}" data-default-caption="${defaultCaption}">${defaultCaption}</p>
      </div>
    `;
  }

  function bindDiagramInteractions(container) {
    const scope = container || document;
    const frames = scope.querySelectorAll('[data-diagram-container]');

    frames.forEach((frame) => {
      if (frame.dataset.bound === 'true') return;
      frame.dataset.bound = 'true';

      const projectId = frame.getAttribute('data-diagram-container');
      const captionEl = frame.querySelector(`[data-diagram-caption="${projectId}"]`);
      const defaultCaption = captionEl ? captionEl.getAttribute('data-default-caption') || '' : '';
      const buttons = Array.from(frame.querySelectorAll('.diagram-node-btn'));
      const arrows = Array.from(frame.querySelectorAll('.diagram-arrow'));

      function highlightIndex(activeIdx) {
        buttons.forEach((btn, idx) => {
          const isTarget = activeIdx !== null && idx === activeIdx;
          const isInPath = activeIdx !== null && idx <= activeIdx;
          btn.classList.toggle('is-active', isTarget);
          btn.classList.toggle('is-path', isInPath);
          btn.setAttribute('aria-pressed', String(isTarget));
        });

        arrows.forEach((arrow, idx) => {
          arrow.classList.toggle('is-active', activeIdx !== null && idx < activeIdx);
        });

        if (captionEl) {
          if (activeIdx !== null && buttons[activeIdx]) {
            captionEl.textContent = buttons[activeIdx].getAttribute('data-node-detail') || defaultCaption;
          } else {
            captionEl.textContent = defaultCaption;
          }
        }
      }

      let pinnedIndex = null;

      buttons.forEach((btn, idx) => {
        btn.addEventListener('mouseenter', () => {
          if (pinnedIndex === null) highlightIndex(idx);
        });

        btn.addEventListener('mouseleave', () => {
          if (pinnedIndex === null) highlightIndex(null);
        });

        btn.addEventListener('focus', () => {
          if (pinnedIndex === null) highlightIndex(idx);
        });

        btn.addEventListener('blur', () => {
          if (pinnedIndex === null) highlightIndex(null);
        });

        btn.addEventListener('click', () => {
          pinnedIndex = pinnedIndex === idx ? null : idx;
          highlightIndex(pinnedIndex);
        });
      });
    });
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Diagrams = {
    renderDiagramHTML,
    bindDiagramInteractions
  };
})(typeof window !== 'undefined' ? window : this);
