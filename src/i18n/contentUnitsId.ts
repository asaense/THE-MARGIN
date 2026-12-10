import type {AudioMoodId} from '@/src/data/audioTracks';
import type {BookId} from '@/src/types/margin';

export interface BookIdTranslation {
  volumeLabel: string;
  subtitle: string;
  description: string;
  difficulty: string;
  totalUnitsLabel: string;
}

export interface AchievementIdTranslation {
  title: string;
  description: string;
  criteriaLabel: string;
}

export interface AvatarIdTranslation {
  title: string;
}

export interface AudioTrackIdTranslation {
  wingLabel: string;
  title: string;
  instrumentation: string;
}

export interface UnitExampleIdTranslation {
  functionLabel: string;
  usageNote: string;
  punctuationNote: string;
  translation: string;
}

export interface UnitQuestionIdTranslation {
  levelLabel: string;
  prompt: string;
  hint: string;
  reason: string;
  optionLabels?: Record<string, string>;
}

export interface UnitIdTranslation {
  chapterTitle: string;
  difficulty: string;
  learningObjective: string;
  functionAndMeaning: string;
  usageNotes: string[];
  examples: Record<string, UnitExampleIdTranslation>;
  commonMistakesWhy: string[];
  concisenessExamples?: string[];
  practiceQuestions: Record<string, UnitQuestionIdTranslation>;
}

export interface TrialQuestionIdTranslation {
  prompt: string;
  hint: string;
  reason: string;
}

export interface TrialIdTranslation {
  trialNumber: string;
  subtitle: string;
  difficulty: string;
  description: string;
  questions?: Record<string, TrialQuestionIdTranslation>;
  passageTask?: {
    hint: string;
    sentenceTranslations: Record<string, string>;
    blanks: Record<string, {prompt: string; reason: string}>;
  };
  writingLabTask?: {
    topic: string;
    writingPrompt: string;
    selfCheckItems: string[];
    hint: string;
    blanks: Record<string, {reason: string}>;
  };
}

export const BOOKS_ID: Record<BookId, BookIdTranslation> = {
  foundations: {
    volumeLabel: 'Volume I · The Foundations',
    subtitle: 'Arsitektur Alur Akademik',
    description:
      'Kuasai seluruh 12 unit terstruktur yang diadaptasi dari panduan University of Staffordshire—mulai dari Penambahan dan Pertentangan hingga Analisis Hasil, Conjunctions, dan Keringkasan.',
    difficulty: 'Pemula',
    totalUnitsLabel: '12 Unit',
  },
  connection: {
    volumeLabel: 'Volume II · The Art of Connection',
    subtitle: 'Ensiklopedia Linking Words',
    description:
      'Cari, saring, dan bandingkan konektor akademik menurut fungsi logis, tata bahasa kalimat, dan aturan tanda baca—agar tidak lagi tertukar kata yang mirip.',
    difficulty: 'Referensi',
    totalUnitsLabel: '64 Konektor',
  },
  'writers-challenge': {
    volumeLabel: "Volume III · The Writer's Challenge",
    subtitle: 'Ruang Ujian & Lab Menulis',
    description:
      'Masuki Ruang Ujian kuno untuk memperbaiki kalimat yang rusak, menyusun kembali paragraf yang koheren, dan menerapkan kata penghubung dalam paragraf akademik terpandu.',
    difficulty: 'Menengah–Lanjut',
    totalUnitsLabel: '5 Ujian',
  },
  'scholars-journal': {
    volumeLabel: "Volume IV · The Scholar's Journal",
    subtitle: 'Kronik, Leksikon & Refleksi',
    description:
      'Tinjau kronik belajar Anda, periksa konektor terbuka dan penanda, pantau penguasaan per topik, serta catat refleksi menulis pribadi Anda.',
    difficulty: 'Catatan Pribadi',
    totalUnitsLabel: '4 Bagian',
  },
};

export const ACHIEVEMENTS_ID: Record<string, AchievementIdTranslation> = {
  first_discovery: {
    title: 'Penemuan Pertama',
    description: 'Menyelesaikan unit pertama Anda di dalam The Foundations.',
    criteriaLabel: 'Selesaikan 1 unit di The Foundations',
  },
  connecting_ideas: {
    title: 'Perangkai Gagasan',
    description: 'Menguasai Unit Penambahan (Addition) serta Pertentangan & Alternatif.',
    criteriaLabel: 'Selesaikan Unit 02 (Addition) & Unit 04 (Contrast)',
  },
  connector_explorer_10: {
    title: 'Penjelajah Konektor',
    description: 'Mengkatalogkan minimal 10 linking words unik di koleksi Arsip Anda.',
    criteriaLabel: 'Buka 10 konektor unik',
  },
  connector_master_25: {
    title: 'Penjaga Leksikon',
    description: 'Membuka 25 konektor akademik unik lintas fungsi logis.',
    criteriaLabel: 'Buka 25 konektor unik',
  },
  trial_beginner: {
    title: 'Perintis Ujian',
    description: 'Lulus Trial I: The Missing Link di Ruang Ujian.',
    criteriaLabel: 'Lulus Trial I (≥ 70%)',
  },
  final_trial_cleared: {
    title: 'Ahli Koherensi',
    description: 'Menaklukkan Trial IV: The Final Trial dengan ketepatan tinggi.',
    criteriaLabel: 'Lulus Trial IV (≥ 75%)',
  },
  journal_keeper: {
    title: 'Penulis Reflektif',
    description: 'Menyimpan minimal 3 catatan refleksi penulisan akademik pribadi.',
    criteriaLabel: 'Simpan 3 refleksi di Scholar’s Journal',
  },
  archive_scholar: {
    title: 'Sarjana Grand Archive',
    description: 'Menyelesaikan seluruh 12 unit The Foundations dan lulus minimal 3 Ujian.',
    criteriaLabel: '12/12 Unit + 3 Ujian lulus',
  },
};

export const AVATARS_ID: Record<string, AvatarIdTranslation> = {
  scholar_01: {title: 'Penjaga Struktur'},
  scholar_02: {title: 'Pencatat Margin'},
  scholar_03: {title: 'Pencari Kejelasan'},
  scholar_04: {title: 'Navigator Transisi'},
  scholar_05: {title: 'Pengawas Koherensi'},
  scholar_06: {title: 'Pengatur Urutan'},
};

export const AUDIO_TRACKS_ID: Record<AudioMoodId, AudioTrackIdTranslation> = {
  'grand-archive': {
    wingLabel: 'The Grand Archive',
    title: 'Nokturnal Grand Archive',
    instrumentation: 'Harpa lembut, piano hangat, celesta & string pad',
  },
  foundations: {
    wingLabel: 'The Foundations',
    title: 'Studi Prinsip Pertama',
    instrumentation: 'Piano akustik akademik yang tenang',
  },
  connection: {
    wingLabel: 'The Art of Connection',
    title: 'Untaian Tautan Perak',
    instrumentation: 'Harpa magis lembut & celesta',
  },
  'writers-challenge': {
    wingLabel: "The Writer's Challenge",
    title: 'Ujian Sang Perangkai Tinta',
    instrumentation: 'Ambien orkestra studi bernuansa sinematik',
  },
  'scholars-journal': {
    wingLabel: "The Scholar's Journal",
    title: 'Refleksi Margin Cahaya Lilin',
    instrumentation: 'Piano solo reflektif yang damai',
  },
};

