/* hizbullahafdhal.my.id: gerak dan interaksi. Tanpa pustaka luar. */
(function () {
  'use strict';
  var D = window.DATA || null;
  /* folder aset, dibaca dari alamat skrip ini sendiri: sama di GitHub, di pratinjau, dan di dalam Apps Script */
  var ASET = ((document.currentScript && document.currentScript.src) || '').replace(/situs\.js.*$/, '') || 'https://hizbullahafdhal.my.id/aset/';
  /* di pratinjau alamat halamannya ditulis lengkap dengan index.html */
  var DASAR = ASET.replace(/aset\/$/, ''), IDX = /index\.html$/.test(location.pathname) ? 'index.html' : '';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tenang = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var jepit = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var halus = function (a, b, v) { v = jepit((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
  var campur = function (a, b, t) { return a + (b - a) * t; };
  document.documentElement.classList.add('js');

  /* ---------- satu pendengar gulir untuk semua ---------- */
  var tugasGulir = [], minta = false;
  function jalankan() { minta = false; for (var i = 0; i < tugasGulir.length; i++) tugasGulir[i](); }
  function gulir() { if (!minta) { minta = true; requestAnimationFrame(jalankan); } }
  addEventListener('scroll', gulir, { passive: true });
  addEventListener('resize', gulir);

  /* tautan dalam halaman: digulirkan lewat skrip agar juga jalan di dalam bingkai Apps Script */
  function keBagian(id, langsung) {
    var e = document.getElementById(id); if (!e) return false;
    var y = e.getBoundingClientRect().top + scrollY - (e.dataset.penuh ? 0 : 8);
    scrollTo({ top: y, behavior: langsung ? 'instant' : tenang ? 'auto' : 'smooth' });
    return true;
  }
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="#"]'); if (!a || ev.defaultPrevented) return;
    var id = a.getAttribute('href').slice(1);
    if (id === 'atas') { ev.preventDefault(); scrollTo({ top: 0, behavior: tenang ? 'auto' : 'smooth' }); tutupMenu(); return; }
    if (document.getElementById(id)) { ev.preventDefault(); tutupMenu(); keBagian(id); if (a.classList.contains('lompat')) { var t = document.getElementById(id); t.tabIndex = -1; t.focus({ preventScroll: true }); } }
  });

  /* ---------- bilah atas ---------- */
  var bar = $('.bar'), maju = $('.bar .maju'), tautan = $$('.bar nav a[href^="#"]');
  var bagian = tautan.map(function (a) { return document.getElementById(a.getAttribute('href').slice(1)); });
  if (bar) tugasGulir.push(function () {
    var h = document.documentElement.scrollHeight - innerHeight;
    if (maju) maju.style.transform = 'scaleX(' + (h > 0 ? jepit(scrollY / h, 0, 1) : 0) + ')';
    var p = $('.pembuka'), batas = p ? p.offsetHeight - innerHeight * 1.02 : 8;
    bar.classList.toggle('isi', scrollY > batas);
    var kini = -1;
    for (var i = 0; i < bagian.length; i++) if (bagian[i] && bagian[i].getBoundingClientRect().top < innerHeight * .45) kini = i;
    tautan.forEach(function (a, i) { a.classList.toggle('kini', i === kini); });
  });
  var menu = $('dialog.menu'), tMenu = $('.tombol-menu');
  function tutupMenu() { if (menu && menu.open) menu.close(); }
  if (menu && tMenu && menu.showModal) {
    tMenu.addEventListener('click', function () { menu.showModal(); });
    $('.tutup', menu).addEventListener('click', tutupMenu);
  }

  /* ---------- pintu cepat ke aplikasi: ada di setiap halaman ---------- */
  var pintu = $('dialog.pintu');
  if (pintu && pintu.showModal) {
    $$('[data-pintu]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); tutupMenu(); pintu.showModal(); }); });
    pintu.addEventListener('click', function (e) { if (e.target === pintu || (e.target.closest && e.target.closest('.tutup,a'))) pintu.close(); });
    /* kode QR di poster menuju /#aplikasi: panelnya langsung terbuka */
    if (location.hash === '#aplikasi') { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} pintu.showModal(); }
  }

  /* =================================================================
     Aksara: menggambar kata Arab per huruf, lalu mengubah satu kata
     menjadi kata lain. Huruf akar berpindah tempat, huruf tambahan
     dan harakat datang dan pergi.
     ================================================================= */
  var NS = 'http://www.w3.org/2000/svg';
  function buat(n, a, p) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function dariAkar(ak, jarak) {
    var x = 0, u = [], i; jarak = jarak || 380;
    for (i = ak.length - 1; i >= 0; i--) { u.push([ak[i].g, x, 0, ak[i].c, i]); x += ak[i].w + (i ? jarak : 0); }
    return { w: x, u: u, akar: true };
  }
  /* h = harakat, tr = tasydid dari huruf akar, ta = tasydid dari huruf tambahan */
  function tanda(u) { return u[3] === 'h' || u[3] === 'tr' || u[3] === 'ta'; }
  function Aksara(svg, kata, opsi) {
    opsi = opsi || {}; this.svg = svg; this.kini = 0; this.G = opsi.G || D.kata.G; this.B = opsi.B || D.kata.Bd; this.lentur = !!opsi.lentur; this.maks = 0; this.kata = [];
    kata.forEach(this.tambah, this);
    if (!this.lentur) { var W = Math.max(this.maks + 260, opsi.lebar || 0); svg.setAttribute('viewBox', (-W / 2) + ' -1220 ' + W + ' 1740'); }
    this.tampil(0);
  }
  /* menambah satu kata; hasilnya nomor kata itu. Pada bingkai lentur, tiap kata punya bingkainya sendiri. */
  Aksara.prototype.tambah = function (k) {
    var l = 1e9, r = -1e9, at = 1e9, bw = -1e9, B = this.B;
    k.u.forEach(function (u) { var b = B[u[0]]; at = Math.min(at, u[2] + b[1]); bw = Math.max(bw, u[2] + b[3]); if (tanda(u)) return; l = Math.min(l, u[1] + b[0]); r = Math.max(r, u[1] + b[2]); });
    this.maks = Math.max(this.maks, r - l); var w = Math.max(r - l + 220, 1500), a = Math.min(at - 50, -900), z = Math.max(bw + 50, 330);
    return this.kata.push({ u: k.u, tengah: (l + r) / 2, el: null, lebur: k.lebur || {}, bk: [-w / 2, a, w, z - a] }) - 1;
  };
  Aksara.prototype.bingkai = function (p, q, t) { if (this.lentur) this.svg.setAttribute('viewBox', p.map(function (v, i) { return campur(v, q[i], t).toFixed(1); }).join(' ')); };
  Aksara.prototype.siap = function (i) {
    var k = this.kata[i], self = this; if (k.el) return k;
    k.el = buat('g', { display: 'none' }, this.svg); k.akar = {}; k.lain = []; k.huruf = {};
    k.u.forEach(function (u, n) {
      var b = self.B[u[0]], gx = (b[0] + b[2]) / 2, gy = (b[1] + b[3]) / 2;
      var o = { p: buat('path', { d: self.G[u[0]], 'class': u[3] }, k.el), x: u[1] - k.tengah, y: u[2], cx: u[1] - k.tengah + gx, cy: u[2] + gy, gx: gx, gy: gy, n: n, h: tanda(u) };
      if (u[3].charAt(0) === 'r') k.akar[u[3]] = o; else k.lain.push(o); if (!o.h) k.huruf[u[4]] = o;
    });
    return k;
  };
  function taruh(o, x, y, a) { o.p.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); o.p.setAttribute('opacity', a.toFixed(3)); }
  Aksara.prototype.tampil = function (i) {
    var k = this.siap(i), r; this.kata.forEach(function (q) { if (q.el && q !== k) q.el.setAttribute('display', 'none'); });
    k.el.removeAttribute('display'); for (r in k.akar) taruh(k.akar[r], k.akar[r].x, k.akar[r].y, 1);
    k.lain.forEach(function (o) { taruh(o, o.x, o.y, 1); }); this.kini = i; this.bingkai(k.bk, k.bk, 0);
  };
  Aksara.prototype.antara = function (i, j, t) {
    if (t <= 0 || i === j) return this.tampil(i); if (t >= 1) return this.tampil(j);
    var a = this.siap(i), b = this.siap(j), self = this, r;
    this.kata.forEach(function (q) { if (q.el) { if (q === a || q === b) q.el.removeAttribute('display'); else q.el.setAttribute('display', 'none'); } });
    var g = halus(.08, .92, t), pudar = 1 - halus(.38, .72, t), timbul = halus(.28, .62, t); this.bingkai(a.bk, b.bk, g);
    /* dua huruf akar yang sama bisa melebur menjadi satu huruf bertasydid: yang kedua terbang ke huruf yang pertama */
    for (r in a.akar) {
      var p = a.akar[r], q = b.akar[r], lb = !q && b.huruf[b.lebur[r]]; if (lb) q = lb; if (!q) { taruh(p, p.x, p.y, 1 - t); continue; }
      var lk = Math.sin(Math.PI * g) * -70, X = campur(p.cx, q.cx, g), Y = campur(p.cy, q.cy, g) + lk;
      taruh(p, X - p.gx, Y - p.gy, pudar); if (!lb) taruh(q, X - q.gx, Y - q.gy, timbul);
    }
    for (r in b.akar) if (!a.akar[r]) { var z = b.akar[r], w = a.huruf[a.lebur[r]] || z; taruh(z, campur(w.cx, z.cx, g) - z.gx, campur(w.cy, z.cy, g) - z.gy, timbul); }
    a.lain.forEach(function (o) { var s = halus(0, o.h ? .3 : .42, t); taruh(o, o.x, o.y + (o.h ? -90 : 130) * s, 1 - s); });
    b.lain.forEach(function (o, n) { var d = Math.min(n * .012, .1), s = o.h ? halus(.66 + d, .92 + d * .5, t) : halus(.45, .85, t); taruh(o, o.x, o.y + (o.h ? -150 : 150) * (1 - s), s); });
    this.kini = t > .5 ? j : i;
  };
  Aksara.prototype.ke = function (j, ms) {
    var i = this.kini, self = this, mulai = null, no = this.no = (this.no || 0) + 1; if (i === j) return; if (tenang) return this.tampil(j);
    ms = ms || 850; (function f(w) { if (self.no !== no) return; if (mulai === null) mulai = w; var t = (w - mulai) / ms; self.antara(i, j, t); if (t < 1) requestAnimationFrame(f); else self.kini = j; })(performance.now());
  };

  /* dipakai oleh kamus.js */
  window.SITUS = { $: $, $$: $$, tenang: tenang, ASET: ASET, DASAR: DASAR, IDX: IDX, Aksara: Aksara, dariAkar: dariAkar };

  /* ---------- pembuka: tiga huruf menjadi sebuah nama ---------- */
  var pembuka = $('.pembuka');
  if (pembuka && D) {
    var svgP = $('.kata svg', pembuka), K = [dariAkar(D.kata.akar['فضل'], innerWidth < 768 ? 150 : 380)].concat(D.kata.hero);
    svgP.textContent = ''; var aks = new Aksara(svgP, K), naskah = $$('.naskah>div', pembuka), lgk = $$('.langkah b', pembuka), nk = -1;
    tugasGulir.push(function () {
      var r = pembuka.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight) return;
      var n = K.length - 1, p = jepit(-r.top / (r.height - innerHeight), 0, 1) * (n + .55), i = Math.min(Math.floor(p), n), f = p - i, t = i >= n ? 0 : jepit((f - .22) / .6, 0, 1);
      if (tenang) t = t > .5 ? 1 : 0;
      aks.antara(i, Math.min(i + 1, n), t);
      var s = Math.min(n, i + (t > .5 ? 1 : 0));
      if (s !== nk) { nk = s; naskah.forEach(function (e, q) { e.classList.toggle('on', q === s); }); lgk.forEach(function (e, q) { e.classList.toggle('on', q <= s); }); }
    });
  }

  /* ---------- angka yang menghitung naik ---------- */
  function lihat(els, cb, opsi) {
    if (!('IntersectionObserver' in window)) { els.forEach(cb); return; }
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); cb(e.target); } }); }, opsi || { threshold: .35 });
    els.forEach(function (e) { io.observe(e); });
  }
  if (!tenang) lihat($$('[data-hitung]'), function (e) {
    var n = +e.dataset.hitung, m = null; (function f(w) { if (m === null) m = w; var t = jepit((w - m) / 1500, 0, 1), v = Math.round(n * (1 - Math.pow(1 - t, 4))); e.textContent = v.toLocaleString('id-ID'); if (t < 1) requestAnimationFrame(f); })(performance.now());
  });
  lihat($$('.muncul'), function (e) { e.classList.add('on'); }, { threshold: .3 });

  /* ---------- mesin tashrif ---------- */
  var mesin = $('.mesin');
  if (mesin && D) {
    var semua = [], M = D.kata.mesin; M.forEach(function (m) { m.k.forEach(function (k) { semua.push(k); }); });
    var am = new Aksara($('.papan svg', mesin), semua), ia = 0, ib = 0, bA = $$('.akar button', mesin), bB = $$('.bentuk button', mesin), nb = D.kata.bentuk.length;
    var wz = $('.wz', mesin), arti = $('.ar', mesin), nmB = $('.nm', mesin), babM = $('.bb', mesin), babW = $('.bw', mesin);
    var isiM = function (anim) {
      var m = M[ia], k = m.k[ib]; wz.textContent = k.wazan; arti.textContent = k.arti; nmB.textContent = D.kata.bentuk[ib].nama; var bp = m.bab.split(': '); babM.textContent = bp[0]; babW.textContent = bp[1];
      bA.forEach(function (b, i) { b.setAttribute('aria-pressed', i === ia); }); bB.forEach(function (b, i) { b.setAttribute('aria-pressed', i === ib); $('[lang=ar]', b).textContent = m.k[i].t; });
      $('.papan svg', mesin).setAttribute('aria-label', k.t + ', ' + k.arti);
      if (anim) am.ke(ia * nb + ib); else am.tampil(ia * nb + ib);
    };
    bA.forEach(function (b, i) { b.addEventListener('click', function () { ia = i; isiM(true); }); });
    bB.forEach(function (b, i) { b.addEventListener('click', function () { ib = i; isiM(true); }); });
    ia = +(mesin.dataset.akar || 0); isiM(false);
  }

  /* ---------- kata hari ini: berganti tiap tengah malam WITA ---------- */
  function urutHari(n, mulai) { var h = Math.floor((Date.now() + 288e5) / 864e5) - mulai; return ((h % n) + n) % n; }
  var cuplik = $('#cuplik-kata');
  if (cuplik && D && D.harian) { var kk = D.harian.k[urutHari(D.harian.k.length, D.harian.mulai)]; $('[lang=ar]', cuplik).textContent = kk[0]; $('.ark', cuplik).textContent = '“' + kk[1] + '”'; }

  var harian = $('.harian'), DH = window.HARIAN;
  if (harian && DH) (function () {
    var K = DH.k, kini = urutHari(K.length, DH.mulai), no = -1, svg = $('.papan-h svg', harian), aks = null, akarTampil = false, jeda = 0;
    var kartu = $('.kartu'), semua = $('.buka-semua'), hit = $('.terbuka'), daftar = $$('.pilih-kata a'), rapat = function (a) { return a.split('').join(' '); };
    var tulisAr = function (e, t) { e.textContent = t; };
    function dariAlamat() { try { var k = new URLSearchParams(location.search).get('k'); for (var i = 0; i < K.length; i++) if (K[i].id === k) return i; } catch (e) {} return kini; }
    function hitung() { var b = $$('button', kartu), n = b.filter(function (x) { return x.getAttribute('aria-expanded') === 'true'; }).length; hit.textContent = n === b.length ? 'Semua bentuk sudah terbuka.' : n + ' dari ' + b.length + ' bentuk terbuka.'; semua.textContent = n === b.length ? 'Tutup semua' : 'Buka semua'; return n === b.length; }
    function setel(b, buka) { b.setAttribute('aria-expanded', buka); $('[lang=ar]', b).textContent = buka ? b.dataset.isi : ''; }
    function tampil(i, geser) {
      no = i; var k = K[i], hariIni = i === kini; clearTimeout(jeda);
      $('.tgl', harian).textContent = hariIni ? new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Makassar' }).format(new Date()) : 'Dari Kitab at-Tashrif jilid ' + k.j;
      $('h1', harian).textContent = hariIni ? 'Kata hari ini' : 'Kata pilihan'; $('.kembali', harian).hidden = hariIni;
      $('.arti-h', harian).textContent = '“' + k.arti + '”'; tulisAr($('.akr', harian), rapat(k.akar)); tulisAr($('.wzn', harian), k.wazan); $('.brs-asal', harian).hidden = !k.asal; tulisAr($('.asl', harian), k.asal);
      $('.smb', harian).textContent = 'Jilid ' + k.j + ', pelajaran ' + k.n;
      svg.textContent = ''; svg.setAttribute('aria-label', k.t + ', ' + k.arti); aks = new Aksara(svg, [dariAkar(k.lepas.map(function (x) { return { g: x[0], w: x[1], c: x[2] }; }), innerWidth < 768 ? 190 : 380), k], { G: DH.G, B: DH.Bd });
      akarTampil = !tenang; if (tenang) aks.tampil(1); else jeda = setTimeout(function () { akarTampil = false; aks.ke(1, 1300); }, 1100);
      kartu.textContent = ''; k.b.forEach(function (b, n) {
        var li = document.createElement('li'), t = document.createElement('button'), a = document.createElement('span'), c = document.createElement('span'); t.type = 'button'; t.dataset.isi = b[1]; a.className = 'nm'; a.textContent = b[0]; a.dataset.no = n + 1; c.lang = 'ar';
        t.appendChild(a); t.appendChild(c); li.appendChild(t); kartu.appendChild(li); setel(t, false); t.addEventListener('click', function () { setel(t, t.getAttribute('aria-expanded') !== 'true'); hitung(); });
      }); hitung();
      var sr = $('.serupa'); sr.hidden = !k.s.length; var ul = $('ul', sr); ul.textContent = ''; k.s.forEach(function (x) { var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span'); a.lang = 'ar'; a.textContent = x[0]; b.textContent = x[1]; li.appendChild(a); li.appendChild(b); ul.appendChild(li); });
      var al = 'https://hizbullahafdhal.my.id/kata/?k=' + k.id, ps = (hariIni ? 'Kata hari ini' : 'Kata pilihan') + ': ' + k.t + ' (' + k.arti + ')\n\nCoba tashrifkan dulu, lalu periksa jawabannya di sini:\n' + al;
      $('.bagi-wa').href = 'https://wa.me/?text=' + encodeURIComponent(ps); $('.bagi-salin').dataset.salin = al; $('.ke-app').href = $('.ke-app').dataset.dasar + '?kelas=' + (k.j + 6); $('.ke-app').textContent = 'Buka di aplikasi, kelas ' + (k.j + 6); $('.ke-kamus').href = DASAR + 'kamus/' + k.id + '/' + IDX;
      daftar.forEach(function (a) { if (a.dataset.k === k.id) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      if (geser) { scrollTo({ top: 0, behavior: tenang ? 'auto' : 'smooth' }); try { history.replaceState(null, '', hariIni ? location.pathname : location.pathname + '?k=' + k.id); } catch (e) {} }
    }
    semua.addEventListener('click', function () { var buka = semua.textContent === 'Buka semua'; $$('button', kartu).forEach(function (b, i) { setTimeout(function () { if (b.isConnected) { setel(b, buka); hitung(); } }, tenang || !buka ? 0 : i * 70); }); });
    $('.papan-h', harian).addEventListener('click', function () { if (!aks || tenang) return; clearTimeout(jeda); akarTampil = !akarTampil; aks.ke(akarTampil ? 0 : 1, 1100); });
    daftar.forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); for (var i = 0; i < K.length; i++) if (K[i].id === a.dataset.k) return tampil(i, true); }); });
    $('.kembali', harian).addEventListener('click', function (e) { e.preventDefault(); tampil(kini, true); });
    tampil(dariAlamat(), false);
  })();

  /* ---------- gapura: bagian peta masuk lewat bentuk lengkung ---------- */
  var gapura = $('.gapura');
  if (gapura && !tenang) tugasGulir.push(function () {
    var t = gapura.getBoundingClientRect().top / innerHeight; if (t > 1.1 || t < -.2) { gapura.style.setProperty('--m', '0vw'); gapura.style.setProperty('--r', '0vw'); return; }
    var s = 1 - halus(.02, .92, 1 - t); gapura.style.setProperty('--m', (s * 30).toFixed(2) + 'vw'); gapura.style.setProperty('--r', (s * 22).toFixed(2) + 'vw');
  });

  /* =================================================================
     Atlas Sirah: kamera berpindah mengikuti garis waktu
     ================================================================= */
  var atlas = $('.atlas');
  if (atlas && D) (function () {
    /* penuh = halaman /peta/: satu layar, dikendalikan tombol dan papan ketik, bukan guliran */
    var penuh = atlas.classList.contains('penuh'), cv = $('canvas', atlas), c = cv.getContext('2d'), P = D.peta, S = D.kisah, dpr = 1, W = 0, H = 0, n = S.length, bebas = false, seret = false, kamS = null;
    var darat = new Path2D(P.land), kasar = new Path2D(P.kasar), sungai = new Path2D(P.river), kontur = P.kontur && P.kontur.map(garisTinggi), kini = -1, kam = null, gam = null, nyala = 0, terlihat = false, putar = null;
    /* garis tinggi: titik-titiknya disambung lengkung lewat titik tengah tiap ruas */
    function garisTinggi(q) {
      var j = new Path2D(); q.slice(1).forEach(function (g) {
        var n = g.length / 2, X = function (i) { return g[i * 2] / 2000; }, Y = function (i) { return g[i * 2 + 1] / 2000; }, tutup = g[0] === g[n * 2 - 2] && g[1] === g[n * 2 - 1], i;
        if (tutup) { n--; j.moveTo((X(n - 1) + X(0)) / 2, (Y(n - 1) + Y(0)) / 2); for (i = 0; i < n; i++) j.quadraticCurveTo(X(i), Y(i), (X(i) + X((i + 1) % n)) / 2, (Y(i) + Y((i + 1) % n)) / 2); }
        else { j.moveTo(X(0), Y(0)); for (i = 1; i < n - 1; i++) j.quadraticCurveTo(X(i), Y(i), (X(i) + X(i + 1)) / 2, (Y(i) + Y(i + 1)) / 2); j.lineTo(X(n - 1), Y(n - 1)); }
      }); return [q[0], j];
    }
    var RK = 60 * 180 / Math.PI, L0 = Math.log(Math.tan(Math.PI / 4 + 21.4225 * Math.PI / 360));
    var LX = function (lo) { return (lo - 39.8262) * 60; }, LY = function (la) { return -RK * (Math.log(Math.tan(Math.PI / 4 + la * Math.PI / 360)) - L0); };
    /* di ponsel, bilah alamat yang menyusut juga memicu resize: abaikan bila ukuran kanvas tetap */
    function ukur() {
      var r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, r.width < 832 ? 1.75 : 2); if (!r.width || (r.width === W && r.height === H && d === dpr)) return;
      dpr = d; W = r.width; H = r.height; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); if (kini >= 0) { nomor++; kam = tuju(kini); nyala = tajam = 1; } gambar();
    }
    var kecil = function () { return W < 832; }, skalaT = function () { return penuh && W > 1366 ? Math.min(W / 1366, 1.6) : 1; };
    /* daerah kosong untuk peta: kanan di layar lebar, atas di ponsel */
    /* di ponsel, peta layar penuh memakai ruang antara tombol alat dan ceritanya */
    var alatP = $('.alat-p', atlas), kotakC = $('.cerita', atlas); function ruang() { var a = alatP.offsetTop + alatP.offsetHeight, b = kotakC.offsetTop; return b - a > 40 ? [a, b] : [H * .12, H * .5]; }
    function fokus() { if (penuh) { if (!kecil()) return [W * .67, H * .5 + 12]; var r = ruang(); return [W * .5, (r[0] + r[1]) / 2 + 6]; } return kecil() ? [W * .5, H * .3] : [W * .655, H * .47]; }
    function tuju(i) { var s = S[i], luas = kecil() ? (penuh ? Math.min(W, (ruang()[1] - ruang()[0]) * 1.12) : Math.min(W, H * .5)) : penuh ? Math.min(W * .54, H - 210) : Math.min(W * .56, H * .9); return { x: s.c[0], y: s.c[1], k: luas / s.v }; }
    /* zum mulus van Wijk dan Nuij */
    function terbang(a, b) {
      var R = 1.35, w0 = W / a.k, w1 = W / b.k, dx = b.x - a.x, dy = b.y - a.y, d2 = dx * dx + dy * dy, d1 = Math.sqrt(d2), Sx, f;
      if (d1 < 1e-6) { Sx = Math.log(w1 / w0) / R; f = function (t) { return { x: a.x + t * dx, y: a.y + t * dy, k: W / (w0 * Math.exp(R * t * Sx)) }; }; }
      else {
        var b0 = (w1 * w1 - w0 * w0 + R * R * R * R * d2) / (2 * w0 * R * R * d1), b1 = (w1 * w1 - w0 * w0 - R * R * R * R * d2) / (2 * w1 * R * R * d1), r0 = Math.log(Math.sqrt(b0 * b0 + 1) - b0), r1 = Math.log(Math.sqrt(b1 * b1 + 1) - b1);
        Sx = (r1 - r0) / R; f = function (t) { var s = t * Sx, co = Math.cosh(r0), u = w0 / (R * R * d1) * (co * Math.tanh(R * s + r0) - Math.sinh(r0)); return { x: a.x + u * dx, y: a.y + u * dy, k: W / (w0 * co / Math.cosh(R * s + r0)) }; };
      }
      f.lama = jepit(Math.abs(Sx) * 620, 700, 2600); return f;
    }
    function pt(p) { var f = fokus(); return [(p[0] - kam.x) * kam.k + f[0], (p[1] - kam.y) * kam.k + f[1]]; }
    /* relief gunung dari data ketinggian. Angkanya: perbesaran saat gambar mulai tampak dan saat tampak penuh.
       Gambar yang lebih rinci menimpa yang lebih luas. */
    var RL = P.relief ? [['wilayah', 0, 0], ['hijaz', .8, 1.6], ['thaif', 3, 6], ['makkah', 13, 32], ['madinah', 13, 32], ['haram', 130, 320]].map(function (l) { return { n: l[0], a: l[1], b: l[2], r: P.relief[l[0]], im: null }; }) : [], rf = 0, mulaiR = false;
    function muatRelief() {
      if (mulaiR || !RL.length) return; mulaiR = true; var sisa = RL.length;
      RL.forEach(function (l) { var im = new Image(), beres = function (ada) { if (ada) l.im = im; if (--sisa) return; if (tenang || !terlihat || !kam) { rf = 1; kunci = ''; gambar(); return; }
        var t0 = null; (function f(w) { if (t0 === null) t0 = w; rf = halus(0, 1, (w - t0) / 700); kunci = ''; gambar(); if (rf < 1) requestAnimationFrame(f); })(performance.now()); };
        im.onload = function () { if (window.createImageBitmap) createImageBitmap(im).then(function (b) { im = b; beres(true); }, function () { beres(true); }); else beres(true); }; im.onerror = function () { beres(false); }; im.src = ASET + 'relief/' + l.n + '.webp'; });
    }
    function lapisRelief(x, f, bagus) {
      var k = kam.k, vx0 = kam.x - f[0] / k, vy0 = kam.y - f[1] / k, vx1 = kam.x + (W - f[0]) / k, vy1 = kam.y + (H * (kecil() ? .68 : 1) - f[1]) / k, pakai = [], i; /* di ponsel, sepertiga bawah tertutup tirai teks */
      /* mulai dari yang paling rinci; begitu satu gambar menutup seluruh layar, yang di bawahnya tidak perlu digambar */
      for (i = RL.length - 1; i >= 0; i--) {
        var l = RL[i], a = !l.im ? 0 : l.b ? halus(l.a, l.b, k) : 1, r = l.r, t = .17; if (a <= 0 || r[0] >= vx1 || r[1] >= vy1 || r[0] + r[2] <= vx0 || r[1] + r[3] <= vy0) continue;
        pakai.unshift([l, a]); if (a === 1 && r[0] + r[2] * t <= vx0 && r[1] + r[3] * t <= vy0 && r[0] + r[2] * (1 - t) >= vx1 && r[1] + r[3] * (1 - t) >= vy1) break;
      }
      x.imageSmoothingEnabled = true; x.imageSmoothingQuality = bagus && !kecil() ? 'high' : 'low';
      pakai.forEach(function (q) {
        /* hanya potongan yang terlihat yang digambar: saat kamera sangat dekat, gambar utuhnya puluhan ribu piksel */
        var l = q[0], r = l.r, s = l.im.width / r[2], x0 = Math.max(r[0], vx0), y0 = Math.max(r[1], vy0), x1 = Math.min(r[0] + r[2], vx1), y1 = Math.min(r[1] + r[3], vy1);
        x.globalAlpha = q[1] * rf; x.drawImage(l.im, (x0 - r[0]) * s, (y0 - r[1]) * s, (x1 - x0) * s, (y1 - y0) * s, (x0 - kam.x) * k + f[0], (y0 - kam.y) * k + f[1], (x1 - x0) * k, (y1 - y0) * k);
      }); x.globalAlpha = 1;
    }
    /* peta dasar. ringan: garis pantai kasar untuk saat kamera bergerak */
    function dasar(x, ringan) {
      var k = kam.k, f = fokus(), D2 = ringan ? kasar : darat, lokal = halus(22, 46, k), g = 1 / k, ada = rf > 0 && RL[0].im, skala = function () { x.setTransform(dpr * k, 0, 0, dpr * k, dpr * (f[0] - kam.x * k), dpr * (f[1] - kam.y * k)); }, biasa = function () { x.setTransform(dpr, 0, 0, dpr, 0, 0); };
      biasa(); x.globalAlpha = 1; x.lineJoin = x.lineCap = 'round'; x.fillStyle = '#0f1512'; x.fillRect(0, 0, W, H);
      if (lokal < 1) {
        skala(); (ringan ? [[18, '#26322b'], [14, '#0f1512']] : [[30, '#1c2621'], [25, '#0f1512'], [18, '#26322b'], [14, '#0f1512'], [8, '#37463c'], [5, '#0f1512']]).forEach(function (q) { x.lineWidth = q[0] * g; x.strokeStyle = q[1]; x.stroke(D2); });
        x.fillStyle = '#2b1e11'; x.fill(D2); biasa();
      }
      if (lokal > 0) { x.globalAlpha = lokal; x.fillStyle = '#2b1e11'; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
      if (ada) lapisRelief(x, f, !ringan);
      /* garis tinggi tiap 10 meter, hanya saat kamera sangat dekat (Shafa) */
      var tk = kontur ? halus(170, 460, k) * rf : 0;
      if (tk > 0) { skala(); kontur.forEach(function (q) { var tebal = q[0] % 50 === 0; x.globalAlpha = tk * (tebal ? .42 : .2); x.lineWidth = (tebal ? 1.3 : .9) * g; x.strokeStyle = '#dcaa45'; x.stroke(q[1]); }); biasa(); x.globalAlpha = 1; }
      if (lokal < 1 && !(ringan && ada)) { x.globalAlpha = 1 - lokal; skala(); x.lineWidth = 1.5 * g; x.strokeStyle = '#a8803a'; x.stroke(D2); if (!ringan) { x.strokeStyle = 'rgba(92,189,162,.55)'; x.stroke(sungai); } biasa(); x.globalAlpha = 1; }
    }
    /* tajam 0..1: seberapa jauh peta rinci sudah menggantikan peta kasar. Peta rinci digambar sekali per perhentian lalu disimpan. */
    var simpan = document.createElement('canvas'), kunci = '', tajam = 1;
    function gambar() {
      if (!kam || !W) return; var k = kam.k, f = fokus(), s = S[kini], i, lokal = halus(22, 46, k);
      if (tajam < 1 || seret) dasar(c, true);
      /* saat peta digeser, lapisan rinci yang sudah jadi ikut digeser; digambar ulang setelah berhenti */
      if (seret && kamS) { var sk = k / kamS.k; c.setTransform(1, 0, 0, 1, 0, 0); c.drawImage(simpan, 0, 0, simpan.width, simpan.height, dpr * (f[0] - (kam.x - kamS.x) * k - f[0] * sk), dpr * (f[1] - (kam.y - kamS.y) * k - f[1] * sk), simpan.width * sk, simpan.height * sk); }
      else if (tajam > 0) {
        var kk = [kam.x, kam.y, kam.k, cv.width, cv.height].join(); if (kk !== kunci) { simpan.width = cv.width; simpan.height = cv.height; dasar(simpan.getContext('2d'), false); kunci = kk; kamS = { x: kam.x, y: kam.y, k: kam.k }; }
        c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = tajam; c.drawImage(simpan, 0, 0);
      }
      c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = 1; c.lineJoin = c.lineCap = 'round';
      /* garis bujur dan lintang */
      var deg = W / k / 60, st = [10, 5, 2, 1, .5, .2, .1, .05, .02, .01, .005]; for (i = 0; i < st.length - 1 && deg / st[i] < 5; i++); var q = st[i];
      c.lineWidth = 1; c.strokeStyle = 'rgba(244,234,214,.075)'; c.beginPath();
      var lo0 = 39.8262 + (kam.x - f[0] / k) / 60, lo1 = 39.8262 + (kam.x + (W - f[0]) / k) / 60, lo, la, z;
      for (lo = Math.ceil(lo0 / q) * q; lo < lo1; lo += q) { z = (LX(lo) - kam.x) * k + f[0]; c.moveTo(z, 0); c.lineTo(z, H); }
      for (la = Math.ceil(-10 / q) * q; la < 48; la += q) { z = (LY(la) - kam.y) * k + f[1]; if (z < -5) break; if (z < H + 5) { c.moveTo(0, z); c.lineTo(W, z); } }
      c.stroke();
      /* cincin jarak saat kamera mendekat */
      if (lokal > .01 && s.pusat) { var pp = pt(P.titik[s.pusat]); c.font = Math.round(15 * skalaT()) + 'px "Alegreya Sans",sans-serif'; c.textAlign = 'center'; [1, 3, 5, 10, 20].forEach(function (km) { var r = km * P.km * k; if (r < 34 || r > W) return; c.globalAlpha = lokal * .8; c.lineWidth = 1; c.setLineDash([3, 7]); c.strokeStyle = 'rgba(220,170,69,.5)'; c.beginPath(); c.arc(pp[0], pp[1], r, 0, 7); c.stroke(); c.setLineDash([]); c.lineWidth = 3; c.strokeStyle = 'rgba(20,13,6,.6)'; c.strokeText(km + ' km', pp[0], pp[1] - r - 6); c.fillStyle = '#cdbb99'; c.fillText(km + ' km', pp[0], pp[1] - r - 6); }); c.globalAlpha = 1; }
      /* nama wilayah */
      var dekat = lokal > .5, batasB = !kecil() ? H - 130 : penuh ? ruang()[1] - 12 : H * .5, namaKini = S[kini] ? S[kini].nama || S[kini].tempat : ''; ((dekat ? P.dekat : P.label) || []).forEach(function (l) { if (k < l.m || l.t === namaKini) return; var p = pt(l.p); if (p[0] < -80 || p[0] > W + 80 || p[1] < -40 || p[1] > batasB) return; c.save(); c.translate(p[0], p[1]); c.rotate((l.r || 0) * Math.PI / 180); c.font = '500 ' + (kecil() ? 16 : Math.round(20 * skalaT())) + 'px Alegreya,serif'; c.textAlign = 'center'; c.globalAlpha = Math.abs(1 - lokal * 2) * .72; c.lineWidth = 3; c.strokeStyle = 'rgba(20,13,6,.55)'; c.strokeText(l.t, 0, 0); c.fillStyle = '#d7c4a0'; c.fillText(l.t, 0, 0); c.restore(); });
      c.globalAlpha = 1;
      /* jalur */
      for (i = 0; i <= kini; i++) if (S[i].jalur) { var J = P.jalur[S[i].jalur]; if (!J || (i !== kini && k > 400)) continue; jalurGambar(J, i === kini ? nyala : 1, i === kini); }
      /* titik: tempat di dalam Makkah dan Madinah hanya tampil saat kamera dekat */
      var sudah = {}, jauh = k < 26; c.textAlign = 'left'; kotak = []; titik(s, true, true);
      if (s.serta && !jauh) s.serta.forEach(function (o) { if (o.k !== s.k) { sudah[o.k] = 1; titik(o, false); } });
      if (jauh && s.k !== 'makkah') { sudah.makkah = 1; titik(S[0], false); }
      for (i = 0; i <= kini; i++) { var o = S[i]; if (i === kini || sudah[o.k] || o.k === s.k || (jauh && o.dalam) || (o.rinci && k < 400)) continue; sudah[o.k] = 1; titik(o, false); }
      titik(s, true);
    }
    function jalurGambar(J, t, aktif) {
      var p = J.map(pt), tot = 0, seg = [], i; for (i = 1; i < p.length; i++) { var d = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); seg.push(d); tot += d; }
      if (tot < 6) return; c.save(); c.beginPath(); c.moveTo(p[0][0], p[0][1]);
      for (i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); c.lineTo(p[p.length - 1][0], p[p.length - 1][1]);
      c.lineWidth = aktif ? 2.6 : 1.5; c.strokeStyle = aktif ? '#ea7257' : 'rgba(234,114,87,.38)';
      if (aktif && t < 1) { /* gambar sedikit demi sedikit dengan putus-putus */ var pj = tot * t, a = [], z = 0; while (z < pj) { a.push(7, 7); z += 14; } a.push(0, tot * 2); c.setLineDash(a); } else c.setLineDash([7, 7]);
      c.stroke(); c.restore();
    }
    var kotak = [];
    function titik(o, aktif, pesan) {
      var p = pt(P.titik[o.k]); if (p[0] < -60 || p[0] > W + 60 || p[1] < -40 || p[1] > H + 40) return;
      var t = o.nama || o.tempat, uk = Math.round((aktif ? (kecil() ? 19 : 23) : 16) * skalaT()); c.font = (aktif ? '700 ' : '500 ') + uk + 'px Alegreya,serif'; var w = c.measureText(t).width, x = p[0] + (aktif ? 17 : 10), y = p[1] + uk * .33; if (x + w > W - 12 || o.kiri) x = p[0] - w - (aktif ? 17 : 10);
      var kt = [x - 4, y - uk, x + w + 4, y + 6]; if (pesan) { kotak.push(kt); return; }
      var kena = !aktif && kotak.some(function (q) { return kt[0] < q[2] && kt[2] > q[0] && kt[1] < q[3] && kt[3] > q[1]; });
      if (kena && kotak.some(function (q) { return p[0] + 6 > q[0] && p[0] - 6 < q[2] && p[1] + 6 > q[1] && p[1] - 6 < q[3]; })) return; /* titiknya akan menimpa nama tempat lain */
      if (aktif) { var r = 11 + 15 * (1 - nyala); c.globalAlpha = .3 + .5 * nyala; c.lineWidth = 2; c.strokeStyle = '#ea7257'; if (o.kira) c.setLineDash([4, 6]); c.beginPath(); c.arc(p[0], p[1], o.kira ? 34 : r, 0, 7); c.stroke(); c.setLineDash([]); c.globalAlpha = 1; }
      c.fillStyle = aktif ? '#ea7257' : '#dcaa45'; c.beginPath(); c.arc(p[0], p[1], aktif ? 6 : 4, 0, 7); c.fill();
      if (kena) return; if (!aktif) kotak.push(kt);
      c.lineWidth = 4.5; c.strokeStyle = 'rgba(24,16,8,.88)'; c.strokeText(t, x, y); c.fillStyle = aktif ? '#f4ead6' : '#d9c8a6'; c.fillText(t, x, y);
    }
    var tP = $('.putar', atlas), tM = $('.mundur', atlas), tL = $('.lanjut', atlas), TUNGGU = penuh ? 9000 : 5600;
    var eW = $('.waktu', atlas), eT = $('.tempat', atlas), eA = $('.arab', atlas), eI = $('.isi-kisah', atlas), eB = $('.bab-ke', atlas), rel = $$('.rel button', atlas), isiRel = $('.isi-rel', atlas), blok = $('.cerita', atlas), nomor = 0;
    function ganti(i) {
      if (i === kini && !bebas) return; var s = S[i], dari = kam; kini = i; bebas = seret = false;
      eW.textContent = s.waktu; eT.textContent = s.tempat; eA.textContent = s.ar; eI.textContent = s.isi; eB.textContent = s.bab;
      rel.forEach(function (b, q) { b.classList.toggle('lewat', q < i); b.classList.toggle('kini', q === i); b.setAttribute('aria-current', q === i ? 'step' : 'false'); }); if (tL) { tL.textContent = i === n - 1 && !penuh ? 'Selesai' : 'Berikutnya'; if (penuh) tL.disabled = i === n - 1; } if (tM) tM.disabled = i === 0; if (saatGanti) saatGanti(i); isiRel.style.transform = 'scaleX(' + (n > 1 ? i / (n - 1) : 0) + ')';
      if (!tenang && blok.animate) blok.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'ease-out' });
      var ke = tuju(i), no = ++nomor; if (!dari || tenang || !W) { kam = ke; nyala = tajam = 1; gambar(); return; }
      gam = terbang(dari, ke); var t0 = null; nyala = 0;
      (function f(w) { if (no !== nomor) return; if (t0 === null) t0 = w; var t = (w - t0) / gam.lama, e = t < 1 ? halus(0, 1, t) : 1; kam = e < 1 ? gam(e) : ke; nyala = jepit((w - t0 - gam.lama * .55) / 900, 0, 1); tajam = jepit((w - t0 - gam.lama) / 320, 0, 1); gambar(); if (tajam < 1 || nyala < 1) requestAnimationFrame(f); })(performance.now());
    }
    function posisi(i) { var r = atlas.getBoundingClientRect(); return r.top + scrollY + (r.height - innerHeight) * ((i + .5) / n); }
    var saatGanti = null;
    function lompat(i) { i = jepit(i, 0, n - 1); if (penuh) return ganti(i); scrollTo({ top: posisi(i), behavior: tenang ? 'auto' : 'smooth' }); }
    rel.forEach(function (b, i) { b.addEventListener('click', function () { berhenti(); lompat(i); }); });
    
    function berhenti() { if (putar) { clearInterval(putar); putar = null; tP.textContent = 'Putar tur'; } }
    tP.addEventListener('click', function () { if (putar) return berhenti(); tP.textContent = 'Hentikan'; var maju = function () { if (kini >= n - 1) return berhenti(); lompat(kini + 1); }; if (kini >= n - 1) lompat(0); else maju(); putar = setInterval(maju, TUNGGU); });
    if (tL) tL.addEventListener('click', function () { berhenti(); if (kini < n - 1) return lompat(kini + 1); if (penuh) return; var r = atlas.getBoundingClientRect(); scrollTo({ top: r.bottom + scrollY - 40, behavior: tenang ? 'auto' : 'smooth' }); }); if (tM) tM.addEventListener('click', function () { berhenti(); lompat(kini - 1); });
    if (!penuh) ['wheel', 'touchstart'].forEach(function (e) { atlas.addEventListener(e, berhenti, { passive: true }); });
    if (!penuh) atlas.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { e.preventDefault(); berhenti(); lompat(kini + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); berhenti(); lompat(kini - 1); } });
    addEventListener('resize', ukur); if (document.fonts && document.fonts.ready) document.fonts.ready.then(gambar);
    if (penuh) return petaPenuh();
    tugasGulir.push(function () { var r = atlas.getBoundingClientRect(); terlihat = r.bottom > -100 && r.top < innerHeight + 200; if (r.top < innerHeight * 3.5 && r.bottom > -innerHeight) muatRelief(); if (!terlihat) return; if (!W) ukur(); ganti(jepit(Math.floor(jepit(-r.top / (r.height - innerHeight), 0, .9999) * n), 0, n - 1)); });
    ukur();

    /* ---------- /peta/: layar penuh, daftar peristiwa, geser dan perbesar, mode tanya ---------- */
    function petaPenuh() {
      var daftar = $('.daftar-p', atlas), tD = $('.buka-d', atlas), tT = $('.tanya', atlas), tF = $('.layar-p', atlas), buka = $('.jawab', atlas), jari = {}, jeda = 0, tl = $$('[data-ke]');
      terlihat = true; muatRelief(); ukur();
      saatGanti = function (i) {
        atlas.classList.remove('terjawab'); tl.forEach(function (a) { if (+a.dataset.ke === i) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
        var b = $('[aria-current]', daftar); if (b && !daftar.hidden) b.scrollIntoView({ block: 'nearest' });
        try { history.replaceState(null, '', location.pathname + location.search + (i ? '#' + S[i].id : '')); } catch (e) {}
      };
      function dariAlamat() { var h = decodeURIComponent(location.hash.slice(1)); for (var i = 0; i < n; i++) if (S[i].id === h) return i; return 0; }
      ganti(dariAlamat()); addEventListener('hashchange', function () { ganti(dariAlamat()); });
      function tutupD(b) { daftar.hidden = b; tD.setAttribute('aria-expanded', !b); if (!b) { var k = $('[aria-current]', daftar); if (k) k.scrollIntoView({ block: 'center' }); } }
      tD.addEventListener('click', function () { tutupD(!daftar.hidden); }); $('.tutup', daftar).addEventListener('click', function () { tutupD(true); tD.focus(); });
      tl.forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); berhenti(); ganti(+a.dataset.ke); if (daftar.contains(a)) { if (W < 1200) tutupD(true); } else scrollTo({ top: 0, behavior: tenang ? 'auto' : 'smooth' }); }); });
      /* mode tanya: ceritanya disembunyikan dulu, lalu dibuka setelah santri menjawab */
      tT.addEventListener('click', function () { var b = atlas.classList.toggle('bertanya'); atlas.classList.remove('terjawab'); tT.setAttribute('aria-pressed', b); });
      function jawab() { atlas.classList.add('terjawab'); } buka.addEventListener('click', jawab);
      var bisa = atlas.requestFullscreen || atlas.webkitRequestFullscreen, dibuka = function () { return document.fullscreenElement || document.webkitFullscreenElement; };
      tF.hidden = !bisa || document.fullscreenEnabled === false; function layar() { if (dibuka()) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else { var p = bisa.call(atlas); if (p && p.catch) p.catch(function () {}); } }
      /* selama layar penuh, layarnya dijaga supaya tidak padam sendiri di tengah pelajaran */
      var jaga = null; function terjaga(b) { try { if (b && navigator.wakeLock) navigator.wakeLock.request('screen').then(function (k) { jaga = k; }, function () {}); else if (jaga) { jaga.release(); jaga = null; } } catch (e) {} }
      tF.addEventListener('click', layar); ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (e) { document.addEventListener(e, function () { var b = !!dibuka(); tF.textContent = b ? 'Keluar layar penuh' : 'Layar penuh'; terjaga(b); setTimeout(ukur, 60); }); });
      document.addEventListener('visibilitychange', function () { if (!document.hidden && dibuka()) terjaga(true); });
      /* geser dan perbesar */
      var BT = [-1377, -1046, 1323, 979];
      function atur(x, y, k) { nomor++; bebas = true; nyala = 1; tajam = 1; k = jepit(k, W / 2400, W / .3); kam = { x: jepit(x, BT[0], BT[2]), y: jepit(y, BT[1], BT[3]), k: k }; seret = true; gambar(); clearTimeout(jeda); jeda = setTimeout(function () { seret = false; gambar(); }, 170); }
      function zum(px, py, s) { var f = fokus(), k = jepit(kam.k * s, W / 2400, W / .3), x = kam.x + (px - f[0]) / kam.k, y = kam.y + (py - f[1]) / kam.k; atur(x - (px - f[0]) / k, y - (py - f[1]) / k, k); }
      cv.addEventListener('wheel', function (e) { e.preventDefault(); berhenti(); var r = cv.getBoundingClientRect(); zum(e.clientX - r.left, e.clientY - r.top, Math.exp(-jepit(e.deltaY * (e.deltaMode ? 30 : 1), -240, 240) * .0022)); }, { passive: false });
      cv.addEventListener('pointerdown', function (e) { if (e.button) return; cv.setPointerCapture(e.pointerId); jari[e.pointerId] = [e.clientX, e.clientY]; berhenti(); cv.classList.add('digeser'); });
      cv.addEventListener('pointermove', function (e) {
        var a = jari[e.pointerId]; if (!a || !kam) return; var id = Object.keys(jari), b = [e.clientX, e.clientY];
        if (id.length === 1) { if (Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]) < 2) return; atur(kam.x - (b[0] - a[0]) / kam.k, kam.y - (b[1] - a[1]) / kam.k, kam.k); }
        else { var o = jari[id.filter(function (q) { return +q !== e.pointerId; })[0]], r = cv.getBoundingClientRect(), d0 = Math.hypot(a[0] - o[0], a[1] - o[1]), d1 = Math.hypot(b[0] - o[0], b[1] - o[1]); if (d0 > 8) zum((b[0] + o[0]) / 2 - r.left, (b[1] + o[1]) / 2 - r.top, d1 / d0); }
        jari[e.pointerId] = b;
      });
      ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(function (t) { cv.addEventListener(t, function (e) { delete jari[e.pointerId]; if (!Object.keys(jari).length) cv.classList.remove('digeser'); }); });
      cv.addEventListener('dblclick', function (e) { var r = cv.getBoundingClientRect(); zum(e.clientX - r.left, e.clientY - r.top, 1.8); });
      $$('[data-zum]', atlas).forEach(function (b) { b.addEventListener('click', function () { berhenti(); var f = fokus(), z = +b.dataset.zum; if (z) zum(f[0], f[1], z); else ganti(kini); }); });
      /* papan ketik dan penunjuk presentasi: panah atau PageDown/PageUp untuk pindah, F layar penuh, D daftar, T tanya */
      document.addEventListener('keydown', function (e) {
        if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]') || (!dibuka() && scrollY > innerHeight * .5)) return; var t = e.key, tb = e.target.closest && e.target.closest('button,a,input'); if ((t === ' ' || t === 'Enter') && tb) return;
        var ya = true; if (t === 'ArrowRight' || t === 'PageDown' || t === ' ') { berhenti(); if (atlas.classList.contains('bertanya') && !atlas.classList.contains('terjawab')) jawab(); else lompat(kini + 1); }
        else if (t === 'ArrowLeft' || t === 'PageUp') { berhenti(); lompat(kini - 1); } else if (t === 'Home') lompat(0); else if (t === 'End') lompat(n - 1);
        else if (t === 'f' || t === 'F') { if (!tF.hidden) layar(); } else if (t === 'd' || t === 'D') tutupD(!daftar.hidden); else if (t === 't' || t === 'T') tT.click(); else if (t === 'Escape') { if (!daftar.hidden) tutupD(true); else ya = false; }
        else if (t === '+' || t === '=') zum(fokus()[0], fokus()[1], 1.5); else if (t === '-') zum(fokus()[0], fokus()[1], 1 / 1.5); else if (t === '0') ganti(kini); else ya = false; if (ya) e.preventDefault();
      });
    }
  })();

  /* ---------- rak kitab ---------- */
  var rak = $('.rak');
  if (rak) (function () {
    var b = $$('.deret button', rak), k = $('.ket', rak), pilih = function (i, gulirkan) {
      b.forEach(function (x, q) { x.setAttribute('aria-pressed', q === i); }); var d = b[i].dataset;
      $('[lang=ar]', k).textContent = d.ar; $('h3', k).textContent = d.id; $('.penulis', k).textContent = d.penulis; $('.jp', k).textContent = d.jml; $('.js', k).textContent = d.soal; $('.jl', k).textContent = d.label;
      var a = $('.baca-k a', k); if (a) a.href = a.dataset.dasar + '#/k/' + d.k;
      if (gulirkan) { var w = b[i].parentElement; if (w.scrollWidth > w.clientWidth) w.scrollTo({ left: b[i].offsetLeft - w.clientWidth / 2 + b[i].offsetWidth / 2, behavior: tenang ? 'auto' : 'smooth' }); }
    };
    b.forEach(function (x, i) { x.addEventListener('click', function () { pilih(i, true); }); x.addEventListener('keydown', function (e) { var q = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : -1; if (q >= 0 && q < b.length) { b[q].focus(); pilih(q, true); } }); });
    pilih(+(rak.dataset.mulai || 0));
  })();

  /* ---------- napas: paru-paru dari titik udara ---------- */
  var paru = $('.paru');
  if (paru) (function () {
    var cv = $('canvas', paru), c = cv.getContext('2d'), W = 0, H = 0, dpr = 1, T = [], A = [], napas = 0, laju = 0, tahan = false, mandiri = true, hidup = false, tLalu = 0, waktu = 0, out = $('.napas-kendali output b'), tb = $('.napas-kendali button');
    var kiri = new Path2D('M43 30C36 22 28 26 22 38C15 52 11 68 12 82C13 91 21 92 30 88C38 84.5 43 80 43.5 70C44 58 45 42 43 30Z'), kanan = new Path2D('M57 30C64 22 72 26 78 38C85 52 89 68 88 82C87 91 79 92 70 88C64 85.5 61 83 60 77C59 72 55.5 70 56 62C56.500 50 55 42 57 30Z');
    function sebar() {
      var o = document.createElement('canvas').getContext('2d'), n = innerWidth < 832 ? 620 : 1150, i = 0, a = 0, s = 7; T = [];
      var acak = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
      while (i < n && a < 60000) { a++; var x = 10 + acak() * 80, y = 20 + acak() * 74, L = o.isPointInPath(kiri, x, y), R = !L && o.isPointInPath(kanan, x, y); if (L || R) { T.push({ x: x, y: y, s: L ? -1 : 1, f: acak() * 6.28, q: acak(), r: .75 + acak() * 1.25 }); i++; } }
      A = []; for (i = 0; i < 64; i++) A.push({ u: acak(), g: acak() * 2 - 1, s: acak() < .5 ? -1 : 1, r: .9 + acak() * 1.1 });
    }
    function ukur() { var r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); if (!r.width || (r.width === W && r.height === H && d === dpr)) return; dpr = d; W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; gambar(); }
    function jalur(u, s, g) { /* tenggorok lalu bronkus */ if (u < .55) { var a = u / .55; return [50 + g * 1.7, 1 + a * 30]; } var b = (u - .55) / .45; return [50 + s * (b * 17) + g * 1.5, 31 + b * b * 9 + b * 6]; }
    function gambar() {
      if (!W) return; var k = Math.min(W, H) / 100, ox = (W - 100 * k) / 2, oy = (H - 100 * k) / 2, b = napas, i; c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
      c.lineCap = 'round'; c.strokeStyle = 'rgba(220,170,69,.34)'; c.lineWidth = 1.2; [-1, 1].forEach(function (g) { c.beginPath(); c.moveTo(ox + (50 + g * 2.6) * k, oy); c.lineTo(ox + (50 + g * 2.6) * k, oy + 30 * k); c.quadraticCurveTo(ox + (50 + g * 4) * k, oy + 34 * k, ox + (50 + g * 18) * k, oy + 42 * k); c.stroke(); }); c.beginPath(); c.moveTo(ox + 47.5 * k, oy + 41.500 * k); c.quadraticCurveTo(ox + 50 * k, oy + 36 * k, ox + 52.5 * k, oy + 41.5 * k); c.stroke();
      for (i = 0; i < T.length; i++) { var p = T[i], sx = 1 + .13 * b, sy = 1 + .15 * b, x = 50 + p.s * 6 + (p.x - 50 - p.s * 6) * sx, y = 31 + (p.y - 31) * sy, w = Math.sin(waktu * .9 + p.f) * .42; x += w; y += Math.cos(waktu * .8 + p.f * 1.3) * .42; var o2 = p.q < .3 + .55 * b; c.fillStyle = o2 ? 'rgba(108,178,255,.95)' : 'rgba(244,160,86,.95)'; c.beginPath(); c.arc(ox + x * k, oy + y * k * .955, p.r * k * .2 + .35, 0, 6.3); c.fill(); }
      var d = jepit(laju * 1.6, -1, 1), kuat = Math.abs(d); if (kuat > .03) for (i = 0; i < A.length; i++) { var q = A[i], z = jalur(q.u, q.s, q.g); c.globalAlpha = kuat * Math.sin(Math.PI * q.u); c.fillStyle = d > 0 ? '#6cb2ff' : '#f4a056'; c.beginPath(); c.arc(ox + z[0] * k, oy + z[1] * k, q.r * k * .22 + .4, 0, 6.3); c.fill(); } c.globalAlpha = 1;
      if (out) out.textContent = (Math.round((2500 + 500 * b) / 10) * 10).toLocaleString('id-ID');
    }
    function bingkai(w) {
      if (!hidup) return; var dt = Math.min((w - tLalu) / 1000, .05); tLalu = w; waktu += dt; var tujuan = tahan ? 1 : mandiri ? (Math.sin(waktu * 1.05 - 1.57) + 1) / 2 : 0, lama = napas; napas += (tujuan - napas) * Math.min(1, dt * (mandiri ? 4 : 1.7)); laju = (napas - lama) / Math.max(dt, .001);
      for (var i = 0; i < A.length; i++) { A[i].u += dt * .62 * jepit(laju * 1.8, -1.4, 1.4); if (A[i].u > 1) A[i].u -= 1; if (A[i].u < 0) A[i].u += 1; } gambar(); requestAnimationFrame(bingkai);
    }
    function tekan(e) { if (e && e.preventDefault && e.type !== 'keydown') e.preventDefault(); tahan = true; mandiri = false; if (tb) { tb.classList.add('tahan'); tb.textContent = 'Menarik napas…'; } if (tenang) { napas = 1; gambar(); } }
    function lepas() { if (!tahan) return; tahan = false; if (tb) { tb.classList.remove('tahan'); tb.textContent = 'Tahan untuk menarik napas'; } if (tenang) { napas = 0; gambar(); } clearTimeout(lepas.t); lepas.t = setTimeout(function () { if (!tahan) { mandiri = true; waktu = 0; } }, 4200); }
    if (tb) { tb.addEventListener('pointerdown', tekan); addEventListener('pointerup', lepas); addEventListener('pointercancel', lepas); addEventListener('blur', lepas); tb.addEventListener('contextmenu', function (e) { e.preventDefault(); }); tb.addEventListener('keydown', function (e) { if ((e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); if (!e.repeat) tekan(e); } }); tb.addEventListener('keyup', function (e) { if (e.key === ' ' || e.key === 'Enter') lepas(); }); }
    sebar(); ukur(); addEventListener('resize', ukur);
    if (!tenang) { if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { var v = e[0].isIntersecting; if (v && !hidup) { hidup = true; tLalu = performance.now(); requestAnimationFrame(bingkai); } else if (!v) hidup = false; }).observe(paru); else { hidup = true; requestAnimationFrame(bingkai); } } else { napas = .5; gambar(); }
  })();

  /* ---------- geser untuk membandingkan ---------- */
  $$('.geser').forEach(function (g) { var i = $('input', g); i.addEventListener('input', function () { g.style.setProperty('--p', i.value + '%'); }); });

  /* ---------- alur tugas ---------- */
  var alur = $('.alur');
  if (alur) { var li = $$('li', alur); tugasGulir.push(function () { var r = alur.getBoundingClientRect(); if (r.top > innerHeight * 1.2 || r.bottom < -200) return; var tegak = r.height > innerHeight * .55, p = tegak ? jepit((innerHeight * .7 - r.top) / r.height, 0, 1) : jepit((innerHeight * .86 - r.top) / (innerHeight * .5), 0, 1); alur.style.setProperty('--maju', p.toFixed(3)); li.forEach(function (e, i) { e.classList.toggle('on', p >= (tegak ? i / li.length : i / li.length) + .02); }); }); }

  /* ---------- giliran anda ---------- */
  var kuis = $('.kuis');
  if (kuis && D) (function () {
    var Q = D.kata.kuis, no = 0, svg = $('.papan-k svg', kuis), pesan = $('.pesan', kuis), tbl = $('.lagi', kuis), ur = $$('.urut i', kuis), sisa = 0;
    var tulis = function (h) { pesan.innerHTML = h; };
    function soal(i) {
      var k = Q[i]; no = i; kuis.classList.remove('selesai'); svg.textContent = ''; tbl.hidden = true; ur.forEach(function (e, q) { e.classList.toggle('on', q <= i); });
      var B = D.kata.Bd, l = 1e9, r = -1e9, hr = {}, W; k.u.forEach(function (u) { if (u[3] !== 'h') { l = Math.min(l, u[1] + B[u[0]][0]); r = Math.max(r, u[1] + B[u[0]][2]); } }); W = r - l + 360; svg.setAttribute('viewBox', (l - 180) + ' -1080 ' + W + ' 1560');
      sisa = k.u.filter(function (u) { return u[3] === 'a'; }).length;
      var hrf = Array.from(k.t.normalize('NFC')).filter(function (ch) { return !/[\u064B-\u0652\u0670]/.test(ch); });
      /* daerah sentuh tiap huruf dibagi rata di antara tetangganya supaya tidak saling menutupi */
      var hf = k.u.filter(function (u) { return u[3] !== 'h'; }).map(function (u) { return { u: u, l: u[1] + B[u[0]][0], r: u[1] + B[u[0]][2] }; }).sort(function (a, b) { return a.l + a.r - b.l - b.r; }), dl = {};
      hf.forEach(function (o, q) { var a = hf[q - 1], z = hf[q + 1]; dl[o.u[4]] = [a ? (a.r + o.l) / 2 : o.l - 90, z ? (o.r + z.l) / 2 : o.r + 90]; });
      k.u.forEach(function (u) {
        var h = u[3] === 'h', g = buat('g', { 'class': h ? 'hrk' : 'unit' }, svg), b = B[u[0]], t = buat('g', { transform: 'translate(' + u[1] + ' ' + u[2] + ')' }, g);
        if (!h) { buat('rect', { x: dl[u[4]][0] - u[1], y: -960 - u[2], width: Math.max(dl[u[4]][1] - dl[u[4]][0], 40), height: 1420, rx: 24 }, t); g.setAttribute('role', 'button'); g.setAttribute('tabindex', '0'); g.setAttribute('aria-label', 'Huruf ' + hrf[u[4]]); }
        var ph = buat('path', { d: D.kata.G[u[0]] }, t); ph.style.pointerEvents = 'none'; if (h) { g.style.pointerEvents = 'none'; return; }
        var coba = function () { if (g.classList.contains('benar') || kuis.classList.contains('selesai')) return; if (u[3] === 'a') { g.classList.add('benar'); sisa--; if (sisa) tulis('Benar. Masih ada ' + sisa + ' huruf tambahan lagi.'); else tamat(k); } else { g.classList.remove('salah'); void g.getBoundingClientRect(); g.classList.add('salah'); tulis('Itu huruf akar. Huruf akar selalu ada di semua bentuk katanya. Coba huruf lain.'); } };
        g.addEventListener('click', coba); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); coba(); } }); g._akar = u[3] !== 'a';
      });
      svg.setAttribute('aria-label', 'Kata ' + k.t); tulis('Kata ini berarti “' + k.arti + '”. Ada ' + sisa + ' huruf tambahan di dalamnya. Ketuk hurufnya.');
    }
    function tamat(k) { kuis.classList.add('selesai'); $$('.unit', svg).forEach(function (g) { if (g._akar) g.classList.add('akar'); }); tulis('Tepat. Akarnya <span lang="ar">' + k.akar + '</span> dan wazannya <span lang="ar">' + k.wazan + '</span>.' + (no === Q.length - 1 ? ' Tiga kata selesai, dan Anda baru saja belajar shorof.' : '')); tbl.hidden = false; tbl.textContent = no === Q.length - 1 ? 'Ulangi dari awal' : 'Kata berikutnya'; }
    tbl.addEventListener('click', function () { soal((no + 1) % Q.length); }); soal(0);
  })();

  /* ---------- perbesar gambar ---------- */
  var besar = $('dialog.besar');
  if (besar && besar.showModal) {
    document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.layar button'); if (!b) return; var im = $('img', b), f = b.closest('figure'), g = $('img', besar); g.src = b.dataset.besar || im.currentSrc || im.src; g.alt = im.alt; $('p', besar).textContent = f && $('figcaption', f) ? $('figcaption', f).textContent.trim() : ''; besar.showModal(); });
    besar.addEventListener('click', function (e) { if (e.target.tagName !== 'IMG') besar.close(); });
  }

  /* ---------- salin alamat surel ---------- */
  $$('[data-salin]').forEach(function (b) {
    var asal = b.textContent; b.addEventListener('click', function () {
      var t = b.dataset.salin, ok = function () { b.textContent = 'Tersalin'; setTimeout(function () { b.textContent = asal; }, 2200); };
      var cara2 = function () { var x = document.createElement('textarea'); x.value = t; x.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(x); x.select(); try { document.execCommand('copy'); ok(); } catch (e) { b.textContent = t; } x.remove(); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, cara2); else cara2();
    });
  });

  /* ---------- statistik pengunjung, hanya bila kodenya diisi di aset/pengaturan.js ---------- */
  var diAppsScript = /\.googleusercontent\.com$/.test(location.hostname);
  if (window.STATISTIK && location.protocol === 'https:') {
    window.goatcounter = { allow_frame: diAppsScript, path: function (p) { return diAppsScript ? '/apps-script' : p; } };
    var st = document.createElement('script'); st.async = true; st.src = 'https://gc.zgo.at/count.js'; st.setAttribute('data-goatcounter', 'https://' + window.STATISTIK + '.goatcounter.com/count'); document.head.appendChild(st);
  }

  /* ---------- bisa dipasang di layar HP dan tetap terbuka saat internet putus (lihat sw.js) ---------- */
  if ('serviceWorker' in navigator && /^(hizbullahafdhal\.my\.id|localhost|127\.0\.0\.1)$/.test(location.hostname) && !(navigator.connection && navigator.connection.saveData))
    addEventListener('load', function () { setTimeout(function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); }, 2500); });
  var ajakPasang = null, tPasang = $('.pasang');
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); ajakPasang = e; if (tPasang) tPasang.hidden = false; });
  addEventListener('appinstalled', function () { ajakPasang = null; if (tPasang) tPasang.hidden = true; });
  if (tPasang) tPasang.addEventListener('click', function () { if (!ajakPasang) return; ajakPasang.prompt(); ajakPasang = null; tPasang.hidden = true; });

  /* ---------- halaman yang lama terbuka tidak tertinggal versi ----------
     Di laptop, tab sering dibiarkan terbuka berhari-hari. Saat tabnya dilihat lagi, nomor versinya dicocokkan dengan server.
     Kalau ada yang baru: dimuat ulang sendiri, kecuali sedang dipakai (layar penuh, jendela terbuka, atau sedang mengetik); saat itu hanya ditawarkan. */
  (function () {
    var m = document.querySelector('meta[name="situs-versi"]'), V = m && m.content, terakhir = Date.now(), kabar = null;
    if (!V || !window.fetch || !/^(hizbullahafdhal\.my\.id|localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
    function dipakai() { var a = document.activeElement; return document.fullscreenElement || document.querySelector('dialog[open]') || (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)); }
    function tawarkan() {
      if (kabar) return; kabar = document.createElement('div'); kabar.className = 'kabar-baru'; kabar.setAttribute('role', 'status');
      kabar.innerHTML = '<span>Ada versi baru.</span><button type="button" class="muat">Muat ulang</button><button type="button" class="nanti" aria-label="Tutup pemberitahuan">Nanti</button>';
      (document.fullscreenElement || document.body).appendChild(kabar);
      kabar.querySelector('.muat').addEventListener('click', function () { location.reload(); });
      kabar.querySelector('.nanti').addEventListener('click', function () { kabar.remove(); });
    }
    function cek(kembali) {
      if (document.visibilityState === 'hidden' || navigator.onLine === false) return; terakhir = Date.now();
      fetch('/versi.txt?' + terakhir, { cache: 'no-store' }).then(function (j) { return j.ok ? j.text() : ''; }).then(function (t) {
        t = t.trim(); if (!/^[0-9a-f]{8}$/.test(t) || t === V) return;
        /* paling banyak satu kali muat ulang sendiri untuk setiap versi, supaya tidak pernah berputar-putar */
        var ulang = false; if (kembali && !dipakai()) try { ulang = sessionStorage.getItem('muat-ulang') !== t; if (ulang) sessionStorage.setItem('muat-ulang', t); } catch (e) { ulang = false; }
        if (ulang) location.reload(); else tawarkan();
      }).catch(function () {});
    }
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'visible' && Date.now() - terakhir > 60000) cek(true); });
    addEventListener('pageshow', function (e) { if (e.persisted) cek(true); });
    /* halaman yang tampil dari simpanan karena sambungan lambat, dan tab yang terus terlihat seharian */
    addEventListener('load', function () { setTimeout(cek, 4000); });
    setInterval(function () { if (Date.now() - terakhir > 18e5) cek(); }, 3e5);
  })();

  /* ---------- versi Apps Script: jangkar pada alamat luar dibaca lewat google.script.url ---------- */
  try { if (window.google && google.script && google.script.url) google.script.url.getLocation(function (l) {
    if (!l || !l.hash) return; var ke = function () { keBagian(l.hash, true); }; ke(); /* diulang setelah huruf dan halaman selesai dimuat, karena tinggi teksnya berubah */
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ke); if (document.readyState !== 'complete') addEventListener('load', ke);
  }); } catch (e) {}

  jalankan();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(jalankan);
})();
