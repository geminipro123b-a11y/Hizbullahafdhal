/* Seluruh isi situs. Angka dihitung dari isi aplikasinya langsung (lihat facts.json). */
const F = require(require('fs').existsSync(__dirname + '/facts.json') ? './facts.json' : '../facts.json');
const T = ['tashrif7', 'tashrif8', 'tashrif9'].map(k => F[k]);
const jumlah = k => T.reduce((s, t) => s + t[k], 0);
const id = n => n.toLocaleString('id-ID');
const ar = t => `<span lang="ar">${t}</span>`;

const SITUS = 'https://hizbullahafdhal.my.id';
const EMAIL = 'hizbullahafdhal@urwahbinzubair.sch.id';
const EXEC = {
  /* versi GitHub: lebih cepat dan bisa dibuka tanpa internet; datanya tetap di Google Sheet yang sama */
  tashrif: '/tashrif-digital/',
  sirah: 'https://hizbullahafdhal.my.id/sirah-digital/',
  aqidah: 'https://geminipro123b-a11y.github.io/kajian-kitab-aqidah/'
};

const angka = {
  pelajaran: jumlah('dars'), kata: jumlah('kata'), ilal: jumlah('ilal'), kaidah: jumlah('kaidah'), contoh: jumlah('amtsilah'),
  permainanTashrif: Math.max(...T.map(t => t.game)),
  babSirah: F.sirah.bab, soalSirah: F.sirah.soal1 + F.sirah.soal2, peristiwa: F.sirah.timeline.length, kosakata: F.sirah.vocab,
  kitab: F.aqidah.length, pelajaranAqidah: F.aqidah.reduce((s, k) => s + k.jml, 0), soalAqidah: F.aqidah.reduce((s, k) => s + k.soal, 0),
  soalNafas: F.nafas.bank, permainanNafas: F.nafas.game.length, organ: F.nafas.organ.length, langkahNafas: 16
};