export const UNITS_ID: Record<string, UnitIdTranslation> = {
  'unit-01': {
    chapterTitle: 'Awal Mula',
    difficulty: 'Pemula',
    learningObjective:
      'Memahami bagaimana linking words menandai hubungan logis antargagasan tanpa menggunakannya secara berlebihan.',
    functionAndMeaning:
      'Linking words (juga disebut transition words atau discourse markers) berperan sebagai penunjuk arah dalam tulisan akademik. Kata-kata ini memberi tahu pembaca apakah kalimat berikutnya menambah informasi, memperkenalkan pertentangan, menjelaskan sebab, atau merangkum kesimpulan.',
    usageNotes: [
      'Pilih konektor berdasarkan hubungan logisnya terlebih dahulu—jangan memperlakukan kata dalam kategori yang sama sebagai sinonim identik.',
      'Tidak setiap kalimat membutuhkan kata penghubung; kesinambungan subjek yang jelas sudah menciptakan alur yang baik.',
      'Perhatikan apakah suatu kata menghubungkan dua kalimat terpisah (Sentence Connector) atau dua klausa di dalam satu kalimat (Conjunction).',
    ],
    examples: {
      'u1-ex1': {
        functionLabel: 'Pertentangan (Contrast)',
        usageNote: 'Menandai pertentangan atau batasan antara biaya dan waktu persiapan.',
        punctuationNote: 'Diikuti tanda koma saat berada di awal kalimat.',
        translation:
          'Metode penelitian ini tidak mahal. Namun, metode ini membutuhkan waktu persiapan yang cukup panjang.',
      },
      'u1-ex2': {
        functionLabel: 'Sebab-Akibat / Hasil (Effect / Result)',
        usageNote: 'Menghubungkan keterbatasan sampel langsung ke konsekuensi logisnya.',
        punctuationNote: 'Gunakan titik atau titik koma sebelum "therefore", jangan hanya koma.',
        translation:
          'Survei tersebut tidak memiliki sampel yang representatif. Oleh karena itu, temuannya tidak dapat digeneralisasikan secara luas.',
      },
    },
    commonMistakesWhy: [
      'Menempatkan kata transisi di awal setiap kalimat membuat tulisan terasa kaku dan berulang-ulang.',
    ],
    practiceQuestions: {
      'u1-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Fungsi logis apa yang dijalankan konektor yang disorot?',
        hint: 'Perhatikan pergeseran dari keuntungan (menghemat ruang) ke kekurangan (perawatan server).',
        reason: '"However" memperkenalkan gagasan yang berlawanan atau membatasi pernyataan sebelumnya.',
        optionLabels: {
          Contrast: 'Pertentangan (Contrast)',
          Addition: 'Penambahan (Addition)',
          Sequencing: 'Urutan (Sequencing)',
          Example: 'Contoh (Example)',
        },
      },
      'u1-q2': {
        levelLabel: 'Pilih',
        prompt: 'Pilih konektor yang paling sesuai dengan hubungan logisnya:',
        hint: 'Mengulang eksperimen adalah akibat langsung dari kerusakan peralatan.',
        reason: '"Therefore" menandai hasil logis dari kerusakan peralatan tersebut.',
      },
      'u1-q3': {
        levelLabel: 'Pilih',
        prompt: 'Pilih konektor yang menambahkan poin penguat:',
        hint: 'Kedua kalimat menjelaskan manfaat positif dari umpan balik rekan sejawat.',
        reason: '"Furthermore" menambahkan manfaat pendukung tambahan.',
      },
      'u1-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Tentukan kalimat dengan tanda baca akademik yang tepat:',
        hint: 'Sentence Connector memerlukan titik atau titik koma sebelumnya.',
        reason: 'Menggunakan titik sebelum "However," menghilangkan kesalahan Comma Splice.',
      },
    },
  },
  'unit-02': {
    chapterTitle: 'Menambah Gagasan',
    difficulty: 'Pemula',
    learningObjective:
      'Menggunakan konektor penambahan secara akurat untuk membangun argumen pendukung tanpa kesalahan tata bahasa.',
    functionAndMeaning:
      'Konektor penambahan menghubungkan gagasan yang bergerak ke arah yang sama. Dalam esai akademik, kata-kata ini membantu menumpuk bukti, menyebutkan beberapa manfaat, atau memperkenalkan poin penguat yang lebih kuat.',
    usageNotes: [
      '"Furthermore" dan "moreover" memperkenalkan klausa utuh (Subjek + Kata Kerja); keduanya tidak dapat langsung diikuti frasa nomina.',
      'Gunakan "in addition to + noun" saat menambahkan unsur kata benda di dalam kalimat yang sama.',
      'Hindari terlalu sering memulai kalimat formal dengan "also" ketika "in addition" atau "moreover" lebih tepat.',
    ],
    examples: {
      'u2-ex1': {
        functionLabel: 'Penambahan (Addition)',
        usageNote: 'Memperkenalkan manfaat kedua yang bobotnya kuat.',
        punctuationNote: 'Koma mengikuti "Furthermore" di awal kalimat.',
        translation:
          'Jaringan mikro surya menurunkan biaya energi pedesaan. Selain itu, jaringan ini melindungi klinik saat pemadaman listrik akibat badai.',
      },
      'u2-ex2': {
        functionLabel: 'Penambahan (Prepositional Phrase)',
        usageNote: 'Menghubungkan frasa nomina dalam satu kalimat utuh.',
        punctuationNote: 'Koma diletakkan setelah seluruh frasa pembuka, bukan setelah "to".',
        translation:
          'Selain skor kuantitatif, penelitian ini juga mengumpulkan transkrip wawancara.',
      },
    },
    commonMistakesWhy: [
      '"Furthermore" adalah adverbial connector dan tidak dapat langsung mengambil objek kata benda tanpa kata kerja.',
    ],
    practiceQuestions: {
      'u2-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Apa peran "Moreover" dalam kutipan ini?',
        hint: 'Kedua klausa menyajikan hasil positif.',
        reason: '"Moreover" menambahkan manfaat penguat yang lebih menentukan.',
        optionLabels: {
          'Adds a decisive supporting point': 'Menambahkan poin pendukung yang menentukan',
          'Shows a timeline': 'Menunjukkan garis waktu',
          'Signals an alternative': 'Menandai sebuah alternatif',
        },
      },
      'u2-q2': {
        levelLabel: 'Pilih',
        prompt: 'Pilih bentuk yang tepat sebelum frasa nomina:',
        hint: '"Weekly quizzes" tidak memiliki kata kerja (verb).',
        reason: '"In addition to" adalah Prepositional Phrase yang dirancang untuk mendahului frasa nomina.',
      },
      'u2-q3': {
        levelLabel: 'Pilih',
        prompt: 'Lengkapi kalimat berikut:',
        hint: 'Mengadakan kuliah terbuka adalah aktivitas kedua dari arsip tersebut.',
        reason: '"Additionally," menambahkan poin pendukung yang sejajar.',
      },
      'u2-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Perbaiki kesalahan tanda baca berikut:',
        hint: 'Gunakan titik koma atau titik sebelum "furthermore".',
        reason: 'Titik koma mencegah Comma Splice di antara dua klausa independen.',
      },
    },
  },
  'unit-03': {
    chapterTitle: 'Menemukan Kesamaan',
    difficulty: 'Pemula',
    learningObjective:
      'Menghubungkan temuan, kebijakan, atau mekanisme yang sejajar antar-subjek menggunakan penanda perbandingan.',
    functionAndMeaning:
      'Konektor perbandingan menunjukkan bahwa dua subjek, penelitian, atau mekanisme yang berbeda memiliki perilaku, hasil, atau struktur yang serupa.',
    usageNotes: [
      'Gunakan "similarly" dan "likewise" di awal kalimat independen baru.',
      'Sebelum frasa nomina, gunakan "like + noun" atau "similar to + noun" alih-alih "similarly".',
      'Pastikan kedua klausa memang memiliki sifat yang sejajar sebelum memakai penanda perbandingan.',
    ],
    examples: {
      'u3-ex1': {
        functionLabel: 'Perbandingan (Comparison)',
        usageNote: 'Menghubungkan dua sistem pengorganisasian yang sejajar.',
        punctuationNote: 'Diikuti koma di awal kalimat.',
        translation:
          'Perpustakaan umum bergantung pada pengindeksan yang cermat. Demikian pula, basis data digital bergantung pada metadata yang konsisten.',
      },
      'u3-ex2': {
        functionLabel: 'Perbandingan (Comparison)',
        usageNote: 'Membandingkan dua model pelatihan profesi yang sejajar.',
        punctuationNote: 'Titik atau titik koma mendahului "likewise".',
        translation:
          'Dokter magang mendampingi klinisi senior. Begitu pula, arsiparis magang berlatih bersama kurator kepala.',
      },
    },
    commonMistakesWhy: [
      '"Similarly" tidak dapat langsung diikuti objek frasa nomina; gunakan "Similar to + noun".',
    ],
    practiceQuestions: {
      'u3-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Identifikasi fungsi "Likewise":',
        hint: 'Alat bantu visual dan subjudul sama-sama menata informasi bagi pembaca/audiens.',
        reason: '"Likewise" menarik kesejajaran antara dua strategi kejelasan penyampaian.',
        optionLabels: {
          'Comparison / Parallelism': 'Perbandingan / Kesejajaran',
          'Cause / Reason': 'Sebab / Alasan',
          Summary: 'Ringkasan',
        },
      },
      'u3-q2': {
        levelLabel: 'Pilih',
        prompt: 'Pilih konektor yang paling tepat:',
        hint: 'Kedua bidang menguji rancangan secara aman sebelum peluncuran penuh.',
        reason: '"In the same way," menyoroti metode pengujian yang sejajar.',
      },
      'u3-q3': {
        levelLabel: 'Pilih',
        prompt: 'Pilih struktur perbandingan yang tepat sebelum kata benda:',
        hint: '"Earlier studies" adalah frasa nomina.',
        reason: '"Similar to" berfungsi sebagai preposisi di depan frasa nomina.',
      },
      'u3-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Pilih kalimat yang tepat secara tata bahasa:',
        hint: 'Hanya "Similar to" yang dapat mendahului frasa nomina secara langsung.',
        reason: '"Similar to + frasa nomina" memperkenalkan perbandingan dengan tepat.',
      },
    },
  },
  'unit-04': {
    chapterTitle: 'Titik Balik',
    difficulty: 'Pemula',
    learningObjective:
      'Membedakan Sentence Connector, Subordinating Conjunction, dan Prepositional Phrase untuk menyatakan pertentangan serta alternatif secara tepat.',
    functionAndMeaning:
      'Konektor pertentangan menandai oposisi, keterbatasan yang tidak terduga, atau perbedaan antara dua gagasan. Konektor alternatif menyajikan pilihan atau metode pengganti.',
    usageNotes: [
      '"However" dan "nevertheless" menghubungkan dua kalimat independen (didahului titik atau titik koma).',
      '"Although" diikuti Subjek + Kata Kerja; "despite" diikuti Nomina atau frasa -ing.',
      'Gunakan "alternatively" hanya saat menawarkan opsi kedua yang saling menggantikan.',
    ],
    examples: {
      'u4-ex1': {
        functionLabel: 'Pertentangan (Contrast)',
        usageNote: 'Menyeimbangkan kelebihan biaya murah dengan kekurangan waktu persiapan di dua kalimat.',
        punctuationNote: 'Koma wajib setelah "However".',
        translation:
          'Metode ini murah. Namun, metode ini membutuhkan waktu persiapan lebih lama.',
      },
      'u4-ex2': {
        functionLabel: 'Subordinating Contrast',
        usageNote: 'Menggabungkan klausa terikat dan klausa utama dalam satu kalimat.',
        punctuationNote: 'Koma berada di antara dua klausa, jangan pernah tepat setelah "Although".',
        translation:
          'Meskipun metode ini murah, metode ini membutuhkan waktu persiapan lebih lama.',
      },
      'u4-ex3': {
        functionLabel: 'Pertentangan Langsung (Direct Contrast)',
        usageNote: 'Mempertentangkan dua metode berbeda secara berdampingan.',
        punctuationNote: 'Diikuti koma di awal kalimat.',
        translation:
          'Metode pertama tidak mahal. Sebaliknya, metode kedua membutuhkan anggaran lebih besar.',
      },
    },
    commonMistakesWhy: [
      'Jangan pernah menggunakan "although" dan "but" bersamaan di dalam satu kalimat bahasa Inggris.',
      '"Despite" tidak pernah memakai kata "of" (hanya "in spite of" yang memakai "of").',
    ],
    practiceQuestions: {
      'u4-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Mengapa "By contrast" dipilih di sini alih-alih "Alternatively"?',
        hint: 'Kalimat ini membandingkan dua wilayah, bukan menawarkan pilihan pengganti.',
        reason: '"By contrast" menyoroti perbedaan langsung antara dua subjek yang berbeda.',
        optionLabels: {
          'It compares opposing trends across two groups':
            'Membandingkan tren berlawanan pada dua kelompok berbeda',
          'It suggests replacing rural branches with urban ones':
            'Menyarankan mengganti cabang pedesaan dengan cabang kota',
          'It introduces an example': 'Memperkenalkan sebuah contoh',
        },
      },
      'u4-q2': {
        levelLabel: 'Pilih',
        prompt: 'Lengkapi kalimat berikut:',
        hint: 'Perencanaan matang lazimnya menghasilkan temuan jelas; hasil yang belum pasti bertentangan dengan ekspektasi tersebut.',
        reason: '"However" menandai pertentangan yang tidak terduga.',
      },
      'u4-q3': {
        levelLabel: 'Pilih',
        prompt: 'Pilih struktur yang cocok dengan frasa nomina:',
        hint: '"Initial skepticism" adalah frasa nomina tanpa kata kerja.',
        reason: '"Despite" diikuti langsung oleh frasa nomina.',
      },
      'u4-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Perbaiki kalimat yang bermasalah:',
        hint: 'Hapus kata "but" yang berlebih.',
        reason: '"Although" sudah menghubungkan klausa konsesif dengan klausa utama.',
      },
    },
  },
  'unit-05': {
    chapterTitle: 'Asal Usul & Alasan',
    difficulty: 'Menengah',
    learningObjective:
      'Membedakan penanda sebab berbentuk klausa (because, since) dari penanda nominal (because of, due to) serta mencegah kalimat fragmen.',
    functionAndMeaning:
      'Konektor sebab dan alasan menjelaskan mengapa suatu tindakan, masalah, atau hasil terjadi. Pemilihan katanya sangat bergantung pada apakah setelahnya diikuti klausa (Subjek + Kata Kerja) atau frasa nomina.',
    usageNotes: [
      'Panduan University of Staffordshire menegaskan bahwa "because" tidak boleh berdiri sendiri sebagai kalimat fragmen yang terputus.',
      'Gunakan "because / since / as + Subjek + Kata Kerja", serta "because of / due to / owing to + Frasa Nomina".',
    ],
    examples: {
      'u5-ex1': {
        functionLabel: 'Alasan Klausa (Clausal Reason)',
        usageNote: 'Diikuti Subjek ("the microphone") + Kata Kerja ("failed").',
        punctuationNote: 'Koma memisahkan klausa "because" di awal kalimat dari klausa utama.',
        translation:
          'Karena mikrofon rusak, wawancara sejarah lisan tersebut dijadwalkan ulang.',
      },
      'u5-ex2': {
        functionLabel: 'Alasan Nominal (Nominal Reason)',
        usageNote: 'Diikuti frasa nomina ("unexpected archival restoration").',
        punctuationNote: 'Tidak memerlukan koma antara "due to" dan frasa nominanya.',
        translation: 'Penundaan tersebut disebabkan oleh restorasi arsip yang tidak terduga.',
      },
    },
    commonMistakesWhy: [
      'Klausa "because" yang berdiri sendiri tanpa klausa utama adalah fragmen kalimat yang tidak lengkap.',
    ],
    practiceQuestions: {
      'u5-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Unsur tata bahasa apa yang mengikuti "due to" pada kalimat ini?',
        hint: '"Scheduled maintenance" tidak memiliki kata kerja finit.',
        reason: '"Due to" selalu memperkenalkan frasa nomina.',
        optionLabels: {
          'A noun phrase': 'Sebuah frasa nomina (noun phrase)',
          'A full subject-verb clause': 'Klausa lengkap subjek-kata kerja',
          'A semicolon': 'Tanda titik koma',
        },
      },
      'u5-q2': {
        levelLabel: 'Pilih',
        prompt: 'Pilih konektor yang tepat:',
        hint: '"Severe winter storms" adalah frasa nomina.',
        reason: '"Because of" menghubungkan frasa nomina sebagai penyebab.',
      },
      'u5-q3': {
        levelLabel: 'Pilih',
        prompt: 'Pilih konektor yang tepat:',
        hint: '"Participants spoke..." adalah klausa Subjek + Kata Kerja yang lengkap.',
        reason: '"Because" memperkenalkan alasan berbentuk klausa.',
      },
      'u5-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Perbaiki fragmen kalimat berikut:',
        hint: 'Gabungkan klausa terikat langsung ke klausa utama.',
        reason: 'Menyatukan klausa "because" ke kalimat utama menghilangkan fragmen.',
      },
    },
  },
  'unit-06': {
    chapterTitle: 'Konsekuensi',
    difficulty: 'Menengah',
    learningObjective:
      'Menyajikan akibat dan hasil dengan Sentence Connector formal serta tanda baca titik koma atau titik yang akurat.',
    functionAndMeaning:
      'Konektor akibat dan hasil mengalihkan fokus dari mengapa sesuatu terjadi ke apa dampaknya—baik secara logis ("therefore", "thus") maupun empiris ("consequently", "as a result").',
    usageNotes: [
      'Hindari Comma Splice "..., therefore, ..." — gunakan titik atau titik koma.',
      'Jangan tertukar antara penanda sebab ("because") dan penanda akibat ("therefore").',
    ],
    examples: {
      'u6-ex1': {
        functionLabel: 'Hasil Logis (Logical Result)',
        usageNote: 'Menunjukkan konsekuensi langsung dari sitasi yang tidak mencantumkan nomor halaman.',
        punctuationNote: 'Titik koma sebelum, koma sesudah.',
        translation:
          'Sitasi tersebut tidak mencantumkan nomor halaman; oleh karena itu, peninjau meminta revisi segera.',
      },
      'u6-ex2': {
        functionLabel: 'Hasil Empiris (Empirical Outcome)',
        usageNote: 'Menunjukkan hasil nyata di dunia penelitian.',
        punctuationNote: 'Koma mengikuti "As a result".',
        translation:
          'Pendanaan berlipat ganda pada tahun kedua. Akibatnya, laboratorium merekrut empat anotator penuh waktu.',
      },
    },
    commonMistakesWhy: [
      'Dua klausa utuh tidak dapat digabungkan hanya dengan koma di sekitar "therefore".',
    ],
    practiceQuestions: {
      'u6-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Hubungan apa yang dinyatakan oleh "Consequently"?',
        hint: 'Peningkatan pengembalian buku terjadi setelah penghapusan denda keterlambatan.',
        reason: '"Consequently" menandai hasil yang dapat diamati.',
        optionLabels: {
          'Effect / Result': 'Sebab-Akibat / Hasil',
          Contrast: 'Pertentangan',
          Rephrasing: 'Parafrasa',
        },
      },
      'u6-q2': {
        levelLabel: 'Pilih',
        prompt: 'Lengkapi kalimat akademik berikut:',
        hint: 'Penafsiran yang hati-hati adalah konsekuensi logis dari data yang tidak lengkap.',
        reason: '"Therefore" menghubungkan premis dengan implikasi logisnya.',
      },
      'u6-q3': {
        levelLabel: 'Pilih',
        prompt: 'Pilih opsi yang tepat sebelum frasa nomina:',
        hint: '"The software update" adalah frasa nomina.',
        reason: '"As a result of" diikuti oleh objek frasa nomina.',
      },
      'u6-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Hilangkan kesalahan Comma Splice:',
        hint: 'Ganti koma pertama dengan titik koma atau titik.',
        reason: 'Titik koma memisahkan kedua klausa independen secara tepat sebelum "consequently".',
      },
    },
  },
  'unit-07': {
    chapterTitle: 'Menafsirkan Bukti',
    difficulty: 'Menengah',
    learningObjective:
      'Membedakan hubungan sebab-akibat mentah dari penafsiran akademik yang hati-hati terhadap bukti penelitian.',
    functionAndMeaning:
      'Dalam panduan University of Staffordshire, kategori "Analysing results" dipisahkan dari sekadar "Effect / Result". Penulis akademik jarang mengklaim bukti mutlak 100% dari satu kumpulan data kecil; sebaliknya, mereka memakai ungkapan hati-hati (hedging) dan kerangka analitis untuk menafsirkan makna temuan.',
    usageNotes: [
      'Gunakan "This suggests that..." atau "This indicates that..." saat menjelaskan makna tersirat dari data.',
      'Padukan penyajian data dengan analisis daripada sekadar melempar angka statistik tanpa komentar.',
    ],
    examples: {
      'u7-ex1': {
        functionLabel: 'Interpretasi Analitis',
        usageNote: 'Menafsirkan pola data tanpa mengklaim kepastian mutlak.',
        punctuationNote: 'Tidak ada koma setelah "that".',
        translation:
          'Penulis yang menyunting transisi dengan membacakannya keras memperoleh skor koherensi lebih tinggi. Hal ini menunjukkan bahwa peninjauan auditori membantu mengungkap lompatan logika yang mendadak.',
      },
    },
    commonMistakesWhy: [
      'Klaim berlebihan ("proves all") melanggar norma kehati-hatian (academic hedging).',
    ],
    practiceQuestions: {
      'u7-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Mengapa "This suggests that" lebih tepat untuk analisis data dibanding "However"?',
        hint: 'Analisis hasil menghubungkan angka temuan dengan maknanya.',
        reason: '"This suggests that" membingkai penafsiran analitis yang terukur.',
        optionLabels: {
          'It interprets what the measured drop implies':
            'Menafsirkan apa implikasi dari penurunan kesalahan yang terukur',
          'It contradicts the 35% drop': 'Membantah penurunan 35% tersebut',
          'It introduces a chronological date': 'Memperkenalkan tanggal kronologis',
        },
      },
      'u7-q2': {
        levelLabel: 'Pilih',
        prompt: 'Pilih bingkai analitis terbaik:',
        hint: 'Waktu respons yang berlipat ganda mengarah pada diagnosis arsitektur sistem.',
        reason: '"This indicates that" menghubungkan metrik teramati dengan simpulan analitis.',
      },
      'u7-q3': {
        levelLabel: 'Pilih',
        prompt: 'Pilih tanda baca yang akurat:',
        hint: 'Hindari koma setelah "that" maupun Comma Splice.',
        reason: 'Pemisahan dengan titik + tanpa koma setelah "that" menghasilkan kalimat yang bersih dan akurat.',
      },
      'u7-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Ganti konektor yang terlalu mengklaim dengan ungkapan hedging yang tepat:',
        hint: 'Uji coba dengan 15 peserta menuntut perumusan akademik yang hati-hati.',
        reason: '"This suggests that... may..." secara akurat mencerminkan cakupan studi rintisan berskala kecil.',
      },
    },
  },
  'unit-08': {
    chapterTitle: 'Mengilustrasikan Klaim',
    difficulty: 'Pemula',
    learningObjective:
      'Menyisipkan contoh nomina di tengah kalimat dengan "such as" dan contoh kalimat utuh dengan "for example" atau "for instance".',
    functionAndMeaning:
      'Contoh membumikan klaim akademik yang abstrak ke dalam wujud nyata. Memilih antara Sentence Connector untuk kalimat utuh dan Prepositional Phrase di tengah kalimat membuat tulisan tetap ringkas.',
    usageNotes: [
      '"For example," dan "For instance," wajib diikuti kalimat lengkap (Subjek + Kata Kerja) saat membuka kalimat baru.',
      'Gunakan "such as" ketika mencantumkan daftar kata benda langsung di dalam satu kalimat.',
    ],
    examples: {
      'u8-ex1': {
        functionLabel: 'Contoh Kalimat Utuh',
        usageNote: 'Menyajikan satu kalimat ilustrasi yang lengkap.',
        punctuationNote: 'Koma mengikuti "For instance".',
        translation:
          'Isyarat nonverbal membentuk kepercayaan di kelas. Misalnya, kontak mata yang konsisten mendorong pembicara yang ragu-ragu.',
      },
      'u8-ex2': {
        functionLabel: 'Contoh Nomina Sisipan',
        usageNote: 'Menyebutkan daftar contoh secara mulus di dalam satu klausa.',
        punctuationNote: 'Tidak ada koma tepat setelah "such as".',
        translation:
          'Penanda sebab seperti "because", "since", dan "due to" memperjelas asal-usul suatu peristiwa.',
      },
    },
    commonMistakesWhy: [
      'Daftar nomina setelah "For example," tanpa kata kerja menciptakan fragmen kalimat yang tidak utuh.',
    ],
    practiceQuestions: {
      'u8-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Mengapa "such as" lebih tepat di sini daripada "For example"?',
        hint: '"Treaties and letters" adalah bagian dari frasa subjek sebelum kata kerja utama.',
        reason: '"Such as" menyisipkan contoh kata benda dengan mulus di tengah klausa.',
        optionLabels: {
          'It embeds noun examples directly before the main verb "survive"':
            'Menyisipkan contoh nomina tepat sebelum kata kerja utama "survive"',
          'It introduces a contrast': 'Memperkenalkan pertentangan',
          'It starts a concluding paragraph': 'Membuka paragraf kesimpulan',
        },
      },
      'u8-q2': {
        levelLabel: 'Pilih',
        prompt: 'Lengkapi kalimat berikut:',
        hint: 'Bagian setelahnya merupakan klausa imperatif yang utuh.',
        reason: '"For example," memperkenalkan ilustrasi berbentuk klausa lengkap.',
      },
      'u8-q3': {
        levelLabel: 'Pilih',
        prompt: 'Lengkapi daftar contoh di dalam kalimat:',
        hint: 'Zotero dan BibTeX adalah kata benda di dalam subjek.',
        reason: '"Such as" menyematkan contoh nomina tanpa memutus kalimat.',
      },
      'u8-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Perbaiki kesalahan fragmen berikut:',
        hint: '"Electric buses and bike lanes" tidak memiliki kata kerja.',
        reason: 'Mengubahnya menjadi ", such as ..." memadukan frasa nomina secara alami.',
      },
    },
  },
  'unit-09': {
    chapterTitle: 'Menyorot Gagasan Utama',
    difficulty: 'Menengah',
    learningObjective:
      'Menekankan klaim penting atau sub-poin tertentu secara profesional tanpa memakai gaya bahasa hiperbolis yang informal.',
    functionAndMeaning:
      'Konektor penegasan memperkuat pernyataan sebelumnya ("indeed") atau mengarahkan fokus ke satu unsur menonjol ("in particular", "notably").',
    usageNotes: [
      'Hindari kata penguat informal seperti "literally" atau tanda seru dalam esai akademik; gunakan "indeed", "notably", atau "in particular".',
      'Pastikan kalimat yang ditegaskan benar-benar mendukung atau merinci poin sebelumnya.',
    ],
    examples: {
      'u9-ex1': {
        functionLabel: 'Penegasan Penguat',
        usageNote: 'Menguatkan dan menegaskan klaim pembuka.',
        punctuationNote: 'Koma mengikuti "Indeed".',
        translation:
          'Kalimat topik yang jelas menambatkan argumen yang panjang. Memang benar, pembaca menemukan klaim kunci dua kali lebih cepat ketika subjudul selaras dengan kalimat pembuka.',
      },
    },
    commonMistakesWhy: [
      '"Indeed" menegaskan kesesuaian, bukan kontradiksi antarpenelitian.',
    ],
    practiceQuestions: {
      'u9-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Apa fungsi "In particular" pada kalimat ini?',
        hint: 'Fokus dipersempit dari "all chapters" menjadi "Chapter 3".',
        reason: '"In particular" menyoroti satu prioritas yang spesifik.',
        optionLabels: {
          'Focuses attention on one priority chapter':
            'Mengarahkan perhatian pada satu bab prioritas',
          'Summarizes the whole book': 'Merangkum keseluruhan buku',
          'Offers an alternative book': 'Menawarkan buku alternatif',
        },
      },
      'u9-q2': {
        levelLabel: 'Pilih',
        prompt: 'Pilih konektor penegasan yang paling sesuai:',
        hint: 'Kalimat kedua memperkuat pernyataan kalimat pertama.',
        reason: '"Indeed," mengonfirmasi dan mempertegas klaim sebelumnya.',
      },
      'u9-q3': {
        levelLabel: 'Pilih',
        prompt: 'Sorot satu aspek spesifik:',
        hint: 'Istilah teknis yang asing dipilih secara khusus dari "several barriers".',
        reason: '"In particular," memfokuskan satu hambatan yang paling menonjol.',
      },
      'u9-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Ganti konektor yang tidak cocok:',
        hint: 'Kedua kalimat sejalan; "However" keliru menyiratkan pertentangan.',
        reason: '"Indeed," dengan tepat memperkuat klaim pembuka.',
      },
    },
  },
  'unit-10': {
    chapterTitle: 'Memperjelas Makna',
    difficulty: 'Menengah',
    learningObjective:
      'Menjelaskan istilah teknis atau argumen yang padat dengan kata-kata yang lebih sederhana menggunakan konektor parafrasa.',
    functionAndMeaning:
      'Konektor parafrasa menandakan bahwa penulis bukan sedang menambah fakta baru, melainkan menerjemahkan gagasan yang sama ke bahasa yang lebih sederhana dan konkret bagi pembaca.',
    usageNotes: [
      'Gunakan "in other words" atau "that is to say" setelah memperkenalkan konsep teknis yang berisiko disalahpahami pembaca.',
      'Jangan memakai "in other words" untuk memperkenalkan fakta yang sama sekali berbeda—kalimat tersebut harus menyatakan ulang poin yang sama.',
    ],
    examples: {
      'u10-ex1': {
        functionLabel: 'Parafrasa (Rephrasing)',
        usageNote: 'Mengurai istilah teknis ke dalam bahasa yang lugas.',
        punctuationNote: 'Koma mengikuti "In other words".',
        translation:
          'Kebijakan tersebut bekerja di atas arsitektur zero-trust. Dengan kata lain, setiap permintaan data harus membuktikan identitas dan izin sebelum memperoleh akses.',
      },
    },
    commonMistakesWhy: [
      'Biaya ($500) adalah informasi baru, bukan pernyataan ulang dari durasi (enam minggu).',
    ],
    practiceQuestions: {
      'u10-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Apa tujuan penggunaan "In other words"?',
        hint: 'Menjelaskan apa arti "stratified by age".',
        reason: '"In other words" menerjemahkan istilah teknis agar lebih mudah dipahami.',
        optionLabels: {
          'Clarifies a technical term in plain language':
            'Menjelaskan istilah teknis dengan bahasa yang lebih sederhana',
          'Introduces an opposing finding': 'Memperkenalkan temuan yang berlawanan',
          'Closes the essay': 'Menutup esai',
        },
      },
      'u10-q2': {
        levelLabel: 'Pilih',
        prompt: 'Pilih penanda yang tepat:',
        hint: 'Kalimat kedua menjelaskan prinsip yang persis sama dengan kalimat pertama secara lebih gamblang.',
        reason: '"In other words," menandai pernyataan ulang (parafrasa).',
      },
      'u10-q3': {
        levelLabel: 'Pilih',
        prompt: 'Bedakan parafrasa dari penambahan contoh:',
        hint: 'Mendefinisikan "eliminates redundancy" dengan kata sehari-hari.',
        reason: '"In other words," menyatakan ulang definisi tersebut.',
      },
      'u10-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Perbaiki penanda parafrasa yang keliru dipakai:',
        hint: 'Jam tutup adalah informasi tambahan, bukan parafrasa dari jam buka.',
        reason: '"Additionally," menghubungkan dua fakta terpisah tentang jam operasional dengan akurat.',
      },
    },
  },
  'unit-11': {
    chapterTitle: 'Urutan & Penutup',
    difficulty: 'Menengah',
    learningObjective:
      'Memandu pembaca melewati argumen bertahap atau linimasa serta menyusun simpulan akademik yang disiplin.',
    functionAndMeaning:
      'Penanda urutan mengatur langkah secara kronologis ("subsequently") maupun struktural ("firstly", "secondly"). Penanda ringkasan dan kesimpulan menyintesis temuan utama di akhir bagian atau esai.',
    usageNotes: [
      'Pertahankan bentuk yang sejajar: "Firstly... Secondly... Finally..." daripada mencampur "Firstly... Second... Last".',
      'Gunakan "In conclusion," hanya pada paragraf terakhir dan jangan pernah memasukkan bukti baru yang tidak berkaitan setelahnya.',
    ],
    examples: {
      'u11-ex1': {
        functionLabel: 'Urutan Struktural (Sequencing)',
        usageNote: 'Membuka daftar tahapan yang berurutan.',
        punctuationNote: 'Koma mengikuti "Firstly".',
        translation:
          'Penyusunan draf berlangsung dalam tiga tahap. Pertama, penulis memetakan hubungan logis di antara klaim-klaimnya.',
      },
      'u11-ex2': {
        functionLabel: 'Ringkasan (Summary)',
        usageNote: 'Merangkum inti temuan secara menyeluruh.',
        punctuationNote: 'Koma mengikuti "Overall".',
        translation:
          'Secara keseluruhan, bukti menunjukkan bahwa latihan terarah lebih unggul daripada hafalan semata.',
      },
    },
    commonMistakesWhy: [
      'Mencampur bentuk penanda urutan melemahkan kerapian akademik; "lastly of all" tidak baku.',
    ],
    practiceQuestions: {
      'u11-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Identifikasi fungsi "Subsequently":',
        hint: 'Peninjauan terjadi setelah proses anonimasi pada hari Senin.',
        reason: '"Subsequently" melacak urutan waktu kronologis.',
        optionLabels: {
          'Chronological sequence (later in time)': 'Urutan kronologis (waktu berikutnya)',
          Contrast: 'Pertentangan',
          Rephrasing: 'Parafrasa',
        },
      },
      'u11-q2': {
        levelLabel: 'Pilih',
        prompt: 'Pilih konektor ringkasan penutup yang terbaik:',
        hint: 'Merangkum hasil keseluruhan meskipun ada pengecualian kecil.',
        reason: '"Overall," memperkenalkan ringkasan yang seimbang.',
      },
      'u11-q3': {
        levelLabel: 'Pilih',
        prompt: 'Pertahankan kesejajaran urutan:',
        hint: 'Berpasangan langsung dengan "Firstly,".',
        reason: '"Secondly," menjaga urutan struktural yang sejajar.',
      },
      'u11-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Pilih kalimat kesimpulan yang paling kuat:',
        hint: 'Kesimpulan menyintesis inti pelajaran, bukan membuka topik baru.',
        reason: 'Menyintesis tesis utama secara bersih dan terfokus.',
      },
    },
  },
  'unit-12': {
    chapterTitle: 'Ketepatan & Keringkasan',
    difficulty: 'Lanjut',
    learningObjective:
      'Menguasai tujuh Coordinating Conjunctions (FANBOYS) dan mengganti frasa bertele-tele dengan kosakata akademik yang ringkas.',
    functionAndMeaning:
      'Selain kata transisi antarkalimat, panduan University of Staffordshire menyoroti dua keterampilan inti: (1) memakai tujuh Coordinating Conjunctions (for, and, nor, but, or, yet, so) untuk menggabungkan gagasan setara di dalam satu kalimat, dan (2) memangkas frasa bertele-tele menjadi prosa akademik yang padat.',
    usageNotes: [
      'Ingat FANBOYS: For (alasan), And (penambahan sejajar), Nor (dua hal negatif), But (pertentangan), Or (pilihan), Yet (pertentangan mengejutkan), So (hasil).',
      'Selalu utamakan satu kata kerja/nomina akademik yang tepat dibandingkan frasa yang panjang lebar.',
    ],
    examples: {
      'u12-ex1': {
        functionLabel: 'Coordinating Contrast (FANBOYS)',
        usageNote: 'Menggabungkan dua klausa independen yang setara di dalam satu kalimat.',
        punctuationNote: 'Koma mendahului "yet"; jangan pernah menaruh koma sesudahnya.',
        translation: 'Buktinya meyakinkan, namun sampelnya masih terbatas secara geografis.',
      },
      'u12-ex2': {
        functionLabel: 'Coordinating Reason (FANBOYS)',
        usageNote: 'Penggunaan formal "for" yang bermakna "karena".',
        punctuationNote: 'Koma sebelum "for" mencegahnya terbaca sebagai preposisi "untuk".',
        translation:
          'Penulis harus menyunting dengan cermat, sebab frasa yang bertele-tele mengaburkan penalaran yang jelas.',
      },
    },
    commonMistakesWhy: [
      'Mengganti tiga frasa bertele-tele ("employed the use of", "look into", "turned down") memangkas 45% kepadatan kata tanpa mengurangi makna.',
    ],
    concisenessExamples: [
      'Researchers used (alih-alih "employed the use of") archival records.',
      'Mastering the fundamentals (bukan "basic fundamentals") improves flow.',
      'Writers weighed two alternatives (bukan "alternative choices").',
      'Express your thesis concisely (ringkas, alih-alih "in as few words as possible").',
      'Future studies should investigate (bukan "look into") long-term gains.',
      'The committee rejected (bukan "turned down") the vague proposal.',
      'Coherence improved (bukan "got better") after feedback.',
    ],
    practiceQuestions: {
      'u12-q1': {
        levelLabel: 'Identifikasi',
        prompt: 'Apa fungsi "nor" di antara Coordinating Conjunctions (FANBOYS)?',
        hint: 'Perhatikan "did not" yang diikuti oleh "nor did it".',
        reason: '"Nor" menghubungkan dua klausa negatif yang setara.',
        optionLabels: {
          'Connects two negative equal ideas': 'Menghubungkan dua gagasan negatif yang setara',
          'Introduces a choice': 'Memperkenalkan sebuah pilihan',
          'Explains a reason': 'Menjelaskan suatu alasan',
        },
      },
      'u12-q2': {
        levelLabel: 'Pilih',
        prompt: 'Pilih pengganti akademik yang ringkas untuk "look into":',
        hint: 'Pilih satu kata kerja akademik formal.',
        reason: '"Investigate" lebih ringkas dan formal dibandingkan "look into".',
      },
      'u12-q3': {
        levelLabel: 'Pilih',
        prompt: 'Pilih perbaikan kalimat akademik yang paling ringkas:',
        hint: 'Ganti "turned down" -> "rejected" dan "got better" -> "improved".',
        reason: 'Memadukan dua kata kerja ringkas dengan tanda baca FANBOYS yang tepat.',
      },
      'u12-q4': {
        levelLabel: 'Perbaiki',
        prompt: 'Hilangkan redundansi dan perbaiki tanda baca:',
        hint: '"Basic fundamentals" bersifat berulang, dan "for" butuh koma di depannya, bukan sesudahnya.',
        reason: '"Fundamentals" menghapus pengulangan, dan ", for " menghubungkan klausa alasan dengan tepat.',
      },
    },
  },
};

