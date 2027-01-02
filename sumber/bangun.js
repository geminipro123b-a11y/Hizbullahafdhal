/* Menyusun seluruh halaman situs. Di repo: node sumber/bangun.js */
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..'), OUT = fs.existsSync(path.join(ROOT, 'dist')) ? path.join(ROOT, 'dist') : ROOT;
const bahan = (...f) => f.map(x => path.join(ROOT, x)).concat(f.map(x => path.join(__dirname, path.basename(x)))).find(x => fs.existsSync(x));
const CSS = bahan('src/gaya.css', 'aset/gaya.css'), JS = bahan('src/situs.js', 'aset/situs.js');
const I = require('./isi.js'); const { SITUS, EMAIL, EXEC, angka, kisah, kisahPenuh, kitab, karya, halaman, id, ar, tentang, tentangSiap } = I;
/* Halaman Tentang saya baru ditautkan setelah semua isiannya lengkap. PRATINJAU=1 menampilkannya lebih awal, khusus untuk pratinjau pribadi. */
const ADA_TENTANG = tentangSiap || !!process.env.PRATINJAU;
const K = JSON.parse(fs.readFileSync(bahan('build/kata.json'), 'utf8'));
const P = JSON.parse(fs.readFileSync(bahan('build/peta.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(bahan('build/harian.json'), 'utf8'));
const KM = JSON.parse(fs.readFileSync(bahan('build/kamus.json'), 'utf8')), JSK = bahan('src/kamus.js', 'aset/kamus.js'), JSL = bahan('src/latihan.js', 'aset/latihan.js'), CSL = bahan('src/latihan.css', 'aset/latihan.css'), JSD = bahan('src/kaidah.js', 'aset/kaidah.js'), CSD = bahan('src/kaidah.css', 'aset/kaidah.css');
const BK = JSON.parse(fs.readFileSync(bahan('build/buku.json'), 'utf8')), BGS = fs.readFileSync(bahan('build/bagian.json'), 'utf8'), BG = JSON.parse(BGS), JSB = bahan('src/buku.js', 'aset/buku.js'), CSB = bahan('src/buku.css', 'aset/buku.css');
const tulis = (f, s) => { const p = path.join(OUT, f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, s); };
const rapat = s => s.replace('&', '&amp;').replace(/at-Tashrif/g, '<span style="white-space:nowrap">at-Tashrif</span>').replace(/Guru–Musyrif/g, '<span style="white-space:nowrap">Guru–Musyrif</span>');
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
/* berganti setiap kali isi atau susunan situs berubah, termasuk berkas ini sendiri */
const VER = require('crypto').createHash('sha1').update(fs.readFileSync(__filename)).update(fs.readFileSync(path.join(__dirname, 'isi.js'))).update(fs.readFileSync(bahan('src/sw.js', 'sumber/sw.js'))).update(fs.readFileSync(CSS)).update(fs.readFileSync(JS)).update(JSON.stringify(K)).update(JSON.stringify(P)).update(JSON.stringify(kisah)).update(JSON.stringify(kisahPenuh)).update(JSON.stringify(H)).update(JSON.stringify(KM)).update(fs.readFileSync(JSK)).update(fs.readFileSync(bahan('src/halaman-kamus.js', 'sumber/halaman-kamus.js'))).update(fs.readFileSync(JSL)).update(fs.readFileSync(CSL)).update(fs.readFileSync(bahan('src/halaman-latihan.js', 'sumber/halaman-latihan.js'))).update(fs.readFileSync(JSD)).update(fs.readFileSync(CSD)).update(fs.readFileSync(bahan('src/halaman-kaidah.js', 'sumber/halaman-kaidah.js'))).update(fs.readFileSync(bahan('src/isi-kaidah.js', 'sumber/isi-kaidah.js'))).update(JSON.stringify(BK)).update(BGS).update(fs.readFileSync(JSB)).update(fs.readFileSync(CSB)).update(fs.readFileSync(bahan('src/halaman-buku.js', 'sumber/halaman-buku.js'))).update(fs.readFileSync(bahan('src/halaman-kelas.js', 'sumber/halaman-kelas.js'))).digest('hex').slice(0, 8);

/* ---------- kata sebagai svg diam ---------- */
function lafal(o, cls = '', label = '', Q = K) {
  let l = 1e9, r = -1e9, t = 1e9, b = -1e9;
  o.u.forEach(u => { const B = Q.Bd[u[0]]; l = Math.min(l, u[1] + B[0]); r = Math.max(r, u[1] + B[2]); t = Math.min(t, u[2] + B[1]); b = Math.max(b, u[2] + B[3]); });
  l -= 14; r += 14; t -= 14; b += 14; let d = 0; const maks = Math.max(...o.u.map(u => u[4]));
  return `<svg class="aksara ${cls}" style="--l:${((r - l) / 2580).toFixed(3)}" viewBox="${l} ${t} ${r - l} ${b - t}" role="img" aria-label="${esc(label || o.t)}">${o.u.map(u => `<g transform="translate(${u[1]} ${u[2]})"><path class="${u[3]}"${u[3] === 'h' ? ` style="--d:${u[4]}"` : ''} d="${Q.G[u[0]]}"/></g>`).join('')}</svg>`;
}
const akarSvg = () => { const a = K.akar['فضل']; let x = 0, s = ''; for (let i = 2; i >= 0; i--) { s += `<path class="${a[i].c}" transform="translate(${x} 0)" d="${K.G[a[i].g]}"/>`; x += a[i].w + (i ? 380 : 0); } return `<svg class="aksara" viewBox="-160 -1220 ${x + 320} 1740" role="img" aria-label="Tiga huruf akar: fa, dhad, lam">${s}</svg>`; };

/* ---------- potongan bersama ---------- */
const gbr = (n, alt, o = {}) => fs.existsSync(path.join(OUT, `aset/gambar/${n}-1600.webp`))
  ? `<img src="/aset/gambar/${n}-800.webp" srcset="/aset/gambar/${n}-800.webp 800w, /aset/gambar/${n}-1600.webp 1600w" sizes="${o.sizes || '(max-width: 48rem) 94vw, 62vw'}" width="1600" height="1000" alt="${esc(alt)}"${o.segera ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`
  : `<img src="/aset/gambar/${n}.webp" width="640" height="1313" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const layar = (n, ket, alt, o = {}) => { const b = fs.existsSync(path.join(OUT, `aset/gambar/${n}-1600.webp`)) ? `/aset/gambar/${n}-1600.webp` : `/aset/gambar/${n}.webp`; return `<figure class="layar${o.cls ? ' ' + o.cls : ''}"><button type="button" data-besar="${b}" aria-label="Perbesar gambar: ${esc(alt)}">${gbr(n, alt, o)}</button><figcaption>${ket}</figcaption></figure>`; };

/* kaligrafi kecil di menu: disimpan sebagai berkas gambar supaya tidak diulang di setiap halaman */
const WARNA = { r: '#dcaa45', a: '#5cbda2', h: '#ea7257' }, sudahSeni = {};
const seni = k => {
  if (!sudahSeni[k]) {
    const s = lafal(K.bab[k]), vb = /viewBox="([^"]+)"/.exec(s)[1], [, , w, t] = vb.split(' ').map(Number);
    tulis(`aset/seni/${k}.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}">${s.slice(s.indexOf('>') + 1).replace(/ class="(\w+)"/g, (m, c) => ` fill="${WARNA[c === 'tr' ? 'r' : c === 'ta' ? 'a' : c[0]]}"`).replace(/ style="[^"]*"/g, '')}\n`);
    sudahSeni[k] = `<img class="seni" src="/aset/seni/${k}.svg?v=${VER}" width="${Math.round(w / 10)}" height="${Math.round(t / 10)}" alt="" loading="lazy" decoding="async">`;
  }
  return sudahSeni[k];
};
/* menu utama. s = bagian di halaman utama; anak = tautan kecil di bawahnya pada menu ponsel */
const NAV = [
  { u: '/buku/', t: 'Buku', p: 'Buku Shorof', l: 'buku', anak: [['/7/', 'Halaman kelas 7'], ['/8/', 'Kelas 8'], ['/9/', 'Kelas 9']] }, { u: '/kamus/', t: 'Kamus', p: 'Kamus Tashrif', l: 'kamus' }, { u: '/kaidah/', t: 'Kaidah', p: 'Kaidah I’lal', l: 'kaidah' }, { u: '/kata/', t: 'Kata hari ini', l: 'kata' }, { u: '/latihan/', t: 'Latihan', p: 'Lembar latihan', l: 'latihan' }, { u: '/peta/', t: 'Peta Sirah', l: 'peta' },
  { u: '#semua', t: 'Karya', p: 'Semua karya', l: 'android', anak: [['#shorof', 'Shorof'], ['#sirah', 'Sirah'], ['#aqidah', 'Aqidah'], ['#nafas', 'NAFAS'], ['#sistem', 'Sistem sekolah']] },
  ...(ADA_TENTANG ? [{ u: '/tentang/', t: 'Tentang', p: 'Tentang saya', l: 'guru' }] : []), { u: '#kontak', t: 'Kontak', l: 'kontak' }
];
const arah = (u, dasar) => u[0] === '/' ? u : `${dasar ? '' : '/'}${u}`;
/* dasar = halaman utama; kini = alamat halaman yang sedang dibuka */
const bilah = (dasar, kini = '') => `<a class="lompat" href="#isi">Langsung ke isi</a>
<header class="bar">
  <a class="merek" href="${dasar ? '#atas' : '/'}"><span>Hizbullah Afdhal</span><span lang="ar" aria-hidden="true">حزب الله أفضل</span></a>
  <div class="kanan">
    <nav aria-label="Navigasi utama"><ul>${NAV.map(n => `<li><a href="${arah(n.u, dasar)}"${n.u === kini ? ' class="kini" aria-current="page"' : ''}>${n.t}</a></li>`).join('')}</ul></nav>
    <a class="tombol-app" href="${dasar ? '' : '/'}#semua" data-pintu aria-haspopup="dialog"><span class="pj">Buka aplikasi</span><span class="pd" aria-hidden="true">Aplikasi</span></a>
    <button class="tombol-menu" type="button" aria-haspopup="dialog">Menu</button>
  </div>
  <span class="maju" aria-hidden="true"></span>
</header>
<dialog class="menu" aria-label="Menu"><div class="dalam"><div class="atas"><button class="tutup" type="button">Tutup</button></div><ul>${NAV.map(n => `<li><a href="${arah(n.u, dasar)}"${n.u === kini ? ' aria-current="page"' : ''}><span>${n.p || n.t}</span>${seni(n.l)}</a>${n.anak ? `<p class="anak">${n.anak.map(a => `<a href="${arah(a[0], dasar)}">${a[1]}</a>`).join('')}</p>` : ''}</li>`).join('')}</ul></div></dialog>
<dialog class="pintu" aria-labelledby="judul-pintu"><div class="dalam">
  <div class="atas"><h2 id="judul-pintu">Buka aplikasi dan buku</h2><button class="tutup" type="button">Tutup</button></div>
  <ul>
    <li class="berkelas utama-k"><div class="nmk"><b>Halaman kelas</b><span>Buku, tabel, dan latihan di satu tempat</span></div>${seni('kelas')}<div class="kls">${[7, 8, 9].map(k => `<a href="/${k}/">Kelas ${k}</a>`).join('')}</div></li>
    <li class="berkelas"><div class="nmk"><b>Kitab at-Tashrif</b><span>Latihan di aplikasi. Pilih kelas:</span></div>${seni('tashrif')}<div class="kls">${[7, 8, 9].map(k => `<a href="/tashrif/?kelas=${k}">Kelas ${k}</a>`).join('')}</div></li>
${[['buku', 'Buku Pelajaran Shorof', 'Kelas 7, 8, dan 9', '/buku/'], ['kamus', 'Kamus Tashrif', 'Cari akar dan bentuk kata', '/kamus/'], ['kata', 'Kata hari ini', 'Satu fi’il setiap hari', '/kata/'], ['latihan', 'Lembar latihan', 'Cetak soal dan kuncinya', '/latihan/'], ['sirah', 'Sirah Nabawiyah', 'Santri kelas 7', '/sirah/'], ['peta', 'Peta Sirah', 'Untuk layar kelas', '/peta/'], ['aqidah', 'Kajian Kitab Aqidah', 'Terbuka untuk semua', '/aqidah/'], ['nafas', 'NAFAS', 'IPA kelas VIII', '/nafas/']].map(a => `    <li><a href="${a[3]}"><span class="nmk"><b>${a[1]}</b><span>${a[2]}</span></span>${seni(a[0])}</a></li>`).join('\n')}
  </ul>
  <button class="pasang" type="button" hidden>Pasang situs ini di layar HP</button>
</div></dialog>`;
const TAHUN = new Date().getFullYear();
const kaki = `<footer class="lapis kaki"><p>© 2026${TAHUN > 2026 ? '–' + TAHUN : ''} Hizbullah Afdhal</p><p>Huruf Amiri dan Alegreya. Peta dari Natural Earth, relief dari SRTM dan GMTED2010 (USGS).</p></footer>
<dialog class="besar" aria-label="Gambar diperbesar"><div class="dalam"><button type="button">Tutup</button><img alt=""><p></p></div></dialog>`;

const kepala = o => `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(o.judul)}</title>
<meta name="description" content="${esc(o.meta)}">
<link rel="canonical" href="${SITUS}${o.url}">
<meta name="theme-color" content="#1b1209">
<meta name="situs-versi" content="${VER}">
<meta property="og:type" content="${o.url === '/' ? 'profile' : 'article'}">
<meta property="og:site_name" content="Hizbullah Afdhal">
<meta property="og:locale" content="id_ID">
<meta property="og:title" content="${esc(o.ogJudul || o.judul)}">
<meta property="og:description" content="${esc(o.ogKet || o.meta)}">
<meta property="og:url" content="${SITUS}${o.url}">
<meta property="og:image" content="${SITUS}/aset/og/${o.og}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(o.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/aset/ikon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/aset/ikon-180.png">
<link rel="manifest" href="/situs.webmanifest">
<link rel="preload" href="/aset/font/alegreya-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/aset/gaya.css?v=${VER}">
${o.ekstra || ''}</head>`;

/* ================================================= halaman utama */
const HERO = K.hero, romawi = ['hizbullah'], APLIKASI = karya.filter(k => !k.st).length;
const kepalaBab = (kunci, h2, uraian, aksi = '') => { const b = K.bab[kunci]; return `<div class="kepala">
    <div class="lafal">${lafal(b, 'muncul', b.t)}<p><span>Wazan<span lang="ar">${b.wazan}</span></span><span>Akar<span lang="ar">${b.akar}</span></span></p></div>
    <div><h2>${h2}</h2><p class="uraian">${uraian}</p>${aksi}</div>
  </div>`; };
const aksi = (app, slug, teks = 'Buka aplikasi', lain = '') => `<div class="aksi"><a class="tombol" href="${app}">${teks}</a>${lain}<a href="/karya/${slug}/">Baca selengkapnya</a></div>`;
const N = kisah.length;

const utama = `${kepala({
  judul: 'Hizbullah Afdhal, S.Pd. | Guru Shorof dan Sirah', url: '/', og: 'beranda',
  meta: 'Hizbullah Afdhal, guru Shorof dan Sirah di Ma’had Urwah Bin Zubair, Maros. Membuat aplikasi belajar dan sistem sekolah untuk santri dan guru.',
  ogJudul: 'Hizbullah Afdhal, S.Pd.', ogKet: 'Guru Shorof dan Sirah di Maros, Sulawesi Selatan. Satu akar, banyak bentuk: aplikasi belajar untuk santri dan sistem untuk sekolah.', ogAlt: 'Kata Arab afdhalu dengan huruf akar berwarna emas dan nama Hizbullah Afdhal',
  ekstra: `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Hizbullah Afdhal', honorificSuffix: 'S.Pd.', jobTitle: 'Guru Shorof dan Sirah Nabawiyah', url: SITUS + '/', email: 'mailto:' + EMAIL, worksFor: { '@type': 'EducationalOrganization', name: 'Ma’had Urwah Bin Zubair', address: { '@type': 'PostalAddress', addressLocality: 'Maros', addressRegion: 'Sulawesi Selatan', addressCountry: 'ID' } }, knowsAbout: ['Shorof', 'Sirah Nabawiyah', 'Media pembelajaran', 'Google Apps Script'] })}</script>\n`
})}
<body id="atas">
${bilah(true)}

