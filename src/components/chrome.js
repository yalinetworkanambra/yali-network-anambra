import { SITE } from '../data/site.js';
import { asset } from '../utils/paths.js';

export const ICONS = {
  arrowRight: `<svg class="icon-arrow" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10h12M11 5l5 5-5 5"/></svg>`,
  arrowDiag: `<svg class="icon-diag" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 14L14 6M8 6h6v6"/></svg>`,
  arrowLeft: `<svg class="icon-back" width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 10H4M9 5l-5 5 5 5"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
  close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  search: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`,
  pause: `<svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><rect x="5" y="4" width="3.5" height="12" rx="1"/><rect x="11.5" y="4" width="3.5" height="12" rx="1"/></svg>`,
  play: `<svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M6 4.5l10 5.5-10 5.5V4.5z"/></svg>`,
  volumeOn: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`,
  volumeOff: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`,
  chevronLeft: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>`,
  chevronRight: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>`,
};

export function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Team', path: '/team' },
  { label: 'Contact', path: '/contact' },
];

export function renderHeader(currentPath) {
  const isActive = (path) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  };
  const logoSrc = asset(SITE.logo);

  return `
    <header id="site-header" class="site-header site-header--over-dark">
      <div class="container site-header__inner">
        <a href="/" data-link class="brand-lockup" aria-label="${SITE.name} home">
          <img src="${logoSrc}" alt="${SITE.name} emblem" class="brand-lockup__logo" width="36" height="36" />
          <span class="brand-lockup__text">
            <span class="brand-lockup__title">${SITE.shortTitle}</span>
            <span class="brand-lockup__sub">${SITE.subTitle}</span>
          </span>
        </a>

        <nav class="desktop-nav" aria-label="Primary navigation">
          ${NAV_ITEMS.map(
            (item) => `
              <a href="${item.path}" data-link class="nav-link ${isActive(item.path) ? 'is-active' : ''}" ${
                isActive(item.path) ? 'aria-current="page"' : ''
              }>
                ${item.label}
              </a>
            `
          ).join('')}
          <a href="/contact" data-link class="btn btn--yali btn--sm" id="header-join-cta">Join Us</a>
        </nav>

        <button
          type="button"
          id="mobile-menu-open"
          class="mobile-menu-btn"
          aria-label="Open menu"
          aria-expanded="false"
          aria-controls="mobile-drawer"
        >
          ${ICONS.menu}
        </button>
      </div>
    </header>

    <div id="mobile-drawer" class="mobile-drawer" aria-hidden="true" role="dialog" aria-label="Mobile navigation">
      <div class="mobile-drawer__top">
        <a href="/" data-link class="brand-lockup">
          <img src="${logoSrc}" alt="" class="brand-lockup__logo" width="34" height="34" />
          <span class="brand-lockup__text">
            <span class="brand-lockup__title">${SITE.shortTitle}</span>
            <span class="brand-lockup__sub">${SITE.subTitle}</span>
          </span>
        </a>
        <button type="button" id="mobile-menu-close" class="mobile-menu-btn" aria-label="Close menu">
          ${ICONS.close}
        </button>
      </div>
      <nav class="mobile-drawer__links" aria-label="Mobile links">
        ${NAV_ITEMS.map(
          (item) => `
            <a href="${item.path}" data-link class="mobile-drawer__link ${isActive(item.path) ? 'is-active' : ''}">
              <span>${item.label}</span>
              ${ICONS.arrowDiag}
            </a>
          `
        ).join('')}
      </nav>
      <div class="mobile-drawer__footer">
        <a href="/contact" data-link class="btn btn--yali" style="width:100%">Join the Network</a>
        <div>${SITE.contact.email} · ${SITE.contact.phoneDisplay}</div>
      </div>
    </div>
  `;
}

export function renderFooter() {
  const logoSrc = asset(SITE.logo);
  return `
    <footer class="site-footer">
      <div class="container">
        <div class="site-footer__main">
          <div>
            <a href="/" data-link class="brand-lockup">
              <img src="${logoSrc}" alt="${SITE.name} emblem" class="brand-lockup__logo" width="40" height="40" />
              <span class="brand-lockup__text">
                <span class="brand-lockup__title">${SITE.shortTitle}</span>
                <span class="brand-lockup__sub">${SITE.subTitle}</span>
              </span>
            </a>
            <p class="footer-brand__desc">${SITE.footerBio}</p>
          </div>

          <div>
            <h2 class="footer-col__title">Explore</h2>
            <ul class="footer-list">
              ${NAV_ITEMS.map(
                (item) => `<li><a href="${item.path}" data-link>${item.label}</a></li>`
              ).join('')}
            </ul>
          </div>

          <div>
            <h2 class="footer-col__title">Connect</h2>
            <ul class="footer-list">
              <li><a href="${SITE.contact.phoneHref}">${SITE.contact.phoneDisplay}</a></li>
              <li><a href="${SITE.contact.emailHref}">${SITE.contact.email}</a></li>
              ${SITE.socials
                .map(
                  (s) =>
                    `<li><a href="${s.href}" target="_blank" rel="noopener noreferrer">${s.label} ↗</a></li>`
                )
                .join('')}
            </ul>
          </div>
        </div>

        <div class="site-footer__bottom">
          <span>© 2026 ${SITE.name}</span>
          <a href="/" data-link>${SITE.tagline}</a>
        </div>
      </div>
    </footer>
  `;
}

