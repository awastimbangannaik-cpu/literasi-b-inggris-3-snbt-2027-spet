import type { QuestionItem, StimulusGroup } from '../types/exam';

export const GROUP_3_STIMULUS: StimulusGroup = {
  id: 'group-3',
  slideNumber: 3,
  title: 'Stimulus 3 · Teks Analitis Berpasangan',
  subtitle: 'Kelompok Soal 13–20 · Text 1 & Text 2 (Periklanan Digital & Perilaku Konsumen)',
  type: 'paired-texts',
  questionRange: [13, 20],
  sourceNote: 'Diadaptasi dan direkonstruksi ke tingkat HOTS dari struktur pasangan teks periklanan media sosial pada naskah sumber.',
  passages: [
    {
      label: 'Text 1',
      subtitle: 'Precision Targeting and Strategic Platform Alignment',
      paragraphs: [
        {
          number: 1,
          text: 'Social media advertising represents a specialized branch of digital marketing that deploys interactive platforms—such as Instagram, TikTok, and LinkedIn—to circulate promotional content rapidly to clearly segmented audiences, cultivate direct dialogue with consumers, and strengthen measurable campaign momentum.',
        },
        {
          number: 2,
          text: 'By integrating diverse behavioral and first-party data streams, marketers can hyper-target specific cohorts and tailor creative messages around demographic traits, browsing trajectories, and prior purchase signals. Such interactive ecosystems routinely generate richer two-way engagement than passive display channels. Moreover, social campaigns frequently prove cost-effective, delivering substantial potential for favorable return on investment relative to legacy media buys.',
        },
        {
          number: 3,
          text: 'For firms seeking rapid entry into emerging market segments, sustained presence in social advertising has become virtually indispensable. An expanding roster of category-leading global brands allocates significant budgets to these channels to capture prospective buyers ahead of rivals. Remaining competitive therefore requires mastering both how algorithmic ad auctions distribute attention and how paid placements reinforce broader brand equity.',
        },
        {
          number: 4,
          text: 'Because platform algorithms and content consumption habits evolve continuously, no single universal blueprint guarantees advertising performance. Strategists must align each campaign format—whether short-form demonstrations, creator collaborations, or carousel explainers—with the distinctive norms of the platform where their audience gathers.',
        },
        {
          number: 5,
          text: 'When evaluating media allocation choices, organizations should recognize that every social network attracts a subtly different audience mindset. Winning teams audit which platforms consistently drive meaningful conversions, prioritize resources toward high-performing channels, and structure posts interactively so that advertisements invite response rather than passive scrolling.',
        },
      ],
    },
    {
      label: 'Text 2',
      subtitle: 'Navigating Ad Saturation and Informed Consumer Discovery',
      paragraphs: [
        {
          number: 1,
          text: 'Just how persuasive are paid placements on social feeds today? Social media constitutes merely one option among a fragmented mix of outreach channels—alongside broadcast television, print publications, podcasts, out-of-home displays, and unconventional guerrilla campaigns—though it often carries a lower entry cost. Recent industry survey data reveal that roughly 24% of surveyed users report a tendency to purchase affordably priced brands discovered through advertised posts.',
        },
        {
          number: 2,
          text: 'Evidently, paid ads are far from the sole pathway through which audiences encounter brands. Yet executing social campaigns thoughtfully remains decisive because consumer attention is more thinly distributed than in earlier media eras. Nevertheless, with paid promotions relentlessly saturating user feeds, distinctiveness alone determines which messages survive the scroll.',
          quotePhrase:
            'Nevertheless, with paid promotions relentlessly saturating user feeds, distinctiveness alone determines which messages survive the scroll.',
        },
        {
          number: 3,
          text: 'Optimizing a brand’s social presence to inspire trust and sustained interaction therefore demands a clear reading of user intent. According to the latest global digital consumer report, 29% of social media users turn to social networks primarily to investigate and evaluate specific products before purchasing, while Gen Z and millennials together represent 67% of active users worldwide—an expected share given their heavy daily adoption. Notably, unlike older cohorts who linger across fewer channels, Gen Z users often split shorter sessions averaging under three hours per day across multiple fast-moving platforms. Effective advertisers respond by keeping three priorities in view: matching creative formats to intended audiences, stripping unnecessary friction from discovery pathways, and using social content to inform rather than merely interrupt.',
        },
      ],
    },
  ],
};

