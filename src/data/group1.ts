import type { QuestionItem, StimulusGroup } from '../types/exam';

export const GROUP_1_STIMULUS: StimulusGroup = {
  id: 'group-1',
  slideNumber: 1,
  title: 'Stimulus 1 · Forum Diskusi Daring',
  subtitle: 'Kelompok Soal 1–5 · Tabel Utas Forum',
  type: 'forum-table',
  questionRange: [1, 5],
  forumTitle: 'Personal Finance & Mindful Living Forum',
  sourceNote: 'Diadaptasi dan direkonstruksi ke tingkat HOTS dari struktur stimulus tabel forum pada naskah sumber.',
  forumRows: [
    {
      author: 'Arthur',
      date: 'January 12, 2026',
      isStarter: true,
      content:
        'Which deliberate low-consumption habits have genuinely reshaped your personal finances rather than just saving loose change?',
    },
    {
      author: 'Clara',
      date: 'January 12, 2026',
      content:
        'Batch-cooking weekday lunches and brewing coffee at home consistently cut our household outflow far more than chasing promo codes. Beyond food, I audit recurring digital subscriptions every quarter and check step-by-step repair tutorials before replacing faulty appliances—a clogged valve or frayed cord is often an inexpensive twenty-minute fix. I still have a few budgeting tweaks to share, though I appreciate reading what has worked reliably for everyone else.',
    },
    {
      author: 'Nadia',
      date: 'January 14, 2026',
      content:
        'I enforce a forty-eight-hour cooling-off rule on any discretionary purchase. Before checking out, I ask myself two uncomfortable questions: "Does this solve a recurring friction point, or merely mask temporary boredom?" and "Which long-term goal am I quietly postponing by clicking buy?" Pausing long enough for the novelty rush to fade has eliminated most of my impulse spending without making life feel bleak.',
    },
    {
      author: 'Gavin',
      date: 'February 2, 2026',
      content:
        'Honestly, what is truly embarrassing is watching grown adults expect public pensions to rescue decades of reckless lifestyle inflation. Inflation keeps climbing because institutions tolerate short-term politics, and you will not stay young forever. Stop wasting energy debating daily habits and simply accept that old age punishes anyone who lacks a serious retirement cushion.',
    },
    {
      author: 'Elena',
      date: 'January 19, 2026',
      content:
        'Popular threads frequently confuse intentional thrift with being cheap, yet the two lead to opposite financial outcomes. Real discipline means resisting unnecessary upgrades, not defaulting to the lowest price tag. For instance, buying two pairs of flimsy discounted boots every year drained more cash over three years than maintaining one durable pair of resolable leather boots—just as keeping my dependable four-year-old smartphone instead of chasing annual status models preserved capital for investments that actually compound.',
    },
    {
      author: 'Marcus',
      date: 'January 13, 2026',
      content:
        'Thrift carries distinct meanings depending on whom you ask. To me, it begins with refusing to discard items that can still be salvaged, mended, or repurposed into something useful. Over the past twelve months, however, I pushed that principle to a threshold my friends consider radical: apart from essential food, utilities, and healthcare, I have not purchased any new manufactured goods at all.',
    },
  ],
};

