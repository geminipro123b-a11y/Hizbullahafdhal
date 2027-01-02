# hizbullahafdhal.my.id

Situs pribadi Hizbullah Afdhal, S.Pd. Semua berkas di sini tayang lewat GitHub Pages dari cabang `main`.

## Mengubah isi

Buka berkasnya di GitHub, klik ikon pensil, ubah, lalu klik **Commit changes**. Situs ikut berubah beberapa menit kemudian.

| Yang ingin diubah | Berkasnya |
|---|---|
| Alamat aplikasi Tashrif, Sirah, atau Aqidah | `tashrif/index.html`, `sirah/index.html`, `aqidah/index.html`: ganti alamat pada baris `TUJUAN` |
| Tujuan kode QR di poster | `qr/index.html`: ganti alamat pada baris `TUJUAN`. Poster yang sudah dicetak tidak perlu diganti |
| Kalimat di halaman utama | `index.html` |
| Halaman setiap karya | `karya/tashrif/index.html`, `karya/sirah/index.html`, dan seterusnya |
| Statistik pengunjung | lihat di https://hizbullahafdhal.goatcounter.com, pengaturannya di `aset/pengaturan.js` |
| Aplikasi NAFAS | `nafas/index.html` |
| Kata hari ini: arti, bentuk, dan urutannya | `sumber/harian.json`, lalu susun ulang (lihat **Folder sumber**) |
| Peta Sirah: peristiwa, letak, dan ceritanya | `sumber/isi.js`, bagian `kisah` (halaman utama) dan `tambahan` (hanya di `/peta/`), lalu susun ulang |
| Kamus Tashrif: kata, wazan, dan asal-usulnya | `sumber/kamus.json`, dibuat dari data aplikasi Kitab at-Tashrif. Lihat **Kamus Tashrif** |
| Buku Pelajaran Shorof: PDF, gambar halaman, dan daftar isinya | dibuat dari PDF-nya. Lihat **Buku Pelajaran Shorof** |
| Kaidah i'lal: bunyi, penjelasan, dan contohnya | `sumber/isi-kaidah.js`, lalu susun ulang |
| Lembar latihan: isinya ikut kamus, tata letaknya sendiri | `aset/latihan.css` untuk ukuran dan garis, `aset/latihan.js` untuk susunan dan kalimat perintahnya, lalu susun ulang |
| Tentang saya: pendidikan, mengajar, pelatihan | `sumber/isi.js`, bagian `tentang`, lalu susun ulang |

Gaya dan skrip (`aset/gaya.css`, `aset/situs.js`, `aset/kamus.js`, `aset/kaidah.js`, `aset/kaidah.css`, `aset/latihan.js`, `aset/latihan.css`, `aset/buku.js`, `aset/buku.css`, `aset/data.js`, `aset/data-peta.js`, `aset/harian.js`) jangan diubah langsung. Ubah lewat `sumber/bangun.js`, supaya nomor versinya ikut berganti dan pengunjung lama tidak memakai simpanan yang lama.

Halaman **Tentang saya** (`/tentang/`) sengaja belum ditautkan selama isiannya masih kosong. Begitu semua isian di `sumber/isi.js` terisi dan situs disusun ulang, halaman itu masuk ke menu, peta situs, dan boleh ditampilkan Google.

Berkas `googled5a6dd5f7d7f635d.html` adalah bukti kepemilikan situs untuk Google Search Console. Jangan dihapus.

## Buku Pelajaran Shorof

`/buku/` berisi rak tiga buku, dan `/buku/7/`, `/buku/8/`, `/buku/9/` untuk membacanya. PDF di folder `buku` sama persis dengan berkas aslinya. Gambar setiap halaman di `buku/7/h/` dan seterusnya dibuat dari PDF itu.

Setiap halaman punya alamat. `/buku/8/#h23` membuka buku kelas 8 di halaman 23.

