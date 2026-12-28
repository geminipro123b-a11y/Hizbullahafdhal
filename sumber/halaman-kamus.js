/* Menyusun /kamus/, 93 halaman tashrif, dan data pencariannya. Dipanggil oleh bangun.js. */
const A = require(require('fs').existsSync(require('path').join(__dirname, 'kamus.js')) ? './kamus.js' : '../aset/kamus.js');
const JENIS = { 'الْمِثَالُ': 'Mitsal', 'الْمُضَاعَفُ': 'Mudha’af', 'اللَّفِيفُ الْمَقْرُونُ': 'Lafif maqrun', 'الْمُلْتَوِي': 'Multawi (lafif mafruq)', 'الْأَجْوَفُ الْوَاوِيُّ': 'Ajwaf wawi', 'الْأَجْوَفُ الْيَائِيُّ': 'Ajwaf ya’i', 'الْأَجْوَفُ': 'Ajwaf', 'النَّاقِصُ': 'Naqish', 'النَّاقِصُ الْيَائِيُّ': 'Naqish ya’i', 'النَّاقِصُ الْوَاوِيُّ': 'Naqish wawi', 'الْمُضَاعَفُ الرُّبَاعِيُّ': 'Mudha’af ruba’i' };
const JUDUL_AR = { 1: 'الْفِعْلُ الْمَاضِي الْمَعْرُوفُ', 2: 'الْفِعْلُ الْمُضَارِعُ الْمَعْرُوفُ', 4: 'فِعْلُ الْأَمْرِ', 5: 'فِعْلُ النَّهْيِ', 7: 'الْفِعْلُ الْمَاضِي الْمَجْهُولُ', 8: 'الْفِعْلُ الْمُضَارِعُ الْمَجْهُولُ', m: 'الْمَصْدَرُ', f: 'اِسْمُ الْفَاعِلِ', u: 'اِسْمُ الْمَفْعُولِ', z: 'اِسْمُ الزَّمَانِ وَالْمَكَانِ', a: 'اِسْمُ الْآلَةِ' };
const ar = t => `<span lang="ar">${t}</span>`, kecil = t => t.replace(/(^|[,;/(]\s*)([A-Z])(?=[a-z])/g, (m, a, b) => a + b.toLowerCase());
const petik = t => String(t).replace(/(\w)'(\w)/g, '$1’$2').replace(/'/g, '’').replace(/\b[A-Z]{4,}\b/g, w => w.toLowerCase());
/* potongan Arab di tengah kalimat Indonesia diberi huruf dan arah yang benar */
const rapiArti = t => { const r = kecil(petik(t).replace(/\s*\/\s*/g, ', ').replace(' (satu-satunya contoh di kitab)', '')); return r.charAt(0).toUpperCase() + r.slice(1); };
const campur = t => petik(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/[\u0600-\u06ff][\u0600-\u06ff\s]*[\u0600-\u06ff]|[\u0600-\u06ff]/g, m => ar(m));

module.exports = function ({ buku, KM, H, tulis, kepala, bilah, kaki, esc, lafal, VER, SITUS }) {
  /* ---------- data ---------- */
  const harian = new Set(H.k.map(k => k.id)), P = KM.d.map(d => {
    const s = d.s.filter(c => c[0] > 0), no = new Map(); let n = 0; d.s.forEach((c, i) => { if (c[0] > 0) no.set(i, n++); });
    const isl = d.s.filter(c => c[0] === 0).map(c => ({ m: no.get(c[12]), r: c[13] })), bny = p => s.filter(c => c[0] === p).length;
    const m = A.N(s[0][2]), m2 = A.N(s.find(c => c[0] === 2)[2]), bab = d.k === 7, ct = bab ? /contoh: (\S+) \(([^•]*)\)\s*•/.exec(d.arti) : null;
    const mb = A.bilMashdar(s.filter(c => c[0] === 3).slice(0, -12).map(c => c[2]));
    return { ...d, s, isl, bny, m, m2, mb, bab, contohUtama: ct && [ct[1], petik(ct[2].trim())], golongan: bab ? petik((/— (.*?) •/.exec(d.arti) || [])[1] || '') : '', artiR: bab ? '' : rapiArti(d.arti), lat: A.baca(m + ' ' + m2) };
  });
  const jml = P.reduce((a, d) => a + d.s.length + d.isl.length, 0), jmlContoh = P.reduce((a, d) => a + d.contoh.length, 0);

  /* ---------- berkas data untuk peramban ---------- */
  tulis('aset/kamus/huruf.js', 'window.KH=' + JSON.stringify({ G: KM.G, B: KM.B }) + ';\n');
  tulis('aset/kamus/suku.js', 'window.KS=' + JSON.stringify(KM.suku) + ';\n');
  /* bentuk yang tulisannya sama dengan bentuk sebelumnya di tabel yang sama tetapi wazannya lain, misalnya يَدْعُونَ untuk هُمْ dan untuk هُنَّ */
  const kembar = d => { const ada = {}, o = []; d.s.forEach((c, m) => { const k = c[0] + A.N(c[2]), w = c[3] + c[4]; if (ada[k] == null) ada[k] = w; else if (ada[k] !== w) o.push(m); }); return o.length ? { v: o } : {}; };
  const KI = { d: P.map(d => ({ ...kembar(d), i: d.id, k: d.k, n: d.n, r: d.akar, z: d.wz.join(' '), a: d.bab ? 'pola ' + d.contohUtama.join(' ') : d.artiR, m: d.m, b: d.mb, h: d.hlm || '', t: [1, 2, 3, 4, 5, 6, 7, 8].map(p => [p, d.s.filter(c => c[0] === p).map(c => c[5]).join(',')]), c: d.contoh.map(x => [x[0], x[1], x[2], rapiArti(x[3]), x[4]]) })) };
  tulis('aset/kamus/indeks.js', 'window.KI=' + JSON.stringify(KI) + ';\n');
  P.forEach(d => {
    const al = [], cari = t => { if (!t) return -1; let i = al.indexOf(t); if (i < 0) i = al.push(t) - 1; return i; };
    const s = d.s.map(c => [c[0], c[1], c[2], c[3] === c[2] ? '' : c[3], c[4], c[5], c[8], Object.fromEntries(Object.entries(c[9]).map(([r, h]) => ['r' + r, h])), c[10].length > 1 ? c[10].map(q => [q[0], cari(q[1]), q[2], q[3]]) : [], c[11]]);
    tulis(`aset/kamus/${d.id}.js`, `(window.KD=window.KD||{})[${JSON.stringify(d.id)}]=` + JSON.stringify({ id: d.id, r: d.akar, z: d.wz.join(' '), mb: d.mb, lp: d.lp, s, al, c: d.contoh.map(x => [x[0], x[1], x[2], rapiArti(x[3]), x[4]]) }) + ';\n');
  });

  /* ---------- potongan yang dipakai dua macam halaman ---------- */
  const papan = `<div class="papan-t">
      <div class="gambar"><svg class="aksara" role="img" aria-label=""></svg><p class="teks-w" lang="ar"></p></div>
      <div class="urai" aria-live="polite">
        <p class="nm-b"></p><p class="dh"></p>
        <dl class="akar-w"><div class="br-baca"><dt>Dibaca</dt><dd class="baca-l"></dd></div><div class="br-akar"><dt>Akar</dt><dd lang="ar"></dd></div><div class="br-wazan"><dt>Wazan</dt><dd lang="ar"></dd></div></dl>
        <div class="proses"><h2 class="jd-p"></h2><ol></ol></div>
        <!--DARI-->
      </div>
    </div>`;
  const legenda = '<div class="legenda datar" aria-label="Arti warna"><span><i style="--w:var(--emas)"></i>huruf akar</span><span><i style="--w:var(--zamrud)"></i>tambahan</span><span><i style="--w:var(--merah)"></i>harakat</span></div>';
  const skrip = `<script src="/aset/pengaturan.js"></script>\n<script src="/aset/situs.js?v=${VER}"></script>\n<script src="/aset/kamus.js?v=${VER}"></script>`;

  /* ---------- /kamus/ ---------- */
  const HRF = ['ا ب ت ث ج ح خ د ذ', 'ر ز س ش ص ض ط ظ ع', 'غ ف ق ك ل م ن و ه', 'ي ء أ إ ؤ ئ ى ة'].map(b => b.split(' '));
  tulis('kamus/index.html', `${kepala({ judul: 'Kamus Tashrif: cari kata Arab dan temukan akarnya | Hizbullah Afdhal', url: '/kamus/', og: 'kamus', meta: `Ketik satu kata Arab, dengan atau tanpa harakat, lalu lihat akar, wazan, dhamir, dan asal-usul bentuknya. Memuat ${jml.toLocaleString('id-ID')} kata tashrif dan ${jmlContoh} contoh fi’il dari Kitab at-Tashrif.`, ogJudul: 'Kamus Tashrif', ogKet: 'Ketik satu kata Arab, lalu lihat akar, wazan, dan asal-usul bentuknya.', ogAlt: 'Kata Arab yaqulna dengan huruf akar berwarna emas dan huruf tambahan berwarna hijau',
    ekstra: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'DefinedTermSet', '@id': SITUS + '/kamus/', name: 'Kamus Tashrif', description: 'Tashrif lughawi dan istilahi dari Kitab at-Tashrif jilid 1 sampai 3.', inLanguage: ['id', 'ar'], url: SITUS + '/kamus/' })}</script>\n` })}
