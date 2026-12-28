/* Kitab at-Tashrif — pekerja luring, versi 21ec321ef1 (disusun oleh tools/bangun.js)
   Halaman dan huruf dibuka dari simpanan di HP: cepat, dan tetap jalan tanpa internet.
   Setiap versi baru diunduh utuh dulu, baru menggantikan yang lama. Panggilan ke Google Sheet tidak pernah disimpan.
   Berkas besar pemeriksa harakat (bunyi/) diurus sendiri oleh setoran/pekerja.js di simpanan "tashrif-bunyi-…". */
const ISI = 'tashrif-isi-21ec321ef1', HURUF = 'tashrif-huruf-f009581f', PUSTAKA = 'tashrif-pustaka';
const DAFTAR = ["./","k7/","k8/","k9/","setoran/","setoran/pekerja.js","manifest.webmanifest","ikon-192.png","ikon-512.png"];
const DAFTAR_HURUF = ["huruf/ibm-plex-sans-arabic-arabic-400-normal.woff2","huruf/ibm-plex-sans-arabic-arabic-700-normal.woff2","huruf/ibm-plex-sans-arabic-latin-400-normal.woff2","huruf/ibm-plex-sans-arabic-latin-700-normal.woff2","huruf/lalezar-arabic-400-normal.woff2","huruf/lalezar-latin-400-normal.woff2","huruf/scheherazade-new-arabic-400-normal.woff2","huruf/scheherazade-new-arabic-700-normal.woff2","huruf/scheherazade-new-latin-400-normal.woff2","huruf/scheherazade-new-latin-700-normal.woff2"];
const AKAR = new URL('./', self.location).pathname;

self.addEventListener('install', e => e.waitUntil((async () => {
  const isi = await caches.open(ISI);
  await Promise.all(DAFTAR.map(async a => {
    const j = await fetch(new Request(a, { cache: 'no-cache' }));
    if (!j.ok) throw new Error(a + ' ' + j.status);
    await isi.put(a, j);
  }));
  const huruf = await caches.open(HURUF);
  await Promise.all(DAFTAR_HURUF.map(async a => { if (!(await huruf.match(a))) await huruf.add(a).catch(() => {}); }));
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  const pakai = [ISI, HURUF, PUSTAKA];
  await Promise.all((await caches.keys()).filter(k => k.startsWith('tashrif-') && !k.startsWith('tashrif-bunyi-') && !pakai.includes(k)).map(k => caches.delete(k)));
  await self.clients.claim();
})()));

async function simpananDulu(nama, r) {
  const c = await caches.open(nama), ada = await c.match(r);
  if (ada) return ada;
  const j = await fetch(r);
  if (j.ok || j.type === 'opaque') c.put(r, j.clone()).catch(() => {});
  return j;
}

async function halaman(r, u) {
  const c = await caches.open(ISI), alamat = u.origin + u.pathname.replace(/index\.html$/, '');
  const ada = await c.match(alamat);
  if (ada) return ada;
  if (!alamat.endsWith('/') && await c.match(alamat + '/')) return Response.redirect(alamat + '/' + u.search, 302);
  return fetch(r).catch(async () => (await c.match('./')) || Response.error());
}

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  if (u.hostname === 'cdnjs.cloudflare.com') { e.respondWith(simpananDulu(PUSTAKA, r)); return; }
  if (u.origin !== self.location.origin || !u.pathname.startsWith(AKAR) || u.pathname.startsWith(AKAR + 'bunyi/')) return;
  if (r.mode === 'navigate') e.respondWith(halaman(r, u));
  else e.respondWith(simpananDulu(u.pathname.startsWith(AKAR + 'huruf/') ? HURUF : ISI, r));
});
