import { SITE, WAYS_TO_JOIN } from '../data/site.js';
import { ICONS, escapeHtml } from '../components/chrome.js';

export function renderContactPage() {
  return `
    <section class="page-hero surface-ink grain-veil">
      <div class="container page-hero__inner" style="position:relative; z-index:3">
        <p class="eyebrow" style="margin:0">Get involved</p>
        <h1 class="display-lg">Join the network</h1>
        <p class="page-hero__lead">
          Whether you want to volunteer, partner on a project, sponsor an outreach or simply attend the next meet up,
          reach out.
        </p>
      </div>
    </section>

    <section class="section surface-paper">
      <div class="container">
        <div class="contact-grid">
          <!-- Left Column: Direct Contact Cards + Quick Composer -->
          <div>
            <p class="eyebrow reveal" style="margin:0 0 1rem">Direct channels</p>
            <div class="action-stack reveal">
              <a href="${SITE.contact.phoneHref}" class="action-row">
                <div>
                  <span class="action-row__label">Call or WhatsApp</span>
                  <span class="action-row__value">${SITE.contact.phoneDisplay}</span>
                </div>
                ${ICONS.arrowDiag}
              </a>
              <a href="${SITE.contact.emailHref}" class="action-row">
                <div>
                  <span class="action-row__label">Email</span>
                  <span class="action-row__value">${SITE.contact.email}</span>
                </div>
                ${ICONS.arrowDiag}
              </a>
              <div class="action-row">
                <div>
                  <span class="action-row__label">Based in</span>
                  <span class="action-row__value">${SITE.contact.location}</span>
                  <div style="font-size:0.84rem; color:var(--fg-muted); margin-top:0.2rem">${SITE.contact.hubs}</div>
                </div>
              </div>
            </div>

            <div class="composer-card reveal" style="--reveal-delay:90ms">
              <p class="eyebrow" style="margin:0 0 0.45rem">Quick dispatch</p>
              <h2 class="display-sm">Send a message directly</h2>
              <p style="margin:0.45rem 0 0; font-size:0.9rem; color:var(--fg-muted)">
                Fill out a short note below and launch it straight into WhatsApp or your email app pre-addressed to our
                administration.
              </p>

              <form id="contact-composer" class="composer-form" novalidate>
                <div class="form-row">
                  <div class="form-field">
                    <label for="c-name">Your name</label>
                    <input id="c-name" name="name" type="text" placeholder="e.g. Chidi Okafor" required />
                  </div>
                  <div class="form-field">
                    <label for="c-interest">How would you like to engage?</label>
                    <select id="c-interest" name="interest">
                      <option value="Become a member">Become a member</option>
                      <option value="Partner on a project">Partner on a project</option>
                      <option value="Sponsor an outreach">Sponsor an outreach</option>
                      <option value="Facilitate a session">Facilitate a session</option>
                      <option value="Media or general inquiry">Media or general inquiry</option>
                    </select>
                  </div>
                </div>

                <div class="form-field">
                  <label for="c-location">City / School / Organisation (optional)</label>
                  <input id="c-location" name="location" type="text" placeholder="e.g. Awka, Onitsha, UNIZIK..." />
                </div>

                <div class="form-field">
                  <label for="c-message">Message</label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows="3"
                    placeholder="Tell us a little about yourself or the idea you would like to collaborate on..."
                    required
                  ></textarea>
                </div>

                <div class="composer-actions">
                  <button type="button" id="send-whatsapp-btn" class="btn btn--yali">
                    Send via WhatsApp ${ICONS.arrowDiag}
                  </button>
                  <button type="button" id="send-email-btn" class="btn btn--ink">
                    Open in Email ${ICONS.arrowDiag}
                  </button>
                  <button type="button" id="copy-note-btn" class="btn btn--outline-dark">
                    Copy note
                  </button>
                </div>
                <div id="composer-feedback" class="composer-feedback" role="status" aria-live="polite"></div>
              </form>
            </div>
          </div>

          <!-- Right Column: Ways to Work With Us + Social Channels -->
          <div>
            <p class="eyebrow reveal" style="margin:0 0 1rem">Ways to work with us</p>
            <div class="arch-grid reveal" style="--reveal-delay:80ms">
              ${WAYS_TO_JOIN.map(
                (w, i) => `
                  <div class="arch-cell">
                    <span class="arch-cell__num">0${i + 1}</span>
                    <h3 class="arch-cell__title">${escapeHtml(w.title)}</h3>
                    <p class="arch-cell__body">${escapeHtml(w.body)}</p>
                  </div>
                `
              ).join('')}
            </div>

            <div style="margin-top:2.25rem" class="reveal" style="--reveal-delay:140ms">
              <p class="eyebrow" style="margin:0 0 0.5rem">Follow the work</p>
              <p style="margin:0; font-size:0.94rem; color:var(--fg-muted)">
                Read our reports, watch recorded sessions, and follow live outreach dispatches across our official
                channels.
              </p>
              <div class="social-links-row">
                ${SITE.socials
                  .map(
                    (s) => `
                      <a href="${s.href}" target="_blank" rel="noopener noreferrer" class="social-pill">
                        ${escapeHtml(s.label)} ↗
                      </a>
                    `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}
