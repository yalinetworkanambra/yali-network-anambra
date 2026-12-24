import { PROJECTS, getAllThemes, getAllQuarters } from '../data/projects.js';
import { ICONS, renderProjectCard, escapeHtml } from '../components/chrome.js';

export function renderProjectsPage(state = { quarter: 'All', theme: 'All', query: '' }) {
  const quarters = ['All', ...getAllQuarters()];
  const themes = ['All', ...getAllThemes()];

  const filtered = filterProjects(state);

  return `
    <section class="page-hero surface-ink grain-veil">
      <div class="container page-hero__inner" style="position:relative; z-index:3">
        <p class="eyebrow" style="margin:0">Our work</p>
        <h1 class="display-lg">${PROJECTS.length} documented projects across 2026</h1>
        <p class="page-hero__lead">
          Everything here is drawn from our official quarterly impact reports and verified community dispatches. New
          work is added as each programme is delivered and documented.
        </p>
      </div>
    </section>

    <section class="section surface-paper">
      <div class="container">
        <div class="filter-bar">
          <div class="filter-top">
            <div class="filter-group" role="group" aria-label="Filter by quarter">
              <span class="filter-group__label">Period</span>
              ${quarters
                .map((q) => {
                  const count = q === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.quarter === q).length;
                  return `
                    <button
                      type="button"
                      class="filter-pill ${state.quarter === q ? 'is-active' : ''}"
                      data-filter-quarter="${escapeHtml(q)}"
                    >
                      ${escapeHtml(q)} (${count})
                    </button>
                  `;
                })
                .join('')}
            </div>

            <div class="search-field">
              ${ICONS.search}
              <label for="project-search" class="sr-only">Search projects</label>
              <input
                type="search"
                id="project-search"
                placeholder="Search title, venue, partner or speaker..."
                value="${escapeHtml(state.query)}"
              />
            </div>
          </div>

          <div class="filter-group" role="group" aria-label="Filter by theme">
            <span class="filter-group__label">Theme</span>
            ${themes
              .map(
                (t) => `
                  <button
                    type="button"
                    class="filter-pill ${state.theme === t ? 'is-active' : ''}"
                    data-filter-theme="${escapeHtml(t)}"
                  >
                    ${escapeHtml(t)}
                  </button>
                `
              )
              .join('')}
          </div>

          <div class="filter-status">
            <span id="projects-count-label">${formatCountLabel(filtered.length)}</span>
            ${
              state.quarter !== 'All' || state.theme !== 'All' || state.query
                ? `<button type="button" id="reset-filters-btn" class="link-underline" style="font-size:0.72rem">Reset filters</button>`
                : ''
            }
          </div>
        </div>

        <div id="projects-grid-container">
          ${renderProjectsGrid(filtered)}
        </div>
      </div>
    </section>
  `;
}

export function filterProjects({ quarter = 'All', theme = 'All', query = '' }) {
  const q = query.trim().toLowerCase();
  return PROJECTS.filter((p) => {
    if (quarter !== 'All' && p.quarter !== quarter) return false;
    if (theme !== 'All' && !p.themes.includes(theme)) return false;
    if (q) {
      const hay = [
        p.title,
        p.subtitle,
        p.summary,
        p.quarter,
        p.periodLabel,
        p.meta?.location || '',
        ...(p.meta?.partners || []),
        ...p.themes,
        ...(p.people || []).map((x) => `${x.name} ${x.role}`),
      ]
        .join(' ')
        .toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function formatCountLabel(count) {
  if (count === PROJECTS.length) {
    return `Showing all ${PROJECTS.length} documented 2026 projects, with more added each quarter`;
  }
  return `Showing ${count} of ${PROJECTS.length} documented projects`;
}

export function renderProjectsGrid(list) {
  if (!list.length) {
    return `
      <div class="empty-state">
        <h3 class="display-sm">No matching projects</h3>
        <p class="lead" style="margin:0.75rem auto 1.5rem; max-width:44ch">
          Try clearing a theme filter or searching with another keyword such as “Onitsha”, “AI”, or “ThriveBold”.
        </p>
        <button type="button" id="empty-reset-btn" class="btn btn--ink">Show all ${PROJECTS.length} projects</button>
      </div>
    `;
  }
  return `<div class="projects-grid">${list.map((p, idx) => renderProjectCard(p, (idx % 3) * 40, false)).join('')}</div>`;
}
