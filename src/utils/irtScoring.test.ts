import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_QUESTIONS } from '../data/examData';
import type { OptionKey } from '../types/exam';
import {
  calculateIrtReport,
  estimateThetaEAP,
  thetaToSnbtScale,
  twoPlProbability,
} from './irtScoring';

test('2PL probability increases with theta and equals 0.5 when theta == b', () => {
  assert.equal(twoPlProbability(0.5, 1.4, 0.5), 0.5);
  assert.ok(twoPlProbability(1.5, 1.4, 0.5) > 0.5);
  assert.ok(twoPlProbability(-0.5, 1.4, 0.5) < 0.5);
});

test('EAP theta stays bounded and finite for 0/20 and 20/20', () => {
  const emptyAnswers: Record<number, OptionKey> = {};
  const allCorrect: Record<number, OptionKey> = {};
  for (const q of ALL_QUESTIONS) {
    allCorrect[q.number] = q.correctAnswer;
  }

  const zeroRes = estimateThetaEAP(ALL_QUESTIONS, emptyAnswers);
  const fullRes = estimateThetaEAP(ALL_QUESTIONS, allCorrect);

  assert.ok(Number.isFinite(zeroRes.theta) && zeroRes.theta < -1.0);
  assert.ok(Number.isFinite(fullRes.theta) && fullRes.theta > 1.0);
  assert.equal(thetaToSnbtScale(zeroRes.theta) >= 200, true);
  assert.equal(thetaToSnbtScale(fullRes.theta) <= 800, true);
});

test('2PL IRT rewards solving harder high-discrimination items more than easy items for identical raw score', () => {
  const byDifficulty = [...ALL_QUESTIONS].sort((x, y) => x.irtB - y.irtB);
  const easiestFive: Record<number, OptionKey> = {};
  const hardestFive: Record<number, OptionKey> = {};

  for (const q of byDifficulty.slice(0, 5)) {
    easiestFive[q.number] = q.correctAnswer;
  }
  for (const q of byDifficulty.slice(-5)) {
    hardestFive[q.number] = q.correctAnswer;
  }

  const easyReport = calculateIrtReport(ALL_QUESTIONS, easiestFive);
  const hardReport = calculateIrtReport(ALL_QUESTIONS, hardestFive);

  assert.equal(easyReport.correctCount, 5);
  assert.equal(hardReport.correctCount, 5);
  assert.ok(
    hardReport.theta > easyReport.theta,
    `Expected hard theta (${hardReport.theta}) > easy theta (${easyReport.theta})`
  );
  assert.ok(
    hardReport.score > easyReport.score,
    `Expected hard score (${hardReport.score}) > easy score (${easyReport.score})`
  );
});

test('calculateIrtReport counts correct, wrong, and unanswered accurately', () => {
  const sample: Record<number, OptionKey> = {
    1: ALL_QUESTIONS[0].correctAnswer,
    2: ALL_QUESTIONS[1].correctAnswer,
    3: ALL_QUESTIONS[2].correctAnswer === 'A' ? 'B' : 'A',
  };

  const report = calculateIrtReport(ALL_QUESTIONS, sample);
  assert.equal(report.totalQuestions, 20);
  assert.equal(report.correctCount, 2);
  assert.equal(report.wrongCount, 1);
  assert.equal(report.unansweredCount, 17);
  assert.equal(report.accuracyPercent, 10);
  assert.ok(report.competencies.length >= 4);
  assert.ok(report.recommendations.length >= 1);
});