/* ------------------------------------------------ dua belas perhentian peta */
const kisah = [
  { k: 'makkah', pendek: 'Makkah', tempat: 'Makkah', ar: 'مَكَّةُ', waktu: 'Tahun Gajah', isi: 'Rasulullah ﷺ lahir di Makkah pada hari Senin, 12 Rabi’ul Awwal.', bab: 'Bab 3 di aplikasi', c: [-10, -40], v: 980 },
  { k: 'abwa', pendek: 'Abwa’', tempat: 'Al-Abwa’', nama: 'Abwa’', ar: 'الْأَبْوَاءُ', waktu: 'Usia 6 tahun', isi: 'Ibunda beliau wafat dalam perjalanan pulang dari Madinah dan dimakamkan di Abwa’.', bab: 'Bab 4 di aplikasi', c: [-28, -100], v: 330 },
  { k: 'bushra', pendek: 'Bushra', tempat: 'Bushra, Syam', nama: 'Bushra', ar: 'بُصْرَى', waktu: 'Usia 9 tahun', isi: 'Beliau ke Syam bersama pamannya, Abu Thalib. Di dekat Bushra, seorang rahib bernama Bahira mengenali tanda kenabian beliau.', bab: 'Bab 6 di aplikasi', jalur: 'syam', c: [-110, -385], v: 1010 },
  { k: 'hira', dalam: true, pendek: 'Hira’', tempat: 'Gua Hira’', ar: 'غَارُ حِرَاءٍ', waktu: 'Usia 40 tahun', isi: 'Jibril turun kepada beliau ketika sedang beribadah di Gua Hira’.', bab: 'Bab 12 di aplikasi', c: [1, -1.1], v: 7.5, pusat: 'makkah', serta: [{ k: 'makkah', nama: 'Masjidil Haram' }] },
  { k: 'shafa', dalam: true, rinci: true, pendek: 'Shafa', tempat: 'Bukit Shafa', ar: 'الصَّفَا', waktu: 'Setelah tiga tahun berdakwah diam-diam', isi: 'Beliau naik ke bukit Shafa, memanggil kaumnya, dan mulai berdakwah terang-terangan.', bab: 'Bab 16 di aplikasi', c: [0.045, 0.02], v: 0.62, pusat: 'makkah', serta: [{ k: 'makkah', nama: 'Ka’bah', kiri: true }] },
  { k: 'habasyah', pendek: 'Habasyah', tempat: 'Habasyah', ar: 'الْحَبَشَةُ', waktu: 'Tahun ke-5 kenabian', isi: 'Sepuluh sahabat dan lima perempuan berhijrah ke Habasyah. Itulah hijrah pertama dalam Islam.', bab: 'Bab 24 di aplikasi', jalur: 'habasyah', kira: true, c: [-32, 232], v: 640 },
  { k: 'thaif', pendek: 'Thaif', tempat: 'Thaif', ar: 'الطَّائِفُ', waktu: 'Tahun ke-10 kenabian', isi: 'Beliau pergi ke Thaif bersama Zaid bin Haritsah, tinggal sebulan, lalu kembali ke Makkah.', bab: 'Bab 34 di aplikasi', jalur: 'thaif', c: [18, 4], v: 62 },
  { k: 'maqdis', pendek: 'Baitul Maqdis', tempat: 'Baitul Maqdis', ar: 'بَيْتُ الْمَقْدِسِ', waktu: 'Tahun ke-11 kenabian', isi: 'Isra’ dari Masjidil Haram ke Masjidil Aqsha, lalu Mi’raj. Shalat lima waktu diwajibkan.', bab: 'Bab 35 di aplikasi', jalur: 'isra', c: [-140, -350], v: 950 },
  { k: 'aqabah', dalam: true, pendek: '‘Aqabah', tempat: '‘Aqabah, Mina', nama: '‘Aqabah', ar: 'الْعَقَبَةُ', waktu: 'Tahun ke-12 dan ke-13 kenabian', isi: 'Penduduk Madinah berbai’at kepada beliau di ‘Aqabah: 12 orang pada bai’at pertama, 75 orang pada bai’at kedua.', bab: 'Bab 38 dan 39 di aplikasi', c: [1.3, 0], v: 6.4, pusat: 'makkah', serta: [{ k: 'makkah', nama: 'Masjidil Haram' }] },
  { k: 'tsur', dalam: true, pendek: 'Tsur', tempat: 'Gua Tsur', ar: 'غَارُ ثَوْرٍ', waktu: 'Malam hijrah', isi: 'Beliau dan Abu Bakr bersembunyi tiga malam di Gua Tsur sebelum berangkat ke Madinah.', bab: 'Bab 42 sampai 44 di aplikasi', c: [0.7, 1.4], v: 7.5, pusat: 'makkah', serta: [{ k: 'makkah', nama: 'Masjidil Haram' }] },
  { k: 'quba', dalam: true, pendek: 'Quba’', tempat: 'Quba’', ar: 'قُبَاءُ', waktu: '2 Rabi’ul Awwal', isi: 'Beliau tiba di Quba’ dan membangun masjid pertama dalam Islam.', bab: 'Bab 45 di aplikasi', jalur: 'hijrah', c: [-20, -98], v: 285 },
  { k: 'madinah', pendek: 'Madinah', tempat: 'Madinah', ar: 'الْمَدِينَةُ', waktu: 'Akhir perjalanan hijrah', isi: 'Beliau singgah di rumah Abu Ayyub al-Anshari, lalu mempersaudarakan Muhajirin dan Anshar.', bab: 'Bab 47 di aplikasi', c: [-12.7, -199.55], v: 7.9, pusat: 'madinah', serta: [{ k: 'quba', nama: 'Quba’' }] }
];

/* ------------------------------------------------ perhentian tambahan untuk Peta Sirah layar penuh (/peta/)
   Isinya diringkas dari bab yang sama di aplikasi Sirah. lokasi = [bujur, lintang].
   kira = letaknya perkiraan, digambar dengan lingkaran putus-putus. sesudah = nama perhentian sebelumnya. */
