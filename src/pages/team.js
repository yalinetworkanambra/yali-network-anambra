import { TEAM_MEMBERS, COMMUNITY_CONTRIBUTORS } from '../data/team.js';
import { ICONS, escapeHtml } from '../components/chrome.js';
import { asset } from '../utils/paths.js';

export function renderTeamPage() {
  return `
    <section class="page-hero surface-ink grain-veil">
      <div class="container page-hero__inner" style="position:relative; z-index:3">
        <p class="eyebrow" style="margin:0">Administration</p>
        <h1 class="display-lg">The people behind the work</h1>
        <p class="page-hero__lead">
          A small, committed administration coordinating members, partners and projects across Anambra State.
        </p>
      </div>
    </section>

    <section class="section surface-paper">
      <div class="container">
        <div class="section-header reveal">
          <p class="eyebrow" style="margin:0">2026 administration</p>
          <h2 class="display-md">Leadership with responsibility</h2>
          <p class="lead" style="margin:0; max-width:56ch">
            Four officers coordinating programmes, communication, records and stewardship for the network.
          </p>
        </div>

        <div class="team-grid">
          ${TEAM_MEMBERS.map(
            (member, idx) => `
              <article class="team-card reveal" style="--reveal-delay:${idx * 80}ms">
                <div class="team-card__photo">
                  <img src="${asset(member.photo)}" alt="${escapeHtml(member.alt)}" decoding="async" />
                </div>
                <div class="team-card__meta">
                  <h3 class="team-card__name">${escapeHtml(member.name)}</h3>
                  <div class="team-card__role">${escapeHtml(member.role)}</div>
                  ${
                    member.credential
                      ? `<div class="team-card__extra">${escapeHtml(member.credential)}</div>`
                      : ''
                  }
                </div>
              </article>
            `
          ).join('')}
        </div>

        <div style="margin-top:4.5rem">
          <div class="section-header reveal">
            <p class="eyebrow" style="margin:0">Community backbone</p>
            <h2 class="display-md">Facilitators, volunteers & partners on the ground</h2>
            <p class="lead" style="margin:0; max-width:60ch">
              No programme happens through four officers alone. These are some of the members, pioneer leaders and
              collaborators documented across our 2026 outreaches.
            </p>
          </div>

          <div class="partners-grid partners-grid--4 reveal">
            ${COMMUNITY_CONTRIBUTORS.map(
              (c) => `
                <div class="partner-cell">
                  <span class="partner-cell__name">${escapeHtml(c.name)}</span>
                  <span class="partner-cell__focus">${escapeHtml(c.role)}</span>
                </div>
              `
            ).join('')}
          </div>
        </div>

        <div class="join-banner reveal">
          <div style="max-width:56ch">
            <p class="eyebrow" style="margin:0 0 0.75rem; color:var(--yali)">Open to young leaders</p>
            <h2 class="display-sm" style="color:var(--paper)">
              Membership is open to young people across Anambra State.
            </h2>
            <p style="margin:0.75rem 0 0; color:var(--fg-on-dark-muted)">
              Volunteer with an outreach, facilitate a session, or simply come to the next meet up and see how the
              network runs.
            </p>
          </div>
          <a href="/contact" data-link class="btn btn--yali">
            Get in touch ${ICONS.arrowRight}
          </a>
        </div>
      </div>
    </section>
  `;
}