<body id="atas">
${bilah(false, '/kamus/')}
<main id="isi">
<section class="kamus" aria-labelledby="judul-kamus">
  <div class="lapis">
    <h1 id="judul-kamus">Kamus Tashrif</h1>
    <p class="uraian">Ketik satu kata Arab. Kamus ini menunjukkan huruf akarnya, nama bentuknya, dan bagaimana bentuk itu terjadi.</p>
    <form class="cari" role="search" action="/kamus/" method="get">
      <label class="sr" for="kotak-cari">Kata yang dicari</label>
      <input id="kotak-cari" name="q" type="search" dir="auto" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="search" placeholder="يقلن">
      <button class="tombol" type="submit">Cari</button>
      <button class="huruf-t" type="button" aria-expanded="false" aria-controls="papan-ketik">Huruf Arab</button>
    </form>
    <div class="papan-ketik" id="papan-ketik" dir="rtl" hidden>${HRF.map((b, i) => `<div>${b.map(h => `<button type="button" lang="ar">${h}</button>`).join('')}${i === 3 ? '<button type="button" data-t="hapus" class="lbr">Hapus</button>' : ''}</div>`).join('')}</div>
    <p class="coba">Boleh tanpa harakat, dengan huruf Latin, atau artinya. Misalnya ${['مدعو', 'استعن', 'ق'].map(w => `<a href="/kamus/?q=${encodeURIComponent(w)}" lang="ar">${w}</a>`).join(', ')}, <a href="/kamus/?q=yaktubuna">yaktubuna</a>, atau <a href="/kamus/?q=menolong">menolong</a>.</p>
  </div>
  <div class="lapis hasil-k">
    <p class="info-k" aria-live="polite">Contoh pencarian:</p>
    ${papan.replace('<!--DARI-->', '<div class="dari"></div>')}
    <div class="lain" hidden><h2>Yang cocok</h2><ol></ol></div>
  </div>
  <noscript><p class="lapis">Pencarian memerlukan JavaScript. Daftar di bawah tetap bisa dibuka.</p></noscript>
