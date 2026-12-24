/* Kamus Tashrif: /kamus/ dan halaman setiap fi'il. Bagian pertama (mengolah huruf) juga dipakai oleh bangun.js. */
(function (G) {
  'use strict';
  var SH = '\u0651', SU = '\u0652', HRK = /[\u064b-\u0652\u0670]/;
  function N(s) { return String(s).normalize('NFC'); }

  /* kerangka huruf: tanpa harakat; tulisan hamzah, alif maqshurah, dan ta marbuthah disamakan supaya mudah dicari */
  function kerangka(s) {
    return N(s).replace(/[\u064b-\u065f\u0670\u0640\u06d6-\u06ed\u200b-\u200f]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/[ىئ]/g, 'ي').replace(/ؤ/g, 'و').replace(/ة/g, 'ه').replace(/[^\u0621-\u064a1-4]/g, '');
  }
  /* cetakan "1َا3َ" + akar ق و ل = قَالَ. Huruf sukun yang bertemu huruf yang sama diidghamkan. */
  function isi(t, akar) {
    return N(t.replace(/[1-4]/g, function (d) { return akar[d - 1]; }).replace(/([^وي\u064b-\u0652])\u0652\1([\u064b-\u0650])/g, '$1' + SH + '$2'));
  }
  /* kata menjadi [huruf, harakat]; tasydid selalu ditulis lebih dulu */
  function pecah(w) {
    var o = []; N(w).split('').forEach(function (c) { if (HRK.test(c)) { if (o.length) o[o.length - 1][1] += c; } else o.push([c, '']); });
    o.forEach(function (q) { if (q[1].indexOf(SH) >= 0) q[1] = SH + q[1].replace(SH, ''); }); return o;
  }
  /* cara membaca dalam huruf Latin, gaya pesantren: qaala, yaquulu */
  var HL = { 'ب': 'b', 'ت': 't', 'ث': 'ts', 'ج': 'j', 'ح': 'h', 'خ': 'kh', 'د': 'd', 'ذ': 'dz', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sy', 'ص': 'sh', 'ض': 'dh', 'ط': 'th', 'ظ': 'zh', 'ع': '’', 'غ': 'gh', 'ف': 'f', 'ق': 'q', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h', 'و': 'w', 'ي': 'y', 'ء': '’', 'أ': '’', 'إ': '’', 'ؤ': '’', 'ئ': '’', 'ة': 't' };
  var VL = { '\u064e': 'a', '\u064f': 'u', '\u0650': 'i', '\u064b': 'an', '\u064c': 'un', '\u064d': 'in' };
  function baca(w) {
    return N(w).split(' ').map(function (kt) {
      var h = pecah(kt), o = '', lalu = '', i;
      for (i = 0; i < h.length; i++) {
        var c = h[i][0], m = h[i][1], dobel = m.indexOf(SH) >= 0, v = VL[m.replace(SH, '')] || '', p = h[i - 1];
        if (c === 'آ') { o += (i ? '’' : '') + 'aa'; lalu = ''; continue; }
        if (c === 'ا' || c === 'ى') {
          if (v) { o += v; lalu = v; continue; }
          if (lalu === 'an' || (p && p[0] === 'و' && !VL[p[1].replace(SH, '')])) continue; /* alif tanwin; alif sesudah wawu jamak */
          if (lalu === 'a') o += 'a'; lalu = ''; continue;
        }
        if ((c === 'و' || c === 'ي') && !v && !dobel) { var pjg = c === 'و' ? 'u' : 'i'; o += lalu === pjg || lalu === 'a' ? pjg : HL[c]; lalu = ''; continue; }
        var k = HL[c] || ''; if (i === 0 && /[أإء]/.test(c)) k = ''; if (c === 'ة' && !v) k = 'h';
        o += (dobel ? k + k : k) + v; lalu = v;
      }
      return o;
    }).join(' ');
  }
  /* ejaan Latin disederhanakan: "qola", "qala", dan "qaala" menjadi satu kunci */
  function kunci(s) {
    return s.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '').replace(/kh/g, 'x').replace(/gh/g, 'g').replace(/sy|sh|ts/g, 's').replace(/dz|zh/g, 'z').replace(/th/g, 't').replace(/dh/g, 'd').replace(/q/g, 'k')
      .replace(/o/g, 'a').replace(/e/g, 'i').replace(/v/g, 'f').replace(/w(?![aiu])/g, 'u').replace(/y(?![aiu])/g, 'i').replace(/(.)\1+/g, '$1');
  }
  /* kode huruf (1-4 akar, a tambahan, B-D ulangan) menjadi kelas warna tiap huruf */
  function kelas(w, kode, akar) {
    var n = 0, lebur = {}, o = pecah(w).map(function (h, li) {
      if (h[1].indexOf(SH) < 0) { var k = kode[n++]; return [/\d/.test(k) ? 'r' + k : 'a', '']; }
      var x = kode[n++], y = kode[n++], dx = /\d/.test(x), dy = /\d/.test(y);
      if (dx && dy) { lebur['r' + y] = li; return ['r' + x, 'tr']; }
      if (dx) { if (h[0] === 'ت' && akar[x - 1] !== 'ت') { lebur['r' + x] = li; return ['a', 'tr']; } return ['r' + x, 'ta']; }
      return [dy ? 'r' + y : 'a', 'ta'];
    });
    return { h: o, lebur: lebur };
  }

  /* istilah bagian tabel; nomor bagian sama dengan di aplikasi */
  var DH14 = [['هُوَ', 'dia (laki-laki)'], ['هُمَا', 'mereka berdua (laki-laki)'], ['هُمْ', 'mereka (laki-laki)'], ['هِيَ', 'dia (perempuan)'], ['هُمَا', 'mereka berdua (perempuan)'], ['هُنَّ', 'mereka (perempuan)'], ['أَنْتَ', 'kamu (laki-laki)'], ['أَنْتُمَا', 'kalian berdua (laki-laki)'], ['أَنْتُمْ', 'kalian (laki-laki)'], ['أَنْتِ', 'kamu (perempuan)'], ['أَنْتُمَا', 'kalian berdua (perempuan)'], ['أَنْتُنَّ', 'kalian (perempuan)'], ['أَنَا', 'saya'], ['نَحْنُ', 'kami, kita']];
  var BAGIAN = { 1: 'Fi’il madhi ma’ruf', 2: 'Fi’il mudhari’ ma’ruf', 4: 'Fi’il amar', 5: 'Fi’il nahi', 7: 'Fi’il madhi majhul', 8: 'Fi’il mudhari’ majhul' };
  var BIL = [['مُفْرَدٌ', 'mufrad'], ['مُثَنًّى', 'mutsanna'], ['جَمْعٌ', 'jamak']];
  /* bilangan setiap kata di bagian mashdar: 0 mufrad, 1 mutsanna, 2 jamak, 3 jamak taksir. Sebagian fi'il punya beberapa mashdar. */
  var TAKSIR = ['رُدُودًا', 'أَقْوَالًا', 'أَدْعِيَةً', 'أَوْضَاعًا'].map(N);
  function bilMashdar(k) { return k.map(function (w) { w = N(w); return TAKSIR.indexOf(w) >= 0 ? 3 : /[\u064e\u0651]\u064a\u0652\u0646\u0650$/.test(w) ? 1 : /\u0627\u062a\u064d$/.test(w) ? 2 : 0; }).join(''); }
  /* nama pendek setiap contoh fi'il untuk alamat: nashara, zaara. Yang ejaannya kebetulan sama diberi nomor. */
  function sandi(c) { var n = {}; return c.map(function (x) { var k = baca(x[0]).replace(/[^a-z]/g, ''); n[k] = (n[k] || 0) + 1; return n[k] > 1 ? k + n[k] : k; }); }
  function mujarrad(z) { return /^فَع[َُِ]لَ /.test(N(z)); }
  /* bentuk contoh fi'il yang bisa dipastikan dari polanya: mashdar dan isim pada tsulatsi mujarrad bersifat sama'i, jadi tidak ditebak */
  function bolehContoh(z, p, i, n) { if (!mujarrad(z)) return true; if (p === 6) return false; if (p === 3) return n - i <= 12 && /^فَعَلَ /.test(N(z)); return true; }
  /* nama satu sel: p = bagian, i = urutan di bagian itu, n = banyak kata di bagian itu, mb = bilangan mashdarnya */
  function nama(p, i, n, mb) {
    if (BAGIAN[p]) { var d = DH14[p === 4 || p === 5 ? i + 6 : i]; return { jenis: BAGIAN[p], ar: d[0], ket: d[1] }; }
    var s = n - i, b = BIL[i % 3];
    if (p === 3 && s > 12) { var t = mb ? +mb[i] : i % 3; b = BIL[Math.min(t, 2)]; return { jenis: 'Mashdar', ar: b[0], ket: t === 3 ? 'jamak taksir' : b[1] }; }
    if (p === 3) { var q = (12 - s) % 6; b = BIL[q % 3]; return { jenis: s > 6 ? 'Isim fa’il' : 'Isim maf’ul', ar: b[0], ket: b[1] + (q > 2 ? ', muannats' : ', mudzakkar') }; }
    if (p === 6) return { jenis: i < 3 ? 'Isim zaman dan makan' : 'Isim alat', ar: b[0], ket: b[1] };
    return { jenis: '', ar: '', ket: '' };
  }
  var alat = { N: N, kerangka: kerangka, isi: isi, pecah: pecah, baca: baca, kunci: kunci, kelas: kelas, nama: nama, bilMashdar: bilMashdar, sandi: sandi, mujarrad: mujarrad, bolehContoh: bolehContoh, DH14: DH14, BAGIAN: BAGIAN, BIL: BIL };
  if (typeof module !== 'undefined' && module.exports) { module.exports = alat; return; }
  G.KAMUS_ALAT = alat;

  /* =================================================================
     Di peramban
     ================================================================= */
  var S = G.SITUS; if (!S) return;
  var doc = document, $ = S.$, $$ = S.$$, tenang = S.tenang, KD = G.KD = G.KD || {};
  var VER = (($('meta[name="situs-versi"]') || {}).content) || '';
  var LA = 'لَا ', PUTUS = 'اأإآدذرزوؤىةء', KODE = ['h', 'r1', 'r2', 'r3', 'r4', 'a', 'ta', 'tr', 'n'];
  var janji = {};
  function muat(n) {
    return janji[n] || (janji[n] = new Promise(function (ok, gagal) {
      var s = doc.createElement('script'); s.src = S.ASET + 'kamus/' + n + '.js?v=' + VER; s.onload = function () { ok(); };
      s.onerror = function () { delete janji[n]; s.remove(); gagal(new Error('gagal memuat ' + n)); }; doc.head.appendChild(s);
    }));
  }
  function el(t, kls, isiT) { var e = doc.createElement(t); if (kls) e.className = kls; if (isiT != null) e.textContent = isiT; return e; }
  function arab(t, w, kls) { var e = el(t, kls, w); e.lang = 'ar'; return e; }
  function lepaskan(w) { return w.indexOf(LA) === 0 ? w.slice(LA.length) : w; }

  /* menyusun garis huruf untuk kata mana pun dari potongan per huruf (dipakai untuk contoh fi'il) */
  function susun(w, kode, akar) {
    var la = w.indexOf(LA) === 0, inti = lepaskan(w), K = kelas(inti, kode, akar), H = [], T = G.KS, li = 0;
    pecah(w).forEach(function (q) { H.push([q[0], q[1], q[0] === ' ' ? -1 : li++]); });
    var g = la ? 2 : 0, warnaDari = function (n, j) { if (j === 1) return 'h'; var k = n < g ? null : K.h[n - g]; return !k ? (j ? 'h' : 'n') : j === 2 ? k[1] || 'ta' : k[0]; };
    var sambung = function (i) { return i > 0 && H[i - 1][2] >= 0 && PUTUS.indexOf(H[i - 1][0]) < 0 && H[i][0] !== 'ء' && H[i][2] >= 0; }, bagi = [], i = 0;
    while (i < H.length) {
      var h = H[i][0], m = H[i][1], kn = sambung(i), z = H[i + 1];
      if (H[i][2] < 0) { bagi.push(null); i++; continue; }
      if (h === 'ل' && z && 'اأإآ'.indexOf(z[0]) >= 0 && !z[1]) { bagi.push([h + z[0] + (kn ? 3 : 0) + m, H[i][2]]); i += 2; continue; }
      var kr = z && PUTUS.indexOf(h) < 0 && z[2] >= 0 && z[0] !== 'ء'; bagi.push([h + (kn && kr ? 2 : kr ? 1 : kn ? 3 : 0) + m, H[i][2]]); i++;
    }
    var x = 0, u = [], lb = {}; for (i in K.lebur) lb[i] = K.lebur[i] + g;
    for (i = bagi.length - 1; i >= 0; i--) {
      if (!bagi[i]) { x += 250; continue; } var q = T[bagi[i][0]]; if (!q) return null;
      for (var n = 1; n < q.length; n += 4) { var hu = bagi[i][1] + (q[n + 3] >> 2); u.push([q[n], x + q[n + 1], q[n + 2], warnaDari(hu, q[n + 3] & 3), hu]); }
      x += q[0];
    }
    return { u: u, lebur: lb };
  }
  function dariData(c) { var u = [], a = c[6], i; for (i = 0; i < a.length; i += 4) u.push([a[i], a[i + 1], a[i + 2], KODE[a[i + 3] % 9], Math.floor(a[i + 3] / 9)]); return { u: u, lebur: c[7] }; }

  /* kata satu sel, untuk fi'il pelajarannya sendiri (c < 0) atau untuk contoh ke-c */
  function kataSel(D, m, c) { var s = D.s[m]; return c < 0 ? s[2] : (s[0] === 5 ? LA : '') + isi(s[5], D.c[c][4]); }
  function banyak(D, p) { return D.s.filter(function (s) { return s[0] === p; }).length; }
  function akarDari(D, c) {
    if (c < 0) return D.r.split('');
    /* huruf illat pada contoh mengikuti pola pelajarannya */
    return D.c[c][4].split('').map(function (h, i) { return h === '-' ? D.r[i] : h; });
  }
  /* pada turunan naqish, huruf illat aslinya bisa wawu atau ya'; untuk contoh, akarnya tidak ditulis bila belum pasti */
  function akarPasti(D, c) { return c < 0 || D.c[c][4].indexOf('-') < 0 || /^فَعَلَ يَفْع[ُِ]لُ/.test(N(D.z)); }

  /* nomor kaidah di belakang setiap langkah, sekaligus tautan ke halaman /kaidah/. Kaidah yang di kitab tidak bernomor disebut dengan namanya. */
  var NAMA_K = { amar: 'amar', afala: 'hamzah af’ala', munasabah: 'kasrah ya’', manqush: 'isim manqush', iwadh: 'ta’ pengganti', ittashala: 'wawu ifta’ala', ikhtara: 'ajwaf mazid' };
  var AWAL = ['bentuk asalnya', 'dari mudhari’-nya', 'asal bentuk mufradnya', 'bentuk mufradnya'];
  function tautKaidah(id) { var a = el('a', '', NAMA_K[id] || id); a.href = S.DASAR + 'kaidah/' + S.IDX + '#' + (NAMA_K[id] ? '' : 'k') + id; return a; }
  function kaidah(daftar) {
    var k = el('small', '', ' (kaidah '); daftar.split(',').forEach(function (id, i, a) { if (i) k.appendChild(doc.createTextNode(i === a.length - 1 ? ' dan ' : ', ')); k.appendChild(tautKaidah(id)); });
    k.appendChild(doc.createTextNode(')')); return k;
  }

  /* ---------- papan kata: gambar huruf dan penjelasannya ---------- */
  function Papan(e) {
    var svg = $('svg', e), aks = null, kunciKini = '', peta = {}, giliran = 0, jeda = 0, diri = this;
    function pasang(D, m, c, dariAkar) {
      var K = [D.id, c].join(), akar = akarDari(D, c), w = kataSel(D, m, c);
      if (K !== kunciKini || !aks) {
        svg.textContent = ''; peta = {}; kunciKini = K;
        var ak = c < 0 ? D.lp.map(function (q, i) { return { g: q[0], w: q[1], c: 'r' + (i + 1) }; }) : akar.map(function (h, i) { var q = G.KS[h + '0']; return { g: q[1], w: q[0], c: 'r' + (i + 1) }; });
        aks = new S.Aksara(svg, [S.dariAkar(ak, 240)], { G: G.KH.G, B: G.KH.B, lentur: true }); dariAkar = true;
      }
      if (peta[m] == null) { var bentuk = c < 0 ? dariData(D.s[m]) : susun(w, D.s[m][4], akar); peta[m] = aks.tambah(bentuk); }
      clearTimeout(jeda); svg.setAttribute('aria-label', w + ', ' + baca(w));
      if (tenang) aks.tampil(peta[m]); else if (dariAkar) { aks.tampil(0); jeda = setTimeout(function () { aks.ke(peta[m], 1150); }, 420); } else aks.ke(peta[m], 820);
    }
    function urai(D, m, c, dh) {
      var s = D.s[m], w = kataSel(D, m, c), nm = nama(s[0], s[1], banyak(D, s[0]), D.mb), t;
      $('.nm-b', e).textContent = nm.jenis; var kh = $('.dh', e); kh.textContent = '';
      (dh || [m]).forEach(function (q, n) { var o = nama(D.s[q][0], D.s[q][1], banyak(D, D.s[q][0]), D.mb), b = el('span', 'dhm'); b.appendChild(arab('span', o.ar)); b.appendChild(el('span', '', o.ket)); kh.appendChild(b); });
      $('.baca-l', e).textContent = baca(w);
      var pasti = akarPasti(D, c); $('.br-akar', e).hidden = !pasti; if (pasti) $('.br-akar dd', e).textContent = akarDari(D, c).join(' '); var wz = s[3] || (c < 0 ? '' : s[2]); $('.br-wazan', e).hidden = !wz; $('.br-wazan dd', e).textContent = wz;
      var pr = $('.proses', e), ol = $('ol', pr), L = s[8] || [], j = $('.jd-p', pr); ol.textContent = ''; pr.hidden = !L.length && !s[9];
      j.textContent = ''; if (L.length) { if (c < 0) j.textContent = 'Asal-usulnya'; else { j.appendChild(doc.createTextNode('Prosesnya sama seperti ')); j.appendChild(arab('span', s[2])); } } else { j.textContent = s[9] === 14 ? 'Huruf kembarnya tetap terpisah, karena yang kedua sukun' : 'Tidak ada huruf yang berubah.'; if (s[9] === 14) { j.appendChild(kaidah('14')); j.appendChild(doc.createTextNode('.')); } }
      var akhir = L.filter(function (q) { return q[3] !== 4; }).length - 1; /* 4 = bentuk lain yang juga boleh, ditulis sesudah hasilnya */
      L.forEach(function (q, n) {
        var li = el('li', q[3] === 4 ? 'juga' : n === akhir ? 'akhir' : ''); li.appendChild(arab('b', q[0]));
        t = el('span', '', n ? D.al[q[1]] || '' : AWAL[q[3] || 0]); if (q[2]) t.appendChild(kaidah(q[2])); li.appendChild(t); ol.appendChild(li);
      });
      e.classList.toggle('ada-proses', L.length > 1);
    }
    /* o = { id, m, c, dh, akar: mulai dari huruf akarnya } */
    this.tampil = function (o) {
      var no = ++giliran, c = o.c == null ? -1 : o.c, perlu = [muat('huruf'), muat(o.id)]; if (c >= 0) perlu.push(muat('suku'));
      return Promise.all(perlu).then(function () { if (no !== giliran) return null; var D = KD[o.id]; e.classList.remove('tulisan'); urai(D, o.m, c, o.dh); pasang(D, o.m, c, o.akar); diri.kini = o; return D; });
    };
    /* kata tanpa penandaan huruf: mashdar contoh dan fi'il berhamzah, ditulis apa adanya dari kitab */
    this.tulis = function (o) {
      giliran++; clearTimeout(jeda); diri.kini = null; e.classList.add('tulisan'); $('.teks-w', e).textContent = o.w; $('.nm-b', e).textContent = o.jenis; $('.dh', e).textContent = o.ket || ''; $('.baca-l', e).textContent = baca(o.w);
      $('.br-akar', e).hidden = $('.br-wazan', e).hidden = $('.proses', e).hidden = true;
    };
    $('.gambar', e).addEventListener('click', function () { if (!aks || tenang || !diri.kini) return; clearTimeout(jeda); var m = peta[diri.kini.m]; aks.ke(aks.kini === 0 ? m : 0, 1000); });
  }

  /* =================================================================
     Halaman satu fi'il
     ================================================================= */
  var hal = $('.tashrif-h[data-id]');
  if (hal) (function () {
    var id = hal.dataset.id, papan = new Papan($('.papan-t', hal)), sel = $$('button[data-s]', hal), chip = $$('.pilih-f button', hal), contoh = -1, kini = 0, D = null;
    var lat = $('.ke-latihan', hal), jd = $('h1 [lang=ar]', hal), art = $('.arti-t', hal), jdAsli = jd.textContent, artAsli = art.textContent, msd = $('.msd-c', hal), tb = $('.buka-p', hal);
    function alamat() { try { var f = contoh >= 0 ? '?f=' + encodeURIComponent(kerangka(D.c[contoh][0])) : ''; history.replaceState(null, '', location.pathname + f + (kini ? '#s' + kini : '')); } catch (e) {} }
    function pilih(m, opsi) {
      opsi = opsi || {}; kini = m; sel.forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.s === m); });
      papan.tampil({ id: id, m: m, c: contoh, akar: opsi.akar }).then(function (d) { if (!d) return; D = d; if (!opsi.diam) alamat(); }, function () { hal.classList.add('gagal'); });
    }
    function nomorC(b) { return b.dataset.c == null ? -1 : +b.dataset.c; }
    function pakai(c) {
      contoh = c; chip.forEach(function (b) { b.setAttribute('aria-pressed', nomorC(b) === c); });
      sel.forEach(function (b) { $('[lang=ar]', b).textContent = kataSel(D, +b.dataset.s, c); });
      hal.classList.toggle('pakai-contoh', c >= 0); var q = c < 0 ? null : D.c[c];
      jd.textContent = q ? q[0] + ' ' + kataSel(D, D.s.findIndex(function (s) { return s[0] === 2; }), c) : jdAsli; art.textContent = q ? q[3] : artAsli;
      if (lat) lat.href = lat.href.split('?')[0] + '?f=' + id + (q ? '.' + sandi(D.c)[c] : '');
      if (msd) { msd.hidden = !q || !q[2]; $('[lang=ar]', msd).textContent = q ? q[2] : ''; }
    }
    sel.forEach(function (b) { b.addEventListener('click', function () { pilih(+b.dataset.s); }); });
    chip.forEach(function (b) { b.addEventListener('click', function () { muat(id).then(function () { D = KD[id]; pakai(nomorC(b)); pilih(0, { akar: true }); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: tenang ? 'auto' : 'smooth' }); }); }); });
    if (tb) tb.addEventListener('click', function () { var b = hal.classList.toggle('proses-buka'); tb.setAttribute('aria-expanded', b); tb.textContent = b ? 'Tutup' : 'Rincian'; });
    muat(id).then(function () {
      D = KD[id]; var f = null, m = +((/^#s(\d+)$/.exec(location.hash) || [])[1] || 0); try { f = new URLSearchParams(location.search).get('f'); } catch (e) {}
      if (f) for (var i = 0; i < D.c.length; i++) if (D.c[i][4] && kerangka(D.c[i][0]) === kerangka(f)) { pakai(i); break; }
      if (!D.s[m]) m = 0; pilih(m, { akar: true, diam: true });
      if (m) { var b = sel.filter(function (x) { return +x.dataset.s === m; }).pop(); if (b) b.scrollIntoView({ block: 'center' }); }
    }, function () { hal.classList.add('gagal'); });
  })();

  /* =================================================================
     Pencarian
     ================================================================= */
  var SEL = null, KI = null, URUT = { 1: 0, 2: 1, 4: 2, 5: 3, 3: 4, 6: 5, 7: 6, 8: 7 };
  function siapkan() {
    if (SEL) return; KI = G.KI; SEL = [];
    KI.d.forEach(function (d, di) {
      var m = 0; d.t.forEach(function (b) {
        var p = b[0], a = b[1].split(','), n = a.length; a.forEach(function (t, i) {
          var w = isi(t, d.r), k = kerangka(w), kt = kerangka(t), o = { d: di, m: m, v: d.v && d.v.indexOf(m) >= 0 ? 1 : 0, p: p, i: i, n: n, w: p === 5 ? LA + w : w, k: k, t: t, kt: kt, bc: bolehContoh(d.z, p, i, n) };
          if (/ًا$/.test(N(w))) o.k2 = k.slice(0, -1); /* alif tanwin boleh tidak diketik */
          if (/ًا$/.test(N(t))) o.kt2 = kt.slice(0, -1);
          var g = /([34])([نت])/.exec(kt); if (g) o.kt3 = [kt.replace(g[0], g[1]), +g[1], g[2]]; /* huruf akhir nun atau ta' yang diidghamkan: sakanna, tsabattu */
          SEL.push(o); m++;
        });
      });
    });
  }
  /* harakat yang diketik harus ada di katanya */
  function harakatCocok(q, w) {
    var a = pecah(q).filter(function (x) { return x[0] !== ' '; }), b = pecah(lepaskan(w)); if (!a.some(function (x) { return x[1]; })) return true; if (a.length !== b.length) return false;
    return a.every(function (x, i) { return x[1].split('').every(function (h) { return b[i][1].indexOf(h) >= 0 || (h === SU && !b[i][1]); }); });
  }
  function pas(pola, kq, baru) { if (pola.length !== kq.length) return false; for (var i = 0; i < pola.length; i++) { var h = pola[i], b = h >= '1' && h <= '4' ? kerangka(baru[h - 1]) : h; if (b !== kq[i]) return false; } return true; }
  function longgar(pola, kq) { if (!pola || pola.length !== kq.length) return false; for (var i = 0; i < pola.length; i++) if (!(pola[i] >= '1' && pola[i] <= '4') && pola[i] !== kq[i]) return false; return true; }
  /* semua bentuk yang kerangkanya sama dengan kq */
  function temukan(kq) {
    var o = []; if (!kq) return o;
    SEL.forEach(function (s) { if (s.k === kq || s.k2 === kq || (s.p === 5 && 'لا' + s.k === kq)) o.push({ d: s.d, m: s.m, c: -1, w: s.w, s: s }); });
    SEL.forEach(function (s) {
      if (!s.bc) return; var ks = [s.kt, s.kt2].filter(function (x) { return longgar(x, kq); }), g3 = s.kt3 && longgar(s.kt3[0], kq) ? s.kt3 : null, kn = s.p === 5 && kq.slice(0, 2) === 'لا' && longgar(s.kt, kq.slice(2)) ? s.kt : null; if (!ks.length && !g3 && !kn) return;
      KI.d[s.d].c.forEach(function (x, c) {
        if (!x[4] || x[0] === KI.d[s.d].m) return;
        if (ks.some(function (y) { return pas(y, kq, x[4]); }) || (kn && pas(kn, kq.slice(2), x[4])) || (g3 && x[4][g3[1] - 1] === g3[2] && pas(g3[0], kq, x[4]))) o.push({ d: s.d, m: s.m, c: c, w: (s.p === 5 ? LA : '') + isi(s.t, x[4]), s: s });
      });
    });
    /* fi'il berhamzah tidak kita tashrifkan sendiri: hanya madhi dan mudhari' yang tertulis di kitab */
    KI.d.forEach(function (d, di) { d.c.forEach(function (x, c) { if (!x[4]) [x[0], x[1]].forEach(function (w, i) { if (w && kerangka(w) === kq) o.push({ d: di, m: 0, c: -2, lihat: c, w: w, s: { p: i + 1, i: 0, n: 14 } }); }); }); });
    /* mashdar contoh ditulis apa adanya dari kitab */
    KI.d.forEach(function (d, di) { d.c.forEach(function (x, c) { if (x[2] && x[0] !== d.m) x[2].split(' ').forEach(function (w) { var k = kerangka(w); if (k === kq || (/ًا$/.test(N(w)) && k.slice(0, -1) === kq)) o.push({ d: di, m: 0, c: c, w: w, msd: true, s: { p: 3, i: 0, n: 13 } }); }); }); });
    return o;
  }
  /* kalau hamzahnya ditulis, dahulukan kata yang hamzahnya sama: sa-ala bukan saala */
  function hurufSama(q, w) { var a = N(q).replace(/[^\u0621-\u064a]/g, ''), b = N(lepaskan(w)).replace(/[^\u0621-\u064a]/g, ''); return !/[أإؤئء]/.test(a) || a === b || a === b.replace(/ا$/, ''); }
  /* bentuk yang tulisannya persis sama pada fi'il yang sama dijadikan satu, dengan beberapa dhamir, selama wazannya juga sama */
  function kelompokkan(o, q) {
    var g = [], pt = {}; o.forEach(function (x) { var k = [x.d, x.c, x.lihat, x.s.p, x.s.v || 0, N(x.w)].join(); if (pt[k] != null) { g[pt[k]].dh.push(x.m); return; } pt[k] = g.length; x.dh = [x.m]; g.push(x); });
    g.forEach(function (x) { x.hr = harakatCocok(q, x.w); x.nilai = (x.hr ? 0 : 100) + (hurufSama(q, x.w) ? 0 : 40) + (x.c === -1 ? 0 : 20) + (KI.d[x.d].k === 7 && x.c === -1 ? 30 : 0) + URUT[x.s.p]; });
    return g.map(function (x, i) { return [x, i]; }).sort(function (a, b) { return a[0].nilai - b[0].nilai || a[1] - b[1]; }).map(function (x) { return x[0]; });
  }
  var DEPAN = ['', 'و', 'ف'], KATA_D = ['', 'ال', 'ب', 'ك', 'ل', 'س', 'بال', 'كال', 'لل'], AKHIR = ['', 'ه', 'ها', 'هما', 'هم', 'هن', 'ك', 'كما', 'كم', 'كن', 'ني', 'نا', 'ي'];
  function denganImbuhan(kq) {
    var coba = []; DEPAN.forEach(function (a) { KATA_D.forEach(function (b) { AKHIR.forEach(function (z) {
      var d = a + b, n = d.length + z.length; if (!n || kq.length - n < 2 || kq.indexOf(d) !== 0 || (z && kq.slice(-z.length) !== z)) return; if (/ل$/.test(b) && z) return; /* ber-al tidak bersambung dhamir */
      var inti = kq.slice(d.length, kq.length - z.length); if (b === 'س' && 'ايتن'.indexOf(inti[0]) < 0) return; coba.push({ n: n + (b === 'ك' || b === 'ب' ? .5 : 0), d: [a, b].filter(Boolean), z: z, inti: inti });
    }); }); });
    coba.sort(function (x, y) { return x.n - y.n; });
    for (var i = 0; i < coba.length; i++) {
      var c = coba[i], v = [c.inti]; if (c.z) { if (/و$/.test(c.inti)) v.push(c.inti + 'ا'); if (/ت$/.test(c.inti)) v.push(c.inti.slice(0, -1) + 'ه'); if (/ا$/.test(c.inti)) v.push(c.inti.slice(0, -1) + 'ي'); }
      for (var j = 0; j < v.length; j++) { var o = temukan(v[j]).filter(function (x) { var isim = x.s.p === 3 || x.s.p === 6; return /ال$|لل$|^ب|^ك/.test(c.d.slice(-1)[0] || '') ? isim : c.d.slice(-1)[0] === 'س' ? x.s.p === 2 || x.s.p === 8 : true; }); if (o.length) return { o: o, d: c.d, z: c.z, inti: v[j] }; }
    }
    return null;
  }
  /* pencarian dengan huruf Latin: artinya, atau bacaannya */
  function cariArti(q) {
    var r = new RegExp('(^|[^a-z])' + q.toLowerCase().trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'), o = [];
    KI.d.forEach(function (d, di) { var s = d.c.filter(function (x) { return x[0] === d.m; })[0]; if (d.k > 7 && (r.test(d.a) || (s && r.test(s[3])))) o.push({ d: di, m: 0, c: -1, w: d.m, dh: [0], s: { p: 1, i: 0, n: 14 }, arti: d.a }); });
    KI.d.forEach(function (d, di) { d.c.forEach(function (x, c) { if (r.test(x[3]) && !(d.k > 7 && x[0] === d.m) && !o.some(function (y) { return N(y.w) === N(x[0]); })) o.push({ d: di, m: 0, c: x[4] ? c : -2, lihat: c, w: x[0], dh: [0], s: { p: 1, i: 0, n: 14 }, arti: x[3] }); }); });
    return o;
  }
  function cariBacaan(q) {
    var kq = kunci(q), o = [], kons = function (s) { return s.replace(/[aiu]/g, ''); }; if (kq.length < 2) return { p: o, a: [] }; var a = [], sama = function (l) { return l === kq || l.replace(/[aiu]n?$/, '') === kq; };
    SEL.forEach(function (s) { if (s.l == null) s.l = kunci(baca(s.w)); if (sama(s.l)) o.push({ d: s.d, m: s.m, c: -1, w: s.w, s: s }); else if (kq.length > 2 && s.l.indexOf(kq) === 0 && a.length < 40) a.push({ d: s.d, m: s.m, c: -1, w: s.w, s: s }); });
    var kk = kons(kq); KI.d.forEach(function (d, di) { d.c.forEach(function (x, c) {
      if (!x[4] || x[0] === d.m) return; var n = 0, akar = x[4].replace(/-/g, '').split('').map(function (h) { return kons(kunci(HL[h] || '')); }).filter(Boolean); for (var i = 0; i < kk.length && n < akar.length; i++) if (kk[i] === akar[n]) { n++; if (akar[n] === akar[n - 1]) n++; } if (n < akar.length) return;
      (d.isi = d.isi || SEL.filter(function (s) { return s.d === di && s.bc; })).forEach(function (s) { var w = (s.p === 5 ? LA : '') + isi(s.t, x[4]); if (sama(kunci(baca(w)))) o.push({ d: di, m: s.m, c: c, w: w, s: s }); });
    }); });
    return { p: o, a: a };
  }
  /* kata yang belum ada: tebak bentuknya dari 22 wazan, tanpa menebak artinya */
  function tebak(kq) {
    var b = null; if (kq.length < 3) return null;
    SEL.forEach(function (s) {
      if (KI.d[s.d].k !== 7 || s.d > 18 || s.p > 4 || s.p === 3 || !longgar(s.kt, kq)) return; var r = {}, ok = true, tetap = 0; for (var i = 0; i < s.kt.length; i++) { var h = s.kt[i]; if (h >= '1' && h <= '4') { if ((r[h] && r[h] !== kq[i]) || 'اوي'.indexOf(kq[i]) >= 0) ok = false; r[h] = kq[i]; } else tetap++; }
      if (ok && r[1] && r[2] && r[3] && (!b || tetap > b.tetap)) b = { s: s, akar: [r[1], r[2], r[3], r[4]].filter(Boolean), tetap: tetap };
    });
    return b;
  }
  function cari(q) {
    siapkan(); q = q.trim(); var h = { q: q, utama: [], lain: [], imbuhan: null, tebak: null, awal: false }, kq = kerangka(q).replace(/[1-4]/g, '');
    if (kq) {
      var o = kelompokkan(temukan(kq), q); if (!o.length && /وا$/.test(kq)) o = kelompokkan(temukan(kq.slice(0, -1)), q); if (!o.length) { var im = denganImbuhan(kq); if (im) { h.imbuhan = im; o = kelompokkan(im.o, ''); } }
      h.utama = o.slice(0, 14);
      if (!o.length) { var mulai = [], lihat = {}; if (kq.length > 1) SEL.forEach(function (s) { if (mulai.length < 12 && s.k.indexOf(kq) === 0 && KI.d[s.d].k > 7 && !lihat[s.w]) { lihat[s.w] = 1; mulai.push({ d: s.d, m: s.m, c: -1, w: s.w, s: s, dh: [s.m] }); } }); h.utama = mulai; h.awal = mulai.length > 0; if (!mulai.length) h.tebak = tebak(kq) || (/^[وف]/.test(kq) ? tebak(kq.slice(1)) : null); }
    } else if (/[a-z]/i.test(q)) {
      var b = cariBacaan(q), p = kelompokkan(b.p, ''), ar = cariArti(q); h.utama = p.concat(ar).slice(0, 24); if (!h.utama.length && b.a.length) { h.utama = kelompokkan(b.a, '').slice(0, 12); h.awal = true; }
    }
    return h;
  }
  G.KAMUS = { cari: cari, siapkan: siapkan, muat: muat, susun: susun, tautKaidah: tautKaidah, NAMA_K: NAMA_K };

  /* ---------- halaman /kamus/ ---------- */
  var hk = $('.kamus');
  if (hk) (function () {
    var papan = new Papan($('.papan-t', hk)), inp = $('input', hk), form = $('form', hk), lain = $('.lain', hk), ol = $('ol', lain), jl = $('h2', lain), info = $('.info-k', hk), asal = $('.dari', hk), ketik = $('.papan-ketik', hk), tk = $('.huruf-t', hk), jeda = 0, H = null, CONTOH = 'يقلن', terakhir = null;
    function ket(x) { var n = nama(x.s.p, x.s.i, x.s.n), dh = x.dh.map(function (m) { var s = SEL.filter(function (y) { return y.d === x.d && y.m === m; })[0]; return s ? nama(s.p, s.i, s.n, KI.d[x.d].b).ar : ''; }); return { jenis: n.jenis, dh: x.msd ? [] : dh.filter(function (a, i) { return a && dh.indexOf(a) === i; }) }; }
    function artiDari(x) { var d = KI.d[x.d]; return x.c === -1 ? d.a : d.c[x.c === -2 ? x.lihat : x.c][3]; }
    function madhiDari(x) { var d = KI.d[x.d]; return x.c === -1 ? d.m : d.c[x.c === -2 ? x.lihat : x.c][0]; }
    function tautan(x) { var d = KI.d[x.d]; return S.DASAR + 'kamus/' + d.i + '/' + S.IDX + (x.c >= 0 ? '?f=' + encodeURIComponent(kerangka(d.c[x.c][0])) : '') + (x.m && !x.msd ? '#s' + x.m : ''); }
    function buka(x, dariAkar) {
      var d = KI.d[x.d], md = madhiDari(x); asal.textContent = '';
      var p = el('p'); p.appendChild(doc.createTextNode(d.k === 7 && x.c === -1 ? 'Wazan ' : 'Dari ')); p.appendChild(arab('span', md)); if (!(d.k === 7 && x.c === -1)) p.appendChild(doc.createTextNode(' “' + artiDari(x) + '”')); asal.appendChild(p);
      var a = el('a', 'tombol'); a.href = tautan(x); a.appendChild(doc.createTextNode('Lihat semua bentuknya')); asal.appendChild(a);
      if (x.c >= 0 || x.c === -2) asal.appendChild(el('p', 'cat', x.c === -2 ? 'Contoh fi’il dari Kitab at-Tashrif jilid ' + (d.k - 6) + ', pelajaran ' + d.n + '.' : 'Contoh fi’il di pelajaran ini. Bentuknya mengikuti pola ' + (d.k === 7 ? 'wazannya.' : 'fi’il utamanya.')));
      if (x.c === -2) { var v = d.c[x.lihat]; papan.tulis({ w: x.w, jenis: 'Fi’il madhi', ket: [v[1], v[2]].filter(Boolean).join('، ') }); a.textContent = 'Lihat pola tashrifnya'; }
      else if (x.msd) papan.tulis({ w: x.w, jenis: 'Mashdar' });
      else papan.tampil({ id: d.i, m: x.m, c: x.c, dh: x.dh, akar: dariAkar }).catch(function () { info.textContent = 'Data kamus belum terambil. Periksa sambungan internet, lalu coba lagi.'; });
    }
    function daftar(h) {
      ol.textContent = ''; var b = h.utama; lain.hidden = b.length < 2 && !h.awal; jl.textContent = h.awal ? 'Mungkin yang dimaksud' : 'Yang cocok';
      b.forEach(function (x, i) {
        var li = el('li'), t = el('button'), k = ket(x); t.type = 'button'; t.setAttribute('aria-pressed', i === 0); t.appendChild(arab('b', x.w));
        var u = el('span', 'u'); u.appendChild(el('span', '', k.jenis)); if (k.dh.length) u.appendChild(arab('span', k.dh.join('، '))); t.appendChild(u);
        var z = el('span', 'z'); if (KI.d[x.d].k === 7 && x.c === -1) z.textContent = 'Wazan bab ' + KI.d[x.d].n; else { z.appendChild(arab('span', madhiDari(x))); z.appendChild(doc.createTextNode(' ' + artiDari(x))); } t.appendChild(z);
        t.addEventListener('click', function () { $$('button', ol).forEach(function (q) { q.setAttribute('aria-pressed', q === t); }); buka(x, true); if (innerWidth < 832) $('.papan-t', hk).scrollIntoView({ block: 'start', behavior: tenang ? 'auto' : 'smooth' }); }); li.appendChild(t); ol.appendChild(li);
      });
    }
    function jalan(q, contohSaja) {
      q = q.trim(); if (q === terakhir) return; terakhir = q; muat('indeks').then(function () {
        if (terakhir !== q) return; var h = H = cari(q); info.textContent = ''; hk.classList.toggle('kosong-k', !h.utama.length);
        if (h.imbuhan) { var im = h.imbuhan; info.appendChild(doc.createTextNode('Kata ini terdiri dari ')); im.d.concat([h.utama[0].w]).concat(im.z ? [im.z] : []).forEach(function (w, i) { if (i) info.appendChild(doc.createTextNode(' + ')); info.appendChild(arab('span', w)); }); }
        else if (h.awal) info.textContent = 'Tulisan itu belum ada di kamus. Yang berawalan sama:';
        else if (!h.utama.length && h.tebak) { var n = nama(h.tebak.s.p, h.tebak.s.i, h.tebak.s.n); info.textContent = 'Kata ini belum ada di kamus. Bentuknya mirip ' + n.jenis.toLowerCase() + (n.ket ? ' untuk ' + n.ket : '') + ', dengan huruf akar '; info.appendChild(arab('span', h.tebak.akar.join(' '))); info.appendChild(doc.createTextNode('.')); }
        else if (!h.utama.length) info.textContent = 'Kata ini belum ada. Kamus ini memuat fi’il dari Kitab at-Tashrif, belum semua kata Arab.';
        else if (contohSaja) info.textContent = 'Contoh pencarian:';
        daftar(h); if (h.utama.length) buka(h.utama[0], true);
        if (!contohSaja) try { history.replaceState(null, '', location.pathname + (q ? '?q=' + encodeURIComponent(q) : '')); } catch (e) {}
      }, function () { terakhir = null; info.textContent = 'Kamusnya belum terambil. Periksa sambungan internet, lalu coba lagi.'; });
    }
    function baru() { clearTimeout(jeda); var q = inp.value; if (!q.trim()) { jeda = setTimeout(function () { try { history.replaceState(null, '', location.pathname); } catch (e) {} jalan(CONTOH, true); }, 250); return; } jeda = setTimeout(function () { jalan(q); }, 260); }
    inp.addEventListener('input', baru); form.addEventListener('submit', function (e) { e.preventDefault(); clearTimeout(jeda); if (inp.value.trim()) { jalan(inp.value); if (innerWidth < 832) inp.blur(); } });
    $$('.coba a', hk).forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); inp.value = a.textContent; jalan(a.textContent); }); });
    /* papan huruf Arab untuk perangkat tanpa papan ketik Arab */
    tk.addEventListener('click', function () { ketik.hidden = !ketik.hidden; tk.setAttribute('aria-expanded', !ketik.hidden); });
    ketik.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return; var a = inp.selectionStart, z = inp.selectionEnd, v = inp.value; if (a == null) a = z = v.length;
      if (b.dataset.t === 'hapus') { if (a === z && a > 0) a--; inp.value = v.slice(0, a) + v.slice(z); } else if (b.dataset.t === 'kosong') { inp.value = ''; a = 0; } else { inp.value = v.slice(0, a) + b.textContent + v.slice(z); a++; }
      try { inp.setSelectionRange(a, a); } catch (g) {} baru();
    });
    var q0 = ''; try { q0 = new URLSearchParams(location.search).get('q') || ''; } catch (e) {} if (q0) { inp.value = q0; jalan(q0); } else jalan(CONTOH, true);
    if (matchMedia('(hover:hover) and (min-width:52rem)').matches) inp.focus({ preventScroll: true });
  })();
})(typeof window !== 'undefined' ? window : this);
