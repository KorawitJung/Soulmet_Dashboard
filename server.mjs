import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8787);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.woff2': 'font/woff2',
};

// Only these are public: the three pages, LICENSE, and everything under /assets/.
const PAGES = new Set(['/index.html', '/soulmet.html', '/comparison.html', '/privacy.html', '/analysis.html', '/LICENSE']);

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'DENY',
  // Everything is self-hosted now. 'unsafe-inline' remains because the pages still use inline <script>/style attributes.
  'Content-Security-Policy': "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'none'",
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, { ...SECURITY_HEADERS, ...headers });
  res.end(body);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(res, 405, 'Method Not Allowed', { Allow: 'GET, HEAD' });
  }

  let reqPath;
  try {
    reqPath = decodeURIComponent((req.url || '/').split('?')[0].split('#')[0]);
  } catch {
    return send(res, 400, 'Bad Request');
  }
  if (reqPath === '/') reqPath = '/index.html';

  const allowed = PAGES.has(reqPath) || reqPath.startsWith('/assets/');
  const hasDotSegment = reqPath.split('/').some((seg) => seg.startsWith('.'));
  const fullPath = path.resolve(__dirname, '.' + reqPath);
  if (!allowed || hasDotSegment || reqPath.includes('\0') || !fullPath.startsWith(__dirname + path.sep)) {
    return send(res, 404, 'Not found');
  }

  fs.readFile(fullPath, (err, data) => {
    if (err) return send(res, 404, 'Not found');
    const ext = path.extname(fullPath).toLowerCase();
    const type = ext ? MIME[ext] || 'application/octet-stream' : 'text/plain; charset=utf-8';
    send(res, 200, req.method === 'HEAD' ? undefined : data, { 'Content-Type': type });
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Soulmet deck running at http://127.0.0.1:${PORT}`);
});
