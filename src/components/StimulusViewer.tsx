import type { ReactNode } from 'react';
import { BookOpen, MessageSquareText, Volume2 } from 'lucide-react';
import type { ReadingFontScale, StimulusGroup, TextParagraph } from '../types/exam';

interface StimulusViewerProps {
  group: StimulusGroup;
  fontScale: ReadingFontScale;
  onNarrateStimulus: () => void;
  isNarratingThis: boolean;
}

function renderFormattedParagraph(paragraph: TextParagraph): ReactNode {
  const { text, italicPhrase, quotePhrase } = paragraph;

  if (italicPhrase && text.includes(italicPhrase)) {
    const idx = text.indexOf(italicPhrase);
    const before = text.slice(0, idx);
    const after = text.slice(idx + italicPhrase.length);
    return (
      <>
        {before}
        <em className="font-semibold italic text-cyan-200 underline decoration-cyan-400/70 decoration-2 underline-offset-4">
          {italicPhrase}
        </em>
        {after}
      </>
    );
  }

  if (quotePhrase && text.includes(quotePhrase)) {
    const idx = text.indexOf(quotePhrase);
    const before = text.slice(0, idx);
    const after = text.slice(idx + quotePhrase.length);
    return (
      <>
        {before}
        <mark className="rounded bg-sky-500/15 px-1 py-0.5 text-sky-100 underline decoration-[#E5B95C]/70 decoration-dotted underline-offset-4">
          {quotePhrase}
        </mark>
        {after}
      </>
    );
  }

  return text;
}

export function StimulusViewer({
  group,
  fontScale,
  onNarrateStimulus,
  isNarratingThis,
}: StimulusViewerProps) {
  const scaleClass = `reading-scale-${fontScale}`;

  return (
    <section
      aria-label={group.title}
      className="flex flex-col rounded-2xl border border-slate-700/70 bg-[#081124] overflow-hidden shadow-[0_12px_36px_-18px_rgba(2,6,23,0.9)] h-full"
    >
      {/* Stimulus Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0b152b] px-5 py-3.5">
        <div className="flex items-center gap-3 min-w-0">
          {group.type === 'forum-table' ? (
            <MessageSquareText className="h-4.5 w-4.5 text-cyan-300 shrink-0" />
          ) : (
            <BookOpen className="h-4.5 w-4.5 text-cyan-300 shrink-0" />
          )}
          <div className="min-w-0">
            <h2 className="text-base font-bold text-white leading-tight truncate">
              {group.title}
            </h2>
            <p className="text-xs text-slate-400 truncate">{group.subtitle}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onNarrateStimulus}
          aria-label={`Putar narator untuk ${group.title}`}
          className={`inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-semibold transition whitespace-nowrap shrink-0 cursor-pointer ${
            isNarratingThis
              ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
              : 'border-slate-700 bg-[#0f1c38] text-slate-200 hover:border-cyan-400/60 hover:text-white'
          }`}
        >
          <Volume2 className="h-3.5 w-3.5 text-cyan-300" />
          <span>{isNarratingThis ? 'Sedang Dibaca' : 'Baca Stimulus'}</span>
        </button>
      </div>

      {/* Scrollable Body */}
      <div className="reading-scroll flex-1 overflow-y-auto px-5 py-5 md:px-6 md:py-6">
        {group.type === 'forum-table' ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold text-white">{group.forumTitle}</h3>
              <span className="font-mono text-xs text-[#E5B95C]">
                Format: Tabel Utas Forum
              </span>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-700/80">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-700 bg-[#0f1d3a]">
                    <th
                      scope="col"
                      className="w-[22%] min-w-[118px] px-4 py-3 text-xs font-semibold tracking-wide text-cyan-200"
                    >
                      Penulis & Tanggal
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-xs font-semibold tracking-wide text-cyan-200"
                    >
                      Pesan Forum
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/90">
                  {group.forumRows.map((row) => (
                    <tr
                      key={row.author}
                      className={
                        row.isStarter
                          ? 'bg-cyan-500/10'
                          : 'bg-[#070f21] odd:bg-[#091327] transition-colors hover:bg-[#0e1b35]'
                      }
                    >
                      <td className="align-top px-4 py-4">
                        <p
                          className={`font-semibold ${
                            row.isStarter ? 'text-[#E5B95C]' : 'text-white'
                          } text-sm`}
                        >
                          {row.author}
                          {row.isStarter ? ' · Pemantik' : ''}
                        </p>
                        <p className="mt-1 font-mono text-xs text-slate-400 tabular-nums">
                          {row.date}
                        </p>
                      </td>
                      <td
                        className={`align-top px-4 py-4 text-slate-100 ${scaleClass} ${
                          row.isStarter ? 'font-semibold text-white' : ''
                        }`}
                      >
                        {row.content}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {group.passages.map((passage, pIdx) => (
              <article
                key={passage.label}
                className={pIdx > 0 ? 'border-t border-slate-800 pt-7' : ''}
              >
                <div className="mb-4">
                  <div className="flex flex-wrap items-baseline gap-2.5">
                    <h3 className="text-xl font-bold text-cyan-300">{passage.label}</h3>
                    {passage.subtitle && (
                      <span className="text-sm font-medium text-slate-300">
                        {passage.subtitle}
                      </span>
                    )}
                  </div>
                </div>

                <div className={`space-y-4 text-[#E8EEF8] ${scaleClass}`}>
                  {passage.paragraphs.map((para) => (
                    <div key={para.number} className="flex gap-3">
                      <span
                        aria-label={`Paragraf ${para.number}`}
                        className="mt-1 w-6 shrink-0 font-mono text-xs font-medium text-slate-500 tabular-nums select-none"
                      >
                        P{para.number}
                      </span>
                      <p className="flex-1 text-left">
                        {renderFormattedParagraph(para)}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="mt-6 border-t border-slate-800/80 pt-3 text-xs text-slate-400 italic">
          {group.sourceNote}
        </p>
      </div>
    </section>
  );
}
