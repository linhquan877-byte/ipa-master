'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8'
};

const ALLOWED_FILES = new Set([
  '/index.html',
  '/sw.js',
  '/cloud-sync.js',
  '/dictation-bank.js',
  '/manifest.webmanifest',
  '/firebase-applet-config.json',
  '/icon-192.png',
  '/icon-512.png',
  '/README.txt',
  '/TEST_REPORT.txt'
]);

const NO_CACHE_FILES = new Set([
  '/index.html',
  '/sw.js',
  '/cloud-sync.js',
  '/dictation-bank.js',
  '/firebase-applet-config.json',
  '/manifest.webmanifest'
]);

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  let pathname = '/';
  try {
    pathname = new URL(req.url || '/', 'http://localhost').pathname;
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (pathname === '/') pathname = '/index.html';
  if (!ALLOWED_FILES.has(pathname)) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const filePath = path.join(ROOT, pathname.slice(1));
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(pathname).toLowerCase();
    const headers = {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      'Content-Length': data.length,
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': NO_CACHE_FILES.has(pathname)
        ? 'no-cache, must-revalidate'
        : 'public, max-age=86400'
    };

    res.writeHead(200, headers);
    if (req.method === 'HEAD') res.end();
    else res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`IPA Master running at http://localhost:${PORT}`);
});
