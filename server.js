// server.js - Lightweight production Node server for Render / VPS
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = process.env.PORT || 3000;
const DIST_DIR = path.resolve(__dirname, 'dist');
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=UTF-8',
  '.pdf': 'application/pdf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

const server = http.createServer((req, res) => {
  const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = urlObj.pathname;

  // Contact form submissions go to Formspree from the browser (see Contact.jsx);
  // this server only serves the built static site.

  // Static File Serving
  const cleanPath = decodeURIComponent(pathname);
  let filePath = path.join(DIST_DIR, cleanPath === '/' ? 'index.html' : cleanPath);

  // If path doesn't exist directly, check if it's an SPA route or a missing static asset
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    const hasExtension = path.extname(cleanPath) !== '';
    if (!hasExtension) {
      // SPA route fallback (e.g. /projects, /about)
      filePath = path.join(DIST_DIR, 'index.html');
    } else {
      // Missing static asset -> return 404 instead of corrupting image/css/js with index.html
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/plain; charset=UTF-8');
      return res.end(`Asset not found: ${cleanPath}`);
    }
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.statusCode = 404;
      return res.end('Not found');
    }
    const ext = path.extname(filePath).toLowerCase();
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');

    // Never cache index.html so updates and deployments are visible immediately
    if (ext === '.html') {
      res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Expires', '0');
    } else if (cleanPath.startsWith('/assets/')) {
      // Fingerprinted assets with hash can be safely cached
      res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
    }

    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`Production server running on port ${PORT}`);
});