export const GROUP_3_QUESTIONS: QuestionItem[] = [
  {
    number: 13,
    groupId: 'group-3',
    type: 'single-choice',
    competency: 'Vocabulary & Restatement',
    stem: 'The phrase “cost-effective” in Text 1 Paragraph 2 is closest in meaning to ____.',
    stemItalic: 'cost-effective',
    options: [
      { key: 'A', text: 'economic' },
      { key: 'B', text: 'economical' },
      { key: 'C', text: 'economics' },
      { key: 'D', text: 'economist' },
      { key: 'E', text: 'economically' },
    ],
    correctAnswer: 'B',
    irtA: 1.58,
    irtB: 0.92,
    formalExplanation: {
      stimulusAnalysis:
        'Pada Text 1 Paragraf 2, kata sifat "cost-effective" menerangkan "social campaigns" dan segera diikuti keterangan "delivering substantial potential for favorable return on investment relative to legacy media buys".',
      keyInformation:
        '"Moreover, social campaigns frequently prove cost-effective, delivering substantial potential for favorable return on investment relative to legacy media buys."',
      questionIntent:
        'Menguji ketelitian kelas kata (part of speech) sekaligus nuansa makna keluarga kata ekonomi dalam bahasa Inggris akademis.',
      logicalLink:
        '"Cost-effective" berfungsi sebagai adjective yang berarti hemat biaya dan memberikan nilai hasil tinggi sebanding pengeluaran. Padanan sifat yang paling tepat adalah "economical".',
      optionEvaluations: {
        A: 'Salah. "Economic" adalah adjective yang berkaitan dengan sistem/bidang perekonomian secara umum (misalnya "economic policy"), bukan hemat biaya.',
        B: 'Benar. "Economical" adalah adjective yang secara tepat bermakna efisien secara biaya dan memberi hasil sepadan tanpa pemborosan.',
        C: 'Salah. "Economics" adalah noun (ilmu ekonomi), tidak sesuai secara sintaktis maupun semantis sebagai pengganti "cost-effective".',
        D: 'Salah. "Economist" adalah noun yang merujuk kepada orang (ahli ekonomi).',
        E: 'Salah. "Economically" adalah adverb (kata keterangan), padahal setelah linking verb "prove" dibutuhkan adjective.',
      },
      conclusion: 'Padanan kata yang paling akurat secara makna dan kelas kata adalah "economical" (B).',
    },
    fastExplanation: {
      skimmingStrategy: 'Cek dua filter cepat: (1) kelas kata setelah "prove" wajib adjective; (2) arti "memberi hasil baik dibanding biaya" = hemat.',
      keywords: ['cost-effective', 'prove', 'favorable return on investment'],
      targetSection: 'Text 1, Paragraf 2, kalimat terakhir.',
      eliminationTip: 'Coret noun/adverb (economics, economist, economically). Antara economic vs economical: ingat, "economic" = bidang ekonomi, "economical" = hemat/efisien biaya.',
      efficientPath: 'Cost-effective = hemat & menguntungkan = economical.',
      snbtTip: 'Pasangan "economic" vs "economical" adalah jebakan klasik SNBT dan TOEFL — hafalkan contoh: economic crisis vs economical car.',
    },
  },
  {
    number: 14,
    groupId: 'group-3',
    type: 'single-choice',
    competency: 'Critical Reading & Inference',
    stem: 'According to Text 2 Paragraph 3, nearly three in ten social media users worldwide primarily rely on social platforms to ____.',
    options: [
      { key: 'A', text: 'outspend older demographic groups on luxury labels' },
      { key: 'B', text: 'research and assess specific products prior to buying' },
      { key: 'C', text: 'replace broadcast television as a news-gathering utility' },
      { key: 'D', text: 'launch independent guerrilla advertising campaigns' },
      { key: 'E', text: 'spend more than three hours daily comparing subscription tiers' },
    ],
    correctAnswer: 'B',
    irtA: 1.28,
    irtB: -0.05,
    formalExplanation: {
      stimulusAnalysis:
        'Soal merujuk spesifik ke statistik di Text 2 Paragraf 3 dan menguji pemahaman angka proporsi ("nearly three in ten" ≈ 29%).',
      keyInformation:
        '"According to the latest global digital consumer report, 29% of social media users turn to social networks primarily to investigate and evaluate specific products before purchasing..."',
      questionIntent:
        'Menguji kemampuan mengonversi ungkapan numerik ("nearly three in ten" = hampir 30%) lalu memadankan parafrasa akurat.',
      logicalLink:
        '"29%" setara dengan "nearly three in ten", dan "investigate and evaluate specific products before purchasing" diparafrasakan secara presisi menjadi "research and assess specific products prior to buying".',
      optionEvaluations: {
        A: 'Salah. Tidak ada data yang menyebut belanja merek mewah mengalahkan kelompok usia lebih tua; teks justru menyinggung "affordably priced brands" di Paragraf 1.',
        B: 'Benar. Memparafrasakan secara tepat temuan 29% pengguna global yang meriset dan menilai produk sebelum membeli.',
        C: 'Salah. Televisi disebut di Paragraf 1 sebagai salah satu kanal iklan lain, bukan digantikan sebagai sumber berita di Paragraf 3.',
        D: 'Salah. Kampanye gerilya disebut di Paragraf 1 sebagai opsi pemasaran bagi brand, bukan aktivitas utama pengguna umum.',
        E: 'Salah. Teks menyebut Gen Z rata-rata menghabiskan KURANG dari 3 jam ("under three hours"), bukan lebih dari 3 jam membandingkan langganan.',
      },
      conclusion: 'Tujuan utama kelompok 29% pengguna tersebut adalah meriset dan mengevaluasi produk sebelum membeli (B).',
    },
    fastExplanation: {
      skimmingStrategy: 'Konversi cepat "nearly three in ten" = hampir 30%, lalu cari angka terdekat (29%) di Paragraf 3 Text 2.',
      keywords: ['nearly three in ten', 'Text 2 Paragraph 3', '29%'],
      targetSection: 'Text 2, Paragraf 3, kalimat kedua.',
      eliminationTip: 'Coret A (merek mewah tak disebut), C (televisi ada di P1), D (gerilya ada di P1), dan E (membalik "under" jadi "more than").',
      efficientPath: '29% → "investigate and evaluate specific products before purchasing" → opsi B.',
      snbtTip: 'SNBT sering menyamarkan angka persen (29%) menjadi pecahan bahasa ("nearly three in ten") agar pencarian kata kunci mentah gagal.',
    },
  },
  {
    number: 15,
    groupId: 'group-3',
    type: 'single-choice',
    competency: 'Main Idea & Purpose',
    stem: 'Which of the following statements best expresses the central thesis of Text 1?',
    options: [
      {
        key: 'A',
        text: 'Social media advertising achieves peak effectiveness only when businesses ignore demographic differences and publish identical promotions everywhere.',
      },
      {
        key: 'B',
        text: 'Because algorithmic platforms and audiences vary widely, social media advertising becomes most effective when strategically matched to each channel and target audience.',
      },
      {
        key: 'C',
        text: 'Legacy media channels have become completely obsolete since leading brands shifted all promotional spending exclusively to social networks.',
      },
      {
        key: 'D',
        text: 'Minimizing two-way conversation with consumers is the safest strategy for maximizing return on investment on social platforms.',
      },
      {
        key: 'E',
        text: 'Global corporations rely on social media strictly to make advertising campaigns more expensive than traditional print ads.',
      },
    ],
    correctAnswer: 'B',
    irtA: 1.56,
    irtB: 0.38,
    formalExplanation: {
      stimulusAnalysis:
        'Text 1 terdiri atas lima paragraf: (P1) definisi dan fungsi, (P2) keunggulan targeting & cost-effectiveness, (P3) pentingnya daya saing pasar baru, (P4) ketiadaan rumus tunggal akibat evolusi platform, dan (P5) penyesuaian platform terhadap karakteristik audiens.',
      keyInformation:
        'P4: "Strategists must align each campaign format... with the distinctive norms of the platform where their audience gathers." P5: "recognize that every social network attracts a subtly different audience mindset... prioritize resources toward high-performing channels."',
      questionIntent:
        'Menguji kemampuan merumuskan gagasan utama komprehensif (central thesis) yang menaungi seluruh paragraf tanpa distorsi ekstrem.',
      logicalLink:
        'Seluruh uraian Text 1 bermuara pada tesis utama bahwa efektivitas iklan media sosial sangat bergantung pada keselarasan strategi, format iklan, serta pemilihan kanal dengan karakteristik audiens masing-masing.',
      optionEvaluations: {
        A: 'Salah. Bertentangan langsung dengan P2 (hyper-target demographics) dan P4–P5 (menyesuaikan tiap platform).',
        B: 'Benar. Merangkum secara akurat benang merah keunggulan sekaligus prasyarat strategis dari P1 hingga P5.',
        C: 'Salah. Teks tidak pernah menyatakan media tradisional "completely obsolete" atau seluruh anggaran dialihkan 100%.',
        D: 'Salah. Teks justru menekankan "cultivate direct dialogue" (P1), "two-way engagement" (P2), dan "invite response" (P5).',
        E: 'Salah. P2 justru menyatakan kampanye media sosial bersifat "cost-effective" dibandingkan pembelian media lama.',
      },
      conclusion: 'Gagasan utama paling tepat dari Text 1 adalah pilihan B.',
    },
    fastExplanation: {
      skimmingStrategy: 'Baca kalimat pertama P1 lalu simpulkan arah klimaks di P4–P5 sebagai tesis utama.',
      keywords: ['central thesis', 'Text 1', 'distinctive norms', 'different audience mindset'],
      targetSection: 'Text 1, Paragraf 1 (pembuka) serta Paragraf 4–5 (kesimpulan strategis).',
      eliminationTip: 'Eliminasi kata absolut atau terbalik: "ignore demographic", "completely obsolete", "minimizing conversation", "more expensive".',
      efficientPath: 'Hanya opsi B yang moderat, mencakup variasi platform + kesesuaian audiens, dan akurat bagi seluruh paragraf.',
      snbtTip: 'Central thesis selalu merupakan payung yang benar untuk seluruh paragraf — bukan fakta sempit atau klaim ekstrem.',
    },
  },
  {
    number: 16,
    groupId: 'group-3',
    type: 'single-choice',
    competency: 'Evidence & Argument Evaluation',
    stem: 'Which quotation from the passages most clearly illustrates the author’s strong endorsement of adopting social media advertising?',
    options: [
      {
        key: 'A',
        text: '“Social media constitutes merely one option among a fragmented mix of outreach channels.”',
      },
      {
        key: 'B',
        text: '“For firms seeking rapid entry into emerging market segments, sustained presence in social advertising has become virtually indispensable.”',
      },
      {
        key: 'C',
        text: '“Evidently, paid ads are far from the sole pathway through which audiences encounter brands.”',
      },
      {
        key: 'D',
        text: '“Gen Z users often split shorter sessions averaging under three hours per day across multiple fast-moving platforms.”',
      },
      {
        key: 'E',
        text: '“No single universal blueprint guarantees advertising performance.”',
      },
    ],
    correctAnswer: 'B',
    irtA: 1.44,
    irtB: 0.15,
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan mencari kutipan teks yang secara eksplisit menunjukkan sikap dukungan kuat penulis ("strong endorsement") terhadap penggunaan iklan media sosial.',
      keyInformation:
        'Text 1 Paragraf 3 kalimat pertama: "For firms seeking rapid entry into emerging market segments, sustained presence in social advertising has become virtually indispensable."',
      questionIntent:
        'Menguji kepekaan terhadap pilihan kata evaluatif/sikap penulis (author’s attitude & stance markers) versus kalimat netral atau membatasi.',
      logicalLink:
        'Frasa bernilai tinggi "virtually indispensable" (nyaris tak tergantikan/sangat wajib) dan "rapid entry into emerging market segments" secara tegas memperlihatkan dukungan kuat penulis.',
      optionEvaluations: {
        A: 'Salah. Nada kalimat ini membatasi/deskriptif netral ("merely one option").',
        B: 'Benar. Kata "virtually indispensable" jelas menunjukkan penegasan positif dan dukungan kuat terhadap iklan media sosial.',
        C: 'Salah. Kalimat ini justru mengakui keterbatasan peran iklan berbayar ("far from the sole pathway").',
        D: 'Salah. Ini adalah laporan data demografis netral tentang durasi pemakaian platform oleh Gen Z.',
        E: 'Salah. Ini merupakan peringatan strategis yang netral bahwa tidak ada satu cetak biru universal.',
      },
      conclusion: 'Kutipan yang paling jelas menunjukkan dukungan kuat penulis adalah pilihan B.',
    },
    fastExplanation: {
      skimmingStrategy: 'Nilai "muatan emosi/penilaian" di setiap kutipan: apakah membatasi (merely, far from), netral (data), atau mendukung kuat (indispensable)?',
      keywords: ['strong endorsement', 'virtually indispensable'],
      targetSection: 'Text 1, Paragraf 3, kalimat pertama.',
      eliminationTip: 'A & C bernada meredam ("merely", "far from"); D fakta netral; E peringatan umum. Hanya B yang jelas mendukung kuat.',
      efficientPath: '"virtually indispensable" = sinyal sikap pro paling tegas.',
      snbtTip: 'Deteksi sikap penulis lewat kata sifat/adverb bernilai tinggi: indispensable, crucial, compelling vs merely, arguably, flawed.',
    },
  },
  {
    number: 17,
    groupId: 'group-3',
    type: 'single-choice',
    competency: 'Intertextual Synthesis',
    stem: 'Synthesizing both Text 1 and Text 2, which conclusion is most soundly supported by the combined evidence?',
    options: [
      {
        key: 'A',
        text: 'Brands should abandon social advertising entirely because saturated feeds prevent any promotional content from being noticed.',
      },
      {
        key: 'B',
        text: 'Effective social media advertising combines cost-efficient targeting with distinctive, informative content tailored to how key digital cohorts actually use platforms.',
      },
      {
        key: 'C',
        text: 'Millennials and Gen Z systematically reject social platforms when evaluating products and instead rely exclusively on print newspapers.',
      },
      {
        key: 'D',
        text: 'Paid social advertising guarantees high returns automatically regardless of creative quality or platform selection.',
      },
      {
        key: 'E',
        text: 'Older consumers drive two-thirds of global social media usage and show stronger responsiveness to intrusive pop-up ads.',
      },
    ],
    correctAnswer: 'B',
    irtA: 1.74,
    irtB: 1.12,
    formalExplanation: {
      stimulusAnalysis:
        'Sintesis kedua teks memerlukan penggabungan argumen utama Text 1 (targeting data, efisiensi biaya, keselarasan platform) dengan realitas pasar di Text 2 (saturasi iklan, pentingnya tampil menonjol, perilaku riset produk & peran informasi).',
      keyInformation:
        'T1 P2–P5: cost-effective, hyper-targeting, alignment with platform norms. T2 P2–P3: distinctiveness determines survival, 67% pengguna adalah Gen Z & milenial, 29% meriset produk, fokus pada konten informatif tanpa friksi.',
      questionIntent:
        'Menguji penalaran integratif tingkat tinggi untuk menarik kesimpulan yang paling kokoh dan adil bagi kedua teks secara bersamaan.',
      logicalLink:
        'Pilihan B menyatukan keunggulan biaya & penargetan (Text 1) dengan kebutuhan kreativitas pembeda, nilai informatif, serta kesesuaian perilaku kohort digital (Text 2).',
      optionEvaluations: {
        A: 'Salah. Kedua teks tetap menegaskan efektivitas dan peran strategis iklan sosial bila dieksekusi dengan tepat.',
        B: 'Benar. Secara utuh dan seimbang menggabungkan tesis kunci Text 1 dan Text 2 tanpa klaim berlebihan.',
        C: 'Salah. Bertentangan dengan data Text 2 P3 (Gen Z & milenial = 67% pengguna aktif global; 29% meriset produk lewat media sosial).',
        D: 'Salah. Membantah Text 1 P4 ("no single universal blueprint guarantees") dan Text 2 P2 ("distinctiveness alone determines").',
        E: 'Salah. Dua pertiga (67%) pengguna berasal dari Gen Z dan milenial, bukan konsumen usia tua.',
      },
      conclusion: 'Kesimpulan lintas teks yang paling didukung bukti adalah pilihan B.',
    },
    fastExplanation: {
      skimmingStrategy: 'Gabungkan "kata inti T1" + "kata inti T2": [cost-efficient targeting] + [distinctive, informative content tailored to users].',
      keywords: ['synthesizing both', 'most soundly supported', 'combined evidence'],
      targetSection: 'Text 1 (P2, P4–P5) dipadukan dengan Text 2 (P2–P3).',
      eliminationTip: 'Coret A (abandon), C (reject social platforms), D (guarantees automatically), dan E (older = 2/3, padahal kebalik).',
      efficientPath: 'Hanya opsi B yang tidak membantah satu pun fakta di kedua teks dan mengikat kedua perspektif dengan seimbang.',
      snbtTip: 'Kesimpulan sintesis SNBT yang benar hampir selalu menggunakan bahasa terukur dan menggabungkan syarat dari kedua teks.',
    },
  },
  {
    number: 18,
    groupId: 'group-3',
    type: 'single-choice',
    competency: 'Critical Reading & Inference',
    stem: 'According to Text 1, the primary aims of leveraging diverse behavioral and first-party data streams in advertising are to ____.',
    options: [
      { key: 'A', text: 'conceal promotional intent and lower post visibility' },
      { key: 'B', text: 'replace legacy corporate products with unrelated services' },
      { key: 'C', text: 'pinpoint intended audiences and deliver tailored creative messaging' },
      { key: 'D', text: 'standardize identical scripts across every competing network' },
      { key: 'E', text: 'inflate advertising expenses to discourage rival participation' },
    ],
    correctAnswer: 'C',
    irtA: 1.24,
    irtB: -0.28,
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan ini meminta tujuan spesifik pemanfaatan sumber data beragam ("diverse behavioral and first-party data streams") sebagaimana tertulis pada Text 1.',
      keyInformation:
        'Text 1 Paragraf 2 kalimat pertama: "By integrating diverse behavioral and first-party data streams, marketers can hyper-target specific cohorts and tailor creative messages around demographic traits, browsing trajectories, and prior purchase signals."',
      questionIntent:
        'Menguji pemahaman hubungan sebab-akibat/sarana-tujuan ("By doing X, marketers can Y") beserta ketepatan parafrasa.',
      logicalLink:
        '"Hyper-target specific cohorts" sepadan dengan "pinpoint intended audiences", dan "tailor creative messages" sepadan dengan "deliver tailored creative messaging".',
      optionEvaluations: {
        A: 'Salah. Tidak ada upaya menyembunyikan iklan atau menurunkan visibilitas; tujuannya justru meningkatkan interaksi.',
        B: 'Salah. Teks membahas penyesuaian pesan iklan, bukan mengganti produk inti perusahaan.',
        C: 'Benar. Memparafrasakan secara tepat kedua tujuan langsung integrasi data pada kalimat pertama Paragraf 2.',
        D: 'Salah. Bertentangan dengan P2 ("tailor") dan P4 (menyesuaikan format dengan norma tiap platform).',
        E: 'Salah. Bertentangan dengan sifat "cost-effective" yang ditekankan di akhir Paragraf 2.',
      },
      conclusion: 'Tujuan utama pemanfaatan sumber data tersebut adalah pilihan C.',
    },
    fastExplanation: {
      skimmingStrategy: 'Cari struktur "By integrating... data streams, marketers can..." di Text 1 P2.',
      keywords: ['diverse behavioral and first-party data streams', 'primary aims'],
      targetSection: 'Text 1, Paragraf 2, kalimat pertama.',
      eliminationTip: 'Eliminasi opsi bernada negatif/aneh (conceal, unrelated, inflate expenses) dan opsi bertolak belakang (identical scripts).',
      efficientPath: '"hyper-target + tailor creative messages" = "pinpoint intended audiences + deliver tailored creative messaging".',
      snbtTip: 'Pola kalimat "By [sarana], [subjek] can [tujuan]" adalah sinyal langsung untuk soal aim/purpose.',
    },
  },
  {
    number: 19,
    groupId: 'group-3',
    type: 'single-choice',
    competency: 'Vocabulary & Restatement',
    stem: 'Which option best restates the sentence “Nevertheless, with paid promotions relentlessly saturating user feeds, distinctiveness alone determines which messages survive the scroll” in Text 2 Paragraph 2?',
    options: [
      {
        key: 'A',
        text: 'Even though paid ads rarely appear in social feeds, ordinary promotions easily capture long-term consumer loyalty.',
      },
      {
        key: 'B',
        text: 'However, because user feeds are flooded with advertisements, only promotions that genuinely stand out manage to retain audience attention.',
      },
      {
        key: 'C',
        text: 'Consequently, increasing the sheer volume of repetitive ads is the surest way for brands to dominate crowded digital feeds.',
      },
      {
        key: 'D',
        text: 'Meanwhile, audiences intentionally eliminate their social feeds whenever they encounter distinctive promotional posts.',
      },
      {
        key: 'E',
        text: 'Although advertising saturation has already ended, brands still struggle to produce original messages for consumers.',
      },
    ],
    correctAnswer: 'B',
    irtA: 1.64,
    irtB: 0.96,
    formalExplanation: {
      stimulusAnalysis:
        'Soal restatement menuntut pelestarian TIGA elemen logis sekaligus: (1) konjungsi kontras ("Nevertheless"), (2) kondisi sebab ("paid promotions relentlessly saturating user feeds"), dan (3) akibat eksklusif ("distinctiveness alone determines which messages survive the scroll").',
      keyInformation:
        'Kalimat asli Text 2 P2: "Nevertheless, with paid promotions relentlessly saturating user feeds, distinctiveness alone determines which messages survive the scroll."',
      questionIntent:
        'Menguji kemampuan memparafrasakan struktur kalimat akademis padat tanpa menggeser relasi logika kontras maupun eksklusivitas klaim.',
      logicalLink:
        '"Nevertheless" → "However"; "relentlessly saturating user feeds" → "user feeds are flooded with advertisements"; "distinctiveness alone determines which messages survive the scroll" → "only promotions that genuinely stand out manage to retain audience attention".',
      optionEvaluations: {
        A: 'Salah. Membalikkan dua fakta sekaligus ("rarely appear" dan "ordinary promotions easily capture").',
        B: 'Benar. Mempertahankan penanda kontras, kondisi feed yang jenuh iklan, dan klaim eksklusif ("only") bahwa keunikanlah yang menahan perhatian.',
        C: 'Salah. Mengubah relasi kontras menjadi akibat keliru dan mempromosikan pengulangan volume, bukan keunikan.',
        D: 'Salah. Tidak ada pernyataan bahwa audiens menghapus feed akibat iklan yang unik.',
        E: 'Salah. Menyangkal fakta kejenuhan iklan ("saturation has already ended"), padahal kalimat asli menyatakan kejenuhan berlangsung terus-menerus ("relentlessly saturating").',
      },
      conclusion: 'Parafrasa yang paling setia secara logis dan semantis adalah pilihan B.',
    },
    fastExplanation: {
      skimmingStrategy: 'Pecah kalimat asli jadi 3 blok: [Nevertheless] + [feeds saturated] + [ONLY distinctiveness survives].',
      keywords: ['Nevertheless', 'relentlessly saturating', 'distinctiveness alone', 'survive the scroll'],
      targetSection: 'Text 2, Paragraf 2, kalimat terakhir.',
      eliminationTip: 'Cek konjungsi pembuka dan makna kata "alone" (= only). Coret A, C, D, dan E karena membalik kondisi saturasi atau makna eksklusifnya.',
      efficientPath: 'However + flooded with ads + only ... stand out = pilihan B.',
      snbtTip: 'Untuk soal restatement, uji 3 hal: konektor logika, positif/negatif kalimat, dan derajat eksklusivitas ("only / alone / merely").',
    },
  },
  {
    number: 20,
    groupId: 'group-3',
    type: 'single-choice',
    competency: 'Main Idea & Purpose',
    stem: 'What is the author’s overarching purpose in writing Text 2?',
    options: [
      {
        key: 'A',
        text: 'To catalogue step-by-step instructions for consumers to design their own viral advertisements',
      },
      {
        key: 'B',
        text: 'To dismiss digital platforms entirely in favor of returning to legacy print and broadcast media',
      },
      {
        key: 'C',
        text: 'To outline realistic conditions and audience insights that enable social media advertisements to perform effectively',
      },
      {
        key: 'D',
        text: 'To demonstrate how brands can deliberately maximize feed saturation to suppress consumer research',
      },
      {
        key: 'E',
        text: 'To prove statistically that social advertising influences only older generations outside Gen Z and millennials',
      },
    ],
    correctAnswer: 'C',
    irtA: 1.52,
    irtB: 0.64,
    formalExplanation: {
      stimulusAnalysis:
        'Struktur Text 2 bergerak dari pertanyaan evaluatif ("Just how persuasive..."), memaparkan fakta kejenuhan feed (P2), hingga menawarkan kerangka optimasi berbasis data perilaku audiens dengan tiga prioritas praktis (P3).',
      keyInformation:
        'P2: "executing social campaigns thoughtfully remains decisive". P3: "Optimizing a brand’s social presence... Effective advertisers respond by keeping three priorities in view: matching creative formats..., stripping unnecessary friction..., and using social content to inform rather than merely interrupt."',
      questionIntent:
        'Menguji kemampuan mengidentifikasi tujuan komunikasi menyeluruh penulis (overarching rhetorical purpose) dari alur teks analitis.',
      logicalLink:
        'Penulis tidak sekadar mempromosikan iklan media sosial secara membabi buta atau menolaknya, melainkan menjelaskan tantangan nyata dan tiga langkah berbasis wawasan audiens agar iklan benar-benar efektif.',
      optionEvaluations: {
        A: 'Salah. Sasaran pembaca teks adalah pengiklan/brand, bukan tutorial bagi konsumen membuat iklan viral sendiri.',
        B: 'Salah. Penulis tidak menyarankan meninggalkan platform digital menuju media cetak/siaran.',
        C: 'Benar. Merangkum tepat alur evaluatif-preskriptif Text 2: meninjau realitas saturasi, memaparkan data audiens, dan merumuskan kunci efektivitas.',
        D: 'Salah. Saturasi justru digambarkan sebagai hambatan yang harus diatasi dengan keunikan dan nilai informatif.',
        E: 'Salah. Data P3 membuktikan kebalikannya: Gen Z dan milenial mencakup 67% pengguna aktif global.',
      },
      conclusion: 'Tujuan utama penulis menulis Text 2 adalah pilihan C.',
    },
    fastExplanation: {
      skimmingStrategy: 'Perhatikan kalimat tanya pembuka dan kalimat penutup teks untuk menangkap "apa yang ingin dicapai penulis?".',
      keywords: ['overarching purpose', 'Text 2', 'three priorities', 'perform effectively'],
      targetSection: 'Text 2, kalimat pertama P1, P2 kalimat kedua, dan P3 kalimat pembuka serta penutup.',
      eliminationTip: 'Eliminasi opsi salah sasaran (A: tutorial konsumen), ekstrem menolak (B: dismiss), terbalik (D: maximize saturation; E: only older generations).',
      efficientPath: 'Tantangan efektivitas + data perilaku + 3 strategi optimasi → opsi C.',
      snbtTip: 'Jangan samakan "evaluative/suggestive purpose" dengan promosi sepihak ("persuade unconditionally") atau penolakan penuh.',
    },
  },
];
