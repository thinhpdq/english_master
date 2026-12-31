// English Master Service Worker (Auto-synced by build_single_file.py)
const CACHE_NAME = 'english-master-pwa-v3.9.5';
const TTS_RUNTIME_CACHE = 'em-linux-tts-runtime-v1';
const TTS_CDN_HOSTS = ['cdn.jsdelivr.net', 'cdnjs.cloudflare.com', 'unpkg.com'];
const CORE_SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon.svg'
];
const DATA_ASSETS = [];
const PRECACHE_ASSETS = CORE_SHELL_ASSETS.concat(DATA_ASSETS);

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cacheUrls = async (urls, cacheMode) => {
      const batchSize = 16;
      for (let i = 0; i < urls.length; i += batchSize) {
        const slice = urls.slice(i, i + batchSize);
        await Promise.all(slice.map(async url => {
          const req = new Request(url, { cache: cacheMode });
          const res = await fetch(req);
          if (!res || !res.ok) throw new Error('Precache failed: ' + url);
          const finalRes = res.redirected
            ? new Response(await res.arrayBuffer(), { status: res.status, statusText: res.statusText, headers: res.headers })
            : res;
          await cache.put(url, finalRes);
        }));
      }
    };
    await cacheUrls(CORE_SHELL_ASSETS, 'no-cache');
    await cacheUrls(DATA_ASSETS, 'default');
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(k => k.startsWith('english-master-pwa-') && k !== CACHE_NAME)
            .map(k => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const reqUrl = new URL(event.request.url);
  if (reqUrl.origin !== self.location.origin) {
    if (TTS_CDN_HOSTS.indexOf(reqUrl.hostname) !== -1) {
      event.respondWith((async () => {
        const ttsCache = await caches.open(TTS_RUNTIME_CACHE);
        const cached = await ttsCache.match(event.request);
        if (cached) return cached;
        const netRes = await fetch(event.request);
        if (netRes && netRes.ok) {
          ttsCache.put(event.request, netRes.clone()).catch(() => {});
        }
        return netRes;
      })());
    }
    return;
  }

  if (event.request.mode === 'navigate') {
    event.respondWith((async () => {
      const cachedPage = await caches.match('./index.html', { ignoreSearch: true })
        || await caches.match('./', { ignoreSearch: true });
      try {
        const netPromise = fetch(event.request).then(res => {
          if (res && res.ok && !res.redirected) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put('./index.html', copy)).catch(() => {});
          }
          return res;
        });
        if (!cachedPage) return await netPromise;
        const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error('nav-timeout')), 2500));
        return await Promise.race([netPromise, timeoutPromise]);
      } catch (e) {
        if (cachedPage) return cachedPage;
        return Response.error();
      }
    })());
    return;
  }

  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(cached => {
      if (cached) return cached;
      return fetch(event.request).then(res => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(event.request, copy)).catch(() => {});
        }
        return res;
      });
    })
  );
});
