import { proxyRequest, getBackendOrigin } from '../../lib/proxy-core.mjs';

export default async (request) => proxyRequest(request, getBackendOrigin(process.env));

export const config = {
  path: ['/api/*', '/tmdb/*'],
};
