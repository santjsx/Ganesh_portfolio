/**
 * PROJECTS MODULE
 * Renders selected backend projects with minimal interactive architecture diagrams.
 */
(function (root) {
  'use strict';

  const CHECK_ICON = `
    <svg class="feature-check" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3.5 8.5L6.5 11.5L12.5 4.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;

  function renderProjects() {
    const grid = document.getElementById('projects-grid');
    const data = root.Portfolio?.PORTFOLIO_DATA;
    const diagrams = root.Portfolio?.Diagrams;
    if (!grid || !data || !Array.isArray(data.projects)) return;

    grid.innerHTML = data.projects
      .map(
        (proj) => `
        <article class="surface project-card">
          <div>
            ${diagrams ? diagrams.renderDiagramHTML(proj) : ''}

            <div class="project-body">
              <h3 class="project-title">${proj.title}</h3>
              <p class="project-desc">${proj.description}</p>

              <ul class="project-features">
                ${proj.features
                  .map(
                    (feat) => `
                  <li>
                    ${CHECK_ICON}
                    <span>${feat}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>

              <p class="project-tech">${proj.stack.join(' · ')}</p>
            </div>
          </div>

          <div class="project-actions">
            <button type="button" class="btn btn-primary btn-compact" data-open-case="${proj.id}">
              View Project
            </button>
            <a href="${proj.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-compact">
              Source Code
            </a>
          </div>
        </article>
      `
      )
      .join('');

    if (diagrams && diagrams.bindDiagramInteractions) {
      diagrams.bindDiagramInteractions(grid);
    }
  }

  root.Portfolio = root.Portfolio || {};
  root.Portfolio.Projects = {
    renderProjects
  };
})(typeof window !== 'undefined' ? window : this);
