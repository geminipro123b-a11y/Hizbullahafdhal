/* Kaidah i'lal: /kaidah/. Contoh setiap kaidah digambar per huruf, lalu berubah langkah demi langkah.
   Huruf yang tetap hanya bergeser; harakat yang dipindahkan terbang ke huruf barunya; yang dibuang menghilang; yang berubah digarisbawahi. */
(function (G) {
  'use strict';
  var SH = '\u0651', LA = 'لَا ';
  function halus(a, b, t) { t = Math.max(0, Math.min(1, (t - a) / (b - a))); return t * t * (3 - 2 * t); }
  function campur(a, b, t) { return a + (b - a) * t; }
  function tanda(k) { return k === 'h' || k === 'tr' || k === 'ta'; }

  /* satu ruas per kode huruf: huruf bertasydid menjadi dua ruas yang menunjuk huruf yang sama */
  function ruas(w, kode, A) {
    var o = [], n = 0, li = 0; if (w.indexOf(LA) === 0) { o.push({ k: 'n', h: 'ل', li: 0 }, { k: 'n', h: 'ا', li: 1 }); li = 2; w = w.slice(LA.length); }
    A.pecah(w).forEach(function (h) { var m = h[1].indexOf(SH) >= 0 ? 2 : 1; for (var i = 0; i < m; i++) o.push({ k: kode[n++], h: h[0], li: li }); li++; }); return o;
  }
  /* memasangkan ruas dua kata: huruf akar dengan nomornya, huruf tambahan menurut urutannya */
  function jajar(a, b) {
    var n = a.length, m = b.length, D = [], i, j, c, g = 1; function biaya(x, y) { var ax = /[1-4B-D]/.test(x.k), ay = /[1-4B-D]/.test(y.k); if (ax && ay) return x.k === y.k ? (x.h === y.h ? 0 : .3) : 9; if (ax !== ay) return 9; if (x.k !== y.k) return 9; return x.h === y.h ? 0 : 1.6; }
    for (i = 0; i <= n; i++) { D[i] = []; for (j = 0; j <= m; j++) { if (!i || !j) { D[i][j] = [(i + j) * g, i ? 'a' : 'b']; continue; } c = [[D[i - 1][j - 1][0] + biaya(a[i - 1], b[j - 1]), 'p'], [D[i - 1][j][0] + g, 'a'], [D[i][j - 1][0] + g, 'b']]; c.sort(function (x, y) { return x[0] - y[0]; }); D[i][j] = c[0]; } }
    var o = []; i = n; j = m; while (i || j) { var arah = !i ? 'b' : !j ? 'a' : D[i][j][1]; if (arah === 'p') { o.push([a[i - 1], b[j - 1]]); i--; j--; } else if (arah === 'a') i--; else j--; } return o.reverse();
  }
  /* rencana perubahan dari kata a ke kata b. Setiap kata: { u: [[gambar, x, y, kelas, huruf], ...], r: ruas } */
  function rencana(a, b) {
    var P = jajar(a.r, b.r), ke = {}, dari = {}, hA = {}, hB = {}, gerak = [], ubah = {}, sudahA = {}, sudahB = {};
    a.r.forEach(function (x) { hA[x.li] = x.h; }); b.r.forEach(function (x) { hB[x.li] = x.h; });
    P.forEach(function (p) { var x = p[0].li, y = p[1].li; ke[x] = ke[x] || []; if (ke[x].indexOf(y) < 0) ke[x].push(y); dari[y] = dari[y] || []; if (dari[y].indexOf(x) < 0) dari[y].push(x); });
    function huruf(W, li) { var o = []; W.u.forEach(function (u, n) { if (u[4] === li && !tanda(u[3])) o.push(n); }); return o; }
    Object.keys(hB).forEach(function (y) {
      y = +y; var sb = dari[y] || [], ub = huruf(b, y); if (!sb.length) { ub.forEach(function (n) { gerak.push({ b: n, j: 'muncul' }); }); ubah[y] = 1; return; }
      var ua = huruf(a, sb[0]), beda = hA[sb[0]] !== hB[y]; if (beda) ubah[y] = 1;
      ub.forEach(function (n, i) { if (ua[i] == null) gerak.push({ b: n, j: 'muncul' }); else { sudahA[ua[i]] = 1; gerak.push({ a: ua[i], b: n, j: a.u[ua[i]][0] === b.u[n][0] ? 'tetap' : 'ganti', beda: beda }); } });
      sb.slice(1).forEach(function (x) { if ((ke[x] || []).length > 1 && ke[x][0] !== y) return; ubah[y] = 1; huruf(a, x).forEach(function (n) { if (!sudahA[n]) { sudahA[n] = 1; gerak.push({ a: n, ke: ub[0], j: 'lebur' }); } }); });
    });
    a.u.forEach(function (u, n) { if (!tanda(u[3]) && !sudahA[n]) gerak.push({ a: n, j: 'hilang' }); });
    /* harakat: yang sama di huruf yang sama hanya bergeser; yang pindah ke huruf sebelumnya terbang ke sana */
    var ta = [], tb = []; a.u.forEach(function (u, n) { if (tanda(u[3])) ta.push(n); }); b.u.forEach(function (u, n) { if (tanda(u[3])) tb.push(n); });
    tb.forEach(function (n) { for (var i = 0; i < ta.length; i++) { var x = ta[i]; if (!sudahA[x] && a.u[x][0] === b.u[n][0] && (ke[a.u[x][4]] || []).indexOf(b.u[n][4]) >= 0) { sudahA[x] = sudahB[n] = 1; gerak.push({ a: x, b: n, j: 'tetap' }); return; } } });
    tb.forEach(function (n) { if (sudahB[n]) return; var y = b.u[n][4], s0 = (dari[y] || [-9])[0]; for (var i = 0; i < ta.length; i++) { var x = ta[i]; if (!sudahA[x] && a.u[x][0] === b.u[n][0] && a.u[x][4] === s0 + 1) { sudahA[x] = sudahB[n] = 1; ubah[y] = 1; gerak.push({ a: x, b: n, j: 'pindah' }); return; } } });
    ta.forEach(function (x) { if (!sudahA[x]) gerak.push({ a: x, j: 'hilang' }); }); tb.forEach(function (n) { if (!sudahB[n]) { ubah[b.u[n][4]] = 1; gerak.push({ b: n, j: 'muncul' }); } });
    return { g: gerak, ubah: Object.keys(ubah).map(Number) };
  }
  if (typeof module !== 'undefined' && module.exports) { module.exports = { ruas: ruas, jajar: jajar, rencana: rencana }; return; }

  /* =================================================================
     Papan: menggambar satu rantai contoh
     ================================================================= */
  var S = G.SITUS, A = G.KAMUS_ALAT, M = G.KAMUS, hal = S && S.$('.kaidah-h'); if (!hal || !A || !M) return;
  var $ = S.$, $$ = S.$$, tenang = S.tenang, doc = document, NS = 'http://www.w3.org/2000/svg';
  function buat(n, a, p) { var e = doc.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (p) p.appendChild(e); return e; }
  function el(t, kls, isi) { var e = doc.createElement(t); if (kls) e.className = kls; if (isi != null) e.textContent = isi; return e; }
  function taruh(o, x, y, buram, s) { s = s || 1; o.p.setAttribute('transform', 'translate(' + (x + o.gx * (1 - s)).toFixed(1) + ' ' + (y + o.gy * (1 - s)).toFixed(1) + ')' + (s !== 1 ? ' scale(' + s.toFixed(3) + ')' : '')); o.p.setAttribute('opacity', buram.toFixed(3)); }

  function Papan(svg) { this.svg = svg; this.st = []; this.kini = -1; this.no = 0; }
  Papan.prototype.pasang = function (kata, akar, sorot) {
    var self = this, B = G.KH.B, st = kata.map(function (k) { var s = M.susun(k.w, k.k, akar.split('')); return s && { w: k.w, u: s.u, r: ruas(k.w, k.k, A) }; }); if (st.some(function (x) { return !x; })) return false;
    this.no++; var lama = this.lapis; this.lapis = buat('g', {}, this.svg); if (lama) { if (tenang) lama.remove(); else { lama.setAttribute('class', 'pergi'); setTimeout(function () { lama.remove(); }, 240); } }
    var lebar = 0, atas = 1e9, bawah = -1e9;
    st.forEach(function (x) {
      var l = 1e9, r = -1e9; x.u.forEach(function (u) { var b = B[u[0]]; atas = Math.min(atas, u[2] + b[1]); bawah = Math.max(bawah, u[2] + b[3]); if (tanda(u[3])) return; l = Math.min(l, u[1] + b[0]); r = Math.max(r, u[1] + b[2]); });
      x.tengah = (l + r) / 2; lebar = Math.max(lebar, r - l);
    });
    lebar = Math.max(lebar + 260, 1700); atas = Math.min(atas - 60, -900); bawah = Math.max(bawah + 60, 330); this.garisY = bawah + 20;
    st.forEach(function (x, i) {
      x.el = buat('g', { display: 'none' }, self.lapis);
      x.o = x.u.map(function (u) { var b = B[u[0]], gx = (b[0] + b[2]) / 2, gy = (b[1] + b[3]) / 2; return { p: buat('path', { d: G.KH.G[u[0]], 'class': u[3] }, x.el), x: u[1] - x.tengah, y: u[2], gx: gx, gy: gy, cx: u[1] - x.tengah + gx, cy: u[2] + gy, t: tanda(u[3]), li: u[4] }; });
      if (i) st[i - 1].ke = rencana(st[i - 1], x);
      var ubah = i ? st[i - 1].ke.ubah : []; if (sorot && st.length === 1) x.r.forEach(function (q) { if (sorot.indexOf(q.k) >= 0) ubah.push(q.li); });
      x.garis = buat('g', { 'class': 'garis' }, x.el);
      ubah.forEach(function (li) { var a = 1e9, z = -1e9; x.u.forEach(function (u) { if (u[4] !== li || tanda(u[3])) return; a = Math.min(a, u[1] + B[u[0]][0]); z = Math.max(z, u[1] + B[u[0]][2]); }); if (z > a) { var p = Math.max(z - a, 150), t = (a + z) / 2 - x.tengah; buat('rect', { x: Math.round(t - p / 2), y: self.garisY, width: Math.round(p), height: 36, rx: 18 }, x.garis); } });
    });
    if (st.some(function (x) { return x.ke && x.ke.g.some(function (m) { return m.j === 'pindah'; }); })) atas -= 110; /* ruang untuk harakat yang melompat ke huruf lain */
    this.svg.setAttribute('viewBox', [-lebar / 2, atas, lebar, bawah + 110 - atas].map(Math.round).join(' ')); this.st = st; this.kini = -1; this.tampil(0); return true;
  };
  Papan.prototype.tampil = function (i) {
    this.no++; var x = this.st[i]; if (!x) return; this.st.forEach(function (q) { if (q !== x) q.el.setAttribute('display', 'none'); }); x.el.removeAttribute('display');
    x.o.forEach(function (o) { taruh(o, o.x, o.y, 1); }); x.garis.setAttribute('opacity', 1); this.kini = i; this.svg.setAttribute('aria-label', x.w + ', ' + A.baca(x.w));
  };
  /* t = 0 di kata a, t = 1 di kata b; dipakai maju maupun mundur */
  Papan.prototype.antara = function (i, t) {
    var a = this.st[i], b = this.st[i + 1], g = halus(.3, .74, t), denyut = t < .28 ? 1 + .14 * Math.sin(Math.PI * t / .28) : 1; a.el.removeAttribute('display'); b.el.removeAttribute('display');
    a.garis.setAttribute('opacity', (1 - halus(0, .14, t)).toFixed(3)); b.garis.setAttribute('opacity', halus(.8, 1, t).toFixed(3));
    a.ke.g.forEach(function (m) {
      var p = m.a != null ? a.o[m.a] : null, q = m.b != null ? b.o[m.b] : null, s;
      if (m.j === 'tetap') { taruh(p, p.x, p.y, 0); taruh(q, campur(p.x, q.x, g), campur(p.y, q.y, g), 1); }
      else if (m.j === 'ganti') { var X = campur(p.cx, q.cx, g), Y = campur(p.cy, q.cy, g); taruh(p, X - p.gx, Y - p.gy, 1 - halus(.34, .64, t), m.beda ? denyut : 1); taruh(q, X - q.gx, Y - q.gy, halus(.36, .68, t)); }
      else if (m.j === 'pindah') { s = halus(.16, .72, t); taruh(p, p.x, p.y, 0); taruh(q, campur(p.x, q.x, s), campur(p.y, q.y, s) - 130 * Math.sin(Math.PI * s), 1, 1 + .35 * Math.sin(Math.PI * s)); }
      else if (m.j === 'lebur') { var z = b.o[m.ke]; s = halus(.24, .68, t); taruh(p, campur(p.cx, z ? z.cx : p.cx, s) - p.gx, campur(p.cy, z ? z.cy : p.cy, s) - p.gy, 1 - halus(.5, .72, t), denyut); }
      else if (m.j === 'hilang') { s = halus(.24, .56, t); taruh(p, p.x, p.y + (p.t ? -150 : 190) * s, 1 - s, denyut); }
      else { s = q.t ? halus(.66, .94, t) : halus(.5, .84, t); taruh(q, q.x, q.y + (q.t ? -170 : 170) * (1 - s), s); }
    });
  };
  Papan.prototype.ke = function (j, ms, selesai) {
    var i = this.kini, self = this, no, mulai = null; if (i === j) return; if (tenang || Math.abs(i - j) > 1) { this.tampil(j); if (selesai) selesai(); return; }
    no = ++this.no; var maju = j > i, k = Math.min(i, j); (function f(w) { if (self.no !== no) return; if (mulai === null) mulai = w; var t = (w - mulai) / ms; if (t >= 1) { self.tampil(j); if (selesai) selesai(); return; } self.antara(k, maju ? t : 1 - t); requestAnimationFrame(f); })(performance.now());
  };

  /* =================================================================
     Halaman
     ================================================================= */
  var papan = new Papan($('.papan-kd svg', hal)), panel = $('.papan-kd', hal), jd = $('.nm-b', panel), ol = $('.tahap', panel), artikel = $$('article.kd,#pasangan', hal), nomor = $$('.nomor a', hal), buka = $('.buka-n', panel);
  var kini = null, tombol = null, dariGulir, tunggu = 0, jeda = 0, siap = null, K = [];
  function baca(b) { var t = b.dataset, w = t.w ? t.w.split('|') : $$('b', b).map(function (x) { return x.textContent; }), k = t.k.split('|'), n = t.n.split('|'), r = t.t.split('|'); return w.map(function (x, i) { return { w: x, k: k[i], ket: r[i], kd: n[i] }; }); }
  function langkah(i) { $$('button', ol).forEach(function (b, n) { if (n === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); }); }
  function henti() { clearTimeout(jeda); }
  function ke(i, ms, lanjut) { langkah(i); papan.ke(i, ms || 1250, lanjut); }
  function putar(i) { henti(); if (tenang || i + 1 >= K.length) return; jeda = setTimeout(function () { ke(i + 1, 1300, function () { putar(i + 1); }); }, i ? 950 : 800); }
  function judul(a, b) {
    jd.textContent = ''; var no = $('h3 .no', a), t = b.dataset.j || $('h3 .jd', a).textContent; if (no) jd.appendChild(el('span', 'no', no.textContent)); jd.appendChild(el('span', '', t));
  }
  function isiTahap(id) {
    ol.textContent = ''; K.forEach(function (x, i) {
      var li = el('li'), b = el('button'), w = el('b', '', x.w), s = el('span', '', x.ket); b.type = 'button'; w.lang = 'ar'; b.appendChild(w); b.appendChild(s); li.appendChild(b);
      if (x.kd && 'k' + x.kd !== id) { var q = el('small', '', 'kaidah '); q.appendChild(M.tautKaidah(x.kd)); li.appendChild(q); }
      b.addEventListener('click', function () { henti(); if (papan.kini === i && i) { papan.tampil(i - 1); } ke(i); }); ol.appendChild(li);
    });
  }
  /* memasang satu contoh di papan */
  function pasang(a, b) {
    henti(); clearTimeout(tunggu); if (tombol) tombol.setAttribute('aria-pressed', 'false'); tombol = b; b.setAttribute('aria-pressed', 'true'); K = baca(b); judul(a, b); isiTahap(a.id); hal.classList.toggle('satu', K.length < 2); hal.classList.toggle('panjang', K.length > 3);
    siap = siap || Promise.all([M.muat('huruf'), M.muat('suku')]);
    siap.then(function () { if (tombol !== b) return; hal.classList.remove('gagal'); if (!papan.pasang(K, b.dataset.a, b.dataset.s)) return; if (tenang) { papan.tampil(K.length - 1); langkah(K.length - 1); } else { langkah(0); putar(0); } }, function () { siap = null; hal.classList.add('gagal'); });
  }
  /* kaidah yang sedang dibaca: ditandai di daftar nomor, contohnya di papan */
  function tandai(a) {
    if (a === kini) return false; if (kini) kini.classList.remove('kini'); kini = a; a.classList.add('kini');
    nomor.forEach(function (n) { var h = n.getAttribute('href').slice(1), s = a.closest('#' + h), y = h === a.id || (s && !/^k\d/.test(h)); if (y) n.setAttribute('aria-current', 'true'); else n.removeAttribute('aria-current'); });
    return true;
  }
  function garis() { var r = panel.getBoundingClientRect(), hp = getComputedStyle(panel).position === 'sticky'; return hp ? r.bottom + Math.min(110, (innerHeight - r.bottom) * .3) : innerHeight * .36; }
  function gulir() {
    var g = garis(), a = artikel[0], i; for (i = 0; i < artikel.length; i++) { if (artikel[i].getBoundingClientRect().top <= g) a = artikel[i]; else break; }
    if (a === dariGulir) return; dariGulir = a; if (!tandai(a)) return; clearTimeout(tunggu); henti(); tunggu = setTimeout(function () { var b = $('.rantai', a); if (b) pasang(a, b); catatAlamat(a); }, 170);
  }
  function catatAlamat(a) { try { history.replaceState(null, '', location.pathname + location.search + (a === artikel[0] ? '' : '#' + a.id)); } catch (e) {} }
  var minta = 0; addEventListener('scroll', function () { if (!minta) minta = requestAnimationFrame(function () { minta = 0; gulir(); }); }, { passive: true });
  function ukur() { hal.style.setProperty('--papan', panel.offsetHeight + 'px'); } if (G.ResizeObserver) new ResizeObserver(ukur).observe(panel); ukur();
  $$('.rantai', hal).forEach(function (b) { b.addEventListener('click', function () { var a = b.closest('article'); tandai(a); pasang(a, b); catatAlamat(a); }); });
  $('.ulangi', panel).addEventListener('click', function () { if (!K.length) return; henti(); papan.tampil(0); langkah(0); if (tenang) return; putar(0); });
  $('.gambar', panel).addEventListener('click', function () { if (!K.length) return; henti(); var i = papan.kini; if (i + 1 < K.length) ke(i + 1); else { papan.tampil(0); langkah(0); if (!tenang) putar(0); } });

  /* tautan ke kaidah lain di halaman ini. Yang jauh langsung dituju, yang dekat digulirkan; letaknya memperhitungkan papan yang menempel di atas. */
  var dlg = $('dialog.daftar-kd');
  function menuju(ev) {
    var l = ev.target.closest && ev.target.closest('a[href^="#"]'), t = l && doc.getElementById(l.getAttribute('href').slice(1)); if (!t) return; ev.preventDefault(); if (dlg && dlg.open) dlg.close();
    t.scrollIntoView({ block: 'start', behavior: tenang || Math.abs(t.getBoundingClientRect().top) > innerHeight * 2.5 ? 'instant' : 'smooth' }); if (!ev.detail) { t.tabIndex = -1; t.focus({ preventScroll: true }); }
  }
  hal.addEventListener('click', menuju); if (dlg) dlg.addEventListener('click', menuju);

  /* daftar lengkap untuk layar kecil: disusun dari judul-judul di halaman ini */
  if (dlg && dlg.showModal) {
    buka.addEventListener('click', function () {
      var isi = $('.isi-d', dlg); if (!isi.firstChild) $$('.klp', hal).forEach(function (k) {
        var h = el('h3', '', $('h2', k).textContent), u = el('ul'), ar = $$('article.kd', k); isi.appendChild(h); isi.appendChild(u);
        if (!ar.length) { var l0 = el('li'), a0 = el('a', '', 'Lihat daftarnya'); a0.href = '#' + k.id; l0.appendChild(a0); u.appendChild(l0); }
        ar.forEach(function (a) { var li = el('li'), t = el('a'), no = $('.no', a); t.href = '#' + a.id; t.appendChild(el('b', '', no ? no.textContent : '')); var s = el('span'); s.innerHTML = $('.jd', a).innerHTML; t.appendChild(s); li.appendChild(t); u.appendChild(li); });
      });
      $$('a', isi).forEach(function (t) { if (kini && t.getAttribute('href') === '#' + kini.id) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); }); dlg.showModal(); var c = $('a[aria-current]', isi); if (c) c.scrollIntoView({ block: 'center' });
    });
    dlg.addEventListener('click', function (e) { if (e.target === dlg || (e.target.closest && e.target.closest('.tutup'))) dlg.close(); });
  } else buka.hidden = true;
  G.KAIDAH = { papan: papan };
  var ck = $('.cetak', hal); if (ck) ck.addEventListener('click', function () { G.print(); });

  /* datang dari tautan "kaidah 30" di kamus: letaknya dipastikan lagi setelah huruf termuat, sebab tinggi halaman bisa berubah */
  var bergerak = false; ['wheel', 'touchstart', 'keydown'].forEach(function (n) { addEventListener(n, function () { bergerak = true; }, { passive: true, once: true }); });
  function keTujuan() { var t = location.hash.length > 1 && doc.getElementById(decodeURIComponent(location.hash.slice(1))); if (t && !bergerak) t.scrollIntoView({ block: 'start', behavior: 'instant' }); }
  if (location.hash) { keTujuan(); if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { keTujuan(); gulir(); }); }
  gulir();
})(typeof window !== 'undefined' ? window : globalThis);