const tambahan = [
  { id: 'dagang', sesudah: 'bushra', k: 'bushra', pendek: 'Syam lagi', tempat: 'Kembali ke Syam', nama: 'Bushra', ar: 'الشَّامُ', waktu: 'Usia 25 tahun', isi: 'Beliau membawa barang dagangan Khadijah, ditemani Maisarah. Keduanya pulang dengan keuntungan yang besar.', bab: 'Bab 7 di aplikasi', jalur: 'syam', c: [-110, -385], v: 1010 },
  { id: 'kabah', sesudah: 'dagang', k: 'makkah', dalam: true, rinci: true, pendek: 'Ka’bah', tempat: 'Ka’bah', ar: 'الْكَعْبَةُ', waktu: 'Usia 35 tahun', isi: 'Quraisy berselisih tentang siapa yang meletakkan Hajar Aswad. Beliau menaruhnya di atas kain, lalu setiap kepala kabilah mengangkatnya bersama.', bab: 'Bab 9 di aplikasi', c: [0.03, 0.005], v: 0.56, pusat: 'makkah' },
  { id: 'syib', sesudah: 'habasyah', k: 'syib', lokasi: [39.8300, 21.4250], kira: true, dalam: true, rinci: true, pendek: 'Syi’b', tempat: 'Syi’b Bani Hasyim', ar: 'الشِّعْبُ', waktu: 'Tahun ke-7 sampai ke-10 kenabian', isi: 'Quraisy mengepung beliau dan keluarganya hampir tiga tahun. Makanan hanya sampai sembunyi-sembunyi, hingga mereka memakan daun-daun pohon.', bab: 'Bab 26 dan 29 di aplikasi', c: [0.12, -0.075], v: 0.72, pusat: 'makkah', serta: [{ k: 'makkah', nama: 'Ka’bah', kiri: true }] },
  { id: 'najasyi', sesudah: 'syib', k: 'habasyah', pendek: 'Najasyi', tempat: 'Habasyah, hijrah kedua', nama: 'Habasyah', ar: 'الْحَبَشَةُ', waktu: 'Tahun ke-7 kenabian', isi: 'Berhijrah 73 laki-laki dan 11 perempuan. Ja’far membacakan awal Surah Maryam, dan an-Najasyi menolak menyerahkan mereka kepada Quraisy.', bab: 'Bab 27 dan 28 di aplikasi', jalur: 'habasyah', kira: true, c: [-32, 232], v: 640 },
  { id: 'najran', sesudah: 'najasyi', k: 'najran', lokasi: [44.1793, 17.4773], pendek: 'Najran', tempat: 'Najran', ar: 'نَجْرَانُ', waktu: 'Tahun ke-10 kenabian', isi: 'Dua puluh orang Nasrani Najran datang menemui beliau. Setelah beliau membacakan Al-Qur’an, mereka semua beriman.', bab: 'Bab 30 di aplikasi', jalur: 'najran', c: [128, 118], v: 430 },
  { id: 'huzn', sesudah: 'najran', k: 'makkah', pendek: '‘Amul Huzn', tempat: '‘Amul Huzn', nama: 'Makkah', ar: 'عَامُ الْحُزْنِ', waktu: 'Tahun ke-10 kenabian', isi: 'Khadijah wafat. Sekitar sebulan kemudian Abu Thalib, paman beliau, juga wafat. Tahun itu dinamakan Tahun Kesedihan.', bab: 'Bab 31 dan 32 di aplikasi', c: [0.6, 0], v: 11, pusat: 'makkah' },
  { id: 'rumah', sesudah: 'aqabah', k: 'rumah', lokasi: [39.8283, 21.4243], kira: true, dalam: true, rinci: true, pendek: 'Rumah', tempat: 'Rumah beliau di Makkah', nama: 'Rumah beliau', ar: 'بَيْتُهُ ﷺ', waktu: 'Malam hijrah', isi: 'Para pemuda Quraisy mengepung rumah beliau. ‘Ali tidur di tempat tidur beliau, dan beliau keluar tanpa terlihat seorang pun.', bab: 'Bab 41 dan 42 di aplikasi', c: [0.07, -0.05], v: 0.62, pusat: 'makkah', serta: [{ k: 'makkah', nama: 'Ka’bah', kiri: true }] },
  { id: 'suraqah', sesudah: 'tsur', k: 'suraqah', titik: [-39.4, -75], kira: true, pendek: 'Suraqah', tempat: 'Di jalan hijrah', nama: 'Jalan hijrah', ar: 'طَرِيقُ الْهِجْرَةِ', waktu: 'Setelah tiga malam di gua', isi: 'Beliau dan Abu Bakr berangkat menuju Madinah. Suraqah menyusul dan ingin membunuh beliau, tetapi ia gagal.', bab: 'Bab 44 di aplikasi', jalur: 'hijrah', c: [-20, -88], v: 265 },
  { id: 'jumat', sesudah: 'quba', k: 'jumat', lokasi: [39.6153, 24.4455], dalam: true, pendek: 'Jumat', tempat: 'Jumat pertama', ar: 'أَوَّلُ جُمُعَةٍ', waktu: 'Dari Quba’ menuju Madinah', isi: 'Waktu Jumat tiba ketika beliau di perjalanan. Beliau shalat bersama kaum muslimin: Jumat pertama dan khutbah pertama dalam Islam.', bab: 'Bab 46 di aplikasi', jalur: 'masuk', c: [-12.65, -197.45], v: 4.4, pusat: 'jumat', serta: [{ k: 'quba', nama: 'Quba’' }, { k: 'madinah', nama: 'Madinah' }] },
  { id: 'menetap', sesudah: 'madinah', k: 'madinah', pendek: 'Menetap', tempat: 'Menetap di Madinah', nama: 'Madinah', ar: 'الْمَدِينَةُ', waktu: 'Setelah beliau menetap', isi: 'Beliau mengutus orang untuk menjemput keluarganya. Beliau juga berqunut, mendoakan kaum lemah yang disiksa dan tertahan di Makkah.', bab: 'Bab 48 di aplikasi', c: [-12.7, -199.55], v: 13, pusat: 'madinah', serta: [{ k: 'quba', nama: 'Quba’' }] }
];
const kisahPenuh = kisah.map(s => ({ ...s, id: s.k }));
tambahan.forEach(t => { const { sesudah, ...isi } = t, i = kisahPenuh.findIndex(s => s.id === sesudah); if (i < 0) throw Error('perhentian ' + t.id + ' menunggu ' + sesudah); kisahPenuh.splice(i + 1, 0, isi); });

