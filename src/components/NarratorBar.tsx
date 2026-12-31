import { Pause, Play, Square, Volume2 } from 'lucide-react';
import type { NarratorStatus } from '../hooks/useSpeechNarrator';

interface NarratorBarProps {
  status: NarratorStatus;
  activeLabel: string;
  activeLang: 'id-ID' | 'en-US' | null;
  rate: number;
  onChangeRate: (rate: number) => void;
  onPlayDefault: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

const SPEED_OPTIONS = [0.8, 0.95, 1.1, 1.25];

export function NarratorBar({
  status,
  activeLabel,
  activeLang,
  rate,
  onChangeRate,
  onPlayDefault,
  onPause,
  onResume,
  onStop,
}: NarratorBarProps) {
  if (status === 'unsupported') {
    return (
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <Volume2 className="h-4 w-4 text-slate-500 shrink-0" />
        <span>Narator suara tidak didukung browser ini.</span>
      </div>
    );
  }

  return (
    <div
      aria-label="Kontrol narator bilingual"
      className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-700/80 bg-[#081226] px-3 py-1.5"
    >
      <div className="flex items-center gap-2 pr-1">
        <Volume2 className="h-4 w-4 text-cyan-300 shrink-0" />
        <span className="hidden text-xs font-medium text-slate-300 xl:inline whitespace-nowrap">
          {activeLabel
            ? `${activeLabel} (${activeLang === 'en-US' ? 'EN' : 'ID'})`
            : 'Narator Bilingual'}
        </span>
      </div>

      {status === 'idle' && (
        <button
          type="button"
          onClick={onPlayDefault}
          className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-bold text-[#040812] transition hover:brightness-110 whitespace-nowrap cursor-pointer"
        >
          <Play className="h-3 w-3 fill-current" />
          <span>PUTAR</span>
        </button>
      )}

      {status === 'playing' && (
        <button
          type="button"
          onClick={onPause}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#E5B95C] px-3 py-1.5 text-xs font-bold text-[#040812] transition hover:brightness-110 whitespace-nowrap cursor-pointer"
        >
          <Pause className="h-3 w-3 fill-current" />
          <span>PAUSE</span>
        </button>
      )}

      {status === 'paused' && (
        <button
          type="button"
          onClick={onResume}
          className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-400 px-3 py-1.5 text-xs font-bold text-[#040812] transition hover:brightness-110 whitespace-nowrap cursor-pointer"
        >
          <Play className="h-3 w-3 fill-current" />
          <span>LANJUTKAN</span>
        </button>
      )}

      {(status === 'playing' || status === 'paused') && (
        <button
          type="button"
          onClick={onStop}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0d1830] px-2.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-rose-400/70 hover:text-white whitespace-nowrap cursor-pointer"
        >
          <Square className="h-3 w-3 fill-current" />
          <span>STOP</span>
        </button>
      )}

      <label className="flex items-center gap-1.5 text-xs text-slate-400 pl-1">
        <span className="sr-only">Kecepatan suara narator</span>
        <select
          value={rate}
          onChange={(e) => onChangeRate(Number(e.target.value))}
          aria-label="Kecepatan suara narator"
          className="rounded-lg border border-slate-700 bg-[#0d1830] px-2 py-1 font-mono text-xs text-slate-200 focus:border-cyan-400 focus:outline-none cursor-pointer"
        >
          {SPEED_OPTIONS.map((spd) => (
            <option key={spd} value={spd}>
              {spd.toFixed(2).replace(/\.00$/, '')}x
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
