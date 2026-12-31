import { Flag, X } from 'lucide-react';
import { STIMULUS_GROUPS } from '../data/examData';
import type { OptionKey } from '../types/exam';

interface QuestionNavigatorProps {
  answers: Record<number, OptionKey>;
  flagged: Record<number, boolean>;
  focusedQuestion: number;
  currentSlide: number;
  onJumpToQuestion: (questionNumber: number) => void;
  onJumpToSlide: (slideIndex: number) => void;
  compactDrawerOpen?: boolean;
  onCloseDrawer?: () => void;
}

export function QuestionNavigator({
  answers,
  flagged,
  focusedQuestion,
  currentSlide,
  onJumpToQuestion,
  onJumpToSlide,
  compactDrawerOpen,
  onCloseDrawer,
}: QuestionNavigatorProps) {
  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const unansweredCount = 20 - answeredCount;

  const content = (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-white">Navigasi Nomor Soal</h2>
          <p className="mt-0.5 text-xs text-slate-400 font-mono tabular-nums">
            Terjawab {answeredCount}/20 · Ragu {flaggedCount} · Kosong {unansweredCount}
          </p>
        </div>
        {onCloseDrawer && (
          <button
            type="button"
            onClick={onCloseDrawer}
            aria-label="Tutup navigasi soal"
            className="rounded-lg border border-slate-700 bg-[#0d1830] p-1.5 text-slate-300 hover:text-white cursor-pointer lg:hidden"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="space-y-3">
        {STIMULUS_GROUPS.map((group, slideIdx) => {
          const [start, end] = group.questionRange;
          const nums = Array.from({ length: end - start + 1 }, (_, i) => start + i);
          const isCurrentSlide = currentSlide === slideIdx;

          return (
            <div
              key={group.id}
              className={`rounded-xl border p-3 transition ${
                isCurrentSlide
                  ? 'border-cyan-500/45 bg-cyan-500/6'
                  : 'border-slate-800 bg-[#070f21]'
              }`}
            >
              <button
                type="button"
                onClick={() => {
                  onJumpToSlide(slideIdx);
                  onCloseDrawer?.();
                }}
                className="mb-2.5 flex w-full items-center justify-between gap-2 text-left cursor-pointer group"
              >
                <span className="text-xs font-semibold text-slate-200 group-hover:text-cyan-300 transition">
                  Slide {slideIdx + 1} · {group.type === 'forum-table' ? 'Tabel Forum' : 'Paired Texts'}
                </span>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums shrink-0">
                  {start}–{end}
                </span>
              </button>

              <div className="grid grid-cols-5 gap-1.5">
                {nums.map((num) => {
                  const isAnswered = answers[num] !== undefined;
                  const isFlagged = Boolean(flagged[num]);
                  const isFocused = focusedQuestion === num;

                  let btnClass =
                    'border-slate-700/90 bg-[#0b152a] text-slate-300 hover:border-cyan-400/70 hover:text-white';
                  if (isFlagged) {
                    btnClass = 'border-[#E5B95C] bg-[#E5B95C]/20 text-[#FDE68A] font-semibold';
                  } else if (isAnswered) {
                    btnClass = 'border-cyan-400/70 bg-cyan-500/25 text-white font-semibold';
                  }

                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => {
                        onJumpToQuestion(num);
                        onCloseDrawer?.();
                      }}
                      aria-label={`Buka soal ${num}${
                        isFlagged ? ', ditandai tinjau' : isAnswered ? ', sudah dijawab' : ', belum dijawab'
                      }`}
                      className={`relative flex h-9 items-center justify-center rounded-lg border font-mono text-xs tabular-nums transition cursor-pointer ${btnClass} ${
                        isFocused ? 'ring-2 ring-cyan-300 ring-offset-1 ring-offset-[#070f21]' : ''
                      }`}
                    >
                      {num}
                      {isFlagged && (
                        <Flag
                          aria-hidden="true"
                          className="absolute -top-1 -right-1 h-2.5 w-2.5 text-[#E5B95C] fill-[#E5B95C]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Compact Legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-800/80 pt-3 text-[11px] text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-cyan-400/70 bg-cyan-500/25" />
          Terjawab
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-[#E5B95C] bg-[#E5B95C]/20" />
          Ditandai
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm border border-slate-700 bg-[#0b152a]" />
          Belum dijawab
        </span>
      </div>
    </div>
  );

  if (compactDrawerOpen !== undefined) {
    if (!compactDrawerOpen) return null;
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Panel navigasi nomor soal"
        className="fixed inset-0 z-50 flex justify-end bg-[#02050d]/82"
        onClick={onCloseDrawer}
      >
        <div
          className="animate-panel-in h-full w-full max-w-xs overflow-y-auto border-l border-slate-700 bg-[#071022] p-5 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {content}
        </div>
      </div>
    );
  }

  return content;
}
