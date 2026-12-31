export interface SpeechSegment {
  text: string;
  lang: 'id-ID' | 'en-US';
}

const INDONESIAN_MARKERS = new Set([
  'yang',
  'dan',
  'atau',
  'pada',
  'dengan',
  'untuk',
  'dalam',
  'dari',
  'tidak',
  'bukan',
  'adalah',
  'merupakan',
  'bahwa',
  'karena',
  'sehingga',
  'tetapi',
  'namun',
  'hanya',
  'juga',
  'lebih',
  'paling',
  'dapat',
  'harus',
  'soal',
  'pilihan',
  'jawaban',
  'benar',
  'salah',
  'pembahasan',
  'kalimat',
  'paragraf',
  'teks',
  'penulis',
  'pertanyaan',
  'stimulasi',
  'stimulus',
  'konteks',
  'opsi',
  'secara',
  'sebagai',
  'ini',
  'itu',
  'tersebut',
  'akan',
  'sudah',
  'telah',
  'belum',
  'bila',
  'ketika',
  'saat',
  'oleh',
  'ke',
  'di',
  'menguji',
  'merujuk',
  'menunjukkan',
  'menjelaskan',
  'menyatakan',
  'memiliki',
  'kata',
  'frasa',
  'arti',
  'makna',
  'langkah',
  'cepat',
  'cari',
  'coret',
  'eliminasi',
  'perhatikan',
  'fokus',
  'kesimpulan',
  'alasan',
  'contoh',
  'strategi',
  'tips',
  'hindari',
  'jangan',
]);

const ENGLISH_MARKERS = new Set([
  'the',
  'and',
  'or',
  'that',
  'this',
  'with',
  'from',
  'into',
  'which',
  'what',
  'when',
  'where',
  'while',
  'whereas',
  'however',
  'because',
  'although',
  'whether',
  'their',
  'they',
  'them',
  'there',
  'these',
  'those',
  'does',
  'have',
  'has',
  'had',
  'been',
  'were',
  'are',
  'was',
  'will',
  'would',
  'could',
  'should',
  'about',
  'more',
  'most',
  'only',
  'than',
  'between',
  'across',
  'through',
  'beyond',
  'before',
  'after',
  'during',
  'without',
  'within',
  'against',
  'among',
  'not',
  'never',
  'always',
  'also',
  'such',
  'each',
  'both',
  'other',
  'every',
  'users',
  'actors',
  'social',
  'media',
  'advertising',
  'brain',
  'text',
  'paragraph',
  'meaning',
  'statement',
  'question',
]);

export function sanitizeForSpeech(raw: string): string {
  return raw
    .replace(/[_*#`~]+/g, ' ')
    .replace(/\s*·\s*/g, '. ')
    .replace(/\s*[→⇒➔]\s*/g, ', maka ')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\s+([,.!?;:])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function detectLanguage(
  text: string,
  fallback: 'id-ID' | 'en-US' = 'id-ID'
): 'id-ID' | 'en-US' {
  const words = text
    .toLowerCase()
    .replace(/[^a-z\s'-]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 2);

  if (words.length === 0) return fallback;

  let idScore = 0;
  let enScore = 0;

  for (const w of words) {
    if (INDONESIAN_MARKERS.has(w)) idScore += 2;
    if (ENGLISH_MARKERS.has(w)) enScore += 2;
  }

  if (idScore === enScore) return fallback;
  return idScore > enScore ? 'id-ID' : 'en-US';
}

/**
 * Splits text into natural bilingual speech segments so that English quotes
 * inside Indonesian explanations are pronounced with an English voice,
 * while keeping short prose smooth and avoiding erratic voice thrashing.
 */
export function buildBilingualSegments(
  rawText: string,
  defaultLang: 'id-ID' | 'en-US' = 'id-ID'
): SpeechSegment[] {
  const cleaned = sanitizeForSpeech(rawText);
  if (!cleaned) return [];

  if (defaultLang === 'en-US') {
    return [{ text: cleaned, lang: 'en-US' }];
  }

  // Split around quoted phrases ("..." or “...”) to switch voice naturally
  const parts = cleaned.split(/("([^"]{3,})"|“([^”]{3,})”)/g);
  const rawSegments: SpeechSegment[] = [];

  let i = 0;
  while (i < parts.length) {
    const outer = parts[i];
    if (outer && outer.trim()) {
      const cleanOuter = outer.trim();
      const lang = detectLanguage(cleanOuter, defaultLang);
      rawSegments.push({ text: cleanOuter, lang });
    }
    const quoted = parts[i + 2] || parts[i + 3];
    if (quoted && quoted.trim()) {
      const cleanQuoted = quoted.trim();
      const lang = detectLanguage(cleanQuoted, 'en-US');
      rawSegments.push({ text: cleanQuoted, lang });
    }
    i += 4;
  }

  // Merge adjacent segments with identical language
  const merged: SpeechSegment[] = [];
  for (const seg of rawSegments) {
    const normalized = seg.text.trim();
    if (!normalized) continue;
    const prev = merged[merged.length - 1];
    if (prev && prev.lang === seg.lang) {
      prev.text = `${prev.text} ${normalized}`.replace(/\s+/g, ' ');
    } else {
      merged.push({ text: normalized, lang: seg.lang });
    }
  }

  return merged;
}

export function selectPreferredVoice(
  voices: SpeechSynthesisVoice[],
  targetLang: 'id-ID' | 'en-US'
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  const langPrefix = targetLang === 'id-ID' ? 'id' : 'en';
  const candidates = voices.filter((v) =>
    v.lang.toLowerCase().startsWith(langPrefix)
  );

  if (!candidates.length) {
    return targetLang === 'id-ID'
      ? voices.find((v) => v.lang.toLowerCase().includes('ms')) ?? voices[0]
      : voices[0];
  }

  const preferredKeywords =
    targetLang === 'id-ID'
      ? ['google bahasa', 'gadis', 'ardi', 'damayanti', 'id-id']
      : ['google us', 'natural', 'samantha', 'daniel', 'aria', 'en-us', 'en-gb'];

  for (const kw of preferredKeywords) {
    const match = candidates.find(
      (v) =>
        v.name.toLowerCase().includes(kw) || v.lang.toLowerCase().includes(kw)
    );
    if (match) return match;
  }

  return candidates[0];
}
