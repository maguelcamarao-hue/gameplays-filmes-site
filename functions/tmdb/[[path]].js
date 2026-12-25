import { proxyRequest, getBackendOrigin } from '../../lib/proxy-core.mjs';

export async function onRequest(context) {
  return proxyRequest(context.request, getBackendOrigin(context.env));
}
