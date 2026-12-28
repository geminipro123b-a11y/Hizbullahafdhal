/* Menyusun /kaidah/. Isinya di isi-kaidah.js; daftar kata yang memakainya dihitung dari langkah i'lal di kamus. Dipanggil oleh bangun.js. */
const A = require(require('fs').existsSync(require('path').join(__dirname, 'kamus.js')) ? './kamus.js' : '../aset/kamus.js');
const { KAIDAH, LAIN, KELOMPOK, FATIHAH, PASANGAN } = require('./isi-kaidah.js');
const N = A.N, ARAB = '٠١٢٣٤٥٦٧٨٩', angkaAr = n => String(n).replace(/\d/g, d => ARAB[d]), SK = '\u0652';
/* potongan Arab di tengah kalimat Indonesia diberi huruf dan arah yang benar */
const campur = t => t.replace(/&/g, '&amp;').replace(/[\u0600-\u06ff][\u0600-\u06ff\s]*[\u0600-\u06ff]|[\u0600-\u06ff]/g, m => `<span lang="ar">${m}</span>`);

/* ---------- kata mana saja yang memakai setiap kaidah ---------- */
function pemakaian(P) {
  const U = {}, tambah = (id, d, c, m, w, url) => (U[id] = U[id] || []).push({ d, c, m, w: w || c[2], url: url || `/kamus/${d.id}/${m ? '#s' + m : ''}`, l: c ? c[10].length : 0 });
  P.forEach(d => {
    const muj = /^فَع[َُِ]لَ$/.test(d.wz[0]), r = d.akar, il = h => 'وي'.includes(h);
    d.s.forEach((c, m) => {
      const ids = new Set(c[10].slice(1).flatMap(q => q[2].split(',')).filter(Boolean)); ids.forEach(id => tambah(id, d, c, m));
      if (c[11] === 14) tambah('14', d, c, m);
      if (c[0] === 6 && c[1] < 2 && muj) { const e = d.k === 7 ? '' : il(r[2]) || r[0] === 'و' ? '9' : ''; tambah(e || (/^يَفْعِلُ$/.test(d.wz[1]) ? '7' : '8'), d, c, m); }
      if (c[0] === 7 && /^(تَ)?فَاعَلَ$/.test(d.wz[0])) tambah('fuila', d, c, m);
      if (c[11] === 1 && d.k > 7 && ['khaffafa', 'wahhada', 'thawwala', 'wafaqa', 'syawara', 'taaddada', 'tawallada', 'taawwada', 'tawadhaa', 'taawana'].includes(d.id)) tambah('tetap', d, c, m);
    });
    /* mashdar contoh yang hamzahnya berasal dari ya' (naqish ya'i) atau wawu (naqish wawi) */
    if (['rama', 'daa'].includes(d.id)) d.contoh.forEach(x => { const w = String(x[2]).split(' ').find(v => /\u064eاءً$/.test(N(v))); if (w && x[4] && N(x[0]) !== d.m) tambah(d.id === 'rama' ? '29' : '34', d, null, 0, N(w), `/kamus/${d.id}/?f=${encodeURIComponent(A.kerangka(x[0]))}`); });
  });
  return U;
}
/* wakil: satu kata dari setiap fi'il, yang langkahnya paling sedikit, tersebar dari awal sampai akhir kitab */
function wakil(L, maks) {
  const per = new Map(); L.forEach(x => { const k = x.d.id + (x.c ? '' : x.w), y = per.get(k); if (!y || x.l < y.l) per.set(k, x); });
  let a = [...per.values()]; const b = a.filter(x => x.d.k > 7); if (b.length >= 4) a = b; if (a.length <= maks) return a;
  return Array.from({ length: maks }, (_, i) => a[Math.round(i * (a.length - 1) / (maks - 1))]);
}

