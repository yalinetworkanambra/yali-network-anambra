import { SITE, IMPACT_STATS, PARTNERS, PRESS_FEATURES, COMMUNITY_MOMENTS } from '../data/site.js';
import { TEAM_MEMBERS } from '../data/team.js';
import { PROJECTS, FEATURED_SLUGS } from '../data/projects.js';
import { ICONS, renderProjectCard, escapeHtml } from '../components/chrome.js';
import { asset } from '../utils/paths.js';

export function renderHomePage() {
  const featured = FEATURED_SLUGS.map((slug) => PROJECTS.find((p) => p.slug === slug)).filter(Boolean);
  const heroVideoSrc = asset(SITE.heroMedia.video);
  const heroPosterSrc = asset(SITE.heroMedia.poster);

  const heroWords = [
    { text: 'Empowering', accent: false },
    { text: 'Youth,', accent: false, br: true },
    { text: 'Building', accent: false },
    { text: 'Communities', accent: true },
  ];

  return `
    <!-- Section 1: Full-Bleed Documentary Video Hero -->
    <section class="hero surface-ink grain-veil" aria-label="YALI Network Anambra introduction">
      <video
        id="hero-video"
        class="hero__video"
        autoplay
        muted
        loop
        playsinline
        webkit-playsinline
        preload="auto"
        poster="${heroPosterSrc}"
        aria-hidden="true"
      >
        <source src="${heroVideoSrc}" type="video/mp4" />
      </video>
      <div class="hero__scrim-linear" aria-hidden="true"></div>
      <div class="hero__scrim-radial" aria-hidden="true"></div>

      <div class="hero__controls" role="group" aria-label="Hero video controls">
        <button
          type="button"
          id="hero-sound-toggle"
          class="hero__ctrl-btn hero__ctrl-btn--sound"
          aria-label="Turn hero video sound on"
          aria-pressed="false"
        >
          <span class="hero__sound-icon">${ICONS.volumeOff}</span>
          <span class="hero__sound-label">Sound off</span>
        </button>
        <span class="hero__ctrl-sep" aria-hidden="true"></span>
        <button
          type="button"
          id="hero-video-toggle"
          class="hero__ctrl-btn"
          aria-label="Pause background video"
          aria-pressed="false"
        >
          <span class="hero__video-icon">${ICONS.pause}</span>
          <span class="hero__video-label">Pause</span>
        </button>
      </div>

      <div class="container hero__content">
        <div class="hero__headline-wrap">
          <p class="eyebrow" style="margin:0 0 1.15rem">${SITE.eyebrow}</p>
          <h1 class="display-xl">
            ${heroWords
              .map(
                (w, idx) =>
                  `<span class="hero-word"><span class="hero-word-inner ${
                    w.accent ? 'hero-word--accent' : ''
                  }" style="--word-delay:${idx * 105}ms">${w.text}</span></span>${w.br ? '<br />' : ''}`
              )
              .join('')}
          </h1>
        </div>

        <div class="hero__footer">
          <div class="hero__sub-group">
            ${SITE.heroDescriptions.map((p) => `<p class="hero__sub">${escapeHtml(p)}</p>`).join('')}
          </div>

          <div class="hero__scroll" aria-hidden="true">
            <span>Scroll</span>
            <span class="hero__scroll-line"></span>
          </div>

          <div class="hero__actions">
            <a href="/projects" data-link class="btn btn--yali" id="hero-cta-work">
              See our work ${ICONS.arrowRight}
            </a>
            <a href="/contact" data-link class="btn btn--outline-light" id="hero-cta-join">
              Join the network
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 2: Who We Are -->
    <section class="section surface-paper">
      <div class="container">
        <div class="editorial-split">
          <div class="reveal">
            <p class="eyebrow" style="margin:0 0 1rem">Who we are</p>
            <h2 class="display-lg">Leadership that reaches people where they are.</h2>
            <div class="editorial-split__body" style="margin-top:1.75rem">
              <p>
                YALI Network Anambra brings together young people committed to civic responsibility and community
                development. We learn together, build partnerships and turn ideas into practical work in schools,
                campuses and communities across the state.
              </p>
              <p>
                From Awka Window on America to primary and secondary classrooms across Onitsha and community homes in
                Agulu, every initiative is led by members who show up in person and document the outcome transparently.
              </p>
              <div style="padding-top:0.5rem">
                <a href="/about" data-link class="link-underline">
                  Learn about the network ${ICONS.arrowRight}
                </a>
              </div>
            </div>
          </div>

          <figure class="editorial-media-card reveal" style="--reveal-delay:120ms; margin:0">
            <img
              src="${asset('/media/facebook/eat-that-frog-cover.jpg')}"
              alt="YALI Network Anambra members and young leaders holding leadership books inside Awka Window on America"
              decoding="async"
            />
            <figcaption class="editorial-media-card__caption">
              <span><strong>Awka Window on America</strong> · Nnamdi Azikiwe University</span>
              <span>2026 Cohort</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- Section 3: Impact in View -->
    <section class="section surface-ink grain-veil">
      <div class="container" style="position:relative; z-index:3">
        <div class="section-header--split reveal">
          <div class="section-header__stack">
            <p class="eyebrow" style="margin:0">Impact in view</p>
            <h2 class="display-lg">Work that can be traced.</h2>
          </div>
          <p class="lead" style="margin:0; max-width:38ch">
            Figures are drawn from our official Q1 and Q2 2026 impact reports alongside verified Q3 and Q4 2026
            community dispatches.
          </p>
        </div>

        <div class="stats-grid reveal" style="--reveal-delay:100ms">
          ${IMPACT_STATS.map(
            (st) => `
              <div class="stat-cell">
                <div class="stat-cell__value" data-count-target="${st.target}" data-count-suffix="${st.suffix}">
                  ${st.target}${st.suffix}
                </div>
                <div class="stat-cell__label">${st.label}</div>
                <div class="stat-cell__detail">${st.detail}</div>
              </div>
            `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- Section 4: Selected Projects -->
    <section class="section surface-paper">
      <div class="container">
        <div class="section-header--split reveal">
          <div class="section-header__stack">
            <p class="eyebrow" style="margin:0">Selected projects · Q1 – Q4 2026</p>
            <h2 class="display-lg">From ideas to action.</h2>
          </div>
          <a href="/projects" data-link class="btn btn--ink">
            Explore all ${PROJECTS.length} projects ${ICONS.arrowRight}
          </a>
        </div>

        <div class="projects-grid">
          ${featured.map((p, idx) => renderProjectCard(p, (idx % 3) * 75)).join('')}
        </div>
      </div>
    </section>

    <!-- Section 5: Community Moments Strip -->
    <section class="section section--tight surface-paper-dim">
      <div class="container">
        <div class="section-header--split reveal">
          <div class="section-header__stack">
            <p class="eyebrow" style="margin:0">Field dispatches</p>
            <h2 class="display-md">Moments across Awka, Onitsha & Agulu.</h2>
          </div>
          <span class="lead" style="font-size:0.92rem">Click any photograph to view full screen</span>
        </div>

        <div class="moments-grid" data-lightbox-group="home-moments">
          ${COMMUNITY_MOMENTS.map(
            (m, i) => `
              <button
                type="button"
                class="moment-tile ${m.wide ? 'moment-tile--wide' : ''} reveal"
                style="--reveal-delay:${(i % 4) * 60}ms"
                data-lightbox-src="${asset(m.src)}"
                data-lightbox-caption="${escapeHtml(`${m.tag} — ${m.caption}`)}"
                aria-label="Inspect photo: ${escapeHtml(m.caption)}"
              >
                <img src="${asset(m.src)}" alt="${escapeHtml(m.caption)}" decoding="async" />
                <span class="moment-tile__caption">
                  <span>${escapeHtml(m.tag)}</span>
                  ${escapeHtml(m.caption)}
                </span>
              </button>
            `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- Section 6: Team Teaser (Deep Navy) -->
    <section class="section surface-navy grain-veil">
      <div class="container" style="position:relative; z-index:3">
        <div class="navy-band reveal">
          <div>
            <p class="eyebrow" style="margin:0 0 1rem">The people behind the work</p>
            <h2 class="display-lg">A committed team, building with purpose.</h2>
            <div style="margin-top:2rem">
              <a href="/team" data-link class="btn btn--paper">
                Meet the administration ${ICONS.arrowRight}
              </a>
            </div>
          </div>

          <div>
            <div class="navy-band__quote">
              Coordinating members, partners and programmes across Anambra State with clarity and care.
            </div>
            <div class="navy-band__avatars">
              ${TEAM_MEMBERS.map(
                (m) => `<img src="${asset(m.photo)}" alt="${escapeHtml(m.name)}" class="navy-band__avatar" decoding="async" />`
              ).join('')}
              <span class="navy-band__avatar-note">2026 Administration · 4 Officers</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Section 7: Partners & National Press -->
    <section class="section surface-paper">
      <div class="container">
        <div class="section-header--split reveal">
          <div class="section-header__stack">
            <p class="eyebrow" style="margin:0">Coalition & media recognition</p>
            <h2 class="display-md">We rarely work alone.</h2>
          </div>
          <a href="/about" data-link class="link-underline">
            Our story & quarterly arc ${ICONS.arrowRight}
          </a>
        </div>

        <div class="partners-grid reveal">
          ${PARTNERS.map(
            (pt) => `
              <div class="partner-cell">
                <span class="partner-cell__name">${escapeHtml(pt.name)}</span>
                <span class="partner-cell__focus">${escapeHtml(pt.focus)}</span>
              </div>
            `
          ).join('')}
        </div>

        <div style="margin-top:3rem">
          <p class="eyebrow reveal" style="margin:0 0 1.15rem">Featured in the press</p>
          <div class="press-grid">
            ${PRESS_FEATURES.map(
              (pr, idx) => `
                <a href="/projects/${pr.slug}" data-link class="press-card reveal" style="--reveal-delay:${idx * 60}ms">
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

    <!-- Section 8: Get Involved -->
    <section class="section surface-paper-dim">
      <div class="container">
        <div class="editorial-split">
          <div class="reveal">
            <p class="eyebrow" style="margin:0 0 1rem">Get involved</p>
            <h2 class="display-lg">There is room for your ideas and energy.</h2>
            <p class="lead" style="margin:1.25rem 0 0; max-width:46ch">
              Volunteer with an outreach, partner on a school programme, sponsor learning materials, or join our next
              gathering in Anambra State.
            </p>
          </div>

          <div class="action-stack reveal" style="--reveal-delay:100ms">
            <a href="${SITE.contact.emailHref}" class="action-row">
              <div>
                <span class="action-row__label">Email</span>
                <span class="action-row__value">${SITE.contact.email}</span>
              </div>
              ${ICONS.arrowDiag}
            </a>
            <a href="${SITE.contact.phoneHref}" class="action-row">
              <div>
                <span class="action-row__label">Call or WhatsApp</span>
                <span class="action-row__value">${SITE.contact.phoneDisplay}</span>
              </div>
              ${ICONS.arrowDiag}
            </a>
            <div class="action-row">
              <div>
                <span class="action-row__label">Based in</span>
                <span class="action-row__value">${SITE.contact.location}</span>
              </div>
            </div>
            <a href="/contact" data-link class="action-row action-row--dark">
              <div>
                <span class="action-row__label">Take action</span>
                <span class="action-row__value">Join, partner or support a project</span>
              </div>
              ${ICONS.arrowRight}
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}
