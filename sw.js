/* Bộ nhớ đệm: tệp có ?v= thì không bao giờ đổi nên lấy thẳng từ máy; trang và tệp khác hỏi mạng trước, mạng chậm hay mất thì dùng bản đã lưu. */
const C = 'dumam', ok = r => r && (r.ok || r.type === 'opaque');
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
// giữ hai phiên bản gần nhất, xoá bản cũ hơn
async function don(c, html) {
  const v = (/\?v=([0-9a-f]+)/.exec(html) || [])[1]; if (!v) return; const k = new Request('./__v'), h = await c.match(k), L = h ? await h.json() : []; if (L[0] === v) return;
  const N = [v, ...L.filter(x => x !== v)].slice(0, 2); await c.put(k, new Response(JSON.stringify(N)));
  for (const q of await c.keys()) { const m = /\?v=([0-9a-f]+)$/.exec(q.url); if (m && !N.includes(m[1])) await c.delete(q); }
}
async function mang(q, trang) {
  const c = await caches.open(C), key = trang ? new Request('./') : q, cu = await c.match(key);
  const net = (trang ? fetch(q.url, { cache: 'no-cache', credentials: 'same-origin' }) : fetch(q)).then(async r => { if (ok(r)) { const b = r.clone(); await c.put(key, r.clone()); if (trang) b.text().then(t => don(c, t)).catch(() => {}); } return r; });
  if (!cu) return net; net.catch(() => {}); return Promise.race([net.catch(() => cu), new Promise(r => setTimeout(() => r(cu), 4000))]);
}
async function dem(q) { const c = await caches.open(C), cu = await c.match(q); if (cu) return cu; const r = await fetch(q); if (ok(r)) c.put(q, r.clone()); return r; }
self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url); if (q.method !== 'GET') return; const font = u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com';
  if (font || u.origin === location.origin && /^\?v=/.test(u.search)) e.respondWith(dem(q)); else if (u.origin === location.origin && u.href.startsWith(self.registration.scope)) e.respondWith(mang(q, q.mode === 'navigate'));
});
