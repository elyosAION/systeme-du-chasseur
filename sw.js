/* Service worker : appli disponible hors connexion */
const CACHE = 'elyos-system-v240';
const CORE = ['./', './index.html', './elyos3d.js?v=240', './elyos-app.js?v=240', './elyos-data.js?v=240', './elyos-guide.js?v=240', './elyos-tech.js?v=240', './elyos-anim.js?v=240', './elyos-moto.js?v=240', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png', './icons/favicon-32.png'];
/* Modèles 3D fournis (.vrm, plusieurs Mo) : cache à part, gardé d'une version à l'autre */
const VRM_CACHE = 'elyos-vrm-1';
/* Polices Google : même adresse que dans index.html (Tailwind et les icônes sont intégrés à la page) */
const CDN = [
  'https://fonts.googleapis.com/css2?family=Oxanium:wght@400;600;700;800&family=Barlow:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Spectral:ital,wght@0,400;0,500;1,400&family=Special+Elite&family=Caveat:wght@400;600&family=IM+Fell+English:ital@0;1&family=M+PLUS+1p:wght@300;400&family=Zen+Kaku+Gothic+New:wght@400;500&family=IM+Fell+DW+Pica:ital@0;1&family=Cormorant+Garamond:wght@500;600&display=swap'
];
self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE);
    await Promise.all(CDN.map(u => c.add(new Request(u, { mode: 'no-cors' })).catch(() => {})));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== CACHE && k !== 'elyos-rappel' && k !== VRM_CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  /* Musique (Wikimedia Commons) : lecture en flux, jamais mise en cache */
  if (req.url.includes('upload.wikimedia.org') || req.headers.has('range') || req.destination === 'audio') return;
  if (req.mode === 'navigate') {
    /* Page : réseau d'abord (mises à jour), cache si hors connexion */
    e.respondWith(fetch(req).then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put('./index.html', copy)); return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  if (/\/vrm\/[^?]+\.vrm(\?|$)/.test(req.url)) {
    e.respondWith(caches.open(VRM_CACHE).then(c => c.match(req).then(hit => hit || fetch(req).then(r => { if (r && r.ok) c.put(req, r.clone()); return r; }))));
    return;
  }
  /* Ressources : cache d'abord, rafraîchi en arrière-plan */
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});

/* Rappel du soir : vérification périodique (Android, appli installée) et ouverture au toucher */
const dkey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
async function rappel() {
  const c = await caches.open('elyos-rappel');
  const r = await c.match('./__rappel'); if (!r) return;
  const S = await r.json().catch(() => null); if (!S || !S.on) return;
  const now = new Date(), k = dkey(now), [h, m] = String(S.at || '20:00').split(':').map(Number);
  if (now.getHours() * 60 + now.getMinutes() < h * 60 + (m || 0) || S.sent === k) return;
  if ((S.pauses || []).some(p => k >= p[0] && k <= p[1])) return;
  if (S.day === k && S.done) return;
  const wins = await self.clients.matchAll({ type: 'window' });
  if (wins.some(w => w.visibilityState === 'visible')) return; /* l'appli ouverte s'en charge */
  S.sent = k; await c.put('./__rappel', new Response(JSON.stringify(S), { headers: { 'content-type': 'application/json' } }));
  await self.registration.showNotification('⚠ Quête quotidienne inachevée', {
    body: S.day === k ? S.body : 'La quête du jour t’attend. Le Système ne tolère pas la faiblesse.',
    icon: 'icons/icon-192.png', badge: 'icons/favicon-32.png', tag: 'elyos-quete', renotify: true, data: { url: './' }, vibrate: [80, 60, 160]
  });
}
self.addEventListener('periodicsync', e => { if (e.tag === 'elyos-rappel') e.waitUntil(rappel()); });
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil((async () => {
    const wins = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const w of wins) if ('focus' in w) return w.focus();
    if (self.clients.openWindow) return self.clients.openWindow((e.notification.data && e.notification.data.url) || './');
  })());
});
