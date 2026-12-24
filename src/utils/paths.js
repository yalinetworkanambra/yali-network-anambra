/**
 * Automatically resolves the application root URL whether served at "/",
 * behind a reverse-proxy subpath (e.g. "/proxy/5173/"), or on GitHub Pages.
 */
function detectBaseUrl() {
  try {
    const url = import.meta.url;
    if (/\/assets\/[^/]+$/.test(url)) {
      return url.replace(/\/assets\/[^/]+$/, '/');
    }
    if (/\/src\/.*$/.test(url)) {
      return url.replace(/\/src\/.*$/, '/');
    }
  } catch {
    // Fallback below
  }
  return new URL('./', document.baseURI || window.location.href).href;
}

export const APP_BASE_URL = detectBaseUrl();
export const APP_BASE_PATH = new URL(APP_BASE_URL).pathname.replace(/\/+$/, '');

/**
 * Resolve any media/static asset path relative to the detected app base URL.
 */
export function asset(path) {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/i.test(path)) return path;
  const clean = path.replace(/^\/+/, '');
  if (!APP_BASE_PATH) return `/${clean}`;
  return new URL(clean, APP_BASE_URL).href;
}

/**
 * Prefix an internal SPA route with the detected base path if one exists.
 */
export function routeHref(path = '/') {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (!APP_BASE_PATH) return normalized;
  return normalized === '/' ? `${APP_BASE_PATH}/` : `${APP_BASE_PATH}${normalized}`;
}

/**
 * Strip the detected base path from window.location.pathname before route matching.
 */
export function stripBasePath(pathname = '/') {
  let p = pathname || '/';
  if (APP_BASE_PATH && p.startsWith(APP_BASE_PATH)) {
    p = p.slice(APP_BASE_PATH.length) || '/';
  }
  p = p.replace(/\/index\.html$/i, '') || '/';
  return p.replace(/\/+$/, '') || '/';
}
