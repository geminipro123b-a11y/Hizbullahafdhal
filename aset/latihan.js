/* Lembar latihan: /latihan/. Bagian pertama (menyusun lembar dan kuncinya) juga dipakai oleh bangun.js dan uji-latihan.js. */
(function (G) {
  'use strict';
  var node = typeof module !== 'undefined' && module.exports, A = node ? require('./kamus.js') : G.KAMUS_ALAT, LA = 'لَا ';
  if (!A) return;

  /* ---------- istilah ---------- */
  /* kode bagian: angka = nomor bagian fi'il, f isim fa'il, u isim maf'ul, m mashdar, z zaman dan makan, a alat */
  var BAGIAN = [
    ['1', 'Fi’il madhi', 'الْفِعْلُ الْمَاضِي الْمَعْرُوفُ'], ['2', 'Fi’il mudhari’', 'الْفِعْلُ الْمُضَارِعُ الْمَعْرُوفُ'], ['4', 'Fi’il amar', 'فِعْلُ الْأَمْرِ'], ['5', 'Fi’il nahi', 'فِعْلُ النَّهْيِ'],
    ['7', 'Madhi majhul', 'الْفِعْلُ الْمَاضِي الْمَجْهُولُ'], ['8', 'Mudhari’ majhul', 'الْفِعْلُ الْمُضَارِعُ الْمَجْهُولُ'], ['f', 'Isim fa’il', 'اِسْمُ الْفَاعِلِ'], ['u', 'Isim maf’ul', 'اِسْمُ الْمَفْعُولِ'],
    ['m', 'Mashdar', 'الْمَصْدَرُ'], ['z', 'Isim zaman dan makan', 'اِسْمُ الزَّمَانِ وَالْمَكَانِ'], ['a', 'Isim alat', 'اِسْمُ الْآلَةِ']
  ];
  var NB = {}, KB = BAGIAN.map(function (b) { NB[b[0]] = b; return b[0]; });
  var POKOK = [['1', 'الْمَاضِي'], ['2', 'الْمُضَارِعُ'], ['m', 'الْمَصْدَرُ'], ['f', 'اِسْمُ الْفَاعِلِ'], ['u', 'اِسْمُ الْمَفْعُولِ'], ['4', 'الْأَمْرُ'], ['5', 'النَّهْيُ'], ['z', 'اِسْمُ الزَّمَانِ'], ['k', 'اِسْمُ الْمَكَانِ'], ['a', 'اِسْمُ الْآلَةِ'], ['7', 'الْمَاضِي الْمَجْهُولُ'], ['8', 'الْمُضَارِعُ الْمَجْهُولُ']];
  var ORANG = ['الْغَائِبُ', 'الْغَائِبَةُ', 'الْمُخَاطَبُ', 'الْمُخَاطَبَةُ', 'الْمُتَكَلِّمُ'], KELAMIN = ['الْمُذَكَّرُ', 'الْمُؤَنَّثُ'];
  var UKURAN = { a4: [210, 297], f4: [215, 330] };

  /* ---------- mengambil bentuk satu fi'il ---------- */
  function sandi(d) { return d.sd || (d.sd = A.sandi(d.c)); }
  function pelajaran(KI, id) { for (var i = 0; i < KI.d.length; i++) if (KI.d[i].i === id) return KI.d[i]; return null; }
  function contohUtama(d) { return /pola (\S+)/.test(d.a) ? A.N(RegExp.$1) : ''; }
  /* semua fi'il di satu pelajaran yang bisa ditashrifkan. Kelas 7 didahului contohnya, wazannya di akhir. */
  function fiilDi(d) {
    var o = [], u = contohUtama(d), awal = null; d.c.forEach(function (x, i) { var k = d.i + '.' + sandi(d)[i]; if (!x[4] || A.N(x[0]) === A.N(d.m)) return; if (A.N(x[0]) === u) awal = k; else o.push(k); });
    return d.k === 7 ? [awal].concat(o, d.i) : [d.i].concat(o);
  }
  function kecil(t) { return t ? t.charAt(0).toLowerCase() + t.slice(1) : ''; }
  /* kode = 'qala' (fi'il pelajarannya) atau 'qala.zaara' (contoh di pelajaran itu) */
  function fiil(KI, kode) {
    var q = String(kode).split('.'), d = pelajaran(KI, q[0]), c = -1; if (!d) return null;
    if (q.length > 1) { c = sandi(d).indexOf(q[1]); if (c < 0 || !d.c[c][4]) return null; }
    var x = c < 0 ? null : d.c[c], akar = x ? x[4] : d.r, bab = !x && d.k === 7;
    function ambil(p) { var t = d.t.filter(function (b) { return b[0] === p; })[0][1].split(','); return t.map(function (s, n) { return x && !A.bolehContoh(d.z, p, n, t.length) ? null : (p === 5 ? LA : '') + A.isi(s, akar); }); }
    var isim = ambil(3), n = isim.length, za = ambil(6), s = { 1: ambil(1), 2: ambil(2), 4: ambil(4), 5: ambil(5), 7: ambil(7), 8: ambil(8), f: isim.slice(n - 12, n - 6), u: isim.slice(n - 6), z: za.slice(0, 3), a: za.slice(3, 6), m: [] };
    /* mashdar: satu baris untuk setiap mashdar, dan jamak taksir ikut di kotak jamaknya */
    if (x && A.mujarrad(d.z)) s.m = (x[2] || '').split(' ').filter(Boolean).map(function (w) { return [[w], null, null]; });
    else isim.slice(0, n - 12).forEach(function (w, j) { var b = +d.b[j], r = s.m[s.m.length - 1]; if (b === 0 || !r) s.m.push([b ? null : [w], b === 1 ? [w] : null, b > 1 ? [w] : null]); else if (b === 1) r[1] = [w]; else r[2] = (r[2] || []).concat(w); });
    var pasti = bab ? null : !x ? d.r : x[4].indexOf('-') < 0 ? x[4] : /^فَعَلَ يَفْع[ُِ]لُ/.test(A.N(d.z)) ? x[4].split('').map(function (h, j) { return h === '-' ? d.r[j] : h; }).join('') : null;
    return { kode: kode, d: d, bab: bab, sel: s, m: s[1][0], m2: s[2][0], arti: bab ? 'wazan bab ' + d.n : kecil(x ? x[3] : d.a), akar: pasti ? pasti.split('').join(' ') : '', lat: A.baca(s[1][0] + ' ' + s[2][0]) };
  }
  function ada(f, k) { return k === 'm' ? f.sel.m.length > 0 : f.sel[k].some(Boolean); }
  function sumber(d) { return 'Kitab at-Tashrif jilid ' + (d.k - 6) + (d.h ? ', hlm. ' + d.h : ', pelajaran ' + d.n); }
  function dhamir(k, i) { return A.DH14[k === '4' || k === '5' ? i + 6 : i][0]; }

  /* satu bagian menjadi tabel: baris berisi tiga kotak (mufrad, mutsanna, jamak). null = bentuknya memang tidak ada. */
  function tabel(f, k) {
    var s = f.sel[k], b = [], i; if (!ada(f, k)) return null;
    var kt = function (j, d) { return s[j] ? { w: [s[j]], d: d } : null; };
    if ('1278'.indexOf(k) >= 0) { for (i = 0; i < 4; i++) b.push({ lb: ORANG[i], s: [0, 1, 2].map(function (q) { return kt(i * 3 + q, dhamir(k, i * 3 + q)); }) }); b.push({ lb: ORANG[4], s: [kt(12, dhamir(k, 12)), null, kt(13, dhamir(k, 13))] }); }
    else if (k === '4' || k === '5') for (i = 0; i < 2; i++) b.push({ lb: ORANG[i + 2], s: [0, 1, 2].map(function (q) { return kt(i * 3 + q, dhamir(k, i * 3 + q)); }) });
    else if (k === 'f' || k === 'u') for (i = 0; i < 2; i++) b.push({ lb: KELAMIN[i], s: [0, 1, 2].map(function (q) { return kt(i * 3 + q); }) });
    else if (k === 'm') s.forEach(function (r, n) { b.push({ lb: n ? '' : NB.m[2], rs: s.length, s: r.map(function (w) { return w ? { w: w } : null; }) }); });
    else b.push({ lb: k === 'z' ? 'الزَّمَانُ وَالْمَكَانُ' : 'الْآلَةُ', s: [0, 1, 2].map(function (q) { return kt(q); }) });
    return { k: k, nama: NB[k][1], ar: NB[k][2], b: b };
  }

  /* ---------- acak yang selalu sama untuk benih yang sama ---------- */
  function cincang(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function acak(benih) { var a = benih >>> 0; return function () { a = (a + 0x6D2B79F5) >>> 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function kocok(a, r) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fpb(a, b) { return b ? fpb(b, a % b) : a; }

  /* ---------- pilihan: dari alamat, dan kembali ke alamat ---------- */
  var AWAL = { j: 'tabel', f: ['qala'], r: 'satu', dari: 'farra', sampai: 'rawa', x: 0, b: '1245', t: 0, n: 10, m: 'ab', pk: 1, s: 1, c: 'dua', uk: 'a4' };
  function pilihan(d, j) { var s = fiilDi(d); return j === 'tabel' ? s.slice(0, 1) : j === 'pokok' ? s.slice(0, 5) : d.k === 7 ? s.slice(0, -1) : s; }
  function salinan(o) { var h = {}; for (var k in o) h[k] = o[k]; return h; }
  function baca(KI, q) {
    var p = new URLSearchParams(q), s = salinan(AWAL), g = function (k, r) { var v = p.get(k); return v != null && r.test(v) ? v : null; }, v;
    s.j = g('j', /^(tabel|pokok|soal)$/) || AWAL.j;
    v = (p.get('f') || '').split(',').filter(function (k, i, a) { return k && a.indexOf(k) === i && fiil(KI, k); }).slice(0, 60); s.f = v.length ? (s.j === 'tabel' ? v.slice(0, 1) : v) : pilihan(pelajaran(KI, AWAL.f[0]), s.j);
    var a = pelajaran(KI, p.get('dari')), z = pelajaran(KI, p.get('sampai')); if (a && z && a.k === z.k && s.j !== 'tabel') { s.r = 'rentang'; s.dari = (a.n <= z.n ? a : z).i; s.sampai = (a.n <= z.n ? z : a).i; }
    s.x = g('x', /^1$/) ? 1 : 0; v = g('b', /^[124578fumza]+$/); if (v) s.b = KB.filter(function (k) { return v.indexOf(k) >= 0; }).join('');
    s.t = +(g('t', /^[0-3]$/) || 0); s.n = +(g('n', /^(5|10|15|20)$/) || 10); s.m = g('m', /^(a|b)$/) || 'ab'; s.pk = +(g('pk', /^[1-4]$/) || 1); s.s = +(g('s', /^\d{1,4}$/) || 1); s.c = g('c', /^(lembar|kunci)$/) || 'dua'; s.uk = g('uk', /^f4$/) || 'a4';
    return s;
  }
  function alamat(s) {
    var o = [], t = function (k, v) { if (v !== AWAL[k]) o.push(k + '=' + v); };
    t('j', s.j); if (s.j !== 'tabel' && s.r === 'rentang') { o.push('dari=' + s.dari, 'sampai=' + s.sampai); if (s.j === 'soal' && s.x) o.push('x=1'); } else o.push('f=' + s.f.join(','));
    if (s.j !== 'pokok') t('b', s.b); if (s.j !== 'soal') t('t', s.t); else { t('n', s.n); t('m', s.m); t('pk', s.pk); t('s', s.s); }
    t('c', s.c); t('uk', s.uk); return '?' + o.join('&');
  }
  function daftar(KI, s) {
    if (s.j === 'tabel' || s.r !== 'rentang') return s.f; var a = pelajaran(KI, s.dari), z = pelajaran(KI, s.sampai), o = [];
    KI.d.forEach(function (d) { if (d.k === a.k && d.n >= a.n && d.n <= z.n) o = o.concat(s.j === 'soal' && s.x ? pilihan(d, 'soal') : fiilDi(d).slice(0, 1)); }); return o;
  }

  /* ---------- soal acak ---------- */
  function kunciBentuk(k, i) {
    if ('124578'.indexOf(k) >= 0) { var n = k === '4' || k === '5' ? i + 6 : i; return { ar: A.DH14[n][0], ket: n === 1 ? 'mudzakkar' : n === 4 ? 'muannats' : '' }; }
    var b = A.BIL[i % 3][1]; return { ar: '', ket: k === 'f' || k === 'u' ? b + ', ' + (i < 3 ? 'mudzakkar' : 'muannats') : b };
  }
  /* bentuk yang bisa ditanyakan: "ubahlah menjadi ..." */
  function diminta(f, k) {
    if (k === 'm') { var w = f.sel.m.map(function (r) { return r[0] && r[0][0]; }).filter(Boolean); return w.length ? [{ f: f, k: k, i: 0, w: w, ket: { ar: '', ket: 'mufrad' } }] : []; }
    return f.sel[k].map(function (w, i) { return !w || ((k === '1' || k === '2') && i === 0) || (i && f.sel[k].indexOf(w) < i && kunciBentuk(k, f.sel[k].indexOf(w)).ar === kunciBentuk(k, i).ar && kunciBentuk(k, i).ar) ? null : { f: f, k: k, i: i, w: [w], ket: kunciBentuk(k, i) }; }).filter(Boolean);
  }
  /* kata yang bisa dikenali: hanya yang jenisnya tidak mendua dan akarnya pasti */
  function dikenali(f, k) {
    if (!f.akar) return []; var letak = {}, o = [], pt = {};
    KB.forEach(function (b) { (b === 'm' ? [].concat.apply([], f.sel.m.map(function (r) { return [].concat.apply([], r.filter(Boolean)); })) : f.sel[b]).forEach(function (w) { if (w) { letak[w] = letak[w] || {}; letak[w][b] = 1; } }); });
    (k === 'm' ? f.sel.m.map(function (r) { return r[0] && r[0][0]; }) : f.sel[k]).forEach(function (w, i) {
      if (!w || Object.keys(letak[w]).length > 1 || w === f.m || w === f.m2) return; if (k === 'm') i = 0;
      if (pt[w]) { if (k !== 'm') pt[w].ket.push(kunciBentuk(k, i)); return; } o.push(pt[w] = { f: f, k: k, i: i, w: [w], ket: [kunciBentuk(k, i)] });
    });
    return o;
  }
  /* mengurutkan semua pasangan fi'il dan bentuk supaya keduanya sama-sama bergilir */
  function gilir(F, k, ambil, r) {
    var per = kocok(F, r).map(function (f) { return ambil(f, k); }).filter(function (a) { return a.length; }), nf = per.length, o = [], pk = {}; if (!nf) return o;
    var nb = Math.max.apply(null, per.map(function (a) { return a.length; })), urut = [], i; for (i = 0; i < nb; i++) urut.push(i); urut = kocok(urut, r); var kk = nf * nb / fpb(nf, nb);
    for (i = 0; i < nf * nb; i++) { var q = per[i % nf][urut[(i + Math.floor(i / kk)) % nb]]; if (q && !pk[q.f.kode + q.w[0]]) { pk[q.f.kode + q.w[0]] = 1; o.push(q); } }
    return o;
  }
  function soal(KI, s) {
    var F = daftar(KI, s).map(function (k) { return fiil(KI, k); }), r = acak(cincang([s.s, daftar(KI, s).join(), s.b].join('|'))), bag = s.b.split(''), o = [], i;
    function kolam(ambil) { var h = {}; bag.forEach(function (k) { var a = gilir(F, k, ambil, r); if (a.length) h[k] = a; }); return h; }
    var K1 = s.m.indexOf('a') >= 0 ? kolam(diminta) : {}, K2 = s.m.indexOf('b') >= 0 ? kolam(dikenali) : {}, u1 = kocok(Object.keys(K1), r), u2 = kocok(Object.keys(K2), r);
    function petik(K, urut, pakai) {
      /* dari antrean setiap bagian, ambil yang dhamir dan fi'ilnya paling jarang keluar di paket ini; yang sudah dipakai pindah ke belakang */
      var h = [], g = 0, gagal = 0, sering = {}, tanda = function (c) { var t = [].concat(c.ket)[0]; return t.ar + t.ket; }; if (!urut.length) return h;
      while (h.length < s.n && gagal < urut.length) {
        var q = K[urut[g++ % urut.length]], n = -1, nilai = 1e9; for (var t = 0; t < q.length; t++) { var c = q[t], v = (sering[tanda(c)] || 0) * 3 + (sering[c.f.kode] || 0) * 2 + (t >= 24 ? .5 : 0); if (!pakai[c.w[0]] && v < nilai) { nilai = v; n = t; } }
        if (n < 0) { gagal++; continue; } var d = q.splice(n, 1)[0]; q.push(d); pakai[d.w[0]] = 1; sering[tanda(d)] = (sering[tanda(d)] || 0) + 1; sering[d.f.kode] = (sering[d.f.kode] || 0) + 1; h.push(d); gagal = 0;
      }
      return h;
    }
    for (i = 0; i < s.pk; i++) { var pakai = {}; F.forEach(function (f) { pakai[f.m] = pakai[f.m2] = 1; }); o.push({ nama: 'ABCD'[i], a: petik(K1, u1, pakai), b: petik(K2, u2, pakai) }); }
    return o;
  }

  /* ---------- menata blok ke halaman ---------- */
  /* setiap blok: tetap = tinggi yang tidak berubah (mm), n = banyak baris yang boleh diregangkan */
  function tata(blok, kap1, kap2, jarak, min, maks) {
    var hal = [], kini = null; blok.forEach(function (b) {
      var h = b.tetap + b.n * min; if (kini && kini.h + jarak + h <= kini.kap + .01) kini.h += jarak + h; else { kini = { b: [], h: h, kap: hal.length ? kap2 : kap1 }; hal.push(kini); } kini.b.push(b);
    });
    hal.forEach(function (p) { var n = p.b.reduce(function (a, b) { return a + b.n; }, 0); p.r = +Math.min(maks, min + (p.kap - p.h) / n).toFixed(2); }); return hal;
  }

  /* ---------- menulis halaman ---------- */
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ar(t, kls) { return '<span lang="ar"' + (kls ? ' class="' + kls + '"' : '') + '>' + t + '</span>'; }
  function gundul(w) { return A.N(w).replace(/[\u064b-\u0652\u0670]/g, ''); }
  /* isi satu kotak. lihat: 0 kosong, 1 terisi, 2 tanpa harakat */
  function kata(w, lihat) { return !lihat ? '' : '<b lang="ar"' + (w.length > 1 ? ' class="dua"' : '') + '>' + w.map(function (x) { return lihat === 2 ? gundul(x) : x; }).join('<i>، </i>') + '</b>'; }
  function tabelHtml(judul, arab, baris, lihat) {
    var n = 0, h = '<section class="tl"><h4>' + judul + (arab ? ar(arab) : '') + '</h4><table dir="rtl"><thead><tr><td></td>' + A.BIL.map(function (b) { return '<th scope="col" lang="ar">' + b[0] + '</th>'; }).join('') + '</tr></thead><tbody>';
    baris.forEach(function (b) { h += '<tr>' + (b.lb ? '<th scope="row" lang="ar"' + (b.rs > 1 ? ' rowspan="' + b.rs + '"' : '') + '>' + b.lb + '</th>' : '') + b.s.map(function (c) { return !c ? '<td class="tdk"><span>–</span></td>' : '<td>' + (c.d ? '<small lang="ar">' + c.d + '</small>' : '') + kata(c.w, lihat(n++)) + '</td>'; }).join('') + '</tr>'; });
    return h + '</tbody></table></section>';
  }
  /* kotak mana yang sudah terisi di lembar, menurut pilihan bantuan */
  function bantuan(t, n, benih) {
    if (t === 1) return function (i) { return i === 0 ? 1 : 0; }; if (t === 3) return function () { return 2; }; if (t !== 2) return function () { return 0; };
    var u = [], i, h = {}; for (i = 0; i < n; i++) u.push(i); kocok(u, acak(cincang(benih))).slice(0, Math.floor(n / 2)).forEach(function (q) { h[q] = 1; }); return function (q) { return h[q] ? 1 : 0; };
  }
  function semua() { return 1; }

  var PERINTAH = { tabel: ['Isi setiap kotak dengan bentuk yang diminta, beserta harakatnya.', 'Kotak pertama sudah terisi sebagai contoh. Lanjutkan sampai selesai, beserta harakatnya.', 'Isi kotak yang masih kosong, beserta harakatnya.', 'Beri harakat pada setiap kata.'], pokok: ['Isi setiap kotak dengan bentuk yang diminta, beserta harakatnya.', 'Fi’il pertama sudah terisi sebagai contoh. Lanjutkan fi’il berikutnya, beserta harakatnya.', 'Isi kotak yang masih kosong, beserta harakatnya.', 'Beri harakat pada setiap kata.'] };

  /* o = pilihan, u = { sekolah, judul }. Hasil: { hal: [{ jenis, html }], catatan, berkas } */
  function susun(KI, s, u) {
    u = u || {}; var U = UKURAN[s.uk], H = U[1], ATAS = 11, BAWAH = 14, hal = [], cat = {}, naskah = [], F = daftar(KI, s).map(function (k) { return fiil(KI, k); }), d0 = F[0].d, dz = F[F.length - 1].d;
    var asal = d0 === dz ? sumber(d0) + ', pelajaran ' + d0.n : 'Kitab at-Tashrif jilid ' + (d0.k - 6) + (d0.k === dz.k ? ', pelajaran ' + d0.n + ' sampai ' + dz.n : ' dan ' + (dz.k - 6)); asal = asal.replace(/(, pelajaran \d+), pelajaran \d+$/, '$1');
    if (s.j === 'tabel') F.forEach(function (f) {
      var blok = [], lain = []; s.b.split('').forEach(function (k) { var t = tabel(f, k); if (!t) { cat[k] = 1; return; } if ('mza'.indexOf(k) >= 0) lain.push(t); else blok.push({ judul: t.nama, ar: t.ar, b: t.b, kd: k }); });
      if (lain.length) blok.push({ judul: lain.length > 1 ? lain.map(function (t, i) { return i ? kecil(t.nama) : t.nama; }).join(', ') : lain[0].nama, ar: lain.length > 1 ? '' : lain[0].ar, b: [].concat.apply([], lain.map(function (t) { return t.b; })), kd: lain.map(function (t) { return t.k; }).join('') });
      blok.forEach(function (b) { var n = b.b.reduce(function (a, r) { return a + r.s.filter(Boolean).length; }, 0); b.tetap = 13.2; b.n = b.b.length; b.html = function (kunci) { return tabelHtml(b.judul, b.ar, b.b, kunci ? semua : bantuan(s.t, n, f.kode + b.kd)); }; });
      if (blok.length) naskah.push({ judul: u.judul || 'Tashrif lughawi', kanan: ar(f.m + ' ' + f.m2, 'kt') + '<span class="at">' + esc(f.arti) + '</span>', lanjut: ar(f.m + ' ' + f.m2), asal: sumber(f.d), perintah: PERINTAH.tabel[s.t], blok: blok, jarak: 3, min: 9.5, maks: 13.5, kep: 40, info: f.d.k === 7 && f.bab ? '' : 'Penjelasan setiap bentuk: hizbullahafdhal.my.id/kamus/' + f.d.i });
    });
    if (s.j === 'pokok') naskah.push({ judul: u.judul || 'Tashrif istilahi', kanan: ar('التَّصْرِيفُ الِاصْطِلَاحِيُّ', 'kt kt-j'), lanjut: '', asal: asal, perintah: PERINTAH.pokok[s.t], jarak: 4, min: 9.4, maks: 12.5, kep: 40, info: 'Penjelasan setiap bentuk: hizbullahafdhal.my.id/kamus', blok: F.map(function (f, no) {
      var kotak = POKOK.map(function (p) { var k = p[0] === 'k' ? 'z' : p[0], w = k === 'm' ? f.sel.m.map(function (r) { return r[0] && r[0][0]; }).filter(Boolean) : [f.sel[k][0]].filter(Boolean); return w.length ? { lb: p[1], w: w } : null; }).filter(Boolean);
      return { n: Math.ceil(kotak.length / 6), tetap: 7.2 + 6.4 * Math.ceil(kotak.length / 6), html: function (kunci) {
        var b = kunci || (s.t === 1 && !no) ? semua : s.t === 1 ? bantuan(0) : bantuan(s.t, kotak.length - 1, f.kode);
        return '<section class="pk"><h4><span>' + (no + 1) + '. ' + ar(f.m) + ' ' + esc(f.arti) + '</span></h4><ol dir="rtl">' + kotak.map(function (q, i) { return '<li><small lang="ar">' + q.lb + '</small><div>' + kata(q.w, s.t === 3 && !kunci ? 2 : i ? b(i - 1) || 0 : 1) + '</div></li>'; }).join('') + '</ol></section>';
      } };
    }) });
    var kunciS = [];
    if (s.j === 'soal') {
      var P = soal(KI, s), sel = function (k) { return k === 'z' ? 'Isim zaman/makan' : esc(NB[k][1]); }, kt = function (x) { return [x.ar && ar(x.ar), x.ket].filter(Boolean).join(' '); }, satu = function (f) { return esc(f.arti.split(/[,;/(]/)[0].trim()); };
      var tA = function (a) { return { n: a.length, tetap: 18, html: function () { return '<section class="sl sl-a"><h4>' + (P[0].b.length ? 'I. ' : '') + 'Membuat bentuk</h4><p>Ubah setiap fi’il ke bentuk yang diminta, beserta harakatnya.</p><table><thead><tr><th scope="col">No.</th><th scope="col">Fi’il</th><th scope="col">Bentuk</th><th scope="col">Dhamir atau bilangan</th><th scope="col">Jawaban</th></tr></thead><tbody>' + a.map(function (q, i) { return '<tr><td>' + (i + 1) + '</td><td class="fi"><div>' + ar(q.f.m + ' ' + q.f.m2) + '<small>' + satu(q.f) + '</small></div></td><td>' + sel(q.k) + '</td><td class="dh">' + kt(q.ket) + '</td><td></td></tr>'; }).join('') + '</tbody></table></section>'; } }; };
      var tB = function (a) { return { n: a.length, tetap: 18, html: function () { return '<section class="sl sl-b"><h4>' + (P[0].a.length ? 'II. ' : '') + 'Mengenali kata</h4><p>Tulis jenis setiap kata, dhamir atau bilangannya, dan huruf akarnya.</p><table><thead><tr><th scope="col">No.</th><th scope="col">Kata</th><th scope="col">Jenis kata</th><th scope="col">Dhamir atau bilangan</th><th scope="col">Akar</th></tr></thead><tbody>' + a.map(function (q, i) { return '<tr><td>' + (i + 1) + '</td><td class="kd">' + ar(q.w[0]) + '</td><td></td><td></td><td></td></tr>'; }).join('') + '</tbody></table></section>'; } }; };
      P.forEach(function (p) {
        var b = []; if (p.a.length) b.push(tA(p.a)); if (p.b.length) b.push(tB(p.b)); if (b.length) naskah.push({ judul: u.judul || 'Latihan tashrif', kanan: s.pk > 1 ? '<span class="pkt">Paket <b>' + p.nama + '</b></span>' : ar('تَدْرِيبَاتٌ', 'kt kt-j'), lanjut: s.pk > 1 ? 'Paket ' + p.nama : '', paket: s.pk > 1 ? 'Paket ' + p.nama : '', asal: asal, perintah: '', blok: b, jarak: 5, min: 8.8, maks: 12, kep: 33, tanpaKunci: true });
        var n = Math.max(p.a.length, p.b.length); if (n) kunciS.push({ n: n, tetap: (s.pk > 1 ? 7 : 0) + 11.4, html: function () {
          return '<section class="ks">' + (s.pk > 1 ? '<h4>Paket ' + p.nama + '</h4>' : '') + '<div>' + (p.a.length ? '<table class="ka"><caption>' + (p.b.length ? 'I. ' : '') + 'Membuat bentuk</caption><thead><tr><th scope="col">No.</th><th scope="col">Jawaban</th></tr></thead><tbody>' + p.a.map(function (q, i) { return '<tr><td>' + (i + 1) + '</td><td class="kd">' + ar(q.w.join('، ')) + '</td></tr>'; }).join('') + '</tbody></table>' : '') + (p.b.length ? '<table class="kb"><caption>' + (p.a.length ? 'II. ' : '') + 'Mengenali kata</caption><thead><tr><th scope="col">No.</th><th scope="col">Kata</th><th scope="col">Jenis kata</th><th scope="col">Dhamir atau bilangan</th><th scope="col">Akar</th></tr></thead><tbody>' + p.b.map(function (q, i) { return '<tr><td>' + (i + 1) + '</td><td class="kd">' + ar(q.w[0]) + '</td><td>' + sel(q.k) + '</td><td class="dh">' + q.ket.filter(function (x, n, a) { return a.findIndex(function (y) { return y.ar === x.ar && y.ket === x.ket; }) === n; }).map(kt).join(' atau ') + '</td><td class="ak">' + ar(q.f.akar) + '</td></tr>'; }).join('') + '</tbody></table>' : '') + '</div></section>';
        } });
      });
    }
    /* satu naskah menjadi halaman-halamannya */
    function halaman(n, kunci) {
      var kep = n.kep, P = tata(n.blok, H - ATAS - BAWAH - kep, H - ATAS - BAWAH - 12, n.jarak, n.min, n.maks);
      P.forEach(function (p, i) {
        var h = i ? '<header class="kl-2"><p>' + (kunci ? 'Kunci: ' : '') + esc(n.judul) + (n.lanjut ? ' ' + n.lanjut : '') + '</p>' + (kunci ? '' : '<dl class="idt"><div><dt>Nama</dt><dd></dd></div></dl>') + '</header>'
          : '<header class="kl"><div class="kl-a">' + (u.sekolah ? '<p class="skl">' + esc(u.sekolah) + '</p>' : '') + '<h3>' + esc(n.judul) + '</h3><p>' + n.asal + '</p></div><div class="kl-b">' + (n.kanan || '') + '</div></header>'
            + (kunci ? '<p class="tk"><b>Kunci jawaban</b>' + (n.info ? '<span>' + n.info + '</span>' : '') + '</p>' : '<dl class="idt">' + ['Nama', 'Kelas', 'Tanggal', 'Nilai'].map(function (x) { return '<div><dt>' + x + '</dt><dd></dd></div>'; }).join('') + '</dl>') + (n.perintah && !kunci ? '<p class="prt">' + n.perintah + '</p>' : '');
        hal.push({ jenis: kunci ? 'kunci' : 'lembar', html: '<article class="lembar ' + (kunci ? 'l-kunci' : 'l-soal') + '" style="--r:' + p.r + 'mm;--kep:' + (i ? 12 : kep) + 'mm;--jr:' + n.jarak + 'mm" aria-label="' + (kunci ? 'Kunci' : 'Lembar') + (n.paket ? ', ' + n.paket : '') + ', halaman ' + (i + 1) + '">' + '<div class="kepala-l">' + h + '</div><div class="isi-l">' + p.b.map(function (b) { return b.html(kunci); }).join('') + '</div><footer>' + '<span>hizbullahafdhal.my.id/latihan</span>' + (n.paket ? '<b>' + n.paket + '</b>' : '') + '<span>' + (P.length > 1 ? 'Halaman ' + (i + 1) + ' dari ' + P.length : '') + '</span></footer></article>' });
      });
    }
    if (s.c !== 'kunci') naskah.forEach(function (n) { halaman(n, false); });
    if (s.c !== 'lembar') { naskah.forEach(function (n) { if (!n.tanpaKunci) halaman(n, true); }); if (kunciS.length) halaman({ judul: u.judul || 'Latihan tashrif', kanan: '', lanjut: '', asal: asal, blok: kunciS, jarak: 4, min: 6.8, maks: 8, kep: 32, info: 'Penjelasan setiap bentuk: hizbullahafdhal.my.id/kamus' }, true); }
    var berkas = 'Lembar latihan tashrif ' + (s.j === 'tabel' ? F[0].lat : d0 === dz ? 'pelajaran ' + d0.n + ' kelas ' + d0.k : 'pelajaran ' + d0.n + '-' + dz.n + ' kelas ' + d0.k);
    return { hal: hal, catatan: Object.keys(cat).length ? KB.filter(function (k) { return cat[k]; }).map(function (k) { return kecil(NB[k][1]); }) : [], berkas: berkas.replace(/’/g, ''), F: F };
  }
  /* seluruh isi meja: judul kelompok dan halamannya */
  function meja(h) {
    var o = '', lalu = ''; h.hal.forEach(function (p) { if (p.jenis !== lalu) { if (lalu) o += '</div>'; o += '<div class="tumpuk"><h2>' + (p.jenis === 'kunci' ? 'Kunci jawaban' : 'Lembar') + '</h2>'; lalu = p.jenis; } o += '<div class="hal-l">' + p.html + '</div>'; }); return o + (lalu ? '</div>' : '');
  }
  var alat = { AWAL: AWAL, BAGIAN: BAGIAN, UKURAN: UKURAN, fiil: fiil, fiilDi: fiilDi, pelajaran: pelajaran, tabel: tabel, soal: soal, baca: baca, alamat: alamat, daftar: daftar, susun: susun, meja: meja, sandi: sandi, pilihan: pilihan, kecil: kecil, diminta: diminta, dikenali: dikenali };
  if (node) { module.exports = alat; return; }
  G.LATIHAN = alat;

  /* =================================================================
     Di peramban
     ================================================================= */
  var S = G.SITUS, KI = G.KI, doc = document, hl = S && KI && S.$('.latihan'); if (!hl) return;
  var $ = S.$, $$ = S.$$, form = $('.atur', hl), mj = $('.meja', hl), kiri = $('.kiri-l', hl), cat = $('.cat-b', hl), tbl = $('.cetak-l', hl), jmh = $('.jmh', hl), slt = $('.salin-l', hl), wa = $('.wa-l', hl), judulHal = doc.title;
  function ingat(k, v) { try { if (v === undefined) return localStorage.getItem('latihan-' + k) || ''; if (v) localStorage.setItem('latihan-' + k, v); else localStorage.removeItem('latihan-' + k); } catch (e) {} return ''; }
  var s = baca(KI, location.search), u = { sekolah: ingat('sekolah'), judul: '' }, hasil = null, diam = 0;
  if (!/[?&]uk=/.test(location.search) && ingat('kertas') === 'f4') s.uk = 'f4';
  form.elements.sekolah.value = u.sekolah; form.elements.judul.value = '';

  function pel() { return pelajaran(KI, s.j !== 'tabel' && s.r === 'rentang' ? s.dari : s.f[0].split('.')[0]); }
  function opsi(d) { return '<option value="' + d.i + '">' + d.n + '. ' + (d.k === 7 ? d.z + ', seperti ' + contohUtama(d) : d.m + ', ' + esc(kecil(d.a).split(/[,;(]/)[0].trim())) + '</option>'; }
  function cipFiil(kode, jenis) { var f = fiil(KI, kode); return '<label><input type="' + jenis + '" name="f" value="' + kode + '"><span><b lang="ar">' + f.m + '</b><small>' + esc(f.bab ? 'wazannya' : f.arti.split(/[,;/(]/)[0].trim()) + '</small></span></label>'; }
  /* menyamakan isian dengan pilihan yang berlaku */
  function lukisForm() {
    var E = form.elements, d = pel(), rtg = s.j !== 'tabel' && s.r === 'rentang', jn = s.j === 'tabel' ? 'radio' : 'checkbox', kf = d.i + jn;
    if (E.p.dataset.k !== String(d.k)) { var o = KI.d.filter(function (x) { return x.k === d.k; }).map(opsi).join(''); [E.p, E.dari, E.sampai].forEach(function (e) { e.innerHTML = o; }); E.p.dataset.k = d.k; }
    var fl = $('.fl', form); if (fl.dataset.d !== kf && !rtg) { fl.innerHTML = fiilDi(d).map(function (k) { return cipFiil(k, jn); }).join(''); fl.dataset.d = kf; }
    [['j', s.j], ['k', d.k], ['r', s.r], ['t', s.t], ['n', s.n], ['pk', s.pk], ['c', s.c], ['uk', s.uk]].forEach(function (x) { $$('input[name=' + x[0] + ']', form).forEach(function (e) { e.checked = e.value === String(x[1]); }); });
    $$('input[name=f]', form).forEach(function (e) { e.checked = s.f.indexOf(e.value) >= 0; }); $$('input[name=b]', form).forEach(function (e) { e.checked = s.b.indexOf(e.value) >= 0; }); $$('input[name=m]', form).forEach(function (e) { e.checked = s.m.indexOf(e.value) >= 0; }); E.x.checked = !!s.x;
    E.p.value = d.i; if (rtg) { E.dari.value = s.dari; E.sampai.value = s.sampai; }
    form.dataset.j = s.j; form.dataset.r = rtg ? 'rentang' : 'satu'; $('.semua-f', form).hidden = s.j === 'tabel' || rtg; $('.semua-f', form).textContent = s.f.length === $$('input[name=f]', form).length ? 'Pilih lima saja' : 'Pilih semua';
    $$('[data-u]', form).forEach(function (e) { e.hidden = e.dataset.u.split(' ').indexOf(s.j) < 0; }); $$('[data-r]', form).forEach(function (e) { if (!e.hidden || !e.dataset.u) e.hidden = e.dataset.r !== form.dataset.r || (e.dataset.u && e.dataset.u.split(' ').indexOf(s.j) < 0); });
  }
  function lukisMeja() {
    hasil = susun(KI, s, u); var n = hasil.hal.length, U = UKURAN[s.uk], al = 'https://hizbullahafdhal.my.id/latihan/' + alamat(s);
    mj.innerHTML = n ? meja(hasil) : '<p class="kosong-l">Bagian yang dipilih tidak ada pada fi’il ini. Pilih bagian lain, atau pilih fi’il lain.</p>';
    mj.style.setProperty('--lb', U[0]); mj.style.setProperty('--tg', U[1]); $('#ukuran-cetak').textContent = '@page{size:' + U[0] + 'mm ' + U[1] + 'mm;margin:0}'; skala();
    tbl.disabled = !n; $('a', jmh).textContent = n + ' halaman ' + s.uk.toUpperCase(); slt.dataset.salin = al; wa.href = 'https://wa.me/?text=' + encodeURIComponent(hasil.berkas + ':\n' + al);
    cat.hidden = !hasil.catatan.length; if (hasil.catatan.length) cat.textContent = 'Tidak dicantumkan: ' + hasil.catatan.join(', ') + '. ' + (hasil.F.some(function (f) { return f.kode.indexOf('.') > 0 && A.mujarrad(f.d.z); }) ? 'Bentuk itu pada fi’il tsulatsi mujarrad bergantung pada pemakaian orang Arab, jadi tidak saya tebak.' : 'Bentuk itu tidak ada di tabel kitabnya.');
  }
  function skala() { var h = $('.hal-l', mj); if (h) mj.style.setProperty('--s', (h.clientWidth / (UKURAN[s.uk][0] * 96 / 25.4)).toFixed(5)); if (kiri) kiri.style.setProperty('--lengket', Math.min(0, innerHeight - kiri.offsetHeight - 76) + 'px'); }
  function lukis() { lukisForm(); lukisMeja(); try { history.replaceState(null, '', location.pathname + alamat(s)); } catch (e) {} }

  form.addEventListener('change', function (e) {
    var n = e.target.name, v = e.target.value, d = pel(), cek = function (nm) { return $$('input[name=' + nm + ']', form).filter(function (x) { return x.checked; }).map(function (x) { return x.value; }); };
    if (n === 'sekolah' || n === 'judul') return;
    if (n === 'j') { var lama = s.f[0]; s.j = v; if (v === 'tabel') { s.f = [d.i === lama.split('.')[0] ? lama : fiilDi(d)[0]]; s.r = 'satu'; } else { s.f = pilihan(d, v); if (s.f.indexOf(lama) < 0 && lama.split('.')[0] === d.i) s.f[s.f.length - 1] = lama; } }
    else if (n === 'k' || n === 'p') { var b = n === 'p' ? pelajaran(KI, v) : KI.d.filter(function (x) { return x.k === +v; })[0]; s.f = pilihan(b, s.j); if (n === 'k') { s.dari = b.i; s.sampai = KI.d[KI.d.indexOf(b) + 4].i; } }
    else if (n === 'r') { s.r = v; if (v === 'rentang') { var a = KI.d.filter(function (x) { return x.k === d.k && x.n <= d.n; }); if (a.length < 2) a = KI.d.filter(function (x) { return x.k === d.k; }).slice(0, 5); s.dari = a[Math.max(0, a.length - 5)].i; s.sampai = a[a.length - 1].i; } else s.f = pilihan(pelajaran(KI, s.sampai), s.j); }
    else if (n === 'dari' || n === 'sampai') { s[n] = v; if (pelajaran(KI, s.dari).n > pelajaran(KI, s.sampai).n) s[n === 'dari' ? 'sampai' : 'dari'] = v; }
    else if (n === 'f' || n === 'b' || n === 'm') { var c = cek(n); if (!c.length) { e.target.checked = true; return; } s[n] = n === 'f' ? c : c.join(''); }
    else if (n === 'x') s.x = e.target.checked ? 1 : 0; else if (n === 't' || n === 'n' || n === 'pk') s[n] = +v; else if (n === 'c' || n === 'uk') { s[n] = v; if (n === 'uk') ingat('kertas', v === 'f4' ? v : ''); }
    lukis();
  });
  form.addEventListener('input', function (e) { var n = e.target.name; if (n !== 'sekolah' && n !== 'judul') return; u[n] = e.target.value.trim(); if (n === 'sekolah') ingat(n, u[n]); clearTimeout(diam); diam = setTimeout(lukisMeja, 160); });
  form.addEventListener('submit', function (e) { e.preventDefault(); if (doc.activeElement) doc.activeElement.blur(); });
  $('.semua-f', form).addEventListener('click', function () { var a = $$('input[name=f]', form).map(function (x) { return x.value; }), penuh = s.f.length === a.length; s.f = penuh ? a.slice(0, 5) : a; lukis(); });
  $('.acak-l', form).addEventListener('click', function () { s.s = 1 + Math.floor(Math.random() * 9998); lukis(); });
  $$('[data-lembar]', hl.parentNode).forEach(function (a) { a.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); var uk = s.uk; s = baca(KI, a.dataset.lembar); s.uk = uk; lukis(); $('h1', hl).scrollIntoView({ block: 'center', behavior: S.tenang ? 'auto' : 'smooth' }); }); });
  /* nama berkas PDF mengikuti judul halaman */
  addEventListener('beforeprint', function () { if (hasil && hasil.hal.length) doc.title = hasil.berkas; }); addEventListener('afterprint', function () { doc.title = judulHal; });
  tbl.addEventListener('click', function () { clearTimeout(diam); if (diam) lukisMeja(); if (typeof G.print === 'function') G.print(); });
  addEventListener('popstate', function () { s = baca(KI, location.search); lukisForm(); lukisMeja(); });
  if (G.ResizeObserver) { var ro = new ResizeObserver(skala); ro.observe(mj); if (kiri) ro.observe(kiri); } addEventListener('resize', skala);
  lukisForm(); if (location.search || u.sekolah || s.uk !== 'a4') lukisMeja(); else { hasil = susun(KI, s, u); skala(); }
})(typeof window !== 'undefined' ? window : globalThis);