<main id="isi">

<!-- ============ PEMBUKA: tiga huruf akar menjadi sebuah nama ============ -->
<section class="pembuka" aria-label="Pembuka">
  <div class="panggung">
    <div class="kata">${akarSvg()}</div>
    <div class="bawah">
      <div class="naskah">
        <div class="on">
          <h1>Satu akar, banyak bentuk.</h1>
          <p>Saya Hizbullah Afdhal, guru Shorof dan Sirah di Ma’had Urwah Bin Zubair, Maros. Saya juga membuat aplikasi yang dipakai santri dan guru di sana.</p>
        </div>
${HERO.map((h, i) => `        <div>
          <p class="bentuk"><span>${h.nama[0].toUpperCase() + h.nama.slice(1)}</span><span lang="ar">${h.wazan}</span></p>
          <p class="arti">“${h.arti}”</p>${i === HERO.length - 1 ? `
          <p>Itulah nama belakang saya. Nama bentuknya, isim tafdhil, lahir dari akar yang sama.</p>` : ''}
        </div>`).join('\n')}
      </div>
      <nav class="cepat" aria-label="Jalan pintas">${[['buku', 'Buku', 'Buku Pelajaran Shorof', '/buku/'], ['tashrif', 'Tashrif', 'Kitab at-Tashrif', '/tashrif/'], ['kamus', 'Kamus', 'Kamus Tashrif', '/kamus/'], ['sirah', 'Sirah', 'Sirah Nabawiyah', '/sirah/']].map(a => `<a href="${a[3]}" aria-label="${a[2]}">${seni(a[0]).replace(' loading="lazy"', '')}<span>${a[1]}</span></a>`).join('')}</nav>
      <div>
        <div class="legenda" aria-label="Arti warna">
          <span><i style="--w:var(--emas)"></i>huruf akar</span>
          <span><i style="--w:var(--zamrud)"></i>tambahan</span>
          <span><i style="--w:var(--merah)"></i>harakat</span>
          <span class="ajak-hp" aria-hidden="true">gulir ↓</span>
        </div>
        <p class="ajak">Gulir untuk mengubah katanya</p>
      </div>
    </div>
    <div class="langkah" aria-hidden="true">${'<b></b>'.repeat(HERO.length + 1).replace('<b>', '<b class="on">')}</div>
  </div>
