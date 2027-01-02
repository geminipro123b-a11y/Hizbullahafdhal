/* /7/, /8/, /9/ = satu halaman untuk setiap kelas, dengan alamat yang cukup pendek untuk ditulis di papan tulis.
   Isinya buku, aplikasi, dan alat yang dipakai kelas itu, lalu daftar dars per semester.
   Setiap dars punya empat tautan: halaman bukunya, tabel di Kamus Tashrif, lembar latihan, dan tadribatnya.
   Gaya dan skripnya ada di buku.css dan buku.js. */
module.exports = ({ BK, KM, buku, kamus, seni, tulis, kepala, bilah, kaki, esc, VER, SITUS }) => {
  const ROM = { 7: 1, 8: 2, 9: 3 }, kecil = s => s[0].toLowerCase() + s.slice(1), atau = s => s.toLowerCase().replace(/ \/ /g, ' atau ');
  const ALAT = {
    7: [['tashrif', 'Kitab at-Tashrif', 'Latihan di aplikasi', '/tashrif/?kelas=7'], ['latihan', 'Lembar latihan', 'Cetak soal dan kuncinya', '/latihan/?f=bab-1'], ['sirah', 'Sirah Nabawiyah', 'Belajar dan ujian', '/sirah/'], ['peta', 'Peta Sirah', 'Peristiwa di atas peta', '/peta/']],
    8: [['tashrif', 'Kitab at-Tashrif', 'Latihan di aplikasi', '/tashrif/?kelas=8'], ['latihan', 'Lembar latihan', 'Cetak soal dan kuncinya', '/latihan/?f=farra'], ['kaidah', 'Kaidah I’lal', '41 kaidah dan contohnya', '/kaidah/'], ['nafas', 'NAFAS', 'IPA, sistem pernapasan', '/nafas/']],
    9: [['tashrif', 'Kitab at-Tashrif', 'Latihan di aplikasi', '/tashrif/?kelas=9'], ['latihan', 'Lembar latihan', 'Cetak soal dan kuncinya', '/latihan/?f=taaddada'], ['kaidah', 'Kaidah I’lal', '41 kaidah dan contohnya', '/kaidah/'], ['kata', 'Kata hari ini', 'Satu fi’il setiap hari', '/kata/']]
  };
  const PK = Object.fromEntries(kamus.P.map(d => [d.id, d]));
  buku.KLS.forEach(k => {
    const B = BK[k], url = `/${k}/`, D = buku.dars(k), S = B.isi.filter(b => /^Semester/.test(b.t)), jml = S.map(b => b.isi.filter(x => x.d).length);
    ALAT[k].forEach(a => { const f = (/[?]f=(.+)$/.exec(a[3]) || [])[1]; if (f && !(PK[f] && PK[f].k === +k)) throw Error('fi’il contoh lembar latihan salah kelas: ' + f); });
    if (S.length !== 2 || jml[0] + jml[1] !== D.length) throw Error('semester kelas ' + k + ' tidak lengkap');
    const arti = x => { const d = PK[x.id]; return d.bab ? `Seperti <span lang="ar">${d.contohUtama[0]}</span>, ${kecil(d.contohUtama[1])}` : x.arti ? atau(x.arti)[0].toUpperCase() + atau(x.arti).slice(1) : ''; };
    const kartu = (x, unit) => `<li id="dars-${x.d}" data-h="${x.h}" style="${buku.warna(x.jns)}"><a class="jd" href="/buku/${k}/#h${x.h}"><i>${x.d}</i><span lang="ar">${x.ar}</span><small>hlm. ${x.h}</small></a><p>${[arti(x), k === '7' || unit ? '' : x.jns].filter(Boolean).join('. ')}</p><div class="ke"><a href="/buku/${k}/#h${x.h}" aria-label="Buku, dars ${x.d}">Buku</a><a href="/kamus/${x.id}/" aria-label="Tabel tashrif, dars ${x.d}">Tabel</a><a href="/latihan/?f=${x.id}" aria-label="Lembar latihan, dars ${x.d}">Latihan</a><a href="/buku/${k}/#h${x.td}" aria-label="Tadribat, dars ${x.d}">Tadribat</a></div></li>`;
    const rapi = t => t.replace(/(\p{Script=Arabic}[\p{Script=Arabic}\s\p{M}]*\p{Script=Arabic}\p{M}*)/gu, '<span lang="ar">$1</span>');
    const semester = (b, i) => { let unit = ''; const L = b.isi.filter(x => !x.d && !/^Unit /.test(x.t)), pel = [...(i ? [] : B.isi.filter(x => x.t === 'Pengantar').flatMap(x => x.isi)), ...L];
      return `<section class="smt-i" id="semester-${i + 1}" aria-labelledby="js-${i + 1}"><h3 class="sr" id="js-${i + 1}">Semester ${i + 1}</h3>
      <ol class="ds">${b.isi.map(x => x.d ? kartu(x, unit) : /^Unit /.test(x.t) ? (unit = x.t, `<li class="un"><h4><a href="/buku/${k}/#h${x.h}">${rapi(x.t)}</a></h4></li>`) : '').filter(Boolean).join('\n')}</ol>
      <div class="lain-ds"><h4>Halaman lain di bukunya</h4><ul>${pel.map(x => `<li><a href="/buku/${k}/#h${x.h}">${rapi(x.t)}</a> <small>${x.h}</small></li>`).join('')}</ul></div></section>`; };
    const alamat = SITUS.replace('https://', '') + '/' + k, pesan = `Halaman kelas ${k}: buku, tabel, dan latihan shorof. ${SITUS}/${k}`;
    tulis(`${k}/index.html`, `${kepala({ judul: `Kelas ${k}: buku, tabel, dan latihan shorof | Hizbullah Afdhal`, url, og: 'kelas-' + k, meta: `Semua bahan shorof kelas ${k} di satu halaman: Buku Pelajaran Shorof, ${D.length} dars dengan tabel tashrif dan tadribatnya, lembar latihan, dan aplikasi Kitab at-Tashrif.`, ogJudul: `Kelas ${k}`, ogKet: `Buku, tabel, dan latihan shorof kelas ${k} di satu halaman.`, ogAlt: `Sampul buku Pelajaran Shorof Kelas ${k}`, ekstra: `<link rel="stylesheet" href="/aset/buku.css?v=${VER}">\n` })}
<body id="atas" class="hal-kelas">
${bilah(false, url)}
<main id="isi" class="kelas-h" data-kelas="${k}">
<section class="atas-kl" aria-labelledby="jd-kl">
  <div class="lapis">
    <a class="bk" href="/buku/${k}/" tabindex="-1" aria-hidden="true" style="--tb:${(B.hal * .0125).toFixed(2)}rem"><span class="bdn"><img src="/buku/${k}/sampul.webp?b=${B.v}" width="720" height="${Math.round(720 * B.t / B.l)}" alt="" fetchpriority="high"><i class="pg"></i></span></a>
    <div class="nm-kl">
      <h1 id="jd-kl">Kelas ${k}</h1>
      <p>${D.length} dars shorof dari Kitab <span class="nb">at-Tashrif</span> <span class="nb">jilid ${ROM[k]}</span>: bukunya, tabelnya, dan latihannya.</p>
      <div class="aksi"><a class="tombol" href="/buku/${k}/" data-buku="${k}">Baca bukunya</a><a ${buku.unduh(k)}>Unduh PDF, ${buku.mb(B.byte)}</a></div>
    </div>
    <ul class="alat-kl">${ALAT[k].map(a => `<li><a href="${a[3]}">${seni(a[0]).replace(' loading="lazy"', '')}<b>${a[1].replace('at-Tashrif', '<span class="nb">at-Tashrif</span>')}</b><span>${a[2]}</span></a></li>`).join('')}</ul>
  </div>
</section>
<section class="bab kertas dars-kl" aria-labelledby="jd-ds">
  <div class="lapis">
    <div class="kpl-ds"><h2 class="judul-2" id="jd-ds">Semua dars</h2><div class="smt" role="group" aria-label="Pilih semester">${[1, 2].map(s => `<button type="button" data-s="${s}" aria-pressed="${s === 1}">Semester ${s}</button>`).join('')}</div></div>
    ${S.map(semester).join('\n    ')}
    <p class="catatan">Mencari kata lain? <a href="/kamus/">Ketik di Kamus Tashrif</a>, lalu lihat akar dan asal-usulnya.</p>
  </div>
</section>
<section class="bab bagi-kl" aria-labelledby="jd-bg">
  <div class="lapis">
    <h2 class="judul-2" id="jd-bg">Bagikan ke kelas</h2>
    <p class="alm">${alamat.replace('/', '<wbr>/')}</p>
    <div class="aksi"><a class="tombol" href="https://wa.me/?text=${encodeURIComponent(pesan)}" target="_blank" rel="noopener">Kirim ke WhatsApp</a><button class="salin" type="button" data-salin="${SITUS}/${k}">Salin alamat</button></div>
    <p class="lain-kl">Kelas lain: ${buku.KLS.filter(x => x !== k).map(x => `<a href="/${x}/">Kelas ${x}</a>`).join(' ')}</p>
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
  });
};
