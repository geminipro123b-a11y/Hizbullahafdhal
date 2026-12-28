/* Pembaca buku: halaman yang sedang dibaca, lompat halaman, daftar isi, perbesaran, layar penuh, dan cetak satu halaman. */
(function () {
  'use strict';
  var doc = document, tenang = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var ingat = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };

  /* rak: tawarkan halaman terakhir yang dibaca */
  [].forEach.call(doc.querySelectorAll('[data-buku]'), function (a) {
    var h = +ingat('buku-' + a.dataset.buku); if (h > 2) { a.textContent = 'Lanjutkan di halaman ' + h; a.setAttribute('href', a.getAttribute('href') + '#h' + h); }
  });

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
  var lebar = matchMedia('(min-width:62.01rem)');
  function letak() { var t = lebar.matches && !penuh() ? sisi : baca; if (alat.parentNode === t) return; var f = alat.contains(doc.activeElement) && doc.activeElement; if (t === sisi) sisi.appendChild(alat); else baca.insertBefore(alat, halb); if (f) f.focus({ preventScroll: true }); }
  letak(); if (lebar.addEventListener) lebar.addEventListener('change', letak); else lebar.addListener(letak);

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

  /* ---------- cetak satu halaman: tepinya nol supaya gambarnya pas selembar A4 ---------- */
  function cetak(h) {
    pilih(h); var g = hl[h - 1].querySelector('img'), s = doc.createElement('style'); s.textContent = '@page{size:A4;margin:0}'; doc.head.appendChild(s);
    var siap = g.decode ? g.decode().catch(function () {}) : Promise.resolve(); siap.then(function () { print(); setTimeout(function () { s.remove(); }, 500); });
  }
  window.BUKU = { ke: ke, kini: function () { return kini; }, besar: besar, cetak: cetak };
})();
