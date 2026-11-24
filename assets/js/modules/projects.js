/**
 * PROJECTS MODULE
 * Renders selected project showcase cards with bespoke stages and interactive buttons.
 */
(function (root) {
  'use strict';

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const data = root.Portfolio?.PORTFOLIO_DATA;
    const diagrams = root.Portfolio?.Diagrams;
    if (!grid || !data || !Array.isArray(data.projects)) return;

    grid.innerHTML = data.projects
      .map(
        (proj) => `
        <article class="project-card bento-surface p-4 sm:p-5 flex flex-col justify-between gap-5">
          <div class="space-y-5">
            <button type="button" data-open-case="${proj.id}" class="project-stage w-full text-left block cursor-pointer" aria-label="Open case study for ${proj.title}">
              ${diagrams ? diagrams.getProjectDiagramSVG(proj.id) : ''}
            </button>

            <div class="px-1.5 sm:px-2 space-y-3">
              <div class="space-y-1.5">
                <h3 class="font-display font-semibold text-xl tracking-[-0.02em] text-ink">
                  ${proj.title}
                </h3>
                <p class="text-sm text-muted leading-relaxed">
                  ${proj.subtitle}
                </p>
              </div>

              <ul class="space-y-1.5 pt-1">
                ${proj.highlights
                  .map(
                    (item) => `
                  <li class="flex items-start gap-2.5 text-sm text-ink/85 leading-snug">
                    <span class="w-1.5 h-1.5 rounded-full bg-subtle mt-2 shrink-0" aria-hidden="true"></span>
                    <span>${item}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>

              <p class="text-xs font-medium text-muted pt-2 border-t border-line">
                ${proj.stack.join(', ')}
              </p>
            </div>
          </div>

          <div class="px-1.5 sm:px-2 pt-1 flex flex-wrap items-center gap-2.5">
            <button type="button" data-open-case="${proj.id}" class="btn-solid">
              Read Case Study
            </button>
            <a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn-soft">
              Source Code
            </a>
          </div>
        </article>
      `
      )
      .join('');
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Projects = {
    renderProjects
  };
})(typeof window !== 'undefined' ? window : this);
