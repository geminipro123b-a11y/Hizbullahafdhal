/* Pembaca buku: halaman yang sedang dibaca, lompat halaman, daftar isi, perbesaran, pembesar per tabel, layar penuh, dan cetak satu halaman. */
(function () {
  'use strict';
  var doc = document, tenang = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var ingat = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };

  /* rak: tawarkan halaman terakhir yang dibaca */
  [].forEach.call(doc.querySelectorAll('[data-buku]'), function (a) {
    var h = +ingat('buku-' + a.dataset.buku); if (h > 2) { a.textContent = 'Lanjutkan di halaman ' + h; a.setAttribute('href', a.getAttribute('href') + '#h' + h); }
  });

  /* halaman kelas: semester yang sedang berjalan terbuka lebih dulu, dan dars yang terakhir dibaca diberi tanda.
     Alamat /8/#dars-22 atau /8/#semester-1 membuka semester yang tepat. */
  var KL = doc.querySelector('.kelas-h');
  if (KL) (function () {
    var tb = [].slice.call(KL.querySelectorAll('.smt button')), sm = [].slice.call(KL.querySelectorAll('.smt-i')), h = +ingat('buku-' + KL.dataset.kelas), akhir = null;
    function pilihS(n) { tb.forEach(function (b, i) { b.setAttribute('aria-pressed', i + 1 === n); }); sm.forEach(function (s, i) { s.hidden = i + 1 !== n; }); }
    function dariAlamat() { var t = location.hash.length > 1 && doc.getElementById(decodeURIComponent(location.hash.slice(1))), s = t && t.closest && t.closest('.smt-i'); if (!s) return false; pilihS(sm.indexOf(s) + 1); if (t !== s) { [].forEach.call(KL.querySelectorAll('.ds>li.kini'), function (l) { l.classList.remove('kini'); }); t.classList.add('kini'); } requestAnimationFrame(function () { (t === s ? KL.querySelector('.dars-kl') : t).scrollIntoView({ behavior: 'instant' }); }); return true; }
    if (h > 2) [].forEach.call(KL.querySelectorAll('.ds>li[data-h]'), function (l) { if (+l.dataset.h <= h && (!akhir || +l.dataset.h > +akhir.dataset.h)) akhir = l; });
    if (akhir) { akhir.classList.add('kini'); var t = doc.createElement('span'); t.className = 'tkh'; t.textContent = 'Terakhir dibaca: halaman ' + h; akhir.insertBefore(t, akhir.querySelector('.ke')); var a = akhir.querySelector('.jd'); a.setAttribute('href', a.getAttribute('href').replace(/#h\d+$/, '#h' + h)); }
    tb.forEach(function (b, i) { b.addEventListener('click', function () { pilihS(i + 1); }); });
    pilihS(new Date().getMonth() < 6 ? 2 : 1); dariAlamat(); KL.classList.add('siap'); addEventListener('hashchange', dariAlamat);
  })();

  var B = doc.querySelector('.buku-h'); if (!B) return;
  var kelas = B.dataset.kelas, N = +B.dataset.hal, baca = B.querySelector('.baca-b'), halb = B.querySelector('.hal-b'), alat = B.querySelector('.alat-b');
  var hl = [].slice.call(halb.querySelectorAll('.hl')), isian = alat.querySelector('input'), mdr = alat.querySelector('.mdr'), mju = alat.querySelector('.mju'), zm = alat.querySelectorAll('.zm'), lp = alat.querySelector('.lp');
  var sisi = B.querySelector('.sisi-b'), isi = B.querySelector('.isi-b'), dlg = doc.querySelector('.daftar-b'), kini = 0, penuh = function () { return (doc.fullscreenElement || doc.webkitFullscreenElement) === baca; };

  /* ---------- halaman yang sedang dibaca ---------- */
  var tunda = 0, awal = [].map.call(isi.querySelectorAll('[data-h]'), function (a) { return +a.dataset.h; });
  function tandai(d) {
    var h = 0; awal.forEach(function (x) { if (x <= kini && x > h) h = x; });
    var lama = d.querySelector('[aria-current]'), baru = d.querySelector('li [data-h="' + h + '"]') || d.querySelector('[data-h="' + h + '"]');
    if (lama === baru) return; if (lama) lama.removeAttribute('aria-current'); if (!baru) return; baru.setAttribute('aria-current', 'true');
    if (d === isi && isi.offsetParent) { var a = baru.getBoundingClientRect(), b = isi.getBoundingClientRect(); if (a.top < b.top + 60 || a.bottom > b.bottom - 60) isi.scrollTop += a.top - b.top - b.height * .4; }
  }
  function pilih(h, simpan) {
    if (h === kini) return; if (kini) hl[kini - 1].classList.remove('kini'); kini = h; hl[h - 1].classList.add('kini');
    if (doc.activeElement !== isian) isian.value = h; mdr.disabled = h === 1; mju.disabled = h === N; tandai(isi);
    if (!simpan) return; clearTimeout(tunda);
    tunda = setTimeout(function () { ingat('buku-' + kelas, kini); try { history.replaceState(null, '', location.pathname + location.search + (kini > 1 ? '#h' + kini : '')); } catch (e) {} }, 450);
  }
  /* halaman yang melewati garis 40% tinggi layar; judul dars dan semester ikut halaman sesudahnya */
  function nomor(e) { while (!e.classList.contains('hl')) e = e.nextElementSibling; return +e.id.slice(1); }
  var mata = 'IntersectionObserver' in window && new IntersectionObserver(function (d) { d.forEach(function (x) { if (x.isIntersecting) pilih(nomor(x.target), digulir); }); }, { rootMargin: '-40% 0px -59.5% 0px' });
  var digulir = false; addEventListener('scroll', function () { digulir = true; }, { passive: true }); baca.addEventListener('scroll', function () { digulir = true; }, { passive: true });
  pilih(1); if (mata) [].forEach.call(halb.children, function (x) { mata.observe(x); });

  /* ---------- pindah halaman ---------- */
  function ke(h, cara) {
    h = Math.max(1, Math.min(N, Math.round(h) || 1)); var e = hl[h - 1], p = e.previousElementSibling; digulir = true;
    /* di luar layar penuh, judul dars ikut terlihat */
    if (!penuh() && p && p.classList.contains('jd-dars')) e = p;
    e.scrollIntoView({ block: 'start', inline: 'nearest', behavior: cara || (tenang || Math.abs(h - kini) > 3 ? 'instant' : 'smooth') }); return h;
  }
  mdr.addEventListener('click', function () { ke(kini - 1); });
  mju.addEventListener('click', function () { ke(kini + 1); });
  alat.querySelector('form').addEventListener('submit', function (e) { e.preventDefault(); var h = ke(parseInt(isian.value.replace(/[٠-٩]/g, function (x) { return x.charCodeAt(0) - 1632; }), 10) || kini, 'instant'); isian.value = h; isian.blur(); });
  isian.addEventListener('focus', function () { isian.select(); });
  isian.addEventListener('blur', function () { isian.value = kini; });
  B.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#h"]'); if (a) { var h = +a.getAttribute('href').slice(2); if (h) { e.preventDefault(); ke(h); } return; }
    var c = e.target.closest && e.target.closest('.cetak-h'); if (c) cetak(+c.dataset.h);
  });
  if (/^#h\d+$/.test(location.hash)) {
    var tuju = +location.hash.slice(2), disentuh = false; ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (n) { addEventListener(n, function () { disentuh = true; }, { once: true, passive: true }); });
    /* peramban juga menggulir sendiri ke halaman itu saat selesai memuat; diulang supaya judul darsnya ikut terlihat */
    if (hl[tuju - 1]) { ke(tuju, 'instant'); var ulang = function () { if (!disentuh) ke(tuju, 'instant'); }; addEventListener('load', function () { ulang(); setTimeout(ulang, 60); }); }
  }
  else { var akhir = +ingat('buku-' + kelas), l = B.querySelector('.lanjut-b'); if (akhir > 2 && akhir <= N && l) { l.querySelector('b').textContent = akhir; l.querySelector('a').href = '#h' + akhir; l.hidden = false; var tutupL = function () { l.hidden = true; removeEventListener('scroll', cekL); }, cekL = function () { if (kini > 2) tutupL(); }; l.addEventListener('click', tutupL); addEventListener('scroll', cekL, { passive: true }); } }
  addEventListener('hashchange', function () { var m = /^#h(\d+)$/.exec(location.hash); if (m && hl[m[1] - 1]) ke(+m[1], 'instant'); });

  /* ---------- perbesaran ---------- */
  var T = [.6, .75, .9, 1, 1.15, 1.35, 1.6, 2], z = T.indexOf(+ingat('buku-besar')); if (z < 0) z = 3;
  function besar(n) {
    /* titik yang sedang dilihat, di garis 40% layar, tetap di tempatnya */
    var e = hl[kini - 1], L = innerHeight * .4, r = e.getBoundingClientRect(), f = r.height ? (L - r.top) / r.height : 0;
    z = Math.max(0, Math.min(T.length - 1, n)); baca.style.setProperty('--z', T[z]); ingat('buku-besar', T[z]); zm[0].disabled = z === 0; zm[1].disabled = z === T.length - 1;
    var s = e.getBoundingClientRect(); (penuh() ? baca : window).scrollBy({ top: s.top + f * s.height - L, behavior: 'instant' });
  }
  if (z !== 3) { baca.style.setProperty('--z', T[z]); } zm[0].disabled = z === 0; zm[1].disabled = z === T.length - 1;
  [].forEach.call(zm, function (b) { b.addEventListener('click', function () { besar(z + +b.dataset.z); }); });

  /* ---------- layar penuh ---------- */
  var masuk = baca.requestFullscreen || baca.webkitRequestFullscreen, keluar = doc.exitFullscreen || doc.webkitExitFullscreen, diam = 0;
  function sibuk() { baca.classList.remove('sepi'); clearTimeout(diam); if (penuh()) diam = setTimeout(function () { baca.classList.add('sepi'); }, 2600); }
  if (masuk && keluar) {
    lp.hidden = false; lp.addEventListener('click', function () { var h = kini; if (penuh()) keluar.call(doc); else { var j = masuk.call(baca); if (j && j.catch) j.catch(function () {}); } lp.dataset.h = h; });
    ['fullscreenchange', 'webkitfullscreenchange'].forEach(function (n) { doc.addEventListener(n, function () { var p = penuh(), h = +lp.dataset.h || kini; letak(); lp.setAttribute('aria-pressed', p); lp.setAttribute('aria-label', p ? 'Keluar dari layar penuh' : 'Layar penuh'); requestAnimationFrame(function () { ke(p ? h : kini, 'instant'); sibuk(); }); }); });
    ['mousemove', 'touchstart', 'keydown'].forEach(function (n) { baca.addEventListener(n, sibuk, { passive: true }); });
  }

  /* ---------- letak alat baca ---------- */
  var sempit = matchMedia('(max-width:62rem),(max-width:84rem) and (pointer:coarse)');
  function letak() { var t = !sempit.matches && !penuh() ? sisi : baca; if (alat.parentNode === t) return; var f = alat.contains(doc.activeElement) && doc.activeElement; if (t === sisi) sisi.appendChild(alat); else baca.insertBefore(alat, halb); if (f) f.focus({ preventScroll: true }); }
  letak(); if (sempit.addEventListener) sempit.addEventListener('change', letak); else sempit.addListener(letak);

  /* ---------- papan ketik ---------- */
  addEventListener('keydown', function (e) {
    if (e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || doc.querySelector('dialog[open]')) return;
    var k = e.key;
    if (k === 'ArrowRight' || (k === 'PageDown' && penuh())) { e.preventDefault(); ke(kini + 1); }
    else if (k === 'ArrowLeft' || (k === 'PageUp' && penuh())) { e.preventDefault(); ke(kini - 1); }
    else if ((k === 'f' || k === 'F') && !lp.hidden) { e.preventDefault(); lp.click(); }
    else if (k === '+' || k === '=') { e.preventDefault(); besar(z + 1); }
    else if (k === '-') { e.preventDefault(); besar(z - 1); }
  });

  /* ---------- daftar isi di layar kecil ---------- */
  var buka = alat.querySelector('.buka-i');
  if (dlg && dlg.showModal) {
    buka.addEventListener('click', function () {
      var d = dlg.querySelector('.isi-b'); if (!d) { d = isi.cloneNode(true); d.removeAttribute('aria-label'); dlg.querySelector('.dalam').appendChild(d); } tandai(d); dlg.showModal(); var s = d.querySelector('[aria-current]'); if (s) s.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
    dlg.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a[href^="#h"]'); if (a) { e.preventDefault(); dlg.close(); ke(+a.getAttribute('href').slice(2), 'instant'); } else if (e.target === dlg || (e.target.closest && e.target.closest('.tutup'))) dlg.close(); });
  } else buka.hidden = true;

  /* ---------- pembesar: ketuk satu bagian halaman, bagian itu memenuhi layar ----------
     Bagian-bagiannya ada di data-g setiap halaman. Bagian selebar halaman hampir tidak bertambah besar di HP dan tablet kalau gambarnya saja
     yang dipakai. Karena itu tulisannya tampil sebagai teks berhuruf besar, kotak-kotak disusun tiga sebaris, dan tabel lebar bisa diputar. */
  var lup = doc.querySelector('dialog.lup'), sorot = null, petunjuk = B.querySelector('.petunjuk-b');
  if (lup && lup.showModal) (function () {
    var rel = lup.querySelector('.rel-l'), bar = lup.querySelector('.alat-l'), ket = lup.querySelector('#ket-lup'), putar = lup.querySelector('.putar-l'), lm = lup.querySelector('.mdr'), lj = lup.querySelector('.mju');
    var POLA = JSON.parse(lup.dataset.pola), A = +hl[0].querySelector('img').getAttribute('height') / +hl[0].querySelector('img').getAttribute('width');
    var S = [], awalH = {}, TEKS = null, minta = null, putus = false, ki = -1, miring = ingat('buku-miring'), sisa = 0;
    hl.forEach(function (f, i) {
      var g = f.dataset.g; if (!g) return; awalH[i + 1] = S.length; g = g.split(';');
      g.forEach(function (x, n) { var m = /^(g|t|k(\d+):)(.*)$/.exec(x), r = m[3].split('+').map(function (q) { return q.split(',').map(function (v) { return v / 1000; }); }); S.push({ j: m[1][0], p: m[2] && POLA[+m[2]], r: r, h: i + 1, n: n, dari: g.length, w: Math.max.apply(0, r.map(function (q) { return q[2]; })), t: r.reduce(function (a, q) { return a + q[3]; }, 0) }); });
    });
    S.forEach(function () { var d = doc.createElement('div'); d.className = 'sl'; d.inert = true; rel.appendChild(d); });
    var sl = rel.children;
    function ambilTeks() { if (!minta) minta = fetch(lup.dataset.teks).then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (j) { TEKS = j; putus = false; if (lup.open) isiSekitar(true); }).catch(function () { minta = null; if (!putus) { putus = true; if (lup.open) isiSekitar(true); } }); return minta; }
    /* teks diambil lebih awal di HP dan tablet, begitu halamannya disentuh */
    baca.addEventListener('touchstart', function () { if (sempit.matches) ambilTeks(); }, { once: true, passive: true });
    var jari = matchMedia('(pointer:coarse)');

    /* ----- ukuran: lebar halaman (px) supaya bagian itu pas ----- */
    function ruang() { var s = innerWidth < 600 ? 10 : 22; return { l: rel.clientWidth - 2 * s, t: rel.clientHeight - 2 * s, s: s }; }
    function cara(e) {
      var R = ruang(), sl = R.l / e.w, st = R.t / (e.t * A), dasar = hl[0].querySelector('div').clientWidth || R.l, s = Math.min(sl, st), tegak = R.t > R.l, x = e.j === 't' && TEKS && TEKS[e.h + '.' + e.n];
      if (e.w >= .6 && sl < 1.3 * dasar) {
        /* di layar mendatar, tabel tetap memakai gambarnya supaya terlihat utuh */
        if (e.j === 't' && (tegak || !x || x.indexOf('class="tt') < 0)) { if (x) return { j: 't', z: R.l < 560 ? 1 : R.t < 480 ? 1.1 : Math.max(1.25, Math.min(R.l / 540, tegak ? 1.8 : 1.4)) }; ambilTeks(); if (!putus) return { j: 'g', s: sl }; }
        if (e.j === 'k' && tegak) return { j: 'k' };
        /* tabel lebar di layar tegak: diputar supaya panjangnya memakai tinggi layar. Bukan tabel yang pendek, bukan kalau tambahnya hanya sedikit,
           dan bukan kalau pembaca memilih tegak. */
        if (R.t > R.l * 1.15) { if (miring === '1' || miring === null && e.t >= .12 && R.t >= R.l * 1.25 && (jari.matches || innerWidth < 600)) return { j: 'g', putar: 1, s: Math.min(R.t / e.w, Math.max(1100, 1.7 * dasar)) }; return { j: 'g', bisa: 1, s: sl }; }
      }
      /* seluruh bagian terlihat sekaligus kalau tulisannya tetap besar; kalau tidak, diperbesar dan digulir ke bawah */
      if (s < sl && s < Math.max(900, 1.1 * dasar)) s = Math.min(sl, Math.max(900, 1.55 * dasar));
      return { j: 'g', s: Math.min(s, 2400) };
    }
    function potong(e, q, s, im) { return '<span class="pt" style="width:' + (q[2] * s).toFixed(1) + 'px;height:' + (q[3] * s * A).toFixed(1) + 'px"><img src="' + im + '" alt="" draggable="false" style="width:' + s.toFixed(1) + 'px;left:' + (-q[0] * s).toFixed(1) + 'px;top:' + (-q[1] * s * A).toFixed(1) + 'px"></span>'; }
    function isi(i, ulang) {
      var e = S[i], d = sl[i]; if (!e || (d.firstChild && !ulang)) return;
      var c = cara(e), im = hl[e.h - 1].querySelector('img').getAttribute('src'), h = '', R = ruang(); d.className = 'sl ' + c.j + (c.putar ? ' mr' : '');
      if (c.j === 't') h = TEKS[e.h + '.' + e.n];
      else if (c.j === 'k') {
        var lk = 0, L = R.l, tk = 0; e.p.forEach(function (x) { if (x[0]) lk = Math.max(lk, x[1][2] / 1000); });
        /* di tablet, lebarnya dikurangi sedikit kalau dengan begitu semua kotak terlihat sekaligus */
        e.p.forEach(function (x) { tk += x[0] ? Math.ceil((x.length - 1) / 3) * (x[1][3] / 1000 * A * (L - 12) / (3 * x[1][2] / 1000) + 6) : x[4] / 1000 * A * Math.min(L / (x[3] / 1000), (L - 12) / (3 * lk)) + 12; });
        if (L >= 560 && tk > R.t) L = Math.max(.7 * L, L * (R.t - 4) / tk);
        h = '<div class="kp kt" style="width:' + L.toFixed(1) + 'px">' + e.p.map(function (x) {
          var K = (x[0] ? x.slice(1) : [x.slice(1)]).map(function (q) { return q.map(function (v) { return v / 1000; }); });
          if (!x[0]) return '<div class="jg">' + potong(e, K[0], Math.min(L / K[0][2], (L - 12) / (3 * lk)), im) + '</div>';
          var s = (L - 12) / (3 * K[0][2]), o = ''; for (var a = 0; a < K.length; a += 3) o += '<div class="bk3">' + K.slice(a, a + 3).map(function (q) { return potong(e, q, s, im); }).join('') + '</div>'; return o;
        }).join('') + '</div>';
      } else {
        /* potongan kedua yang berada di tepi kiri (daftar Indonesia di bawah judul Arab) tetap rata kiri */
        h = e.r.map(function (q, n) { return n && q[0] < .1 && q[0] + q[2] < .55 && e.r[0][0] > .4 ? potong(e, q, c.s, im).replace('class="pt"', 'class="pt kr"') : potong(e, q, c.s, im); }).join('');
        var lb = e.w * c.s, tg = e.t * c.s * A + (e.r.length - 1) * 8;
        h = c.putar ? '<div class="pm" style="width:' + tg.toFixed(1) + 'px;height:' + lb.toFixed(1) + 'px"><div class="kp" style="width:' + lb.toFixed(1) + 'px">' + h + '</div></div>' : '<div class="kp" style="width:' + lb.toFixed(1) + 'px">' + h + '</div>';
      }
      d.innerHTML = h; d.setAttribute('role', 'group'); d.setAttribute('aria-label', hl[e.h - 1].querySelector('img').alt + ', bagian ' + (e.n + 1) + ' dari ' + e.dari); d._c = c;
      /* di tablet hurufnya lebih besar; dikecilkan sedikit kalau dengan begitu seluruhnya muat tanpa digulir */
      if (c.z > 1) { var tx = d.querySelector('.tk'); tx.style.setProperty('--z', c.z); for (var z = c.z; z > 1.2 && d.scrollHeight > d.clientHeight + 1;) { z = Math.max(1.2, z * .95); tx.style.setProperty('--z', z); } if (d.scrollHeight > d.clientHeight + 1) tx.style.setProperty('--z', c.z); }
      d.scrollTop = 0; d.scrollLeft = c.putar ? d.scrollWidth : 0;
    }
    function isiSekitar(ulang) { for (var j = 0; j < sl.length; j++) { if (Math.abs(j - ki) <= 2) isi(j, ulang); else if (sl[j].firstChild) { sl[j].textContent = ''; } } if (!TEKS && putus && S[ki].j === 't') ambilTeks(); tombol(); }
    /* hanya bagian yang sedang tampil yang bisa difokus; panah atas dan bawah menggulirnya */
    var aktif = null;
    function fokus() { var d = sl[ki], f = doc.activeElement; if (aktif === d) return; var pindahF = !f || f === doc.body || f === aktif || rel.contains(f); if (aktif) { aktif.inert = true; aktif.removeAttribute('tabindex'); } aktif = d; d.inert = false; d.tabIndex = 0; if (pindahF) d.focus({ preventScroll: true }); }
    function tombol() { fokus(); var e = S[ki], c = sl[ki]._c || {}; ket.firstChild.textContent = 'Halaman ' + e.h; ket.lastChild.textContent = 'Bagian ' + (e.n + 1) + ' dari ' + e.dari; lup.classList.toggle('bp', !!(c.bisa || c.putar)); lm.disabled = ki === 0; lj.disabled = ki === S.length - 1; putar.hidden = !(c.bisa || c.putar); putar.setAttribute('aria-pressed', !!c.putar); putar.lastChild.textContent = c.putar ? 'Tegak' : 'Putar'; }
    function pindah(i, halus) { i = Math.max(0, Math.min(S.length - 1, i)); if (halus && !tenang && Math.abs(i - ki) === 1) { isi(i); rel.scrollTo({ left: i * rel.clientWidth, behavior: 'smooth' }); } else { ki = i; isiSekitar(); rel.scrollTo({ left: i * rel.clientWidth, behavior: 'instant' }); } }
    var tundaG = 0;
    rel.addEventListener('scroll', function () { if (!lup.open || sisa) return; var i = Math.round(rel.scrollLeft / (rel.clientWidth || 1)); if (i !== ki && S[i]) { ki = i; tombol(); clearTimeout(tundaG); tundaG = setTimeout(isiSekitar, 60); } }, { passive: true });

    /* ----- buka dan tutup ----- */
    function kotakLayar(e) { var d = hl[e.h - 1].querySelector('div').getBoundingClientRect(), q = e.r[e.r.length - 1]; return { x: d.left + q[0] * d.width, y: d.top + q[1] * d.height, l: q[2] * d.width, t: q[3] * d.height }; }
    function buka(i, dari) {
      if (!S[i]) return; clearTimeout(tunda); if (petunjuk) petunjuk.hidden = true; ingat('buku-lup', '1');
      /* tombol kembali di HP menutup pembesar, bukan meninggalkan bukunya. Letak gulirannya tidak boleh diubah peramban saat itu. */
      try { history.replaceState(null, '', location.pathname + location.search + (kini > 1 ? '#h' + kini : '')); history.scrollRestoration = 'manual'; history.pushState({ lup: 1 }, ''); } catch (x) {}
      lup.showModal(); ki = i; isiSekitar(true); sl[i].focus({ preventScroll: true }); rel.scrollTo({ left: i * rel.clientWidth, behavior: 'instant' });
      if (tenang || !lup.animate) return;
      var k = sl[i].querySelector('.kp,.tk'), c = sl[i]._c, o = { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' };
      lup.animate([{ backgroundColor: 'rgba(255,255,255,0)' }, { backgroundColor: '#fff' }], { duration: 200 }); bar.animate([{ transform: 'translateY(100%)' }, { transform: 'none' }], o);
      if (!k) return;
      if (c.j === 'g' && !c.putar && dari) { var t = k.getBoundingClientRect(), a = kotakLayar(S[i]), z = a.l / (S[i].r[S[i].r.length - 1][2] * c.s); k.style.transformOrigin = '100% 100%'; k.animate([{ transform: 'translate(' + (a.x + a.l - t.right) + 'px,' + (a.y + a.t - t.bottom) + 'px) scale(' + z + ')' }, { transform: 'none' }], o); }
      else k.animate([{ opacity: 0, transform: (c.putar ? 'rotate(90deg) translateY(-100%) ' : '') + 'scale(.94)' }, { opacity: 1, transform: c.putar ? 'rotate(90deg) translateY(-100%)' : 'none' }], o);
    }
    /* kembali ke halaman buku, di bagian yang terakhir dilihat */
    function pulang() { var e = S[ki], a = kotakLayar(e), b = penuh() ? 0 : doc.querySelector('.bar').offsetHeight; if (a.y + Math.min(a.t, 120) < b + 10 || a.y + 60 > innerHeight - 70) { digulir = true; (penuh() ? baca : window).scrollBy({ top: a.y - Math.max(b + 24, (innerHeight - a.t) * .4), behavior: 'instant' }); } for (var j = 0; j < sl.length; j++) if (sl[j].firstChild) sl[j].textContent = ''; }
    lup.addEventListener('close', function () { var ada = false; try { ada = history.state && history.state.lup; } catch (x) {} if (ada) { addEventListener('popstate', function () { requestAnimationFrame(selesai); }, { once: true }); history.back(); } else requestAnimationFrame(selesai); });
    function selesai() { try { history.scrollRestoration = 'auto'; } catch (x) {} pulang(); }
    addEventListener('popstate', function () { if (lup.open) lup.close(); });
    lup.querySelector('.tutup-l').addEventListener('click', function () { lup.close(); });
    lm.addEventListener('click', function () { pindah(ki - 1, true); }); lj.addEventListener('click', function () { pindah(ki + 1, true); });
    putar.addEventListener('click', function () { miring = (sl[ki]._c || {}).putar ? '0' : '1'; ingat('buku-miring', miring); isiSekitar(true); });
    rel.addEventListener('click', function (e) { if (e.target.closest && !e.target.closest('.tk') && !String(getSelection())) lup.close(); });
    lup.addEventListener('keydown', function (e) { if (e.ctrlKey || e.metaKey || e.altKey) return; var k = e.key; if (k === 'ArrowRight' || k === 'PageDown') { e.preventDefault(); pindah(ki + 1, true); } else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); pindah(ki - 1, true); } });
    /* layar diputar atau ukurannya berubah: disusun lagi di bagian yang sama */
    addEventListener('resize', function () { if (!lup.open) return; clearTimeout(sisa); sisa = setTimeout(function () { sisa = 0; }, 260); isiSekitar(true); rel.scrollTo({ left: ki * rel.clientWidth, behavior: 'instant' }); });

    /* ----- bagian mana yang diketuk ----- */
    function cari(e) {
      var d = e.target.closest && e.target.closest('.hl>div'); if (!d || e.target.closest('a')) return -1; var h = +d.parentNode.id.slice(1), b = d.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height * A, p = -1, j = .035; if (awalH[h] === undefined) return -1;
      for (var i = awalH[h]; S[i] && S[i].h === h; i++) S[i].r.forEach(function (q) { var dx = Math.max(q[0] - x, 0, x - q[0] - q[2]), dy = Math.max(q[1] * A - y, 0, y - (q[1] + q[3]) * A), r = Math.hypot(dx, dy); if (r < j) { j = r; p = i; } });
      return p;
    }
    halb.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('.besar-h'); if (t) { buka(awalH[+t.closest('.hl').id.slice(1)]); return; }
      var i = cari(e); if (i >= 0) buka(i, true);
    });
    /* tetikus: bagian di bawah penunjuk diberi garis tepi */
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
      sorot = doc.createElement('i'); sorot.className = 'sorot'; var is = -2;
      halb.addEventListener('mousemove', function (e) { var i = cari(e); if (i === is) return; is = i; if (i < 0) { sorot.remove(); return; } var x0 = 1, y0 = 1, x1 = 0, y1 = 0; S[i].r.forEach(function (q) { x0 = Math.min(x0, q[0]); y0 = Math.min(y0, q[1]); x1 = Math.max(x1, q[0] + q[2]); y1 = Math.max(y1, q[1] + q[3]); }); sorot.style.cssText = 'left:' + x0 * 100 + '%;top:' + y0 * 100 + '%;width:' + (x1 - x0) * 100 + '%;height:' + (y1 - y0) * 100 + '%'; hl[S[i].h - 1].querySelector('div').appendChild(sorot); });
      halb.addEventListener('mouseleave', function () { is = -2; sorot.remove(); });
    } else if (petunjuk && !ingat('buku-lup')) {
      /* petunjuk sekali saja untuk layar sentuh, begitu sampai di halaman yang ada tabelnya */
      var tp = 0, lihat = function () { clearTimeout(tp); tp = setTimeout(function () { if (awalH[kini] === undefined || ingat('buku-lup') || lup.open) return; removeEventListener('scroll', lihat); petunjuk.hidden = false; setTimeout(function () { petunjuk.hidden = true; }, 7000); }, 420); };
      addEventListener('scroll', lihat, { passive: true });
    }
    window.LUP = { S: S, siap: ambilTeks, buka: buka, cara: cara, kini: function () { return ki; }, pindah: pindah };
  })();

  /* ---------- cetak satu halaman: tepinya nol supaya gambarnya pas selembar A4 ---------- */
  function cetak(h) {
    pilih(h); var g = hl[h - 1].querySelector('img'), s = doc.createElement('style'); s.textContent = '@page{size:A4;margin:0}'; doc.head.appendChild(s);
    var siap = g.decode ? g.decode().catch(function () {}) : Promise.resolve(); siap.then(function () { print(); setTimeout(function () { s.remove(); }, 500); });
  }
  window.BUKU = { ke: ke, kini: function () { return kini; }, besar: besar, cetak: cetak };
})();
