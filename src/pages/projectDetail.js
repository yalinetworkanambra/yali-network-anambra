import { PROJECTS, getRelatedProjects } from '../data/projects.js';
import { ICONS, renderProjectCard, escapeHtml } from '../components/chrome.js';
import { asset } from '../utils/paths.js';

export function renderProjectDetailPage(project) {
  const related = getRelatedProjects(project, 3);
  const idx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = idx > 0 ? PROJECTS[idx - 1] : null;
  const nextProject = idx >= 0 && idx < PROJECTS.length - 1 ? PROJECTS[idx + 1] : null;
  const coverSrc = asset(project.cover);

  const metaRows = [
    { label: 'Period', value: project.periodLabel },
    { label: 'Date', value: project.meta?.date },
    { label: 'Time', value: project.meta?.time },
    { label: 'Location', value: project.meta?.location },
    { label: 'Format', value: project.meta?.format },
    { label: 'Beneficiaries', value: project.meta?.beneficiaries },
    {
      label: 'Partners',
      value: project.meta?.partners?.length ? project.meta.partners.join(', ') : null,
    },
  ].filter((r) => r.value);

  let heroMediaHtml = '';
  if (project.videos?.length === 1) {
    const v = project.videos[0];
    heroMediaHtml = `
      <div class="detail-hero-media detail-hero-media--feature-video">
        <div class="video-feature-stage">
          <div class="video-feature-stage__player">
            <video
              class="outreach-video-player"
              controls
              playsinline
              webkit-playsinline
              preload="metadata"
              poster="${asset(v.poster)}"
            >
              <source src="${asset(v.src)}" type="video/mp4" />
            </video>
          </div>
          <div class="video-feature-stage__info">
            <span class="video-dispatch-card__pill">${ICONS.play} Featured Documentary · ${escapeHtml(v.duration)}</span>
            <h2 class="display-sm" style="color:var(--paper); margin:0">${escapeHtml(v.title)}</h2>
            <p style="margin:0; font-size:0.95rem; line-height:1.65; color:var(--fg-on-dark-muted)">
              ${escapeHtml(v.caption)}
            </p>
            ${
              project.quote
                ? `
                  <blockquote class="video-feature-stage__quote">
                    “${escapeHtml(project.quote.text)}”
                  </blockquote>
                `
                : ''
            }
            <div class="video-feature-stage__chips">
              <span class="tag-pill tag-pill--dark">HD Audio & Video</span>
              <span class="tag-pill tag-pill--dark">Sign-Language Interpreted</span>
            </div>
          </div>
        </div>
      </div>
    `;
  } else if (project.videos?.length > 1) {
    heroMediaHtml = `
      <div class="detail-hero-media detail-hero-media--videos">
        <div class="video-theater__header">
          <div>
            <p class="eyebrow" style="margin:0 0 0.35rem; color:var(--yali)">Outreach Video Reels · ${project.videos.length} Clips</p>
            <p style="margin:0; font-size:0.92rem; color:var(--fg-on-dark-muted)">
              Recorded live at Learning Field International School, Housing Estate, Onitsha. Press play on any clip below.
            </p>
          </div>
        </div>
        <div class="video-reel-grid">
          ${project.videos
            .map(
              (v, idx) => `
                <figure class="video-reel-card">
                  <div class="video-reel-card__player">
                    <video
                      class="outreach-video-player"
                      controls
                      playsinline
                      webkit-playsinline
                      preload="metadata"
                      poster="${asset(v.poster)}"
                    >
                      <source src="${asset(v.src)}" type="video/mp4" />
                    </video>
                  </div>
                  <figcaption class="video-reel-card__meta">
                    <div class="video-reel-card__head">
                      <span class="video-reel-card__num">0${idx + 1}</span>
                      <span class="video-reel-card__dur">${escapeHtml(v.duration)}</span>
                    </div>
                    <h3 class="video-reel-card__title">${escapeHtml(v.title)}</h3>
                    <p class="video-reel-card__caption">${escapeHtml(v.caption)}</p>
                  </figcaption>
                </figure>
              `
            )
            .join('')}
        </div>
      </div>
    `;
  } else if (project.coverMode === 'video-dispatch') {
    heroMediaHtml = `
      <div class="detail-hero-media detail-hero-media--video">
        <div class="video-dispatch-stage">
          <span class="video-dispatch-card__pill">${ICONS.play} Official Video Report${
            project.videoDuration ? ` · ${escapeHtml(project.videoDuration)}` : ''
          }</span>
          <h2 class="display-sm" style="color:var(--paper); margin:0">${escapeHtml(project.subtitle)}</h2>
          <p style="margin:0; color:var(--fg-on-dark-muted); max-width:56ch">
            This outreach was documented via video dispatch on YALI Network Anambra’s official Facebook page (${escapeHtml(
              project.coverMeta || project.periodLabel
            )}).
          </p>
          ${
            project.meta?.sourceUrl
              ? `
                <div style="margin-top:0.35rem">
                  <a
                    href="${project.meta.sourceUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn--yali"
                  >
                    ${ICONS.play} ${escapeHtml(project.meta.sourceLabel || 'Watch Video on Facebook')} ${ICONS.arrowDiag}
                  </a>
                </div>
              `
              : ''
          }
        </div>
      </div>
    `;
  } else if (project.campaignSlides?.length) {
    heroMediaHtml = `
      <div class="detail-hero-media detail-hero-media--campaign">
        <div class="campaign-stage">
          <div>
            <p class="eyebrow" style="margin:0 0 0.45rem; color:var(--yali)">Official Campaign Graphics</p>
            <p style="margin:0; font-size:0.9rem; color:var(--fg-on-dark-muted)">
              Published via YALI Network Anambra’s official Facebook dispatches. Click any slide to inspect.
            </p>
          </div>
          <div class="campaign-stage__slides" data-lightbox-group="campaign-slides">
            ${project.campaignSlides
              .map(
                (sl) => `
                  <button
                    type="button"
                    class="campaign-slide"
                    data-lightbox-src="${asset(sl.src)}"
                    data-lightbox-caption="${escapeHtml(sl.caption)}"
                    aria-label="View campaign slide: ${escapeHtml(sl.caption)}"
                  >
                    <img src="${asset(sl.src)}" alt="${escapeHtml(sl.caption)}" decoding="async" />
                  </button>
                `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;
  } else if (project.coverMode === 'poster') {
    heroMediaHtml = `
      <div class="detail-hero-media detail-hero-media--poster" data-lightbox-group="detail-hero">
        <img
          src="${coverSrc}"
          alt="${escapeHtml(project.coverAlt || project.title)}"
          style="cursor:zoom-in"
          data-lightbox-src="${coverSrc}"
          data-lightbox-caption="${escapeHtml(project.title)} — ${escapeHtml(project.subtitle)}"
        />
      </div>
    `;
  } else {
    heroMediaHtml = `
      <div class="detail-hero-media" data-lightbox-group="detail-hero">
        <img
          src="${coverSrc}"
          alt="${escapeHtml(project.coverAlt || project.title)}"
          style="cursor:zoom-in"
          data-lightbox-src="${coverSrc}"
          data-lightbox-caption="${escapeHtml(project.title)} — ${escapeHtml(project.subtitle)}"
        />
      </div>
    `;
  }

  return `
    <section class="page-hero surface-ink grain-veil">
      <div class="container page-hero__inner" style="position:relative; z-index:3">
        <a href="/projects" data-link class="detail-back">
          ${ICONS.arrowLeft} All projects
        </a>
        <p class="eyebrow" style="margin:0">${project.number} · ${escapeHtml(project.quarter)}</p>
        <h1 class="display-lg">${escapeHtml(project.title)}</h1>
        <p class="page-hero__lead">${escapeHtml(project.subtitle)}</p>
      </div>
    </section>

    <section class="section surface-paper">
      <div class="container">
        <div class="detail-layout">
          <article>
            ${heroMediaHtml}

            <div class="detail-prose">
              <p class="detail-prose__lead">${escapeHtml(project.summary)}</p>
              ${project.body.map((para) => `<p>${escapeHtml(para)}</p>`).join('')}
            </div>

            ${
              project.sessions?.length
                ? `
                  <div class="detail-block">
                    <h2 class="detail-block__title">Sessions</h2>
                    ${project.sessions
                      .map(
                        (s) => `
                          <div class="session-card">
                            <h3 class="session-card__title">${escapeHtml(s.title)}</h3>
                            <ul class="detail-list">
                              ${s.items.map((it) => `<li>${escapeHtml(it)}</li>`).join('')}
                            </ul>
                          </div>
                        `
                      )
                      .join('')}
                  </div>
                `
                : ''
            }

            ${
              project.sections?.length
                ? project.sections
                    .map(
                      (sec) => `
                        <div class="detail-block">
                          <h2 class="detail-block__title">${escapeHtml(sec.title)}</h2>
                          <ul class="detail-list">
                            ${sec.items.map((it) => `<li>${escapeHtml(it)}</li>`).join('')}
                          </ul>
                        </div>
                      `
                    )
                    .join('')
                : ''
            }

            ${
              project.quote && project.videos?.length !== 1
                ? `
                  <figure class="editorial-quote">
                    <blockquote>“${escapeHtml(project.quote.text)}”</blockquote>
                    <figcaption>— ${escapeHtml(project.quote.author)}</figcaption>
                  </figure>
                `
                : ''
            }

            ${
              project.gallery?.length && !project.campaignSlides?.length
                ? `
                  <div class="detail-block">
                    <div style="display:flex; align-items:baseline; justify-content:space-between; gap:1rem; margin-bottom:0.85rem">
                      <h2 class="detail-block__title" style="margin:0">Gallery</h2>
                      <span style="font-size:0.8rem; color:var(--fg-subtle)">${project.gallery.length} ${
                        project.gallery.length === 1 ? 'photo' : 'photos'
                      } · Click to enlarge</span>
                    </div>
                    <div class="detail-gallery" data-lightbox-group="project-gallery">
                      ${project.gallery
                        .map(
                          (img, i) => `
                            <button
                              type="button"
                              class="gallery-thumb"
                              data-lightbox-src="${asset(img.src)}"
                              data-lightbox-caption="${escapeHtml(img.caption || project.title)}"
                              aria-label="Open gallery image ${i + 1}: ${escapeHtml(img.caption || project.title)}"
                            >
                              <img src="${asset(img.src)}" alt="${escapeHtml(img.caption || project.title)}" decoding="async" />
                            </button>
                          `
                        )
                        .join('')}
                    </div>
                  </div>
                `
                : ''
            }
          </article>

          <aside class="detail-aside" aria-label="Project metadata">
            <dl class="meta-dl">
              ${metaRows
                .map(
                  (r) => `
                    <div class="meta-row">
                      <dt>${escapeHtml(r.label)}</dt>
                      <dd>${escapeHtml(r.value)}</dd>
                    </div>
                  `
                )
                .join('')}
              <div class="meta-row">
                <dt>Themes</dt>
                <dd style="display:flex; flex-wrap:wrap; gap:0.4rem; margin-top:0.35rem">
                  ${project.themes.map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}
                </dd>
              </div>
            </dl>

            ${
              project.people?.length
                ? `
                  <div class="people-list">
                    <p class="eyebrow" style="margin:0">People</p>
                    ${project.people
                      .map(
                        (person) => `
                          <div>
                            <div class="person-item__name">${escapeHtml(person.name)}</div>
                            <div class="person-item__role">${escapeHtml(person.role)}</div>
                          </div>
                        `
                      )
                      .join('')}
                  </div>
                `
                : ''
            }

            ${
              project.meta?.sourceUrl
                ? `
                  <div style="padding-top:1rem; border-top:1px solid var(--border)">
                    <a
                      href="${project.meta.sourceUrl}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="btn btn--outline-dark btn--sm"
                      style="width:100%"
                    >
                      ${escapeHtml(project.meta.sourceLabel || 'View original dispatch')} ${ICONS.arrowDiag}
                    </a>
                  </div>
                `
                : ''
            }
          </aside>
        </div>

        <div class="detail-nav-strip">
          ${
            prevProject
              ? `
                <a href="/projects/${prevProject.slug}" data-link class="detail-nav-card">
                  <span class="eyebrow">Newer project</span>
                  <strong class="display-sm" style="font-size:1.15rem">${prevProject.number} · ${escapeHtml(
                    prevProject.title
                  )}</strong>
                </a>
              `
              : `<div class="detail-nav-card" style="opacity:0.55"><span class="eyebrow">Latest entry</span><span>You are viewing our most recent documented programme.</span></div>`
          }
          ${
            nextProject
              ? `
                <a href="/projects/${nextProject.slug}" data-link class="detail-nav-card detail-nav-card--next">
                  <span class="eyebrow">Earlier project</span>
                  <strong class="display-sm" style="font-size:1.15rem">${nextProject.number} · ${escapeHtml(
                    nextProject.title
                  )}</strong>
                </a>
              `
              : `<div class="detail-nav-card detail-nav-card--next" style="opacity:0.55"><span class="eyebrow">First 2026 entry</span><span>This opened the 2026 YALI Network Anambra calendar.</span></div>`
          }
        </div>
      </div>
    </section>

    <section class="section section--tight surface-paper-dim">
      <div class="container">
        <div class="section-header--split">
          <div class="section-header__stack">
            <p class="eyebrow" style="margin:0">Keep exploring</p>
            <h2 class="display-md">Related work</h2>
          </div>
          <a href="/projects" data-link class="link-underline">View all ${PROJECTS.length} projects ${ICONS.arrowRight}</a>
        </div>
        <div class="projects-grid">
          ${related.map((p, i) => renderProjectCard(p, i * 60)).join('')}
        </div>
      </div>
    </section>
  `;
}
