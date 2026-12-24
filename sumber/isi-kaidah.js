/* Isi halaman /kaidah/. Bunyi kaidah 1 sampai 41 dari Kitab at-Tashrif 2; kaidah tanpa nomor dari jilid 1 sampai 3.
   c = contoh: a = huruf akarnya, w = [kata, kode huruf, keterangan, kaidah lain yang dipakai di langkah itu].
   Kode huruf: 1-4 huruf akar, a huruf tambahan, B-D ulangan huruf akar. Huruf bertasydid memakai dua kode.
   p = pemisah selain panah, s = kode huruf yang digarisbawahi pada contoh satu kata. */
const KAIDAH = [
  { n: 1, j: "Hamzah washal berkasrah",
    ar: "هَمْزَةُ الْوَصْلِ، وَهِيَ هَمْزَةُ فِعْلِ الْأَمْرِ، مِنْ بَابِ يَفْعِلُ وَيَفْعَلُ (سَوَاءٌ كَانَ مَاضِيهِ فَعَلَ أَوْ فَعِلَ) لَا تَكُونُ إِلَّا مَكْسُورَةً، نَحْوُ: اِضْرِبْ وَاِفْرِرْنَ وَاِرْمِ وَاِمْنَعْ وَاِحْمَدْ وَغَيْرِهَا.",
    id: "Hamzah washal ialah hamzah tambahan di awal fi’il amar, supaya huruf sukun sesudahnya bisa dibaca. Pada bab يَفْعِلُ dan يَفْعَلُ, hamzah itu selalu berkasrah.",
    c: [
      {"a": "ضرب", "w": [["تَضْرِبُ", "a123", "mudhari’ mukhathab"], ["ضْرِبُ", "123", "ta’ di awalnya dibuang", "amar"], ["اِضْرِبُ", "a123", "ditambah hamzah washal berkasrah"], ["اِضْرِبْ", "a123", "dijazmkan dengan sukun", "3"]]},
      {"a": "منع", "w": [["تَمْنَعُ", "a123", "mudhari’ mukhathab"], ["مْنَعُ", "123", "ta’ di awalnya dibuang", "amar"], ["اِمْنَعُ", "a123", "ditambah hamzah washal berkasrah"], ["اِمْنَعْ", "a123", "dijazmkan dengan sukun", "3"]]}
    ] },
  { n: 2, j: "Hamzah washal berdhammah",
    ar: "وَمِنْ بَابِ يَفْعُلُ (سَوَاءٌ كَانَ مَاضِيهِ فَعَلَ أَوْ فَعُلَ) لَا تَكُونُ إِلَّا مَضْمُومَةً، نَحْوُ: اُنْصُرْ وَاُرْدُدْنَ وَاُدْعُ وَاُشْرُفْ وَاُرْخُ وَغَيْرِهَا.",
    id: "Pada bab يَفْعُلُ, hamzah washal selalu berdhammah. Jadi lihatlah ’ain fi’il pada mudhari’nya: kalau dhammah, hamzahnya ikut dhammah.",
    c: [
      {"a": "نصر", "w": [["تَنْصُرُ", "a123", "mudhari’ mukhathab"], ["نْصُرُ", "123", "ta’ di awalnya dibuang", "amar"], ["اُنْصُرُ", "a123", "ditambah hamzah washal berdhammah"], ["اُنْصُرْ", "a123", "dijazmkan dengan sukun", "3"]]}
    ] },
  { n: 3, j: "Jazm dengan sukun",
    ar: "جَزْمُ الْمُفْرَدِ الْمُذَكَّرِ الصَّحِيحِ الْآخِرِ يَكُونُ بِالسُّكُونِ، نَحْوُ: تَضْرِبْ أَصْلُهُ تَضْرِبُ.",
    id: "Bentuk untuk satu laki-laki yang huruf akhirnya shahih dijazmkan dengan sukun.",
    c: [
      {"a": "ضرب", "w": [["تَضْرِبُ", "a123", "bentuk asalnya"], ["تَضْرِبْ", "a123", "harakat akhirnya diganti sukun"]]}
    ] },
  { n: 4, j: "Jazm mudha’af dengan fathah",
    ar: "جَزْمُ الْمُفْرَدِ الْمُذَكَّرِ الْمُضَاعَفِ يَكُونُ بِالْفَتْحِ، نَحْوُ: تَفِرَّ أَصْلُهُ تَفِرُّ.",
    id: "Fi’il mudha’af tidak bisa berakhir sukun, karena huruf kembarnya yang pertama sudah sukun. Maka akhirnya diberi fathah.",
    c: [
      {"a": "فرر", "w": [["تَفِرُّ", "a123", "bentuk asalnya"], ["تَفِرَّ", "a123", "harakat akhirnya diganti fathah"]]}
    ] },
  { n: 5, j: "Jazm dengan membuang huruf akhir",
    ar: "جَزْمُ الْمُفْرَدِ الْمُذَكَّرِ الْمُعْتَلِّ الْآخِرِ يَكُونُ بِحَذْفِ آخِرِهِ، نَحْوُ: تَرْمِ أَصْلُهُ تَرْمِي، وَيَدْعُ أَصْلُهُ يَدْعُو، وَيَرْعَ أَصْلُهُ يَرْعَى.",
    id: "Kalau huruf akhirnya huruf illat, jazmnya dengan membuang huruf itu. Harakat sebelumnya tetap, dan menjadi tanda huruf yang dibuang.",
    c: [
      {"a": "رمي", "w": [["تَرْمِي", "a123", "bentuk asalnya"], ["تَرْمِ", "a12", "ya’ dibuang, kasrahnya tetap"]]},
      {"a": "دعو", "w": [["يَدْعُو", "a123", "bentuk asalnya"], ["يَدْعُ", "a12", "wawu dibuang, dhammahnya tetap"]]},
      {"a": "رعي", "w": [["يَرْعَى", "a123", "bentuk asalnya"], ["يَرْعَ", "a12", "alif dibuang, fathahnya tetap"]]}
    ] },
  { n: 6, j: "Jazm dengan membuang nun",
    ar: "جَزْمُ الْمُثَنَّى وَجَمْعِ الْمُذَكَّرِ وَالْمُفْرَدَةِ الْمُؤَنَّثَةِ الْمُخَاطَبَةِ يَكُونُ بِحَذْفِ النُّونِ، نَحْوُ: تَضْرِبَا وَتَضْرِبُوا وَتَضْرِبِي، أَصْلُهَا تَضْرِبَانِ وَتَضْرِبُونَ وَتَضْرِبِينَ.",
    id: "Bentuk mutsanna, jamak mudzakkar, dan mufradah mukhathabah (satu perempuan yang diajak bicara) dijazmkan dengan membuang nun di akhirnya. Sesudah wawu jamak ditulis alif.",
    c: [
      {"a": "ضرب", "w": [["تَضْرِبَانِ", "a123aa", "bentuk asalnya"], ["تَضْرِبَا", "a123a", "nun dibuang"]]},
      {"a": "ضرب", "w": [["تَضْرِبُونَ", "a123aa", "bentuk asalnya"], ["تَضْرِبُوا", "a123aa", "nun dibuang, lalu ditulis alif sesudah wawu jamak"]]},
      {"a": "ضرب", "w": [["تَضْرِبِينَ", "a123aa", "bentuk asalnya"], ["تَضْرِبِي", "a123a", "nun dibuang"]]}
    ] },
  { n: 7, j: "Isim zaman dan makan: maf’il",
    ar: "اِسْمُ الزَّمَانِ وَالْمَكَانِ مِنْ بَابِ يَفْعِلُ (سَوَاءٌ كَانَ مَاضِيهِ فَعَلَ أَوْ فَعِلَ) يَكُونُ عَلَى وَزْنِ مَفْعِلٍ، نَحْوُ: مَضْرِبٌ وَمَحْسِبٌ وَغَيْرِهِمَا.",
    id: "Kata untuk waktu atau tempat terjadinya perbuatan, dari bab يَفْعِلُ, memakai wazan مَفْعِلٌ dengan kasrah.",
    c: [
      {"a": "ضرب", "w": [["يَضْرِبُ", "a123", "mudhari’nya, bab yaf’ilu"], ["مَضْرِبٌ", "a123", "isim zaman dan makannya"]]},
      {"a": "حسب", "w": [["يَحْسِبُ", "a123", "mudhari’nya, bab yaf’ilu"], ["مَحْسِبٌ", "a123", "isim zaman dan makannya"]]}
    ] },
  { n: 8, j: "Isim zaman dan makan: maf’al",
    ar: "وَمِنْ بَابِ يَفْعُلُ وَيَفْعَلُ (سَوَاءٌ كَانَ مَاضِيهِ فَعَلَ أَوْ فَعِلَ أَوْ فَعُلَ) يَكُونُ عَلَى وَزْنِ مَفْعَلٍ، نَحْوُ: مَنْصَرٌ وَمَمْنَعٌ وَمَحْمَدٌ وَغَيْرِهَا.",
    id: "Dari bab يَفْعُلُ dan يَفْعَلُ, wazannya مَفْعَلٌ dengan fathah.",
    c: [
      {"a": "نصر", "w": [["يَنْصُرُ", "a123", "mudhari’nya, bab yaf’ulu"], ["مَنْصَرٌ", "a123", "isim zaman dan makannya"]]},
      {"a": "منع", "w": [["يَمْنَعُ", "a123", "mudhari’nya, bab yaf’alu"], ["مَمْنَعٌ", "a123", "isim zaman dan makannya"]]}
    ] },
  { n: 9, j: "Pengecualian isim zaman dan makan",
    ar: "إِلَّا الْمُعْتَلَّ الْأَوَّلَ، فَمَفْعِلٌ مِنْ كُلِّ الْأَبْوَابِ، نَحْوُ: مَوْثِبٌ وَمَوْضِعٌ وَغَيْرِهِمَا، وَإِلَّا الْمُعْتَلَّ الْآخِرَ، فَمَفْعَلٌ مِنْ كُلِّ الْأَبْوَابِ، نَحْوُ: مَرْمًى وَمَدْعًى وَمَخْشًى وَمَرْخًى وَغَيْرِهَا.",
    id: "Mu’tal awal (huruf pertamanya wawu) selalu memakai مَفْعِلٌ, dari bab mana pun. Mu’tal akhir (huruf terakhirnya wawu atau ya’) selalu memakai مَفْعَلٌ.",
    c: [
      {"a": "وضع", "w": [["يَضَعُ", "a23", "babnya yaf’alu"], ["مَوْضِعٌ", "a123", "tetapi wazannya maf’il, karena mu’tal awal"]]},
      {"a": "رمي", "w": [["يَرْمِي", "a123", "babnya yaf’ilu"], ["مَرْمًى", "a123", "tetapi wazannya maf’al, karena mu’tal akhir"]]}
    ] },
  { n: 10, j: "Dua sukun bertemu",
    ar: "إِذَا الْتَقَى سَاكِنَانِ وَجَبَ حَذْفُ أَحَدِهِمَا، لَكِنَّ الْأَكْثَرَ حَذْفُ الْأَوَّلِ، إِلَّا إِذَا كَانَ الْحَرْفُ الثَّانِي مُدْغَمًا فِيهِ، نَحْوُ: فَارٌّ وَرَادٌّ.",
    id: "Dua huruf sukun tidak bisa dibaca berurutan, jadi salah satunya wajib dibuang. Umumnya yang pertama. Dikecualikan kalau huruf yang kedua diidghamkan ke huruf sesudahnya: pada فَارٌّ, alifnya tetap.",
    c: [
      {"a": "رمي", "w": [["رَمَاوْا", "123aa", "alif bertemu wawu jamak yang sukun"], ["رَمَوْا", "12aa", "alif dibuang"]]},
      {"a": "قول", "w": [["يَقُوْلْنَ", "a123a", "wawu bertemu lam yang sukun"], ["يَقُلْنَ", "a13a", "wawu dibuang"]]},
      {"a": "فرر", "w": [["فَارٌّ", "1a23", "ra’ yang kedua diidghami, jadi alifnya tidak dibuang"]], "s": "a2"}
    ] },
  { n: 11, j: "Huruf kembar, yang pertama sukun",
    ar: "إِذَا تَجَانَسَ حَرْفَانِ فِي كَلِمَةٍ وَاحِدَةٍ، وَالْأَوَّلُ مِنْهُمَا سَاكِنٌ وَالثَّانِي مُتَحَرِّكٌ، وَجَبَ الْإِدْغَامُ بِلَا شَرْطٍ.",
    id: "Dua huruf yang sama bertemu dalam satu kata. Kalau yang pertama sukun dan yang kedua berharakat, keduanya wajib dilebur menjadi satu huruf bertasydid, tanpa syarat lain.",
    c: [
      {"a": "فرر", "w": [["فَرْرًا", "123a", "bentuk asalnya"], ["فَرًّا", "123a", "ra’ pertama diidghamkan ke ra’ kedua"]]}
    ] },
  { n: 12, j: "Huruf kembar yang sama-sama berharakat",
    ar: "إِذَا وَقَعَ فِي كَلِمَةٍ وَاحِدَةٍ حَرْفَانِ مُتَحَرِّكَانِ مِنْ جِنْسٍ وَاحِدٍ، وَمَا قَبْلَهُمَا مُتَحَرِّكٌ أَوْ حَرْفُ مَدٍّ، وَجَبَ الْإِدْغَامُ بِحَذْفِ حَرَكَةِ الْأَوَّلِ مِنْهُمَا.",
    id: "Kedua huruf kembarnya berharakat, dan huruf sebelumnya juga berharakat atau huruf mad. Harakat huruf kembar yang pertama dibuang dulu, sesudah itu keduanya dilebur.",
    c: [
      {"a": "فرر", "w": [["فَرَرَ", "123", "bentuk asalnya"], ["فَرْرَ", "123", "harakat ra’ pertama dibuang"], ["فَرَّ", "123", "ra’ pertama diidghamkan ke ra’ kedua"]]},
      {"a": "فرر", "w": [["فَارِرٌ", "1a23", "bentuk asalnya"], ["فَارْرٌ", "1a23", "harakat ra’ pertama dibuang"], ["فَارٌّ", "1a23", "ra’ pertama diidghamkan ke ra’ kedua"]]}
    ] },
  { n: 13, j: "Huruf kembar sesudah huruf sukun",
    ar: "إِذَا تَجَانَسَ فِي كَلِمَةٍ وَاحِدَةٍ حَرْفَانِ مُتَحَرِّكَانِ، وَمَا قَبْلَهُمَا سَاكِنٌ، وَجَبَ الْإِدْغَامُ بِنَقْلِ حَرَكَةِ الْأَوَّلِ مِنْهُمَا إِلَى السَّاكِنِ.",
    id: "Kalau huruf sebelumnya sukun, harakat huruf kembar yang pertama tidak dibuang, tetapi dipindahkan ke huruf sukun itu. Sesudah itu keduanya dilebur.",
    c: [
      {"a": "فرر", "w": [["يَفْرِرُ", "a123", "bentuk asalnya"], ["يَفِرْرُ", "a123", "kasrah ra’ pertama dipindahkan ke fa’"], ["يَفِرُّ", "a123", "ra’ pertama diidghamkan ke ra’ kedua"]]}
    ] },
  { n: 14, j: "Idgham yang terlarang",
    ar: "إِذَا اجْتَمَعَ حَرْفَانِ مِنْ جِنْسٍ وَاحِدٍ فِي كَلِمَةٍ وَاحِدَةٍ، وَالثَّانِي مِنْهُمَا سَاكِنٌ أَصْلِيٌّ، اِمْتَنَعَ الْإِدْغَامُ.",
    id: "Kalau huruf kembar yang kedua sukun asli, kedua huruf itu tetap terpisah. Ini terjadi ketika fi’il bersambung dengan nun jamak muannats, ta’ dhamir, atau نَا.",
    c: [
      {"a": "فرر", "w": [["فَرَرْنَ", "123a", "ra’ kedua sukun karena bersambung dengan nun"]], "s": "23"},
      {"a": "فرر", "w": [["يَفْرِرْنَ", "a123a", "ra’ kedua sukun karena bersambung dengan nun"]], "s": "23"}
    ] },
  { n: 15, j: "Boleh idgham, boleh diurai",
    ar: "إِذَا الْتَقَى حَرْفَانِ مُتَجَانِسَانِ فِي كَلِمَةٍ وَاحِدَةٍ، وَالثَّانِي مِنْهُمَا سَاكِنٌ عَارِضٌ، جَازَ الْإِدْغَامُ وَالْفَكُّ.",
    id: "Kalau sukun huruf yang kedua baru datang karena jazm, keduanya boleh dilebur dan boleh diurai. Dua bentuk ini sama-sama benar.",
    c: [
      {"a": "فرر", "w": [["اِفْرِرْ", "a123", "diurai: huruf kembarnya terpisah"], ["فِرَّ", "123", "diidghamkan: larilah"]], "p": "atau"}
    ] },
  { n: 16, j: "Membuat amar mudha’af",
    ar: "يُصَاغُ أَمْرُ الْمُضَاعَفِ مِنَ الْمُضَارِعِ الْمُخَاطَبِ الْمَعْرُوفِ بِأَرْبَعَةِ أُمُورٍ: (١) بِحَذْفِ التَّاءِ مِنْ أَوَّلِهِ (٢) بِجَزْمِ الْمُفْرَدِ الْمُذَكَّرِ بِالْفَتْحِ (٣) بِجَزْمِ الْبَاقِي بِحَذْفِ النُّونِ غَيْرَ نُونِ جَمْعِ الْمُؤَنَّثِ (٤) بِزِيَادَةِ هَمْزَةِ الْوَصْلِ فِي أَوَّلِ جَمْعِ الْمُؤَنَّثِ.",
    id: "Amar mudha’af diambil dari mudhari’ mukhathab dengan empat langkah: ta’ di awalnya dibuang; mufrad mudzakkar dijazmkan dengan fathah; yang lain dengan membuang nun, kecuali nun jamak muannats; dan jamak muannats diberi hamzah washal di awalnya.",
    c: [
      {"a": "فرر", "w": [["تَفِرُّ", "a123", "mudhari’ mukhathab"], ["فِرُّ", "123", "ta’ di awalnya dibuang"], ["فِرَّ", "123", "dijazmkan dengan fathah", "4"]]},
      {"a": "فرر", "w": [["تَفِرَّانِ", "a123aa", "mudhari’ mukhathab"], ["فِرَّانِ", "123aa", "ta’ di awalnya dibuang"], ["فِرَّا", "123a", "dijazmkan dengan membuang nun", "6"]]},
      {"a": "فرر", "w": [["تَفْرِرْنَ", "a123a", "mudhari’ mukhathab"], ["فْرِرْنَ", "123a", "ta’ di awalnya dibuang"], ["اِفْرِرْنَ", "a123a", "ditambah hamzah washal berkasrah", "1"]]}
    ] },
  { n: 17, j: "Wawu di antara fathah dan kasrah dibuang",
    ar: "تُحْذَفُ وَاوٌ إِذَا وَقَعَتْ بَيْنَ فَتْحَةِ حَرْفِ الْمُضَارَعَةِ وَالْكَسْرَةِ.",
    id: "Wawu yang terjepit di antara fathah huruf mudhara’ah dan kasrah dibuang. Kalau huruf mudhara’ahnya berdhammah, wawu itu tetap: يُوصِلُ.",
    c: [
      {"a": "وثب", "w": [["يَوْثِبُ", "a123", "bentuk asalnya"], ["يَثِبُ", "a23", "wawu dibuang"]]}
    ] },
  { n: 18, j: "Wawu sukun sesudah kasrah menjadi ya’",
    ar: "تُقْلَبُ الْوَاوُ السَّاكِنَةُ يَاءً لِلْمُنَاسَبَةِ إِذَا وَقَعَتْ بَعْدَ كَسْرَةٍ.",
    id: "Kasrah serasi dengan ya’. Karena itu wawu sukun yang terletak sesudah kasrah diganti ya’.",
    c: [
      {"a": "وثب", "w": [["مِوْثَبٌ", "a123", "bentuk asalnya"], ["مِيثَبٌ", "a123", "wawu diganti ya’"]]}
    ] },
  { n: 19, j: "Wawu pada mashdar diganti ta’",
    ar: "قَدْ تُحْذَفُ وَاوٌ مِنَ الْمَصْدَرِ وَيُكْسَرُ الْحَرْفُ السَّاكِنُ بَعْدَ الْحَذْفِ وَتُزَادُ التَّاءُ فِي آخِرِهِ.",
    id: "Pada sebagian mashdar, wawu di awalnya dibuang, huruf sukun sesudahnya dikasrahkan, lalu di akhirnya ditambah ta’ marbuthah. Begitu pula عِدَةً dan هِبَةً.",
    c: [
      {"a": "وثب", "w": [["وِثْبًا", "123a", "bentuk asalnya"], ["ثْبًا", "23a", "wawu dibuang"], ["ثِبًا", "23a", "tsa’ yang sukun dikasrahkan"], ["ثِبَةً", "23a", "ditambah ta’ marbuthah di akhirnya"]]}
    ] },
  { n: 20, j: "Ya’ menjadi alif",
    ar: "إِذَا تَحَرَّكَتْ يَاءٌ وَانْفَتَحَ مَا قَبْلَهَا قُلِبَتْ أَلِفًا.",
    id: "Ya’ yang berharakat, dan huruf sebelumnya berfathah, diganti alif.",
    c: [
      {"a": "بيع", "w": [["بَيَعَ", "123", "bentuk asalnya"], ["بَاعَ", "123", "ya’ diganti alif"]]},
      {"a": "رمي", "w": [["رَمَيَ", "123", "bentuk asalnya"], ["رَمَى", "123", "ya’ diganti alif, ditulis dengan bentuk ya’"]]}
    ] },
  { n: 21, j: "Harakat ya’ dipindahkan",
    ar: "إِذَا تَحَرَّكَتْ يَاءٌ وَمَا قَبْلَهَا صَحِيحٌ سَاكِنٌ نُقِلَتْ حَرَكَةُ الْيَاءِ إِلَى الصَّحِيحِ السَّاكِنِ.",
    id: "Ya’ yang berharakat, sedangkan huruf sebelumnya huruf shahih yang sukun, menyerahkan harakatnya kepada huruf itu.",
    c: [
      {"a": "بيع", "w": [["يَبْيِعُ", "a123", "bentuk asalnya"], ["يَبِيعُ", "a123", "kasrah ya’ dipindahkan ke ba’"]]}
    ] },
  { n: 22, j: "Ya’ menjadi hamzah pada faa’il",
    ar: "إِذَا وَقَعَتْ يَاءٌ بَعْدَ أَلِفٍ زَائِدَةٍ فِي وَزْنِ فَاعِلٌ قُلِبَتْ هَمْزَةً.",
    id: "Pada wazan فَاعِلٌ, ya’ yang terletak sesudah alif tambahan diganti hamzah.",
    c: [
      {"a": "بيع", "w": [["بَايِعٌ", "1a23", "bentuk asalnya"], ["بَائِعٌ", "1a23", "ya’ diganti hamzah"]]}
    ] },
  { n: 23, j: "Ya’ boleh menjadi hamzah pada mafaa’il",
    ar: "إِذَا وَقَعَتْ يَاءٌ بَعْدَ أَلِفٍ زَائِدَةٍ فِي وَزْنِ مَفَاعِلُ يَجُوزُ قَلْبُهَا هَمْزَةً.",
    id: "Pada wazan مَفَاعِلُ, ya’ sesudah alif tambahan boleh diganti hamzah, dan boleh dibiarkan.",
    c: [
      {"a": "بيع", "w": [["مَبَايِعُ", "a1a23", "bentuk asalnya"], ["مَبَائِعُ", "a1a23", "ya’ boleh diganti hamzah"]]}
    ] },
  { n: 24, j: "Madhi majhul ajwaf ya’i",
    ar: "مَاضِي الْأَجْوَفِ الْيَائِيِّ إِذَا بُنِيَ لِلْمَجْهُولِ حُذِفَتْ حَرَكَةُ فَاءِ الْفِعْلِ، ثُمَّ نُقِلَتْ حَرَكَةُ عَيْنِ الْفِعْلِ إِلَيْهَا.",
    id: "Ketika madhi ajwaf ya’i dijadikan majhul, harakat fa’ fi’ilnya dibuang, lalu harakat ’ain fi’il dipindahkan ke sana.",
    c: [
      {"a": "بيع", "w": [["بُيِعَ", "123", "bentuk asalnya"], ["بْيِعَ", "123", "dhammah ba’ dibuang"], ["بِيعَ", "123", "kasrah ya’ dipindahkan ke ba’"]]}
    ] },
  { n: 25, j: "Fa’ fi’il berkasrah, tanda ya’",
    ar: "تُكْسَرُ فَاءُ الْفِعْلِ مِنَ الْأَجْوَفِ الْيَائِيِّ الْمَعْرُوفِ لِلدَّلَالَةِ عَلَى الْيَاءِ الْمَحْذُوفَةِ.",
    id: "Pada madhi ajwaf ya’i yang ma’ruf, sesudah hurufnya dibuang karena bertemu dua sukun, fa’ fi’il dikasrahkan. Kasrah itu tanda bahwa yang hilang adalah ya’.",
    c: [
      {"a": "بيع", "w": [["بَيَعْنَ", "123a", "bentuk asalnya"], ["بَاعْنَ", "123a", "ya’ diganti alif", "20"], ["بَعْنَ", "13a", "alif dibuang karena bertemu dua sukun", "10"], ["بِعْنَ", "13a", "ba’ dikasrahkan"]]}
    ] },
  { n: 26, j: "Fa’ fi’il berdhammah, tanda majhul",
    ar: "تُضَمُّ فَاءُ الْفِعْلِ مِنَ الْأَجْوَفِ الْيَائِيِّ الْمَجْهُولِ لِلْفَرْقِ بَيْنَ الْمَعْرُوفِ وَالْمَجْهُولِ.",
    id: "Pada bentuk majhulnya, fa’ fi’il didhammahkan supaya berbeda dari yang ma’ruf: بِعْنَ mereka menjual, بُعْنَ mereka dijual.",
    c: [
      {"a": "بيع", "w": [["بُيِعْنَ", "123a", "bentuk asalnya"], ["بِيْعْنَ", "123a", "harakat ya’ dipindahkan ke ba’", "24"], ["بِعْنَ", "13a", "ya’ dibuang karena bertemu dua sukun", "10"], ["بُعْنَ", "13a", "ba’ didhammahkan"]]}
    ] },
  { n: 27, j: "Ya’ yang berat disukunkan",
    ar: "إِذَا تَحَرَّكَتْ يَاءٌ بِالضَّمِّ أَوْ بِالْكَسْرِ وَمَا قَبْلَهَا مَكْسُورٌ سُكِّنَتْ.",
    id: "Dhammah atau kasrah terasa berat di atas ya’. Kalau huruf sebelumnya berkasrah, ya’ itu disukunkan.",
    c: [
      {"a": "رمي", "w": [["يَرْمِيُ", "a123", "bentuk asalnya"], ["يَرْمِي", "a123", "ya’ disukunkan"]]},
      {"a": "رمي", "w": [["تَرْمِيِينَ", "a123aa", "bentuk asalnya"], ["تَرْمِيْينَ", "a123aa", "ya’ yang pertama disukunkan"], ["تَرْمِينَ", "a12aa", "ya’ yang pertama dibuang karena bertemu dua sukun", "10"]]}
    ] },
  { n: 28, j: "Wawu dan ya’ berkumpul",
    ar: "إِذَا اجْتَمَعَتْ وَاوٌ وَيَاءٌ فِي كَلِمَةٍ وَالْأُولَى مِنْهُمَا سَاكِنَةٌ قُلِبَتِ الْوَاوُ يَاءً، سَوَاءٌ تَقَدَّمَتِ الْوَاوُ أَوْ تَأَخَّرَتْ.",
    id: "Kalau wawu dan ya’ berkumpul dalam satu kata dan yang pertama sukun, wawu diganti ya’, baik wawu itu di depan maupun di belakang. Kedua ya’ itu lalu dilebur.",
    c: [
      {"a": "رمي", "w": [["مَرْمُويٌ", "a12a3", "bentuk asalnya"], ["مَرْمُيٌّ", "a12a3", "wawu diganti ya’, lalu diidghamkan"], ["مَرْمِيٌّ", "a12a3", "mim dikasrahkan agar serasi dengan ya’", "munasabah"]]},
      {"a": "روي", "w": [["رَوْيًا", "123a", "bentuk asalnya"], ["رَيْيًا", "123a", "wawu diganti ya’"], ["رَيًّا", "123a", "ya’ pertama diidghamkan ke ya’ kedua", "11"]]}
    ] },
  { n: 29, j: "Ya’ di ujung kata menjadi hamzah",
    ar: "إِذَا وَقَعَتْ يَاءٌ طَرَفًا بَعْدَ أَلِفٍ زَائِدَةٍ قُلِبَتْ هَمْزَةً.",
    id: "Ya’ yang terletak di ujung kata, sesudah alif tambahan, diganti hamzah.",
    c: [
      {"a": "بكي", "w": [["بُكَايًا", "12a3a", "bentuk asalnya"], ["بُكَاءً", "12a3", "ya’ diganti hamzah"]]}
    ] },
  { n: 30, j: "Wawu menjadi alif",
    ar: "إِذَا تَحَرَّكَتْ وَاوٌ وَانْفَتَحَ مَا قَبْلَهَا قُلِبَتْ أَلِفًا.",
    id: "Wawu yang berharakat, dan huruf sebelumnya berfathah, diganti alif.",
    c: [
      {"a": "قول", "w": [["قَوَلَ", "123", "bentuk asalnya"], ["قَالَ", "123", "wawu diganti alif"]]},
      {"a": "دعو", "w": [["دَعَوَ", "123", "bentuk asalnya"], ["دَعَا", "123", "wawu diganti alif"]]}
    ] },
  { n: 31, j: "Harakat wawu dipindahkan",
    ar: "إِذَا تَحَرَّكَتْ وَاوٌ وَمَا قَبْلَهَا صَحِيحٌ سَاكِنٌ نُقِلَتْ حَرَكَةُ الْوَاوِ إِلَى الصَّحِيحِ السَّاكِنِ.",
    id: "Wawu yang berharakat, sedangkan huruf sebelumnya huruf shahih yang sukun, menyerahkan harakatnya kepada huruf itu.",
    c: [
      {"a": "قول", "w": [["يَقْوُلُ", "a123", "bentuk asalnya"], ["يَقُولُ", "a123", "dhammah wawu dipindahkan ke qaf"]]}
    ] },
  { n: 32, j: "Wawu menjadi hamzah pada faa’il",
    ar: "إِذَا وَقَعَتْ وَاوٌ بَعْدَ أَلِفٍ زَائِدَةٍ فِي وَزْنِ فَاعِلٌ قُلِبَتْ هَمْزَةً.",
    id: "Pada wazan فَاعِلٌ, wawu yang terletak sesudah alif tambahan diganti hamzah.",
    c: [
      {"a": "قول", "w": [["قَاوِلٌ", "1a23", "bentuk asalnya"], ["قَائِلٌ", "1a23", "wawu diganti hamzah"]]}
    ] },
  { n: 33, j: "Wawu boleh menjadi hamzah pada mafaa’il",
    ar: "إِذَا وَقَعَتْ وَاوٌ بَعْدَ أَلِفٍ زَائِدَةٍ فِي وَزْنِ مَفَاعِلُ يَجُوزُ قَلْبُهَا هَمْزَةً.",
    id: "Pada wazan مَفَاعِلُ, wawu sesudah alif tambahan boleh diganti hamzah, dan boleh dibiarkan.",
    c: [
      {"a": "قول", "w": [["مَقَاوِلُ", "a1a23", "bentuk asalnya"], ["مَقَائِلُ", "a1a23", "wawu boleh diganti hamzah"]]}
    ] },
  { n: 34, j: "Wawu di ujung kata menjadi hamzah",
    ar: "إِذَا وَقَعَتْ وَاوٌ طَرَفًا بَعْدَ أَلِفٍ زَائِدَةٍ قُلِبَتْ هَمْزَةً.",
    id: "Wawu yang terletak di ujung kata, sesudah alif tambahan, diganti hamzah.",
    c: [
      {"a": "رجو", "w": [["رَجَاوًا", "12a3a", "bentuk asalnya"], ["رَجَاءً", "12a3", "wawu diganti hamzah"]]}
    ] },
  { n: 35, j: "Madhi majhul ajwaf wawi",
    ar: "مَاضِي الْأَجْوَفِ الْوَاوِيِّ إِذَا بُنِيَ لِلْمَجْهُولِ حُذِفَتْ حَرَكَةُ الْفَاءِ، ثُمَّ نُقِلَتْ حَرَكَةُ الْعَيْنِ إِلَيْهَا، ثُمَّ قُلِبَتِ الْوَاوُ يَاءً لِلْمُنَاسَبَةِ.",
    id: "Ketika madhi ajwaf wawi dijadikan majhul, harakat fa’ fi’ilnya dibuang, lalu harakat ’ain fi’il dipindahkan ke sana. Wawu yang kini sukun sesudah kasrah diganti ya’.",
    c: [
      {"a": "قول", "w": [["قُوِلَ", "123", "bentuk asalnya"], ["قْوِلَ", "123", "dhammah qaf dibuang"], ["قِوْلَ", "123", "kasrah wawu dipindahkan ke qaf"], ["قِيلَ", "123", "wawu diganti ya’"]]}
    ] },
  { n: 36, j: "Fa’ fi’il berdhammah, tanda wawu",
    ar: "تُضَمُّ فَاءُ الْفِعْلِ مِنْ مَاضِي الْأَجْوَفِ الْوَاوِيِّ لِلدَّلَالَةِ عَلَى الْوَاوِ الْمَحْذُوفَةِ.",
    id: "Sesudah hurufnya dibuang karena bertemu dua sukun, fa’ fi’il didhammahkan. Dhammah itu tanda bahwa yang hilang adalah wawu.",
    c: [
      {"a": "قول", "w": [["قَوَلْنَ", "123a", "bentuk asalnya"], ["قَالْنَ", "123a", "wawu diganti alif", "30"], ["قَلْنَ", "13a", "alif dibuang karena bertemu dua sukun", "10"], ["قُلْنَ", "13a", "qaf didhammahkan"]]}
    ] },
  { n: 37, j: "Wawu yang berat disukunkan",
    ar: "إِذَا تَحَرَّكَتْ وَاوٌ بِالضَّمَّةِ أَوْ بِالْكَسْرَةِ وَمَا قَبْلَهَا مَضْمُومٌ سُكِّنَتْ.",
    id: "Dhammah atau kasrah terasa berat di atas wawu. Kalau huruf sebelumnya berdhammah, wawu itu disukunkan.",
    c: [
      {"a": "دعو", "w": [["يَدْعُوُ", "a123", "bentuk asalnya"], ["يَدْعُو", "a123", "wawu disukunkan"]]},
      {"a": "دعو", "w": [["تَدْعُوِينَ", "a123aa", "bentuk asalnya"], ["تَدْعُوْينَ", "a123aa", "wawu disukunkan"], ["تَدْعِينَ", "a12aa", "wawu dibuang karena bertemu dua sukun, dan ’ain dikasrahkan agar serasi dengan ya’", "10"]]}
    ] },
  { n: 38, j: "Wawu keempat atau lebih menjadi ya’",
    ar: "إِذَا وَقَعَتْ وَاوٌ رَابِعَةً فَأَكْثَرَ وَلَمْ يَنْضَمَّ مَا قَبْلَهَا قُلِبَتْ يَاءً.",
    id: "Wawu yang menjadi huruf keempat atau lebih, dan huruf sebelumnya tidak berdhammah, diganti ya’. Karena itu دَعَا memakai alif, sedangkan يُدْعَى memakai bentuk ya’.",
    c: [
      {"a": "دعو", "w": [["دَاعِوٌ", "1a23", "bentuk asalnya"], ["دَاعِيٌ", "1a23", "wawu diganti ya’"], ["دَاعٍ", "1a2", "ya’ disukunkan, lalu dibuang karena bertemu tanwin", "27"]]},
      {"a": "دعو", "w": [["يُدْعَوُ", "a123", "bentuk asalnya"], ["يُدْعَيُ", "a123", "wawu diganti ya’"], ["يُدْعَى", "a123", "ya’ diganti alif", "20"]]}
    ] },
  { n: 39, j: "Wawu berharakat sesudah kasrah menjadi ya’",
    ar: "إِذَا تَحَرَّكَتْ وَاوٌ وَانْكَسَرَ مَا قَبْلَهَا قُلِبَتْ يَاءً.",
    id: "Wawu yang berharakat, dan huruf sebelumnya berkasrah, diganti ya’.",
    c: [
      {"a": "دعو", "w": [["دُعِوَ", "123", "bentuk asalnya"], ["دُعِيَ", "123", "wawu diganti ya’"]]}
    ] },
  { n: 40, j: "Harakat ’ain fi’il pindah ke fa’ fi’il",
    ar: "مَاضِي الْأَجْوَفِ الْمَعْرُوفِ مِنْ بَابِ فَعِلَ إِذَا اتَّصَلَ بِنُونِ جَمْعِ الْمُؤَنَّثِ أَوْ بِضَمِيرِ الْمُخَاطَبِ أَوِ الْمُتَكَلِّمِ حُذِفَتْ حَرَكَةُ فَاءِ الْفِعْلِ وَنُقِلَتْ حَرَكَةُ الْعَيْنِ إِلَى الْفَاءِ.",
    id: "Untuk madhi ajwaf bab فَعِلَ yang ma’ruf. Ketika bersambung dengan nun jamak muannats, dhamir mukhathab, atau dhamir mutakallim, harakat fa’ fi’il dibuang dan diganti dengan harakat ’ain fi’il.",
    c: [
      {"a": "خوف", "w": [["خَوِفْنَ", "123a", "bentuk asalnya"], ["خِوْفْنَ", "123a", "fathah kha’ dibuang, lalu kasrah wawu dipindahkan ke sana"], ["خِفْنَ", "13a", "wawu dibuang karena bertemu dua sukun", "10"]]}
    ] },
  { n: 41, j: "Ya’ di ujung mashdar menjadi hamzah",
    ar: "إِذَا وَقَعَتْ يَاءٌ طَرَفًا بَعْدَ أَلِفٍ زَائِدَةٍ قُلِبَتْ هَمْزَةً.",
    id: "Bunyinya sama dengan kaidah 29. Di sini kaidah itu diulang untuk mashdar إِفْعَالًا, dan berlaku juga pada mashdar mazid yang lain.",
    c: [
      {"a": "هدي", "w": [["إِهْدَايًا", "a12a3a", "bentuk asalnya"], ["إِهْدَاءً", "a12a3", "ya’ diganti hamzah"]]}
    ] }
];
const LAIN = [
  { k: "amar", j: "Membentuk amar dan nahi", dari: "Jilid 1, hlm. 60–61 dan 66",
    ar: "يُؤْخَذُ الْأَمْرُ مِنَ الْمُضَارِعِ الْمُخَاطَبِ: ١) يُحْذَفُ حَرْفُ الْمُضَارَعَةِ، ٢) فَإِنْ كَانَ مَا بَعْدَهُ سَاكِنًا زِيدَتْ هَمْزَةُ الْوَصْلِ مَكْسُورَةً إِنْ كَانَتْ عَيْنُ الْمُضَارِعِ مَكْسُورَةً أَوْ مَفْتُوحَةً، وَمَضْمُومَةً إِنْ كَانَتْ مَضْمُومَةً، ٣) يُسَكَّنُ آخِرُ الْمُفْرَدِ الْمُذَكَّرِ، ٤) تُحْذَفُ النُّونُ مِنْ آخِرِ الْكَلِمَةِ إِلَّا نُونَ النِّسْوَةِ. وَالنَّهْيُ: تُزَادُ «لَا» قَبْلَ الْمُضَارِعِ الْمُخَاطَبِ وَيُجْزَمُ آخِرُهُ.",
    id: "Amar diambil dari mudhari’ mukhathab. Ta’ di awalnya dibuang. Kalau huruf sesudahnya sukun, ditambah hamzah washal; kalau sudah berharakat, tidak perlu. Lalu akhirnya dijazmkan. Nahi lebih singkat: tambahkan لَا di depannya, lalu jazmkan.",
    c: [
      {"a": "كتب", "w": [["تَكْتُبُ", "a123", "mudhari’ mukhathab"], ["كْتُبُ", "123", "ta’ di awalnya dibuang"], ["اُكْتُبُ", "a123", "ditambah hamzah washal berdhammah", "2"], ["اُكْتُبْ", "a123", "dijazmkan dengan sukun", "3"]]},
      {"a": "شرف", "w": [["تُشَرِّفُ", "a12B3", "mudhari’ mukhathab"], ["شَرِّفُ", "12B3", "ta’ di awalnya dibuang; syin sudah berharakat, jadi tanpa hamzah"], ["شَرِّفْ", "12B3", "dijazmkan dengan sukun", "3"]]},
      {"a": "كتب", "w": [["تَكْتُبُ", "a123", "mudhari’ mukhathab"], ["لَا تَكْتُبُ", "a123", "ditambah laa nahiyah di awalnya"], ["لَا تَكْتُبْ", "a123", "dijazmkan dengan sukun", "3"]]}
    ] },
  { k: "afala", j: "Hamzah bab af’ala hilang dan kembali", dari: "Jilid 2",
    ar: "تُحْذَفُ هَمْزَةُ أَفْعَلَ مِنَ الْمُضَارِعِ وَاسْمِ الْفَاعِلِ وَاسْمِ الْمَفْعُولِ، وَتُعَادُ فِي فِعْلِ الْأَمْرِ.",
    id: "Hamzah bab أَفْعَلَ dibuang pada mudhari’, isim fa’il, dan isim maf’ul. Pada amar, hamzah itu kembali dan selalu berfathah.",
    c: [
      {"a": "كرم", "w": [["يُؤَكْرِمُ", "aa123", "bentuk asalnya"], ["يُكْرِمُ", "a123", "hamzahnya dibuang"]]},
      {"a": "كرم", "w": [["تُكْرِمُ", "a123", "mudhari’ mukhathab"], ["كْرِمُ", "123", "ta’ di awalnya dibuang", "amar"], ["أَكْرِمُ", "a123", "hamzah yang dibuang dikembalikan"], ["أَكْرِمْ", "a123", "dijazmkan dengan sukun", "3"]]}
    ] },
  { k: "munasabah", j: "Kasrah sebelum ya’", dari: "Jilid 3, hlm. 6",
    ar: "مَصْدَرُ تَفَعَّلَ وَتَفَاعَلَ عَلَى وَزْنِ تَفَعُّلٍ وَتَفَاعُلٍ، فَإِذَا كَانَتْ لَامُهُ يَاءً كُسِرَ مَا قَبْلَهَا لِمُنَاسَبَةِ الْيَاءِ، نَحْوُ: تَجَلُّيًا ← تَجَلِّيًا، تَبَاكُيًا ← تَبَاكِيًا.",
    id: "Ya’ serasi dengan kasrah. Kalau huruf sebelumnya berdhammah, dhammah itu diganti kasrah. Ini terjadi pada mashdar bab تَفَعَّلَ dan تَفَاعَلَ yang berakhiran ya’, juga pada isim maf’ul seperti مَرْمِيٌّ dan مَبِيعٌ.",
    c: [
      {"a": "جلي", "w": [["تَجَلُّيًا", "a12B3a", "bentuk asalnya"], ["تَجَلِّيًا", "a12B3a", "dhammah lam diganti kasrah"]]},
      {"a": "رمي", "w": [["مَرْمُيٌّ", "a12a3", "sesudah wawunya diganti ya’", "28"], ["مَرْمِيٌّ", "a12a3", "dhammah mim diganti kasrah"]]}
    ] },
  { k: "manqush", j: "Isim manqush dan isim maqshur", dari: "Jilid 3, hlm. 6",
    ar: "اسْمُ الْفَاعِلِ مِنَ النَّاقِصِ اسْمٌ مَنْقُوصٌ تُحْذَفُ يَاؤُهُ مَعَ التَّنْوِينِ: مُتَجَلٍّ، مُقْتَدٍ. وَاسْمُ الْمَفْعُولِ اسْمٌ مَقْصُورٌ تُقْلَبُ يَاؤُهُ أَلِفًا: مُتَجَلًّى، مُقْتَدًى، وَمُؤَنَّثُهُ مُتَجَلَّاةٌ.",
    id: "Isim fa’il naqish kehilangan ya’ ketika bertanwin, dan yang tinggal kasrah tanwin: مُقْتَدٍ, orang yang meneladani. Isim maf’ulnya berakhir alif yang ditulis dengan bentuk ya’: مُقْتَدًى, yang diteladani.",
    c: [
      {"a": "قدي", "w": [["مُقْتَدِيٌ", "a1a23", "bentuk asalnya"], ["مُقْتَدٍ", "a1a2", "ya’ disukunkan, lalu dibuang karena bertemu tanwin", "27"]]},
      {"a": "قدي", "w": [["مُقْتَدَيٌ", "a1a23", "bentuk asalnya"], ["مُقْتَدًى", "a1a23", "ya’ diganti alif, yang tidak dibaca ketika bertanwin", "20"]]}
    ] },
  { k: "iwadh", j: "Ta’ pengganti pada mashdar ajwaf", dari: "Jilid 3, hlm. 46",
    ar: "إِذَا كَانَ الْمَصْدَرُ عَلَى وَزْنِ إِفْعَالٍ أَوِ اسْتِفْعَالٍ مِنَ الْأَجْوَفِ نُقِلَتْ حَرَكَةُ الْعَيْنِ ثُمَّ قُلِبَتْ أَلِفًا ثُمَّ حُذِفَتْ إِحْدَى الْأَلِفَيْنِ لِالْتِقَاءِ السَّاكِنَيْنِ، وَعُوِّضَ عَنْهَا التَّاءُ فِي آخِرِهِ: اِسْتِعْوَانًا ← اِسْتِعَانَةً.",
    id: "Mashdar bab أَفْعَلَ dan اِسْتَفْعَلَ dari fi’il ajwaf kehilangan satu huruf karena bertemu dua sukun. Ta’ marbuthah di akhirnya menjadi penggantinya.",
    c: [
      {"a": "قوم", "w": [["إِقْوَامًا", "a12a3a", "bentuk asalnya"], ["إِقَوْامًا", "a12a3a", "fathah wawu dipindahkan ke qaf", "31"], ["إِقَامًا", "a1a3a", "wawu dibuang karena bertemu dua sukun", "10"], ["إِقَامَةً", "a1a3a", "ditambah ta’ marbuthah sebagai gantinya"]]}
    ] },
  { k: "fuila", j: "Alif sesudah dhammah menjadi wawu", dari: "Jilid 2",
    ar: "إِذَا وَقَعَتِ الْأَلِفُ بَعْدَ ضَمَّةٍ قُلِبَتْ وَاوًا، كَمَا فِي الْمَاضِي الْمَجْهُولِ مِنْ بَابِ فَاعَلَ.",
    id: "Alif tidak bisa dibaca sesudah dhammah, jadi diganti wawu. Karena itu majhul bab فَاعَلَ menjadi فُوعِلَ.",
    c: [
      {"a": "شور", "w": [["شَاوَرَ", "1a23", "ma’rufnya"], ["شُاوِرَ", "1a23", "dijadikan majhul: huruf pertama dhammah, sebelum akhir kasrah"], ["شُووِرَ", "1a23", "alif diganti wawu"]]}
    ] },
  { k: "ittashala", j: "Wawu pada bab ifta’ala menjadi ta’", dari: "Jilid 3, hlm. 24–25",
    ar: "إِذَا وَقَعَتِ الْوَاوُ أَوِ الْيَاءُ فَاءً فِي بَابِ الِافْتِعَالِ قُلِبَتْ تَاءً، ثُمَّ أُدْغِمَتْ فِي تَاءِ الِافْتِعَالِ، نَحْوُ: اِوْتَصَلَ ← اِتْتَصَلَ ← اِتَّصَلَ، اِيْتَسَرَ ← اِتَّسَرَ، وَكَذَا اِتَّقَى أَصْلُهُ اِوْتَقَى.",
    id: "Kalau huruf akar yang pertama pada bab اِفْتَعَلَ berupa wawu atau ya’, huruf itu diganti ta’, lalu diidghamkan ke ta’ sesudahnya.",
    c: [
      {"a": "وصل", "w": [["اِوْتَصَلَ", "a1a23", "bentuk asalnya"], ["اِتْتَصَلَ", "a1a23", "wawu diganti ta’"], ["اِتَّصَلَ", "a1a23", "ta’ pertama diidghamkan ke ta’ kedua", "11"]]},
      {"a": "يسر", "w": [["اِيْتَسَرَ", "a1a23", "bentuk asalnya"], ["اِتْتَسَرَ", "a1a23", "ya’ diganti ta’"], ["اِتَّسَرَ", "a1a23", "ta’ pertama diidghamkan ke ta’ kedua", "11"]]}
    ] },
  { k: "ishthabara", j: "Ta’ bab ifta’ala menjadi dal atau tha’", dari: "Jilid 3, hlm. 20–21",
    ar: "إِذَا وَقَعَتْ تَاءُ اِفْتَعَلَ بَعْدَ دَالٍ أَوْ ذَالٍ أَوْ زَايٍ قُلِبَتْ دَالًا، نَحْوُ: اِدْتَمَعَ ← اِدَّمَعَ، اِذْتَكَرَ ← اِذْدَكَرَ (وَيَجُوزُ اِدَّكَرَ وَاِذَّكَرَ)، اِزْتَجَرَ ← اِزْدَجَرَ. وَإِذَا وَقَعَتْ بَعْدَ صَادٍ أَوْ ضَادٍ أَوْ طَاءٍ أَوْ ظَاءٍ قُلِبَتْ طَاءً، نَحْوُ: اِصْطَبَرَ، اِضْطَرَبَ، اِطَّرَدَ، اِظْطَلَمَ.",
    id: "Supaya mudah diucapkan, ta’ tambahan bab اِفْتَعَلَ menyesuaikan diri dengan huruf sebelumnya. Sesudah د، ذ، ز menjadi dal. Sesudah ص، ض، ط، ظ menjadi tha’.",
    c: [
      {"a": "صبر", "w": [["اِصْتَبَرَ", "a1a23", "bentuk asalnya"], ["اِصْطَبَرَ", "a1a23", "ta’ diganti tha’ karena sesudah shad"]]},
      {"a": "زجر", "w": [["اِزْتَجَرَ", "a1a23", "bentuk asalnya"], ["اِزْدَجَرَ", "a1a23", "ta’ diganti dal karena sesudah zai"]]}
    ] },
  { k: "ikhtara", j: "Ajwaf pada bab ifta’ala dan infa’ala", dari: "Jilid 3, hlm. 26–27 dan 35",
    ar: "مَاضِي الْأَجْوَفِ مِنْ هَذَيْنِ الْبَابَيْنِ وَمُضَارِعُهُ وَاسْمُ فَاعِلِهِ وَاسْمُ مَفْعُولِهِ تُقْلَبُ عَيْنُهُ أَلِفًا لِتَحَرُّكِهَا وَانْفِتَاحِ مَا قَبْلَهَا: اِخْتَارَ، يَخْتَارُ، مُخْتَارٌ. وَفِي الْمَاضِي الْمَجْهُولِ تُنْقَلُ كَسْرَةُ الْعَيْنِ إِلَى مَا قَبْلَهَا بَعْدَ سَلْبِ حَرَكَتِهِ: اُخْتِيرَ، اُنْقِيدَ.",
    id: "Bentuk ma’rufnya mengikuti kaidah 20 dan 30: اِخْتَارَ، يَخْتَارُ. Pada madhi majhul, harakat huruf sebelum ’ain fi’il dibuang, lalu kasrah ’ain fi’il dipindahkan ke sana.",
    c: [
      {"a": "خير", "w": [["اُخْتُيِرَ", "a1a23", "bentuk asalnya"], ["اُخْتْيِرَ", "a1a23", "dhammah ta’ dibuang"], ["اُخْتِيرَ", "a1a23", "kasrah ya’ dipindahkan ke ta’"]]},
      {"a": "قود", "w": [["اُنْقُوِدَ", "aa123", "bentuk asalnya"], ["اُنْقْوِدَ", "aa123", "dhammah qaf dibuang"], ["اُنْقِوْدَ", "aa123", "kasrah wawu dipindahkan ke qaf"], ["اُنْقِيدَ", "aa123", "wawu diganti ya’", "18"]]}
    ] },
  { k: "awashil", j: "Dua wawu di awal kata", dari: "Jilid 3, hlm. 76–77",
    ar: "١- إِذَا اجْتَمَعَتْ وَاوَانِ فِي أَوَّلِ الْكَلِمَةِ وَالثَّانِيَةُ مُتَحَرِّكَةٌ قُلِبَتِ الْأُولَى هَمْزَةً، نَحْوُ: أَوَاصِلُ، أَصْلُهُ وَوَاصِلُ عَلَى وَزْنِ فَوَاعِلَ جَمْعُ وَاصِلَةٍ. ٢- إِذَا اجْتَمَعَتْ وَاوَانِ فِي أَوَّلِ الْكَلِمَةِ وَالثَّانِيَةُ سَاكِنَةٌ أَصْلِيَّةٌ قُلِبَتِ الْأُولَى هَمْزَةً، نَحْوُ: أُولَى، أَصْلُهُ وُولَى عَلَى وَزْنِ فُعْلَى مُؤَنَّثُ أَوَّلَ.",
    id: "Dua wawu tidak berkumpul di awal kata. Wawu yang pertama diganti hamzah.",
    c: [
      {"a": "وصل", "w": [["وَوَاصِلُ", "1aa23", "jamak dari waashilah"], ["أَوَاصِلُ", "1aa23", "wawu pertama diganti hamzah"]]}
    ] },
  { k: "amana", j: "Dua hamzah dalam satu kata", dari: "Jilid 3, hlm. 77",
    ar: "١- إِذَا اجْتَمَعَتْ هَمْزَتَانِ فِي كَلِمَةٍ وَالْأُولَى مَفْتُوحَةٌ وَالثَّانِيَةُ سَاكِنَةٌ قُلِبَتِ الثَّانِيَةُ أَلِفًا، نَحْوُ: آمَنَ أَصْلُهُ أَأْمَنَ. ٢- وَإِذَا كَانَتِ الْأُولَى مَكْسُورَةً قُلِبَتِ الثَّانِيَةُ يَاءً، نَحْوُ: إِيمَانٌ أَصْلُهُ إِئْمَانٌ. ٣- اسْمُ الْفَاعِلِ مِنْ جَاءَ: جَاءٍ، أَصْلُهُ جَائِئٌ، قُلِبَتِ الْهَمْزَةُ الثَّانِيَةُ يَاءً فَصَارَ جَائِيٌ، ثُمَّ أُعِلَّ مِثْلَ رَامٍ.",
    id: "Kalau hamzah yang kedua sukun, ia diganti huruf mad yang serasi dengan harakat hamzah pertama: sesudah fathah menjadi alif, sesudah kasrah menjadi ya’.",
    c: [
      {"a": "أمن", "w": [["أَأْمَنَ", "a123", "wazan af’ala dari akar hamzah, mim, nun"], ["آمَنَ", "123", "hamzah kedua diganti alif"]]},
      {"a": "أمن", "w": [["إِئْمَانٌ", "a12a3", "wazan if’aal"], ["إِيمَانٌ", "a12a3", "hamzah kedua diganti ya’"]]}
    ] },
  { k: "talazhzha", j: "Dua ta’ di awal mudhari’", dari: "Jilid 3, hlm. 77–78",
    ar: "إِذَا اجْتَمَعَتْ تَاءَانِ فِي أَوَّلِ الْمُضَارِعِ يَجُوزُ حَذْفُ إِحْدَاهُمَا، نَحْوُ: نَارًا تَلَظَّى أَصْلُهُ تَتَلَظَّى، فَأَنْتَ لَهُ تَصَدَّى أَصْلُهُ تَتَصَدَّى. وَتَدَاعِيًا وَتَرَاخِيًا أَصْلُهُمَا تَدَاعُوًا وَتَرَاخُوًا: قُلِبَتِ الْوَاوُ يَاءً تَبَعًا لِلْمَاضِي (تَدَاعَى وَتَرَاخَى)، ثُمَّ كُسِرَ مَا قَبْلَهَا لِمُنَاسَبَةِ الْيَاءِ.",
    id: "Kalau ta’ mudhara’ah bertemu ta’ bab تَفَعَّلَ atau تَفَاعَلَ, salah satunya boleh dibuang. Contohnya نَارًا تَلَظَّى di surat Al-Lail ayat 14.",
    c: [
      {"a": "لظي", "w": [["تَتَلَظَّى", "aa12B3", "bentuk asalnya"], ["تَلَظَّى", "a12B3", "salah satu ta’ dibuang"]]}
    ] },
  { k: "khudz", j: "Fi’il di luar kaidah", dari: "Jilid 3, hlm. 74–76",
    ar: "وَهِيَ: أَخَذَ، أَكَلَ، أَمَرَ، سَأَلَ، رَأَى. فِعْلُ الْأَمْرِ مِنْ أَخَذَ وَأَكَلَ: خُذْ وَكُلْ (لَا أُؤْخُذْ وَأُؤْكُلْ)، وَمِنْ أَمَرَ: مُرْ، وَيَجُوزُ أُؤْمُرْ إِذَا كَانَ فِي أَوَّلِ الْكَلَامِ وَاوٌ نَحْوُ: وَأْمُرْ أَهْلَكَ بِالصَّلَاةِ. وَمِنْ سَأَلَ: سَلْ وَاِسْأَلْ. وَمُضَارِعُ رَأَى: يَرَى (أَصْلُهُ يَرْأَى حُذِفَتِ الْهَمْزَةُ)، وَأَمْرُهُ: رَ، رَيَا، رَوْا، رَيْ، رَيَا، رَيْنَ.",
    id: "Lima fi’il yang sangat sering dipakai menyimpang dari kaidah: hamzahnya dibuang pada sebagian bentuknya. Contohnya خُذْ (ambillah), كُلْ (makanlah), dan يَرَى (ia melihat).",
    c: [
      {"a": "أخذ", "w": [["أُؤْخُذْ", "a123", "bentuk menurut kaidah"], ["خُذْ", "23", "kedua hamzahnya dibuang"]]},
      {"a": "رأي", "w": [["يَرْأَى", "a123", "bentuk menurut kaidah"], ["يَرَى", "a13", "hamzah dibuang, dan fathahnya pindah ke ra’"]]}
    ] },
  { k: "tetap", j: "Yang tidak berubah", dari: "Jilid 2",
    ar: "إِذَا لَمْ يَتَحَقَّقْ شَرْطُ الْإِعْلَالِ أَوِ الْإِدْغَامِ بَقِيَتِ الْكَلِمَةُ عَلَى أَصْلِهَا وَصُرِّفَتْ كَالصَّحِيحِ.",
    id: "Tidak semua huruf illat berubah. Kalau syarat i’lal atau idghamnya tidak terpenuhi, kata itu ditashrifkan seperti fi’il shahih. Pada طَوَّلَ, misalnya, wawu yang pertama sukun karena tasydid babnya, jadi tidak diganti alif seperti pada طَالَ.",
    c: [
      {"a": "طول", "w": [["طَوَّلَ", "12B3", "wawu tetap: yang pertama sukun karena tasydid"]], "s": "2"},
      {"a": "شور", "w": [["شَاوَرَ", "1a23", "wawu tetap: huruf sebelumnya alif"]], "s": "2"},
      {"a": "وحد", "w": [["يُوَحِّدُ", "a12B3", "wawu tetap: huruf mudhara’ahnya berdhammah"]], "s": "1"}
    ] }
];
const KELOMPOK = [
  {"k": "umum", "j": "Kaidah umum", "ar": "الْقَوَاعِدُ الْعَامَّةُ", "dari": 1, "sampai": 10, "id": "Hamzah washal, jazm, isim zaman dan makan, serta pertemuan dua sukun. Dipakai di hampir semua tabel."},
  {"k": "idgham", "j": "Idgham", "ar": "الْمُضَاعَفُ", "dari": 11, "sampai": 16, "id": "Untuk fi’il mudha’af, yaitu fi’il yang huruf kedua dan ketiganya sama."},
  {"k": "mitsal", "j": "Mitsal", "ar": "الْمِثَالُ", "dari": 17, "sampai": 19, "id": "Untuk fi’il yang huruf pertamanya wawu."},
  {"k": "ajwaf-yai", "j": "Ajwaf ya’i", "ar": "الْأَجْوَفُ الْيَائِيُّ", "dari": 20, "sampai": 26, "id": "Untuk fi’il yang huruf tengahnya ya’. Kaidah 20 berlaku juga ketika ya’ itu huruf terakhir."},
  {"k": "naqish-yai", "j": "Naqish ya’i", "ar": "النَّاقِصُ الْيَائِيُّ", "dari": 27, "sampai": 29, "id": "Untuk fi’il yang huruf terakhirnya ya’, termasuk lafif."},
  {"k": "ajwaf-wawi", "j": "Ajwaf wawi", "ar": "الْأَجْوَفُ الْوَاوِيُّ", "dari": 30, "sampai": 36, "id": "Untuk fi’il yang huruf tengahnya wawu. Hampir semuanya kembaran dari kaidah ya’."},
  {"k": "naqish-wawi", "j": "Naqish wawi", "ar": "النَّاقِصُ الْوَاوِيُّ", "dari": 37, "sampai": 39, "id": "Untuk fi’il yang huruf terakhirnya wawu."},
  {"k": "dua-akhir", "j": "Dua kaidah terakhir", "ar": "مِنْ بَابِ فَعِلَ وَأَفْعَلَ", "dari": 40, "sampai": 41, "id": "Satu untuk ajwaf bab fa’ila, satu untuk mashdar mazid."}
];
/* kata di Al-Fatihah yang mengikuti kaidah-kaidah ini */
const FATIHAH = [
  { t: "نَسْتَعِينُ", ayat: "Al-Fatihah, ayat 5", c: {"a": "عون", "w": [["نَسْتَعْوِنُ", "aaa123", "bentuk asalnya"], ["نَسْتَعِوْنُ", "aaa123", "kasrah wawu dipindahkan ke ’ain", "31"], ["نَسْتَعِينُ", "aaa123", "wawu diganti ya’", "18"]]} },
  { t: "اِهْدِنَا", ayat: "Al-Fatihah, ayat 6", c: {"a": "هدي", "w": [["تَهْدِي", "a123", "mudhari’ mukhathab"], ["هْدِي", "123", "ta’ di awalnya dibuang", "amar"], ["اِهْدِي", "a123", "ditambah hamzah washal berkasrah", "1"], ["اِهْدِ", "a12", "dijazmkan dengan membuang ya’", "5"]]} },
  { t: "الْمُسْتَقِيمَ", ayat: "Al-Fatihah, ayat 6", c: {"a": "قوم", "w": [["مُسْتَقْوِمٌ", "aaa123", "bentuk asalnya"], ["مُسْتَقِوْمٌ", "aaa123", "kasrah wawu dipindahkan ke qaf", "31"], ["مُسْتَقِيمٌ", "aaa123", "wawu diganti ya’", "18"]]} },
  { t: "الضَّالِّينَ", ayat: "Al-Fatihah, ayat 7", c: {"a": "ضلل", "w": [["ضَالِلِينَ", "1a23aa", "bentuk asalnya"], ["ضَالْلِينَ", "1a23aa", "kasrah lam yang pertama dibuang", "12"], ["ضَالِّينَ", "1a23aa", "lam pertama diidghamkan ke lam kedua", "12"]]} }
];
/* kaidah ya’ dan kembarannya pada wawu */
const PASANGAN = [
  ["Diganti alif, sesudah fathah", [20], [30]],
  ["Harakatnya pindah ke huruf sukun sebelumnya", [21], [31]],
  ["Menjadi hamzah pada wazan فَاعِلٌ", [22], [32]],
  ["Boleh menjadi hamzah pada wazan مَفَاعِلُ", [23], [33]],
  ["Menjadi hamzah di ujung kata", [29, 41], [34]],
  ["Madhi majhul ajwaf", [24], [35]],
  ["Harakat fa’ fi’il menandai huruf yang dibuang", [25], [36]],
  ["Disukunkan karena berat", [27], [37]]
];
module.exports = { KAIDAH, LAIN, KELOMPOK, FATIHAH, PASANGAN };
