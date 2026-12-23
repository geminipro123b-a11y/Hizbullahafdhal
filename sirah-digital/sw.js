/* Aplikasi Sirah tetap terbuka saat internet putus. Halaman diambil dari internet dulu; berkas ber-versi dari simpanan. */
var VERSI = "aae20be3", INTI = "sirah-" + VERSI, FONT = "sirah-font";
var DAFTAR = ["./", "aplikasi.css?v=390d6e52", "materi.js?v=05abae24", "aplikasi.js?v=e4437dfc", "ikon-192.png"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(INTI).then(function (c) { return c.addAll(DAFTAR); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (n) { return Promise.all(n.filter(function (x) { return x.indexOf("sirah-") === 0 && x !== INTI && x !== FONT; }).map(function (x) { return caches.delete(x); })); }).then(function () { return self.clients.claim(); }));
});
function simpan(nama, r, j) { var k = j.clone(); return caches.open(nama).then(function (c) { return c.put(r, k); }).catch(function () {}); }
self.addEventListener("fetch", function (e) {
  var r = e.request, u = new URL(r.url);
  if (r.method !== "GET") return;
  if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) {
    e.respondWith(caches.open(FONT).then(function (c) { return c.match(r).then(function (a) { return a || fetch(r).then(function (j) { if (j.ok || j.type === "opaque") c.put(r, j.clone()); return j; }); }); })); return;
  }
  if (u.origin !== self.location.origin) return;
  if (r.mode === "navigate") {
    var ada = function () { return caches.open(INTI).then(function (c) { return c.match("./"); }); };
    var net = fetch(r).then(function (j) { if (j.ok) e.waitUntil(simpan(INTI, "./", j)); return j; });
    var lambat = new Promise(function (ok) { setTimeout(function () { ada().then(function (j) { if (j) ok(j); }); }, 4000); });
    e.respondWith(Promise.race([net, lambat]).catch(function () { return ada().then(function (j) { return j || Response.error(); }); })); return;
  }
  e.respondWith(caches.open(INTI).then(function (c) { return c.match(r); }).then(function (a) { return a || fetch(r).then(function (j) { if (j.ok) e.waitUntil(simpan(INTI, r, j)); return j; }); }));
});
