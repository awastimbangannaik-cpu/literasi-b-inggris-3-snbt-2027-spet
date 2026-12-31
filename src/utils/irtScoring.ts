import type {
  CompetencyBreakdownItem,
  CompetencyCategory,
  IrtResult,
  OptionKey,
  QuestionItem,
} from '../types/exam';

/**
 * Computes 2PL Item Response Theory probability of a correct response:
 * P(u = 1 | theta, a, b) = 1 / (1 + exp(-D * a * (theta - b)))
 * Using D = 1.0 (logistic metric, standard for modern 2PL calibration).
 */
export function twoPlProbability(theta: number, a: number, b: number): number {
  const z = Math.max(-35, Math.min(35, a * (theta - b)));
  return 1 / (1 + Math.exp(-z));
}

function normalPriorLogPdf(theta: number): number {
  return -0.5 * theta * theta;
}

/**
 * Estimates latent ability (theta) using Expected A Posteriori (EAP) Bayesian
 * integration over a standard normal prior N(0, 1) with 81 quadrature nodes
 * from theta = -4.0 to +4.0.
 *
 * Unlike linear percentage conversions, EAP genuinely weights response patterns
 * by each item's discrimination (a) and difficulty (b).
 */
export function estimateThetaEAP(
  questions: QuestionItem[],
  answers: Record<number, OptionKey>
): { theta: number; standardError: number } {
  const minTheta = -4.0;
  const maxTheta = 4.0;
  const steps = 80; // 81 nodes, step size 0.1
  const delta = (maxTheta - minTheta) / steps;

  const logPosteriors: number[] = [];
  const grid: number[] = [];
  let maxLog = -Infinity;

  for (let i = 0; i <= steps; i++) {
    const theta = minTheta + i * delta;
    grid.push(theta);
    let lp = normalPriorLogPdf(theta);

    for (const q of questions) {
      const p = Math.min(1 - 1e-9, Math.max(1e-9, twoPlProbability(theta, q.irtA, q.irtB)));
      const selected = answers[q.number];
      const isCorrect = selected !== undefined && selected === q.correctAnswer;
      lp += isCorrect ? Math.log(p) : Math.log(1 - p);
    }

    logPosteriors.push(lp);
    if (lp > maxLog) maxLog = lp;
  }

  let weightSum = 0;
  let thetaWeightedSum = 0;
  const weights: number[] = [];

  for (let i = 0; i <= steps; i++) {
    const w = Math.exp(logPosteriors[i] - maxLog);
    weights.push(w);
    weightSum += w;
    thetaWeightedSum += grid[i] * w;
  }

  const theta = weightSum > 0 ? thetaWeightedSum / weightSum : 0;

  let varianceSum = 0;
  for (let i = 0; i <= steps; i++) {
    const diff = grid[i] - theta;
    varianceSum += diff * diff * weights[i];
  }
  const standardError = weightSum > 0 ? Math.sqrt(varianceSum / weightSum) : 1.0;

  return {
    theta: Number(theta.toFixed(3)),
    standardError: Number(standardError.toFixed(3)),
  };
}

/**
 * Maps latent ability theta to the SNBT-style simulated reporting scale [200, 800].
 * Anchor: theta = 0 -> 500, SD scale ≈ 115 points (clamped cleanly to 200..800).
 */
export function thetaToSnbtScale(theta: number): number {
  const scaled = Math.round(500 + theta * 115);
  return Math.max(200, Math.min(800, scaled));
}

function classifyLevel(score: number): { label: string; summary: string } {
  if (score >= 700) {
    return {
      label: 'Penguasaan Sangat Tinggi',
      summary:
        'Pola jawaban Anda menunjukkan ketajaman penalaran tingkat tinggi dan konsistensi kuat pada butir-butir HOTS yang sulit.',
    };
  }
  if (score >= 600) {
    return {
      label: 'Penguasaan Kuat',
      summary:
        'Fondasi literasi kritis Anda sudah solid; tinggal mempertajam ketelitian pada sintesis lintas teks dan distraktor nuansa makna.',
    };
  }
  if (score >= 500) {
    return {
      label: 'Penguasaan Menengah Kompetitif',
      summary:
        'Pemahaman ide pokok dan informasi tersurat cukup baik, namun soal inferensi mendalam dan parafrasa kompleks masih dapat ditingkatkan.',
    };
  }
  if (score >= 400) {
    return {
      label: 'Tahap Penguatan Konsep',
      summary:
        'Anda telah menguasai sebagian informasi eksplisit. Fokuskan latihan pada teknik skimming, pemetaan paragraf, dan eliminasi distraktor ekstrem.',
    };
  }
  return {
    label: 'Tahap Pembangunan Fondasi',
    summary:
      'Gunakan pembahasan formal dan cara cepat pada setiap soal sebagai panduan memahami alur logika teks sebelum mengulang try out.',
  };
}

