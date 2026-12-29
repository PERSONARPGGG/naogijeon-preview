// 오프라인: 화면(HTML)은 네트워크 먼저, 해시가 붙은 파일은 캐시 먼저. 우리 사이트의 GET 만 다룸.
const VERSION = "03ffa4657f";
const CACHE = `naogi-${VERSION}`;
const BASE = new URL('./', self.location).pathname; // 하위 경로에 올려도 동작하게
const PAGES = ['', 'privacy.html', 'terms.html', 'legal.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png'].map((p) => BASE + p);
const ASSETS = ["assets/download-DGilyu33.js","assets/guide-D_cJWO_8.js","assets/help-CWZyrPUU.js","assets/home-0sZOLH7E.js","assets/index-CpahKrCw.css","assets/index-Qm17c3e0.js","assets/install-U6EJSuLI.js","assets/library-DN3b1OJi.js","assets/nav-mU4-0emI.js","assets/programs-BFcJKpe6.js","assets/rolldown-runtime-P3Pd_6ND.js","assets/rows-I-t08fRE.js","assets/saved-DyjFd1DD.js","assets/search-CjTvPtOf.js","assets/search-D3IV7zsM.js","assets/sheet-CcQyh0ol.js","assets/support-CQfMUS--.js","assets/tasks-CfxujLBy.js"];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll([...PAGES, ...ASSETS.map((a) => BASE + a)])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith('naogi-') && k !== CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || url.pathname.startsWith(`${BASE}api/`)) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const navigate = e.request.mode === 'navigate';
    const key = navigate && url.pathname === BASE ? BASE : e.request;
    if (url.pathname.startsWith(`${BASE}assets/`)) {
      const hit = await cache.match(e.request);
      if (hit) return hit;
    }
    try {
      const res = await fetch(e.request);
      if (res.ok) await cache.put(key, res.clone()).catch(() => {}); // 저장 공간이 없어도 화면은 보여 준다
      return res;
    } catch {
      return (await cache.match(key)) ?? (navigate ? await cache.match(BASE) : undefined) ?? Response.error();
    }
  })());
});
