/* Служебный работник: файлы приложения для запуска без сети и уведомления о звонке (Web Push). */
const V = 'domofon-v5';
const FILES = ['./', 'index.html', 'app.js', 'mqtt.js', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
/* Сначала сеть (свежая версия), без сети из кэша */
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (x) { d = { title: 'Домофон', body: e.data ? e.data.text() : '' }; }
  e.waitUntil(self.registration.showNotification(d.title || 'Домофон', {
    body: d.body || '', tag: (d.t === 'motion' ? 'motion' : 'door') + (d.door || ''), renotify: true, requireInteraction: d.t === 'call',
    icon: 'icon-192.png', badge: 'icon-192.png', data: d
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const d = e.notification.data || {};
  const url = './?' + (d.t === 'call' ? 'call=' : d.t === 'motion' ? 'motion=' : 'missed=') + (d.door || 0) + '&ts=' + (d.ts || 0);
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { c.postMessage({ open: d }); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