</section>

<!-- ============ PERNYATAAN DAN ANGKA ============ -->
<section class="lapis pernyataan" aria-label="Ringkasan">
  <p>Di kelas, saya mengajarkan bagaimana tiga huruf menjadi puluhan kata. Di luar kelas, polanya sama: satu kebutuhan di pondok, lalu lahir satu aplikasi. Kini ada empat belas.</p>
  <dl class="angka">
    <div><dt data-hitung="${angka.kata}">${id(angka.kata)}</dt><dd>kata tashrif yang bisa diketuk, dalam tiga jilid</dd></div>
    <div><dt data-hitung="${angka.babSirah}">${id(angka.babSirah)}</dt><dd>bab Sirah Nabawiyah dengan ${angka.soalSirah} soal</dd></div>
    <div><dt data-hitung="${angka.kitab}">${id(angka.kitab)}</dt><dd>kitab aqidah, terbagi dalam ${angka.pelajaranAqidah} bagian</dd></div>
    <div><dt data-hitung="${APLIKASI}">${id(APLIKASI)}</dt><dd>aplikasi dan sistem yang sudah dipakai atau siap dicoba</dd></div>
  </dl>
</section>

<!-- ============ SHOROF ============ -->
<section class="bab kertas" id="shorof">
  <div class="lapis">
  ${kepalaBab('tashrif', 'Shorof yang bisa diketuk', 'Di Kitab at-Tashrif, satu kata kerja berubah menjadi sekitar seratus bentuk. Di aplikasinya, setiap bentuk bisa diketuk untuk melihat wazan, kaidah, dan langkah perubahannya.', aksi('/tashrif/', 'tashrif'))}

  <div class="mesin" data-akar="0">
    <h3>Coba sendiri: ganti akarnya, atau ganti bentuknya</h3>
    <div class="akar" role="group" aria-label="Pilih akar kata">${K.mesin.map((m, i) => `<button type="button" aria-pressed="${i === 0}"><span>${m.arti}</span><span lang="ar">${m.akar.split('').join(' ')}</span></button>`).join('')}</div>
    <div class="papan">
      <svg class="aksara" role="img" aria-label="${K.mesin[0].k[0].t}"></svg>
      <div class="hasil" aria-live="polite"><span class="wz" lang="ar">${K.mesin[0].k[0].wazan}</span><span class="ar">${K.mesin[0].k[0].arti}</span></div>
      <div class="bentuk" role="group" aria-label="Pilih bentuk kata">${K.bentuk.map((b, i) => `<button type="button" aria-pressed="${i === 0}" title="${b.ket}"><span lang="ar">${K.mesin[0].k[i].t}</span><span>${b.nama}</span></button>`).join('')}</div>
      <p class="kode"><b class="nm">${K.bentuk[0].nama}</b>. <span class="bb">${K.mesin[0].bab.split(': ')[0]}</span> <span class="bw" lang="ar">${K.mesin[0].bab.split(': ')[1]}</span></p>
    </div>
  </div>

  <a class="kata-kini buku-kini" href="/buku/"><span class="sp" aria-hidden="true">${['7', '8', '9'].map(k => `<img src="/buku/${k}/sampul.webp?b=${BK[k].v}" width="720" height="${Math.round(720 * BK[k].t / BK[k].l)}" alt="" loading="lazy" decoding="async">`).join('')}</span><span class="isi-kk"><span class="ark">Buku Pelajaran Shorof</span><span class="lb">Kelas 7, 8, dan 9. ${Object.values(BK).reduce((s, b) => s + b.isi.reduce((t, x) => t + x.isi.filter(y => y.d).length, 0), 0)} dars dengan tadribatnya, bisa dibaca di sini atau diunduh.</span></span><span class="ajk">Buka bukunya</span></a>
  <a class="kata-kini latih-kini" id="cuplik-kata" href="/kata/"><span class="lb">Kata hari ini</span><span class="isi-kk"><span lang="ar">${H.k[0].t}</span><span class="ark">“${H.k[0].arti}”</span></span><span class="ajk">Coba tashrifkan</span></a>
  <form class="kata-kini cari-kini" role="search" action="/kamus/" method="get">
    <label for="cari-beranda"><span class="ark">Kamus Tashrif</span><span class="lb">Ketik satu kata, lihat akar dan asal-usulnya</span></label>
    <span class="isian"><input id="cari-beranda" name="q" type="search" dir="auto" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" placeholder="يقلن"><button class="tombol" type="submit">Cari</button></span>
  </form>
  <a class="kata-kini latih-kini" href="/kaidah/"><span class="lb">Kaidah I’lal</span><span class="isi-kk"><span class="ark">Kenapa ${ar('قَوَلَ')} menjadi ${ar('قَالَ')}: 41 kaidah kitab, dengan contoh yang hurufnya bergerak</span></span><span class="ajk">Lihat kaidahnya</span></a>
  <a class="kata-kini latih-kini" href="/latihan/"><span class="lb">Lembar latihan</span><span class="isi-kk"><span class="ark">Tabel kosong atau soal acak, siap cetak dengan kuncinya</span></span><span class="ajk">Buat lembar</span></a>

  <div class="bingkai-dua">
    ${layar('tashrif-kata', `Ketuk ${ar('قَالَ')}, dan aplikasi menunjukkan asalnya ${ar('قَوَلَ')} beserta kaidah yang mengubahnya.`, 'Jendela kata qaala di aplikasi Tashrif: wazan fa’ala dan langkah i’lal dari qawala menjadi qaala')}
    ${layar('tashrif-hp-tabel', 'Tabel yang sama di ponsel santri.', 'Tabel tashrif di layar ponsel', { cls: 'hp' })}
  </div>
  </div>
</section>

<!-- ============ SIRAH: atlas ============ -->
<section class="gapura" id="sirah" data-penuh="1" aria-label="Sirah di atas peta">
  <div class="atlas">
    <div class="tampil">
      <canvas role="img" aria-label="Peta Jazirah Arab, Syam, dan Habasyah yang berpindah mengikuti dua belas peristiwa Sirah"></canvas>
      <div class="tirai"></div>
      <div class="cerita" aria-live="polite">
        <p class="waktu">${kisah[0].waktu}</p>
        <h2 class="tempat">${kisah[0].tempat}</h2>
        <p class="arab" lang="ar">${kisah[0].ar}</p>
        <p class="isi-kisah">${kisah[0].isi}</p>
        <p class="bab-ke">${kisah[0].bab}</p>
      </div>
      <div class="kendali">
        <button class="putar" type="button">Putar tur</button>
        <div class="rel" role="group" aria-label="Garis waktu"><span class="isi-rel" aria-hidden="true"></span>${kisah.map((s, i) => `<button type="button" style="left:${(i / (N - 1) * 100).toFixed(2)}%" aria-label="${esc(s.tempat + ', ' + s.waktu)}"><i></i><span>${s.pendek}</span></button>`).join('')}</div>
        <button class="lanjut" type="button">Berikutnya</button>
      </div>
    </div>
  </div>
</section>
<section class="bab" style="--bidang:var(--malam)">
  <div class="lapis">
  ${kepalaBab('sirah', 'Sirah di atas peta', `Beginilah saya mengajar Sirah di kelas 7: setiap peristiwa punya tempat dan urutannya. Dua belas perhentian tadi hanya sebagian: versi layar penuhnya memuat ${kisahPenuh.length} peristiwa, dan aplikasinya ${angka.babSirah} bab.`, aksi('/sirah/', 'sirah', 'Buka aplikasi', '<a href="/peta/">Peta layar penuh</a>'))}
  <div class="bingkai-dua balik">
    ${layar('sirah-hp-peta', 'Peta Sirah di ponsel.', 'Peta Sirah di layar ponsel', { cls: 'hp' })}
    ${layar('sirah-pelajaran', 'Pelajaran bab 9, tentang peletakan Hajar Aswad.', 'Halaman pelajaran Sirah bab 9 dengan teks Arab dan terjemah')}
  </div>
  <p class="catatan" style="margin-top:2.4rem">Peristiwa, tahun, dan tanggalnya mengikuti kitab ${ar('تلخيص خلاصة نور اليقين')} juz 1, seperti di aplikasi. Jalur bergaris putus dan letak Habasyah pada peta adalah perkiraan. Bentuk gunungnya dari data ketinggian masa kini.</p>
  </div>
</section>