Kalau bukunya direvisi, mengganti PDF-nya saja belum cukup, karena yang dibaca di layar adalah gambarnya:

1. Siapkan tiga PDF dalam satu folder dengan nama `Pelajaran Shorof Kelas 7 2026-2027 - Modern.pdf`, begitu juga kelas 8 dan 9.
2. Buka `sumber/alat-kamus.zip`, lalu jalankan `python3 buku.py <folder PDF> <folder situs>`. Perlu `pip install pymupdf pikepdf pillow numpy`, dan waktunya sekitar 20 menit.
3. Jalankan `python3 bagian.py <folder PDF>`. Ini memetakan tabel dan tulisan di setiap halaman untuk pembesarnya, kurang dari satu menit.
4. Salin `buku.json` dan `bagian.json` yang dihasilkan ke folder `sumber`, lalu susun ulang situsnya. Kalau `bagian.json` lupa diperbarui, penyusunannya berhenti dan memberi tahu.

**Pembesar.** Mengetuk satu tabel atau tombol "Perbesar" membuka bagian itu memenuhi layar. Di HP dan tablet, kaidah, keterangan, soal, dan tabel mashdar sampai isim alat tampil sebagai teks sungguhan berhuruf besar (`buku/8/teks.json` dan seterusnya). Teks itu dibaca dari PDF-nya huruf demi huruf, jadi salah ketik di PDF ikut terbawa. Tabel lain memakai gambar halamannya.

**Tablet.** Tablet yang dipegang mendatar memakai tata letak yang sama dengan HP: halaman bukunya selebar mungkin, dan daftar isinya di balik tombol. Laptop memakai panel samping.

Daftar isi diambil dari penanda (bookmark) di PDF. Judul setiap dars harus tetap berbentuk `Dars 4: رَمَى يَرْمِي (Naqish)` supaya terpasang ke Kamus Tashrif. Kunci tadribat untuk guru tidak disimpan di sini.

## Halaman kelas

`/7/`, `/8/`, dan `/9/` mengumpulkan bahan setiap kelas: buku, aplikasi, lembar latihan, dan semua dars dengan tabel dan tadribatnya. Alamatnya sengaja pendek supaya bisa ditulis di papan tulis: `hizbullahafdhal.my.id/8`.

Semester yang sedang berjalan terbuka lebih dulu, menurut tanggal di HP pembacanya: Januari sampai Juni semester 2, Juli sampai Desember semester 1. `/8/#dars-22` membuka dars tertentu, dan `/8/#semester-1` membuka semester tertentu.

Daftar darsnya mengikuti `sumber/buku.json`. Empat kotak di atasnya (aplikasi, lembar latihan, dan seterusnya) ada di `sumber/halaman-kelas.js`, bagian `ALAT`.

## Kamus Tashrif

`/kamus/` dan 93 halaman fi'il di bawahnya disusun dari `sumber/kamus.json`. Berkas itu tidak diketik dengan tangan: isinya dihitung dari tabel dan penjelasan i'lal di aplikasi Kitab at-Tashrif kelas 7, 8, dan 9. Kalau data di aplikasi berubah, kamusnya perlu dihitung ulang dengan alat di `sumber/alat-kamus.zip` (Python, HarfBuzz, dan huruf Amiri; urutannya ada di `BACA.txt`).

Setiap kata bisa dibuka lewat alamat, misalnya `/kamus/?q=يقلن`, `/kamus/qala/`, atau `/kamus/bab-2/?f=نصر`.

## Kaidah i'lal

`/kaidah/` memuat 41 kaidah bernomor dari Kitab at-Tashrif 2 dan 14 ketentuan tanpa nomor dari jilid 1 sampai 3. Bunyi, penjelasan, dan contohnya ada di `sumber/isi-kaidah.js`; cara membaca kode hurufnya ditulis di baris pertama berkas itu.

