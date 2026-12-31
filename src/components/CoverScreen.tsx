import { useState } from 'react';
import { ArrowRight, BookOpenCheck, Maximize2, Minimize2, PlayCircle, RotateCcw } from 'lucide-react';
import { APP_SUBTITLE, APP_TEACHER, APP_TITLE } from '../data/examData';
import { SLIDE_MOTIVATIONS } from '../data/motivations';

const COVER_IMAGE_PATH = '/src/assets/images/snbt_literacy_cover_hero_1798694442501.jpg';

interface CoverScreenProps {
  onStart: () => void;
  hasExistingProgress: boolean;
  answeredCount: number;
  onRequestReset: () => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export function CoverScreen({
  onStart,
  hasExistingProgress,
  answeredCount,
  onRequestReset,
  isFullscreen,
  onToggleFullscreen,
}: CoverScreenProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#040812] text-[#F1F5F9] overflow-x-clip">
      {/* Subtle ambient deep-navy radiance */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_70%_55%_at_75%_25%,rgba(14,165,233,0.12),transparent_65%),radial-gradient(ellipse_60%_50%_at_18%_80%,rgba(229,185,92,0.07),transparent_60%)]"
      />

      {/* Minimal Top Bar */}
      <header className="relative z-10 w-full border-b border-slate-800/80 bg-[#040812]/80 backdrop-blur-md">
        <div className="wave-hairline w-full" aria-hidden="true" />
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 md:px-10">
          <p className="text-sm font-medium text-cyan-200/90 leading-snug max-w-2xl">
            {SLIDE_MOTIVATIONS.cover.header}
          </p>
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk layar penuh'}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700/80 bg-[#0b1428] px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5 text-cyan-300" />
                <span>Keluar Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5 text-cyan-300" />
                <span>Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Hero */}
      <main className="relative z-10 flex-1 flex items-center">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-10 px-6 py-10 md:px-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
          {/* Left Column: Dominant Brand Typography & CTA */}
          <div className="flex flex-col justify-center lg:col-span-6 animate-cover-rise">
            <p className="text-sm font-semibold tracking-[0.14em] text-[#E5B95C]">
              {APP_SUBTITLE}
            </p>

            <h1 className="mt-4 text-[clamp(2rem,3.6vw,3.35rem)] font-extrabold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
              {APP_TITLE}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-3 text-sm text-slate-300">
              <span className="font-medium text-slate-100">Pengajar: {APP_TEACHER}</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>20 Soal HOTS</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span>Skor Simulasi IRT 200–800</span>
            </div>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-300/95">
              Latihan intensif literasi Bahasa Inggris berstandar SNBT 2027 dengan stimulus autentik
              berkelompok, pembahasan formal dan cara cepat, serta narator bilingual otomatis
              Indonesia–Inggris.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4 animate-cover-rise-delay-1">
              <button
                type="button"
                onClick={onStart}
                className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 px-8 py-4 text-base font-bold tracking-wide text-[#040812] shadow-[0_0_28px_-4px_rgba(34,211,238,0.5)] transition duration-200 hover:brightness-110 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 whitespace-nowrap cursor-pointer"
              >
                <PlayCircle className="h-5 w-5 text-[#040812]" />
                <span>{hasExistingProgress ? 'LANJUTKAN LATIHAN' : 'MULAI LATIHAN'}</span>
                <ArrowRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              {hasExistingProgress && (
                <button
                  type="button"
                  onClick={onRequestReset}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0b1428] px-5 py-4 text-sm font-semibold text-slate-200 transition hover:border-[#E5B95C]/70 hover:text-white whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4 text-[#E5B95C]" />
                  <span>Reset Progres ({answeredCount}/20)</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Column: Bespoke Visual Illustration */}
          <div className="lg:col-span-6 flex items-stretch animate-cover-rise-delay-2">
            <div className="neon-wave-card w-full">
              <div className="neon-wave-card__inner relative overflow-hidden flex items-center justify-center min-h-[280px] lg:min-h-[420px]">
                {!imageFailed ? (
                  <>
                    <img
                      src={COVER_IMAGE_PATH}
                      alt="Ilustrasi literasi Bahasa Inggris, kecerdasan analitis, dan penalaran kritis"
                      referrerPolicy="no-referrer"
                      onError={() => setImageFailed(true)}
                      className="h-full w-full object-cover object-center opacity-95"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040812]/80 via-[#040812]/10 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-xs font-mono uppercase tracking-[0.14em] text-cyan-300">
                          Modul Terstruktur SNBT 2027
                        </p>
                        <p className="mt-1 text-sm font-medium text-white">
                          Forum Diskusi · Neurosains & Teater · Periklanan Digital
                        </p>
                      </div>
                      <p className="text-xs font-mono text-[#E5B95C] shrink-0">
                        20 Menit
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-4 p-10 text-center bg-gradient-to-br from-[#0b1730] via-[#060d1f] to-[#0d1c38] w-full h-full">
                    <BookOpenCheck className="h-14 w-14 text-cyan-300" />
                    <p className="text-lg font-semibold text-white">
                      Literasi Bahasa Inggris · Penalaran Kritis
                    </p>
                    <p className="max-w-xs text-sm text-slate-300">
                      3 kelompok stimulus autentik dengan 20 butir soal HOTS berkalibrasi 2PL IRT.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Compact Exam Spec Strip */}
      <section aria-label="Ringkasan struktur latihan" className="relative z-10 border-t border-slate-800/80 bg-[#060d1d]/70">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-5 md:grid-cols-4 md:px-10">
          <div>
            <p className="text-xs text-slate-400">Jumlah Butir</p>
            <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">20 Soal</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Kelompok Stimulus</p>
            <p className="mt-1 font-mono text-lg font-semibold text-cyan-300 tabular-nums">3 Slide</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Pembahasan</p>
            <p className="mt-1 text-lg font-semibold text-white">Formal & Cepat</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Estimasi Skor</p>
            <p className="mt-1 font-mono text-lg font-semibold text-[#E5B95C] tabular-nums">IRT 200–800</p>
          </div>
        </div>
      </section>

      {/* Footer Motivation */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-[#040812]">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-4 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between md:px-10">
          <p className="text-slate-300">{SLIDE_MOTIVATIONS.cover.footer}</p>
          <p className="font-mono text-slate-500 shrink-0">{APP_TEACHER} · SNBT 2027</p>
        </div>
      </footer>
    </div>
  );
}