export const GROUP_1_QUESTIONS: QuestionItem[] = [
  {
    number: 1,
    groupId: 'group-1',
    type: 'single-choice',
    competency: 'Critical Reading & Inference',
    stem: 'Which contributor explicitly reports adopting a strict low-consumption threshold by abstaining from purchasing new non-essential manufactured items?',
    options: [
      { key: 'A', text: 'Clara' },
      { key: 'B', text: 'Nadia' },
      { key: 'C', text: 'Gavin' },
      { key: 'D', text: 'Elena' },
      { key: 'E', text: 'Marcus' },
    ],
    correctAnswer: 'E',
    irtA: 1.05,
    irtB: -0.95,
    formalExplanation: {
      stimulusAnalysis:
        'Stimulus berbentuk tabel forum diskusi yang memuat pertanyaan pemantik dari Arthur tentang kebiasaan low-consumption yang benar-benar mengubah kondisi keuangan, diikuti lima tanggapan dengan sudut pandang yang berbeda.',
      keyInformation:
        'Pada baris Marcus (January 13, 2026), terdapat pernyataan eksplisit: "apart from essential food, utilities, and healthcare, I have not purchased any new manufactured goods at all."',
      questionIntent:
        'Soal meminta peserta mengidentifikasi secara akurat kontributor yang secara tersurat (explicitly) menerapkan batas konsumsi ekstrem dengan tidak membeli barang manufaktur baru non-esensial.',
      logicalLink:
        'Frasa "new non-essential manufactured items" dalam pertanyaan merupakan parafrasa langsung dari "new manufactured goods" di luar "essential food, utilities, and healthcare" pada unggahan Marcus.',
      optionEvaluations: {
        A: 'Salah. Clara menyarankan meal prep, menyeduh kopi sendiri, audit langganan, serta perbaikan mandiri sebelum mengganti alat rusak—bukan berhenti membeli seluruh barang manufaktur baru.',
        B: 'Salah. Nadia menerapkan jeda 48 jam dan dua pertanyaan reflektif untuk menekan pembelian impulsif, bukan melarang seluruh pembelian barang baru non-esensial.',
        C: 'Salah. Gavin justru mencibir kebijakan inflasi dan orang yang gagal menabung pensiun tanpa menyebutkan kebiasaan tidak membeli barang.',
        D: 'Salah. Elena tetap membeli barang berkualitas tinggi seperti sepatu kulit tahan lama dan menahan upgrade ponsel, tetapi tidak menghentikan pembelian semua barang manufaktur baru.',
        E: 'Benar. Marcus secara eksplisit menyatakan bahwa selama 12 bulan terakhir ia tidak membeli barang manufaktur baru sama sekali di luar makanan pokok, utilitas, dan kesehatan.',
      },
      conclusion: 'Kontributor yang memenuhi pernyataan tersebut secara eksplisit adalah Marcus (E).',
    },
    fastExplanation: {
      skimmingStrategy: 'Lakukan scanning cepat untuk mencari angka ekstrem atau negasi mutlak seperti "not purchased" atau "at all".',
      keywords: ['explicitly', 'abstaining', 'new non-essential manufactured items'],
      targetSection: 'Baris terakhir tabel (Marcus — January 13, 2026), kalimat penutup.',
      eliminationTip: 'Eliminasi Clara (tips harian), Nadia (jeda 48 jam), Gavin (keluhan pensiun), dan Elena (beli barang awet). Hanya tersisa Marcus.',
      efficientPath: 'Cocokkan "abstaining from purchasing" langsung ke "have not purchased any ... at all" pada postingan Marcus.',
      snbtTip: 'Pada soal forum berbentuk tabel, istilah di soal hampir selalu diparafrasa dari kata ekstrem seperti "never", "all", atau "not ... at all".',
    },
  },
  {
    number: 2,
    groupId: 'group-1',
    type: 'single-choice',
    competency: 'Vocabulary & Restatement',
    stem: 'The word “thrift” in Marcus’s post is closest in meaning to ____.',
    stemItalic: 'thrift',
    options: [
      { key: 'A', text: 'humility' },
      { key: 'B', text: 'minimalism' },
      { key: 'C', text: 'frugality' },
      { key: 'D', text: 'austerity' },
      { key: 'E', text: 'stinginess' },
    ],
    correctAnswer: 'C',
    irtA: 1.42,
    irtB: 0.45,
    formalExplanation: {
      stimulusAnalysis:
        'Dalam postingan Marcus, kata "thrift" muncul sebagai topik utama yang diperkenalkan ulang dari pertanyaan Arthur tentang "deliberate low-consumption habits" serta disandingkan dengan tindakan memperbaiki, memanfaatkan ulang, dan menghindari pemborosan.',
      keyInformation:
        '"Thrift carries distinct meanings depending on whom you ask. To me, it begins with refusing to discard items that can still be salvaged, mended, or repurposed into something useful."',
      questionIntent:
        'Menguji pemahaman makna leksikal berbasis konteks (vocabulary in context), termasuk kemampuan membedakan sinonim tepat dari distraktor berkonotasi dekat.',
      logicalLink:
        '"Thrift" merujuk pada praktik pengelolaan uang dan sumber daya secara hemat, bijak, dan tidak boros. Padanan semantik yang paling presisi dalam bahasa Inggris akademis adalah "frugality".',
      optionEvaluations: {
        A: 'Salah. "Humility" berarti kerendahan hati (sikap moral sosial), tidak berkaitan dengan penghematan konsumsi.',
        B: 'Salah. "Minimalism" berfokus pada pengurangan jumlah kepemilikan atau kesederhanaan estetika ruang hidup, bukan secara spesifik prinsip hemat sumber daya keuangan.',
        C: 'Benar. "Frugality" adalah sinonim langsung dan netral-positif dari "thrift" yang menekankan kebijaksanaan mengelola sumber daya dan menghindari pemborosan.',
        D: 'Salah. "Austerity" berkonotasi pengetatan berat/keras (sering kali dalam konteks kebijakan ekonomi pemerintah atau penghematan terpaksa tanpa kenyamanan), terlalu sempit dan keras dibanding definisi umum Marcus di kalimat pembuka.',
        E: 'Salah. "Stinginess" bermakna kikir atau pelit (konotasi negatif), yang justru bertentangan dengan konteks positif memperbaiki dan memanfaatkan ulang barang.',
      },
      conclusion: 'Makna terdekat dan paling presisi untuk "thrift" dalam konteks tersebut adalah "frugality" (C).',
    },
    fastExplanation: {
      skimmingStrategy: 'Baca satu kalimat sebelum dan satu kalimat sesudah kata target untuk menangkap nuansa makna (positif/negatif/umum/khusus).',
      keywords: ['thrift', 'salvaged, mended, or repurposed', 'distinct meanings'],
      targetSection: 'Baris Marcus, kalimat pertama dan kedua.',
      eliminationTip: 'Coret "stinginess" (bermakna negatif) dan "humility" (beda medan makna). Bandingkan frugality vs austerity vs minimalism: hanya "frugality" yang identik dengan pengelolaan hemat.',
      efficientPath: 'Thrift = kebiasaan hemat & cermat memakai sumber daya = Frugality.',
      snbtTip: 'Hati-hati pada distraktor yang tampak "mirip" di level terjemahan Indonesia (hemat vs pelit vs ketat) — selalu uji konotasi dan kolokasi akademisnya.',
    },
  },
  {
    number: 3,
    groupId: 'group-1',
    type: 'single-choice',
    competency: 'Evidence & Argument Evaluation',
    stem: 'Which participant posted the response that is least directly relevant to Arthur’s opening question?',
    options: [
      { key: 'A', text: 'Clara' },
      { key: 'B', text: 'Nadia' },
      { key: 'C', text: 'Gavin' },
      { key: 'D', text: 'Elena' },
      { key: 'E', text: 'Marcus' },
    ],
    correctAnswer: 'C',
    irtA: 1.18,
    irtB: -0.55,
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan pemantik Arthur bersifat sangat spesifik: ia meminta contoh "deliberate low-consumption habits" yang berdampak nyata bagi keuangan pribadi.',
      keyInformation:
        'Gavin menulis: "Stop wasting energy debating daily habits and simply accept that old age punishes anyone who lacks a serious retirement cushion." Ia juga mengalihkan fokus ke pensiun publik dan kebijakan inflasi.',
      questionIntent:
        'Menguji kemampuan mengevaluasi relevansi argumen terhadap topik diskusi utama.',
      logicalLink:
        'Keempat peserta lain langsung menjawab dengan prinsip atau tindakan konkret pengendalian konsumsi. Hanya Gavin yang secara terbuka meremehkan diskusi kebiasaan harian dan mengganti topik menjadi kritik politik serta kecemasan pensiun.',
      optionEvaluations: {
        A: 'Salah. Clara memberikan tiga strategi langsung (memasak/kopi rumahan, audit langganan, perbaikan mandiri).',
        B: 'Salah. Nadia menyajikan teknik psikologis praktis (aturan tunda 48 jam) untuk mengendalikan konsumsi.',
        C: 'Benar. Gavin secara eksplisit menolak membahas kebiasaan harian dan tidak menawarkan satu pun strategi low-consumption.',
        D: 'Salah. Elena mengklarifikasi prinsip hemat berbasis nilai guna disertai bukti konkret pengeluaran sepatu dan ponsel.',
        E: 'Salah. Marcus menguraikan definisi dan penerapan nyata penghematan radikal melalui penggunaan ulang barang.',
      },
      conclusion: 'Tanggapan yang paling tidak relevan terhadap pertanyaan Arthur adalah milik Gavin (C).',
    },
    fastExplanation: {
      skimmingStrategy: 'Pegang inti pertanyaan pembuka Arthur: "kebiasaan rendah konsumsi". Cari baris yang justru keluar jalur atau tidak memberi solusi.',
      keywords: ['least directly relevant', 'Arthur’s opening question'],
      targetSection: 'Baris Arthur dibandingkan langsung dengan baris Gavin (February 2, 2026).',
      eliminationTip: 'Cek apakah ada kata aksi hemat pada tiap penulis. Clara/Nadia/Elena/Marcus punya aksi nyata; Gavin menyuruh "Stop wasting energy debating daily habits".',
      efficientPath: 'Tanda penolakan topik ("Stop wasting energy debating...") adalah sinyal paling jelas jawaban yang melenceng.',
      snbtTip: 'Pertanyaan relevansi selalu menuntut perbandingan antara claim utama thread starter dan kesimpulan tiap penjawab.',
    },
  },
  {
    number: 4,
    groupId: 'group-1',
    type: 'single-choice',
    competency: 'Evidence & Argument Evaluation',
    stem: 'Who explicitly refutes the assumption that being frugal is synonymous with being cheap by providing concrete supporting evidence?',
    options: [
      { key: 'A', text: 'Clara' },
      { key: 'B', text: 'Nadia' },
      { key: 'C', text: 'Gavin' },
      { key: 'D', text: 'Elena' },
      { key: 'E', text: 'Marcus' },
    ],
    correctAnswer: 'D',
    irtA: 1.55,
    irtB: 0.25,
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan ini menuntut dua syarat sekaligus: (1) menyanggah anggapan bahwa hemat sama dengan pelit/murahan ("cheap"), dan (2) menyertakan bukti pendukung konkret ("concrete supporting evidence").',
      keyInformation:
        'Elena menulis: "Popular threads frequently confuse intentional thrift with being cheap, yet the two lead to opposite financial outcomes... For instance, buying two pairs of flimsy discounted boots every year drained more cash over three years than maintaining one durable pair of resolable leather boots—just as keeping my dependable four-year-old smartphone..."',
      questionIntent:
        'Menguji kemampuan mengidentifikasi klaim sanggahan (counterclaim) yang didukung oleh bukti empiris/kasus nyata.',
      logicalLink:
        'Elena tidak hanya mengemukakan opini teoretis bahwa thrift berbeda dengan cheapness, tetapi menguatkannya dengan penanda bukti "For instance" serta perbandingan biaya jangka panjang (sepatu boot diskon vs sepatu kulit awet; ponsel empat tahun).',
      optionEvaluations: {
        A: 'Salah. Clara memang memberi contoh praktis (perbaikan kabel/katup), tetapi tidak sedang membantah penyamaan "frugal" dan "cheap".',
        B: 'Salah. Nadia membahas pengendalian impuls menggunakan pertanyaan internal, tidak menyanggah stereotip cheapness dengan bukti perbandingan.',
        C: 'Salah. Gavin tidak membahas perbedaan hemat dan murah sama sekali.',
        D: 'Benar. Elena memenuhi kedua syarat: membantah anggapan keliru ("confuse intentional thrift with being cheap") dan menyodorkan dua bukti konkret.',
        E: 'Salah. Marcus mendefinisikan ulang arti thrift secara personal, namun tidak berargumen menyanggah anggapan cheapness dengan perbandingan bukti finansial.',
      },
      conclusion: 'Peserta yang membantah anggapan tersebut disertai bukti konkret adalah Elena (D).',
    },
    fastExplanation: {
      skimmingStrategy: 'Cari dua jangkar teks sekaligus: kata "cheap" dan penanda contoh "for instance / for example".',
      keywords: ['refutes', 'synonymous with being cheap', 'concrete supporting evidence'],
      targetSection: 'Baris Elena (January 19, 2026), seluruh paragraf.',
      eliminationTip: 'Hanya satu penulis di seluruh tabel yang secara eksplisit menulis kata "cheap" lalu memberikan bukti perbandingan "boots" dan "smartphone".',
      efficientPath: 'Temukan "confuse intentional thrift with being cheap" -> konfirmasi adanya "For instance" -> pilih Elena.',
      snbtTip: 'Untuk soal multi-syarat ("refutes X BY providing Y"), pastikan jawaban memenuhi KEDUA klausa, bukan hanya salah satunya.',
    },
  },
  {
    number: 5,
    groupId: 'group-1',
    type: 'single-choice',
    competency: 'Main Idea & Purpose',
    stem: 'What is the predominant tone of the forum thread regarding practical low-consumption habits?',
    options: [
      { key: 'A', text: 'Constructive and supportive' },
      { key: 'B', text: 'Nostalgic and sentimental' },
      { key: 'C', text: 'Apathetic and indifferent' },
      { key: 'D', text: 'Sarcastic and condescending' },
      { key: 'E', text: 'Complacent and self-congratulatory' },
    ],
    correctAnswer: 'A',
    irtA: 1.48,
    irtB: 0.72,
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan menanyakan nada dominan ("predominant tone") dari keseluruhan utas forum terkait topik "practical low-consumption habits", bukan nada dari satu postingan menyimpang.',
      keyInformation:
        'Mayoritas penjawab (4 dari 5 responden: Clara, Nadia, Elena, Marcus) secara tulus berbagi metode yang terukur, reflektif, dan saling melengkapi untuk membantu peserta lain. Misalnya Clara: "I appreciate reading what has worked reliably for everyone else."',
      questionIntent:
        'Menguji kemampuan menilai sikap kolektif teks multi-suara tanpa terjebak oleh satu suara anomali (Gavin).',
      logicalLink:
        'Walaupun Gavin terdengar sinis dan merendahkan, pertanyaan secara tegas meminta "predominant tone" mengenai kebiasaan praktis low-consumption. Karena 4 dari 5 balasan bersifat membangun, reflektif, dan membantu, nada dominannya adalah "constructive and supportive".',
      optionEvaluations: {
        A: 'Benar. Empat kontributor aktif memberikan saran terstruktur, saling menghargai perspektif, dan menyajikan contoh yang membangun untuk diterapkan pembaca.',
        B: 'Salah. Tidak ada ungkapan rindu masa lalu atau emosi sentimental pada utas tersebut.',
        C: 'Salah. Para kontributor justru sangat peduli dan terlibat aktif menjelaskan metode serta dampaknya.',
        D: 'Salah. Nada sarkastik dan merendahkan hanya muncul pada satu balasan menyimpang (Gavin), sehingga bukan merupakan nada dominan keseluruhan utas.',
        E: 'Salah. Para kontributor tidak berpuas diri atau menyombongkan keberhasilan; Clara bahkan masih terbuka membaca pengalaman orang lain.',
      },
      conclusion: 'Nada dominan utas forum tersebut bersifat konstruktif dan mendukung (A).',
    },
    fastExplanation: {
      skimmingStrategy: 'Hitung orientasi mayoritas: 4 postingan memberi solusi positif, hanya 1 postingan bernada kesal.',
      keywords: ['predominant tone', 'forum thread', 'practical low-consumption habits'],
      targetSection: 'Perbandingan keseluruhan baris Clara, Nadia, Elena, dan Marcus terhadap Gavin.',
      eliminationTip: 'Distraktor "Sarcastic and condescending" adalah jebakan klasik karena hanya mewakili Gavin (1/5 suara), bukan keseluruhan thread.',
      efficientPath: 'Mayoritas (4 dari 5) berbagi tips praktis dengan saling menghargai → Constructive and supportive.',
      snbtTip: 'Pada soal tone teks multi-penulis, selalu bedakan "minority outlier tone" (jebakan) dari "predominant thread tone".',
    },
  },
];