<!-- ============ AQIDAH: rak kitab ============ -->
<section class="bab" id="aqidah" style="--bidang:#241709">
  <div class="lapis">
  ${kepalaBab('aqidah', 'Tiga belas kitab dalam satu rak', 'Kajian Kitab Aqidah memuat teks Arab lengkap, terjemah, dan tautan ke halaman kitab aslinya. Situsnya terbuka untuk semua orang, tanpa mendaftar. Tebal setiap buku di rak ini mengikuti banyaknya bagian.', aksi('/aqidah/', 'aqidah', 'Buka kitabnya'))}
  <div class="rak" data-mulai="2">
    <div class="deret" role="group" aria-label="Pilih kitab">${kitab.map((b, i) => `<button type="button" aria-pressed="${i === 2}" aria-label="${esc(b.id)}" style="--t:${b.t};--h:${b.h};--k:${b.k}" data-ar="${esc(b.arPendek)}" data-id="${esc(b.id)}" data-penulis="${esc(b.penulis)}" data-jml="${b.jml}" data-soal="${b.soal}" data-label="${b.label}" data-k="${b.kode.slice(1)}"><span lang="ar">${b.arPendek}</span></button>`).join('')}</div>
    <div class="ket" aria-live="polite">
      <p lang="ar">${kitab[2].arPendek}</p><h3>${kitab[2].id}</h3><p class="penulis">${kitab[2].penulis}</p>
      <p class="isi-kitab"><span><b class="jp">${kitab[2].jml}</b><span class="jl">${kitab[2].label}</span></span><span><b class="js">${kitab[2].soal}</b>soal</span></p>
      <p class="baca-k"><a href="/aqidah/" data-dasar="/aqidah/">Baca kitab ini</a></p>
    </div>
  </div>
  <div class="bingkai-dua">
    ${layar('aqidah-pelajaran', 'Setiap potongan teks mencantumkan nomor halamannya. Ketuk nomor itu untuk membuka PDF kitab aslinya.', 'Bab pertama Kitab at-Tauhid dengan teks Arab dan terjemahnya')}
    ${layar('aqidah-hp', 'Teks yang sama di ponsel.', 'Bab pertama Kitab at-Tauhid di ponsel', { cls: 'hp' })}
  </div>
  </div>
</section>

<!-- ============ NAFAS ============ -->
<section class="bab" id="nafas" style="--bidang:var(--malam)">
  <div class="lapis">
  <div class="nafas-atas">
    <div>
      <div class="kepala" style="grid-template-columns:1fr">
        <div class="lafal">${lafal(K.bab.nafas, 'muncul', K.bab.nafas.t)}<p><span>Wazan<span lang="ar">${K.bab.nafas.wazan}</span></span><span>Akar<span lang="ar">${K.bab.nafas.akar}</span></span></p></div>
        <div><h2>Pelajaran yang bernapas</h2><p class="uraian">NAFAS adalah media IPA kelas VIII tentang sistem pernapasan, saya kembangkan bersama tim guru di sekolah. Biru untuk oksigen, jingga untuk karbon dioksida.</p></div>
      </div>
      <div class="napas-kendali"><button type="button">Tahan untuk menarik napas</button><output><b style="font-weight:500">2.500</b> mL<small>volume udara di paru-paru</small></output></div>
      ${aksi('/nafas/', 'nafas', 'Buka NAFAS')}
    </div>
    <div class="paru"><canvas role="img" aria-label="Paru-paru dari titik-titik udara yang mengembang dan mengempis"></canvas></div>
  </div>
  <div class="banding">
    <div class="geser">
      <img src="/aset/gambar/nafas-tarik.webp" width="1126" height="1066" alt="Saat menarik napas: diafragma mendatar dan paru-paru mengembang" loading="lazy">
      <div class="atas-g"><img src="/aset/gambar/nafas-embus.webp" width="1126" height="1066" alt="Saat mengembuskan napas: diafragma melengkung dan paru-paru mengempis" loading="lazy"></div>
      <input type="range" min="0" max="100" value="50" aria-label="Geser untuk membandingkan embusan dan tarikan napas">
      <span class="garis-g" aria-hidden="true"></span><span class="tag ki" aria-hidden="true">Embuskan</span><span class="tag ka" aria-hidden="true">Tarik</span>
    </div>
    <div><h3>Geser untuk membandingkan</h3><p>Paru-paru tidak punya otot sendiri. Diafragma yang bekerja: ia mendatar saat udara masuk, dan melengkung kembali saat udara keluar. Di NAFAS, siswa menggerakkannya sendiri.</p></div>
  </div>
  </div>
</section>

<!-- ============ SISTEM SEKOLAH ============ -->
<section class="bab kertas" id="sistem">
  <div class="lapis">
  ${kepalaBab('sistem', 'Satu tugas, sampai ke asrama', 'Di pondok, guru bertemu santri di kelas dan musyrif mendampingi mereka di asrama. Dasbor Tugas menyambungkan keduanya.')}
  <ol class="alur">
    <li><h3>Guru memberi tugas</h3><p>Tugas dari kelas dicatat sekali di dasbor.</p></li>
    <li><h3>Kamar ditemukan</h3><p>Santri di kelas itu dicocokkan dengan kamar asramanya.</p></li>
    <li><h3>Musyrif menerima</h3><p>Tugas sampai ke musyrif sesuai kamar santri.</p></li>
    <li><h3>WhatsApp mengingatkan</h3><p>Pengingat terkirim otomatis sehari sebelum tenggat.</p></li>
  </ol>
  <div class="baris">
    <div><h3>Rapor Digital</h3><p class="ket-3">Untuk SMP dan SMA</p><span class="status">Khusus internal sekolah</span></div>
    <div><p>Guru mengisi nilai mata pelajarannya sendiri dengan PIN. Rapor sekolah dan rapor pondok (Arab–Indonesia) lalu tersusun otomatis, dan tersimpan per tahun ajaran.</p>${layar('rapor-nilai', 'Nama dan nilai pada gambar ini hanya contoh.', 'Layar input nilai Rapor Digital dengan data contoh')}</div>
  </div>
  <div class="baris">
    <div><h3>SIAKAD</h3><p class="ket-3">Pusat data akademik pesantren</p><span class="status">Khusus internal sekolah</span></div>
    <div><ul class="poin"><li>Data santri, rombel, jadwal, dan kalender akademik.</li><li>Piket harian, kehadiran guru, dan guru pengganti.</li><li>Laporan bulanan kepala divisi kepada Direktur Pendidikan.</li><li>Supervisi guru, serta poin pelanggaran dan penghargaan santri.</li></ul><div class="aksi"><a href="/karya/sistem/">Baca tentang ketiga sistem ini</a></div></div>
  </div>
  </div>
</section>

<!-- ============ SEMUA KARYA ============ -->
<section class="bab" id="semua" style="--bidang:var(--malam)">
  <div class="lapis">
  <h2 class="judul-2">Semua karya</h2>
  <ul class="daftar">
${karya.map(k => `    <li><a class="br" href="${k.u || `/karya/${k.slug}/${k.ke || ''}`}"><b>${rapat(k.nama)}</b><span>${k.untuk}</span><span class="st${k.buka ? ' buka' : ''}">${k.st || (k.buka ? 'Bisa dicoba' : 'Internal sekolah')}</span></a></li>`).join('\n')}
  </ul>
  <div class="baris">
    <div><h3>Kurikulum dan mutu</h3></div>
    <div><ul class="poin"><li>Mengolah Rapor Pendidikan 2025 SMP IT Urwah Bin Zubair menjadi analisis indikator prioritas dan rencana aksi penjaminan mutu.</li><li>Menyusun pembagian mata pelajaran diniyah dan umum, termasuk jenjang Kitab at-Tashrif untuk kelas 7 sampai 9.</li></ul></div>
  </div>
  </div>
</section>

<!-- ============ GILIRAN ANDA ============ -->
<section class="bab" id="giliran" style="--bidang:#241709">
  <div class="lapis kuis">
    <div>
      <h2 class="judul-2">Giliran Anda</h2>
      <p class="pesan" aria-live="polite">Ketuk huruf tambahannya. Huruf yang tersisa adalah akarnya.</p>
      <div class="urut" aria-hidden="true">${'<i></i>'.repeat(K.kuis.length)}</div>
      <div class="aksi"><button class="tombol lagi" type="button" hidden>Kata berikutnya</button></div>
    </div>
    <div class="papan-k"><svg class="aksara" role="group" aria-label="Kata latihan"></svg></div>
  </div>
</section>

<!-- ============ KONTAK ============ -->
<section class="bab kontak" id="kontak" style="--bidang:var(--malam)">
  <div class="lapis">
  ${kepalaBab('kontak', 'Mari berkirim surat', 'Untuk kerja sama media pembelajaran, diskusi shorof, atau bertukar materi ajar.')}
  <a class="surat" href="mailto:${EMAIL}">${EMAIL.replace('@', '<wbr>@')}</a>
  <div class="aksi"><button class="salin" type="button" data-salin="${EMAIL}">Salin alamat</button></div>
  </div>
