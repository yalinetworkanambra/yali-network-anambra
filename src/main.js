import './styles/tokens.css';
import './styles/base.css';
import './styles/layout.css';

import { SITE } from './data/site.js';
import { getProjectBySlug } from './data/projects.js';
import { stripBasePath, routeHref } from './utils/paths.js';
import { renderHeader, renderFooter, renderLightboxShell, ICONS } from './components/chrome.js';
import { renderHomePage } from './pages/home.js';
import { renderAboutPage } from './pages/about.js';
import {
  renderProjectsPage,
  filterProjects,
  renderProjectsGrid,
  formatCountLabel,
} from './pages/projects.js';
import { renderProjectDetailPage } from './pages/projectDetail.js';
import { renderTeamPage } from './pages/team.js';
import { renderContactPage } from './pages/contact.js';
import { renderNotFoundPage } from './pages/notFound.js';

const app = document.getElementById('app');

let projectsFilterState = { quarter: 'All', theme: 'All', query: '' };
let lightboxItems = [];
let lightboxIndex = 0;

function normalizePath(pathname) {
  return stripBasePath(pathname);
}

function resolveRoute(pathname) {
  const path = normalizePath(pathname);

  if (path === '/') {
    return {
      title: 'YALI Network Anambra | Young Leaders in Action',
      render: () => renderHomePage(),
      page: 'home',
    };
  }
  if (path === '/about') {
    return {
      title: 'About | YALI Network Anambra',
      render: () => renderAboutPage(),
      page: 'about',
    };
  }
  if (path === '/projects') {
    return {
      title: 'Projects | YALI Network Anambra',
      render: () => renderProjectsPage(projectsFilterState),
      page: 'projects',
    };
  }
  if (path.startsWith('/projects/')) {
    const slug = path.slice('/projects/'.length);
    const project = getProjectBySlug(slug);
    if (project) {
      return {
        title: `${project.title} | YALI Network Anambra`,
        render: () => renderProjectDetailPage(project),
        page: 'project-detail',
      };
    }
  }
  if (path === '/team') {
    return {
      title: 'Team | YALI Network Anambra',
      render: () => renderTeamPage(),
      page: 'team',
    };
  }
  if (path === '/contact') {
    return {
      title: 'Contact & Join | YALI Network Anambra',
      render: () => renderContactPage(),
      page: 'contact',
    };
  }

  return {
    title: '404 | YALI Network Anambra',
    render: () => renderNotFoundPage(),
    page: 'not-found',
  };
}

function renderApp(pathname = window.location.pathname, scrollTop = true) {
  const path = normalizePath(pathname);
  const route = resolveRoute(path);
  document.title = route.title;

  app.innerHTML = `
    ${renderHeader(path)}
    <main id="main-content" tabindex="-1">
      ${route.render()}
    </main>
    ${renderFooter()}
    ${renderLightboxShell()}
  `;

  if (scrollTop) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  bindNavigation();
  bindDrawer();
  bindHeaderScroll();
  bindReveals();
  bindCountUps();
  bindHeroVideoToggle();
  bindOutreachVideos();
  bindLightbox();
  bindImageResilience();

  if (route.page === 'projects') {
    bindProjectFilters();
  }
  if (route.page === 'contact') {
    bindContactComposer();
  }
}

function navigate(url) {
  const isInternal = url.startsWith('/');
  if (!isInternal) {
    const target = new URL(url, window.location.href);
    if (target.origin !== window.location.origin) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    url = stripBasePath(target.pathname);
  }
  closeDrawer();
  closeLightbox();
  const cleanRoute = normalizePath(url);
  if (cleanRoute !== normalizePath(window.location.pathname)) {
    window.history.pushState({}, '', routeHref(cleanRoute));
  }
  renderApp(cleanRoute, true);
}

function bindNavigation() {
  document.querySelectorAll('a[data-link]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      navigate(link.getAttribute('href'));
    });
  });
}

function openDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('mobile-menu-open');
  if (!drawer) return;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  openBtn?.setAttribute('aria-expanded', 'true');
  document.body.classList.add('drawer-open');
}

