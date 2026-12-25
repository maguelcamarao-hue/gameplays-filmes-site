#!/usr/bin/env node

/*
 * Gameplays Filmes - servidor do site portado.
 *
 * - Serve os arquivos originais do app (pasta public/) sem alterações.
 * - Encaminha /api/* e /tmdb/* para o backend original (series.nzapps.online),
 *   ajustando apenas os cabeçalhos de proxy (Origin/Referer/Host, cookies e
 *   redirecionamentos) para que o site funcione publicado em outro domínio.
 * - Fallback de SPA para rotas como /entrar, /criar-conta, etc.
 *
 * Uso: node server.js  (porta padrão 3000; configure com PORT e BACKEND_ORIGIN)
 */

import http from 'node:http';
import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, URL } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'public');
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '0.0.0.0';
const BACKEND_ORIGIN = (process.env.BACKEND_ORIGIN || 'https://series.nzapps.online').replace(/\/+$/, '');
const BACKEND_URL = new URL(BACKEND_ORIGIN);
const BACKEND_TRANSPORT = BACKEND_URL.protocol === 'http:' ? http : https;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const HOP_BY_HOP = new Set([
  'connection',
  'keep-alive',
  'proxy-authenticate',
  'proxy-authorization',
  'te',
  'trailer',
  'transfer-encoding',
  'upgrade',
]);

function isProxyPath(pathname) {
  return (
    pathname === '/api' ||
    pathname.startsWith('/api/') ||
    pathname === '/tmdb' ||
    pathname.startsWith('/tmdb/')
  );
}

function rewriteSetCookie(cookie) {
  return String(cookie).replace(/;\s*Domain=[^;]*/gi, '');
}

function rewriteLocation(location) {
  try {
    const url = new URL(location, BACKEND_ORIGIN + '/');
    if (url.origin === BACKEND_ORIGIN) {
      return url.pathname + url.search + url.hash;
    }
  } catch {
    /* mantém o valor original */
  }
  return location;
}

function proxyRequest(req, res) {
  const headers = {};
  for (const [key, value] of Object.entries(req.headers)) {
    if (value === undefined) continue;
    const lower = key.toLowerCase();
    if (HOP_BY_HOP.has(lower)) continue;
    if (lower === 'x-forwarded-host' || lower === 'forwarded') continue;
    headers[lower] = value;
  }

  headers.host = BACKEND_URL.host;
  headers.origin = BACKEND_ORIGIN;
  headers.referer = BACKEND_ORIGIN + req.url;

  const upstream = BACKEND_TRANSPORT.request(
    {
      protocol: BACKEND_URL.protocol,
      hostname: BACKEND_URL.hostname,
      port: BACKEND_URL.port || (BACKEND_URL.protocol === 'https:' ? 443 : 80),
      method: req.method,
      path: req.url,
      headers,
    },
    (up) => {
      const responseHeaders = {};
      for (const [key, value] of Object.entries(up.headers)) {
        if (value === undefined) continue;
        const lower = key.toLowerCase();
        if (HOP_BY_HOP.has(lower) || lower === 'set-cookie') continue;
        if (lower === 'location' && typeof value === 'string') {
          responseHeaders[lower] = rewriteLocation(value);
          continue;
        }
        responseHeaders[lower] = value;
      }
      const cookies = up.headers['set-cookie'];
      if (cookies) {
        responseHeaders['set-cookie'] = (Array.isArray(cookies) ? cookies : [cookies]).map(rewriteSetCookie);
      }
      res.writeHead(up.statusCode || 502, responseHeaders);
      up.pipe(res);
    }
  );

  upstream.on('error', () => {
    if (!res.headersSent) {
      res.writeHead(502, {
        'content-type': 'application/json; charset=utf-8',
        'cache-control': 'no-store',
      });
      res.end(JSON.stringify({ error: 'bad_gateway', message: 'Falha ao conectar com o servidor.' }));
    } else {
      res.destroy();
    }
  });

  req.on('aborted', () => upstream.destroy());
  res.on('close', () => {
    if (!res.writableEnded) upstream.destroy();
  });

  req.pipe(upstream);
}

function resolvePublicFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }
  if (decoded.includes('\0')) return null;

  const relative = path.normalize(decoded).replace(/^([/\\])+/, '');
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) return null;

  let file = path.join(ROOT, relative);
  if (file !== ROOT && !file.startsWith(ROOT + path.sep)) return null;

  try {
    let stat = fs.statSync(file);
    if (stat.isDirectory()) {
      file = path.join(file, 'index.html');
      stat = fs.statSync(file);
    }
    if (stat.isFile()) return { file, stat };
  } catch {
    /* arquivo não encontrado */
  }
  return null;
}

function sendFile(req, res, fileInfo, statusCode) {
  const { file, stat } = fileInfo;
  const ext = path.extname(file).toLowerCase();
  const base = path.basename(file).toLowerCase();
  const noCache = ext === '.html' || base === 'sw.js' || ext === '.webmanifest';
  const headers = {
    'content-type': MIME[ext] || 'application/octet-stream',
    'content-length': stat.size,
    'cache-control': noCache ? 'no-cache' : 'public, max-age=3600',
    'x-content-type-options': 'nosniff',
    'referrer-policy': 'strict-origin-when-cross-origin',
  };

  res.writeHead(statusCode, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  const stream = fs.createReadStream(file);
  stream.on('error', () => res.destroy());
  stream.pipe(res);
}

function serveStatic(req, res, pathname) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { allow: 'GET, HEAD', 'content-type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const fileInfo = resolvePublicFile(pathname);
  if (fileInfo) {
    sendFile(req, res, fileInfo, 200);
    return;
  }

  const ext = path.extname(pathname);
  const acceptsHtml = String(req.headers.accept || '').includes('text/html');
  if (!ext || acceptsHtml) {
    const indexInfo = resolvePublicFile('/index.html');
    if (indexInfo) {
      sendFile(req, res, indexInfo, 200);
      return;
    }
  }

  const notFoundInfo = resolvePublicFile('/404.html');
  if (notFoundInfo) {
    sendFile(req, res, notFoundInfo, 404);
    return;
  }

  res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' });
  res.end('Not Found');
}

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = new URL(req.url, 'http://localhost').pathname;
  } catch {
    res.writeHead(400, { 'content-type': 'text/plain; charset=utf-8' });
    res.end('Bad Request');
    return;
  }

  if (isProxyPath(pathname)) {
    proxyRequest(req, res);
    return;
  }
  serveStatic(req, res, pathname);
});

server.listen(PORT, HOST, () => {
  console.log(`Gameplays Filmes rodando em http://localhost:${PORT}`);
  console.log(`Backend: ${BACKEND_ORIGIN}`);
});

export default server;