</section>
</main>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/data.js?v=${VER}"></script>
<script src="/aset/situs.js?v=${VER}"></script>
</body>
</html>
`;
tulis('index.html', utama);

/* ================================================= halaman per karya */
const urutan = Object.keys(halaman);
urutan.forEach((slug, i) => {
  const h = halaman[slug], b = K.bab[h.lafal], sblm = urutan[(i - 1 + urutan.length) % urutan.length], ssdh = urutan[(i + 1) % urutan.length];
  const isiKitab = `<ul class="kitab-list">${kitab.map(k => `<li><b><a href="/aqidah/#/k/${k.kode.slice(1)}">${k.id}</a></b><span lang="ar">${k.arPendek}</span><small>${k.penulis}. ${k.jml} ${k.label}, ${k.soal} soal.</small></li>`).join('')}</ul>`;
  const html = `${kepala({ judul: `${h.judul} | Hizbullah Afdhal`, url: `/karya/${slug}/`, og: slug, meta: h.meta, ogJudul: h.judul, ogKet: h.og, ogAlt: `${h.judul}, karya Hizbullah Afdhal` })}
<body id="atas">
${bilah(false)}
<main id="isi">
<section class="lapis karya-atas">
  <a class="balik-daftar" href="/#semua">Semua karya</a>
  <div class="dua">
    <div><h1>${rapat(h.judul)}</h1><p class="uraian">${h.uraian}</p>
    ${h.app ? `<div class="aksi"><a class="tombol" href="${h.app}">${slug === 'nafas' ? 'Buka NAFAS' : 'Buka aplikasi'}</a><span class="alamat">${h.alamat}</span></div>` : ''}${h.catatan ? `<p class="catatan" style="margin-top:1.4rem">${h.catatan}</p>` : ''}</div>
    ${lafal(b, 'muncul', b.t)}
  </div>
${h.angka.length ? `  <dl class="angka"${h.angka.length === 3 ? ' style="grid-template-columns:repeat(3,1fr)"' : ''}>${h.angka.map(a => `<div><dt data-hitung="${a[0]}">${id(a[0])}</dt><dd>${a[1]}</dd></div>`).join('')}</dl>` : ''}
</section>
${h.sampul ? `<div class="lapis sampul">${layar(h.sampul[0], h.sampul[1], h.sampul[2], { segera: true, sizes: '(max-width: 80rem) 94vw, 78rem' })}</div>` : ''}
<section class="kertas" style="background:var(--bidang);color:var(--teks)">
  <div class="lapis karya-bagian">
${h.bagian.map(s => `    <div class="dua-kol"${s[2] ? ` id="${s[2]}"` : ''}><h2>${s[0].replace('&', '&amp;')}</h2><div>${s[1] === 'KITAB' ? isiKitab : s[1]}</div></div>`).join('\n')}
  </div>
</section>
${h.gambar.length ? `<section class="lapis karya-bagian" aria-label="Tangkapan layar">
${h.hp.length ? `  <div class="bingkai-dua" style="margin-top:0">${layar(...h.gambar[0])}${layar(h.hp[0][0], h.hp[0][1], h.hp[0][2], { cls: 'hp' })}</div>
  ${h.gambar.length > 1 ? `<div class="bingkai-rata${h.gambar.length === 4 ? ' tiga-g' : ''}">${h.gambar.slice(1).map(g => layar(g[0], g[1], g[2], { sizes: '(max-width: 48rem) 94vw, 46vw' })).join('')}</div>` : ''}`
      : `  <div class="bingkai-rata" style="margin-top:0${h.gambar.length === 1 ? ';grid-template-columns:1fr' : ''}">${h.gambar.map(g => layar(g[0], g[1], g[2], { sizes: '(max-width: 48rem) 94vw, 46vw' })).join('')}</div>`}
</section>` : ''}
<nav class="lapis lanjut-karya" aria-label="Karya lain"><a href="/karya/${sblm}/"><small>Sebelumnya</small>${halaman[sblm].judul}</a><a href="/karya/${ssdh}/"><small>Berikutnya</small>${halaman[ssdh].judul}</a></nav>
</main>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/situs.js?v=${VER}"></script>
</body>
</html>
`;
  tulis(`karya/${slug}/index.html`, html);
});

/* ================================================= kata hari ini */
const kw = H.k[0], pisah = a => a.split('').join(' '), kelompok = j => H.k.filter(k => k.j === j).sort((a, b) => a.n - b.n);
tulis('kata/index.html', `${kepala({ judul: 'Kata hari ini | Hizbullah Afdhal', url: '/kata/', og: 'kata', meta: `Satu fi’il setiap hari dari Kitab at-Tashrif: akarnya, wazannya, dan bentuk-bentuk tashrifnya yang dibuka satu per satu. ${H.k.length} fi’il untuk latihan shorof kelas 8 dan 9.`, ogJudul: 'Kata hari ini', ogKet: 'Satu fi’il setiap hari dari Kitab at-Tashrif. Coba tashrifkan dulu, lalu periksa jawabannya.', ogAlt: 'Kata Arab ta’aawana dengan huruf akar berwarna emas dan huruf tambahan berwarna hijau' })}
<body id="atas">
${bilah(false, '/kata/')}
<main id="isi">
<section class="harian" aria-label="Kata hari ini">
  <div class="papan-h">${lafal(kw, '', kw.t + ', ' + kw.arti, H)}</div>
  <div class="bawah-h">
    <div>
      <p class="tgl">Dari Kitab at-Tashrif</p>
      <h1>Kata hari ini</h1>
      <p class="arti-h">“${kw.arti}”</p>
      <p><a class="kembali" href="/kata/" hidden>Kembali ke kata hari ini</a></p>
      <div class="legenda datar" aria-label="Arti warna"><span><i style="--w:var(--emas)"></i>huruf akar</span><span><i style="--w:var(--zamrud)"></i>tambahan</span><span><i style="--w:var(--merah)"></i>harakat</span></div>
      <p class="ajak-h">Ketuk katanya untuk kembali ke huruf akarnya.</p>
    </div>
    <dl class="ket-h">
      <div><dt>Akar</dt><dd class="akr" lang="ar">${pisah(kw.akar)}</dd></div>
      <div><dt>Wazan</dt><dd class="wzn" lang="ar">${kw.wazan}</dd></div>
      <div class="brs-asal"${kw.asal ? '' : ' hidden'}><dt>Asalnya</dt><dd class="asl" lang="ar">${kw.asal}</dd></div>
      <div><dt>Kitab at-Tashrif</dt><dd class="smb">Jilid ${kw.j}, pelajaran ${kw.n}</dd></div>
    </dl>
  </div>
</section>

<section class="bab kertas" aria-labelledby="judul-tashrif">
  <div class="lapis">
    <div class="kepala-k"><div><h2 class="judul-2" id="judul-tashrif">Tashrifkan</h2><p class="uraian">Sebutkan dulu bentuknya, lalu ketuk kartunya untuk memeriksa.</p></div><div class="aksi"><button class="tombol buka-semua" type="button">Buka semua</button></div></div>
    <ol class="kartu">${kw.b.map((b, i) => `<li><button type="button" aria-expanded="true"><span class="nm" data-no="${i + 1}">${b[0]}</span><span lang="ar">${b[1]}</span></button></li>`).join('')}</ol>
    <p class="terbuka" aria-live="polite"></p>
    <div class="serupa"><h3>Berpola sama di pelajaran ini</h3><ul>${kw.s.map(x => `<li><span lang="ar">${x[0]}</span><span>${x[1]}</span></li>`).join('')}</ul></div>
    <div class="aksi baris-aksi"><a class="tombol bagi-wa" href="https://wa.me/?text=${encodeURIComponent('Kata hari ini: ' + SITUS + '/kata/')}" target="_blank" rel="noopener">Bagikan ke WhatsApp</a><button class="salin bagi-salin" type="button" data-salin="${SITUS}/kata/">Salin tautan</button><a class="ke-kamus" href="/kamus/${kw.id}/">Lihat tabel lengkapnya</a><a class="ke-app" href="/tashrif/?kelas=${kw.j + 6}" data-dasar="/tashrif/">Buka di aplikasi, kelas ${kw.j + 6}</a></div>
  </div>
</section>

<section class="bab" aria-labelledby="judul-pilih">
  <div class="lapis pilih-kata">
    <h2 class="judul-2" id="judul-pilih">Pilih kata lain</h2>
${[2, 3].map(j => `    <h3>Jilid ${j}, kelas ${j + 6}</h3>
    <ul>${kelompok(j).map(k => `<li><a href="/kata/?k=${k.id}" data-k="${k.id}"><span lang="ar">${k.t}</span><span>${k.arti}</span></a></li>`).join('')}</ul>`).join('\n')}
  </div>