/* ------------------------------------------------ tiga belas kitab */
const kulit = ['#5b2a1c', '#1f4a3a', '#5a3a14', '#23344f', '#4a1f2a', '#33401e', '#3a2a4a', '#6a3a1a', '#18413f', '#54261a', '#2b3a2a', '#463015', '#243a5c'];
const tinggi = [78, 84, 96, 88, 80, 76, 82, 86, 98, 79, 90, 83, 92];
const rapi = t => t.replace(/ \(ta‘liq\);.*$/, '').replace(/ \(pensyarah\);.*$/, '').replace(/ \(disunting.*$/, '').replace(/ \(Jurusan.*$/, '');
const kitab = F.aqidah.map((k, i) => ({ kode: k.kode, ar: k.judul, arPendek: k.pendek || k.judul, id: k.judulId, penulis: rapi(k.penulisId), jml: k.jml, soal: k.soal, label: k.labelBab.toLowerCase(), k: kulit[i], h: tinggi[i], t: Math.round(30 + k.jml * 1.18) }));

/* ------------------------------------------------ semua karya */
const karya = [
  { slug: 'tashrif', nama: 'Kitab at-Tashrif Digital', untuk: 'Santri kelas 7, 8, dan 9', buka: true },
  { slug: 'sirah', nama: 'Sirah Nabawiyah Digital', untuk: 'Santri kelas 7', buka: true },
  { slug: 'aqidah', nama: 'Kajian Kitab Aqidah', untuk: 'Siapa saja, tanpa mendaftar', buka: true },
  { slug: 'nafas', nama: 'NAFAS', untuk: 'Siswa IPA kelas VIII', buka: true },
  { u: '/buku/', nama: 'Buku Pelajaran Shorof', untuk: 'Santri kelas 7, 8, dan 9, untuk dibaca atau dicetak', buka: true, st: 'Bisa dibaca' },
  { u: '/kamus/', nama: 'Kamus Tashrif', untuk: 'Santri, guru, dan siapa pun yang belajar shorof', buka: true },
  { u: '/kaidah/', nama: 'Kaidah I’lal dan Idgham', untuk: 'Santri dan guru shorof, juga untuk layar kelas', buka: true },
  { u: '/latihan/', nama: 'Lembar Latihan Tashrif', untuk: 'Guru shorof, untuk dicetak dan dibagikan', buka: true },
  { u: '/peta/', nama: 'Peta Sirah layar penuh', untuk: 'Guru Sirah, untuk proyektor kelas', buka: true },
  { slug: 'sistem', nama: 'SIAKAD Urwah Bin Zubair', untuk: 'Pimpinan, guru, wali kelas, dan musyrif', ke: '#siakad' },
  { slug: 'sistem', nama: 'Rapor Digital SMP dan SMA', untuk: 'Guru dan wali kelas', ke: '#rapor' },
  { slug: 'sistem', nama: 'Dasbor Tugas Guru–Musyrif', untuk: 'Guru dan musyrif asrama', ke: '#dasbor' },
  { slug: 'android', nama: 'LMS UBZ', untuk: 'Santri dan guru, lewat ponsel', ke: '#lms' },
  { slug: 'android', nama: 'Rekam & Transkrip', untuk: 'Notulen rapat dan kajian', ke: '#rekam' },
  { slug: 'android', nama: 'APK Khusus', untuk: 'Guru dan staf', ke: '#apk' }
];

/* ------------------------------------------------ halaman karya */
const halaman = {
  tashrif: {
    lafal: 'tashrif', judul: 'Kitab at-Tashrif Digital', og: 'Tiga jilid kitab shorof yang setiap katanya bisa diketuk',
    uraian: 'Tiga jilid kitab shorof dalam satu aplikasi. Setiap kata di tabelnya bisa diketuk untuk melihat wazan, kaidah, dan langkah perubahannya.',
    meta: 'Aplikasi latihan shorof untuk santri kelas 7, 8, dan 9: tabel tashrif, langkah i’lal, latihan otomatis, permainan, dan ujian.',
    app: '/tashrif/', alamat: 'hizbullahafdhal.my.id/tashrif', sampul: ['tashrif-kata', `Ketuk ${ar('قَالَ')}, dan aplikasi menunjukkan asalnya ${ar('قَوَلَ')} beserta kaidah yang mengubahnya.`, 'Jendela kata qaala di aplikasi Tashrif: wazan fa’ala dan langkah i’lal dari qawala menjadi qaala'],
    angka: [[angka.pelajaran, 'pelajaran di tiga jilid'], [angka.kata, 'kata di dalam tabel tashrif'], [angka.ilal, 'pembahasan i’lal'], [angka.permainanTashrif, 'permainan kelas']],
    bagian: [
      ['Mengapa dibuat', `<p>Kelas 7, 8, dan 9 di tempat saya mengajar memakai tiga jilid Kitab at-Tashrif susunan Syaikh Hasan bin Ahmad. Di kitab itu, satu kata kerja ditashrif menjadi sekitar seratus bentuk.</p><p>Menghafal tabelnya satu hal. Memahami mengapa ${ar('قَوَلَ')} berubah menjadi ${ar('قَالَ')} adalah hal lain. Aplikasi ini membantu yang kedua: alasannya bisa dilihat saat itu juga, tepat di kata yang membingungkan.</p>`],
      ['Yang ada di dalamnya', `<ul class="poin"><li>Tabel sembilan bagian tashrif untuk setiap pelajaran, lengkap dengan suara.</li><li>Langkah i’lal dan idgham kata demi kata, dengan ${angka.kaidah} kaidah beserta nazham Alfiyah Ibnu Malik.</li><li>Latihan soal yang dibuat otomatis dari tabel, jadi soalnya tidak pernah habis.</li><li>Mode hafalan yang menyembunyikan kata, dan mode presentasi untuk proyektor.</li><li>Permainan kelas, sebagian bisa dimainkan antarperangkat oleh 2 sampai 16 pemain.</li><li>Ujian daring dengan soal acak, batas waktu, dan KKM.</li><li>Dasbor ustadz: rekap nilai per rombel, unduh Excel, dan catatan setoran hafalan.</li><li>Lembar kerja siap cetak dalam PDF.</li></ul>`],
      ['Cara memakai', `<ol class="cara"><li>Buka <a href="/tashrif/">hizbullahafdhal.my.id/tashrif</a> dan pilih kelas 7, 8, atau 9.</li><li>Pilih pelajaran, lalu ketuk kata mana saja di tabel.</li><li>Buka menu Latihan atau Permainan untuk menguji hafalan.</li><li>Masuk dengan kode santri dari ustadz bila ingin nilainya tercatat. Tidak perlu membuat akun.</li></ol>`],
      ['Versi bukunya', `<p>Isi yang sama disusun menjadi tiga buku Pelajaran Shorof untuk kelas 7, 8, dan 9, dengan satu halaman tadribat di setiap dars. <a href="/buku/">Baca atau unduh bukunya</a>.</p>`]
    ],
    gambar: [['tashrif-tabel', `Tabel tashrif ${ar('قَالَ يَقُولُ')}. Kata berlatar merah mengalami perubahan khusus.`, 'Tabel tashrif kata qaala yaquulu di aplikasi'], ['tashrif-permainan', 'Permainan kelas, dari kuis kilat sampai tangga i’lal.', 'Daftar permainan di aplikasi Tashrif'], ['tashrif-latihan', 'Latihan “lanjutkan wazan” dibuat otomatis dari tabel.', 'Soal latihan melanjutkan tashrif'], ['tashrif-kaidah', 'Kaidah disertai penjelasan mudah dan nazham Alfiyah Ibnu Malik.', 'Halaman kaidah i’lal dan idgham']],
    hp: [['tashrif-hp-kata', 'Di ponsel, penjelasan kata terbuka di tempat yang sama.', 'Penjelasan kata yaquulu di layar ponsel']]
  },
  sirah: {
    lafal: 'sirah', judul: 'Sirah Nabawiyah Digital', og: 'Sirah Nabi ﷺ dalam 48 bab, dengan peta dan garis waktu',
    uraian: 'Perjalanan hidup Rasulullah ﷺ dalam 48 bab, dengan peta, garis waktu, permainan, dan ujian.',
    meta: 'Aplikasi belajar Sirah Nabawiyah kelas 7: 48 bab, peta sirah, garis waktu, permainan, dan ujian.',
    app: '/sirah/', alamat: 'hizbullahafdhal.my.id/sirah', sampul: ['sirah-peta', 'Peta Sirah: ketuk sebuah tempat untuk melihat peristiwa yang terjadi di sana.', 'Peta Sirah di aplikasi: Makkah, Madinah, Abwa’, Bushra, dan Habasyah'],
    angka: [[angka.babSirah, 'bab dalam dua semester'], [angka.soalSirah, 'soal di bank ujian'], [angka.peristiwa, 'peristiwa di garis waktu'], [angka.kosakata, 'kosakata Arab']],
    bagian: [
      ['Mengapa dibuat', `<p>Saya mengajar Sirah Nabawiyah di kelas 7 dengan kitab ${ar('تلخيص خلاصة نور اليقين')} juz 1. Nama tempat dan urutan peristiwa mudah tertukar bila hanya dibaca.</p><p>Karena itu setiap bab di aplikasi ini terhubung ke peta dan garis waktu. Santri melihat di mana sebuah peristiwa terjadi, dan apa yang terjadi sebelum dan sesudahnya.</p>`],
      ['Yang ada di dalamnya', `<ul class="poin"><li>Teks Arab per bab dengan terjemah Indonesia dan suara.</li><li>Peta Sirah dan garis waktu ${angka.peristiwa} peristiwa.</li><li>Kartu peristiwa, pertanyaan kitab, dan ringkasan ibrah di setiap bab.</li><li>Latihan dan simulasi ujian akhir semester.</li><li>Permainan, poin XP, dan lencana.</li><li>Rekap nilai untuk ustadz, tersimpan otomatis.</li></ul>`],
      ['Cara memakai', `<ol class="cara"><li>Buka <a href="/sirah/">hizbullahafdhal.my.id/sirah</a>.</li><li>Tulis nama, kelas, dan nomor absen.</li><li>Pilih semester 1 (bab 1–23) atau semester 2 (bab 24–48).</li><li>Baca babnya, buka petanya, lalu uji diri di menu ujian atau permainan.</li></ol>`]
    ],
    gambar: [['sirah-beranda', 'Beranda setelah santri masuk.', 'Beranda aplikasi Sirah'], ['sirah-pelajaran', 'Pelajaran tentang peletakan Hajar Aswad, dengan terjemah yang bisa disembunyikan.', 'Halaman pelajaran Sirah bab 9'], ['sirah-garis-waktu', 'Garis waktu menghubungkan setiap peristiwa ke babnya.', 'Garis waktu peristiwa Sirah'], ['sirah-permainan', 'Permainan memakai bahan dari bab yang dipilih.', 'Daftar permainan Sirah']],
    hp: [['sirah-hp-peta', 'Peta yang sama di layar ponsel.', 'Peta Sirah di ponsel']]
  },
  aqidah: {
    lafal: 'aqidah', judul: 'Kajian Kitab Aqidah', og: 'Tiga belas kitab aqidah, terbuka untuk semua',
    uraian: 'Tiga belas kitab aqidah dalam satu situs, dari I‘tiqad al-Imam asy-Syafi‘i sampai ta‘liqah atas Syarh as-Sunnah al-Muzani. Teks Arabnya lengkap, disertai terjemah dan tautan ke halaman aslinya.',
    meta: 'Tiga belas kitab aqidah: teks Arab lengkap, terjemah Indonesia, makna kata, indeks tema, soal latihan, dan tautan ke halaman PDF aslinya. Terbuka untuk semua, tanpa mendaftar.',
    app: '/aqidah/', alamat: 'hizbullahafdhal.my.id/aqidah', sampul: ['aqidah-pelajaran', 'Setiap potongan teks mencantumkan nomor halamannya. Ketuk nomor itu untuk membuka PDF kitab aslinya.', 'Bab pertama Kitab at-Tauhid dengan teks Arab dan terjemahnya'],
    angka: [[angka.kitab, 'kitab'], [angka.pelajaranAqidah, 'bagian'], [angka.soalAqidah, 'soal latihan']],
    bagian: [
      ['Mengapa dibuat', `<p>Kitab-kitab aqidah tersebar di banyak buku dan berkas PDF. Situs ini mengumpulkannya di satu tempat, sehingga siapa saja bisa membacanya di kelas maupun lewat ponsel, tanpa mendaftar.</p><p>Karena menyangkut akidah, setiap potongan teks disertai nomor halaman kitab cetaknya. Terjemahnya belum ditashih ulama, jadi untuk rujukan cocokkan dengan kitab aslinya.</p>`],
      ['Yang ada di dalamnya', `<ul class="poin"><li>Teks Arab lengkap dengan terjemah Indonesia.</li><li>Ketuk kata Arab mana pun untuk melihat maknanya.</li><li>Tombol halaman yang membuka PDF kitab aslinya.</li><li>Pencarian kata Arab dan Indonesia di semua kitab.</li><li>${F.aqidahTema} tema yang menghubungkan satu kitab dengan kitab lain.</li><li>Ringkasan, kosakata, dan soal latihan di setiap bagian.</li></ul>`],
      ['Isi rak', 'KITAB'],
      ['Cara memakai', `<ol class="cara"><li>Buka <a href="/aqidah/">hizbullahafdhal.my.id/aqidah</a>.</li><li>Pilih kitab, lalu pilih babnya.</li><li>Ketuk kata yang belum dipahami, dan ketuk nomor halaman bila ingin melihat kitab aslinya.</li><li>Kerjakan soal di bagian Latihan.</li></ol>`]
    ],
    gambar: [['aqidah-rak', 'Daftar isi Kitab at-Tauhid, lengkap dengan nomor halamannya.', 'Daftar isi Kitab at-Tauhid'], ['aqidah-beranda', 'Beranda dengan pencarian kata Arab dan Indonesia.', 'Beranda situs Kajian Kitab Aqidah']],
    hp: [['aqidah-hp', 'Teks kitab tetap nyaman dibaca di ponsel.', 'Bab pertama Kitab at-Tauhid di ponsel']]
  },
  nafas: {
    lafal: 'nafas', judul: 'NAFAS', og: 'Media interaktif sistem pernapasan untuk IPA kelas VIII',
    uraian: 'Napas, Alveolus, Fungsi, dan Sehat: media interaktif sistem pernapasan manusia untuk IPA kelas VIII, dikembangkan bersama tim guru di sekolah.',
    meta: 'NAFAS, media pembelajaran interaktif IPA kelas VIII tentang sistem pernapasan: simulasi, laboratorium virtual, permainan, dan evaluasi.',
    app: '/nafas/', alamat: 'hizbullahafdhal.my.id/nafas', sampul: ['nafas-pembuka', 'Layar pembuka NAFAS: butiran oksigen dan karbon dioksida membentuk paru-paru.', 'Paru-paru dari titik biru dan jingga pada layar pembuka NAFAS'],
    angka: [[angka.langkahNafas, 'langkah belajar'], [angka.organ, 'organ yang dijelajahi'], [angka.permainanNafas, 'permainan'], [angka.soalNafas, 'soal evaluasi']],
    bagian: [
      ['Mengapa dibuat', `<p>Pernapasan terjadi di dalam tubuh dan tidak terlihat. NAFAS membuatnya terlihat: siswa menggeser diafragma sendiri, mengamati oksigen berpindah ke darah, dan membangun model paru-paru dari botol di laboratorium virtual.</p>`],
      ['Yang ada di dalamnya', `<ul class="poin"><li>Simulasi mekanisme pernapasan dada dan perut.</li><li>Simulasi difusi oksigen dan karbon dioksida di alveolus.</li><li>Laboratorium virtual model paru-paru botol dan balon, lengkap dengan LKPD digital.</li><li>Sembilan permainan, termasuk mode dua tim untuk proyektor.</li><li>Evaluasi dengan pembahasan, rangkuman, dan refleksi.</li><li>Semua gambarnya digambar sendiri, tanpa aset pihak lain.</li></ul>`],
      ['Cara memakai', `<ol class="cara"><li>Buka <a href="/nafas/">hizbullahafdhal.my.id/nafas</a>. Versi ini berjalan tanpa akun dan tanpa basis data; hasil belajar tersimpan di perangkat masing-masing.</li><li>Isi nama dan kelas.</li><li>Ikuti jalur belajar dari awal, atau langsung pilih simulasi yang dibutuhkan.</li></ol>`]
    ],
    gambar: [['nafas-mekanisme', 'Diafragma mendatar, rongga dada membesar, udara masuk.', 'Simulasi mekanisme pernapasan saat inspirasi'], ['nafas-alveolus', 'Oksigen (biru) masuk ke darah, karbon dioksida (jingga) keluar.', 'Simulasi pertukaran gas di alveolus'], ['nafas-lab', 'Laboratorium virtual: model botol bergerak bersama tubuh aslinya.', 'Laboratorium virtual model paru-paru'], ['nafas-peta', 'Peta belajar menunjukkan langkah yang sudah selesai.', 'Peta belajar NAFAS']],
    hp: []
  },
  sistem: {
    lafal: 'sistem', judul: 'Sistem sekolah', og: 'SIAKAD, Rapor Digital, dan Dasbor Tugas untuk pesantren',
    uraian: 'Tiga sistem yang dipakai di Pondok Pesantren Urwah Bin Zubair: SIAKAD, Rapor Digital, dan Dasbor Tugas Guru–Musyrif.',
    meta: 'SIAKAD, Rapor Digital, dan Dasbor Tugas Guru–Musyrif untuk Pondok Pesantren Urwah Bin Zubair, Maros.',
    catatan: 'Ketiganya hanya untuk internal sekolah karena memuat data santri. Karena itu tidak ada tautan masuk di halaman ini.',
    sampul: ['rapor-nilai', 'Pengisian nilai di Rapor Digital. Nama dan nilai pada gambar ini hanya contoh.', 'Layar input nilai Rapor Digital dengan data contoh'],
    angka: [],
    bagian: [
      ['SIAKAD', `<p>Satu pusat data untuk urusan akademik, dipakai pimpinan, guru, wali kelas, dan musyrif.</p><ul class="poin" style="margin-top:1rem"><li>Data santri, penempatan rombel, dan tahun ajaran.</li><li>Jadwal pelajaran, kalender akademik, dan piket harian guru.</li><li>Rekap kehadiran guru dan guru pengganti.</li><li>Laporan bulanan kepala divisi kepada Direktur Pendidikan.</li><li>Supervisi guru, evaluasi pembelajaran, serta poin pelanggaran dan penghargaan santri.</li></ul>`, 'siakad'],
      ['Rapor Digital', `<p>Guru mengisi nilai mata pelajarannya sendiri dengan PIN. Rapor sekolah dan rapor pondok (Arab–Indonesia) lalu tersusun otomatis, untuk SMP dan SMA.</p><p>Nilai tiap santri tersimpan per tahun ajaran, termasuk santri yang sudah lulus atau pindah.</p>`, 'rapor'],
      ['Dasbor Tugas', `<p>Tugas yang diberikan guru di kelas diteruskan ke musyrif asrama sesuai kamar santri. Sehari sebelum tenggat, pengingat WhatsApp terkirim otomatis.</p>`, 'dasbor'],
      ['Dibangun dengan', `<p>Google Apps Script, Google Sheets, WhatsApp API, dan aplikasi Android untuk akses dari ponsel.</p>`]
    ],
    gambar: [['rapor-masuk', 'Halaman masuk Rapor Digital.', 'Halaman masuk Rapor Digital']],
    hp: []
  },
  android: {
    lafal: 'android', judul: 'Aplikasi Android', og: 'Tiga aplikasi Android untuk kerja sehari-hari di sekolah',
    uraian: 'Tiga aplikasi untuk pekerjaan sehari-hari di sekolah: portal belajar, perekam rapat, dan peluncur aplikasi lembaga.',
    meta: 'LMS UBZ, Rekam & Transkrip, dan APK Khusus: tiga aplikasi Android untuk pekerjaan sehari-hari di sekolah.',
    catatan: 'Ketiganya dibuat untuk kebutuhan sekolah. Belum ada tautan unduh untuk umum.',
    sampul: null, angka: [],
    bagian: [
      ['LMS UBZ', `<p>Pintu masuk tunggal ke layanan akademik sekolah dari ponsel. Sebelumnya bernama Portal SIAKAD Terpadu.</p>`, 'lms'],
      ['Rekam & Transkrip', `<p>Merekam rapat atau kajian berjam-jam dan tetap berjalan walau aplikasinya ditutup. Rekaman lalu diubah menjadi transkrip lengkap dan notulen berformat Word dan PDF, dengan bantuan Gemini AI.</p>`, 'rekam'],
      ['APK Khusus', `<p>Satu aplikasi berisi semua aplikasi web sekolah, sehingga guru dan staf tidak perlu menyimpan banyak tautan.</p>`, 'apk']
    ],
    gambar: [], hp: []
  }
};

/* ================================================= Tentang saya
   Isian yang masih '' tampil sebagai garis kosong, seperti formulir di atas kertas.
   Selama masih ada yang kosong, halamannya tidak masuk menu, peta situs, atau Google.
   Begitu semuanya terisi, ketiganya menyala sendiri saat situs disusun ulang.
   Baris pendidikan dan pelatihan boleh ditambah atau dihapus. */
const tentang = {
  pendidikan: [
    { jenjang: '', tempat: '', tahun: '' },
    { jenjang: '', tempat: '', tahun: '' },
    { jenjang: '', tempat: '', tahun: '' }
  ],
  mengajar: { mulai: '', pelajaran: '' },
  pelatihan: [
    { nama: '', penyelenggara: '', tahun: '' },
    { nama: '', penyelenggara: '', tahun: '' },
    { nama: '', penyelenggara: '', tahun: '' }
  ]
};
const tentangSiap = [...tentang.pendidikan, tentang.mengajar, ...tentang.pelatihan].every(b => Object.values(b).every(v => v.trim()));

module.exports = { kisahPenuh, SITUS, EMAIL, EXEC, angka, kisah, kitab, karya, halaman, id, ar, tentang, tentangSiap };
