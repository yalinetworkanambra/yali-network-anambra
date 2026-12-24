import { WORK_PILLARS, PARTNERS, QUARTERLY_ARC, PRESS_FEATURES } from '../data/site.js';
import { ICONS, escapeHtml } from '../components/chrome.js';
import { asset } from '../utils/paths.js';

export function renderAboutPage() {
  return `
    <section class="page-hero surface-ink grain-veil">
      <div class="container page-hero__inner" style="position:relative; z-index:3">
        <p class="eyebrow" style="margin:0">Who we are</p>
        <h1 class="display-lg">Young leaders who show up</h1>
        <p class="page-hero__lead">
          The Young African Leaders Initiative Network, Anambra brings together young people committed to leadership,
          civic responsibility and community development.
        </p>
      </div>
    </section>

    <section class="section surface-paper">
      <div class="container">
        <div class="editorial-split">
          <div class="reveal">
            <h2 class="display-md">We convene, we train, we build, and we take the work into the state.</h2>
          </div>

          <div class="editorial-split__body reveal" style="--reveal-delay:90ms">
            <p>
              Our members are students, graduates, teachers, creatives, career professionals and community leaders
              across Anambra State. What holds the network together is a simple commitment: leadership is something you
              practise in public, not a title you carry.
            </p>
            <p>
              Every project on this website is transcribed from our official quarterly impact reports and public
              dispatches. Nothing is embellished. What you see is what our members organised, facilitated, funded and
              delivered.
            </p>
            <p>
              We work in schools, on campuses, in community halls and online, and we publish what we learn so other
              chapters can build on it.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="section section--tight surface-paper-dim">
      <div class="container">
        <div class="section-header reveal">
          <p class="eyebrow" style="margin:0">How we work</p>
          <h2 class="display-md">Four commitments that anchor every programme.</h2>
        </div>

        <div class="arch-grid arch-grid--4 reveal">
          ${WORK_PILLARS.map(
            (pillar) => `
              <article class="arch-cell">
                <span class="arch-cell__num">${pillar.num}</span>
                <h3 class="arch-cell__title">${escapeHtml(pillar.title)}</h3>
                <p class="arch-cell__body">${escapeHtml(pillar.body)}</p>
              </article>
            `
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section surface-ink grain-veil">
      <div class="container" style="position:relative; z-index:3">
        <div class="section-header--split reveal">
          <div class="section-header__stack">
            <p class="eyebrow" style="margin:0">2026 in full view</p>
            <h2 class="display-md">Four quarters of documented presence.</h2>
          </div>
          <a href="/projects" data-link class="btn btn--yali">
            Browse full archive ${ICONS.arrowRight}
          </a>
        </div>

        <div class="quarters-grid reveal">
          ${QUARTERLY_ARC.map(
            (q) => `
              <div class="quarter-cell">
                <span class="quarter-cell__tag">${escapeHtml(q.quarter)}</span>
                <div class="quarter-cell__count">${escapeHtml(q.count)}</div>
                <p class="quarter-cell__desc">${escapeHtml(q.desc)}</p>
              </div>
            `
          ).join('')}
        </div>
      </div>
    </section>

    <section class="section surface-paper">
      <div class="container">
        <div class="editorial-split" style="align-items:center">
          <figure class="editorial-media-card reveal" style="margin:0">
            <img
              src="${asset('/media/projects/leadership-audience.jpg')}"
              alt="Participants seated at Awka Window on America during a YALI Network Anambra leadership session"
              decoding="async"
            />
            <figcaption class="editorial-media-card__caption">
              <span><strong>Awka Window on America</strong> · UNIZIK</span>
              <span>Community Dialogue</span>
            </figcaption>
          </figure>

          <div class="reveal" style="--reveal-delay:100ms">
            <p class="eyebrow" style="margin:0 0 0.85rem">Partners</p>
            <h2 class="display-md">We rarely work alone.</h2>
            <p class="lead" style="margin:1rem 0 1.75rem">
              Across 2026, we partnered with 10 civic groups, student chapters, media schools, climate educators and
              inclusion advocates to deepen reach across Anambra State.
            </p>
            <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-bottom:2rem">
              ${PARTNERS.map((p) => `<span class="tag-pill tag-pill--accent">${escapeHtml(p.name)}</span>`).join('')}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:0.85rem">
              <a href="/projects" data-link class="btn btn--ink">See the projects ${ICONS.arrowRight}</a>
              <a href="/team" data-link class="btn btn--outline-dark">Meet the team</a>
            </div>
          </div>
        </div>

        <div style="margin-top:4.5rem">
          <div class="section-header reveal">
            <p class="eyebrow" style="margin:0">National coverage</p>
            <h2 class="display-md">Documented beyond our walls.</h2>
          </div>
          <div class="press-grid">
            ${PRESS_FEATURES.map(
              (pr) => `
                <a href="/projects/${pr.slug}" data-link class="press-card reveal">
                  <span class="press-card__pub">${escapeHtml(pr.outlet)}</span>
                  <h3 class="press-card__title">${escapeHtml(pr.title)}</h3>
                  <p class="press-card__note">${escapeHtml(pr.note)}</p>
                </a>
              `
            ).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}
