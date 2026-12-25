import { proxyRequest, getBackendOrigin } from './lib/proxy-core.mjs';

// Routing Middleware da Vercel: intercepta /api/* e /tmdb/* (ver vercel.json)
export default async function proxy(request) {
  return proxyRequest(request, getBackendOrigin(process.env));
}
