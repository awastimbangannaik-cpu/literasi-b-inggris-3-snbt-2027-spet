import type { QuestionItem, StimulusGroup } from '../types/exam';

export const GROUP_2_STIMULUS: StimulusGroup = {
  id: 'group-2',
  slideNumber: 2,
  title: 'Stimulus 2 · Teks Akademik Berpasangan',
  subtitle: 'Kelompok Soal 6–12 · Text 1 & Text 2 (Neurosains & Seni Peran)',
  type: 'paired-texts',
  questionRange: [6, 12],
  sourceNote: 'Diadaptasi dan direkonstruksi ke tingkat HOTS dari struktur pasangan teks neurosains-teater pada naskah sumber.',
  passages: [
    {
      label: 'Text 1',
      subtitle: 'Perspective-Taking and Neural Self-Suppression',
      paragraphs: [
        {
          number: 1,
          text: 'Cognitive empathy—the capacity to infer another agent’s internal beliefs, desires, and intentions while temporarily muting one’s habitual self-perspective—serves as a foundational mechanism for dramatic character construction. Rather than mechanically reciting lines, skilled performers engage in sustained epistemic simulation: they excavate a fictional figure’s unspoken biography, moral contradictions, and relational stakes far beyond what appears explicitly on the page. Across neuroimaging literature, this demanding imaginative transfer recruits an interconnected network linking the temporoparietal junction with the posterior cingulate cortex and precuneus, structures broadly implicated in social reasoning and self-referential modeling.',
        },
        {
          number: 2,
          text: 'Crucially, reconciling the tension between an actor’s authentic identity and a simulated persona does not occur in isolation from self-processing. Controlled experimental studies indicate that when trained actors respond to evaluative prompts from a first-person fictional standpoint rather than their own, metabolic activity selectively attenuates within midline prefrontal circuits normally engaged during autobiographical reflection. Parallel shifts also emerge in self-knowledge assessments, where memory retrieval profiles subtly migrate toward traits assigned to the imagined role. Collectively, these findings imply that credible role embodiment may hinge less on fabricating an artificial personality than on transiently down-regulating the brain’s default focus on the self.',
        },
      ],
    },
    {
      label: 'Text 2',
      subtitle: 'Live Neuroimaging in Repertory Rehearsal',
      paragraphs: [
        {
          number: 1,
          text: 'Classical theatre training routinely demands that performers set aside familiar personal habits to inhabit unfamiliar psychological worlds, raising an intriguing hypothesis about neural plasticity under live artistic conditions. To examine this process outside static laboratory scanners, researchers partnered with the Veridian Repertory Ensemble during interactive stage workshops designed for neurodivergent audiences and their caregivers. They structured the rehearsals around rhythmic physical mirroring exercises adapted from the Pulse Ensemble Method.',
          italicPhrase: 'They',
        },
        {
          number: 2,
          text: 'Because conventional MRI machines immobilize participants inside noisy tubes, the team deployed lightweight wearable functional near-infrared spectroscopy (fNIRS) headsets alongside continuous physiological sensors pioneered by bioengineers at the University of Bristol. Both portable instruments recorded hemodynamic and autonomic changes as performers staged key dialogue sequences from Shakespeare’s The Winter’s Tale.',
        },
        {
          number: 3,
          text: 'When performers unexpectedly heard their own legal names spoken aloud during active scene work, researchers observed a pronounced dampening of neural reactivity in the left anterior prefrontal cortex—a region classically linked to self-referential awareness. This suppression pattern held consistently across eight actors tracked over repeated rehearsal sessions spanning ten days. By contrast, when the same individuals sat outside performance conditions without assuming a role, hearing their own names elicited standard baseline activation.',
        },
        {
          number: 4,
          text: 'As the principal investigator noted, capturing real-time cortical signals from unrestrained performers marks a methodological milestone for social neuroscience. She further expressed hope that bridging empirical brain mapping with conservatory rehearsal practices will illuminate how sustained dramatic immersion reshapes everyday cognitive flexibility.',
        },
      ],
    },
  ],
};

