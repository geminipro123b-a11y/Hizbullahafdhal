/* Membuat situs tetap terbuka saat internet putus. Simpanan milik aplikasi lain di domain ini (misalnya sirah-...) tidak disentuh.
   Halaman selalu ditanyakan ke server lebih dulu, jadi pembaruan langsung terlihat di semua perangkat.
   Simpanan di perangkat hanya dipakai bila sambungan putus atau sangat lambat.
   Berkas ini disusun oleh sumber/bangun.js. */
var VERSI = "3092081a", INTI = 'situs-' + VERSI, BUKA = 'pernah-dibuka';
var DAFTAR = ["/","/kata/","/peta/","/nafas/","/luring/","/aset/gaya.css?v=3092081a","/aset/situs.js?v=3092081a","/aset/data.js?v=3092081a","/aset/data-peta.js?v=3092081a","/aset/harian.js?v=3092081a","/aset/pengaturan.js","/aset/ikon.svg","/aset/font/alegreya-latin-500-normal.woff2","/aset/font/alegreya-latin-700-normal.woff2","/aset/font/alegreya-sans-latin-400-normal.woff2","/aset/font/alegreya-sans-latin-500-normal.woff2","/aset/font/alegreya-sans-latin-700-normal.woff2","/aset/font/amiri-arabic-400-normal.woff2"], BUKU = 'buku-shorof', EDISI = ["18ed1b68","94e2a448","7e0b7e67"];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(INTI).then(function (c) { return c.addAll(DAFTAR); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (n) {
    return Promise.all(n.filter(function (x) { return x.indexOf('situs-') === 0 && x !== INTI; }).map(function (x) { return caches.delete(x); }));
  }).then(function () { return caches.open(BUKA); }).then(function (c) {
    return c.keys().then(function (k) { return Promise.all(k.filter(function (r) { var v = new URL(r.url).searchParams.get('v'); return v && v !== VERSI || new URL(r.url).pathname === '/versi.txt'; }).map(function (r) { return c.delete(r); })); });
  }).then(function () { return caches.open(BUKU); }).then(function (c) {
    /* halaman dari edisi buku yang lama dibuang */
    return c.keys().then(function (k) { return Promise.all(k.filter(function (r) { return EDISI.indexOf(new URL(r.url).searchParams.get('b')) < 0; }).map(function (r) { return c.delete(r); })); });
  }).then(function () { return self.clients.claim(); }));
});

/* memperpanjang hidup peristiwa; diabaikan bila jawabannya sudah telanjur dikirim dari simpanan */
function tunggu(e, janji) { try { e.waitUntil(janji); } catch (galat) {} }
function simpan(kunci, jawab) { return caches.open(BUKA).then(function (c) { return c.put(kunci, jawab); }).catch(function () {}); }

self.addEventListener('fetch', function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin || r.headers.has('range')) return;
  /* nomor versi situs: dibaca halaman yang lama terbuka, jadi tidak boleh datang dari simpanan */
  if (u.pathname === '/versi.txt') return;
  /* aplikasi yang punya pekerja sendiri di foldernya */
  if (/^\/sirah-digital\//.test(u.pathname)) return;
  /* PDF buku besar, jadi tidak disimpan. Gambar halamannya disimpan sekali di BUKU, dan alamatnya berganti kalau bukunya direvisi. */
  if (/^\/buku\//.test(u.pathname)) {
    if (/\.pdf$/.test(u.pathname)) return;
    if (u.searchParams.has('b')) {
      e.respondWith(caches.open(BUKU).then(function (c) { return c.match(r).then(function (j) { return j || fetch(r).then(function (b) { if (b.status === 200) tunggu(e, c.put(r, b.clone()).catch(function () {})); return b; }); }); })); return;
    }
  }
  if (/^\/tashrif-digital\//.test(u.pathname)) { if (r.mode === 'navigate') e.respondWith(fetch(r).catch(function () { return caches.match('/luring/'); })); return; }

  if (r.mode === 'navigate') {
    /* alamat pendek menuju aplikasi di Google: tidak ada gunanya disimpan */
    if (/^\/(tashrif|sirah|aqidah)(\/|$)/.test(u.pathname)) { e.respondWith(fetch(r).catch(function () {
      /* Kitab at-Tashrif bisa dibuka tanpa internet: langsung ke aplikasinya */
      return /^\/tashrif(\/|$)/.test(u.pathname) ? Response.redirect('/tashrif-digital/' + u.search, 302) : caches.match('/luring/');
    })); return; }
    var kunci = u.origin + u.pathname, ada = function () { return caches.open(BUKA).then(function (c) { return c.match(kunci); }).then(function (j) { return j || caches.match(kunci); }); };
    /* 'no-cache' memaksa peramban bertanya ke server. Tanpa ini simpanan 10 menit dari GitHub, tombol mundur, dan tab yang dipulihkan menampilkan versi lama.
       Kalau halamannya belum berubah, jawabannya hanya "304" yang sangat kecil. Dibuat dari alamatnya, karena sebagian peramban menolak pilihan ini pada permintaan navigasi. */
    var jaringan = fetch(r.url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'manual' }).then(function (j) { if (j.ok && !j.redirected) tunggu(e, simpan(kunci, j.clone())); return j; });
    var lambat = new Promise(function (ok) { setTimeout(function () { ada().then(function (j) { if (j) ok(j); }); }, 5000); });
    e.respondWith(Promise.race([jaringan, lambat]).catch(function () { return ada().then(function (j) { return j || caches.match('/luring/'); }); }));
    return;
  }

  /* gaya, skrip, dan huruf punya nomor versi: simpanannya selalu benar. Gambar dipakai dari simpanan sambil diperbarui. */
  e.respondWith(caches.match(r).then(function (lama) {
    var tetap = u.searchParams.has('v') || /\.woff2$/.test(u.pathname);
    if (lama && tetap) return lama;
    var baru = fetch(r).then(function (j) { if (j.status === 200) tunggu(e, simpan(r, j.clone())); return j; });
    if (!lama) return baru;
    tunggu(e, baru.catch(function () {})); return lama;
  }));
});
