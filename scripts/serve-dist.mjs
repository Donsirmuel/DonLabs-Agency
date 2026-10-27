#!/usr/bin/env node
/**
 * Local static server that approximates the Vercel rewrite rules.
 *
 * This is for verification only. It is not a deployment and does not prove
 * Vercel edge behavior. It serves the generated route files, redirects
 * trailing slashes, and returns 404.html with HTTP 404 for unknown paths.
 */

import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(rootDir, 'dist');
const port = Number(process.env.PORT || 4173);

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webm': 'video/webm',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
};

const fileForPath = (pathname) => {
  if (pathname === '/') return path.join(distDir, 'index.html');

  if (path.extname(pathname)) {
    return path.join(distDir, pathname.slice(1));
  }

  return path.join(distDir, pathname.slice(1), 'index.html');
};

const sendFile = async (res, filePath, status = 200) => {
  try {
    const info = await stat(filePath);
    if (!info.isFile()) throw new Error('not a file');

    res.writeHead(status, {
      'Content-Type': contentTypes[path.extname(filePath)] || 'application/octet-stream',
      'Content-Length': info.size,
      ...(status === 404 ? { 'X-Robots-Tag': 'noindex, follow' } : {}),
    });
    createReadStream(filePath).pipe(res);
  } catch {
    res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Local verification server could not read the requested file.');
  }
};

const server = http.createServer(async (req, res) => {
  const host = String(req.headers.host || '');
  const requestUrl = new URL(req.url || '/', `http://${host || 'localhost'}`);
  const pathname = decodeURIComponent(requestUrl.pathname);

  if (host.startsWith('www.')) {
    res.writeHead(308, { Location: `https://donlabs.site${pathname}${requestUrl.search}` });
    res.end();
    return;
  }

  if (pathname === '/index.html') {
    res.writeHead(308, { Location: '/' });
    res.end();
    return;
  }

  if (pathname !== '/' && pathname.endsWith('/')) {
    res.writeHead(308, { Location: pathname.replace(/\/+$/, '') + requestUrl.search });
    res.end();
    return;
  }

  const filePath = fileForPath(pathname);

  try {
    const info = await stat(filePath);
    if (!info.isFile()) throw new Error('not a file');
    await sendFile(res, filePath);
  } catch {
    await sendFile(res, path.join(distDir, '404.html'), 404);
  }
});

server.listen(port, '127.0.0.1', () => {
  console.log(`[serve-dist] http://127.0.0.1:${port}`);
});