</section>

<section class="bab kertas" aria-labelledby="judul-semua">
  <div class="lapis pilih-kata">
    <h2 class="judul-2" id="judul-semua">Semua tabel</h2>
    <p class="uraian-s">Setiap fi’il punya halamannya sendiri: tashrif istilahi, tashrif lughawi, dan contoh fi’il yang berpola sama.</p>
    <h3>Jilid 1, kelas 7: dua puluh dua wazan</h3>
    <ul>${P.filter(d => d.k === 7).map(d => `<li><a href="/kamus/${d.id}/"><span lang="ar">${d.m} ${d.m2}</span><span>Bab ${d.n}</span></a></li>`).join('')}</ul>
${[8, 9].map(k => `    <h3>Jilid ${k - 6}, kelas ${k}</h3>
    <ul>${P.filter(d => d.k === k).map(d => `<li><a href="/kamus/${d.id}/"><span lang="ar">${d.m}</span><span>${d.artiR}</span></a></li>`).join('')}</ul>`).join('\n')}
  </div>
</section>
</main>
${kaki}
${skrip}
</body>
</html>
`);

  /* ---------- satu halaman untuk setiap fi'il ---------- */
  const tb = (d, m, ket, kol) => { const c = d.s[m], k = [(d.sp[c[0]] || []).includes(c[1]) && 'ubah', kol && 'k' + kol].filter(Boolean).join(' '); return `<button type="button" id="s${m}" data-s="${m}" aria-pressed="${m === 0}"${k ? ` class="${k}"` : ''}><span lang="ar">${c[2]}</span>${ket}</button>`; };
  const KOLOM = `<div class="kol" aria-hidden="true">${A.BIL.map(b => `<span lang="ar">${b[0]}</span>`).join('')}</div>`;
  P.forEach((d, i) => {
    const awal = p => d.s.findIndex(c => c[0] === p), n3 = d.bny(3), a3 = awal(3), a6 = awal(6), n6 = d.bny(6), msd = n3 - 12;
    const muj = /^فَع[َُِ]لَ$/.test(d.wz[0]), sembunyi = !muj ? [] : ['m', 'z', 'a', ...(d.wz[0] === 'فَعَلَ' ? [] : ['f', 'u'])];
    const fiil = p => { const a = awal(p), n = d.bny(p), g = n === 6 ? 6 : 0; return `<section class="tb" data-b="${p}"><h3>${A.BAGIAN[p]} <span lang="ar">${JUDUL_AR[p]}</span></h3>${KOLOM}<div class="sel${n === 14 ? ' akhir2' : ''}">${Array.from({ length: n }, (_, q) => tb(d, a + q, `<small lang="ar">${A.DH14[q + g][0]}</small>`)).join('')}</div></section>`; };
    const isim = (kunci, nm, a, n, ket, kol) => `<section class="tb${sembunyi.includes(kunci) ? ' tidak-contoh' : ''}" data-b="${kunci}"><h3>${nm} <span lang="ar">${JUDUL_AR[kunci]}</span></h3>${KOLOM}<div class="sel">${Array.from({ length: n }, (_, q) => tb(d, a + q, ket(q), kol && kol(q))).join('')}</div></section>`;
    const jk = q => `<small>${q < 3 ? 'mudzakkar' : 'muannats'}</small>`, tanpa = () => '';
    const NMI = { 1: 'Fi’il madhi', 2: 'Fi’il mudhari’', m: 'Mashdar', f: 'Isim fa’il', u: 'Isim maf’ul', 4: 'Fi’il amar', 5: 'Fi’il nahi', z: 'Isim zaman', k: 'Isim makan', a: 'Isim alat', 7: 'Madhi majhul', 8: 'Mudhari’ majhul' };
    const jns = d.bab ? `Bab ${d.n} dari 22, ${d.golongan.replace(/\bM/, 'm').replace(/^T/, 't').replace(/^R/, 'r')}. Kitab at-Tashrif 1, hlm. ${d.hlm}.` : `${JENIS[d.jns]}, dari bab ${ar(d.wz.join(' '))}. Kitab at-Tashrif ${d.k - 6}, ${d.hlm ? 'hlm. ' + d.hlm : 'pelajaran ' + d.n}.`;
    const sblm = P[(i - 1 + P.length) % P.length], ssdh = P[(i + 1) % P.length], nmK = x => x.bab ? `${ar(x.m + ' ' + x.m2)}` : `${ar(x.m)} <span class="kc">${kecil(x.artiR)}</span>`;
    const judulT = d.bab ? `Tashrif ${d.m} ${d.m2} (${d.lat}), bab ${d.n}` : `Tashrif ${d.m} ${d.m2} (${d.lat}) artinya ${kecil(d.artiR)}`, url = `/kamus/${d.id}/`;
    const chip = d.contoh.map((x, c) => ({ x, c })).filter(o => o.x[4] && A.N(o.x[0]) !== d.m), kelas = d.k;
    tulis(`kamus/${d.id}/index.html`, `${kepala({ judul: `${judulT} | Kamus Tashrif`, url, og: 'kamus/' + d.id, meta: d.bab ? `Tabel tashrif lengkap ${d.m} ${d.m2} (${d.lat}), bab ${d.n} dari 22 wazan: istilahi dan lughawi, dengan ${d.contoh.length} contoh fi’il seperti ${d.contohUtama[0]} (${d.contohUtama[1]}).` : `Tabel tashrif lengkap ${d.m} ${d.m2} (${d.lat}), artinya ${kecil(d.artiR)}: tashrif istilahi, tashrif lughawi 14 dhamir, isim fa’il, isim maf’ul, dan penjelasan i’lal setiap bentuknya.`,
      ogJudul: `Tashrif ${d.m} ${d.m2}`, ogKet: d.bab ? `Bab ${d.n} dari 22 wazan. Ketuk satu bentuk untuk melihat huruf akarnya.` : `${d.artiR}. Ketuk satu bentuk untuk melihat asal-usulnya.`, ogAlt: `Kata Arab ${d.m} dengan huruf akar berwarna emas`,
      ekstra: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'DefinedTerm', name: `${d.m} ${d.m2}`, alternateName: d.lat, description: d.bab ? `Wazan bab ${d.n}, seperti ${d.contohUtama.join(' ')}` : d.artiR, inDefinedTermSet: SITUS + '/kamus/', url: SITUS + url })}</script>\n` })}
<body id="atas" class="bar-tetap">
${bilah(false, '/kamus/')}
<main id="isi" class="tashrif-h" data-id="${d.id}">
  <div class="sisi-t">
    <div class="kepala-t">
      <a class="balik-daftar" href="/kamus/">Kamus Tashrif</a>
      <h1><span class="kc">Tashrif</span> <span lang="ar">${d.m} ${d.m2}</span></h1>
      <p class="arti-t">${d.bab ? `Pola untuk ${ar(d.contohUtama[0])}, ${d.contohUtama[1]}` : d.artiR}</p>
      <p class="ket-t">${jns}</p>
    </div>
    ${papan.replace('aria-label=""', `aria-label="${d.m}"`).replace('<p class="nm-b"></p>', '<p class="nm-b">Fi’il madhi ma’ruf</p>').replace('      <!--DARI-->\n', '').replace('<div class="urai"', '<button class="buka-p" type="button" aria-expanded="false">Rincian</button>\n      <div class="urai"')}
    ${legenda}
  </div>
  <div class="tabel-t kertas">
    <p class="petunjuk">Ketuk satu bentuk untuk melihat huruf akar dan asal-usulnya. Bentuk yang bergaris bawah berubah dari pola sebelumnya.</p>
    ${chip.length ? `<div class="pilih-f" role="group" aria-label="Pilih fi’il yang ditashrifkan"><button type="button" aria-pressed="true"><span lang="ar">${d.m}</span><small>${d.bab ? 'wazannya' : kecil(d.artiR.split(/[,;]/)[0])}</small></button>${chip.map(o => `<button type="button" aria-pressed="false" data-c="${o.c}"><span lang="ar">${o.x[0]}</span><small>${kecil(petik(o.x[3]).split(/[,;/(]/)[0].trim())}</small></button>`).join('')}</div>` : ''}
    <section class="tb ist"><h2>Tashrif istilahi</h2><div class="sel">${d.isl.map(({ m, r }) => tb(d, m, `<small>${NMI[r]}</small>`).replace(/ id="s\d+"/, sembunyi.includes(r === 'k' ? 'z' : r) ? ' data-tdk' : '').replace('aria-pressed="true"', 'aria-pressed="false"')).join('')}</div>${muj ? '<p class="msd-c" hidden>Mashdarnya <span lang="ar"></span></p>' : ''}</section>
    <h2 class="jd-l">Tashrif lughawi</h2>
    ${[1, 2, 4, 5].map(fiil).join('\n    ')}
    ${isim('f', 'Isim fa’il', a3 + msd, 6, jk)}
    ${isim('u', 'Isim maf’ul', a3 + msd + 6, 6, jk)}
    ${isim('m', 'Mashdar', a3, msd, q => d.mb[q] === '3' ? '<small>jamak taksir</small>' : '', /^(012)+$/.test(d.mb) ? null : q => Math.min(+d.mb[q], 2) + 1)}
    ${isim('z', 'Isim zaman dan makan', a6, Math.min(3, n6), tanpa)}
    ${n6 > 3 ? isim('a', 'Isim alat', a6 + 3, 3, tanpa) : ''}
    ${[7, 8].map(fiil).join('\n    ')}
    ${d.ilal.length ? `<section class="catat"><h2>Yang berubah pada fi’il ini</h2><ul>${d.ilal.map(x => `<li><p class="wa"><span lang="ar">${x.w}</span><span class="dr">asalnya <span lang="ar">${x.a}</span></span></p><p>${campur(x.id)}</p></li>`).join('')}</ul></section>` : ''}
    ${d.catatan.length ? `<section class="catat"><h2>Tentang bab ini</h2><ul>${d.catatan.map(x => `<li><p>${campur(x.id)}</p></li>`).join('')}</ul></section>` : ''}
    <section class="catat"><h2>Contoh fi’il yang berpola sama</h2><ul class="contoh-f">${d.contoh.map(x => `<li><span lang="ar">${[x[0], x[1], x[2]].filter(Boolean).join(' ')}</span><span>${rapiArti(x[3])}</span></li>`).join('')}</ul></section>
    <div class="aksi"><a class="tombol" href="/tashrif/?kelas=${kelas}">Buka di aplikasi, kelas ${kelas}</a><a href="/buku/${buku.DI[d.id].k}/#h${buku.DI[d.id].h}">Buku kelas ${buku.DI[d.id].k}, halaman ${buku.DI[d.id].h}</a><a class="ke-latihan" href="/latihan/?f=${d.id}" data-dasar="/latihan/">Cetak lembar latihan</a>${harian.has(d.id) ? `<a href="/kata/?k=${d.id}">Latihan dengan fi’il ini</a>` : ''}<a href="https://wa.me/?text=${encodeURIComponent(`Tashrif ${d.m} ${d.m2}${d.bab ? '' : ' (' + kecil(d.artiR) + ')'}:\n${SITUS}${url}`)}" target="_blank" rel="noopener">Bagikan ke WhatsApp</a></div>
    <p class="keliru">Menemukan harakat atau penjelasan yang keliru? <a href="mailto:hizbullahafdhal@urwahbinzubair.sch.id?subject=${encodeURIComponent(`Koreksi Kamus Tashrif: ${d.m} ${d.m2}`)}&amp;body=${encodeURIComponent(`Halaman: ${SITUS}${url}\nBentuk yang keliru: \nSeharusnya: `)}">Kirim koreksinya</a>, supaya kamus ini makin baik.</p>
  </div>
</main>
<nav class="lapis lanjut-karya" aria-label="Fi’il lain"><a href="/kamus/${sblm.id}/"><small>Sebelumnya</small>${nmK(sblm)}</a><a href="/kamus/${ssdh.id}/"><small>Berikutnya</small>${nmK(ssdh)}</a></nav>
${kaki}
${skrip}
</body>
</html>
`);
  });
  return { KI, alamat: ['/kamus/', ...P.map(d => `/kamus/${d.id}/`)], P, jml, jmlContoh };
};