</section>
</main>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/harian.js?v=${VER}"></script>
<script src="/aset/situs.js?v=${VER}"></script>
</body>
</html>
`);
tulis('aset/harian.js', 'window.HARIAN=' + JSON.stringify(H) + ';\n');

/* ================================================= buku pelajaran shorof */
const buku = require('./halaman-buku.js')({ BK, BG, tulis, kepala, bilah, kaki, esc, lafal, K, KM, VER, SITUS, EMAIL });

/* ================================================= kamus tashrif */
const kamus = require('./halaman-kamus.js')({ buku, KM, H, tulis, kepala, bilah, kaki, esc, lafal, VER, SITUS });

/* ================================================= satu halaman untuk setiap kelas: /7/, /8/, /9/ */
require('./halaman-kelas.js')({ BK, KM, buku, kamus, seni, tulis, kepala, bilah, kaki, esc, VER, SITUS });

/* ================================================= lembar latihan */
const latihan = require('./halaman-latihan.js')({ KI: kamus.KI, K, tulis, kepala, bilah, kaki, esc, lafal, VER });

/* ================================================= kaidah i'lal */
const kaidah = require('./halaman-kaidah.js')({ BK, P: kamus.P, tulis, kepala, bilah, kaki, esc, VER, SITUS });

/* ================================================= peta sirah layar penuh */
const NP = kisahPenuh.length, LINTANG = Math.log(Math.tan(Math.PI / 4 + 21.4225 * Math.PI / 360)), proyeksi = ([bujur, lintang]) => [+((bujur - 39.8262) * 60).toFixed(3), +(-60 * 180 / Math.PI * (Math.log(Math.tan(Math.PI / 4 + lintang * Math.PI / 360)) - LINTANG)).toFixed(3)];
const barisP = (s, i) => `<li><a href="#${i ? s.id : 'atas'}" data-ke="${i}"${i ? '' : ' aria-current="true"'}><span class="wk">${s.waktu}</span><b>${s.tempat}</b></a></li>`;
tulis('peta/index.html', `${kepala({ judul: 'Peta Sirah layar penuh | Hizbullah Afdhal', url: '/peta/', og: 'peta', meta: `Peta Sirah Nabawiyah untuk layar kelas: ${NP} peristiwa dari kelahiran Rasulullah ﷺ sampai beliau menetap di Madinah, dengan relief gunung, jalur perjalanan, dan mode tanya.`, ogJudul: 'Peta Sirah layar penuh', ogKet: `${NP} peristiwa Sirah di atas peta berelief, siap dipakai di proyektor kelas.`, ogAlt: 'Peta Jazirah Arab dengan jalur hijrah dari Makkah ke Madinah' })}
<body id="atas" class="hal-peta">
${bilah(false, '/peta/')}
<main id="isi">
<h1 class="sr">Peta Sirah layar penuh</h1>
<div class="atlas penuh">
  <div class="tampil">
    <canvas role="img" aria-label="Peta Jazirah Arab, Syam, dan Habasyah. Bisa digeser dan diperbesar."></canvas>
    <div class="tirai"></div>
    <div class="cerita" aria-live="polite">
      <p class="waktu">${kisahPenuh[0].waktu}</p>
      <h2 class="tempat">${kisahPenuh[0].tempat}</h2>
      <p class="arab" lang="ar">${kisahPenuh[0].ar}</p>
      <p class="isi-kisah">${kisahPenuh[0].isi}</p>
      <p class="bab-ke">${kisahPenuh[0].bab}</p>
      <div class="soal-p"><p>Peristiwa apa yang terjadi di sini?</p><button class="jawab" type="button">Tampilkan jawabannya</button></div>
    </div>
    <div class="alat-p" role="group" aria-label="Alat peta">
      <button class="buka-d" type="button" aria-expanded="false" aria-controls="daftar-p">Daftar peristiwa</button>
      <button class="tanya" type="button" aria-pressed="false">Mode tanya</button>
      <button class="layar-p" type="button" hidden>Layar penuh</button>
    </div>
    <div class="zum" role="group" aria-label="Perbesar peta"><button type="button" data-zum="1.6" aria-label="Perbesar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v16M4 12h16"/></svg></button><button type="button" data-zum="0.625" aria-label="Perkecil"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16"/></svg></button><button type="button" data-zum="0" aria-label="Kembali ke peristiwa ini"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/></svg></button></div>
    <nav class="daftar-p" id="daftar-p" aria-label="Daftar peristiwa" hidden><div class="atas-d"><h2>${NP} peristiwa</h2><button class="tutup" type="button">Tutup</button></div><ol>${kisahPenuh.map(barisP).join('')}</ol></nav>
    <div class="kendali">
      <button class="putar" type="button">Putar tur</button>
      <div class="rel" role="group" aria-label="Garis waktu"><span class="isi-rel" aria-hidden="true"></span>${kisahPenuh.map((s, i) => `<button type="button" style="left:${(i / (NP - 1) * 100).toFixed(2)}%" aria-label="${esc(s.tempat + ', ' + s.waktu)}"><i></i><span>${s.pendek}</span></button>`).join('')}</div>
      <div class="langkah-p"><button class="mundur" type="button">Sebelumnya</button><button class="lanjut" type="button">Berikutnya</button></div>
    </div>
  </div>
</div>
<section class="bab kertas" aria-labelledby="judul-p">
  <div class="lapis">
    <div class="kepala"><div class="lafal">${lafal(K.bab.peta, 'muncul', K.bab.peta.t)}<p><span>Wazan<span lang="ar">${K.bab.peta.wazan}</span></span><span>Akar<span lang="ar">${K.bab.peta.akar}</span></span></p></div>
    <div><h2 id="judul-p">Dipakai di depan kelas</h2><p class="uraian">Sambungkan ke proyektor, tekan F untuk layar penuh, lalu pindah peristiwa dengan tombol panah atau penunjuk presentasi. Peta bisa digeser dan diperbesar kapan saja.</p><div class="aksi"><a class="tombol" href="/sirah/">Buka aplikasi Sirah</a></div></div></div>
    <dl class="tombol-p">${[['→ ←', 'Pindah peristiwa'], ['F', 'Layar penuh'], ['D', 'Daftar peristiwa'], ['T', 'Mode tanya: ceritanya disembunyikan dulu'], ['+ −', 'Perbesar dan perkecil'], ['0', 'Kembali ke peristiwa yang sedang dibahas']].map(t => `<div><dt>${t[0].split(' ').map(x => `<kbd>${x}</kbd>`).join(' ')}</dt><dd>${t[1]}</dd></div>`).join('')}</dl>
    <ol class="urutan-p">${kisahPenuh.map((s, i) => `<li><p class="wk">${s.waktu}</p><div><h3><a href="#${i ? s.id : 'atas'}" data-ke="${i}">${s.tempat}</a> <span lang="ar">${s.ar}</span></h3><p>${s.isi}</p><p class="bb">${s.bab}</p></div></li>`).join('')}</ol>
    <p class="catatan" style="margin-top:2.4rem">Peristiwa, tahun, dan tanggalnya mengikuti kitab ${ar('تلخيص خلاصة نور اليقين')} juz 1, seperti di aplikasi. Letak yang dilingkari garis putus-putus adalah perkiraan: Habasyah, syi’b, rumah beliau, dan tempat Suraqah menyusul. Jalur bergaris putus juga perkiraan, dan bentuk gunungnya dari data ketinggian masa kini.</p>
  </div>
</section>
</main>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/data-peta.js?v=${VER}"></script>
<script src="/aset/situs.js?v=${VER}"></script>
</body>
</html>
`);

/* ================================================= tentang saya */
const kosong = l => `<span class="kosong"><small>${l}<span class="sr">, belum diisi</span></small></span>`, isian = (v, l) => v.trim() ? esc(v) : kosong(l);
const barisT = (r, k, l) => `<li><div class="br"><b>${isian(r[k[0]], l[0])}</b><span>${isian(r[k[1]], l[1])}</span><span class="st">${isian(r[k[2]], l[2])}</span></div></li>`;
tulis('tentang/index.html', `${kepala({ judul: 'Tentang saya | Hizbullah Afdhal', url: '/tentang/', og: 'beranda', meta: 'Tentang Hizbullah Afdhal, S.Pd., guru Shorof dan Sirah di Ma’had Urwah Bin Zubair, Maros: pendidikan, pengalaman mengajar, serta pelatihan dan penghargaan.', ogJudul: 'Tentang Hizbullah Afdhal, S.Pd.', ogKet: 'Pendidikan, pengalaman mengajar, serta pelatihan dan penghargaan.', ogAlt: 'Kata Arab afdhalu dengan huruf akar berwarna emas dan nama Hizbullah Afdhal',
  ekstra: tentangSiap ? '' : `<meta name="robots" content="noindex">
<style>
/* garis kosong yang menunggu diisi; hilang sendiri setelah semua isiannya lengkap */
.kosong{display:block;padding-top:1.9rem;font:400 1rem/1.35 var(--isi);color:var(--redup);background:radial-gradient(circle at 2px 50%,rgba(42,27,13,.36) 1.6px,transparent 1.9px) 0 1.5rem/8px 4px repeat-x}
.kosong small{font-size:inherit}
.isian .br{align-items:start;padding-block:.55rem 1rem}
.isian .br>.st{text-align:left}
.isian .br.ajar{align-items:baseline}
.isian li:last-child{border-bottom:0}
@media (max-width:52rem){.isian .br{grid-template-columns:minmax(0,1fr) 6.5rem}}
</style>
` })}
<body id="atas">
${bilah(false, '/tentang/')}
<main id="isi">
<section class="lapis karya-atas">
  <a class="balik-daftar" href="/">Halaman utama</a>
  <div class="dua">
    <div><h1>Tentang saya</h1><p class="uraian">Saya Hizbullah Afdhal, guru Shorof dan Sirah di Ma’had Urwah Bin Zubair, Maros, Sulawesi Selatan.</p>${tentangSiap ? '' : '<p><span class="status">Isinya menyusul</span></p>'}</div>
    ${lafal(K.bab.guru, 'muncul', K.bab.guru.t + ', pengajar')}
  </div>
