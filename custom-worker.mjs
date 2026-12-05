import openNextWorker, {
  DOQueueHandler,
  DOShardedTagCache,
  BucketCachePurge,
} from './.open-next/worker.js';
import { BUILD_ID } from './.open-next/build-id.js';

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge };

const PUBLIC_CACHE_PATHS = new Set([
  '/',
  '/apps',
  '/pricing',
  '/about',
  '/docs',
  '/blog',
  '/contact',
]);

function isCacheablePublicPage(request, url) {
  if (request.method !== 'GET' || url.search) return false;
  if (
    request.headers.get('rsc') ||
    request.headers.get('next-router-prefetch') ||
    request.headers.get('next-router-state-tree')
  ) {
    return false;
  }
  if (PUBLIC_CACHE_PATHS.has(url.pathname)) return true;
  return url.pathname.startsWith('/apps/') || url.pathname.startsWith('/legal/');
}

const worker = {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!isCacheablePublicPage(request, url)) {
      return openNextWorker.fetch(request, env, ctx);
    }

    const cache = caches.default;
    const cacheKey = new Request(
      `https://${url.host}${url.pathname}?__v=${encodeURIComponent(BUILD_ID)}`,
      { method: 'GET' }
    );

    const cached = await cache.match(cacheKey);
    if (cached) {
      const hitHeaders = new Headers(cached.headers);
      hitHeaders.set('x-edge-cache', 'HIT');
      return new Response(cached.body, {
        status: cached.status,
        statusText: cached.statusText,
        headers: hitHeaders,
      });
    }

    const response = await openNextWorker.fetch(request, env, ctx);
    if (
      response.status === 200 &&
      (response.headers.get('content-type') || '').includes('text/html') &&
      !response.headers.get('set-cookie')
    ) {
      const cacheHeaders = new Headers(response.headers);
      cacheHeaders.delete('vary');
      cacheHeaders.set('cache-control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
      const [bodyForCache, bodyForClient] = response.body
        ? response.body.tee()
        : [null, null];

      ctx.waitUntil(
        cache.put(
          cacheKey,
          new Response(bodyForCache, {
            status: response.status,
            statusText: response.statusText,
            headers: cacheHeaders,
          })
        )
      );

      const clientHeaders = new Headers(cacheHeaders);
      clientHeaders.set('x-edge-cache', 'MISS');
      return new Response(bodyForClient, {
        status: response.status,
        statusText: response.statusText,
        headers: clientHeaders,
      });
    }

    return response;
  },
};

export default worker;
