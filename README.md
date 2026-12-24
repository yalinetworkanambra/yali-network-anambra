# YALI Network Anambra — Official Website

Official website for the **Young African Leaders Initiative (YALI) Network, Anambra State**, documenting leadership, education, climate action, gender equity, and digital skills programmes across Anambra State.

## Local Development

```bash
npm install
npm run dev
```

## Production Build & Preview

```bash
npm run build
npm start
```

## Netlify Deployment

This repository includes `netlify.toml` and `public/_redirects`, so Netlify auto-detects everything:
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **SPA Routing:** Automatically rewrites `/*` to `/index.html` (`200`) so direct links and refreshes on `/about`, `/projects/:slug`, `/team`, and `/contact` work seamlessly.

## Adding New Projects

1. Place new project photos in `public/media/projects/`.
2. Add a new project entry at the top of `PROJECTS` in `src/data/projects.js`.
3. Update `IMPACT_STATS` and `QUARTERLY_ARC` in `src/data/site.js` as needed.
4. Commit and push to `main` — Netlify automatically rebuilds and publishes the update.
