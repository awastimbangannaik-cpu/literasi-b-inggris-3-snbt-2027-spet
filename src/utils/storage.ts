import { EXAM_DURATION_SECONDS } from '../data/examData';
import type { ExamProgress } from '../types/exam';

const STORAGE_KEY = 'ldbi-mister-jonas-3-progress-v1';

export function createInitialProgress(): ExamProgress {
  return {
    answers: {},
    flagged: {},
    currentSlide: 0,
    focusedQuestion: 1,
    remainingSeconds: EXAM_DURATION_SECONDS,
    submitted: false,
    submittedAt: null,
  };
}

export function loadProgress(): ExamProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<ExamProgress>;
    return {
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: parsed.flagged && typeof parsed.flagged === 'object' ? parsed.flagged : {},
      currentSlide:
        typeof parsed.currentSlide === 'number' && parsed.currentSlide >= 0 && parsed.currentSlide <= 2
          ? parsed.currentSlide
          : 0,
      focusedQuestion:
        typeof parsed.focusedQuestion === 'number' && parsed.focusedQuestion >= 1 && parsed.focusedQuestion <= 20
          ? parsed.focusedQuestion
          : 1,
      remainingSeconds:
        typeof parsed.remainingSeconds === 'number' && parsed.remainingSeconds >= 0
          ? parsed.remainingSeconds
          : EXAM_DURATION_SECONDS,
      submitted: Boolean(parsed.submitted),
      submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : null,
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: ExamProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota or sandbox restrictions gracefully
  }
}

export function clearProgress(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage restrictions gracefully
  }
}
