# hizbullahafdhal.my.id

Situs pribadi Hizbullah Afdhal, S.Pd. Semua berkas di sini tayang lewat GitHub Pages dari cabang `main`.

## Mengubah isi

Buka berkasnya di GitHub, klik ikon pensil, ubah, lalu klik **Commit changes**. Situs ikut berubah beberapa menit kemudian.

| Yang ingin diubah | Berkasnya |
|---|---|
| Alamat `/exec` aplikasi Tashrif, Sirah, atau Aqidah | `tashrif/index.html`, `sirah/index.html`, `aqidah/index.html`: ganti alamat pada baris `TUJUAN` |
| Kalimat di halaman utama | `index.html` |
| Halaman setiap karya | `karya/tashrif/index.html`, `karya/sirah/index.html`, dan seterusnya |
| Statistik pengunjung | lihat di https://hizbullahafdhal.goatcounter.com, pengaturannya di `aset/pengaturan.js` |
| Aplikasi NAFAS | `nafas/index.html` |
| Kata hari ini: arti, bentuk, dan urutannya | `sumber/harian.json`, lalu susun ulang (lihat **Folder sumber**) |

Gaya dan skrip (`aset/gaya.css`, `aset/situs.js`, `aset/data.js`, `aset/harian.js`) jangan diubah langsung. Ubah lewat `sumber/bangun.js`, supaya nomor versinya ikut berganti dan pengunjung lama tidak memakai simpanan yang lama.

## Tanpa internet

`sw.js` menyimpan halaman utama, Kata hari ini, dan NAFAS di perangkat pengunjung, supaya tetap terbuka saat internet putus. Selama ada internet, halaman terbaru selalu diambil dari GitHub.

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

Bahan Kata hari ini berasal dari Kitab at-Tashrif Jilid 2 dan 3 di aplikasi Kitab at-Tashrif Digital.
