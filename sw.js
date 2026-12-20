/* 英語ループ service worker
   方針: ネットワーク優先(3秒で見切り) → だめなら保存済みを使う。
   CACHE名は固定。同じ名前のままファイルが更新されるので、名前の更新作業は不要。 */
const CACHE = 'eigo-loop-v1';
const SHELL = ['./', 'index.html', 'learn-data.js', 'research-data.js', 'manifest.webmanifest',
  'icon-192.png', 'icon-512.png', 'icon-maskable-512.png', 'apple-touch-icon.png', 'favicon-32.png'];
const TIMEOUT = 3000;
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.add(new Request(u, {cache: 'reload'})).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
function networkFirst(req) {
  return new Promise(resolve => {
    let done = false;
    const fallback = () => caches.open(CACHE).then(c => c.match(req, {ignoreSearch: true})).then(hit => hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined));
    const t = setTimeout(() => { if (done) return; fallback().then(h => { if (h && !done) { done = true; resolve(h); } }); }, TIMEOUT);
    fetch(req, {cache: 'no-cache'}).then(r => {
      clearTimeout(t);
      if (r && r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      if (!done) { done = true; resolve(r); }
    }).catch(() => { clearTimeout(t); if (!done) { done = true; fallback().then(h => resolve(h || Response.error())); } });
  });
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const font = /(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if (url.origin !== location.origin && !font) return;
  if (font) {   // フォントは保存済みを優先し、裏で更新
    e.respondWith(caches.open(CACHE).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }
  e.respondWith(networkFirst(req));
});
