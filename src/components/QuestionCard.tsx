import { BookOpenCheck, CheckCircle2, Flag, Volume2, XCircle } from 'lucide-react';
import type { OptionKey, QuestionItem, ReadingFontScale } from '../types/exam';

interface QuestionCardProps {
  question: QuestionItem;
  selectedAnswer?: OptionKey;
  isFlagged: boolean;
  isFocused: boolean;
  isReviewMode: boolean;
  fontScale: ReadingFontScale;
  isNarratingThis: boolean;
  onSelectAnswer: (questionNumber: number, option: OptionKey) => void;
  onToggleFlag: (questionNumber: number) => void;
  onOpenExplanation: (question: QuestionItem) => void;
  onNarrateQuestion: (question: QuestionItem) => void;
  onFocusQuestion: (questionNumber: number) => void;
}

function renderStemText(stem: string, italic?: string) {
  if (!italic || !stem.includes(italic)) return stem;
  const idx = stem.indexOf(italic);
  return (
    <>
      {stem.slice(0, idx)}
      <em className="italic font-semibold text-cyan-200">{italic}</em>
      {stem.slice(idx + italic.length)}
    </>
  );
}

export function QuestionCard({
  question,
  selectedAnswer,
  isFlagged,
  isFocused,
  isReviewMode,
  fontScale,
  isNarratingThis,
  onSelectAnswer,
  onToggleFlag,
  onOpenExplanation,
  onNarrateQuestion,
  onFocusQuestion,
}: QuestionCardProps) {
  const isAnswered = selectedAnswer !== undefined;
  const isCorrect = isReviewMode && isAnswered && selectedAnswer === question.correctAnswer;
  const isWrong = isReviewMode && isAnswered && selectedAnswer !== question.correctAnswer;

  const waveStateClass = isFlagged
    ? 'neon-wave-card--flagged'
    : isAnswered
    ? 'neon-wave-card--answered'
    : '';

  const textSizeClass =
    fontScale === 'xl'
      ? 'text-[1.25rem] leading-relaxed'
      : fontScale === 'lg'
      ? 'text-[1.1rem] leading-relaxed'
      : fontScale === 'sm'
      ? 'text-[0.9375rem] leading-relaxed'
      : 'text-[1rem] leading-relaxed';

  return (
    <article
      id={`question-${question.number}`}
      onClick={() => onFocusQuestion(question.number)}
      className={`neon-wave-card ${waveStateClass} ${isFocused ? 'neon-wave-card--focused' : ''} scroll-mt-6`}
    >
      <div className="neon-wave-card__inner p-5 md:p-6">
        {/* Card Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="font-mono text-sm font-semibold text-cyan-300 tabular-nums">
              Soal {question.number}
            </span>
            <span aria-hidden="true" className="text-slate-600">·</span>
            <span className="text-slate-300">{question.competency}</span>
            {isFlagged && (
              <>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="font-medium text-[#E5B95C]">Ditandai Tinjau</span>
              </>
            )}
            {isCorrect && (
              <>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Benar
                </span>
              </>
            )}
            {isWrong && (
              <>
                <span aria-hidden="true" className="text-slate-600">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-rose-300">
                  <XCircle className="h-3.5 w-3.5" />
                  Salah (Kunci: {question.correctAnswer})
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNarrateQuestion(question);
              }}
              aria-label={`Putar narator soal ${question.number}`}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition whitespace-nowrap shrink-0 cursor-pointer ${
                isNarratingThis
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                  : 'border-slate-700/90 bg-[#0d1830] text-slate-300 hover:border-cyan-400/60 hover:text-white'
              }`}
            >
              <Volume2 className="h-3.5 w-3.5 text-cyan-300" />
              <span>Audio</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFlag(question.number);
              }}
              aria-pressed={isFlagged}
              aria-label={
                isFlagged
                  ? `Hapus tanda tinjau soal ${question.number}`
                  : `Tandai soal ${question.number} untuk ditinjau`
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition whitespace-nowrap shrink-0 cursor-pointer ${
                isFlagged
                  ? 'border-[#E5B95C] bg-[#E5B95C]/15 text-[#FDE68A]'
                  : 'border-slate-700/90 bg-[#0d1830] text-slate-300 hover:border-[#E5B95C]/60 hover:text-white'
              }`}
            >
              <Flag className="h-3.5 w-3.5" />
              <span>{isFlagged ? 'Ditandai' : 'Tandai'}</span>
            </button>
          </div>
        </div>

        {/* Question Stem */}
        <p className={`mt-4 font-medium text-white ${textSizeClass}`}>
          {renderStemText(question.stem, question.stemItalic)}
        </p>

        {/* Options A-E */}
        <fieldset className="mt-4 space-y-2.5" aria-label={`Pilihan jawaban soal ${question.number}`}>
          {question.options.map((opt) => {
            const checked = selectedAnswer === opt.key;
            const showAsKey = isReviewMode && opt.key === question.correctAnswer;
            const showAsWrong = isReviewMode && checked && opt.key !== question.correctAnswer;

            let optionClasses =
              'border-slate-800 bg-[#091224] text-slate-200 hover:border-cyan-400/50 hover:bg-[#0e1b35]';
            let keyBadgeClasses = 'border-slate-700 bg-[#0d1830] text-slate-300';

            if (showAsKey) {
              optionClasses = 'border-emerald-400/80 bg-emerald-500/12 text-emerald-50';
              keyBadgeClasses = 'border-emerald-400 bg-emerald-500 text-[#041016] font-bold';
            } else if (showAsWrong) {
              optionClasses = 'border-rose-400/80 bg-rose-500/12 text-rose-50';
              keyBadgeClasses = 'border-rose-400 bg-rose-500 text-white font-bold';
            } else if (checked) {
              optionClasses =
                'border-cyan-400 bg-gradient-to-r from-cyan-500/16 to-blue-600/16 text-white shadow-[0_0_16px_-6px_rgba(34,211,238,0.45)]';
              keyBadgeClasses = 'border-cyan-300 bg-cyan-400 text-[#040812] font-bold';
            }

            return (
              <label
                key={opt.key}
                className={`flex items-start gap-3.5 rounded-xl border px-4 py-3 transition duration-150 cursor-pointer min-h-[46px] ${optionClasses}`}
              >
                <input
                  type="radio"
                  name={`q-${question.number}`}
                  value={opt.key}
                  checked={checked}
                  onChange={() => onSelectAnswer(question.number, opt.key)}
                  className="sr-only"
                />
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-xs transition ${keyBadgeClasses}`}
                >
                  {opt.key}
                </span>
                <span className={`flex-1 ${fontScale === 'xl' ? 'text-lg' : fontScale === 'lg' ? 'text-[1.03rem]' : 'text-[0.95rem]'} leading-snug`}>
                  {opt.text}
                </span>
              </label>
            );
          })}
        </fieldset>

        {/* Footer Action: BUKA PEMBAHASAN */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
          <p className="text-xs text-slate-400">
            {isAnswered ? (
              <span>
                Jawaban dipilih: <strong className="font-mono text-cyan-300">{selectedAnswer}</strong>
              </span>
            ) : (
              <span>Belum dijawab</span>
            )}
          </p>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenExplanation(question);
            }}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E5B95C]/55 bg-[#E5B95C]/12 px-4 py-2 text-xs font-bold tracking-wide text-[#FDE68A] transition hover:border-[#E5B95C] hover:bg-[#E5B95C]/22 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <BookOpenCheck className="h-4 w-4 text-[#E5B95C]" />
            <span>BUKA PEMBAHASAN</span>
          </button>
        </div>
      </div>
    </article>
  );
}