function closeDrawer() {
  const drawer = document.getElementById('mobile-drawer');
  const openBtn = document.getElementById('mobile-menu-open');
  if (!drawer) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  openBtn?.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('drawer-open');
}

function bindDrawer() {
  document.getElementById('mobile-menu-open')?.addEventListener('click', openDrawer);
  document.getElementById('mobile-menu-close')?.addEventListener('click', closeDrawer);
}

function updateScrollUI() {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('scroll-progress');
  const y = window.scrollY || 0;

  if (header) {
    if (y > 48) {
      header.classList.add('site-header--scrolled');
      header.classList.remove('site-header--over-dark');
    } else {
      header.classList.remove('site-header--scrolled');
      header.classList.add('site-header--over-dark');
    }
  }

  if (progress) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
    progress.style.setProperty('--progress', `${pct.toFixed(2)}%`);
  }
}

function bindHeaderScroll() {
  updateScrollUI();
}

function bindReveals() {
  const els = Array.from(document.querySelectorAll('.reveal'));
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Immediately reveal anything already in or near the viewport
  const vh = window.innerHeight || 900;
  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < vh + 120) {
      el.classList.add('is-visible');
    }
  });

  const pending = els.filter((el) => !el.classList.contains('is-visible'));
  if (!pending.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: '0px 0px 140px 0px' }
  );

  pending.forEach((el) => observer.observe(el));
}