module.exports = function ({ BK, P, tulis, kepala, bilah, kaki, esc, VER, SITUS }) {
  const U = pemakaian(P), ribu = n => n.toLocaleString('id-ID');
  /* tombol contoh. Bacaan latinnya hanya untuk pembaca layar, karena tidak semua perangkat bisa membacakan huruf Arab. */
  const rantai = (c, isi, data) => `<button class="rantai" type="button" aria-pressed="false" data-a="${c.a}"${data || ''} data-k="${c.w.map(x => x[1]).join('|')}" data-t="${esc(c.w.map(x => x[2]).join('|'))}" data-n="${c.w.map(x => x[3] || '').join('|')}"${c.s ? ` data-s="${c.s}"` : ''}>${isi || `<span lang="ar">${c.w.map(x => `<b>${x[0]}</b>`).join(c.p ? `<i class="pj">${c.p}</i>` : '<i aria-hidden="true">←</i>')}</span>`}<span class="sr"> (${esc(c.w.map(x => A.baca(x[0])).join(c.p ? ` ${c.p} ` : ' menjadi '))})</span></button>`;
  const pakai = id => { const L = U[id]; if (!L) return ''; const W = wakil(L, 7); return `\n      <p class="pakai">Dipakai pada <b>${ribu(L.length)}</b> bentuk di <a href="/kamus/">Kamus Tashrif</a>${L.length > W.length ? ', misalnya' : ':'} ${W.map(x => `<a href="${x.url}" lang="ar">${N(x.w)}</a>`).join(' ')}</p>`; };
  const artikel = (id, kepalaH, nash, isi, c, u) => `    <article class="kd" id="${id}">
      <h3>${kepalaH}</h3>${nash ? `\n      <p class="nash" lang="ar">${nash}</p>` : ''}
      <p class="art-kd">${isi}</p>
      <div class="contoh-kd">${c.map(x => rantai(x)).join('')}</div>${u}
    </article>`;
  const bernomor = q => artikel('k' + q.n, `<span class="no">${q.n}</span><span class="jd">${campur(q.j)}</span><span class="nmr" lang="ar">الْقَاعِدَةُ ${angkaAr(q.n)}</span>`, q.ar, campur(q.id), q.c, pakai(String(q.n)));
  const lain = q => artikel(q.k, `<span class="jd">${campur(q.j)}</span><span class="nmr">${q.dari}</span>`, q.ar, campur(q.id), q.c, pakai(q.k));
  const kd = n => KAIDAH[n - 1], sel = L => L.map(n => `<a href="#k${n}"><b>${n}</b><span lang="ar">${kd(n).c[0].w[0][0]} ← ${kd(n).c[0].w.slice(-1)[0][0]}</span></a>`).join('');
  const jmlKata = new Set(Object.entries(U).filter(([k]) => k !== 'tetap').flatMap(([, L]) => L.filter(x => x.c).map(x => x.d.id + ' ' + x.m))).size;
  const judul = 'Kaidah I’lal dan Idgham', awal = FATIHAH[0];

  tulis('kaidah/index.html', `${kepala({ judul: `${judul}: 41 kaidah Kitab at-Tashrif | Hizbullah Afdhal`, url: '/kaidah/', og: 'kaidah', meta: 'Kapan wawu dan ya’ diganti alif, dibuang, atau dipindahkan harakatnya, dan kapan dua huruf yang sama diidghamkan. 41 kaidah bernomor dari Kitab at-Tashrif 2, dengan contoh yang hurufnya bergerak dan daftar kata yang memakainya.', ogJudul: judul, ogKet: '41 kaidah dari Kitab at-Tashrif, dengan contoh yang hurufnya bergerak langkah demi langkah.', ogAlt: 'Kata Arab qaa’idah dengan huruf akar berwarna emas dan huruf tambahan berwarna hijau',
    ekstra: `<link rel="stylesheet" href="/aset/kaidah.css?v=${VER}">\n<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'DefinedTermSet', '@id': SITUS + '/kaidah/', name: judul, description: 'Kaidah i’lal dan idgham dari Kitab at-Tashrif jilid 1 sampai 3.', inLanguage: ['id', 'ar'], url: SITUS + '/kaidah/', hasDefinedTerm: KAIDAH.map(q => ({ '@type': 'DefinedTerm', termCode: String(q.n), name: q.j, url: `${SITUS}/kaidah/#k${q.n}` })) })}</script>\n` })}
<body id="atas" class="bar-tetap">
${bilah(false, '/kaidah/')}
<main id="isi" class="tashrif-h kaidah-h">
  <div class="sisi-t">
    <div class="kepala-t">
      <h1>${judul}</h1>
      <p class="ket-t">Kenapa ${campur('قَوَلَ')} menjadi ${campur('قَالَ')}? Empat puluh satu kaidah dari <span class="rp">Kitab at-Tashrif</span>, dengan nomor yang sama seperti di kitab.</p>
    </div>
    <nav class="nomor" aria-label="Nomor kaidah"><ul>${KAIDAH.map(q => `<li><a href="#k${q.n}" title="${esc(q.j)}">${q.n}</a></li>`).join('')}<li class="ln p"><a href="#pasangan" title="Kaidah ya’ dan wawu yang berpasangan">Pasangan</a></li><li class="ln q"><a href="#lain" title="Kaidah tanpa nomor">Tanpa nomor</a></li></ul></nav>
    <div class="papan-t papan-kd">
      <div class="gambar"><svg class="aksara" role="img" aria-label="${awal.c.w.slice(-1)[0][0]}"></svg></div>
      <div class="urai">
        <div class="jd-kd"><p class="nm-b"></p><button class="ulangi" type="button">Ulangi</button><button class="buka-n" type="button" aria-haspopup="dialog">Daftar</button></div>
        <ol class="tahap"></ol>
      </div>
    </div>
  </div>
  <div class="tabel-t kertas">
    <article class="kd" id="fatihah">
      <h2>Kaidah ini ada di Al-Fatihah</h2>
      <p class="art-kd">Setiap hari kita membaca empat kata yang bentuknya sudah berubah dari asalnya. Ketuk satu kata untuk melihat perubahannya.</p>
      <div class="contoh-kd fat">${FATIHAH.map(q => rantai(q.c, `<span lang="ar"><b>${q.t}</b></span> <small>${q.ayat.replace('Al-Fatihah, ', '')}</small>`, ` data-w="${q.c.w.map(x => x[0]).join('|')}" data-j="${q.ayat}"`)).join('')}</div>
    </article>
${KELOMPOK.map(g => `
    <section class="klp" aria-labelledby="g-${g.k}">
    <div class="kpl-kd"><h2 id="g-${g.k}">${campur(g.j)}</h2><span lang="ar">${g.ar}</span></div>
    <p class="ket-g">${campur(g.id)}</p>
