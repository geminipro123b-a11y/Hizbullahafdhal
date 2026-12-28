/* Menyusun /latihan/: lembar tashrif siap cetak beserta kuncinya. Dipanggil oleh bangun.js. */
const fs = require('fs'), path = require('path'), di = n => require(fs.existsSync(path.join(__dirname, n)) ? './' + n : '../aset/' + n);
module.exports = function ({ KI, K, tulis, kepala, bilah, kaki, esc, lafal, VER }) {
  const L = di('latihan.js'), s = L.AWAL, h = L.susun(KI, s), d = L.pelajaran(KI, s.f[0]), [lb, tg] = L.UKURAN[s.uk], b = K.bab.latihan;
  const nPola = KI.d.length, nFiil = KI.d.reduce((n, x) => n + L.fiilDi(x).length - (x.k === 7 ? 1 : 0), 0); /* wazan kelas 7 tidak dihitung sebagai fi'il */
  const cip = (n, isi, jenis = 'radio') => isi.map(o => `<label><input type="${jenis}" name="${n}" value="${o[0]}"${o[2] ? ' checked' : ''}><span>${o[1]}</span></label>`).join('');
  const opsi = KI.d.filter(x => x.k === d.k).map(x => `<option value="${x.i}"${x === d ? ' selected' : ''}>${x.n}. ${x.m}, ${esc(L.kecil(x.a).split(/[,;(]/)[0].trim())}</option>`).join('');
  tulis('latihan/index.html', `${kepala({ judul: 'Lembar latihan tashrif siap cetak dan kuncinya | Hizbullah Afdhal', url: '/latihan/', og: 'latihan', meta: `Buat lembar latihan shorof sendiri: tabel tashrif kosong, tashrif istilahi, atau soal acak sampai empat paket, lengkap dengan kunci jawaban. Ada ${nFiil} fi’il dalam ${nPola} pola, siap cetak di kertas A4 atau F4.`, ogJudul: 'Lembar latihan tashrif', ogKet: 'Tabel tashrif kosong, tashrif istilahi, atau soal acak, lengkap dengan kuncinya. Siap cetak di A4 atau F4.', ogAlt: 'Kata Arab tadriib dengan huruf akar berwarna emas dan huruf tambahan berwarna hijau',
    ekstra: `<link rel="stylesheet" href="/aset/latihan.css?v=${VER}">\n<style id="ukuran-cetak">@page{size:${lb}mm ${tg}mm;margin:0}</style>\n` })}
<body id="atas" class="bar-tetap">
${bilah(false, '/latihan/')}
<main id="isi">
<section class="latihan lapis" aria-labelledby="judul-latihan">
  <div class="kiri-l">
    <h1 id="judul-latihan">Lembar latihan</h1>
    <p class="uraian">Pilih fi’ilnya, lalu cetak lembar soal beserta kuncinya.</p>
    <form class="atur" autocomplete="off" data-j="tabel" data-r="satu">
      <fieldset class="jenis"><legend class="sr">Jenis lembar</legend>${cip('j', [['tabel', 'Isi tabel', 1], ['pokok', 'Bentuk pokok'], ['soal', 'Soal acak']])}</fieldset>
      <p class="ket-j" data-u="tabel">Tashrif lughawi satu fi’il, dengan semua dhamirnya.</p><p class="ket-j" data-u="pokok" hidden>Tashrif istilahi beberapa fi’il sekaligus.</p><p class="ket-j" data-u="soal" hidden>Membuat bentuk dan mengenali kata, sampai empat paket yang berbeda.</p>
      <fieldset><legend>Fi’il</legend>
        <div class="cip" role="group" aria-label="Kelas">${cip('k', [7, 8, 9].map(k => [k, 'Kelas ' + k, k === d.k]))}</div>
        <div class="cip" data-u="pokok soal" role="group" aria-label="Banyak pelajaran" hidden>${cip('r', [['satu', 'Satu pelajaran', 1], ['rentang', 'Beberapa pelajaran']])}</div>
        <label class="plh" data-r="satu"><span class="sr">Pelajaran</span><select name="p" data-k="${d.k}">${opsi}</select></label>
        <div class="rentang" data-r="rentang" data-u="pokok soal" hidden><label class="plh"><span>Dari</span><select name="dari">${opsi}</select></label><label class="plh"><span>Sampai</span><select name="sampai">${opsi}</select></label></div>
        <div class="cip fl" data-r="satu" data-d="${d.i}radio" role="group" aria-label="Fi’il di pelajaran ini">${L.fiilDi(d).map((k, i) => { const f = L.fiil(KI, k); return `<label><input type="radio" name="f" value="${k}"${i ? '' : ' checked'}><span><b lang="ar">${f.m}</b><small>${esc(f.arti.split(/[,;/(]/)[0].trim())}</small></span></label>`; }).join('')}</div>
        <button class="taut semua-f" type="button" hidden>Pilih semua</button>
        <div class="cip" data-u="soal" data-r="rentang" hidden>${cip('x', [[1, 'Sertakan contoh fi’il di setiap pelajaran']], 'checkbox')}</div>
      </fieldset>
      <fieldset data-u="tabel soal"><legend>Bagian</legend><div class="cip">${cip('b', L.BAGIAN.map(x => [x[0], x[1], s.b.includes(x[0])]), 'checkbox')}</div><p class="cat-b" aria-live="polite" hidden></p></fieldset>
      <fieldset data-u="tabel pokok"><legend>Bantuan di lembar</legend><div class="cip">${cip('t', [[0, 'Kosong', 1], [1, 'Satu contoh'], [2, 'Separuh terisi'], [3, 'Tanpa harakat']])}</div></fieldset>
      <fieldset data-u="soal" hidden><legend>Soal</legend>
        <div class="cip" role="group" aria-label="Macam soal">${cip('m', [['a', 'Membuat bentuk', 1], ['b', 'Mengenali kata', 1]], 'checkbox')}</div>
        <p class="lbl" aria-hidden="true">Banyak soal setiap macam</p><div class="cip" role="group" aria-label="Banyak soal setiap macam">${cip('n', [5, 10, 15, 20].map(n => [n, n, n === s.n]))}</div>
        <p class="lbl" aria-hidden="true">Banyak paket</p><div class="cip" role="group" aria-label="Banyak paket">${cip('pk', [1, 2, 3, 4].map(n => [n, n, n === s.pk]))}</div>
        <button class="taut acak-l" type="button">Acak ulang soalnya</button>
      </fieldset>
      <fieldset><legend>Cetak</legend>
        <div class="cip" role="group" aria-label="Yang dicetak">${cip('c', [['dua', 'Lembar dan kunci', 1], ['lembar', 'Lembar saja'], ['kunci', 'Kunci saja']])}</div>
        <div class="cip" role="group" aria-label="Ukuran kertas">${cip('uk', [['a4', 'Kertas A4', 1], ['f4', 'Kertas F4']])}</div>
        <label class="tls"><span>Nama sekolah di kepala lembar</span><input name="sekolah" type="text" maxlength="60" placeholder="Boleh dikosongkan"></label>
        <label class="tls"><span>Judul lembar</span><input name="judul" type="text" maxlength="48" placeholder="Misalnya: Ulangan harian 1"></label>
      </fieldset>
    </form>
  </div>
  <div class="kanan-l">
    <div class="alat-l"><p class="jmh" aria-live="polite"><a href="#lembar">${h.hal.length} halaman A4</a></p><div><a class="wa-l" href="https://wa.me/?text=" target="_blank" rel="noopener">Kirim ke WhatsApp</a><button class="salin salin-l" type="button" data-salin="">Salin tautan</button><button class="tombol cetak-l" type="button">Cetak</button></div></div>
    <div class="meja" id="lembar" style="--lb:${lb};--tg:${tg}" role="region" aria-label="Pratinjau lembar">${L.meja(h)}</div>
    <script>(function (m) { var h = m.querySelector('.hal-l'); m.style.setProperty('--s', (h.clientWidth / (${lb} * 96 / 25.4)).toFixed(5)); })(document.currentScript.previousElementSibling);</script>
    <noscript><p class="kosong-l">Tanpa JavaScript, hanya lembar ini yang bisa dicetak.</p></noscript>
  </div>
</section>

<section class="bab kertas info-l" aria-labelledby="judul-info">
  <div class="lapis">
    <div class="kepala"><div class="lafal">${lafal(b, 'muncul', b.t)}<p><span>Wazan<span lang="ar">${b.wazan}</span></span><span>Akar<span lang="ar">${b.akar}</span></span></p></div>
    <div><h2 id="judul-info">Tiga lembar, tiga kebutuhan</h2><p class="uraian">Isinya dari Kitab at-Tashrif jilid 1 sampai 3: ${nFiil} fi’il dalam ${nPola} pola. Kuncinya disusun bersamaan, jadi lembar yang terkumpul bisa langsung diperiksa.</p></div></div>
    <ul class="guna-l">
      <li><h3>Isi tabel</h3><p>Untuk pelajaran baru. Santri mengisi satu fi’il dengan semua dhamirnya, dari ${`<span lang="ar">هُوَ</span>`} sampai ${`<span lang="ar">نَحْنُ</span>`}.</p><a href="/latihan/?f=bab-2.nashara" data-lembar="?f=bab-2.nashara">Coba dengan <span lang="ar">نَصَرَ</span></a></li>
      <li><h3>Bentuk pokok</h3><p>Untuk setoran hafalan. Lima fi’il berpola sama dalam satu halaman, dari madhi sampai mudhari’ majhul.</p><a href="/latihan/?j=pokok&amp;f=istaana,istaana.istafaada,istaana.istaqaama,istaana.istajaaba,istaana.istathaala" data-lembar="POKOK">Coba dengan <span lang="ar">اِسْتَعَانَ</span></a></li>
      <li><h3>Soal acak</h3><p>Untuk ulangan. Empat paket dengan kata yang berbeda, supaya santri yang duduk bersebelahan tidak mengerjakan soal yang sama.</p><a href="/latihan/?j=soal&amp;dari=radda&amp;sampai=raa&amp;pk=4" data-lembar="?j=soal&amp;dari=radda&amp;sampai=raa&amp;pk=4">Coba empat paket kelas 8</a></li>
    </ul>
    <p class="ke-buku">Ingin soal yang sudah tersusun per dars? Setiap dars di <a href="/buku/">buku Pelajaran Shorof</a> ditutup tadribat berisi 18 soal, dan halamannya bisa dicetak satu per satu.</p>
    <p class="catatan">Di jendela cetak, pilih printer atau Simpan sebagai PDF. Kalau tepi lembarnya terpotong, pilih margin Tidak ada dan skala 100%. Tautan yang disalin menyimpan semua pilihan, kecuali nama sekolah dan judul lembar.</p>
  </div>
</section>
</main>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/situs.js?v=${VER}"></script>
<script src="/aset/kamus.js?v=${VER}"></script>
<script src="/aset/kamus/indeks.js?v=${VER}"></script>
<script src="/aset/latihan.js?v=${VER}"></script>
</body>
</html>
`.replace(/href="[^"]*" data-lembar="POKOK"/, () => { const a = '?j=pokok&f=' + L.pilihan(L.pelajaran(KI, 'istaana'), 'pokok').join(','); return `href="/latihan/${esc(a)}" data-lembar="${esc(a)}"`; }));
  return { nPola, nFiil };
};