export const GROUP_2_QUESTIONS: QuestionItem[] = [
  {
    number: 6,
    groupId: 'group-2',
    type: 'single-choice',
    competency: 'Critical Reading & Inference',
    stem: 'In reference to Text 1, cognitive empathy ____.',
    options: [
      {
        key: 'A',
        text: 'requires actors to confine their interpretation strictly to information stated directly in the script',
      },
      {
        key: 'B',
        text: 'enables performers to model another person’s mental state while dampening their habitual self-perspective',
      },
      {
        key: 'C',
        text: 'activates specialized motor regions solely to help actors become certified conservatory coaches',
      },
      {
        key: 'D',
        text: 'permanently replaces an actor’s autobiographical memories with traits belonging to a fictional role',
      },
      {
        key: 'E',
        text: 'operates completely independently from brain networks involved in judging self and others',
      },
    ],
    correctAnswer: 'B',
    irtA: 1.38,
    irtB: -0.15,
    formalExplanation: {
      stimulusAnalysis:
        'Text 1 menguraikan konsep cognitive empathy dalam seni peran: kemampuan menyimpulkan kondisi mental tokoh fiksi sekaligus meredam sementara sudut pandang diri sendiri, yang melibatkan jejaring otak tertentu.',
      keyInformation:
        'Kalimat pembuka Paragraf 1: "Cognitive empathy—the capacity to infer another agent’s internal beliefs, desires, and intentions while temporarily muting one’s habitual self-perspective—serves as a foundational mechanism for dramatic character construction."',
      questionIntent:
        'Menguji pemahaman parafrasa definisi inti konsep akademis yang disajikan dalam Text 1.',
      logicalLink:
        '"Model another person’s mental state" selaras dengan "infer another agent’s internal beliefs, desires, and intentions", sedangkan "dampening their habitual self-perspective" memparafrasakan "temporarily muting one’s habitual self-perspective".',
      optionEvaluations: {
        A: 'Salah. Teks justru menyatakan eksplorasi karakter berlangsung "far beyond what appears explicitly on the page".',
        B: 'Benar. Merangkum secara akurat kedua komponen definisi cognitive empathy di Paragraf 1 Text 1.',
        C: 'Salah. Tidak ada pembahasan tentang "motor regions" atau tujuan menjadi "certified conservatory coaches" (distorsi fakta).',
        D: 'Salah. Kata "permanently replaces" terlalu ekstrem; teks memakai frasa "subtly migrate" dan "transiently down-regulating".',
        E: 'Salah. Paragraf 2 menyatakan secara eksplisit "does not occur in isolation from self-processing".',
      },
      conclusion: 'Pernyataan yang tepat sesuai Text 1 adalah pilihan B.',
    },
    fastExplanation: {
      skimmingStrategy: 'Fokus langsung pada kalimat pertama Paragraf 1 Text 1 yang mendefinisikan istilah kunci menggunakan tanda pisah (em-dash).',
      keywords: ['cognitive empathy', 'mental state', 'temporarily muting'],
      targetSection: 'Text 1, Paragraf 1, kalimat pertama.',
      eliminationTip: 'Coret pilihan dengan kata ekstrem/tanpa dasar teks: "strictly", "solely... coaches", "permanently", "completely independently".',
      efficientPath: 'Definisi di antara em-dash langsung terpetakan 1-ke-1 ke opsi B.',
      snbtTip: 'Distraktor SNBT sering memelintir kata moderat ("temporarily", "subtly") menjadi absolut ("permanently", "strictly").',
    },
  },
  {
    number: 7,
    groupId: 'group-2',
    type: 'single-choice',
    competency: 'Vocabulary & Restatement',
    stem: 'The italicized word “They” in Text 2 Paragraph 1 refers to ____.',
    stemItalic: 'They',
    options: [
      { key: 'A', text: 'familiar personal habits' },
      { key: 'B', text: 'neurodivergent audiences' },
      { key: 'C', text: 'caregivers' },
      { key: 'D', text: 'researchers' },
      { key: 'E', text: 'interactive stage workshops' },
    ],
    correctAnswer: 'D',
    irtA: 1.25,
    irtB: -0.35,
    formalExplanation: {
      stimulusAnalysis:
        'Dalam Text 2 Paragraf 1, kalimat kedua menjelaskan kolaborasi riset, diikuti kalimat ketiga yang diawali pronomina "They".',
      keyInformation:
        '"To examine this process outside static laboratory scanners, researchers partnered with the Veridian Repertory Ensemble during interactive stage workshops designed for neurodivergent audiences and their caregivers. They structured the rehearsals around rhythmic physical mirroring exercises adapted from the Pulse Ensemble Method."',
      questionIntent:
        'Menguji kemampuan mengidentifikasi acuan kata ganti (anaphoric reference) menggunakan kesesuaian semantis agen dan kata kerja.',
      logicalLink:
        'Kata kerja "structured the rehearsals" (menyusun/merancang jalannya latihan untuk keperluan riset) secara logis merujuk kepada subjek utama kalimat sebelumnya, yaitu "researchers" (yang bermitra dengan teater), bukan audiens atau pendampingnya.',
      optionEvaluations: {
        A: 'Salah. "Familiar personal habits" bukan pelaku yang dapat merancang latihan.',
        B: 'Salah. "Neurodivergent audiences" adalah penerima/sasaran lokakarya, bukan perancangnya.',
        C: 'Salah. "Caregivers" menemani audiens sebagai peserta, bukan pihak yang menyusun protokol latihan.',
        D: 'Benar. "Researchers" merupakan subjek pelaku utama kalimat sebelumnya yang mengorganisasi rangkaian latihan untuk studi tersebut.',
        E: 'Salah. "Interactive stage workshops" adalah nama kegiatan/benda mati, tidak dapat melakukan tindakan "structured".',
      },
      conclusion: 'Kata ganti "They" secara sintaktis dan logis merujuk kepada "researchers" (D).',
    },
    fastExplanation: {
      skimmingStrategy: 'Baca kata kerja tepat setelah "They": "structured the rehearsals". Tanyakan: siapa yang merancang latihan?',
      keywords: ['They', 'structured the rehearsals', 'partnered'],
      targetSection: 'Text 2, Paragraf 1, kalimat 2 dan 3.',
      eliminationTip: 'Eliminasi benda mati (habits, workshops) lalu bedakan penerima program (audiences, caregivers) dari pelaku utama kalimat (researchers).',
      efficientPath: 'Jangan asal memilih kata benda jamak terdekat ("caregivers"); selalu cek subjek logis kata kerjanya!',
      snbtTip: 'Jebakan tersering soal pronoun reference adalah menempatkan kata benda jamak lain di ujung kalimat tepat sebelum "They".',
    },
  },
  {
    number: 8,
    groupId: 'group-2',
    type: 'single-choice',
    competency: 'Evidence & Argument Evaluation',
    stem: 'Which of the following statements from Text 2 represents an opinion rather than a verifiable factual report?',
    options: [
      {
        key: 'A',
        text: 'Both portable instruments recorded hemodynamic and autonomic changes as performers staged key dialogue sequences from Shakespeare’s The Winter’s Tale.',
      },
      {
        key: 'B',
        text: 'When performers unexpectedly heard their own legal names spoken aloud during active scene work, researchers observed a pronounced dampening of neural reactivity in the left anterior prefrontal cortex.',
      },
      {
        key: 'C',
        text: 'This suppression pattern held consistently across eight actors tracked over repeated rehearsal sessions spanning ten days.',
      },
      {
        key: 'D',
        text: 'By contrast, when the same individuals sat outside performance conditions without assuming a role, hearing their own names elicited standard baseline activation.',
      },
      {
        key: 'E',
        text: 'She further expressed hope that bridging empirical brain mapping with conservatory rehearsal practices will illuminate how sustained dramatic immersion reshapes everyday cognitive flexibility.',
      },
    ],
    correctAnswer: 'E',
    irtA: 1.32,
    irtB: -0.22,
    formalExplanation: {
      stimulusAnalysis:
        'Text 2 memadukan laporan fakta empiris (instrumen, jumlah subjek, durasi, hasil aktivasi korteks) dengan pernyataan prospektif/harapan dari peneliti utama pada paragraf penutup.',
      keyInformation:
        'Pada Paragraf 4 kalimat kedua: "She further expressed hope that bridging empirical brain mapping with conservatory rehearsal practices will illuminate how sustained dramatic immersion reshapes everyday cognitive flexibility."',
      questionIntent:
        'Membedakan antara pernyataan faktual berbasis observasi terukur dan pernyataan opini/harapan subjektif terhadap masa depan.',
      logicalLink:
        'Pernyataan harapan ("expressed hope that... will illuminate") memuat ekspektasi subjektif mengenai dampak yang belum terbukti saat penelitian dilaporkan, sehingga masuk kategori opini, bukan fakta terverifikasi.',
      optionEvaluations: {
        A: 'Salah. Ini adalah fakta prosedural mengenai instrumen dan karya drama yang digunakan saat perekaman.',
        B: 'Salah. Ini adalah temuan eksperimental terobservasi yang dilaporkan dari sesi pengukuran.',
        C: 'Salah. Jumlah partisipan (8 aktor) dan rentang waktu (10 hari) adalah data faktual yang dapat diverifikasi.',
        D: 'Salah. Ini merupakan laporan fakta mengenai kondisi pembanding (baseline) di luar konteks akting.',
        E: 'Benar. Penanda sikap subjektif "expressed hope" dan prediksi "will illuminate" menegaskan kalimat ini adalah opini/harapan.',
      },
      conclusion: 'Pernyataan opini dalam Text 2 ditunjukkan oleh pilihan E.',
    },
    fastExplanation: {
      skimmingStrategy: 'Pindai penanda opini/harapan seperti "hope", "believe", "should", "might", atau prediksi masa depan "will".',
      keywords: ['opinion', 'verifiable factual report', 'expressed hope', 'will illuminate'],
      targetSection: 'Text 2, Paragraf 4, kalimat kedua.',
      eliminationTip: 'Semua kalimat yang menceritakan apa yang telah direkam/diukur (lampau) dengan data angka/lokasi otak bersifat faktual. Langsung lompat ke kalimat harapan peneliti.',
      efficientPath: 'Kata "hope" + "will" = opini/harapan subjektif.',
      snbtTip: 'Kalimat yang menggunakan kata kerja laporan ("She noted/expressed hope") tetap berstatus opini bila isi klausanya berupa harapan atau penilaian nilai.',
    },
  },
  {
    number: 9,
    groupId: 'group-2',
    type: 'single-choice',
    competency: 'Critical Reading & Inference',
    stem: 'The empirical findings regarding changes in actors’ brain activity while inhabiting a character can be located in ____.',
    options: [
      { key: 'A', text: 'Text 1 Paragraph 1 and Text 2 Paragraph 1' },
      { key: 'B', text: 'Text 1 Paragraph 2 and Text 2 Paragraph 3' },
      { key: 'C', text: 'Text 1 Paragraph 1 and Text 2 Paragraph 3' },
      { key: 'D', text: 'Text 1 Paragraph 2 and Text 2 Paragraph 4' },
      { key: 'E', text: 'Text 1 Paragraph 2 and Text 2 Paragraph 2' },
    ],
    correctAnswer: 'B',
    irtA: 1.52,
    irtB: 0.58,
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan ini meminta pemetaan lokasi gagasan spesifik secara paralel di kedua teks: di paragraf mana masing-masing teks memaparkan TEMUAN EMPIRIS tentang perubahan aktivitas otak aktor saat memerankan karakter?',
      keyInformation:
        'Text 1 Paragraf 2: "Controlled experimental studies indicate that... metabolic activity selectively attenuates within midline prefrontal circuits...". Text 2 Paragraf 3: "researchers observed a pronounced dampening of neural reactivity in the left anterior prefrontal cortex...".',
      questionIntent:
        'Menguji pemahaman organisasi teks dan fungsi retoris setiap paragraf (membedakan pengantar teori, metode/alat, temuan, dan refleksi peneliti).',
      logicalLink:
        'Text 1 P1 hanya memperkenalkan konsep & wilayah otak secara umum; hasil eksperimen perubahan aktivitas baru dibahas di P2. Pada Text 2, P1 membahas konteks kolaborasi, P2 memaparkan alat fNIRS, P3 memuat temuan empiris, dan P4 memuat kesimpulan/harapan.',
      optionEvaluations: {
        A: 'Salah. Kedua paragraf pembuka ini berfokus pada latar belakang konsep dan pengaturan lokakarya, belum memuat hasil pengukuran otak.',
        B: 'Benar. Keduanya secara tepat menyajikan temuan eksperimental perubahan aktivitas kortikal saat berakting.',
        C: 'Salah. Text 1 P1 hanya memberi pengantar anatomi umum, belum memaparkan temuan studi terkendali.',
        D: 'Salah. Text 2 P4 berisi refleksi metodologis dan harapan peneliti, bukan rincian hasil aktivasi otak.',
        E: 'Salah. Text 2 P2 menjelaskan peralatan perekam (fNIRS dan sensor), bukan hasil temuan aktivitas otaknya.',
      },
      conclusion: 'Lokasi yang tepat adalah Text 1 Paragraph 2 dan Text 2 Paragraph 3 (B).',
    },
    fastExplanation: {
      skimmingStrategy: 'Petakan fungsi tiap paragraf secara singkat di kepala: T1P1 = definisi, T1P2 = hasil studi; T2P1 = latar, T2P2 = alat, T2P3 = hasil, T2P4 = harapan.',
      keywords: ['empirical findings', 'changes in actors’ brain activity', 'located in'],
      targetSection: 'Text 1 Paragraf 2 dan Text 2 Paragraf 3.',
      eliminationTip: 'Begitu melihat Text 2 P2 membahas alat dan P4 membahas harapan, coret D dan E; karena T1P1 hanya definisi, coret A dan C.',
      efficientPath: 'T1P2 ("studies indicate... attenuates") + T2P3 ("observed a pronounced dampening") = opsi B.',
      snbtTip: 'Pertanyaan pemetaan paragraf melatih struktur retoris: pengantar → metode → temuan → implikasi.',
    },
  },
  {
    number: 10,
    groupId: 'group-2',
    type: 'single-choice',
    competency: 'Intertextual Synthesis',
    stem: 'Which statement best captures the relationship between Text 1 and Text 2?',
    options: [
      {
        key: 'A',
        text: 'Text 1 endorses cognitive empathy as vital to acting, whereas Text 2 challenges that premise using neuroimaging data.',
      },
      {
        key: 'B',
        text: 'Text 1 outlines the cognitive framework of self-suppression during character creation, and Text 2 provides a live experimental investigation reinforcing that neural phenomenon.',
      },
      {
        key: 'C',
        text: 'Both texts investigate neural self-processing mechanisms, yet they deliberately exclude professional performers from their samples.',
      },
      {
        key: 'D',
        text: 'Text 1 focuses on comparing wearable brain sensors, while Text 2 traces the literary evolution of Shakespeare’s comedies.',
      },
      {
        key: 'E',
        text: 'Text 1 and Text 2 argue that suppressing self-awareness damages everyday cognitive flexibility among stage performers.',
      },
    ],
    correctAnswer: 'B',
    irtA: 1.68,
    irtB: 0.85,
    formalExplanation: {
      stimulusAnalysis:
        'Text 1 bersifat konseptual dan merangkum literatur umum tentang cognitive empathy dan pelemahan self-processing saat aktor masuk karakter. Text 2 merupakan laporan studi kasus lapangan menggunakan fNIRS saat gladi teater langsung yang menemukan fenomena serupa.',
      keyInformation:
        'Text 1 P2: "transiently down-regulating the brain’s default focus on the self". Text 2 P3: "pronounced dampening of neural reactivity in the left anterior prefrontal cortex—a region classically linked to self-referential awareness."',
      questionIntent:
        'Menguji kemampuan sintesis intertekstual: mengidentifikasi hubungan fungsional (kerangka teori vs investigasi eksperimental penguat).',
      logicalLink:
        'Temuan Text 2 sejalan dan memperkuat gagasan Text 1 dengan menyediakan bukti eksperimental langsung di luar scanner laboratorium.',
      optionEvaluations: {
        A: 'Salah. Text 2 sama sekali tidak membantah atau mengkritik Text 1; keduanya saling menguatkan.',
        B: 'Benar. Secara presisi menggambarkan alur teori (Text 1) diikuti investigasi lapangan nyata (Text 2) yang mendukung fenomena peredaman diri.',
        C: 'Salah. Keduanya justru secara eksplisit meneliti aktor/penampil panggung ("trained actors", "eight actors").',
        D: 'Salah. Perbandingan sensor ada di Text 2 P2, bukan Text 1, dan tidak ada bahasan evolusi sastra komedi.',
        E: 'Salah. Tidak ada klaim kerusakan fleksibilitas kognitif; peneliti justru berharap memahami bagaimana latihan drama mendukung fleksibilitas kognitif.',
      },
      conclusion: 'Hubungan kedua teks paling tepat dirumuskan oleh pilihan B.',
    },
    fastExplanation: {
      skimmingStrategy: 'Tentukan hubungan arah antara T1 dan T2: apakah saling bertentangan (contrast) atau saling menguatkan/memperdalam (elaboration/support)?',
      keywords: ['relationship', 'Text 1 and Text 2', 'self-suppression', 'experimental investigation'],
      targetSection: 'Gagasan penutup Text 1 P2 dan keseluruhan temuan Text 2 P2–P3.',
      eliminationTip: 'Coret A (kontradiksi palsu), C (fakta terbalik), D (informasi tertukar), dan E (kesimpulan negatif tak berdasar).',
      efficientPath: 'T1 = konsep umum + bukti studi terkendali; T2 = eksperimen lapangan real-time penguat → opsi B.',
      snbtTip: 'Untuk soal paired texts, pastikan opsi pilihan akurat bagi KEDUA sisi kalimat (klausa Text 1 DAN klausa Text 2).',
    },
  },
  {
    number: 11,
    groupId: 'group-2',
    type: 'single-choice',
    competency: 'Intertextual Synthesis',
    stem: 'Both passages concur that when an actor performs a dramatic role, the actor temporarily ____ his or her everyday self.',
    options: [
      { key: 'A', text: 'amplifies' },
      { key: 'B', text: 'suppresses' },
      { key: 'C', text: 'exhibits' },
      { key: 'D', text: 'reorganizes' },
      { key: 'E', text: 'stimulates' },
    ],
    correctAnswer: 'B',
    irtA: 1.12,
    irtB: -0.78,
    formalExplanation: {
      stimulusAnalysis:
        'Kedua teks bersepakat mengenai mekanisme dasar yang dialami identitas diri keseharian (everyday self) ketika aktor memerankan tokoh.',
      keyInformation:
        'Text 1 P1–P2: "temporarily muting one’s habitual self-perspective" & "transiently down-regulating the brain’s default focus on the self". Text 2 P1 & P3: "set aside familiar personal habits" & "suppression pattern... dampening of neural reactivity".',
      questionIntent:
        'Menguji kemampuan mengidentifikasi titik temu semantis lintas dua teks (shared claim synthesis).',
      logicalLink:
        'Kata "muting", "down-regulating", "set aside", "dampening", dan "suppression" di kedua teks membentuk konsensus leksikal tunggal: "suppresses" (meredam/menekan sementara).',
      optionEvaluations: {
        A: 'Salah. "Amplifies" (memperbesar) berlawanan arti dengan peredaman aktivitas korteks.',
        B: 'Benar. Merangkum tepat konsensus kedua teks mengenai peredaman diri keseharian selama berperan.',
        C: 'Salah. "Exhibits" berarti memamerkan, padahal aktor meredam diri pribadinya demi tokoh.',
        D: 'Salah. Kedua teks tidak menyatakan diri keseharian ditata ulang (reorganizes) saat tampil, melainkan diredam sementara.',
        E: 'Salah. "Stimulates" (merangsang peningkatan) justru kebalikan dari "dampening" dan "attenuates".',
      },
      conclusion: 'Kedua teks sepakat bahwa aktor sementara meredam ("suppresses") diri kesehariannya (B).',
    },
    fastExplanation: {
      skimmingStrategy: 'Kumpulkan kata kerja yang sepadan di T1 dan T2: "muting", "down-regulating", "dampening", "suppression".',
      keywords: ['both passages concur', 'temporarily', 'everyday self'],
      targetSection: 'Text 1 P1–P2 dan Text 2 P1 & P3.',
      eliminationTip: 'Eliminasi kata bernilai meningkat (amplifies, stimulates) dan tidak relevan (exhibits). Tersisa "suppresses".',
      efficientPath: 'Kata "suppression pattern" di T2 P3 mengonfirmasi langsung kata "suppresses".',
      snbtTip: 'Saat dua teks membahas topik serupa, perhatikan kelompok sinonim berulang sebagai benang merah utama.',
    },
  },
  {
    number: 12,
    groupId: 'group-2',
    type: 'single-choice',
    competency: 'Critical Reading & Inference',
    stem: 'Which exact Shakespearean work did the researchers use while evaluating the performers’ cortical activity?',
    options: [
      { key: 'A', text: 'Winter’s Tale' },
      { key: 'B', text: 'The Winters Tale' },
      { key: 'C', text: 'A Winter’s Tale' },
      { key: 'D', text: 'The Winter’s Tale' },
      { key: 'E', text: 'The Winter Tale' },
    ],
    correctAnswer: 'D',
    irtA: 1.08,
    irtB: -0.62,
    formalExplanation: {
      stimulusAnalysis:
        'Pertanyaan ini menguji ketelitian membaca detail spesifik (precision reading), khususnya penulisan judul karya sastra secara persis sesuai teks sumber.',
      keyInformation:
        'Pada Text 2 Paragraf 2 kalimat terakhir tertulis jelas: "...as performers staged key dialogue sequences from Shakespeare’s The Winter’s Tale."',
      questionIntent:
        'Melatih ketelitian visual peserta terhadap artikel definit ("The"), tanda kepemilikan (apostrof -’s), dan ketepatan nama karya di bawah tekanan waktu ujian.',
      logicalLink:
        'Hanya opsi D yang mempertahankan ketiga elemen secara persis: artikel "The", bentuk posesif "Winter’s", dan kata benda "Tale".',
      optionEvaluations: {
        A: 'Salah. Kehilangan artikel "The" di awal judul.',
        B: 'Salah. Kehilangan apostrof posesif pada "Winter’s" (tertulis "Winters").',
        C: 'Salah. Menggunakan artikel indefinit "A", bukan "The".',
        D: 'Benar. Persis sesuai ejaan, artikel, dan tanda baca pada Text 2 Paragraf 2.',
        E: 'Salah. Menghilangkan bentuk posesif "-’s" pada kata "Winter".',
      },
      conclusion: 'Judul karya Shakespeare yang tepat persis adalah "The Winter’s Tale" (D).',
    },
    fastExplanation: {
      skimmingStrategy: 'Pindai huruf kapital di tengah Text 2 untuk menemukan nama "Shakespeare" dan baca tepat setelahnya.',
      keywords: ['exact Shakespearean work', 'cortical activity'],
      targetSection: 'Text 2, Paragraf 2, ujung kalimat terakhir.',
      eliminationTip: 'Cek 3 fitur mikro sekaligus: (1) The bukan A, (2) ada apostrof ’s, (3) Tale.',
      efficientPath: 'Verifikasi langsung di layar: "The Winter’s Tale" → cocokkan huruf demi huruf ke D.',
      snbtTip: 'Jangan pernah mengandalkan ingatan sekilas pada soal detail judul; selalu cocokkan artikel (a/the) dan tanda baca langsung ke teks.',
    },
  },
];
