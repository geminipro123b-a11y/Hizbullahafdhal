/* /buku/ = rak tiga buku; /buku/7/, /buku/8/, /buku/9/ = bukunya, dibaca halaman demi halaman.
   Daftar isi, nama halaman, dan tautannya dari buku.json, yang disusun buku.py dari PDF-nya.
   Bagian-bagian setiap halaman untuk pembesar, dan teks kaidahnya, dari bagian.json, yang disusun bagian.py dari PDF yang sama. */
module.exports = ({ BK, BG, tulis, kepala, bilah, kaki, esc, lafal, K, KM, VER, SITUS, EMAIL }) => {
  const ar = t => `<span lang="ar">${t}</span>`, KLS = ['7', '8', '9'], ROM = { 7: 1, 8: 2, 9: 3 };
  /* warna setiap jenis, sama seperti di bukunya */
  const WARNA = { 'Tsulatsi mujarrad': '#2a4d86', 'Ruba’i mujarrad': '#66661f', 'Tsulatsi mazid satu huruf': '#1f6a4c', 'Tsulatsi mazid dua huruf': '#6b3d72', 'Tsulatsi mazid tiga huruf': '#b13a21', 'Ruba’i mazid': '#d5a031', 'Mudha’af': '#b13a21', Mitsal: '#2a4d86', Ajwaf: '#1f6a4c', Naqish: '#d5a031', 'Lafif maqrun': '#6b3d72', Multawi: '#66661f' };
  const warna = j => { if (!WARNA[j]) throw Error('jenis tanpa warna: ' + j); return `--w:${WARNA[j]}${WARNA[j] === '#d5a031' ? ';--wt:#22150a' : ''}`; };
  const mb = b => (b / 1048576).toFixed(1).replace('.', ',') + ' MB', gbr = (k, h) => `/buku/${k}/h/${h}.webp?b=${BK[k].v}`;
  const pdf = k => `/buku/pelajaran-shorof-kelas-${k}.pdf`, unduh = k => `href="${pdf(k)}" download="Pelajaran Shorof Kelas ${k} 2026-2027.pdf"`;
  const dars = k => BK[k].isi.flatMap(b => b.isi.filter(x => x.d));
  KLS.forEach(k => { if (BG[k].v !== BK[k].v) throw Error(`bagian.json kelas ${k} dari edisi lain: jalankan bagian.py lagi`); });
  /* bagian yang berupa tulisan, sebagai teks untuk layar sempit */
  const no = (n, isi, kls, ar) => `<p class="${kls}${n ? ' no' : ''}"${ar ? ' lang="ar"' : ''}>${n ? `<i>${n}</i><span>${isi}</span>` : isi}</p>`;
  const KELAS = { K: 'kd', P: 'pr', C: 'ct', A: 'ct', M: 'ul', R: 'rj' };
  /* rangkaian perubahan (asal ← hasil) dan ungkapan Arab yang pendek tidak dipenggal di tengah */
  const huruf = s => s.replace(/<[^>]+>|[\u064b-\u0652\u0670]/g, '').length, utuh = s => huruf(s) <= 30 ? `<span class="ut">${s}</span>` : s;
  const rantai = s => s.split(' • ').map(utuh).join(' • '), dalamId = s => s.replace(/<b lang="ar" dir="rtl">(.*?)<\/b>/g, (m, t) => huruf(t) <= 30 ? `<b class="ut" lang="ar" dir="rtl">${t}</b>` : m);
  const teks = t => t.map(x => {
    let [j, a, b, n, pil] = x; if (j === 'C' || j === 'A') a = rantai(a); else if (j === 'I' || j === 'L' || j === 'c') a = dalamId(a); else if (j === 'D') b = dalamId(b); else if (j === 'J' && b) b = b.split(' / ').map(utuh).join(' / ');
    if (j === 'H') return `<h3>${pil || n ? `<i lang="ar">${pil || n}</i>` : ''}<span lang="ar">${a}</span>${b ? `<small>${b}</small>` : ''}</h3>`;
    if (j === 'U') return `<h4 class="un" lang="ar">${n ? `<i>${n}</i>` : ''}<span>${a}</span></h4>`;
    if (j === 'J') return `<h4 class="jk" lang="ar"><i>${n}</i><span>${a}</span></h4>${b ? `<p class="as" lang="ar">${pil ? `<small>${pil}</small> ` : ''}${b}</p>` : ''}`;
    if (j === 'B') return `<h4 class="bs"><span lang="ar">${a}</span><small>${b}</small></h4>`;
    if (j === 'D') return `<div class="dw"><p lang="ar">${a}</p><p>${b}</p></div>`;
    /* tabel mashdar, isim fa'il, isim zaman: nama barisnya di atas katanya, jadi tiga kolomnya memakai seluruh lebar layar */
    if (j === 'T') { const pj = Math.max(...b.flatMap(g => g[2].flatMap(r => r[1].map(w => w[0].replace(/[\u064b-\u0652\u0670]/g, '').length)))); return `<table class="tt${pj > 10 ? ' pj' : ''}" lang="ar" dir="rtl"><thead><tr>${a.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead>${b.map(g => `<tbody><tr class="gr"><th colspan="3" scope="rowgroup"><span>${g[0]}</span> <small>${g[1]}</small></th></tr>${g[2].map(r => `<tr>${r[1].map(w => `<td${w[1] ? ' class="ub"' : ''}>${w[0]}${r[0] ? `<small>${r[0]}</small>` : ''}</td>`).join('')}</tr>`).join('')}</tbody>`).join('')}</table>`; }
    if (KELAS[j]) return no(b, a, KELAS[j], true);
    if (j === 'I' || j === 'L' || j === 'c') return no(b, a, j === 'I' ? 'in' : j === 'L' ? 'in pm' : 'kc');
    throw Error('jenis tulisan tak dikenal: ' + j);
  }).join('');
  const RINGKAS = {
    7: `Fi’il shahih. ${dars(7).length} bab, dari tsulatsi mujarrad sampai ruba’i mazid, didahului dhamir dan wazan.`,
    8: `Mudha’af dan fi’il mu’tal. ${dars(8).length} dars di enam bab mujarrad dan tiga bab mazid satu huruf, dengan kaidah 1 sampai 41.`,
    9: `Bab mazid sampai ${ar('اِفْعَالَّ')}. ${dars(9).length} dars, lalu isim tafdhil, macam mashdar, jamak taksir, dan nun taukid.`
  };
  const judul = k => `Pelajaran Shorof Kelas ${k}`;

  /* ------------------------------------------------------------ rak */
  const contoh = dars(8).find(x => x.d === 4), KET4 = ['Bentuk pokok, madhi, dan mudhari’', 'Lanjutan tabelnya, sampai majhul', 'Kaidah i’lal dan contoh lain', 'Tadribat, 18 soal'];
  if (contoh.n !== 4 || contoh.td !== contoh.h + 3) throw Error('dars contoh di rak berubah susunannya');
  tulis('buku/index.html', `${kepala({ judul: 'Buku Pelajaran Shorof kelas 7, 8, dan 9 | Hizbullah Afdhal', url: '/buku/', og: 'buku', meta: `Tiga buku Pelajaran Shorof untuk kelas 7, 8, dan 9, disusun dari Kitab at-Tashrif: ${KLS.reduce((s, k) => s + dars(k).length, 0)} dars dengan tabel tashrif, kaidah, dan tadribat. Bisa dibaca langsung atau diunduh sebagai PDF.`, ogJudul: 'Buku Pelajaran Shorof', ogKet: 'Kelas 7, 8, dan 9, disusun dari Kitab at-Tashrif. Bisa dibaca langsung atau diunduh.', ogAlt: 'Sampul tiga buku Pelajaran Shorof',
    ekstra: `<link rel="stylesheet" href="/aset/buku.css?v=${VER}">\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': KLS.map(k => ({ '@type': 'Book', name: judul(k), url: `${SITUS}/buku/${k}/`, author: { '@type': 'Person', name: 'Hizbullah Afdhal', url: SITUS + '/' }, inLanguage: ['id', 'ar'], numberOfPages: BK[k].hal, bookFormat: 'https://schema.org/EBook', about: 'Ilmu sharaf', isBasedOn: `Kitab at-Tashrif jilid ${ROM[k]}, Syaikh Hasan bin Ahmad`, image: `${SITUS}/buku/${k}/sampul.webp` })) })}</script>\n` })}
<body id="atas">
${bilah(false, '/buku/')}
<main id="isi">
<section class="rak-b" aria-labelledby="judul-b">
  <div class="lapis">
    <div class="kpl-rb"><h1 id="judul-b">Buku Pelajaran Shorof</h1><p class="uraian">Tiga buku untuk tahun pelajaran 2026/2027, disusun dari tiga jilid Kitab at-Tashrif. Baca langsung di sini, atau unduh PDF-nya untuk dicetak.</p></div>
    <ul class="deret-b">
${KLS.map((k, i) => `      <li style="--tb:${(BK[k].hal * .0125).toFixed(2)}rem">
        <a class="bk" href="/buku/${k}/" tabindex="-1" aria-hidden="true"><span class="bdn"><img src="/buku/${k}/sampul.webp?b=${BK[k].v}" width="720" height="${Math.round(720 * BK[k].t / BK[k].l)}" alt=""${i ? '' : ' fetchpriority="high"'}><i class="pg"></i></span></a>
        <div class="kt-b">
          <h2><a href="/buku/${k}/">Kelas ${k}</a></h2>
          <p>${RINGKAS[k]}</p>
          <p class="ktr">Kitab at-Tashrif jilid ${ROM[k]}, ${BK[k].hal} halaman</p>
          <div class="aksi"><a class="tombol" href="/buku/${k}/" data-buku="${k}">Baca</a><a ${unduh(k)}>Unduh PDF, ${mb(BK[k].byte)}</a></div>
          <p class="kl-b"><a href="/${k}/">Semua bahan kelas ${k}</a></p>
        </div>
      </li>`).join('\n')}
    </ul>
  </div>
</section>
<section class="bab kertas" aria-labelledby="judul-4">
  <div class="lapis">
    <div class="kepala"><div class="lafal">${lafal(K.bab.buku, 'muncul', K.bab.buku.t)}<p><span>Wazan<span lang="ar">${K.bab.buku.wazan}</span></span><span>Akar<span lang="ar">${K.bab.buku.akar}</span></span></p></div>
    <div><h2 id="judul-4">Satu dars, empat halaman</h2><p class="uraian">Susunannya sama dari dars pertama sampai terakhir. Contohnya ${ar(contoh.ar)}, dars 4 di buku kelas 8. Kalau kaidahnya panjang, ditambah satu halaman lagi.</p></div></div>
    <ol class="empat">${KET4.map((t, i) => `<li><a href="/buku/8/#h${contoh.h + i}"><img src="/buku/8/kecil-${i + 1}.webp?b=${BK[8].v}" width="480" height="${Math.round(480 * BK[8].t / BK[8].l)}" alt="Halaman ${contoh.h + i} buku kelas 8" loading="lazy" decoding="async"><span>${t}</span></a></li>`).join('')}</ol>
    <div class="dua-kol sambung-b"><h3>Tersambung ke situs ini</h3><div><p>Di setiap dars ada tautan ke tabel interaktifnya di <a href="/kamus/">Kamus Tashrif</a>, tempat setiap kata bisa diketuk untuk melihat asalnya, dan ke <a href="/latihan/">lembar latihan</a> dengan tabel kosong untuk fi’il yang sama. Tabel di buku ini juga sama dengan aplikasi <a href="/tashrif/">Kitab at-Tashrif</a>.</p></div></div>
    <p class="catatan">Menemukan salah ketik? <a href="mailto:${EMAIL}?subject=${encodeURIComponent('Koreksi buku Pelajaran Shorof')}">Kirim koreksinya</a> dengan menyebut kelas dan nomor halamannya.</p>
  </div>
</section>
</main>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/situs.js?v=${VER}"></script>
<script src="/aset/buku.js?v=${VER}"></script>
</body>
</html>
`);

  /* ------------------------------------------------------------ pembaca */
  const IK = { mundur: 'M15 5l-7 7 7 7', maju: 'M9 5l7 7-7 7', kecil: 'M5 12h14', besar: 'M12 5v14M5 12h14', penuh: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', keluar: 'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5', putar: 'M4 12a8 8 0 1 1 2.6 5.9M4 20v-4.6h4.6' };
  const ikon = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${IK[n]}"/></svg>`;
  KLS.forEach(k => {
    const B = BK[k], D = dars(k), url = `/buku/${k}/`, awal = {}; B.isi.forEach(b => { (awal[b.h] = awal[b.h] || []).push(['bag', b]); b.isi.forEach(x => (awal[x.h] = awal[x.h] || []).push([x.d ? 'dars' : 'isi', x])); });
    /* nama lengkap setiap halaman untuk teks pengganti gambar */
    let kini = null; const alt = B.nama.map((n, i) => { const h = i + 1, a = (awal[h] || []).at(-1); if (a) kini = a; const x = kini && kini[1]; return `Halaman ${h}${x && x.d ? `, dars ${x.d} ${x.ar}` : ''}: ${n}`; });
    const barisD = x => x.d ? `<li><a href="#h${x.h}" data-h="${x.h}"><i style="${warna(x.jns)}">${x.d}</i><span class="nd"><span lang="ar">${x.ar}</span><small>${x.jns}</small></span><b>${x.h}</b></a></li>` : `<li><a class="bs" href="#h${x.h}" data-h="${x.h}"><span class="nd">${x.t.replace(/(\p{Script=Arabic}[\p{Script=Arabic}\s\p{M}]*\p{Script=Arabic}\p{M}*)/gu, '<span lang="ar">$1</span>')}</span><b>${x.h}</b></a></li>`;
    const rapi = t => t.replace(/(\p{Script=Arabic}[\p{Script=Arabic}\s\p{M}]*\p{Script=Arabic}\p{M}*)/gu, '<span lang="ar">$1</span>');
    const daftar = B.isi.map(b => b.isi.length ? `<section><h3><a href="#h${b.h}" data-h="${b.h}">${rapi(b.t)}</a></h3><ol>${b.isi.map(barisD).join('')}</ol></section>` : `<section class="tg"><ol><li><a class="bs" href="#h${b.h}" data-h="${b.h}"><span class="nd">${rapi(b.t)}</span><b>${b.h}</b></a></li></ol></section>`).join('\n');
    const kepalaD = x => `<header class="jd-dars" id="dars-${x.d}" style="${warna(x.jns)}"><h3><i>Dars ${x.d}</i> <span lang="ar">${x.ar}</span></h3><p>${x.arti ? `${x.jns}, artinya ${x.arti.toLowerCase().replace(/ \/ /g, ' atau ')}` : x.jns}</p><p class="ke"><a href="/kamus/${x.id}/">Ketuk tabelnya di Kamus</a><a href="/latihan/?f=${x.id}">Cetak tabel kosongnya</a><a href="#h${x.td}">Tadribat, halaman ${x.td}</a></p></header>`;
    /* letak bagian-bagian di setiap halaman, dalam perseribu lebar dan tinggi halaman. Huruf di depannya: g gambar, k kotak-kotak, t tulisan */
    const BH = BG[k].h, pola = [], TK = {}, kotak = e => { const c = JSON.stringify(e.k.map(x => x[0] === 'r' ? [0, ...x[1]] : [1, ...x[1]])); let i = pola.indexOf(c); if (i < 0) i = pola.push(c) - 1; return i; };
    let wkini = ''; const warnaHal = B.nama.map((n, i) => { const a = (awal[i + 1] || []).at(-1); if (a) wkini = a[1].d ? warna(a[1].jns) : ''; return wkini; });
    const dataG = h => (BH[h] || []).map((e, i) => { if (e.j === 't') TK[h + '.' + i] = `<div class="tk"${warnaHal[h - 1] ? ` style="${warnaHal[h - 1]}"` : ''}>${teks(e.t)}</div>`; return (e.j === 'k' ? 'k' + kotak(e) + ':' : e.j) + e.r.map(r => r.join(',')).join('+'); }).join(';');
    const halaman = B.nama.map((n, i) => { const h = i + 1, T = B.tautan[h] || [], a = awal[h] || [], bag = a.find(x => x[0] === 'bag' && /^Semester/.test(x[1].t)), d = a.find(x => x[0] === 'dars');
      return `${bag ? `<h2 class="jd-bag" id="${/1/.test(bag[1].t) ? 'semester-1' : 'semester-2'}">${bag[1].t}</h2>\n` : ''}${d ? kepalaD(d[1]) + '\n' : ''}<figure class="hl" id="h${h}"${BH[h] ? ` data-g="${dataG(h)}"` : ''}><div><img src="${gbr(k, h)}" width="${B.l}" height="${B.t}" alt="${esc(alt[i])}"${h < 3 ? '' : ' loading="lazy"'} decoding="async">${T.map(t => `<a href="#h${t[4]}" style="left:${t[0]}%;top:${t[1]}%;width:${t[2]}%;height:${t[3]}%" aria-label="Ke halaman ${t[4]}"></a>`).join('')}</div><figcaption><b>${h}</b><span>${rapi(n)}</span>${BH[h] ? `<button class="besar-h" type="button" aria-label="Perbesar halaman ${h}">Perbesar</button>` : ''}<button class="cetak-h" type="button" data-h="${h}" aria-label="Cetak halaman ${h}">Cetak</button></figcaption></figure>`; }).join('\n');
    tulis(`buku/${k}/teks.json`, JSON.stringify(TK));
    tulis(`buku/${k}/index.html`, `${kepala({ judul: `${judul(k)}: baca dan unduh | Hizbullah Afdhal`, url, og: 'buku-' + k, meta: `Buku ${judul(k)} (semester 1 dan 2, 2026/2027), disusun dari Kitab at-Tashrif jilid ${ROM[k]}: ${D.length} dars, ${B.hal} halaman, dengan tabel tashrif, ${k === '7' ? 'keterangan bab' : 'kaidah i’lal'}, contoh, dan tadribat.`, ogJudul: judul(k), ogKet: `${D.length} dars, ${B.hal} halaman, dengan tadribat di setiap dars. Bisa dibaca langsung atau diunduh.`, ogAlt: `Sampul buku ${judul(k)}`, ekstra: `<link rel="stylesheet" href="/aset/buku.css?v=${VER}">\n` })}
<body id="atas" class="hal-buku bar-tetap">
${bilah(false, '/buku/')}
<main id="isi" class="buku-h" data-kelas="${k}" data-hal="${B.hal}">
  <div class="sisi-b">
    <div class="kpl-b">
      <img src="/buku/${k}/sampul.webp?b=${B.v}" width="720" height="${Math.round(720 * B.t / B.l)}" alt="">
      <div><h1>${judul(k)}</h1><p>Kitab at-Tashrif jilid ${ROM[k]}</p><p>${D.length} dars, ${B.hal} halaman</p><p class="und"><a ${unduh(k)}>Unduh PDF, ${mb(B.byte)}</a></p></div>
    </div>
    <nav class="kls-b" aria-label="Buku lain"><a href="/buku/">Semua buku</a>${KLS.map(q => `<a href="/buku/${q}/"${q === k ? ' aria-current="page"' : ''}>Kelas ${q}</a>`).join('')}</nav>
    <nav class="isi-b" aria-label="Daftar isi">
      <h2>Daftar isi</h2>
${daftar}
    </nav>
  </div>
  <div class="baca-b">
    <p class="sr">Setiap halaman di bawah ini berupa gambar. Untuk pembaca layar, unduh PDF-nya.</p>
    <p class="petunjuk-b" hidden>Ketuk tabelnya supaya lebih besar</p>
    <p class="lanjut-b" hidden><a href="#h1">Lanjutkan di halaman <b></b></a></p>
    <div class="alat-b" role="group" aria-label="Alat baca">
      <button class="buka-i" type="button" aria-haspopup="dialog">Daftar isi</button>
      <button class="mdr" type="button" aria-label="Halaman sebelumnya">${ikon('mundur')}</button>
      <form class="ke-hal"><label><span class="sr">Ke halaman</span><input name="h" type="text" inputmode="numeric" autocomplete="off" value="1" size="3"></label><span>dari ${B.hal}</span></form>
      <button class="mju" type="button" aria-label="Halaman berikutnya">${ikon('maju')}</button>
      <button class="zm" type="button" data-z="-1" aria-label="Perkecil halaman">${ikon('kecil')}</button>
      <button class="zm" type="button" data-z="1" aria-label="Perbesar halaman">${ikon('besar')}</button>
      <button class="lp" type="button" aria-pressed="false" aria-label="Layar penuh" hidden>${ikon('penuh')}${ikon('keluar')}</button>
    </div>
    <div class="hal-b">
${halaman}
    </div>
  </div>
</main>
<dialog class="lup" aria-labelledby="ket-lup" data-teks="/buku/${k}/teks.json?v=${VER}" data-pola='${JSON.stringify(pola.map(x => JSON.parse(x)))}'>
  <div class="rel-l"></div>
  <div class="alat-l">
    <button class="tutup-l" type="button">Tutup</button>
    <p id="ket-lup" aria-live="polite"><b></b><span></span></p>
    <button class="putar-l" type="button" aria-pressed="false" hidden>${ikon('putar')}<span>Putar</span></button>
    <button class="mdr" type="button" aria-label="Bagian sebelumnya">${ikon('mundur')}</button>
    <button class="mju" type="button" aria-label="Bagian berikutnya">${ikon('maju')}</button>
  </div>
</dialog>
<dialog class="daftar-b" aria-labelledby="jd-db"><div class="dalam"><div class="atas"><h2 id="jd-db">Daftar isi</h2><button class="tutup" type="button">Tutup</button></div></div></dialog>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/situs.js?v=${VER}"></script>
<script src="/aset/buku.js?v=${VER}"></script>
</body>
</html>
`);
  });
  /* halaman buku untuk setiap fi'il: dipakai Kamus Tashrif */
  const DI = {}; KLS.forEach(k => dars(k).forEach(x => { DI[x.id] = { k, h: x.h, td: x.td, d: x.d }; }));
  return { DI, KLS, dars, judul, warna, unduh, mb, jumlah: KLS.reduce((s, k) => s + dars(k).length, 0) };
};