${KAIDAH.filter(q => q.n >= g.dari && q.n <= g.sampai).map(bernomor).join('\n')}
    </section>`).join('\n')}

    <section class="klp" id="pasangan" aria-labelledby="g-pasangan">
    <h2 id="g-pasangan">Kaidah yang berpasangan</h2>
    <p class="ket-g">Sebagian besar kaidah wawu adalah kaidah ya’ yang diulang. Kalau dihafal berpasangan, yang perlu diingat tinggal separuhnya.</p>
    <table class="psg"><thead><tr><th scope="col">Yang terjadi</th><th scope="col">Pada ya’</th><th scope="col">Pada wawu</th></tr></thead>
    <tbody>${PASANGAN.map(p => `<tr><th scope="row">${campur(p[0])}</th><td>${sel(p[1])}</td><td>${sel(p[2])}</td></tr>`).join('')}</tbody></table>
    <p class="art-kd">Yang tidak punya pasangan ialah wawu yang menjadi ya’. Itu terjadi dalam empat keadaan: sukun sesudah kasrah (<a href="#k18">18</a>), bertemu ya’ dalam satu kata (<a href="#k28">28</a>), menjadi huruf keempat atau lebih (<a href="#k38">38</a>), dan berharakat sesudah kasrah (<a href="#k39">39</a>).</p>
    </section>

    <section class="klp" id="lain" aria-labelledby="g-lain">
    <h2 id="g-lain">Kaidah tanpa nomor</h2>
    <p class="ket-g">Ketentuan lain dari jilid 1 sampai 3 yang juga mengubah bentuk kata.</p>
${LAIN.map(lain).join('\n')}
    </section>

    <section class="catat">
      <p>${ribu(jmlKata)} bentuk di Kamus Tashrif mengikuti kaidah-kaidah di halaman ini. Di kamus, setiap langkah perubahan menyebut nomor kaidahnya.</p>
      <div class="aksi"><a class="tombol" href="/kamus/">Cari kata di kamus</a><button class="cetak" type="button">Cetak semua kaidah</button><a href="/buku/8/#h${BK[8].isi.flatMap(b => b.isi).find(x => /^Ringkasan kaidah 11/.test(x.t)).h}">Ringkasannya di buku kelas 8</a></div>
      <p class="keliru">Menemukan bunyi atau contoh yang keliru? <a href="mailto:hizbullahafdhal@urwahbinzubair.sch.id?subject=${encodeURIComponent('Koreksi halaman Kaidah I’lal')}&amp;body=${encodeURIComponent('Nomor kaidah: \nYang keliru: \nSeharusnya: ')}">Kirim koreksinya</a>.</p>
    </section>
  </div>
</main>
<dialog class="daftar-kd" aria-labelledby="judul-daftar"><div class="dalam"><div class="atas"><h2 id="judul-daftar">Daftar kaidah</h2><button class="tutup" type="button">Tutup</button></div><div class="isi-d"></div></div></dialog>
${kaki}
<script src="/aset/pengaturan.js"></script>
<script src="/aset/situs.js?v=${VER}"></script>
<script src="/aset/kamus.js?v=${VER}"></script>
<script src="/aset/kaidah.js?v=${VER}"></script>
</body>
</html>
`);
  return { U, jmlKata };
};
