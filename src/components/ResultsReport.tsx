import {
  ArrowLeft,
  Award,
  BookOpenCheck,
  CheckCircle2,
  CircleSlash,
  Info,
  Maximize2,
  Minimize2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { APP_TEACHER, APP_TITLE } from '../data/examData';
import { SLIDE_MOTIVATIONS } from '../data/motivations';
import type { IrtResult, OptionKey, QuestionItem } from '../types/exam';

interface ResultsReportProps {
  result: IrtResult;
  questions: QuestionItem[];
  answers: Record<number, OptionKey>;
  onReviewQuestion: (question: QuestionItem) => void;
  onBackToExam: () => void;
  onRequestReset: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function ResultsReport({
  result,
  questions,
  answers,
  onReviewQuestion,
  onBackToExam,
  onRequestReset,
  isFullscreen,
  onToggleFullscreen,
}: ResultsReportProps) {
  const scalePercent = Math.max(0, Math.min(100, ((result.score - 200) / 600) * 100));

  return (
    <div className="min-h-screen flex flex-col bg-[#040812] text-[#F1F5F9]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#040812]/90 backdrop-blur-md">
        <div className="wave-hairline w-full" aria-hidden="true" />
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-3.5 md:px-10">
          <div className="min-w-0">
            <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#E5B95C]">
              Laporan Hasil Try Out · Estimasi Simulasi IRT
            </p>
            <p className="mt-0.5 text-sm font-medium text-cyan-200/90">
              {SLIDE_MOTIVATIONS.results.header}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onBackToExam}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0b1428] px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:text-white whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-cyan-300" />
              <span>Tinjau Soal</span>
            </button>
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0b1428] px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-white whitespace-nowrap cursor-pointer"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5 text-cyan-300" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5 text-cyan-300" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-7xl flex-1 space-y-8 px-6 py-8 md:px-10 md:py-10">
        {/* Top Hero Score Summary */}
        <section className="neon-wave-card">
          <div className="neon-wave-card__inner p-6 md:p-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2 text-xs font-medium text-[#E5B95C]">
                  <Award className="h-4 w-4" />
                  <span>{APP_TITLE}</span>
                </div>

                <div className="mt-4 flex items-baseline gap-3">
                  <span
                    data-testid="irt-score-value"
                    className="font-mono text-6xl font-bold tracking-tight text-white tabular-nums md:text-7xl"
                  >
                    {result.score}
                  </span>
                  <span className="font-mono text-sm text-slate-400">/ 800</span>
                </div>

                <p className="mt-2 text-lg font-bold text-cyan-300">{result.levelLabel}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {result.levelSummary}
                </p>

                <p className="mt-4 font-mono text-xs text-slate-400 tabular-nums">
                  Estimasi kemampuan θ = {result.theta >= 0 ? `+${result.theta}` : result.theta} ·
                  SE(θ) = {result.standardError}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6">
                {/* 200-800 Scale Bar */}
                <div>
                  <div className="mb-2 flex items-center justify-between text-xs text-slate-400 font-mono tabular-nums">
                    <span>200 (Dasar)</span>
                    <span>500 (θ = 0.0)</span>
                    <span>800 (Maksimum)</span>
                  </div>
                  <div className="relative h-4 w-full overflow-hidden rounded-full border border-slate-700 bg-[#050c1b]">
                    <div
                      style={{ width: `${scalePercent}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-cyan-400 to-[#E5B95C] transition-all duration-500"
                    />
                  </div>
                </div>

                {/* Counts Grid */}
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div className="rounded-xl border border-slate-800 bg-[#060e20] p-4">
                    <p className="flex items-center gap-1.5 text-xs text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Benar
                    </p>
                    <p className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
                      {result.correctCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#060e20] p-4">
                    <p className="flex items-center gap-1.5 text-xs text-rose-300">
                      <XCircle className="h-3.5 w-3.5" />
                      Salah
                    </p>
                    <p className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
                      {result.wrongCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#060e20] p-4">
                    <p className="flex items-center gap-1.5 text-xs text-slate-400">
                      <CircleSlash className="h-3.5 w-3.5" />
                      Belum Dijawab
                    </p>
                    <p className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
                      {result.unansweredCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-[#060e20] p-4">
                    <p className="text-xs text-cyan-300">Ketepatan</p>
                    <p className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
                      {result.accuracyPercent}%
                    </p>
                  </div>
                </div>

                {/* Honest Disclaimer */}
                <div className="flex items-start gap-3 rounded-xl border border-[#E5B95C]/35 bg-[#E5B95C]/8 p-3.5 text-xs leading-relaxed text-slate-200">
                  <Info className="h-4 w-4 text-[#E5B95C] shrink-0 mt-0.5" />
                  <p>
                    <strong>Catatan Psikometri:</strong> Nilai ini merupakan{' '}
                    <strong>estimasi simulasi 2PL IRT (metode Bayesian EAP)</strong> berbasis
                    pola benar-salah dengan parameter daya pembeda (<em>a</em>) dan tingkat
                    kesulitan (<em>b</em>) pada 20 butir latihan—<strong>bukan skor resmi UTBK atau SNBT</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Competency Analysis & Recommendations */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-slate-800 bg-[#081124] p-6 lg:col-span-7">
            <h2 className="text-lg font-bold text-white">Analisis Kemampuan per Kompetensi</h2>
            <p className="mt-1 text-xs text-slate-400">
              Rincian ketepatan dan rata-rata parameter kesulitan (b) setiap aspek literasi kritis.
            </p>

            <div className="mt-5 space-y-4">
              {result.competencies.map((comp) => (
                <div key={comp.category} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-sm">
                    <span className="font-medium text-slate-100">{comp.category}</span>
                    <span className="font-mono text-xs text-slate-300 tabular-nums">
                      {comp.correct}/{comp.total} benar ({comp.accuracy}%) · rata-rata b ={' '}
                      {comp.avgDifficulty >= 0 ? `+${comp.avgDifficulty}` : comp.avgDifficulty}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      style={{ width: `${comp.accuracy}%` }}
                      className={`h-full rounded-full transition-all duration-500 ${
                        comp.accuracy >= 75
                          ? 'bg-emerald-400'
                          : comp.accuracy >= 50
                          ? 'bg-cyan-400'
                          : 'bg-[#E5B95C]'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-[#081124] p-6 lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-lg font-bold text-white">Rekomendasi Peningkatan</h2>
              <p className="mt-1 text-xs text-slate-400">
                Langkah terarah berdasarkan pola hasil pengerjaan Anda.
              </p>

              <ul className="mt-5 space-y-3 text-sm leading-relaxed text-slate-200">
                {result.recommendations.map((rec, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-slate-800 bg-[#060e20] p-3.5"
                  >
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-slate-800 pt-4">
              <button
                type="button"
                onClick={onBackToExam}
                className="flex-1 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold text-[#040812] transition hover:brightness-110 whitespace-nowrap cursor-pointer"
              >
                Tinjau Soal & Jawaban
              </button>
              <button
                type="button"
                onClick={onRequestReset}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#0d1830] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-[#E5B95C]/70 hover:text-white whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5 text-[#E5B95C]" />
                <span>Reset & Ulangi</span>
              </button>
            </div>
          </div>
        </section>

        {/* Review Matrix Table */}
        <section className="rounded-2xl border border-slate-800 bg-[#081124] overflow-hidden">
          <div className="border-b border-slate-800 bg-[#0b152b] px-6 py-4">
            <h2 className="text-lg font-bold text-white">Rincian Jawaban Soal 1–20</h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Klik Buka Pembahasan pada butir mana pun untuk mempelajari analisis formal dan cara cepat.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-800 bg-[#070f21] text-xs font-semibold text-slate-400">
                  <th scope="col" className="px-5 py-3">No</th>
                  <th scope="col" className="px-5 py-3">Kompetensi</th>
                  <th scope="col" className="px-5 py-3">Parameter (a / b)</th>
                  <th scope="col" className="px-5 py-3">Jawaban Anda</th>
                  <th scope="col" className="px-5 py-3">Kunci</th>
                  <th scope="col" className="px-5 py-3">Status</th>
                  <th scope="col" className="px-5 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {questions.map((q) => {
                  const chosen = answers[q.number];
                  const isUnanswered = chosen === undefined;
                  const isRight = chosen === q.correctAnswer;

                  return (
                    <tr key={q.number} className="hover:bg-[#0c1830] transition-colors">
                      <td className="px-5 py-3 font-mono font-semibold text-cyan-300 tabular-nums">
                        {q.number}
                      </td>
                      <td className="px-5 py-3 text-slate-200">{q.competency}</td>
                      <td className="px-5 py-3 font-mono text-xs text-slate-400 tabular-nums">
                        a={q.irtA.toFixed(2)} / b={q.irtB >= 0 ? `+${q.irtB.toFixed(2)}` : q.irtB.toFixed(2)}
                      </td>
                      <td className="px-5 py-3 font-mono font-semibold text-white tabular-nums">
                        {chosen ?? '—'}
                      </td>
                      <td className="px-5 py-3 font-mono font-semibold text-[#E5B95C] tabular-nums">
                        {q.correctAnswer}
                      </td>
                      <td className="px-5 py-3 text-xs font-semibold">
                        {isUnanswered ? (
                          <span className="text-slate-400">Kosong</span>
                        ) : isRight ? (
                          <span className="text-emerald-300">Benar</span>
                        ) : (
                          <span className="text-rose-300">Salah</span>
                        )}
                      </td>
                      <td className="px-5 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onReviewQuestion(q)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5B95C]/50 bg-[#E5B95C]/10 px-3 py-1.5 text-xs font-semibold text-[#FDE68A] transition hover:border-[#E5B95C] hover:bg-[#E5B95C]/20 whitespace-nowrap cursor-pointer"
                        >
                          <BookOpenCheck className="h-3.5 w-3.5" />
                          <span>Pembahasan</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      {/* Footer Motivation */}
      <footer className="border-t border-slate-800/80 bg-[#040812]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p className="text-slate-300">{SLIDE_MOTIVATIONS.results.footer}</p>
          <p className="font-mono text-slate-500 shrink-0">{APP_TEACHER} · SNBT 2027</p>
        </div>
      </footer>
    </div>
  );
}
