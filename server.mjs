import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST_DIR = path.join(__dirname, 'dist');
const PORT = Number(process.env.PORT || 5173);
const HOST = process.env.HOST || '0.0.0.0';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};

function sendFile(req, res, filePath) {
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  const total = stat.size;

  const baseHeaders = {
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Access-Control-Allow-Origin': '*',
    'Cross-Origin-Resource-Policy': 'cross-origin',
    'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600',
  };

  const range = req.headers.range;
  if (range) {
    const match = /bytes=(\d*)-(\d*)/.exec(range);
    if (match) {
      let start = match[1] ? parseInt(match[1], 10) : 0;
      let end = match[2] ? parseInt(match[2], 10) : total - 1;
      if (Number.isNaN(start) || start < 0) start = 0;
      if (Number.isNaN(end) || end >= total) end = total - 1;
      if (start > end || start >= total) {
        res.writeHead(416, { ...baseHeaders, 'Content-Range': `bytes */${total}` });
        res.end();
        return;
      }

      const chunkSize = end - start + 1;
      res.writeHead(206, {
        ...baseHeaders,
        'Content-Range': `bytes ${start}-${end}/${total}`,
        'Content-Length': chunkSize,
      });

      if (req.method === 'HEAD') {
        res.end();
        return;
      }

      fs.createReadStream(filePath, { start, end }).pipe(res);
      return;
    }
  }

  res.writeHead(200, {
    ...baseHeaders,
    'Content-Length': total,
  });

  if (req.method === 'HEAD') {
    res.end();
    return;
  }

  fs.createReadStream(filePath).pipe(res);
}

function resolveDistFile(rawUrl) {
  const pathname = decodeURIComponent((rawUrl || '/').split('?')[0]);
  const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '');
  const candidate = path.join(DIST_DIR, safePath);

  if (!candidate.startsWith(DIST_DIR)) return null;

  if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
    return candidate;
  }

  // Fallback: if a reverse proxy left a prefix in front of /media/ or /assets/, resolve it cleanly
  const mediaIdx = pathname.indexOf('/media/');
  if (mediaIdx !== -1) {
    const alt = path.join(DIST_DIR, pathname.slice(mediaIdx));
    if (alt.startsWith(DIST_DIR) && fs.existsSync(alt) && fs.statSync(alt).isFile()) {
      return alt;
    }
  }
  const assetsIdx = pathname.indexOf('/assets/');
  if (assetsIdx !== -1) {
    const alt = path.join(DIST_DIR, pathname.slice(assetsIdx));
    if (alt.startsWith(DIST_DIR) && fs.existsSync(alt) && fs.statSync(alt).isFile()) {
      return alt;
    }
  }

  // SPA route fallback for HTML navigation requests
  const ext = path.extname(pathname);
  if (!ext || ext === '.html') {
    const indexHtml = path.join(DIST_DIR, 'index.html');
    if (fs.existsSync(indexHtml)) return indexHtml;
  }

  return null;
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain' });
    res.end('Method Not Allowed');
    return;
  }

  const filePath = resolveDistFile(req.url);
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain', 'Access-Control-Allow-Origin': '*' });
    res.end('Not Found');
    return;
  }

  try {
    sendFile(req, res, filePath);
  } catch (err) {
    console.error('Server error serving', req.url, err);
    res.writeHead(500, { 'Content-Type': 'text/plain' });
    res.end('Internal Server Error');
  }
});

server.listen(PORT, HOST, () => {
  console.log(`YALI Network Anambra server ready at http://localhost:${PORT}/`);
});
