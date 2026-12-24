import { ICONS } from '../components/chrome.js';

export function renderNotFoundPage() {
  return `
    <section class="page-hero surface-ink grain-veil" style="min-height:72svh; display:flex; align-items:center">
      <div class="container page-hero__inner" style="position:relative; z-index:3">
        <p class="eyebrow" style="margin:0">404</p>
        <h1 class="display-lg">Page not found</h1>
        <p class="page-hero__lead">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div style="margin-top:0.75rem">
          <a href="/" data-link class="btn btn--yali">Go home ${ICONS.arrowRight}</a>
        </div>
      </div>
    </section>
  `;
}
