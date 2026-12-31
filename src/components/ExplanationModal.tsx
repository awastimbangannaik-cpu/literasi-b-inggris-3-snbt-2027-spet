import { useEffect, useState } from 'react';
import { CheckCircle2, Sparkles, Volume2, X, Zap } from 'lucide-react';
import type { OptionKey, QuestionItem } from '../types/exam';

interface ExplanationModalProps {
  question: QuestionItem | null;
  selectedAnswer?: OptionKey;
  onClose: () => void;
  onNarrateExplanation: (mode: 'formal' | 'fast', question: QuestionItem) => void;
  activeNarratorLabel: string;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C', 'D', 'E'];

export function ExplanationModal({
  question,
  selectedAnswer,
  onClose,
  onNarrateExplanation,
  activeNarratorLabel,
}: ExplanationModalProps) {
  const [tab, setTab] = useState<'formal' | 'fast'>('formal');

  useEffect(() => {
    setTab('formal');
  }, [question?.number]);

  useEffect(() => {
    if (!question) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [question, onClose]);

  if (!question) return null;

  const isCorrect = selectedAnswer !== undefined && selectedAnswer === question.correctAnswer;
  const formal = question.formalExplanation;
  const fast = question.fastExplanation;
  const currentNarratorTarget =
    tab === 'formal'
      ? `Pembahasan Formal Soal ${question.number}`
      : `Pembahasan Cara Cepat Soal ${question.number}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02050d]/88 p-4 md:p-6"
      onClick={onClose}
    >
      <div
        className="animate-panel-in flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-cyan-500/40 bg-[#071022] shadow-[0_24px_80px_-16px_rgba(2,6,23,0.95)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="wave-hairline w-full" aria-hidden="true" />

        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-[#0a152c] px-5 py-4 md:px-6">
          <div className="min-w-0">
            <p className="text-xs font-mono text-[#E5B95C]">
              Soal {question.number} · {question.competency} · Kunci: {question.correctAnswer}
            </p>
            <h2
              id="explanation-modal-title"
              className="mt-1 text-lg font-bold text-white md:text-xl"
            >
              Pembahasan Lengkap Soal {question.number}
            </h2>
            <p className="mt-1 text-xs text-slate-300">
              {selectedAnswer ? (
                isCorrect ? (
                  <span className="text-emerald-300 font-medium">
                    Jawaban Anda ({selectedAnswer}) tepat.
                  </span>
                ) : (
                  <span className="text-rose-300 font-medium">
                    Jawaban Anda ({selectedAnswer}) belum tepat. Kunci benar: {question.correctAnswer}.
                  </span>
                )
              ) : (
                <span className="text-slate-400">
                  Anda belum memilih jawaban. Kunci benar: {question.correctAnswer}.
                </span>
              )}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal pembahasan"
            className="rounded-lg border border-slate-700 bg-[#0d1830] p-2 text-slate-300 transition hover:border-cyan-400/60 hover:text-white cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Switcher + Audio Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#081226] px-5 py-3 md:px-6">
          <div className="flex items-center gap-1 rounded-xl border border-slate-800 bg-[#050b18] p-1">
            <button
              type="button"
              onClick={() => setTab('formal')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                tab === 'formal'
                  ? 'bg-cyan-400 text-[#040812]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>PEMBAHASAN FORMAL</span>
            </button>
            <button
              type="button"
              onClick={() => setTab('fast')}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                tab === 'fast'
                  ? 'bg-[#E5B95C] text-[#040812]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              <span>PEMBAHASAN CARA CEPAT</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNarrateExplanation(tab, question)}
            className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
              activeNarratorLabel === currentNarratorTarget
                ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                : 'border-slate-700 bg-[#0d1830] text-slate-200 hover:border-cyan-400/60 hover:text-white'
            }`}
          >
            <Volume2 className="h-3.5 w-3.5 text-cyan-300" />
            <span>Bacakan Pembahasan</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="reading-scroll flex-1 overflow-y-auto px-5 py-5 md:px-6 md:py-6 space-y-5 text-sm leading-relaxed text-slate-200">
          {tab === 'formal' ? (
            <>
              <div className="rounded-xl border border-slate-800 bg-[#0a1428] p-4 space-y-3">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    1. Analisis Stimulus
                  </h3>
                  <p className="mt-1">{formal.stimulusAnalysis}</p>
                </div>
                <div className="border-t border-slate-800/80 pt-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    2. Informasi Kunci
                  </h3>
                  <p className="mt-1 text-slate-100">{formal.keyInformation}</p>
                </div>
                <div className="border-t border-slate-800/80 pt-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    3. Maksud Pertanyaan
                  </h3>
                  <p className="mt-1">{formal.questionIntent}</p>
                </div>
                <div className="border-t border-slate-800/80 pt-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    4. Hubungan Logis Stimulus & Pertanyaan
                  </h3>
                  <p className="mt-1">{formal.logicalLink}</p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E5B95C] mb-3">
                  5. Evaluasi Setiap Pilihan Jawaban (A–E)
                </h3>
                <div className="space-y-2.5">
                  {OPTION_KEYS.map((key) => {
                    const isKey = key === question.correctAnswer;
                    return (
                      <div
                        key={key}
                        className={`rounded-xl border px-4 py-3 flex items-start gap-3 ${
                          isKey
                            ? 'border-emerald-400/60 bg-emerald-500/10 text-emerald-50'
                            : 'border-slate-800 bg-[#091224] text-slate-300'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md font-mono text-xs font-bold ${
                            isKey
                              ? 'bg-emerald-400 text-[#041016]'
                              : 'bg-slate-800 text-slate-300'
                          }`}
                        >
                          {key}
                        </span>
                        <p className="flex-1">{formal.optionEvaluations[key]}</p>
                        {isKey && (
                          <CheckCircle2 className="h-4.5 w-4.5 text-emerald-300 shrink-0 mt-0.5" />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="rounded-xl border border-cyan-500/35 bg-cyan-500/10 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-200">
                  6. Kesimpulan Logis
                </h3>
                <p className="mt-1 font-medium text-white">{formal.conclusion}</p>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-800 bg-[#0a1428] p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E5B95C]">
                    Strategi Membaca Cepat
                  </h3>
                  <p className="mt-1.5 text-slate-100">{fast.skimmingStrategy}</p>
                </div>

                <div className="rounded-xl border border-slate-800 bg-[#0a1428] p-4">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#E5B95C]">
                    Bagian Stimulus Paling Relevan
                  </h3>
                  <p className="mt-1.5 text-slate-100">{fast.targetSection}</p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#0a1428] p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Kata Kunci Penentu
                </h3>
                <p className="mt-2 font-mono text-xs text-cyan-100 leading-relaxed">
                  {fast.keywords.join('  ·  ')}
                </p>
              </div>

              <div className="rounded-xl border border-slate-800 bg-[#0a1428] p-4 space-y-3">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                    Teknik Eliminasi Cepat
                  </h3>
                  <p className="mt-1">{fast.eliminationTip}</p>
                </div>
                <div className="border-t border-slate-800/80 pt-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    Jalur Efisien Menuju Jawaban ({question.correctAnswer})
                  </h3>
                  <p className="mt-1 font-medium text-white">{fast.efficientPath}</p>
                </div>
              </div>

              <div className="rounded-xl border border-[#E5B95C]/45 bg-[#E5B95C]/10 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
                  Tips & Trik SNBT 2027
                </h3>
                <p className="mt-1 text-slate-100">{fast.snbtTip}</p>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end border-t border-slate-800 bg-[#0a152c] px-5 py-3.5 md:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-800 px-5 py-2 text-xs font-bold text-white transition hover:bg-slate-700 cursor-pointer"
          >
            Tutup Pembahasan
          </button>
        </div>
      </div>
    </div>
  );
}