export const TRIALS_ID: Record<string, TrialIdTranslation> = {
  'trial-01': {
    trialNumber: 'Ujian I',
    subtitle: 'Pemilihan Konektor Kontekstual',
    difficulty: 'Pemula',
    description:
      'Pulihkan makna yang terputus pada enam kutipan akademik dengan memilih kata penghubung yang sesuai dengan hubungan logis sebenarnya.',
    questions: {
      't1-q1': {
        prompt: 'Pilih linking word yang paling tepat menghubungkan kedua gagasan ini:',
        hint: 'Fleksibilitas adalah keunggulan; pengaturan waktu yang cermat adalah tuntutan yang kontras.',
        reason: '"However" menandai pertentangan antara fleksibilitas dan disiplin diri.',
      },
      't1-q2': {
        prompt: 'Pilih konektor yang tepat untuk hubungan berikut:',
        hint: 'Meluncurkan portal menambahkan pencapaian lain selain mendigitalkan manuskrip.',
        reason: '"In addition" memperkenalkan tindakan pendukung kedua.',
      },
      't1-q3': {
        prompt: 'Pilih konektor yang sesuai dengan logika sebab-akibat:',
        hint: 'Pembacaan suhu yang tidak andal merupakan akibat langsung dari sensor yang belum dikalibrasi.',
        reason: '"Consequently" menunjukkan bahwa ketidakandalan hasil adalah akibatnya.',
      },
      't1-q4': {
        prompt: 'Pilih konektor yang memperjelas istilah teknis:',
        hint: 'Kalimat kedua menerjemahkan istilah "lexical cohesion" ke bahasa yang lebih sederhana.',
        reason: '"In other words" menandai pernyataan ulang yang memperjelas.',
      },
      't1-q5': {
        prompt: 'Pilih penanda perbandingan:',
        hint: 'Kedua profesi mengandalkan pelatihan simulasi yang sejajar.',
        reason: '"Likewise" menyoroti praktik pelatihan yang sejajar.',
      },
      't1-q6': {
        prompt: 'Pilih konektor analitis terbaik:',
        hint: 'Rumuskan interpretasi penelitian secara hati-hati dari peningkatan 20% tersebut.',
        reason: '"This suggests that" menafsirkan bukti tanpa melebih-lebihkan kepastian.',
      },
    },
  },
  'trial-02': {
    trialNumber: 'Ujian II',
    subtitle: 'Memperbaiki Konektor & Tanda Baca',
    difficulty: 'Menengah',
    description:
      'Diagnosis kalimat yang rusak akibat konektor tidak logis, fragmen, atau Comma Splice—lalu pulihkan tata bahasa akademik yang tepat.',
    questions: {
      't2-q1': {
        prompt:
          'Ganti konektor yang salah pakai pada: "The study was carefully designed. For example, the results were unreliable."',
        hint: 'Hasil yang tidak andal bertolak belakang dengan perancangan yang cermat; "For example" memberi ilustrasi, bukan pertentangan.',
        reason: '"For example" hanya memberi ilustrasi klaim sebelumnya. Karena hasilnya bertolak belakang, diperlukan "However".',
      },
      't2-q2': {
        prompt: 'Perbaiki kesalahan Comma Splice:',
        hint: 'Sentence Connector memerlukan titik atau titik koma sebelum kata tersebut.',
        reason: 'Menaruh titik koma sebelum "therefore," mengatasi Comma Splice dengan bersih.',
      },
      't2-q3': {
        prompt: 'Perbaiki kesalahan preposisi:',
        hint: '"Despite" tidak pernah memakai "of", dan "heavy snow" tidak memiliki kata kerja.',
        reason: '"Despite" langsung mendahului frasa nomina tanpa "of".',
      },
      't2-q4': {
        prompt: 'Perbaiki kesalahan Conjunction yang ganda:',
        hint: 'Jangan memasangkan "although" dan "but" dalam satu kalimat yang sama.',
        reason: 'Menghapus "but" memulihkan kalimat subordinasi yang valid.',
      },
      't2-q5': {
        prompt: 'Perbaiki gaya kalimat yang bertele-tele dan informal:',
        hint: 'Terapkan substitusi ringkas Staffordshire: used, investigate, rejected.',
        reason: 'Mengganti ketiga frasa panjang tersebut dengan kata kerja akademik yang tajam.',
      },
    },
  },
  'trial-03': {
    trialNumber: 'Ujian III',
    subtitle: 'Urutan Koheren & Tautan Logis',
    difficulty: 'Menengah–Lanjut',
    description:
      'Susun ulang paragraf akademik yang teracak ke urutan logisnya, lalu lengkapi argumennya dengan linking words yang akurat.',
    passageTask: {
      hint: 'Mulailah dari kalimat topik umum, lalu ikuti pola "Firstly -> Secondly -> Finally".',
      sentenceTranslations: {
        's-a': 'Membangun kohesi akademik yang kuat membutuhkan lebih dari sekadar memeriksa ejaan.',
        's-c': 'Pertama, daftar kosakata saja tidak mengajarkan kapan suatu konektor cocok dengan tata bahasa klausa.',
        's-b': 'Kedua, pemeriksa tata bahasa otomatis sering melewatkan celah logika halus antarparagraf.',
        's-d': 'Terakhir, merevisi dengan discourse marker yang jelas membantu penulis menemukan dan menutup celah tersebut.',
      },
      blanks: {
        't3-b1': {
          prompt:
            'Pilih transisi pembuka kalimat penutup setelah "Finally...": "___, deliberate practice turns isolated sentences into persuasive prose."',
          reason: '"Overall," merangkum inti dari ketiga poin sebelumnya.',
        },
        't3-b2': {
          prompt:
            'Pilih konektor pertentangan: "Many students memorize word lists. ___, they struggle to punctuate \'however\' correctly in essays."',
          reason: 'Kesulitan meskipun sudah menghafal menandakan pertentangan konsesif.',
        },
      },
    },
  },
  'trial-04': {
    trialNumber: 'Ujian IV',
    subtitle: 'Koherensi Akademik Multi-Fungsi',
    difficulty: 'Penguasaan',
    description:
      'Padukan keterampilan penambahan, pertentangan, contoh, sebab-akibat, dan simpulan pada dua paragraf akademik yang saling terkait.',
    questions: {
      't4-q1': {
        prompt:
          'Paragraf 1 (Isian 1 — Contoh): "Urban universities increasingly adopt hybrid seminars. ___, students may attend live labs on campus while reviewing recorded lectures online."',
        hint: 'Menghadiri lab langsung + menonton rekaman memberi ilustrasi cara kerja seminar hibrida.',
        reason: '"For instance" memperkenalkan contoh nyata dari seminar hibrida.',
      },
      't4-q2': {
        prompt:
          'Paragraf 1 (Isian 2 — Pertentangan): "This flexibility expands access for working learners. ___, asynchronous discussions can feel isolating without clear instructor presence."',
        hint: 'Rasa terisolasi mengimbangi manfaat akses yang lebih luas pada kalimat sebelumnya.',
        reason: '"However" menandai pertentangan antara fleksibilitas akses dan rasa terisolasi.',
      },
      't4-q3': {
        prompt:
          'Paragraf 1 (Isian 3 — Hasil): "___, faculty must design structured weekly check-ins to sustain community."',
        hint: 'Merancang check-in mingguan adalah langkah logis untuk mengatasi risiko isolasi.',
        reason: '"Therefore" menghubungkan masalah dengan rekomendasi tindak lanjutnya.',
      },
      't4-q4': {
        prompt:
          'Paragraf 2 (Isian 4 — Penambahan): "Clear academic prose relies on logical connectors. ___, it depends on concise verb choices that remove clutter."',
        hint: 'Kata kerja ringkas bekerja bersama konektor dalam membangun kejelasan.',
        reason: '"Moreover" menambahkan prinsip pendukung untuk tulisan yang jelas.',
      },
      't4-q5': {
        prompt:
          'Paragraf 2 (Isian 5 — Contoh Sisipan): "Replacing padded phrases ___ \'employed the use of\' with \'used\' sharpens every paragraph."',
        hint: 'Berada tepat di tengah kalimat sebelum contoh frasa nomina.',
        reason: '"Such as" menyisipkan contoh frasa tanpa memulai kalimat baru.',
      },
      't4-q6': {
        prompt:
          'Paragraf 2 (Isian 6 — Simpulan): "___, combining intentional linking words with concise phrasing produces persuasive scholarly writing."',
        hint: 'Kalimat terakhir ini menyintesis seluruh argumen dari kedua paragraf.',
        reason: '"In conclusion" menutup teks dengan rapi.',
      },
    },
  },
  'writing-lab-01': {
    trialNumber: 'Lab Menulis',
    subtitle: 'Penerapan Konektor dalam Prosa Akademik',
    difficulty: 'Penerapan',
    description:
      'Lengkapi paragraf terstruktur tentang pembelajaran digital, susun kalimat penutup Anda sendiri (dalam bahasa Inggris) memakai konektor target, lalu periksa hasilnya dengan daftar periksa akademik.',
    writingLabTask: {
      topic: 'Pendidikan & Kebiasaan Belajar',
      writingPrompt:
        'Tulislah 1–2 kalimat penutup berbahasa Inggris yang melanjutkan paragraf di atas. Sertakan minimal satu konektor target ("Overall,", "In conclusion,", "Consequently,", atau "Furthermore,") beserta tanda baca yang benar.',
      selfCheckItems: [
        'Kalimat saya menyatakan hubungan logis yang jelas (ringkasan, akibat, atau penguatan).',
        'Saya menaruh titik atau titik koma sebelum Sentence Connector serta koma tepat sesudahnya.',
        'Saya menghindari frasa bertele-tele dan menjaga nada akademik bahasa Inggris.',
      ],
      hint: 'Mulailah kalimat penutup Anda dengan "Overall," atau "In conclusion," dan hindari menambahkan topik baru yang tidak berkaitan.',
      blanks: {
        'wl-b1': {
          reason: 'Meninjau rekaman kuliah dari mana saja mengilustrasikan "unmatched flexibility".',
        },
        'wl-b2': {
          reason: 'Tuntutan disiplin diri bertentangan dengan kebebasan fleksibilitas.',
        },
        'wl-b3': {
          reason: 'Menjadwalkan jam belajar rutin adalah simpulan logis dari tuntutan tersebut.',
        },
      },
    },
  },
};
