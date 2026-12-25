/*
 * Núcleo do proxy /api/* e /tmdb/* -> backend original do Gameplays Filmes.
 * Usado pelas funções de Vercel, Netlify e Cloudflare Pages.
 *
 * O proxy reescreve somente cabeçalhos de transporte:
 *  - Origin/Referer passam a apontar para o backend (validação de CSRF)
 *  - Domain= é removido dos cookies (sessão passa a valer no novo domínio)
 *  - Location do backend é convertido em caminho relativo (mantém o usuário no site)
 */

export const DEFAULT_BACKEND_ORIGIN = 'https://series.nzapps.online';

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

const NO_BODY_STATUS = new Set([101, 204, 205, 304]);

export function getBackendOrigin(env) {
  const value = env && env.BACKEND_ORIGIN ? env.BACKEND_ORIGIN : DEFAULT_BACKEND_ORIGIN;
  return String(value).replace(/\/+$/, '');
}

function rewriteLocation(location, backendOrigin) {
  try {
    const url = new URL(location, backendOrigin + '/');
    if (url.origin === backendOrigin) {
      return url.pathname + url.search + url.hash;
    }
  } catch {
    /* mantém o valor original */
  }
  return location;
}

function rewriteSetCookie(cookie) {
  return String(cookie).replace(/;\s*Domain=[^;]*/gi, '');
}

function readSetCookies(headers) {
  if (typeof headers.getSetCookie === 'function') return headers.getSetCookie();
  const single = headers.get('set-cookie');
  return single ? [single] : [];
}

export async function proxyRequest(request, backendOriginValue) {
  const backendOrigin = String(backendOriginValue || DEFAULT_BACKEND_ORIGIN).replace(/\/+$/, '');
  const incoming = new URL(request.url);
  const allowed = incoming.pathname === '/api' || incoming.pathname.startsWith('/api/') ||
    incoming.pathname === '/tmdb' || incoming.pathname.startsWith('/tmdb/');
  if (!allowed) {
    return new Response(JSON.stringify({ error: 'not_found' }), {
      status: 404,
      headers: { 'content-type': 'application/json; charset=utf-8' },
    });
  }

  const target = new URL(incoming.pathname + incoming.search, backendOrigin);

  const headers = new Headers(request.headers);
  for (const name of HOP_BY_HOP) headers.delete(name);
  headers.delete('host');
  headers.delete('x-forwarded-host');
  headers.delete('forwarded');
  headers.delete('content-length');
  headers.set('accept-encoding', 'identity');
  headers.set('origin', backendOrigin);
  headers.set('referer', backendOrigin + incoming.pathname + incoming.search);

  const init = {
    method: request.method,
    headers,
    redirect: 'manual',
  };
  if (request.method !== 'GET' && request.method !== 'HEAD' && request.body) {
    init.body = request.body;
    init.duplex = 'half';
  }

  let upstream;
  try {
    upstream = await fetch(target, init);
  } catch {
    return new Response(
      JSON.stringify({ error: 'bad_gateway', message: 'Falha ao conectar com o servidor.' }),
      { status: 502, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } }
    );
  }

  const responseHeaders = new Headers();
  for (const [key, value] of upstream.headers) {
    const lower = key.toLowerCase();
    if (HOP_BY_HOP.has(lower) || lower === 'set-cookie') continue;
    if (lower === 'content-encoding' || lower === 'content-length') continue;
    if (lower === 'location') {
      responseHeaders.set(key, rewriteLocation(value, backendOrigin));
      continue;
    }
    responseHeaders.append(key, value);
  }
  for (const cookie of readSetCookies(upstream.headers)) {
    responseHeaders.append('set-cookie', rewriteSetCookie(cookie));
  }

  const noBody = NO_BODY_STATUS.has(upstream.status) || request.method === 'HEAD';
  return new Response(noBody ? null : upstream.body, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers: responseHeaders,
  });
}