export function renderProjectCard(project, delayMs = 0, animateReveal = true) {
  const badgeClass = project.isNew ? 'project-card__badge project-card__badge--new' : 'project-card__badge';
  const coverSrc = asset(project.cover);
  let mediaHtml = '';

  if (project.coverMode === 'video-dispatch' && project.coverVideo) {
    const videoSrc = asset(project.coverVideo);
    const countLabel =
      project.videoDuration || (project.videos?.length ? `${project.videos.length} Videos` : 'Video');
    mediaHtml = `
      <div class="project-card__media project-card__media--video-preview">
        <span class="${badgeClass}">${project.number} · ${project.quarter}</span>
        <video
          class="project-card__video"
          autoplay
          muted
          loop
          playsinline
          webkit-playsinline
          preload="metadata"
          poster="${coverSrc}"
          aria-label="${escapeHtml(project.coverAlt || project.title)}"
        >
          <source src="${videoSrc}" type="video/mp4" />
        </video>
        <div class="project-card__video-scrim" aria-hidden="true"></div>
        <span class="project-card__video-tag">${ICONS.play} ${escapeHtml(countLabel)}</span>
      </div>
    `;
  } else if (project.coverMode === 'video-dispatch') {
    mediaHtml = `
      <div class="project-card__media project-card__media--video">
        <span class="${badgeClass}">${project.number} · ${project.quarter}</span>
        <div class="video-dispatch-card__inner">
          <div class="video-dispatch-card__top">
            <span class="video-dispatch-card__pill">${ICONS.play} Video Dispatch${
              project.videoDuration ? ` · ${escapeHtml(project.videoDuration)}` : ''
            }</span>
          </div>
          <div class="video-dispatch-card__stat">${escapeHtml(project.coverMeta || '')}</div>
          <div class="video-dispatch-card__sub">${escapeHtml(project.meta?.location || project.periodLabel)}</div>
        </div>
      </div>
    `;
  } else if (project.coverMode === 'framed') {
    mediaHtml = `
      <div class="project-card__media project-card__media--framed">
        <span class="${badgeClass}">${project.number} · ${project.quarter}</span>
        <div class="framed-editorial__copy">
          <span class="framed-editorial__kicker">${escapeHtml(project.coverKicker || project.periodLabel)}</span>
          <span class="framed-editorial__title">${escapeHtml(project.title)}</span>
          <span class="framed-editorial__meta">${escapeHtml(project.coverMeta || project.meta?.format || '')}</span>
        </div>
        <div class="framed-editorial__thumb">
          <img src="${coverSrc}" alt="${escapeHtml(project.coverAlt || project.title)}" decoding="async" />
        </div>
      </div>
    `;
  } else if (project.coverMode === 'poster') {
    mediaHtml = `
      <div class="project-card__media project-card__media--poster">
        <span class="${badgeClass}">${project.number} · ${project.quarter}</span>
        <img src="${coverSrc}" alt="${escapeHtml(project.coverAlt || project.title)}" decoding="async" />
      </div>
    `;
  } else {
    mediaHtml = `
      <div class="project-card__media">
        <span class="${badgeClass}">${project.number} · ${project.quarter}</span>
        <img src="${coverSrc}" alt="${escapeHtml(project.coverAlt || project.title)}" decoding="async" />
      </div>
    `;
  }

  const revealClass = animateReveal ? 'reveal' : '';
  return `
    <a href="/projects/${project.slug}" data-link class="project-card ${revealClass}" style="--reveal-delay:${delayMs}ms">
      ${mediaHtml}
      <div class="project-card__body">
        <div class="project-card__top">
          <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
          <span class="project-card__arrow">${ICONS.arrowDiag}</span>
        </div>
        <p class="project-card__summary">${escapeHtml(project.summary)}</p>
        <div class="project-card__tags">
          ${project.themes.map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
        </div>
      </div>
    </a>
  `;
}

export function renderLightboxShell() {
  return `
    <div id="lightbox" class="lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Image viewer">
      <div class="lightbox__bar">
        <span id="lightbox-counter" class="lightbox__counter">1 / 1</span>
        <button type="button" id="lightbox-close" class="lightbox__close" aria-label="Close image viewer">
          ${ICONS.close}
        </button>
      </div>
      <div class="lightbox__stage">
        <button type="button" id="lightbox-prev" class="lightbox__nav lightbox__nav--prev" aria-label="Previous image">
          ${ICONS.chevronLeft}
        </button>
        <img id="lightbox-img" class="lightbox__img" src="" alt="" />
        <button type="button" id="lightbox-next" class="lightbox__nav lightbox__nav--next" aria-label="Next image">
          ${ICONS.chevronRight}
        </button>
      </div>
      <div id="lightbox-caption" class="lightbox__caption"></div>
    </div>
  `;
}
