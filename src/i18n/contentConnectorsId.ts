export interface ConnectorIdTranslation {
  subFunction: string;
  meaning: string;
  punctuationRule: string;
  examples: {
    contextNote: string;
    translation: string;
  }[];
  commonMistakeExplanation: string;
  comparisons: Record<string, string>;
  quickCheck: {
    prompt: string;
    hint: string;
    reason: string;
    optionLabels?: Record<string, string>;
  };
}

export const CONNECTORS_ID: Record<string, ConnectorIdTranslation> = {
  // Addition (1-4)
  furthermore: {
    subFunction: 'Menambahkan poin akademik penguat',
    meaning: 'Digunakan untuk memperkenalkan poin tambahan yang memperkuat argumen sebelumnya.',
    punctuationRule: 'Di awal kalimat atau setelah titik koma, ikuti "Furthermore" dengan tanda koma.',
    examples: [
      {
        contextNote: 'Menambahkan manfaat utama kedua yang sama pentingnya atau lebih kuat.',
        translation:
          'Seminar daring mengurangi biaya perjalanan. Selain itu, seminar tersebut memungkinkan akademisi internasional berpartisipasi secara serentak.',
      },
      {
        contextNote: 'Menghubungkan dua klausa independen yang erat dengan tanda titik koma.',
        translation:
          'Protokol tersebut meningkatkan akurasi data; selain itu, protokol itu menurunkan waktu pemrosesan sebesar 30 persen.',
      },
    ],
    commonMistakeExplanation:
      'Hindari menggabungkan dua kalimat utuh hanya dengan koma sebelum "furthermore" (Comma Splice). Gunakan titik atau titik koma.',
    comparisons: {
      moreover:
        'Registri bahasanya sangat mirip; "moreover" sering menandai poin pendukung yang lebih menentukan atau lebih kuat.',
      'in-addition':
        'Netral hingga formal; "in addition to + noun" dapat bekerja dalam satu klausa, sedangkan "furthermore" tidak bisa mengambil objek nomina.',
    },
    quickCheck: {
      prompt: 'Pilih kalimat dengan tanda baca tepat menggunakan "furthermore":',
      hint: 'Sentence Connector memerlukan titik atau titik koma sebelumnya dan koma sesudahnya.',
      reason: '"Furthermore" membuka klausa independen baru setelah titik dan langsung diikuti koma.',
    },
  },
  moreover: {
    subFunction: 'Menambahkan bukti pendukung yang menentukan',
    meaning: 'Memperkenalkan poin lanjutan yang memberi bobot signifikan pada klaim yang sedang dibahas.',
    punctuationRule: 'Letakkan titik atau titik koma sebelum "moreover" dan koma tepat sesudahnya.',
    examples: [
      {
        contextNote: 'Menguatkan argumen dengan bukti jangka panjang.',
        translation:
          'Intervensi tersebut meningkatkan kelancaran membaca. Terlebih lagi, pemantauan lanjutan memastikan peningkatan itu bertahan setelah enam bulan.',
      },
    ],
    commonMistakeExplanation:
      '"Moreover" tidak dapat langsung mendahului frasa nomina; gunakan "in addition to" atau "besides" sebelum kata benda.',
    comparisons: {
      furthermore:
        'Sering dapat saling menggantikan di awal kalimat, meskipun "moreover" menekankan perkembangan argumen yang lebih menentukan.',
    },
    quickCheck: {
      prompt: 'Struktur mana yang menggunakan "moreover" dengan benar?',
      hint: '"Moreover" menghubungkan dua kalimat utuh yang terpisah, bukan klausa terikat.',
      reason: '"Moreover" adalah Sentence Connector, sehingga memulai kalimat baru (atau mengikuti titik koma) dan diikuti koma.',
    },
  },
  'in-addition': {
    subFunction: 'Menambahkan informasi pelengkap',
    meaning: 'Memperkenalkan fakta atau faktor tambahan tanpa harus menyiratkan bobot yang lebih berat.',
    punctuationRule:
      'Ikuti "In addition" dengan koma di awal kalimat; gunakan "in addition to + nomina" tanpa koma antara "to" dan nominanya.',
    examples: [
      {
        contextNote: 'Menambahkan langkah prosedural kedua secara jelas.',
        translation:
          'Peserta mengisi survei awal. Selain itu, mereka mengumpulkan catatan refleksi mingguan.',
      },
    ],
    commonMistakeExplanation: 'Bila diikuti frasa nomina, preposisi "to" wajib disertakan.',
    comparisons: {
      additionally:
        '"Additionally" adalah konektor adverbia satu kata, sedangkan "in addition" dapat berkembang menjadi "in addition to + nomina".',
    },
    quickCheck: {
      prompt: 'Lengkapi kalimat: "___ the lab report, students must submit raw datasets."',
      hint: 'Perhatikan bahwa "the lab report" adalah frasa nomina, bukan klausa utuh.',
      reason: 'Di depan frasa nomina, "in addition to" berfungsi sebagai Prepositional Phrase.',
    },
  },
  additionally: {
    subFunction: 'Menambahkan poin relevan lainnya',
    meaning: 'Menandai poin pelengkap terpisah dalam tulisan akademik yang jelas.',
    punctuationRule: 'Ikuti dengan koma saat ditempatkan di awal kalimat.',
    examples: [
      {
        contextNote: 'Menyajikan layanan yang sejajar.',
        translation:
          'Arsip tersebut menyimpan manuskrip cetak. Selain itu, arsip tersebut memelihara pindaian digital beresolusi tinggi untuk peneliti jarak jauh.',
      },
    ],
    commonMistakeExplanation: '"Additionally" adalah adverbia dan tidak diikuti "to + nomina".',
    comparisons: {
      'in-addition':
        'Bermakna sama di awal kalimat; "in addition to" wajib digunakan sebelum kata benda.',
    },
    quickCheck: {
      prompt: 'Pilih opsi terbaik: "The study measured test anxiety. ___, it tracked sleep duration."',
      hint: 'Kedua kalimat menjelaskan variabel yang diukur oleh penelitian.',
      reason: '"Additionally" menambahkan variabel terukur kedua dengan bersih.',
    },
  },

  // Comparison (5-7)
  similarly: {
    subFunction: 'Menarik kesejajaran antara dua kasus',
    meaning: 'Menunjukkan bahwa situasi, temuan, atau argumen kedua menyerupai yang pertama.',
    punctuationRule: 'Gunakan titik atau titik koma sebelum "similarly" lalu ikuti dengan tanda koma.',
    examples: [
      {
        contextNote: 'Membandingkan dua tren positif di wilayah yang berbeda.',
        translation:
          'Distrik perkotaan melaporkan kenaikan pengguna transportasi umum. Demikian pula, koridor kereta pinggiran kota mengalami kenaikan 14 persen.',
      },
    ],
    commonMistakeExplanation: '"Similarly" harus memperkenalkan kesamaan, bukan pertentangan.',
    comparisons: {
      likewise:
        '"Likewise" sedikit lebih ringkas dan sering membandingkan tindakan manusia atau respons institusi yang sejajar.',
    },
    quickCheck: {
      prompt:
        'Konektor mana yang tepat: "Biology labs require strict safety gear. ___, chemistry labs enforce protective eyewear."',
      hint: 'Kedua departemen menerapkan aturan keselamatan yang sejajar.',
      reason: '"Similarly" menyoroti aturan sejajar antara laboratorium biologi dan kimia.',
    },
  },
  likewise: {
    subFunction: 'Menunjukkan perilaku atau hasil yang serupa',
    meaning: 'Menandakan bahwa subjek kedua berperilaku atau merespons dengan cara yang sama seperti subjek pertama.',
    punctuationRule: 'Ikuti "Likewise" dengan koma di awal kalimat.',
    examples: [
      {
        contextNote: 'Menunjukkan kebutuhan yang sejajar pada dua kelompok mahasiswa.',
        translation:
          'Mahasiswa tahun pertama kesulitan dengan sitasi akademik. Begitu pula, mahasiswa pindahan meminta lokakarya khusus mengenai pengutipan.',
      },
    ],
    commonMistakeExplanation:
      '"Likewise" adalah konektor adverbia; sebelum frasa nomina, gunakan "like" atau "similar to".',
    comparisons: {
      similarly:
        'Sering dapat saling menggantikan di awal kalimat; "likewise" jarang diikuti "to + nomina".',
    },
    quickCheck: {
      prompt: 'Pilih kalimat yang tepat secara tata bahasa:',
      hint: '"Likewise" memulai klausa lengkap setelah titik atau titik koma.',
      reason: '"Likewise" berperan sebagai Sentence Connector yang diikuti koma.',
    },
  },
  'in-the-same-way': {
    subFunction: 'Membandingkan proses atau metode yang sejajar',
    meaning: 'Menekankan bahwa dua proses bekerja melalui mekanisme yang setara.',
    punctuationRule: 'Ikuti dengan koma saat diletakkan di awal kalimat.',
    examples: [
      {
        contextNote: 'Menarik analogi eksplisit antara dua alur kerja.',
        translation:
          'Tinjauan sejawat menyaring cacat dalam makalah ilmiah. Dengan cara yang sama, peninjauan kode menangkap kesalahan logika sebelum perangkat lunak dirilis.',
      },
    ],
    commonMistakeExplanation: '"In the same way that..." memerlukan klausa Subjek + Kata Kerja yang lengkap.',
    comparisons: {
      similarly:
        '"In the same way" menekankan kesamaan metode/mekanisme, sedangkan "similarly" mencakup kemiripan secara umum.',
    },
    quickCheck: {
      prompt:
        '"Warm-up exercises prepare muscles for movement. ___, brief outlines prepare writers for drafting."',
      hint: 'Kedua proses menjalankan peran persiapan yang serupa.',
      reason: '"In the same way" menghubungkan dua mekanisme yang sebanding.',
    },
  },

  // Contrast & Alternatives (8-13)
  however: {
    subFunction: 'Memperkenalkan pertentangan atau batasan tak terduga',
    meaning: 'Menandai keterbatasan, pengecualian, atau poin berlawanan terhadap kalimat sebelumnya.',
    punctuationRule:
      'Jangan pernah menggabungkan dua klausa independen hanya dengan ", however,". Gunakan ". However," atau "; however,".',
    examples: [
      {
        contextNote: 'Menyeimbangkan kelebihan dengan kendala praktis.',
        translation:
          'Metode ini tidak mahal. Namun, metode ini membutuhkan waktu persiapan yang jauh lebih lama.',
      },
      {
        contextNote: 'Titik koma menghubungkan dua klausa kontras yang berpasangan erat.',
        translation: 'Pendaftaran awal melonjak; namun, tingkat retensi menurun pada minggu keempat.',
      },
    ],
    commonMistakeExplanation:
      'Menaruh koma di kedua sisi "however" di antara dua kalimat lengkap menimbulkan kesalahan Comma Splice.',
    comparisons: {
      although:
        '"Although" adalah Subordinating Conjunction yang menyatukan dua klausa dalam satu kalimat (tanpa koma tepat setelah "although").',
      'by-contrast':
        '"By contrast" membandingkan dua kelompok/hal berbeda secara berdampingan; "however" membatasi satu topik yang sama.',
    },
    quickCheck: {
      prompt: 'Kalimat mana yang menggunakan "however" tanpa kesalahan tanda baca?',
      hint: 'Titik koma sebelum dan koma sesudah "however" menghindari Comma Splice.',
      reason: '"; however," memisahkan dua klausa independen dengan benar.',
    },
  },
  nevertheless: {
    subFunction: 'Pertentangan konsesif ("meskipun demikian")',
    meaning: 'Memperkenalkan fakta atau tindakan yang tetap berlaku meski ada hambatan serius sebelumnya.',
    punctuationRule: 'Letakkan titik atau titik koma sebelum dan koma sesudah "nevertheless".',
    examples: [
      {
        contextNote: 'Menunjukkan ketekunan/keberhasilan meski menghadapi kesulitan.',
        translation:
          'Manuskrip arsip tersebut rusak parah akibat air. Meskipun demikian, ahli bahasa berhasil memulihkan 80 persen teksnya.',
      },
    ],
    commonMistakeExplanation:
      '"Nevertheless" tidak dapat mengambil objek nomina; gunakan "despite" sebelum kata benda.',
    comparisons: {
      however:
        '"Nevertheless" secara khusus bermakna "meskipun hal yang baru disebutkan" (konsesi), sedangkan "however" mencakup segala jenis pertentangan.',
    },
    quickCheck: {
      prompt:
        'Pilih konektor terbaik: "The budget was cut by half. ___, the team delivered the prototype on time."',
      hint: 'Hasil kedua terjadi meskipun ada hambatan besar.',
      reason: '"Nevertheless" menandai konsesi meskipun anggaran dipotong.',
    },
  },
  'by-contrast': {
    subFunction: 'Membandingkan dua subjek yang berlawanan secara langsung',
    meaning: 'Menyoroti perbedaan tajam antara Subjek A dan Subjek B.',
    punctuationRule: 'Ikuti "By contrast" dengan tanda koma di awal kalimat.',
    examples: [
      {
        contextNote: 'Mempertentangkan dua kelompok eksperimen yang berbeda.',
        translation:
          'Kelompok A menerima umpan balik tutor mingguan. Sebaliknya, Kelompok B hanya belajar dengan petunjuk otomatis.',
      },
    ],
    commonMistakeExplanation:
      'Saat membatasi satu subjek tunggal alih-alih membandingkan dua hal berbeda, "however" lebih jelas daripada "by contrast".',
    comparisons: {
      however:
        'Gunakan "by contrast" saat beralih ke subjek/kelompok kedua dengan ciri yang berlawanan.',
    },
    quickCheck: {
      prompt:
        '"Coastal regions experienced heavy rainfall. ___, inland valleys faced prolonged drought."',
      hint: 'Dua wilayah berbeda menunjukkan kondisi cuaca yang berlawanan.',
      reason: '"By contrast" mempertentangkan wilayah pesisir dan lembah pedalaman secara langsung.',
    },
  },
  although: {
    subFunction: 'Menghubungkan dua klausa kontras dalam satu kalimat (Subordinasi)',
    meaning: 'Memperkenalkan klausa konsesif terikat ("meskipun") di dalam satu kalimat tunggal.',
    punctuationRule:
      'Jangan pernah menaruh koma tepat setelah "Although", dan jangan memakai "but" lagi di dalam kalimat yang sama.',
    examples: [
      {
        contextNote: 'Menggabungkan klausa terikat dan klausa utama dalam satu kalimat.',
        translation:
          'Meskipun metode ini tidak mahal, metode ini membutuhkan pelatihan yang cukup besar.',
      },
    ],
    commonMistakeExplanation:
      'Dalam bahasa Inggris, jangan pernah memasangkan "although" dengan "but" di dalam kalimat yang sama.',
    comparisons: {
      despite: '"Although" diikuti klausa lengkap (Subjek + Kata Kerja); "despite" diikuti frasa nomina atau gerund -ing.',
      however:
        '"Although" menghubungkan klausa dalam satu kalimat; "however" menghubungkan dua kalimat independen.',
    },
    quickCheck: {
      prompt:
        'Perbaiki kesalahan tata bahasa: "Although the survey was brief, but respondents gave detailed notes."',
      hint: 'Hapus Coordinating Conjunction yang berlebih.',
      reason: '"Although" sudah membawa makna pertentangan; menambahkan "but" tidak gramatikal.',
    },
  },
  despite: {
    subFunction: 'Konsesi preposisional sebelum frasa nomina atau -ing',
    meaning: 'Menunjukkan bahwa sesuatu terjadi terlepas dari adanya faktor atau halangan berbentuk kata benda.',
    punctuationRule:
      'Jangan menulis "despite of". Ikuti "despite" langsung dengan nomina, pronomina, atau kata kerja -ing.',
    examples: [
      {
        contextNote: 'Diikuti langsung oleh frasa nomina ("strict sample limitations").',
        translation:
          'Meskipun terdapat keterbatasan sampel yang ketat, uji coba tersebut mengungkap pola yang jelas.',
      },
    ],
    commonMistakeExplanation: '"Despite" tidak pernah memakai "of" (hanya "in spite of" yang memakai "of").',
    comparisons: {
      although: 'Gunakan "despite + nomina", dan "although + subjek + kata kerja".',
    },
    quickCheck: {
      prompt: 'Pilih frasa yang tepat: "___ the missing records, historians reconstructed the timeline."',
      hint: '"The missing records" adalah frasa nomina tanpa kata kerja.',
      reason: '"Despite" mendahului frasa nomina secara langsung tanpa "of".',
    },
  },
  alternatively: {
    subFunction: 'Mengajukan opsi kedua yang valid',
    meaning: 'Memperkenalkan pilihan tindakan, metode, atau interpretasi lain yang memungkinkan.',
    punctuationRule: 'Ikuti dengan koma saat mengawali kalimat.',
    examples: [
      {
        contextNote: 'Menyajikan pilihan metode praktis kedua.',
        translation:
          'Pengajar dapat menilai esai dengan skala holistik. Sebagai alternatif, mereka dapat menerapkan rubrik analitik dengan kriteria berbobot.',
      },
    ],
    commonMistakeExplanation:
      '"Alternatively" menyiratkan memilih satu opsi alih-alih opsi lain, bukan menggabungkan keduanya.',
    comparisons: {
      however:
        '"Alternatively" menawarkan pilihan pengganti; "however" menandai ketidaksepakatan atau batasan.',
    },
    quickCheck: {
      prompt: '"Researchers can collect interviews in person. ___, they may conduct video calls."',
      hint: 'Panggilan video merupakan pilihan metode kedua.',
      reason: '"Alternatively" memperkenalkan metode pengganti.',
    },
  },

  // Cause & Effect (14-20)
  because: {
    subFunction: 'Memperkenalkan klausa sebab langsung',
    meaning: 'Menjelaskan mengapa suatu peristiwa atau hasil terjadi memakai klausa Subjek + Kata Kerja lengkap.',
    punctuationRule:
      'Saat kalimat dimulai dengan "Because...", beri koma setelah klausa terikat tersebut; hindari fragmen "Because..." yang berdiri sendiri.',
    examples: [
      {
        contextNote: 'Menjelaskan alasan langsung rendahnya penyimpangan pengukuran.',
        translation:
          'Karena sensor dikalibrasi ulang setiap hari, penyimpangan pengukuran tetap minimal.',
      },
    ],
    commonMistakeExplanation:
      'Klausa "because" yang berdiri sendiri adalah fragmen terikat dan harus disambungkan ke klausa utama.',
    comparisons: {
      'because-of': '"Because" mengambil klausa lengkap (S+V); "because of" mengambil frasa nomina.',
      therefore: '"Because" memperkenalkan sebab; "therefore" memperkenalkan akibat/hasil.',
    },
    quickCheck: {
      prompt: 'Kalimat mana yang terhindar dari kesalahan fragmen?',
      hint: '"Because" menghubungkan klausa sebab terikat ke klausa independen.',
      reason: 'Menempelkan klausa "because" secara langsung menghindari fragmen kalimat.',
    },
  },
  'because-of': {
    subFunction: 'Memperkenalkan sebab melalui frasa nomina',
    meaning: 'Menghubungkan suatu hasil ke kata benda, faktor, atau peristiwa berbentuk nomina.',
    punctuationRule: 'Ikuti langsung dengan frasa nomina (jangan pernah klausa kata kerja finit).',
    examples: [
      {
        contextNote: 'Mengaitkan penundaan ke frasa nomina "unusually heavy monsoon rains".',
        translation: 'Uji lapangan ditunda karena hujan monsun yang sangat deras.',
      },
    ],
    commonMistakeExplanation: 'Jangan menempatkan klausa Subjek + Kata Kerja setelah "because of".',
    comparisons: {
      'due-to':
        '"Due to" sedikit lebih formal dalam tulisan akademik dan lazim mengikuti "be" atau frasa nomina.',
    },
    quickCheck: {
      prompt: '"Several archives digitized their holdings ___ fragile paper decay."',
      hint: '"Fragile paper decay" adalah frasa nomina tanpa kata kerja.',
      reason: '"Because of" memperkenalkan sebab berbentuk frasa nomina.',
    },
  },
  'due-to': {
    subFunction: 'Atribusi sebab nominal formal',
    meaning: 'Ungkapan akademik formal yang menunjukkan bahwa suatu faktor nomina menyebabkan sebuah kondisi.',
    punctuationRule:
      'Ikuti dengan frasa nomina; dalam prosa formal ketat, pasangkan dengan "be" ("was due to") atau "the fact that".',
    examples: [
      {
        contextNote: 'Penjelasan kausal formal setelah "was".',
        translation: 'Ketidaksesuaian tersebut disebabkan oleh kalibrasi instrumen yang tidak konsisten.',
      },
    ],
    commonMistakeExplanation: '"Due to" menuntut frasa nomina, bukan klausa kata kerja finit.',
    comparisons: {
      'because-of': '"Due to" memiliki laras bahasa akademik sedikit lebih formal daripada "because of".',
    },
    quickCheck: {
      prompt: 'Pilih pelengkap formal: "The drop in accuracy was ___ missing baseline data."',
      hint: 'Kata ini mengikuti "was" dan mendahului frasa nomina.',
      reason: '"Was due to + frasa nomina" adalah konstruksi kausal formal yang baku.',
    },
  },
  therefore: {
    subFunction: 'Menarik hasil atau simpulan logis',
    meaning: 'Menunjukkan bahwa pernyataan berikutnya adalah konsekuensi logis dari hal sebelumnya.',
    punctuationRule: 'Dahului dengan titik atau titik koma dan ikuti dengan tanda koma.',
    examples: [
      {
        contextNote: 'Menyatakan konsekuensi metodologis.',
        translation:
          'Kumpulan data tersebut memiliki celah yang besar. Oleh karena itu, temuannya harus ditafsirkan secara hati-hati.',
      },
    ],
    commonMistakeExplanation: 'Koma sebelum "therefore" menciptakan Comma Splice.',
    comparisons: {
      consequently:
        '"Therefore" sering menandai penalaran logis/deduktif; "consequently" menyoroti akibat nyata secara langsung.',
      'so-conj':
        '"So" adalah Coordinating Conjunction yang dipakai dengan koma di dalam satu kalimat dan sedikit kurang formal.',
    },
    quickCheck: {
      prompt: '"The sample lacked a control group. ___, causal claims cannot be confirmed."',
      hint: 'Klausa kedua menyatakan konsekuensi logis dari klausa pertama.',
      reason: '"Therefore" menghubungkan premis dengan hasil metodologisnya yang logis.',
    },
  },
  consequently: {
    subFunction: 'Menunjukkan akibat atau hasil langsung',
    meaning: 'Menekankan bahwa suatu hasil terjadi sebagai akibat langsung dari peristiwa sebelumnya.',
    punctuationRule: 'Gunakan titik atau titik koma sebelum dan koma sesudah "consequently".',
    examples: [
      {
        contextNote: 'Menunjukkan akibat perilaku langsung dari perubahan kebijakan.',
        translation:
          'Jam buka perpustakaan diperpanjang hingga tengah malam. Akibatnya, keterisian ruang belajar malam berlipat ganda.',
      },
    ],
    commonMistakeExplanation: '"Consequently" adalah konektor adverbia dan tidak pernah memakai "of".',
    comparisons: {
      'as-a-result':
        'Maknanya sangat dekat; "as a result of + nomina" juga dapat mengambil objek nomina.',
    },
    quickCheck: {
      prompt: '"Server traffic tripled during finals week. ___, response latency increased."',
      hint: 'Latensi yang meningkat adalah efek langsung dari lonjakan trafik tiga kali lipat.',
      reason: '"Consequently" menandai akibat langsung.',
    },
  },
  'as-a-result': {
    subFunction: 'Menyatakan akibat dengan jelas',
    meaning: 'Menghubungkan sebab sebelumnya ke akibat yang dapat diamati.',
    punctuationRule:
      'Ikuti "As a result" dengan koma; gunakan "as a result of + nomina" saat menempelkan sebab berbentuk kata benda.',
    examples: [
      {
        contextNote: 'Menghubungkan intervensi pengajaran dengan perilaku mahasiswa.',
        translation:
          'Kurikulum tersebut mengintegrasikan umpan balik sejawat mingguan. Akibatnya, mahasiswa menyunting transisi lebih awal dalam siklus penulisan.',
      },
    ],
    commonMistakeExplanation: 'Jangan mengikuti "as a result" dengan "that + klausa".',
    comparisons: {
      therefore:
        '"As a result" menekankan dampak empiris; "therefore" menekankan deduksi logis.',
    },
    quickCheck: {
      prompt: '"Soil moisture dropped sharply. ___, early seedlings wilted."',
      hint: 'Layunya bibit adalah akibat fisik yang teramati dari tanah kering.',
      reason: '"As a result" menghubungkan sebab ke hasil fisiknya.',
    },
  },
  'this-suggests-that': {
    subFunction: 'Menganalisis hasil dan penafsiran hati-hati',
    meaning: 'Menafsirkan bukti penelitian secara terukur tanpa melebih-lebihkan kepastian (hedging).',
    punctuationRule: 'Ikuti langsung dengan klausa nomina lengkap (tanpa koma setelah "that").',
    examples: [
      {
        contextNote: 'Menafsirkan bukti kuantitatif dengan gaya kehati-hatian akademik.',
        translation:
          'Mahasiswa yang memakai kerangka terpandu meraih skor 18% lebih tinggi. Hal ini menunjukkan bahwa perencanaan terstruktur mendukung kohesi paragraf yang lebih kuat.',
      },
    ],
    commonMistakeExplanation: 'Jangan menempatkan koma di antara "that" dan klausanya.',
    comparisons: {
      therefore:
        '"Therefore" menegaskan simpulan logis langsung; "this suggests that" menawarkan penafsiran analitis data secara hati-hati.',
    },
    quickCheck: {
      prompt: 'Frasa mana yang paling tepat membuka penafsiran hati-hati atas data survei?',
      hint: 'Analisis akademik menghindari klaim mutlak saat menafsirkan hasil korelasional.',
      reason: '"This suggests that" adalah bingkai hedging standar untuk menganalisis hasil.',
    },
  },

  // Examples & Clarification (21-23)
  'for-example': {
    subFunction: 'Mengilustrasikan klaim umum dengan kasus spesifik',
    meaning: 'Memperkenalkan contoh konkret yang memperjelas pernyataan abstrak.',
    punctuationRule: 'Ikuti dengan koma saat memulai kalimat ("For example, ...").',
    examples: [
      {
        contextNote: 'Mengilustrasikan aturan luas dengan dua kata spesifik.',
        translation:
          'Kata transisi memperjelas hubungan logis. Misalnya, "however" menandai pertentangan sementara "therefore" menandai konsekuensi.',
      },
    ],
    commonMistakeExplanation:
      'Jangan menggunakan "for example" ketika gagasan kedua bertentangan dengan gagasan pertama.',
    comparisons: {
      'such-as':
        '"For example" lazimnya membuka kalimat utuh; "such as" menyisipkan contoh nomina di dalam satu kalimat.',
      'for-instance':
        'Hampir sepenuhnya dapat saling menggantikan dengan "for example" untuk variasi gaya.',
    },
    quickCheck: {
      prompt: '"Renewable energy takes many forms. ___, tidal turbines convert ocean currents into electricity."',
      hint: 'Turbin pasang surut adalah satu contoh spesifik dari energi terbarukan.',
      reason: '"For example" memperkenalkan contoh spesifik dari pernyataan umum.',
    },
  },
  'for-instance': {
    subFunction: 'Memberikan ilustrasi konkret',
    meaning: 'Menyajikan kasus atau skenario nyata yang memperlihatkan klaim yang lebih luas.',
    punctuationRule: 'Gunakan koma setelah "For instance" di awal kalimat.',
    examples: [
      {
        contextNote: 'Mendemonstrasikan aksesibilitas melalui skenario praktis.',
        translation:
          'Arsip digital meningkatkan aksesibilitas. Sebagai contoh, peneliti dapat memeriksa pindaian naskah rapuh tanpa bepergian secara fisik.',
      },
    ],
    commonMistakeExplanation:
      'Sebelum daftar nomina di tengah kalimat, gunakan "such as" alih-alih "for instance" tanpa koma.',
    comparisons: {
      'for-example': 'Sepenuhnya dapat saling menggantikan di awal kalimat ilustrasi.',
    },
    quickCheck: {
      prompt: '"Concise verbs sharpen academic style. ___, writers can replace \'look into\' with \'investigate\'."',
      hint: 'Mengganti "look into" adalah kasus nyata dari pemilihan kata kerja ringkas.',
      reason: '"For instance" memperkenalkan contoh konkret.',
    },
  },
  'such-as': {
    subFunction: 'Menyematkan contoh nomina di dalam kalimat',
    meaning: 'Memperkenalkan satu atau lebih kata benda perwakilan di dalam kalimat yang sama.',
    punctuationRule:
      'Jangan menaruh koma tepat setelah "such as" (tulis "connectors such as however and therefore").',
    examples: [
      {
        contextNote: 'Menyisipkan daftar singkat secara rapi tanpa memulai kalimat baru.',
        translation:
          'Esai akademik mengandalkan penanda pertentangan seperti "however", "nevertheless", dan "by contrast".',
      },
    ],
    commonMistakeExplanation: 'Hindari menempatkan koma tepat setelah "such as".',
    comparisons: {
      'for-example':
        'Gunakan "such as" sebelum kata benda dalam satu klausa; gunakan "for example" untuk kalimat ilustrasi utuh.',
    },
    quickCheck: {
      prompt: 'Pilih kalimat yang paling bersih:',
      hint: 'Tidak perlu koma tepat setelah "such as" pada contoh restriktif.',
      reason: '"Such as" menyematkan contoh nomina di tengah kalimat tanpa koma setelahnya.',
    },
  },

  // Emphasis & Rephrasing (24-26)
  indeed: {
    subFunction: 'Memperkuat dan menegaskan klaim sebelumnya',
    meaning: 'Mengonfirmasi atau mempertegas poin sebelumnya dengan bukti atau ketepatan yang lebih kuat.',
    punctuationRule: 'Ikuti "Indeed" dengan koma di awal kalimat.',
    examples: [
      {
        contextNote: 'Meningkatkan kekuatan klaim awal dengan dukungan empiris.',
        translation:
          'Kohesi paragraf sangat memengaruhi pemahaman pembaca. Memang benar, penilai memberi skor hampir satu tingkat lebih tinggi pada draf yang tertaut baik.',
      },
    ],
    commonMistakeExplanation:
      '"Indeed" memperkuat poin sebelumnya; ia tidak dapat memperkenalkan pertentangan.',
    comparisons: {
      'in-particular':
        '"Indeed" menguatkan keseluruhan klaim; "in particular" mempersempit fokus pada satu elemen menonjol.',
    },
    quickCheck: {
      prompt: '"Early drafting saves revision time. ___, writers who outline first complete revisions 40% faster."',
      hint: 'Kalimat kedua mengonfirmasi dan memperkuat kalimat pertama.',
      reason: '"Indeed" menegaskan pernyataan awal dengan bukti pendukung.',
    },
  },
  'in-particular': {
    subFunction: 'Menyoroti satu aspek kunci',
    meaning: 'Mengarahkan perhatian pembaca pada satu kasus atau detail yang sangat penting.',
    punctuationRule: 'Ikuti dengan koma di awal kalimat.',
    examples: [
      {
        contextNote: 'Menyorot temuan terkuat di antara beberapa modul.',
        translation:
          'Seluruh modul lokakarya meningkatkan ketepatan tanda baca. Secara khusus, Unit 06 secara drastis menurunkan Comma Splice di sekitar "therefore".',
      },
    ],
    commonMistakeExplanation: 'Jangan mengikuti "in particular" dengan kata "of".',
    comparisons: {
      indeed:
        '"In particular" memfokuskan sub-bagian spesifik; "indeed" menguatkan pernyataan umum.',
    },
    quickCheck: {
      prompt: '"All sections require clarity. ___, the conclusion must synthesize the thesis cleanly."',
      hint: 'Satu bagian spesifik (kesimpulan) dipilih untuk ditekankan.',
      reason: '"In particular" menyoroti kesimpulan sebagai prioritas.',
    },
  },
  'in-other-words': {
    subFunction: 'Menyatakan ulang gagasan kompleks secara lebih sederhana',
    meaning: 'Menandai parafrasa yang lebih jelas dan lugas dari gagasan yang baru disampaikan.',
    punctuationRule: 'Ikuti "In other words" dengan tanda koma.',
    examples: [
      {
        contextNote: 'Menerjemahkan istilah teknis ke bahasa akademik yang mudah dipahami.',
        translation:
          'Penelitian ini memiliki validitas ekologis yang tinggi. Dengan kata lain, temuannya tetap berlaku di ruang kelas nyata, bukan hanya di laboratorium.',
      },
    ],
    commonMistakeExplanation:
      '"In other words" harus mengungkapkan makna yang sama dengan istilah lebih sederhana, bukan menambah klaim baru.',
    comparisons: {
      'for-example':
        '"In other words" memparafrasakan gagasan yang sama; "for example" memberikan satu kasus nyata.',
    },
    quickCheck: {
      prompt: '"Cohesion refers to explicit grammatical and lexical links. ___, it is the glue that connects sentences."',
      hint: 'Kalimat kedua memparafrasakan definisi tersebut dalam istilah yang lebih sederhana.',
      reason: '"In other words" memperkenalkan parafrasa yang memperjelas.',
    },
  },

  // Sequencing (27-28)
  firstly: {
    subFunction: 'Mengurutkan argumen atau langkah',
    meaning: 'Menandai poin atau tahap pertama dalam rangkaian terstruktur yang terdiri atas beberapa bagian.',
    punctuationRule:
      'Ikuti dengan koma; jaga kesejajaran penanda urutan ("Secondly,", "Finally,").',
    examples: [
      {
        contextNote: 'Membuka urutan bernomor secara rapi.',
        translation:
          'Dua faktor menjelaskan pergeseran ini. Pertama, repositori digital menurunkan hambatan akses.',
      },
    ],
    commonMistakeExplanation: 'Jaga bentuk penanda urutan agar konsisten.',
    comparisons: {
      subsequently:
        '"Firstly" mengurutkan argumen logis; "subsequently" melacak urutan waktu kronologis ("kemudian/setelah itu").',
    },
    quickCheck: {
      prompt: '"Three criteria guide evaluation. ___, arguments must cite credible evidence."',
      hint: 'Memperkenalkan butir pertama dalam daftar tiga bagian.',
      reason: '"Firstly" mengawali urutan kriteria yang teratur.',
    },
  },
  subsequently: {
    subFunction: 'Perkembangan kronologis',
    meaning: 'Menunjukkan bahwa satu tahap atau peristiwa terjadi setelah peristiwa lainnya dalam rentang waktu.',
    punctuationRule: 'Ikuti dengan koma saat diletakkan di awal kalimat.',
    examples: [
      {
        contextNote: 'Melacak fase kronologis suatu eksperimen.',
        translation:
          'Peneliti mengumpulkan sampel tulisan awal pada Minggu ke-1. Selanjutnya, mereka memperkenalkan tinjauan sejawat terpandu pada Minggu ke-4.',
      },
    ],
    commonMistakeExplanation: '"Subsequently" berdiri sendiri sebagai konektor adverbia tanpa "to".',
    comparisons: {
      firstly:
        '"Subsequently" secara ketat menunjukkan waktu yang lebih belakangan; "firstly" menunjukkan urutan/peringkat poin.',
    },
    quickCheck: {
      prompt: '"Drafts were anonymized in May. ___, two independent raters scored them in June."',
      hint: 'Bulan Juni terjadi setelah bulan Mei dalam linimasa.',
      reason: '"Subsequently" menunjukkan langkah kronologis berikutnya.',
    },
  },

  // Summary & Conclusion (29-30)
  'in-conclusion': {
    subFunction: 'Menutup argumen akademik',
    meaning: 'Menandai sintesis akhir dari argumen utama di bagian penutup esai atau bagian tulisan.',
    punctuationRule: 'Ikuti dengan koma; khususkan hanya untuk paragraf penutup akhir.',
    examples: [
      {
        contextNote: 'Membuka sintesis penutup yang ringkas.',
        translation:
          'Sebagai simpulan, penggunaan konektor secara terencana mengubah klaim-klaim terpisah menjadi prosa akademik yang persuasif.',
      },
    ],
    commonMistakeExplanation:
      'Simpulan menyintesis poin yang sudah dibahas, bukan memperkenalkan argumen baru yang tidak terkait.',
    comparisons: {
      overall:
        '"Overall" merangkum pola umum di suatu bagian atau data; "in conclusion" menandai penutup akhir esai.',
    },
    quickCheck: {
      prompt: 'Kapan "In conclusion," paling tepat digunakan?',
      hint: 'Penanda penutup berada di bagian akhir teks.',
      reason: '"In conclusion," menandai sintesis penutup akhir.',
      optionLabels: {
        'At the beginning of the final paragraph to synthesize the main thesis':
          'Di awal paragraf terakhir untuk menyintesis tesis utama',
        'At the start of the second body paragraph to add an example':
          'Di awal paragraf isi kedua untuk menambahkan contoh',
        'Between two contrasting clauses inside one sentence':
          'Di antara dua klausa kontras dalam satu kalimat',
      },
    },
  },
  overall: {
    subFunction: 'Merangkum kecenderungan umum',
    meaning: 'Menyimpulkan gambaran umum atau hasil bersih setelah menimbang berbagai rincian.',
    punctuationRule: 'Ikuti "Overall" dengan koma di awal kalimat.',
    examples: [
      {
        contextNote: 'Menyeimbangkan pengecualian kecil terhadap gambaran besar.',
        translation:
          'Beberapa kelompok menunjukkan variasi kecil. Secara keseluruhan, 84 persen peserta meningkatkan kohesi esai mereka.',
      },
    ],
    commonMistakeExplanation: '"Overall" tidak memakai kata "of".',
    comparisons: {
      'in-conclusion':
        '"Overall" juga sangat cocok di akhir bagian hasil/temuan, bukan hanya simpulan akhir esai.',
    },
    quickCheck: {
      prompt: '"Minor formatting flaws remained. ___, the manuscript demonstrated clear logical flow."',
      hint: 'Merangkum kualitas umum secara menyeluruh meski terdapat kekurangan kecil.',
      reason: '"Overall" memperkenalkan evaluasi ringkasan yang luas.',
    },
  },

  // Conjunctions FANBOYS (31-34)
  'but-conj': {
    subFunction: 'Menghubungkan dua gagasan setara yang bertentangan (FANBOYS)',
    meaning: 'Menggabungkan dua gagasan setara secara gramatikal atau dua klausa independen yang berlawanan.',
    punctuationRule:
      'Letakkan koma sebelum "but" saat menggabungkan dua klausa independen; hindari terlalu sering mengawali kalimat formal dengan "But".',
    examples: [
      {
        contextNote: 'Menggabungkan dua klausa independen seimbang dalam satu kalimat.',
        translation: 'Model ini ringkas, tetapi mampu menangani klausa akademik yang kompleks dengan akurat.',
      },
    ],
    commonMistakeExplanation: 'Jangan meletakkan koma setelah Coordinating Conjunction "but".',
    comparisons: {
      however:
        '"But" menggabungkan klausa dalam satu kalimat (", but"); "however" memulai kalimat baru atau mengikuti titik koma ("; however,").',
    },
    quickCheck: {
      prompt: 'Pilih kalimat dengan tanda baca yang tepat:',
      hint: 'Coordinating Conjunction mengambil koma sebelumnya (bukan sesudahnya) saat menghubungkan dua klausa lengkap.',
      reason: '", but " menggabungkan dua klausa independen setara dengan rapi.',
    },
  },
  'yet-conj': {
    subFunction: 'Menghubungkan pertentangan mengejutkan (FANBOYS)',
    meaning: 'Menghubungkan dua gagasan setara ketika gagasan kedua terasa mengejutkan dibanding yang pertama ("namun tetap").',
    punctuationRule: 'Letakkan koma sebelum "yet" saat menggabungkan dua klausa independen.',
    examples: [
      {
        contextNote: 'Menyoroti ketahanan yang mengejutkan.',
        translation:
          'Teori ini berusia lebih dari satu abad, namun para sarjana kontemporer masih mengandalkan kerangka intinya.',
      },
    ],
    commonMistakeExplanation: 'Tanda koma diletakkan sebelum "yet", bukan sesudahnya.',
    comparisons: {
      'but-conj': '"Yet" menekankan rasa heran atau paradoks sedikit lebih kuat dibandingkan "but".',
    },
    quickCheck: {
      prompt: '"The sample spanned five continents, ___ the findings were remarkably consistent."',
      hint: 'Konsistensi di lima benua merupakan hal yang mengejutkan.',
      reason: '"Yet" menandai pertentangan mengejutkan di antara klausa setara.',
    },
  },
  'so-conj': {
    subFunction: 'Menghubungkan sebab ke hasil dalam satu kalimat (FANBOYS)',
    meaning: 'Menautkan klausa sebab ke klausa akibatnya di dalam satu kalimat tunggal.',
    punctuationRule: 'Letakkan koma sebelum "so" saat menautkan dua klausa independen.',
    examples: [
      {
        contextNote: 'Menghubungkan alasan ke tindakan langsung.',
        translation:
          'Peserta datang belum mengenal rubrik tersebut, sehingga fasilitator mengadakan orientasi sepuluh menit.',
      },
    ],
    commonMistakeExplanation:
      'Jangan menaruh koma setelah "so" saat digunakan sebagai Coordinating Conjunction.',
    comparisons: {
      therefore:
        'Dalam esai formal, "therefore" atau "consequently" sering lebih disukai daripada "so".',
    },
    quickCheck: {
      prompt: '"The archive closed at 6 PM, ___ researchers exported their notes early."',
      hint: 'Mengekspor catatan lebih awal adalah akibat dari jam tutup pukul 6 sore.',
      reason: '"So" menautkan sebab ke akibat di dalam satu kalimat.',
    },
  },
  'for-conj': {
    subFunction: 'Menghubungkan hasil ke alasan secara formal (FANBOYS)',
    meaning: 'Coordinating Conjunction formal bermakna "sebab/karena" yang menautkan klaim ke alasannya.',
    punctuationRule:
      'Selalu letakkan koma sebelum "for" saat menggabungkan dua klausa independen (agar tidak tertukar dengan preposisi "for").',
    examples: [
      {
        contextNote: 'Memberikan alasan dalam gaya sastra/akademik formal.',
        translation:
          'Peneliti harus memeriksa tanggal sumber dengan cermat, sebab statistik usang dapat melemahkan seluruh argumen.',
      },
    ],
    commonMistakeExplanation:
      'Tanpa koma sebelum "for", pembaca awalnya salah membaca "for" sebagai preposisi ("untuk").',
    comparisons: {
      because:
        '"Because" dapat memulai kalimat; "for" sebagai Conjunction hanya dapat muncul di antara dua klausa.',
    },
    quickCheck: {
      prompt: 'Mengapa koma diperlukan dalam "Read the rubric closely, for small penalties add up"?',
      hint: 'Bandingkan "for" sebagai preposisi vs "for" yang bermakna "karena/sebab".',
      reason: 'Koma mencegah pembaca mengira "for small penalties" adalah frasa preposisi.',
      optionLabels: {
        'To signal that "for" is a coordinating conjunction introducing a reason clause':
          'Untuk menandai bahwa "for" adalah Coordinating Conjunction yang memperkenalkan klausa alasan',
        'Because "for" is always followed by a colon': 'Karena "for" selalu diikuti tanda titik dua',
        'Because "for" indicates contrast': 'Karena "for" menunjukkan pertentangan',
      },
    },
  },

  // Extended Addition (35-38)
  besides: {
    subFunction: 'Menambahkan poin penguat atau preposisi ("selain")',
    meaning: 'Memperkenalkan poin pendukung ekstra, sering terasa sedikit lebih komunikatif atau tegas.',
    punctuationRule:
      'Ikuti "Besides" dengan koma di awal kalimat; gunakan tanpa koma tepat sebelum frasa nomina.',
    examples: [
      {
        contextNote: 'Menambahkan keuntungan praktis tambahan.',
        translation:
          'Buku teks digital menghemat ruang rak. Selain itu, buku tersebut memungkinkan pencarian kata kunci instan di seluruh bab.',
      },
    ],
    commonMistakeExplanation:
      '"Beside" berarti "di samping" (lokasi); "besides" berakhiran -s berarti "selain / di samping itu".',
    comparisons: {
      moreover:
        '"Moreover" lebih formal untuk esai; "besides" lebih alami dalam ulasan semi-formal.',
    },
    quickCheck: {
      prompt: 'Pilih bentuk yang tepat: "___ improving clarity, transitions tighten paragraph structure."',
      hint: 'Ejaan mana yang bermakna "selain / di samping"?',
      reason: '"Besides" (dengan -s) berarti "selain", sedangkan "beside" menunjukkan posisi fisik.',
    },
  },
  'as-well-as': {
    subFunction: 'Menambahkan nomina atau frasa -ing sejajar dalam satu klausa',
    meaning: 'Menghubungkan dua unsur sejajar dalam satu kalimat tanpa memulai klausa baru.',
    punctuationRule:
      'Ikuti "as well as" dengan frasa nomina atau gerund -ing; jangan menaruh kata kerja finit dasar setelahnya.',
    examples: [
      {
        contextNote: 'Memasangkan dua objek nomina secara mulus dalam satu klausa.',
        translation:
          'Rubrik tersebut menilai koherensi argumen serta ketepatan sitasi akademik.',
      },
    ],
    commonMistakeExplanation: 'Setelah "as well as", gunakan frasa nomina atau kata kerja bentuk -ing.',
    comparisons: {
      'in-addition':
        '"In addition," memulai kalimat baru; "as well as" menggabungkan unsur di dalam satu klausa tunggal.',
    },
    quickCheck: {
      prompt:
        'Pilih pelengkap yang tepat secara tata bahasa: "Workshops build editing confidence ___ reducing punctuation errors."',
      hint: 'Perhatikan frasa kerja "-ing" ("reducing punctuation errors") dalam kalimat yang sama.',
      reason: '"As well as" menggabungkan frasa -ing yang sejajar secara rapi di dalam satu klausa.',
    },
  },
  'not-only-but-also': {
    subFunction: 'Penegasan korelatif atas dua poin terkait',
    meaning: 'Menyoroti dua fakta saling melengkapi secara bersamaan dengan penekanan khusus pada fakta kedua.',
    punctuationRule:
      'Jaga agar kedua bagian sejajar secara gramatikal (nomina + nomina, verba + verba, atau klausa + klausa).',
    examples: [
      {
        contextNote: 'Menjaga kesejajaran frasa verba ("guides..., but also reveals...").',
        translation:
          'Penunjuk arah yang eksplisit tidak hanya memandu pembaca dengan lancar, tetapi juga mengungkap celah dalam logika penulis.',
      },
    ],
    commonMistakeExplanation:
      'Letakkan "not only" tepat sebelum unsur yang sejajar ("linguistics" / "literature").',
    comparisons: {
      furthermore:
        '"Not only ... but also" mengikat kedua poin erat-erat di dalam satu kalimat yang tegas.',
    },
    quickCheck: {
      prompt: 'Pilih versi dengan struktur paralel yang bersih:',
      hint: 'Baik "the thesis" maupun "the paragraph sequence" sama-sama frasa nomina.',
      reason: 'Menaruh "not only" sebelum "the thesis" mempertahankan kesejajaran frasa nomina yang tepat.',
    },
  },
  further: {
    subFunction: 'Memperluas argumen formal secara ringkas',
    meaning: 'Varian formal ringkas dari "furthermore", lazim dalam tulisan hukum, kebijakan, dan akademik.',
    punctuationRule: 'Letakkan koma setelah "Further," di awal kalimat.',
    examples: [
      {
        contextNote: 'Perkembangan formal dari persetujuan umum ke aturan spesifik.',
        translation:
          'Komite menyetujui mandat data terbuka. Lebih jauh lagi, seluruh hibah publik wajib menerbitkan kode replikasi dalam 90 hari.',
      },
    ],
    commonMistakeExplanation: '"Furtherly" tidak baku; gunakan "Further," sebagai Sentence Connector.',
    comparisons: {
      furthermore:
        '"Further," sedikit lebih ringkas dan lazim dipakai dalam ringkasan kebijakan atau bagian analitis.',
    },
    quickCheck: {
      prompt: '"The trial met ethical standards. ___, all data were anonymized prior to analysis."',
      hint: 'Bahasa Inggris baku memakai "Further," tanpa "-ly".',
      reason: '"Further," memperkenalkan poin kepatuhan kedua dengan rapi.',
    },
  },

  // Extended Comparison (39-40)
  equally: {
    subFunction: 'Memberikan bobot analitis yang setara pada poin kedua',
    meaning: 'Menunjukkan bahwa poin kedua sama valid, penting, atau benarnya dengan poin pertama.',
    punctuationRule: 'Ikuti dengan koma saat membuka kalimat.',
    examples: [
      {
        contextNote: 'Menyeimbangkan dua praktik penulisan yang sama krusialnya.',
        translation:
          'Kalimat topik yang kuat menambatkan paragraf. Sama pentingnya, kalimat penutup yang jelas menyiapkan pembaca untuk klaim berikutnya.',
      },
    ],
    commonMistakeExplanation:
      'Jangan mengikuti "equally" dengan "to + nomina"; gunakan sebagai adverbia kalimat yang berdiri sendiri.',
    comparisons: {
      similarly:
        '"Similarly" menyoroti kemiripan sifat; "equally" menekankan kesetaraan bobot atau kepentingan.',
    },
    quickCheck: {
      prompt:
        '"Quantitative metrics measure accuracy. ___, qualitative interviews illuminate learner motivation."',
      hint: 'Kedua metode penelitian memiliki nilai yang seimbang.',
      reason: '"Equally," memberikan bobot kepentingan yang sejajar pada wawancara kualitatif.',
    },
  },
  correspondingly: {
    subFunction: 'Menunjukkan perubahan sejajar yang proporsional',
    meaning: 'Menunjukkan bahwa tren kedua berubah selaras atau sebanding langsung dengan tren pertama.',
    punctuationRule: 'Ikuti dengan koma di awal kalimat.',
    examples: [
      {
        contextNote: 'Menghubungkan dua tren yang saling berpadanan.',
        translation:
          'Lokakarya literasi digital meluas di seluruh fakultas. Sejalan dengan itu, kesalahan sitasi pada skripsi sarjana menurun tajam.',
      },
    ],
    commonMistakeExplanation: 'Hindari menumpuk kata "equally" secara berlebihan bersama "correspondingly".',
    comparisons: {
      likewise:
        '"Correspondingly" menyoroti perubahan atau proporsi yang sejalan antarvariabel.',
    },
    quickCheck: {
      prompt:
        '"Study-group participation grew by 30%. ___, pass rates rose across first-year seminars."',
      hint: 'Tingkat kelulusan meningkat selaras dengan pertumbuhan partisipasi.',
      reason: '"Correspondingly," menandai perubahan sejajar yang proporsional.',
    },
  },

  // Extended Contrast & Alternatives (41-46)
  'in-spite-of': {
    subFunction: 'Konsesi preposisional sebelum frasa nomina atau -ing',
    meaning: 'Padanan preposisional tiga kata dari "despite", memperkenalkan hambatan yang tidak mencegah hasil.',
    punctuationRule:
      'Selalu sertakan "of" dalam "in spite of", dan ikuti dengan nomina, pronomina, atau frasa -ing.',
    examples: [
      {
        contextNote: 'Diikuti langsung oleh frasa nomina "early funding cuts".',
        translation:
          'Meskipun terdapat pemotongan dana awal, arsip tersebut berhasil menyelesaikan indeks manuskripnya.',
      },
    ],
    commonMistakeExplanation:
      'Jangan pernah menaruh klausa Subjek + Kata Kerja finit tepat setelah "in spite of"; ubah menjadi nomina atau tambahkan "the fact that".',
    comparisons: {
      despite:
        'Identik dalam makna dan tata bahasa; "despite" tanpa "of", sedangkan "in spite of" selalu wajib memakai "of".',
    },
    quickCheck: {
      prompt: 'Pilih kalimat yang tepat secara tata bahasa:',
      hint: '"In spite of" wajib memiliki "of" sekaligus frasa nomina.',
      reason: '"In spite of strict deadlines" memadukan preposisi tiga kata tersebut dengan frasa nomina.',
    },
  },
  nonetheless: {
    subFunction: 'Pertentangan konsesif formal',
    meaning: 'Menandai bahwa simpulan atau tindakan tetap teguh meski sudah mengakui adanya poin yang berlawanan.',
    punctuationRule: 'Dahului dengan titik atau titik koma dan ikuti dengan tanda koma.',
    examples: [
      {
        contextNote: 'Mengakui keterbatasan sebelum membela nilai metode tersebut.',
        translation:
          'Survei laporan mandiri mengandung bias ingatan. Meskipun demikian, survei tersebut memberi wawasan berharga tentang rasa percaya diri pembelajar.',
      },
    ],
    commonMistakeExplanation:
      'Hindari menyambungkan dua kalimat utuh hanya dengan koma sebelum "nonetheless".',
    comparisons: {
      nevertheless:
        'Hampir bersinonim penuh; "nonetheless" sering terasa sedikit lebih ringan saat menyeimbangkan keterbatasan.',
    },
    quickCheck: {
      prompt:
        '"Automated scoring saves grading hours. ___, human feedback remains irreplaceable for nuanced style."',
      hint: 'Umpan balik manusia tetap tak tergantikan meskipun menghemat waktu penilaian.',
      reason: '"Nonetheless" memperkenalkan konsesi penyeimbang.',
    },
  },
  'on-the-other-hand': {
    subFunction: 'Menyeimbangkan dua sisi isu yang berlawanan',
    meaning: 'Menyajikan sudut pandang berlawanan, timbal balik (trade-off), atau sisi lain dari suatu argumen.',
    punctuationRule:
      'Ikuti dengan koma; hindari memakai "on the other hand" kecuali Anda memang mempertentangkan dua sisi.',
    examples: [
      {
        contextNote: 'Menyeimbangkan satu format penilaian dengan padanannya.',
        translation:
          'Tes terstandar memudahkan perbandingan antarkampus. Di sisi lain, penilaian portofolio menangkap perkembangan yang lebih mendalam dari waktu ke waktu.',
      },
    ],
    commonMistakeExplanation:
      'Jangan gunakan "on the other hand" untuk menambah poin positif kedua; khususkan untuk sisi yang berlawanan.',
    comparisons: {
      'by-contrast':
        '"On the other hand" menimbang dua sisi argumen; "by contrast" menyoroti perbedaan faktual yang tajam.',
    },
    quickCheck: {
      prompt: '"Printed books reduce screen fatigue. ___, e-books offer instant portability for travel."',
      hint: 'Membandingkan dua keunggulan yang bertolak belakang dari format yang berbeda.',
      reason: '"On the other hand" menyeimbangkan perbandingan antara buku cetak dan buku digital dengan rapi.',
    },
  },
  conversely: {
    subFunction: 'Pembalikan logis langsung',
    meaning: 'Memperkenalkan pola yang persis berlawanan atau hubungan terbalik dari pernyataan sebelumnya.',
    punctuationRule: 'Gunakan titik atau titik koma sebelum dan koma sesudah "conversely".',
    examples: [
      {
        contextNote: 'Menunjukkan hubungan terbalik secara tepat.',
        translation:
          'Ambiguitas tinggi membingungkan pembaca pemula. Sebaliknya, penandaan arah yang eksplisit mempercepat pemahaman lintas disiplin ilmu.',
      },
    ],
    commonMistakeExplanation:
      '"Conversely" bekerja sebagai Sentence Connector adverbia dan tidak mengambil "to + nomina".',
    comparisons: {
      'by-contrast':
        '"Conversely" menyiratkan pembalikan simetris (jika X naik, Y turun), sedangkan "by contrast" mencakup segala perbedaan.',
    },
    quickCheck: {
      prompt:
        '"Frequent feedback strengthens early drafts. ___, delayed feedback leaves recurring errors unchecked."',
      hint: 'Umpan balik yang tertunda menghasilkan dampak yang persis berlawanan.',
      reason: '"Conversely" menandai pembalikan simetris.',
    },
  },
  whereas: {
    subFunction: 'Subordinasi pertentangan langsung dalam satu kalimat',
    meaning: 'Menggabungkan dua klausa berlawanan dalam satu kalimat dengan menunjukkan perbedaan satu subjek dari subjek lain.',
    punctuationRule:
      'Letakkan koma sebelum "whereas" saat berada di tengah kalimat di antara dua klausa yang kontras.',
    examples: [
      {
        contextNote: 'Mempertentangkan dua metodologi secara rapi dalam satu kalimat.',
        translation:
          'Studi kuantitatif melacak tren angka yang luas, sedangkan studi kualitatif menggali pengalaman hidup peserta.',
      },
    ],
    commonMistakeExplanation:
      '"Whereas" adalah Subordinating Conjunction; hindari membiarkan klausa "whereas" berdiri sebagai fragmen terpisah.',
    comparisons: {
      'by-contrast':
        '"Whereas" menyatukan kedua klausa kontras dalam satu kalimat; "by contrast" memulai kalimat kedua.',
    },
    quickCheck: {
      prompt: 'Pilih kalimat dengan subordinasi dan tanda baca yang akurat:',
      hint: '"Whereas" menghubungkan dua klausa dalam satu kalimat tunggal dengan koma di depannya.',
      reason: 'Koma sebelum "whereas" memisahkan dua klausa kontras secara rapi.',
    },
  },
  instead: {
    subFunction: 'Mengganti opsi atau ekspektasi sebelumnya',
    meaning: 'Menunjukkan bahwa satu pilihan, tindakan, atau penafsiran menggantikan yang lain.',
    punctuationRule:
      'Ikuti "Instead," dengan koma saat membuka kalimat; gunakan "instead of + nomina/-ing" di dalam klausa.',
    examples: [
      {
        contextNote: 'Menawarkan pengganti konstruktif setelah menolak kebiasaan yang lemah.',
        translation:
          'Penulis sebaiknya tidak memadati paragraf dengan sinonim hiasan. Sebaliknya, mereka harus memilih konektor yang sesuai dengan hubungan logis sebenarnya.',
      },
    ],
    commonMistakeExplanation:
      'Sebelum kata benda atau tindakan -ing di dalam satu klausa, wajib sertakan "of".',
    comparisons: {
      alternatively:
        '"Alternatively" menawarkan pilihan kedua yang sama-sama sah; "instead" menggantikan pilihan yang ditolak atau tidak terwujud.',
    },
    quickCheck: {
      prompt:
        '"___ repeating \'however\' four times, vary contrast markers with \'nevertheless\' and \'whereas\'."',
      hint: 'Perhatikan frasa -ing ("repeating...") tepat setelah bagian rumpang.',
      reason: '"Instead of" mendahului nomina atau frasa -ing di dalam sebuah klausa.',
    },
  },

  // Extended Cause & Effect (47-51)
  'since-causal': {
    subFunction: 'Menyubordinasikan alasan yang sudah diketahui bersama',
    meaning: 'Memperkenalkan klausa sebab yang membingkai alasan sebagai konteks yang telah disepakati ("karena/mengingat").',
    punctuationRule:
      'Saat "Since" membuka kalimat, beri koma setelah klausa terikatnya; hindari ambiguitas dengan makna waktu ("sejak 2020").',
    examples: [
      {
        contextNote: 'Menyajikan premis faktual yang sudah disepakati menuju pilihan metodologis.',
        translation:
          'Karena kumpulan data tersebut tidak memiliki metrik kontrol, peneliti membatasi klaim hanya pada korelasi.',
      },
    ],
    commonMistakeExplanation: 'Jangan memasangkan "since" dan "so" di dalam kalimat yang sama.',
    comparisons: {
      because:
        '"Because" menyorot penjelasan sebab baru secara langsung; "since" sering menempatkan konteks yang sudah diketahui di depan.',
    },
    quickCheck: {
      prompt:
        'Perbaiki kesalahan konjungsi ganda: "Since archival lighting was dim, so scans were darkened."',
      hint: 'Hapus "so" karena "since" sudah menyubordinasikan sebabnya.',
      reason: 'Kalimat dengan klausa awal "since" langsung tersambung ke klausa utama setelah tanda koma.',
    },
  },
  'owing-to': {
    subFunction: 'Atribusi sebab preposisional',
    meaning: 'Prepositional Phrase formal yang setara dengan "because of", menjelaskan keseluruhan tindakan atau hasil.',
    punctuationRule: 'Ikuti langsung dengan frasa nomina (atau "the fact that + klausa").',
    examples: [
      {
        contextNote: 'Menjelaskan alasan kelembagaan sebelum klausa utama.',
        translation: 'Karena regulasi privasi yang ketat, catatan peserta disamarkan dengan pseudonim.',
      },
    ],
    commonMistakeExplanation:
      'Ikuti "owing to" dengan frasa nomina, bukan klausa kata kerja finit.',
    comparisons: {
      'due-to':
        'Secara tradisional, "owing to" memodifikasi verba/klausa dengan mulus di awal kalimat, sedangkan "due to" mengikuti "be".',
    },
    quickCheck: {
      prompt: '"___ sustained snowstorms, winter transit delays rose across northern routes."',
      hint: '"Sustained snowstorms" adalah sebuah frasa nomina.',
      reason: '"Owing to" memperkenalkan sebab berbentuk frasa nomina secara formal.',
    },
  },
  hence: {
    subFunction: 'Simpulan deduktif yang ringkas',
    meaning: 'Konektor formal dan padat bermakna "oleh karena itu / maka", sering dipakai dalam sintesis akademik.',
    punctuationRule:
      'Gunakan titik atau titik koma sebelum "hence", dan koma sesudahnya saat memperkenalkan klausa lengkap (atau sebelum frasa nomina).',
    examples: [
      {
        contextNote: 'Menarik simpulan tajam dalam gaya ilmiah formal.',
        translation:
          'Uji replikasi memastikan hasil yang identik di ketiga laboratorium. Oleh sebab itu, metode sintesis tersebut dinilai andal.',
      },
    ],
    commonMistakeExplanation:
      'Dua klausa independen yang dihubungkan dengan "hence" memerlukan titik koma atau titik sebelumnya.',
    comparisons: {
      thus: '"Hence" secara ketat bermakna "dari alasan ini"; "thus" juga dapat bermakna "dengan cara ini".',
    },
    quickCheck: {
      prompt: 'Pilih kalimat dengan tanda baca tepat menggunakan "hence":',
      hint: 'Perlakukan "hence" seperti "therefore" di antara dua klausa independen.',
      reason: 'Titik koma sebelum dan koma sesudah "hence" memisahkan kedua klausa independen dengan rapi.',
    },
  },
  thus: {
    subFunction: 'Inferensi formal atau cara ("dengan demikian / akibatnya")',
    meaning: 'Penanda akademik padat yang menunjukkan konsekuensi logis maupun cara hasil tersebut terwujud.',
    punctuationRule:
      'Letakkan titik koma atau titik sebelum "thus" di antara dua klausa independen; frasa "thus + -ing" menempel rapi dengan koma.',
    examples: [
      {
        contextNote: 'Memakai ", thus + -ing" untuk menautkan sebab ke dampak secara ringkas.',
        translation:
          'Paragraf dimulai dengan klaim topik yang jelas, sehingga memungkinkan pembaca memindai struktur argumen dengan cepat.',
      },
    ],
    commonMistakeExplanation:
      'Saat "thus" memperkenalkan klausa kedua yang utuh, gunakan titik koma atau titik sebelumnya.',
    comparisons: {
      therefore:
        '"Thus" lebih singkat dan sangat alami dalam frasa partisipial (", thus reducing waste").',
    },
    quickCheck: {
      prompt: '"Automatic backups run hourly, ___ minimizing the risk of lost revisions."',
      hint: 'Perhatikan frasa hasil partisipial "minimizing the risk...".',
      reason: '", thus + -ing" menghubungkan tindakan ke akibatnya secara ringkas.',
    },
  },
  'it-follows-that': {
    subFunction: 'Deduksi analitis dari premis sebelumnya',
    meaning: 'Menyatakan konsekuensi logis formal yang diturunkan langsung dari bukti atau premis sebelumnya.',
    punctuationRule: 'Ikuti langsung dengan klausa lengkap tanpa menaruh koma setelah "that".',
    examples: [
      {
        contextNote: 'Menarik implikasi analitis dari premis yang eksplisit.',
        translation:
          'Jika kohesi bergantung pada tata bahasa klausa selain makna, maka dapat disimpulkan bahwa pembelajar harus melatih tanda baca bersamaan dengan kosakata.',
      },
    ],
    commonMistakeExplanation:
      'Jangan pernah memisahkan "that" dari klausa pelengkapnya dengan tanda koma.',
    comparisons: {
      'this-suggests-that':
        '"It follows that" menandai logika deduktif yang ketat; "this suggests that" menandai interpretasi empiris yang hati-hati.',
    },
    quickCheck: {
      prompt:
        'Frasa analitis mana yang memperkenalkan deduksi logis dengan rapi tanpa koma setelah "that"?',
      hint: 'Klausa pelengkap langsung mengikuti "that".',
      reason: '"It follows that + klausa" tidak menggunakan koma setelah "that".',
    },
  },

  // Extended Examples & Clarification (52-53)
  namely: {
    subFunction: 'Merinci item persis yang baru saja dirujuk',
    meaning: 'Menyebutkan anggota persis dari suatu kategori ("yaitu secara spesifik...") alih-alih sekadar memberi satu contoh.',
    punctuationRule:
      'Letakkan koma (atau titik dua/pisah) sebelum "namely" dan koma sesudahnya saat diikuti rincian spesifik.',
    examples: [
      {
        contextNote: 'Mengidentifikasi dua item persis alih-alih mengambil sampel.',
        translation:
          'Ada dua tanda baca yang memperbaiki Comma Splice, yaitu titik dan titik koma.',
      },
    ],
    commonMistakeExplanation:
      'Gunakan "such as" untuk contoh sebagian; khususkan "namely" saat menyebut item persis yang sudah dirujuk lengkap.',
    comparisons: {
      'such-as':
        '"Such as" mencantumkan sampel perwakilan; "namely" mengidentifikasi item persis yang dimaksud.',
    },
    quickCheck: {
      prompt: '"Only one variable changed between trials, ___, ambient humidity."',
      hint: 'Kita sedang menyebutkan satu variabel persis, bukan memberi satu contoh dari sekian banyak.',
      reason: '"Namely" merinci item persis yang disebutkan ("only one variable").',
    },
  },
  'to-illustrate': {
    subFunction: 'Memperkenalkan kasus ilustrasi yang lebih panjang',
    meaning: 'Menandai skenario, studi kasus, atau penjabaran lanjutan yang memperjelas prinsip sebelumnya.',
    punctuationRule: 'Ikuti "To illustrate," dengan koma di awal kalimat.',
    examples: [
      {
        contextNote: 'Mendemonstrasikan aturan umum melalui transformasi konkret.',
        translation:
          'Perubahan tanda baca kecil dapat membalik keabsahan kalimat. Sebagai ilustrasi, mengganti koma dengan titik koma mengubah Comma Splice menjadi prosa baku.',
      },
    ],
    commonMistakeExplanation: '"To illustrate" adalah frasa infinitif dan tidak pernah memakai "of".',
    comparisons: {
      'for-instance':
        '"To illustrate," menyoroti penjabaran/demonstrasi yang lebih utuh daripada sekadar contoh singkat.',
    },
    quickCheck: {
      prompt: '"Subordinate clauses cannot stand alone. ___, \'Although the test passed.\' lacks a main clause."',
      hint: 'Fragmen tersebut mendemonstrasikan aturan yang baru saja dinyatakan.',
      reason: '"To illustrate," memperkenalkan demonstrasi konkret atas aturan tata bahasa tersebut.',
    },
  },

  // Extended Emphasis & Rephrasing (54-56)
  notably: {
    subFunction: 'Mengarahkan perhatian pada temuan menonjol atau menakjubkan',
    meaning: 'Menyoroti rincian yang menonjol sebagai sangat penting atau patut dicatat.',
    punctuationRule: 'Ikuti "Notably," dengan koma saat membuka kalimat.',
    examples: [
      {
        contextNote: 'Menyorot kelompok unggul yang tak terduga.',
        translation:
          'Retensi meningkat di keempat kelompok. Secara mencolok, mahasiswa kelas malam paruh waktu mencatat tingkat kelulusan tertinggi.',
      },
    ],
    commonMistakeExplanation: 'Jangan mengikuti "notably" dengan "of".',
    comparisons: {
      'in-particular':
        '"In particular" memfokuskan satu subkelompok; "notably" menekankan bahwa fakta tersebut mencolok atau patut diperhatikan.',
    },
    quickCheck: {
      prompt: '"All regions reduced waste this year. ___, coastal municipalities achieved a 42% drop."',
      hint: 'Menyorot pencapaian sangat menonjol di dalam tren yang lebih luas.',
      reason: '"Notably," menyoroti penurunan 42% tersebut sebagai hal yang mencolok.',
    },
  },
  especially: {
    subFunction: 'Memfokuskan penekanan pada kondisi atau kelompok tertentu',
    meaning: 'Memilih satu situasi, faktor, atau audiens khusus tempat pernyataan paling berlaku kuat.',
    punctuationRule: 'Sering mengikuti koma di tengah kalimat sebelum frasa "when", "for", atau "in".',
    examples: [
      {
        contextNote: 'Memfokuskan penekanan pada kondisi penulisan spesifik.',
        translation:
          'Prosa yang ringkas membantu pemahaman pembaca, terutama ketika memperkenalkan bukti teknis yang kompleks.',
      },
    ],
    commonMistakeExplanation:
      'Hindari mengawali kalimat terpisah dengan "Especially,"; gunakan "In particular," atau "Above all," di sana.',
    comparisons: {
      'in-particular':
        '"In particular," bekerja rapi di awal kalimat; "especially" paling pas di tengah kalimat.',
    },
    quickCheck: {
      prompt: '"Signposting helps busy evaluators, ___ in multi-section research reports."',
      hint: 'Pengubah tengah kalimat yang menekankan laporan penelitian multi-bagian.',
      reason: '"Especially" memfokuskan klaim pada laporan multi-bagian dengan bersih.',
    },
  },
  'that-is-to-say': {
    subFunction: 'Klarifikasi formal atau parafrasa presisi',
    meaning: 'Padanan formal dari "in other words" untuk memperhalus atau membuat pernyataan lebih tepat.',
    punctuationRule:
      'Letakkan titik, titik koma, atau koma/pisah sebelum dan koma sesudah "that is to say".',
    examples: [
      {
        contextNote: 'Memperjelas istilah evaluasi yang abstrak secara presisi.',
        translation:
          'Rubrik tersebut memprioritaskan kohesi; dengan kata lain, gagasan harus terhubung secara logis antarklausa maupun antarparagraf.',
      },
    ],
    commonMistakeExplanation:
      '"That is to say" memperjelas poin yang sudah ada; ia tidak memperkenalkan fakta baru.',
    comparisons: {
      'in-other-words':
        '"In other words" menerjemahkan ke ungkapan yang lebih sederhana; "that is to say" sering membuat klaim lebih presisi.',
    },
    quickCheck: {
      prompt: '"The sample is longitudinal; ___, it tracks the same learners across three academic years."',
      hint: 'Mendefinisikan "longitudinal" secara presisi di klausa berikutnya.',
      reason: '"; that is to say," memperkenalkan klarifikasi formal yang tepat.',
    },
  },

  // Extended Sequencing (57-59)
  secondly: {
    subFunction: 'Menandai argumen berurutan kedua',
    meaning: 'Memperkenalkan langkah atau alasan kedua dalam rangkaian yang diawali dengan "Firstly".',
    punctuationRule:
      'Ikuti dengan koma dan samakan bentuknya dengan "Firstly" ("Secondly,", "Thirdly,", atau "Finally,").',
    examples: [
      {
        contextNote: 'Mempertahankan struktur urutan sejajar yang rapi.',
        translation:
          'Pertama, prosa ringkas menyingkirkan kepadatan kata. Kedua, tanda baca yang konsisten mencegah batas klausa yang ambigu.',
      },
    ],
    commonMistakeExplanation:
      'Samakan adverbia urutan berakhiran "-ly" ("Firstly" -> "Secondly") daripada mencampur bentuknya.',
    comparisons: {
      firstly: 'Harus mengikuti poin "Firstly" untuk melengkapi daftar terstruktur.',
    },
    quickCheck: {
      prompt: '"Firstly, check logical alignment. ___, inspect punctuation before and after every connector."',
      hint: 'Melanjutkan urutan yang dimulai oleh "Firstly".',
      reason: '"Secondly," mempertahankan urutan sejajar setelah "Firstly,".',
    },
  },
  finally: {
    subFunction: 'Memperkenalkan butir penutup atau langkah terakhir dalam urutan',
    meaning: 'Menandai poin terakhir dalam seri berurutan atau tahap akhir dalam linimasa.',
    punctuationRule:
      'Ikuti dengan koma; gunakan "Finally," untuk langkah terakhir seri (jangan sering dipakai sebagai pengganti "In conclusion,").',
    examples: [
      {
        contextNote: 'Menandai tahap terakhir alur penyusunan draf.',
        translation:
          'Pertama, tulis draf dengan bebas. Kedua, periksa kohesi. Terakhir, sunting tanda baca dan ketepatan sitasi.',
      },
    ],
    commonMistakeExplanation: 'Hindari menumpuk "Finally" dan "In conclusion" bersamaan.',
    comparisons: {
      'in-conclusion':
        '"Finally" memperkenalkan poin terakhir dalam suatu urutan; "in conclusion" merangkum keseluruhan esai.',
    },
    quickCheck: {
      prompt: 'Kapan "Finally," lebih jelas daripada "In conclusion,"?',
      hint: '"Finally" mengakhiri daftar berurutan atau alur kerja.',
      reason: '"Finally," menandai butir terakhir dalam suatu urutan, bukan ringkasan seluruh esai.',
      optionLabels: {
        'When introducing the last point or step in an ordered sequence':
          'Saat memperkenalkan poin atau langkah terakhir dalam urutan yang teratur',
        'When writing the final thesis summary of an entire essay':
          'Saat menulis ringkasan tesis akhir dari keseluruhan esai',
        'When comparing two opposing data charts': 'Saat membandingkan dua grafik data yang berlawanan',
      },
    },
  },
  meanwhile: {
    subFunction: 'Menunjukkan aktivitas bersamaan dalam rentang waktu yang sama',
    meaning: 'Menandakan bahwa peristiwa atau proses lain berlangsung pada waktu yang bersamaan.',
    punctuationRule: 'Gunakan titik atau titik koma sebelum dan koma sesudah "meanwhile".',
    examples: [
      {
        contextNote: 'Melacak dua tugas paralel yang berjalan bersamaan.',
        translation:
          'Pustakawan mengkatalogkan manuskrip yang baru disumbangkan. Sementara itu, laboratorium konservasi menstabilkan jilidan yang rapuh.',
      },
    ],
    commonMistakeExplanation:
      '"Meanwhile" tidak dapat langsung mendahului frasa nomina; gunakan "during + nomina".',
    comparisons: {
      subsequently:
        '"Meanwhile" berarti "pada saat yang sama"; "subsequently" berarti "setelah itu / kemudian".',
    },
    quickCheck: {
      prompt: '"Group A completed the reading module in Hall 1. ___, Group B practiced peer review next door."',
      hint: 'Kedua kegiatan berlangsung bersamaan di ruang yang bersebelahan.',
      reason: '"Meanwhile," menandai peristiwa paralel yang berlangsung serentak.',
    },
  },

  // Extended Summary & Conclusion (60-61)
  'to-conclude': {
    subFunction: 'Penanda penutup formal untuk paragraf akhir',
    meaning: 'Menandai sintesis penutup akhir dari esai, kuliah, atau laporan.',
    punctuationRule: 'Ikuti "To conclude," dengan koma di awal paragraf penutup.',
    examples: [
      {
        contextNote: 'Bingkai infinitif penutup yang formal.',
        translation:
          'Sebagai penutup, mengajarkan konektor bersama tanda baca klausa menghasilkan peningkatan menulis yang terukur.',
      },
    ],
    commonMistakeExplanation: '"To conclude," berdiri sendiri sebelum koma alih-alih memakai "about".',
    comparisons: {
      'in-conclusion': 'Hampir sepenuhnya dapat saling menggantikan sebagai pembuka penutup yang ringkas dan formal.',
    },
    quickCheck: {
      prompt: 'Pilih kalimat penutup yang paling bersih:',
      hint: 'Pembuka infinitif "To conclude," langsung diikuti koma.',
      reason: '"To conclude," membuka pernyataan penutup dengan rapi.',
    },
  },
  'in-summary': {
    subFunction: 'Memadatkan temuan kunci secara ringkas',
    meaning: 'Meringkas poin-poin utama suatu bagian atau esai ke dalam sintesis singkat.',
    punctuationRule: 'Ikuti dengan koma di awal kalimat ringkasan.',
    examples: [
      {
        contextNote: 'Merangkum tiga pilar utama secara rapi.',
        translation:
          'Ringkasnya, tiga pilihan struktural mengatur kejelasan akademik: logika konektor, tanda baca, dan keringkasan.',
      },
    ],
    commonMistakeExplanation:
      'Ringkasan memadatkan hal yang sudah dibahas, bukan membuka argumen baru.',
    comparisons: {
      overall:
        '"In summary," merekap beberapa poin sebelumnya; "overall," memberi satu penilaian umum secara menyeluruh.',
    },
    quickCheck: {
      prompt: '"___, automated quizzes reinforce recognition, while guided paragraph drafting builds fluency."',
      hint: 'Memadatkan kedua sisi pembahasan sebelumnya menjadi satu inti penutup.',
      reason: '"In summary," merekap perbandingan sebelumnya dengan rapi.',
    },
  },

  // Complete FANBOYS Conjunctions (62-64)
  'and-conj': {
    subFunction: 'Menghubungkan unsur penambahan setara (FANBOYS)',
    meaning: 'Menautkan dua kata, frasa, atau klausa independen yang sejajar secara gramatikal dengan hubungan penambahan.',
    punctuationRule:
      'Gunakan koma sebelum "and" saat menghubungkan dua klausa independen lengkap; hilangkan koma bila hanya menghubungkan dua verba atau dua nomina.',
    examples: [
      {
        contextNote: 'Koma mendahului "and" karena kedua sisi merupakan klausa independen utuh.',
        translation:
          'Peneliti mengumpulkan 200 esai, dan dua penilai independen memberi skor pada setiap transisi.',
      },
    ],
    commonMistakeExplanation:
      'Jangan menaruh koma sebelum "and" bila hanya menggabungkan dua frasa verba yang berbagi satu subjek.',
    comparisons: {
      furthermore:
        '"And" mengoordinasikan klausa atau frasa setara secara rapi; "furthermore" menandai poin baru formal pada kalimat terpisah.',
    },
    quickCheck: {
      prompt: 'Kapan tanda koma diletakkan sebelum "and"?',
      hint: 'Periksa apakah bagian kedua memiliki subjek dan kata kerja finitnya sendiri.',
      reason: 'Dua klausa independen utuh memerlukan ", and" (tanda baca kalimat majemuk setara).',
      optionLabels: {
        'When "and" joins two complete independent clauses (each with its own subject + verb)':
          'Saat "and" menggabungkan dua klausa independen lengkap (masing-masing memiliki subjek + kata kerja sendiri)',
        'Every time "and" joins two nouns in a pair':
          'Setiap kali "and" menghubungkan dua kata benda berpasangan',
        'Immediately after "and" at the start of a predicate':
          'Tepat setelah "and" di awal predikat',
      },
    },
  },
  'nor-conj': {
    subFunction: 'Menghubungkan penambahan negatif setara (FANBOYS)',
    meaning: 'Menambahkan klausa negatif kedua atau unsur negatif berpasangan ("dan juga tidak..."), yang memicu inversi subjek-verba pada klausa lengkap.',
    punctuationRule:
      'Letakkan koma sebelum "nor" saat menghubungkan dua klausa negatif utuh, dan balik posisi kata kerja bantu setelah "nor" ("nor did the team...").',
    examples: [
      {
        contextNote: 'Menunjukkan inversi kata kerja bantu yang tepat ("did it replace") setelah "nor".',
        translation:
          'Penelitian tersebut tidak mengubah jam kurikulum, dan tidak pula menggantikan jam konsultasi dosen.',
      },
    ],
    commonMistakeExplanation:
      'Saat "nor" mengawali klausa lengkap kedua, tempatkan kata kerja bantu ("did", "can", "was") sebelum subjeknya.',
    comparisons: {
      'or-conj':
        '"Or" menyajikan alternatif positif; "nor" memperluas pernyataan negatif dengan tata kalimat inversi kata kerja bantu.',
    },
    quickCheck: {
      prompt: 'Pilih kalimat dengan inversi klausa "nor" yang tepat:',
      hint: 'Setelah ", nor", letakkan kata kerja bantu sebelum subjek ("does it").',
      reason: '", nor + auxiliary + subjek + verba dasar" adalah tata bahasa akademik yang baku.',
    },
  },
  'or-conj': {
    subFunction: 'Menghubungkan alternatif setara (FANBOYS)',
    meaning: 'Menyajikan dua atau lebih kemungkinan, pilihan, atau hasil yang sejajar secara gramatikal.',
    punctuationRule:
      'Gunakan koma sebelum "or" saat menghubungkan dua klausa independen; tidak perlu koma di antara dua nomina atau infinitif sederhana.',
    examples: [
      {
        contextNote: 'Menautkan dua alternatif prosedur lengkap di dalam satu kalimat majemuk.',
        translation:
          'Penulis dapat menyunting transisi secara manual, atau mereka dapat memeriksa batas klausa dengan membacakannya keras saat penyuntingan.',
      },
    ],
    commonMistakeExplanation:
      'Jangan menaruh koma di sekitar "or" saat menggabungkan dua frasa verba pendek yang sejajar.',
    comparisons: {
      alternatively:
        '"Or" menggabungkan pilihan secara ringkas dalam satu kalimat; "alternatively," membuka pilihan dalam kalimat terpisah.',
    },
    quickCheck: {
      prompt: 'Pilih kalimat majemuk alternatif yang bertanda baca bersih:',
      hint: 'Dua klausa lengkap yang ditautkan "or" mengambil koma sebelum "or" dan tanpa koma sesudahnya.',
      reason: '", or " mengoordinasikan dua klausa independen utuh dengan tepat.',
    },
  },
};