Baris "Dipakai pada ... bentuk" tidak diketik. Jumlah dan katanya dihitung dari langkah i'lal di `sumber/kamus.json` setiap kali situs disusun.

Setiap kaidah punya alamat, misalnya `/kaidah/#k20`. Nomor kaidah di setiap langkah pada Kamus Tashrif menuju ke sana, jadi nomor yang sudah dipakai jangan diganti.

## Lembar latihan

`/latihan/` menyusun lembar tashrif langsung di peramban, jadi tidak ada data yang dikirim ke mana pun. Kuncinya diambil dari data Kamus Tashrif yang sama, sehingga koreksi di kamus ikut mengubah kuncinya.

Semua pilihan tersimpan di alamat, misalnya:

- `/latihan/?f=qala` tabel tashrif lughawi قَالَ, dan `/latihan/?f=qala.zaara` untuk زَارَ
- `/latihan/?j=pokok&dari=farra&sampai=qala` tashrif istilahi pelajaran 1 sampai 8
- `/latihan/?j=soal&dari=radda&sampai=raa&pk=4&s=12` empat paket soal acak. Nomor `s` menentukan acakannya, jadi alamat yang sama selalu menghasilkan soal yang sama

Nama sekolah dan pilihan kertas F4 hanya disimpan di perangkat yang memakainya.

## Peta Sirah layar penuh

`/peta/` punya alamat untuk setiap peristiwa, misalnya `/peta/#thaif`. Di papan ketik: panah atau penunjuk presentasi untuk pindah, F layar penuh, D daftar, T mode tanya, + dan - untuk memperbesar, 0 untuk kembali.

## Folder `sirah-digital`

Aplikasi Sirah versi web, terpisah dari situs ini. `sumber/bangun.js` dan `sw.js` di folder utama tidak menyentuhnya.

## Tanpa internet

`sw.js` menyimpan halaman utama, Kata hari ini, Peta Sirah, dan NAFAS di perangkat pengunjung, supaya tetap terbuka saat internet putus. Kamus, halaman buku, dan halaman lain ikut tersimpan setelah pernah dibuka. PDF bukunya tidak ikut disimpan. Selama ada internet, halaman selalu ditanyakan ke server lebih dulu, jadi pembaruan langsung terlihat. Tab yang lama terbuka membaca `/versi.txt` saat dilihat lagi, lalu memuat ulang sendiri kalau ada versi baru. Selama ada internet, halaman terbaru selalu diambil dari GitHub.

## Kalau NAFAS diganti dengan versi baru

NAFAS versi sekolah menyimpan hasil belajar siswa ke Spreadsheet guru. Di situs ini fitur itu dimatikan, karena siapa saja bisa membukanya. Setiap kali `nafas/index.html` diganti, cari `KONFIG.linkSinkron` dan kosongkan lagi isinya:

```js
KONFIG.linkSinkron = '';
```

## Folder `sumber`

Bahan pembuat situs, untuk perubahan besar seperti menambah karya atau halaman. Isinya ada di `sumber/isi.js`, dan perintah `node sumber/bangun.js` menyusun ulang semua halaman.

Perintah itu menimpa halaman yang ada. Kalau ada kalimat yang pernah diubah langsung di GitHub, samakan dulu di `sumber/isi.js` atau `sumber/bangun.js`, lalu periksa hasilnya dengan `git diff`.

## Huruf dan peta

Amiri, Alegreya, dan Alegreya Sans memakai SIL Open Font License (`aset/font/LISENSI.txt`). Peta dasar dari Natural Earth, domain publik. Relief gunung dibuat dari Terrain Tiles di AWS Open Data: SRTM dan GMTED2010, milik U.S. Geological Survey.

Bahan Kata hari ini dan Kamus Tashrif berasal dari Kitab at-Tashrif jilid 1 sampai 3 di aplikasi Kitab at-Tashrif Digital. Cerita di Peta Sirah diringkas dari aplikasi Sirah Nabawiyah Digital.
