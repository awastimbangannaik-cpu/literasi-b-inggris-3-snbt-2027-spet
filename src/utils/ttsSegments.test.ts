import test from 'node:test';
import assert from 'node:assert/strict';
import { buildBilingualSegments, detectLanguage, sanitizeForSpeech } from './ttsSegments';

test('detectLanguage differentiates Indonesian prose from English prose', () => {
  assert.equal(
    detectLanguage('Pembahasan ini menjelaskan alasan mengapa jawaban benar berdasarkan paragraf pertama.'),
    'id-ID'
  );
  assert.equal(
    detectLanguage('Which statement best captures the relationship between Text 1 and Text 2?'),
    'en-US'
  );
});

test('buildBilingualSegments switches voice for English quotes inside Indonesian explanations', () => {
  const input =
    'Frasa "distinctiveness alone determines which messages survive the scroll" berarti hanya keunikan yang bertahan.';
  const segments = buildBilingualSegments(input, 'id-ID');

  assert.ok(segments.length >= 3);
  assert.equal(segments[0].lang, 'id-ID');
  assert.equal(segments[1].lang, 'en-US');
  assert.ok(segments[1].text.includes('distinctiveness alone'));
  assert.equal(segments[2].lang, 'id-ID');
});

test('sanitizeForSpeech strips decorative symbols cleanly', () => {
  assert.equal(sanitizeForSpeech('A → B · C — D'), 'A, maka B. C, D');
});