function bindCountUps() {
  const counters = document.querySelectorAll('[data-count-target]');
  if (!counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) return;

  const animate = (el) => {
    const target = Number(el.dataset.countTarget || 0);
    const suffix = el.dataset.countSuffix || '';
    const duration = 950;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * target);
      el.textContent = `${val}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  counters.forEach((c) => obs.observe(c));
}

function bindHeroVideoToggle() {
  const video = document.getElementById('hero-video');
  const toggle = document.getElementById('hero-video-toggle');
  const soundToggle = document.getElementById('hero-sound-toggle');
  if (!video || !toggle) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let userPaused = false;

  const syncPlayButton = () => {
    const paused = video.paused;
    toggle.querySelector('.hero__video-icon').innerHTML = paused ? ICONS.play : ICONS.pause;
    toggle.querySelector('.hero__video-label').textContent = paused ? 'Play' : 'Pause';
    toggle.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
    toggle.setAttribute('aria-pressed', String(paused));
  };

  const syncSoundButton = () => {
    if (!soundToggle) return;
    const isMuted = video.muted;
    soundToggle.querySelector('.hero__sound-icon').innerHTML = isMuted ? ICONS.volumeOff : ICONS.volumeOn;
    soundToggle.querySelector('.hero__sound-label').textContent = isMuted ? 'Sound off' : 'Sound on';
    soundToggle.setAttribute('aria-label', isMuted ? 'Turn hero video sound on' : 'Mute hero video sound');
    soundToggle.setAttribute('aria-pressed', String(!isMuted));
    soundToggle.classList.toggle('is-active', !isMuted);
  };

  video.addEventListener('play', syncPlayButton);
  video.addEventListener('playing', syncPlayButton);
  video.addEventListener('pause', syncPlayButton);
  video.addEventListener('volumechange', syncSoundButton);

  const playMuted = () => {
    if (userPaused || prefersReduced) return;
    video.defaultMuted = true;
    video.muted = true;
    const p = video.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        syncPlayButton();
        syncSoundButton();
      }).catch(() => {
        syncPlayButton();
        syncSoundButton();
      });
    } else {
      syncPlayButton();
      syncSoundButton();
    }
  };

  const tryAutoplayUnmutedFirst = () => {
    if (userPaused || prefersReduced) return;
    // Try unmuted playback first; if browser policy blocks unmuted autoplay, immediately fall back to muted playback
    video.muted = false;
    video.volume = 0.85;
    const p = video.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        syncPlayButton();
        syncSoundButton();
      }).catch(() => {
        playMuted();
      });
    } else {
      syncPlayButton();
      syncSoundButton();
    }
  };

  if (prefersReduced) {
    video.pause();
    video.muted = true;
    syncPlayButton();
    syncSoundButton();
  } else {
    tryAutoplayUnmutedFirst();
  }

  soundToggle?.addEventListener('click', () => {
    if (video.muted) {
      video.muted = false;
      video.volume = 0.85;
      if (video.paused && !userPaused) {
        video.play().catch(() => {});
      }
    } else {
      video.muted = true;
    }
    syncSoundButton();
  });

  toggle.addEventListener('click', () => {
    if (video.paused) {
      userPaused = false;
      video.play().catch(() => playMuted());
    } else {
      userPaused = true;
      video.pause();
    }
    syncPlayButton();
  });
}

function bindOutreachVideos() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.project-card__video').forEach((vid) => {
    vid.defaultMuted = true;
    vid.muted = true;
    if (!prefersReduced) {
      vid.play().catch(() => {});
    }
  });

  const players = Array.from(document.querySelectorAll('.outreach-video-player'));
  players.forEach((player) => {
    player.addEventListener('play', () => {
      players.forEach((other) => {
        if (other !== player && !other.paused) {
          other.pause();
        }
      });
    });
  });
}

function bindImageResilience() {
  document.querySelectorAll('img').forEach((img) => {
    if (img.dataset.resilienceBound) return;
    img.dataset.resilienceBound = '1';
    const baseSrc = img.getAttribute('src');
    if (!baseSrc) return;

    const retry = () => {
      const tries = Number(img.dataset.retryCount || 0);
      if (tries >= 3) return;
      img.dataset.retryCount = String(tries + 1);
      const delay = 280 * (tries + 1) + Math.floor(Math.random() * 240);
      setTimeout(() => {
        const sep = baseSrc.includes('?') ? '&' : '?';
        img.src = `${baseSrc}${sep}v=${tries + 1}`;
      }, delay);
    };

    img.addEventListener('error', retry);
    if (img.complete && img.naturalWidth === 0) {
      retry();
    }
  });
}

function bindProjectFilters() {
  const updateGrid = () => {
    const filtered = filterProjects(projectsFilterState);
    const container = document.getElementById('projects-grid-container');
    const countLabel = document.getElementById('projects-count-label');
    if (container) {
      container.innerHTML = renderProjectsGrid(filtered);
      bindNavigation();
      bindReveals();
      bindOutreachVideos();
      bindImageResilience();
      document.getElementById('empty-reset-btn')?.addEventListener('click', resetFilters);
    }
    if (countLabel) {
      countLabel.textContent = formatCountLabel(filtered.length);
    }
  };

  const resetFilters = () => {
    projectsFilterState = { quarter: 'All', theme: 'All', query: '' };
    renderApp('/projects', false);
  };

  document.querySelectorAll('[data-filter-quarter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      projectsFilterState.quarter = btn.dataset.filterQuarter;
      document.querySelectorAll('[data-filter-quarter]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      updateGrid();
    });
  });

  document.querySelectorAll('[data-filter-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      projectsFilterState.theme = btn.dataset.filterTheme;
      document.querySelectorAll('[data-filter-theme]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      updateGrid();
    });
  });

  const searchInput = document.getElementById('project-search');
  searchInput?.addEventListener('input', (e) => {
    projectsFilterState.query = e.target.value;
    updateGrid();
  });

  document.getElementById('reset-filters-btn')?.addEventListener('click', resetFilters);
  document.getElementById('empty-reset-btn')?.addEventListener('click', resetFilters);
}

function openLightbox(items, index) {
  lightboxItems = items;
  lightboxIndex = index;
  const lb = document.getElementById('lightbox');
  if (!lb || !lightboxItems.length) return;
  syncLightbox();
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.classList.add('lightbox-open');
}

function syncLightbox() {
  const item = lightboxItems[lightboxIndex];
  if (!item) return;
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');
  const prevBtn = document.getElementById('lightbox-prev');
  const nextBtn = document.getElementById('lightbox-next');

  if (img) {
    img.src = item.src;
    img.alt = item.caption || 'YALI Network Anambra photo';
  }
  if (caption) caption.textContent = item.caption || '';
  if (counter) counter.textContent = `${lightboxIndex + 1} / ${lightboxItems.length}`;
  const single = lightboxItems.length <= 1;
  if (prevBtn) prevBtn.style.display = single ? 'none' : 'inline-flex';
  if (nextBtn) nextBtn.style.display = single ? 'none' : 'inline-flex';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (!lb) return;
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('lightbox-open');
}

function stepLightbox(delta) {
  if (lightboxItems.length <= 1) return;
  lightboxIndex = (lightboxIndex + delta + lightboxItems.length) % lightboxItems.length;
  syncLightbox();
}

function bindLightbox() {
  document.querySelectorAll('[data-lightbox-group]').forEach((group) => {
    const triggers = Array.from(group.querySelectorAll('[data-lightbox-src]'));
    const items = triggers.map((el) => ({
      src: el.dataset.lightboxSrc,
      caption: el.dataset.lightboxCaption || '',
    }));

    triggers.forEach((el, idx) => {
      el.addEventListener('click', () => openLightbox(items, idx));
    });
  });

  document.getElementById('lightbox-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lightbox-prev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lightbox-next')?.addEventListener('click', () => stepLightbox(1));

  const lb = document.getElementById('lightbox');
  lb?.addEventListener('click', (e) => {
    if (e.target === lb || e.target.classList.contains('lightbox__stage')) {
      closeLightbox();
    }
  });
}

function bindContactComposer() {
  const form = document.getElementById('contact-composer');
  const feedback = document.getElementById('composer-feedback');
  if (!form) return;

  const buildPayload = () => {
    const name = document.getElementById('c-name')?.value.trim() || '';
    const interest = document.getElementById('c-interest')?.value || 'Become a member';
    const location = document.getElementById('c-location')?.value.trim() || '';
    const message = document.getElementById('c-message')?.value.trim() || '';

    if (!name || !message) {
      if (feedback) feedback.textContent = 'Please add your name and a short message first.';
      return null;
    }

    const lines = [
      `Hello YALI Network Anambra,`,
      ``,
      `Name: ${name}`,
      `Interest: ${interest}`,
      location ? `Location / Affiliation: ${location}` : null,
      ``,
      message,
    ].filter((l) => l !== null);

    return { interest, text: lines.join('\n') };
  };

  document.getElementById('send-whatsapp-btn')?.addEventListener('click', () => {
    const payload = buildPayload();
    if (!payload) return;
    const url = `https://wa.me/${SITE.contact.whatsappNumber}?text=${encodeURIComponent(payload.text)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    if (feedback) feedback.textContent = 'Opening WhatsApp with your pre-filled message.';
  });

  document.getElementById('send-email-btn')?.addEventListener('click', () => {
    const payload = buildPayload();
    if (!payload) return;
    const subject = `YALI Network Anambra — ${payload.interest}`;
    const url = `mailto:${SITE.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      payload.text
    )}`;
    window.location.href = url;
    if (feedback) feedback.textContent = 'Opening your email app addressed to yalinetworkanambra@gmail.com.';
  });

  document.getElementById('copy-note-btn')?.addEventListener('click', async () => {
    const payload = buildPayload();
    if (!payload) return;
    try {
      await navigator.clipboard.writeText(payload.text);
      if (feedback) feedback.textContent = 'Message copied to clipboard — ready to paste anywhere.';
    } catch {
      if (feedback) feedback.textContent = 'Could not copy automatically. Please use WhatsApp or Email above.';
    }
  });
}

// Global listeners
window.addEventListener('popstate', () => renderApp(window.location.pathname, true));
window.addEventListener('scroll', updateScrollUI, { passive: true });
window.addEventListener('keydown', (e) => {
  const lbOpen = document.body.classList.contains('lightbox-open');
  if (e.key === 'Escape') {
    if (lbOpen) closeLightbox();
    closeDrawer();
  } else if (lbOpen && e.key === 'ArrowLeft') {
    stepLightbox(-1);
  } else if (lbOpen && e.key === 'ArrowRight') {
    stepLightbox(1);
  }
});

// Boot
renderApp(window.location.pathname, false);
