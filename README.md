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

## Kalau NAFAS diganti dengan versi baru

NAFAS versi sekolah menyimpan hasil belajar siswa ke Spreadsheet guru. Di situs ini fitur itu dimatikan, karena siapa saja bisa membukanya. Setiap kali `nafas/index.html` diganti, cari `KONFIG.linkSinkron` dan kosongkan lagi isinya:

```js
KONFIG.linkSinkron = '';
```

## Folder `sumber`

Bahan pembuat situs, untuk perubahan besar seperti menambah karya atau halaman. Isinya ada di `sumber/isi.js`, dan perintah `node sumber/bangun.js` menyusun ulang semua halaman.

Perintah itu menimpa halaman yang ada. Kalau ada kalimat yang pernah diubah langsung di GitHub, samakan dulu di `sumber/isi.js` atau `sumber/bangun.js`, lalu periksa hasilnya dengan `git diff`.

## Huruf dan peta

Amiri, Alegreya, dan Alegreya Sans memakai SIL Open Font License (`aset/font/LISENSI.txt`). Peta dasar dari Natural Earth, domain publik.