</section>
<section class="kertas" style="background:var(--bidang);color:var(--teks)">
  <div class="lapis karya-bagian">
    <div class="dua-kol"><h2>Pendidikan</h2><div><ul class="daftar isian" style="margin-top:0">${tentang.pendidikan.map(r => barisT(r, ['jenjang', 'tempat', 'tahun'], ['Jenjang dan jurusan', 'Tempat', 'Tahun'])).join('')}</ul></div></div>
    <div class="dua-kol"><h2>Mengajar</h2><div><ul class="daftar isian" style="margin-top:0"><li><div class="br ajar"><b>Mulai mengajar</b><span>${isian(tentang.mengajar.mulai, 'Tahun')}</span></div></li><li><div class="br ajar"><b>Yang diajarkan</b><span>${isian(tentang.mengajar.pelajaran, 'Pelajaran dan kelas')}</span></div></li></ul></div></div>
    <div class="dua-kol"><h2>Pelatihan dan penghargaan</h2><div><ul class="daftar isian" style="margin-top:0">${tentang.pelatihan.map(r => barisT(r, ['nama', 'penyelenggara', 'tahun'], ['Nama kegiatan', 'Penyelenggara', 'Tahun'])).join('')}</ul></div></div>
  </div>
</section>
<nav class="lapis lanjut-karya" aria-label="Halaman lain"><a href="/#semua"><small>Yang sudah dibuat</small>Semua karya</a><a href="/#kontak"><small>Hubungi saya</small>Mari berkirim surat</a></nav>
</main>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/situs.js?v=${VER}"></script>
</body>
</html>
`);

/* ================================================= alamat pendek */
const pendek = { tashrif: ['Kitab at-Tashrif Digital', EXEC.tashrif], sirah: ['Sirah Nabawiyah Digital', EXEC.sirah], aqidah: ['Kajian Kitab Aqidah', EXEC.aqidah] };
for (const k in pendek) tulis(`${k}/index.html`, `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${pendek[k][0]}</title>
<meta name="description" content="${esc(halaman[k].meta)}">
<meta property="og:title" content="${pendek[k][0]}">
<meta property="og:description" content="${esc(halaman[k].og)}">
<meta property="og:image" content="${SITUS}/aset/og/${k}.jpg">
<meta property="og:url" content="${SITUS}/${k}/">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITUS}/karya/${k}/">
<link rel="icon" href="/aset/ikon.svg" type="image/svg+xml">
<!-- =====================================================================
     ALAMAT PENDEK: hizbullahafdhal.my.id/${k}
     Kalau alamat /exec aplikasinya berubah, ganti saja alamat di antara
     tanda kutip pada baris TUJUAN di bawah ini, lalu simpan.
     ===================================================================== -->
<script>
  var TUJUAN = "${pendek[k][1]}";
</script>
<script src="/aset/pengaturan.js"></script>
<script>
  try { if (window.STATISTIK) navigator.sendBeacon("https://" + STATISTIK + ".goatcounter.com/count?p=/${k}"); } catch (e) {}
  location.replace(TUJUAN + location.search + location.hash);
</script>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;background:#1b1209;color:#f4ead6;font:1.15rem/1.6 "Alegreya Sans","Segoe UI",system-ui,sans-serif;padding:1.5rem}a{color:#dcaa45}</style>
</head>
<body><p>Membuka ${pendek[k][0]}…<br><a id="buka" href="/karya/${k}/">Ketuk di sini kalau tidak terbuka sendiri</a></p>
<script>document.getElementById("buka").href = TUJUAN + location.search;</script></body>
</html>
`);

/* ================================================= tujuan kode QR di poster */
tulis('qr/index.html', `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Hizbullah Afdhal</title>
<meta name="robots" content="noindex">
<link rel="icon" href="/aset/ikon.svg" type="image/svg+xml">
<!-- =====================================================================
     TUJUAN KODE QR DI POSTER
     Kode QR yang sudah dicetak selalu membuka halaman ini, lalu halaman ini
     mengantar ke alamat TUJUAN. Jadi poster tidak perlu dicetak ulang kalau
     tujuannya diganti: cukup ganti alamat di antara tanda kutip di bawah ini.
     Banyaknya pindaian terlihat di GoatCounter dengan nama /qr.
     ===================================================================== -->
<script>
  var TUJUAN = "/#aplikasi";
</script>
<script src="/aset/pengaturan.js"></script>
<script>
  try { if (window.STATISTIK) navigator.sendBeacon("https://" + STATISTIK + ".goatcounter.com/count?p=/qr"); } catch (e) {}
  location.replace(TUJUAN);
</script>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;text-align:center;background:#1b1209;color:#f4ead6;font:1.15rem/1.6 "Alegreya Sans","Segoe UI",system-ui,sans-serif;padding:1.5rem}a{color:#dcaa45}</style>
</head>
<body><p>Membuka situs Hizbullah Afdhal…<br><a href="/">Ketuk di sini kalau tidak terbuka sendiri</a></p></body>
</html>
`);

/* ================================================= nafas: aplikasinya sendiri */
if (fs.existsSync(path.join(ROOT, 'apps/nafas.html'))) {
let nf = fs.readFileSync(path.join(ROOT, 'apps/nafas.html'), 'utf8');
/* Versi umum: nama dan nilai pengunjung tidak dikirim ke Spreadsheet sekolah, dan kode QR menunjuk ke alamat ini */
const ganti = (dari, ke) => { if (nf.split(dari).length !== 2) throw Error('NAFAS berubah, periksa: ' + dari.slice(0, 70)); nf = nf.replace(dari, () => ke); };
ganti("const KONFIG = {\n", `const KONFIG = {\n  linkApp: '${SITUS}/nafas/',\n`);
ganti(nf.match(/KONFIG\.linkSinkron = KONFIG\.linkSinkron \|\| .*?;\n/)[0], `/* Versi situs pribadi: sengaja kosong, supaya nama dan nilai pengunjung umum tidak masuk ke Spreadsheet sekolah.
   Kalau sinkronisasi ingin dinyalakan lagi, isi dengan alamat /exec NAFAS. */
KONFIG.linkSinkron = '';\n`);
ganti('function antriSinkron(fn, data) {\n', 'function antriSinkron(fn, data) {\n  if (!KONFIG.linkSinkron) return;\n');
ganti('if (ONLINE || sinkronJalan) return;', 'if (ONLINE || sinkronJalan || !KONFIG.linkSinkron) return;');
ganti("function kartuSinkron() {\n  if (ONLINE) return '';", "function kartuSinkron() {\n  if (ONLINE || !KONFIG.linkSinkron) return '';");
ganti("🔒 Data hanya dipakai untuk pembelajaran di kelas dan disimpan di Spreadsheet sekolah${ONLINE ? '' : ' (Mode Offline: di perangkat ini)'}.", "${ONLINE || KONFIG.linkSinkron ? '🔒 Data hanya dipakai untuk pembelajaran di kelas dan disimpan di Spreadsheet sekolah' + (ONLINE ? '' : ' (Mode Offline: di perangkat ini)') + '.' : '🔒 Data hanya disimpan di perangkat ini dan tidak dikirim ke mana pun.'}");
nf = nf.replace(/<title>([^<]*)<\/title>/, (m, t) => `<title>${t}</title>
<meta name="description" content="${esc(halaman.nafas.meta)}">
<meta property="og:title" content="NAFAS">
<meta property="og:description" content="${esc(halaman.nafas.og)}">
<meta property="og:image" content="${SITUS}/aset/og/nafas.jpg">
<meta property="og:url" content="${SITUS}/nafas/">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITUS}/nafas/">
<link rel="icon" href="/aset/ikon.svg" type="image/svg+xml">`);
/* menghitung kunjungan saja; isian dan nilai siswa tetap di perangkatnya */
if (!/^[\s\S]{0,4000}<title>NAFAS[^<]*<\/title>/.test(nf)) throw Error('NAFAS berubah, periksa: judul halaman');
nf = nf.replace(/<title>NAFAS[^<]*<\/title>/, m => m + `\n<script src="/aset/pengaturan.js"></script>\n<script>try { if (window.STATISTIK && location.protocol === "https:") navigator.sendBeacon("https://" + STATISTIK + ".goatcounter.com/count?p=/nafas"); } catch (e) {}
try { if ("serviceWorker" in navigator && location.hostname === "hizbullahafdhal.my.id") addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); }); } catch (e) {}</script>`);
tulis('nafas/index.html', nf);
}

/* ================================================= 404, peta situs, robots, dll. */
tulis('404.html', `${kepala({ judul: 'Halaman tidak ditemukan | Hizbullah Afdhal', url: '/404.html', og: 'beranda', meta: 'Halaman tidak ditemukan.', ogAlt: 'Hizbullah Afdhal' })}
<body id="atas">
${bilah(false)}
<main id="isi" class="lapis karya-atas" style="min-height:78svh;display:grid;align-content:center">
  <div class="dua"><div><h1>Halaman ini tidak ada</h1><p class="uraian">Alamatnya mungkin salah ketik atau sudah dipindahkan. Semua karya bisa dibuka dari daftar di halaman utama.</p><div class="aksi"><a class="tombol" href="/#semua">Lihat semua karya</a><a href="/">Ke halaman utama</a></div></div>${lafal(K.bab.tashrif, 'muncul', K.bab.tashrif.t)}</div>
