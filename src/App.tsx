import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  Send,
} from 'lucide-react';
import { ConfirmModal } from './components/ConfirmModal';
import { CoverScreen } from './components/CoverScreen';
import { ExplanationModal } from './components/ExplanationModal';
import { NarratorBar } from './components/NarratorBar';
import { QuestionCard } from './components/QuestionCard';
import { QuestionNavigator } from './components/QuestionNavigator';
import { ResultsReport } from './components/ResultsReport';
import { StimulusViewer } from './components/StimulusViewer';
import {
  ALL_QUESTIONS,
  APP_TEACHER,
  APP_TITLE,
  STIMULUS_GROUPS,
  getQuestionsByGroup,
  getSlideIndexForQuestion,
} from './data/examData';
import { SLIDE_MOTIVATIONS } from './data/motivations';
import { useFullscreen } from './hooks/useFullscreen';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import type {
  AppView,
  ExamProgress,
  OptionKey,
  QuestionItem,
  ReadingFontScale,
  StimulusGroup,
} from './types/exam';
import { calculateIrtReport } from './utils/irtScoring';
import { clearProgress, createInitialProgress, loadProgress, saveProgress } from './utils/storage';
import { buildBilingualSegments, type SpeechSegment } from './utils/ttsSegments';

function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function buildStimulusSpeechSegments(group: StimulusGroup): SpeechSegment[] {
  const segs: SpeechSegment[] = [
    ...buildBilingualSegments(group.title, 'id-ID'),
  ];

  if (group.type === 'forum-table') {
    segs.push(...buildBilingualSegments(group.forumTitle, 'en-US'));
    for (const row of group.forumRows) {
      segs.push({
        text: `${row.author}, ${row.date}. ${row.content}`,
        lang: 'en-US',
      });
    }
  } else {
    for (const passage of group.passages) {
      segs.push({
        text: `${passage.label}. ${passage.subtitle ?? ''}`,
        lang: 'en-US',
      });
      for (const p of passage.paragraphs) {
        segs.push({ text: p.text, lang: 'en-US' });
      }
    }
  }
  return segs;
}

function buildQuestionSpeechSegments(question: QuestionItem): SpeechSegment[] {
  const optionsText = question.options
    .map((o) => `Option ${o.key}. ${o.text}.`)
    .join(' ');
  return [
    { text: `Soal nomor ${question.number}.`, lang: 'id-ID' },
    { text: question.stem, lang: 'en-US' },
    { text: optionsText, lang: 'en-US' },
  ];
}

function buildExplanationSpeechSegments(
  mode: 'formal' | 'fast',
  question: QuestionItem
): SpeechSegment[] {
  if (mode === 'formal') {
    const f = question.formalExplanation;
    const evalText = (['A', 'B', 'C', 'D', 'E'] as OptionKey[])
      .map((k) => `Pilihan ${k}. ${f.optionEvaluations[k]}`)
      .join(' ');
    const full = `Pembahasan formal soal nomor ${question.number}. Kunci jawaban ${question.correctAnswer}. Analisis stimulus: ${f.stimulusAnalysis} Informasi kunci: ${f.keyInformation} Maksud pertanyaan: ${f.questionIntent} Hubungan logis: ${f.logicalLink} Evaluasi pilihan: ${evalText} Kesimpulan: ${f.conclusion}`;
    return buildBilingualSegments(full, 'id-ID');
  }
  const fast = question.fastExplanation;
  const full = `Pembahasan cara cepat soal nomor ${question.number}. Kunci jawaban ${question.correctAnswer}. Strategi membaca cepat: ${fast.skimmingStrategy} Bagian relevan: ${fast.targetSection} Teknik eliminasi: ${fast.eliminationTip} Jalur efisien: ${fast.efficientPath} Tips SNBT: ${fast.snbtTip}`;
  return buildBilingualSegments(full, 'id-ID');
}

const FONT_SCALE_OPTIONS: Array<{ value: ReadingFontScale; label: string }> = [
  { value: 'sm', label: 'A-' },
  { value: 'md', label: 'A' },
  { value: 'lg', label: 'A+' },
  { value: 'xl', label: 'IFP' },
];

