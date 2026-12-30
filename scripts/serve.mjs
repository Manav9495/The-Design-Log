/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/**
 * Local preview server for The Design Log mounted at /blogs/ (matching production).
 * Redirects "/" -> "/blogs/", strips "/blogs", and supports extensionless .html URLs.
 *
 * Usage:
 *   node scripts/serve.mjs            # http://127.0.0.1:4173/blogs/
 *   PORT=8080 node scripts/serve.mjs
 *
 * License: PolyForm Noncommercial 1.0.0 - see LICENSES.md.
 * Required Notice: Copyright © 2026 Manav Tyagi (https://manavportfolio.in)
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT) || 4173;
const BASE = '/blogs';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
};

function resolveFile(rawPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(rawPath);
  } catch {
    return null;
  }

  let rel = decoded.slice(BASE.length);
  if (!rel || rel === '/') rel = '/index.html';

  const safePath = path.resolve(ROOT, '.' + rel);
  if (safePath !== ROOT && !safePath.startsWith(ROOT + path.sep)) return null;

  if (fs.existsSync(safePath) && fs.statSync(safePath).isFile()) return safePath;
  if (fs.existsSync(safePath) && fs.statSync(safePath).isDirectory()) {
    const idx = path.join(safePath, 'index.html');
    if (fs.existsSync(idx)) return idx;
  }
  const withHtml = safePath + '.html';
  if (fs.existsSync(withHtml) && fs.statSync(withHtml).isFile()) return withHtml;

  return null;
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${HOST}:${PORT}`);
  const pathname = url.pathname;

  if (pathname === '/' || pathname === BASE) {
    res.writeHead(302, { Location: `${BASE}/` });
    res.end();
    return;
  }

  if (!pathname.startsWith(`${BASE}/`)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Not found. Open http://${HOST}:${PORT}${BASE}/`);
    return;
  }

  const filePath = resolveFile(pathname);
  if (!filePath) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`404 Not Found: ${pathname}`);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store',
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, HOST, () => {
  console.log(`The Design Log preview running at http://${HOST}:${PORT}${BASE}/`);
});