</main>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/situs.js?v=${VER}"></script>
</body>
</html>
`);
tulis('luring/index.html', `${kepala({ judul: 'Sedang tanpa internet | Hizbullah Afdhal', url: '/luring/', og: 'beranda', meta: 'Halaman ini tampil saat sambungan internet putus.', ogAlt: 'Hizbullah Afdhal', ekstra: '<meta name="robots" content="noindex">\n' })}
<body id="atas">
${bilah(false)}
<main id="isi" class="lapis karya-atas" style="min-height:78svh;display:grid;align-content:center">
  <div class="dua"><div><h1>Sedang tanpa internet</h1><p class="uraian">Halaman yang Anda tuju perlu sambungan internet. Empat halaman ini tetap bisa dibuka sekarang.</p><ul class="daftar">${[['/', 'Halaman utama', 'Semua karya'], ['/kata/', 'Kata hari ini', 'Latihan tashrif'], ['/peta/', 'Peta Sirah', 'Untuk layar kelas'], ['/nafas/', 'NAFAS', 'Media IPA kelas VIII']].map(a => `<li><a class="br" href="${a[0]}"><b>${a[1]}</b><span>${a[2]}</span></a></li>`).join('')}</ul></div>${lafal(K.bab.kontak, 'muncul', K.bab.kontak.t)}</div>
</main>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/situs.js?v=${VER}"></script>
</body>
</html>
`);
tulis('situs.webmanifest', JSON.stringify({
  id: '/', name: 'Hizbullah Afdhal, Shorof dan Sirah', short_name: 'Afdhal', description: 'Aplikasi belajar shorof dan sirah, serta kata hari ini dari Kitab at-Tashrif.', lang: 'id', start_url: '/', scope: '/', display: 'standalone', background_color: '#1b1209', theme_color: '#1b1209',
  icons: [192, 512].map(s => ({ src: `/aset/ikon-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: 'any' })).concat({ src: '/aset/ikon-penuh-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }),
  shortcuts: [['Kamus Tashrif', '/kamus/'], ['Buku Shorof', '/buku/'], ['Kata hari ini', '/kata/'], ['Kaidah I’lal', '/kaidah/'], ['Lembar latihan', '/latihan/'], ['Peta Sirah', '/peta/'], ['Tashrif kelas 7', '/tashrif/?kelas=7'], ['Tashrif kelas 8', '/tashrif/?kelas=8'], ['Tashrif kelas 9', '/tashrif/?kelas=9']].map(a => ({ name: a[0], url: a[1], icons: [{ src: '/aset/ikon-192.png', sizes: '192x192', type: 'image/png' }] }))
}, null, 1) + '\n');
const HURUF = fs.readdirSync(path.join(OUT, 'aset/font')).filter(f => f.endsWith('.woff2')).map(f => '/aset/font/' + f);
tulis('sw.js', fs.readFileSync(bahan('src/sw.js', 'sumber/sw.js'), 'utf8').replace('"VERSI"', JSON.stringify(VER)).replace('["EDISI"]', JSON.stringify(Object.values(BK).map(b => b.v))).replace('["DAFTAR"]', JSON.stringify(['/', '/kata/', '/peta/', '/nafas/', '/luring/', `/aset/gaya.css?v=${VER}`, `/aset/situs.js?v=${VER}`, `/aset/data.js?v=${VER}`, `/aset/data-peta.js?v=${VER}`, `/aset/harian.js?v=${VER}`, '/aset/pengaturan.js', '/aset/ikon.svg', ...HURUF])));
const tgl = new Date().toISOString().slice(0, 10);
tulis('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['/', ...buku.KLS.map(k => `/${k}/`), '/buku/', ...buku.KLS.map(k => `/buku/${k}/`), ...kamus.alamat.slice(0, 1), '/kaidah/', '/latihan/', '/peta/', '/kata/', ...(tentangSiap ? ['/tentang/'] : []), ...urutan.map(s => `/karya/${s}/`), '/nafas/', ...kamus.alamat.slice(1)].map(u => `  <url><loc>${SITUS}${u}</loc><lastmod>${tgl}</lastmod></url>`).join('\n')}\n</urlset>\n`);
tulis('versi.txt', VER + '\n'); /* dibaca halaman yang lama terbuka, lihat situs.js */
tulis('robots.txt', `User-agent: *\nDisallow: /sumber/\n\nSitemap: ${SITUS}/sitemap.xml\n`);
/* bukti kepemilikan untuk Google Search Console (akun geminipro123b). Jangan dihapus. */
tulis('googled5a6dd5f7d7f635d.html', 'google-site-verification: googled5a6dd5f7d7f635d.html\n');
tulis('CNAME', 'hizbullahafdhal.my.id'); tulis('.nojekyll', '');
const RELIEF = path.join(ROOT, 'build/relief/keluar'); if (fs.existsSync(RELIEF)) fs.readdirSync(RELIEF).filter(f => f.endsWith('.webp')).forEach(f => { fs.mkdirSync(path.join(OUT, 'aset/relief'), { recursive: true }); fs.copyFileSync(path.join(RELIEF, f), path.join(OUT, 'aset/relief', f)); });
[[CSS, 'gaya.css'], [JS, 'situs.js'], [JSK, 'kamus.js'], [JSL, 'latihan.js'], [CSL, 'latihan.css'], [JSD, 'kaidah.js'], [CSD, 'kaidah.css'], [JSB, 'buku.js'], [CSB, 'buku.css']].forEach(([a, n]) => { const b = path.join(OUT, 'aset', n); if (a !== b) fs.copyFileSync(a, b); });
const PK = { land: P.land, kasar: P.kasar, river: P.river, titik: P.titik, jalur: { ...P.jalur, isra: [P.titik.makkah, P.titik.maqdis] }, label: P.label, dekat: P.dekat, relief: P.relief, kontur: P.kontur, km: P.km };
/* titik dan jalur tambahan hanya untuk /peta/ */
const titikP = { ...P.titik }; kisahPenuh.forEach(s => { if (s.lokasi) titikP[s.k] = proyeksi(s.lokasi); else if (s.titik) titikP[s.k] = s.titik; });
const jalurP = { ...PK.jalur, hijrah: P.jalur.hijrah.slice(0, -1), masuk: [P.titik.quba, titikP.jumat, P.titik.madinah], najran: [titikP.najran, ...[[43.45, 18.35], [42.62, 19.95], [41.63, 21.22]].map(proyeksi), P.titik.thaif, P.titik.makkah] };
tulis('aset/data-peta.js', 'window.DATA=' + JSON.stringify({ peta: { ...PK, titik: titikP, jalur: jalurP }, kisah: kisahPenuh.map(({ lokasi, titik, ...s }) => s) }) + ';\n');
const data = { kata: K, peta: PK, kisah, harian: { mulai: H.mulai, k: H.k.map(k => [k.t, k.arti]) } };
/* pengaturan yang sudah ada tidak ditimpa, supaya kode statistik tidak hilang saat situs disusun ulang */
if (!fs.existsSync(path.join(OUT, 'aset/pengaturan.js'))) tulis('aset/pengaturan.js', `/* =====================================================================
   PENGATURAN SITUS

   Statistik pengunjung (GoatCounter, gratis, tanpa kuki)
   Lihat jumlah pengunjung: https://hizbullahafdhal.goatcounter.com
   Untuk mematikannya, kosongkan isi di antara tanda kutip di bawah ini.
   ===================================================================== */
window.STATISTIK = "hizbullahafdhal";
`);
tulis('aset/data.js', 'window.DATA=' + JSON.stringify(data) + ';\n');
const af = K.bab.guru; /* ikon: huruf dhad emas */
const G = K.G[K.akar['فضل'][1].g], B = K.Bd[K.akar['فضل'][1].g], w = B[2] - B[0], h = B[3] - B[1], s = Math.max(w, h) * 1.42;
tulis('aset/ikon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="22" fill="#1b1209"/><g transform="translate(50 50) scale(${(100 / s).toFixed(5)}) translate(${-(B[0] + B[2]) / 2} ${-(B[1] + B[3]) / 2})"><path fill="#dcaa45" d="${G}"/></g></svg>`);
module.exports = { utama, data, VER, lafal, K, H, KM, kamus, BK, buku };
console.log('versi', VER, '| index', (utama.length / 1024).toFixed(0) + 'KB', '| data', (JSON.stringify(data).length / 1024).toFixed(0) + 'KB');
