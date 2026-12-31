import type { QuestionItem, StimulusGroup } from '../types/exam';
import { GROUP_1_QUESTIONS, GROUP_1_STIMULUS } from './group1';
import { GROUP_2_QUESTIONS, GROUP_2_STIMULUS } from './group2';
import { GROUP_3_QUESTIONS, GROUP_3_STIMULUS } from './group3';

export const APP_TITLE = 'LITERASI DALAM BAHASA INGGRIS GACOR MISTER JONAS 3';
export const APP_SUBTITLE = 'TRY OUT & INTENSIVE PRACTICE SNBT 2027';
export const APP_TEACHER = 'MISTER JONAS';
export const EXAM_DURATION_SECONDS = 20 * 60; // 20 menit sesuai naskah PDF sumber

export const STIMULUS_GROUPS: StimulusGroup[] = [
  GROUP_1_STIMULUS,
  GROUP_2_STIMULUS,
  GROUP_3_STIMULUS,
];

export const ALL_QUESTIONS: QuestionItem[] = [
  ...GROUP_1_QUESTIONS,
  ...GROUP_2_QUESTIONS,
  ...GROUP_3_QUESTIONS,
];

export function getQuestionsByGroup(groupId: StimulusGroup['id']): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.groupId === groupId);
}

export function getSlideIndexForQuestion(questionNumber: number): number {
  const q = ALL_QUESTIONS.find((item) => item.number === questionNumber);
  if (!q) return 0;
  const idx = STIMULUS_GROUPS.findIndex((g) => g.id === q.groupId);
  return idx >= 0 ? idx : 0;
}