function buildRecommendations(
  competencies: CompetencyBreakdownItem[],
  unansweredCount: number,
  score: number
): string[] {
  const recs: string[] = [];

  if (unansweredCount > 0) {
    recs.push(
      `Terdapat ${unansweredCount} soal belum terjawab. Pada simulasi SNBT tanpa pengurangan nilai, pastikan seluruh butir diisi menggunakan eliminasi terukur sebelum waktu habis.`
    );
  }

  const sortedWeakest = [...competencies].sort((a, b) => a.accuracy - b.accuracy);
  const weakCategories = sortedWeakest.filter((c) => c.accuracy < 75).slice(0, 2);

  const tipsByCategory: Record<CompetencyCategory, string> = {
    'Critical Reading & Inference':
      'Latih kebiasaan memverifikasi setiap kata modifikasi seperti "temporarily", "solely", atau "nearly three in ten" langsung ke kalimat sumber.',
    'Main Idea & Purpose':
      'Biasakan merangkum fungsi setiap paragraf dalam 3–5 kata sebelum menjawab soal central thesis, tone, atau author’s purpose.',
    'Vocabulary & Restatement':
      'Fokus pada uji konotasi, kelas kata (adjective vs adverb), dan pelestarian konektor logika saat menghadapi soal sinonim kontekstual maupun restatement.',
    'Evidence & Argument Evaluation':
      'Bedakan dengan tegas antara fakta terukur, opini/harapan subjektif ("hope", "will"), dan argumen penyanggah yang benar-benar didukung bukti konkret.',
    'Intertextual Synthesis':
      'Saat mengerjakan paired texts, tulis benang merah hubungan Text 1 dan Text 2 dalam satu kalimat sebelum menilai opsi jawaban lintas teks.',
  };

  for (const item of weakCategories) {
    recs.push(`Prioritas pada "${item.category}" (${item.accuracy}%): ${tipsByCategory[item.category].trim()}`);
  }

  if (recs.length === 0) {
    recs.push(
      score >= 700
        ? 'Pertahankan ritme membaca cepat di bawah 1 menit per soal sambil mengulas kembali alasan kesalahan pada distraktor yang paling mengecoh.'
        : 'Ulangi bacaan dengan menargetkan akurasi penuh pada soal berdaya pembeda tinggi dan perhatikan kecepatan penyelesaian.'
    );
  }

  return recs;
}

export function calculateIrtReport(
  questions: QuestionItem[],
  answers: Record<number, OptionKey>
): IrtResult {
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  const grouped = new Map<
    CompetencyCategory,
    { correct: number; total: number; diffSum: number }
  >();

  for (const q of questions) {
    const existing = grouped.get(q.competency) ?? { correct: 0, total: 0, diffSum: 0 };
    existing.total += 1;
    existing.diffSum += q.irtB;

    const selected = answers[q.number];
    if (selected === undefined) {
      unansweredCount += 1;
    } else if (selected === q.correctAnswer) {
      correctCount += 1;
      existing.correct += 1;
    } else {
      wrongCount += 1;
    }
    grouped.set(q.competency, existing);
  }

  const { theta, standardError } = estimateThetaEAP(questions, answers);
  const score = thetaToSnbtScale(theta);
  const totalQuestions = questions.length;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const competencies: CompetencyBreakdownItem[] = Array.from(grouped.entries()).map(
    ([category, stats]) => ({
      category,
      correct: stats.correct,
      total: stats.total,
      accuracy: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
      avgDifficulty: Number((stats.diffSum / stats.total).toFixed(2)),
    })
  );

  const { label: levelLabel, summary: levelSummary } = classifyLevel(score);
  const recommendations = buildRecommendations(competencies, unansweredCount, score);

  return {
    score,
    theta,
    standardError,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    levelLabel,
    levelSummary,
    competencies,
    recommendations,
  };
}