export default function App() {
  const [progress, setProgress] = useState<ExamProgress>(() => loadProgress());
  const [view, setView] = useState<AppView>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') return 'exam';
    }
    return 'cover';
  });
  const [fontScale, setFontScale] = useState<ReadingFontScale>('md');
  const [timerPaused, setTimerPaused] = useState(false);
  const [mobilePane, setMobilePane] = useState<'stimulus' | 'questions'>('stimulus');
  const [navDrawerOpen, setNavDrawerOpen] = useState(false);
  const [explanationQuestion, setExplanationQuestion] = useState<QuestionItem | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [confirmFinishOpen, setConfirmFinishOpen] = useState(false);

  const pendingScrollQuestionRef = useRef<number | null>(null);
  const questionsPaneRef = useRef<HTMLDivElement | null>(null);

  const narrator = useSpeechNarrator();
  const { isFullscreen, toggleFullscreen, notice: fullscreenNotice } = useFullscreen();

  // Persist exam progress cleanly to localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Soft countdown timer while actively inside exam view (no auto-lock)
  useEffect(() => {
    if (view !== 'exam' || timerPaused || progress.submitted) return;
    if (progress.remainingSeconds <= 0) return;
    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.remainingSeconds <= 0) return prev;
        return { ...prev, remainingSeconds: prev.remainingSeconds - 1 };
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [view, timerPaused, progress.submitted, progress.remainingSeconds]);

  const currentGroup = STIMULUS_GROUPS[progress.currentSlide] ?? STIMULUS_GROUPS[0];
  const currentQuestions = useMemo(
    () => getQuestionsByGroup(currentGroup.id),
    [currentGroup.id]
  );

  const answeredCount = Object.keys(progress.answers).length;
  const flaggedCount = Object.values(progress.flagged).filter(Boolean).length;
  const unansweredCount = ALL_QUESTIONS.length - answeredCount;
  const progressPercent = Math.round((answeredCount / ALL_QUESTIONS.length) * 100);

  const slideMotivation =
    progress.currentSlide === 0
      ? SLIDE_MOTIVATIONS['slide-1']
      : progress.currentSlide === 1
      ? SLIDE_MOTIVATIONS['slide-2']
      : SLIDE_MOTIVATIONS['slide-3'];

  const irtResult = useMemo(
    () => calculateIrtReport(ALL_QUESTIONS, progress.answers),
    [progress.answers]
  );

  // Scroll to target question after switching slides
  useEffect(() => {
    const target = pendingScrollQuestionRef.current;
    if (target === null || view !== 'exam') return;
    pendingScrollQuestionRef.current = null;
    window.setTimeout(() => {
      const el = document.getElementById(`question-${target}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  }, [progress.currentSlide, view]);

  const handleSelectAnswer = useCallback((questionNumber: number, option: OptionKey) => {
    setProgress((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionNumber]: option },
      focusedQuestion: questionNumber,
    }));
  }, []);

  const handleToggleFlag = useCallback((questionNumber: number) => {
    setProgress((prev) => ({
      ...prev,
      flagged: { ...prev.flagged, [questionNumber]: !prev.flagged[questionNumber] },
      focusedQuestion: questionNumber,
    }));
  }, []);

  const handleFocusQuestion = useCallback((questionNumber: number) => {
    setProgress((prev) =>
      prev.focusedQuestion === questionNumber
        ? prev
        : { ...prev, focusedQuestion: questionNumber }
    );
  }, []);

  const handleJumpToSlide = useCallback(
    (slideIndex: number) => {
      const clamped = Math.max(0, Math.min(STIMULUS_GROUPS.length - 1, slideIndex));
      narrator.stop();
      setProgress((prev) => ({
        ...prev,
        currentSlide: clamped,
        focusedQuestion: STIMULUS_GROUPS[clamped].questionRange[0],
      }));
      questionsPaneRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [narrator]
  );

  const handleJumpToQuestion = useCallback(
    (questionNumber: number) => {
      const targetSlide = getSlideIndexForQuestion(questionNumber);
      setMobilePane('questions');
      if (targetSlide !== progress.currentSlide) {
        pendingScrollQuestionRef.current = questionNumber;
        setProgress((prev) => ({
          ...prev,
          currentSlide: targetSlide,
          focusedQuestion: questionNumber,
        }));
      } else {
        setProgress((prev) => ({ ...prev, focusedQuestion: questionNumber }));
        const el = document.getElementById(`question-${questionNumber}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    },
    [progress.currentSlide]
  );

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    clearProgress();
    setProgress(createInitialProgress());
    setExplanationQuestion(null);
    setConfirmResetOpen(false);
    setTimerPaused(false);
    setMobilePane('stimulus');
    setView('exam');
    questionsPaneRef.current?.scrollTo({ top: 0 });
    window.scrollTo({ top: 0 });
  }, [narrator]);

  const handleConfirmFinish = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      submitted: true,
      submittedAt: new Date().toISOString(),
    }));
    setConfirmFinishOpen(false);
    setView('results');
    window.scrollTo({ top: 0 });
  }, [narrator]);

  const handleNarrateStimulus = useCallback(
    (group: StimulusGroup) => {
      const label = `Stimulus Slide ${group.slideNumber}`;
      narrator.playSegments({
        label,
        segments: buildStimulusSpeechSegments(group),
      });
    },
    [narrator]
  );

  const handleNarrateQuestion = useCallback(
    (question: QuestionItem) => {
      narrator.playSegments({
        label: `Soal ${question.number}`,
        segments: buildQuestionSpeechSegments(question),
      });
    },
    [narrator]
  );

  const handleNarrateExplanation = useCallback(
    (mode: 'formal' | 'fast', question: QuestionItem) => {
      const label =
        mode === 'formal'
          ? `Pembahasan Formal Soal ${question.number}`
          : `Pembahasan Cara Cepat Soal ${question.number}`;
      narrator.playSegments({
        label,
        segments: buildExplanationSpeechSegments(mode, question),
      });
    },
    [narrator]
  );

  if (view === 'cover') {
    return (
      <>
        <CoverScreen
          onStart={() => setView(progress.submitted ? 'results' : 'exam')}
          hasExistingProgress={answeredCount > 0 || progress.submitted}
          answeredCount={answeredCount}
          onRequestReset={() => setConfirmResetOpen(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />
        <ConfirmModal
          open={confirmResetOpen}
          tone="warning"
          title="Reset Seluruh Progres Latihan?"
          description="Seluruh jawaban yang sudah dipilih, tanda tinjau, waktu pengerjaan, dan posisi slide akan dihapus permanen dan dikembalikan ke Soal 1."
          statsLine={`Progres saat ini: ${answeredCount}/20 terjawab · ${flaggedCount} ditandai`}
          confirmLabel="Ya, Reset Semua"
          onConfirm={handleConfirmReset}
          onCancel={() => setConfirmResetOpen(false)}
        />
        {fullscreenNotice && (
          <div
            role="status"
            className="fixed bottom-6 right-6 z-50 rounded-xl border border-cyan-400/50 bg-[#081329] px-4 py-3 text-xs text-slate-100 shadow-2xl"
          >
            {fullscreenNotice}
          </div>
        )}
      </>
    );
  }

  if (view === 'results') {
    return (
      <>
        <ResultsReport
          result={irtResult}
          questions={ALL_QUESTIONS}
          answers={progress.answers}
          onReviewQuestion={(q) => setExplanationQuestion(q)}
          onBackToExam={() => setView('exam')}
          onRequestReset={() => setConfirmResetOpen(true)}
          isFullscreen={isFullscreen}
          onToggleFullscreen={toggleFullscreen}
        />
        <ExplanationModal
          question={explanationQuestion}
          selectedAnswer={
            explanationQuestion ? progress.answers[explanationQuestion.number] : undefined
          }
          onClose={() => setExplanationQuestion(null)}
          onNarrateExplanation={handleNarrateExplanation}
          activeNarratorLabel={narrator.activeLabel}
        />
        <ConfirmModal
          open={confirmResetOpen}
          tone="warning"
          title="Reset & Ulangi Try Out?"
          description="Seluruh jawaban dan riwayat laporan saat ini akan dihapus agar Anda dapat memulai ulang dari Soal 1 dengan kondisi bersih."
          statsLine={`Skor saat ini: ${irtResult.score} · ${answeredCount}/20 terjawab`}
          confirmLabel="Ya, Reset & Ulangi"
          onConfirm={handleConfirmReset}
          onCancel={() => setConfirmResetOpen(false)}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#040812] text-[#F1F5F9]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#040812]/95 backdrop-blur-md">
        <div className="wave-hairline w-full" aria-hidden="true" />
        <div className="mx-auto max-w-[1600px] px-4 py-2.5 md:px-6">
          {/* Row 1: App title + primary controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setView('cover')}
                className="text-left text-xs font-bold tracking-normal text-white hover:text-cyan-300 transition sm:text-sm truncate max-w-[260px] md:max-w-xl cursor-pointer"
              >
                {APP_TITLE}
              </button>
              <span aria-hidden="true" className="hidden text-slate-700 sm:inline">|</span>
              <span className="hidden text-xs font-mono text-[#E5B95C] sm:inline whitespace-nowrap">
                Slide {progress.currentSlide + 1}/{STIMULUS_GROUPS.length}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {/* Timer */}
              <div className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#081226] px-2.5 py-1.5 font-mono text-xs tabular-nums">
                <Clock
                  className={`h-3.5 w-3.5 ${
                    progress.remainingSeconds <= 180 ? 'text-rose-400' : 'text-cyan-300'
                  }`}
                />
                <span
                  className={
                    progress.remainingSeconds <= 180 ? 'text-rose-300 font-semibold' : 'text-white'
                  }
                >
                  {formatTimer(progress.remainingSeconds)}
                </span>
                <button
                  type="button"
                  onClick={() => setTimerPaused((p) => !p)}
                  aria-label={timerPaused ? 'Lanjutkan penghitung waktu' : 'Jeda penghitung waktu'}
                  className="ml-0.5 text-slate-400 hover:text-white cursor-pointer"
                >
                  {timerPaused ? (
                    <Play className="h-3 w-3 fill-current" />
                  ) : (
                    <Pause className="h-3 w-3 fill-current" />
                  )}
                </button>
              </div>

              {/* Font Scale */}
              <div
                className="hidden sm:inline-flex items-center rounded-lg border border-slate-700/80 bg-[#081226] p-0.5"
                role="group"
                aria-label="Ukuran teks bacaan"
              >
                {FONT_SCALE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFontScale(opt.value)}
                    aria-pressed={fontScale === opt.value}
                    className={`rounded-md px-2 py-1 text-[11px] font-semibold transition whitespace-nowrap cursor-pointer ${
                      fontScale === opt.value
                        ? 'bg-cyan-400 text-[#040812]'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Navigator Toggle */}
              <button
                type="button"
                onClick={() => setNavDrawerOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#081226] px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-cyan-400/60 hover:text-white whitespace-nowrap cursor-pointer"
              >
                <LayoutGrid className="h-3.5 w-3.5 text-cyan-300" />
                <span>Soal ({answeredCount}/20)</span>
              </button>

              {/* Fullscreen */}
              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Keluar layar penuh' : 'Masuk layar penuh'}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-[#081226] px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:border-cyan-400/60 hover:text-white whitespace-nowrap cursor-pointer"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-3.5 w-3.5 text-cyan-300" />
                ) : (
                  <Maximize2 className="h-3.5 w-3.5 text-cyan-300" />
                )}
                <span className="hidden md:inline">
                  {isFullscreen ? 'Keluar' : 'Fullscreen'}
                </span>
              </button>
            </div>
          </div>

          {/* Row 2: Unique Slide Motivation + Narrator + Progress */}
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-800/70 pt-2.5">
            <p className="text-xs font-medium text-cyan-200/90 leading-snug max-w-2xl">
              {slideMotivation.header}
            </p>
            <NarratorBar
              status={narrator.status}
              activeLabel={narrator.activeLabel}
              activeLang={narrator.activeLang}
              rate={narrator.rate}
              onChangeRate={narrator.setRate}
              onPlayDefault={() => handleNarrateStimulus(currentGroup)}
              onPause={narrator.pause}
              onResume={narrator.resume}
              onStop={narrator.stop}
            />
          </div>

          {/* Thin Progress Line */}
          <div
            className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-slate-800"
            role="progressbar"
            aria-label="Progres pengerjaan soal"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              style={{ width: `${progressPercent}%` }}
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-500 to-[#E5B95C] transition-all duration-300"
            />
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Pane Switcher */}
      <div className="flex items-center gap-2 border-b border-slate-800 bg-[#060e20] px-4 py-2 lg:hidden">
        <button
          type="button"
          onClick={() => setMobilePane('stimulus')}
          className={`flex-1 rounded-lg px-3 py-2 text-xs font-bold transition cursor-pointer ${
            mobilePane === 'stimulus'
              ? 'bg-cyan-400 text-[#040812]'
              : 'border border-slate-700 text-slate-300'
          }`}
        >
          Stimulus Bacaan
        </button>
        <button
          type="button"
          onClick={() => setMobilePane('questions')}
          className={`flex-1 rounded-lg px-3 py-2 text-xs font-bold transition cursor-pointer ${
            mobilePane === 'questions'
              ? 'bg-cyan-400 text-[#040812]'
              : 'border border-slate-700 text-slate-300'
          }`}
        >
          Soal {currentGroup.questionRange[0]}–{currentGroup.questionRange[1]}
        </button>
      </div>

      {/* Main Split-Pane Workspace */}
      <main className="mx-auto w-full max-w-[1600px] flex-1 px-4 py-5 md:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
          {/* Left Pane: Shared Stimulus (sticky internal scroll on desktop!) */}
          <div
            className={`${
              mobilePane === 'stimulus' ? 'block' : 'hidden'
            } lg:block lg:col-span-6 lg:sticky lg:top-[122px] lg:h-[calc(100vh-146px)] min-h-[420px]`}
          >
            <StimulusViewer
              group={currentGroup}
              fontScale={fontScale}
              onNarrateStimulus={() => handleNarrateStimulus(currentGroup)}
              isNarratingThis={
                narrator.status === 'playing' &&
                narrator.activeLabel === `Stimulus Slide ${currentGroup.slideNumber}`
              }
            />
          </div>

          {/* Right Pane: Grouped Question Cards */}
          <div
            ref={questionsPaneRef}
            className={`${
              mobilePane === 'questions' ? 'block' : 'hidden'
            } lg:block lg:col-span-6 space-y-5`}
          >
            {/* Compact Group Status Banner */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-800 bg-[#081226] px-4 py-3 text-xs">
              <div className="text-slate-300">
                Menampilkan{' '}
                <strong className="font-mono text-white tabular-nums">
                  Soal {currentGroup.questionRange[0]}–{currentGroup.questionRange[1]}
                </strong>{' '}
                ({currentQuestions.length} butir berbagi stimulus ini)
              </div>
              {progress.submitted && (
                <button
                  type="button"
                  onClick={() => setView('results')}
                  className="font-semibold text-[#E5B95C] hover:underline cursor-pointer"
                >
                  Lihat Laporan Skor ({irtResult.score})
                </button>
              )}
            </div>

            {currentQuestions.map((question) => (
              <QuestionCard
                key={question.number}
                question={question}
                selectedAnswer={progress.answers[question.number]}
                isFlagged={Boolean(progress.flagged[question.number])}
                isFocused={progress.focusedQuestion === question.number}
                isReviewMode={progress.submitted}
                fontScale={fontScale}
                isNarratingThis={
                  narrator.status === 'playing' &&
                  narrator.activeLabel === `Soal ${question.number}`
                }
                onSelectAnswer={handleSelectAnswer}
                onToggleFlag={handleToggleFlag}
                onOpenExplanation={(q) => setExplanationQuestion(q)}
                onNarrateQuestion={handleNarrateQuestion}
                onFocusQuestion={handleFocusQuestion}
              />
            ))}

            {/* Inline Quick Slide Navigation & Action Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#081226] p-4">
              <button
                type="button"
                disabled={progress.currentSlide === 0}
                onClick={() => handleJumpToSlide(progress.currentSlide - 1)}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0d1830] px-4 py-2.5 text-xs font-bold text-slate-100 transition hover:border-cyan-400/60 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4 text-cyan-300" />
                <span>SEBELUMNYA</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setConfirmResetOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0d1830] px-3.5 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-rose-400/70 hover:text-white whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-rose-300" />
                  <span>RESET PROGRES</span>
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmFinishOpen(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#E5B95C] to-amber-500 px-4 py-2.5 text-xs font-bold text-[#040812] transition hover:brightness-110 whitespace-nowrap cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>SELESAIKAN TRY OUT</span>
                </button>
              </div>

              <button
                type="button"
                disabled={progress.currentSlide === STIMULUS_GROUPS.length - 1}
                onClick={() => handleJumpToSlide(progress.currentSlide + 1)}
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-4 py-2.5 text-xs font-bold text-[#040812] transition hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
              >
                <span>BERIKUTNYA</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer Motivation */}
      <footer className="border-t border-slate-800/90 bg-[#040812]">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 py-3.5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between md:px-6">
          <p className="text-slate-300">{slideMotivation.footer}</p>
          <p className="inline-flex items-center gap-2 font-mono text-slate-500 shrink-0 tabular-nums">
            <Flag className="h-3 w-3 text-[#E5B95C]" />
            <span>
              {flaggedCount} ditandai · {answeredCount}/20 selesai · {APP_TEACHER}
            </span>
          </p>
        </div>
      </footer>

      {/* Question Navigator Drawer */}
      <QuestionNavigator
        answers={progress.answers}
        flagged={progress.flagged}
        focusedQuestion={progress.focusedQuestion}
        currentSlide={progress.currentSlide}
        onJumpToQuestion={handleJumpToQuestion}
        onJumpToSlide={handleJumpToSlide}
        compactDrawerOpen={navDrawerOpen}
        onCloseDrawer={() => setNavDrawerOpen(false)}
      />

      {/* Explanation Modal */}
      <ExplanationModal
        question={explanationQuestion}
        selectedAnswer={
          explanationQuestion ? progress.answers[explanationQuestion.number] : undefined
        }
        onClose={() => setExplanationQuestion(null)}
        onNarrateExplanation={handleNarrateExplanation}
        activeNarratorLabel={narrator.activeLabel}
      />

      {/* Reset Progress Confirmation */}
      <ConfirmModal
        open={confirmResetOpen}
        tone="warning"
        title="Reset Seluruh Progres Latihan?"
        description="Tindakan ini akan menghapus seluruh jawaban Anda, menghapus tanda tinjau, mereset waktu ke 20:00, dan mengembalikan posisi ke Soal 1."
        statsLine={`Terjawab: ${answeredCount}/20 · Ditandai: ${flaggedCount} · Kosong: ${unansweredCount}`}
        confirmLabel="Ya, Reset Progres"
        onConfirm={handleConfirmReset}
        onCancel={() => setConfirmResetOpen(false)}
      />

      {/* Finish Try Out Confirmation */}
      <ConfirmModal
        open={confirmFinishOpen}
        tone="primary"
        title="Selesaikan Try Out Sekarang?"
        description={
          unansweredCount > 0
            ? 'Masih ada soal yang belum dijawab. Sistem akan menghitung estimasi skor simulasi IRT 200–800 berdasarkan seluruh 20 butir soal.'
            : 'Semua 20 soal sudah terjawab. Lanjutkan untuk melihat laporan estimasi skor simulasi IRT 200–800 dan analisis kemampuan Anda.'
        }
        statsLine={`Terjawab: ${answeredCount}/20 · Belum dijawab: ${unansweredCount} · Ditandai: ${flaggedCount}`}
        confirmLabel="Ya, Selesaikan & Lihat Skor"
        onConfirm={handleConfirmFinish}
        onCancel={() => setConfirmFinishOpen(false)}
      />

      {/* Non-blocking Fullscreen notice */}
      {fullscreenNotice && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-50 rounded-xl border border-cyan-400/50 bg-[#081329] px-4 py-3 text-xs text-slate-100 shadow-2xl"
        >
          {fullscreenNotice}
        </div>
      )}
    </div>
  );
}
