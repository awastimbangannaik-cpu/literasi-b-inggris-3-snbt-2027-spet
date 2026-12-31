import type { SlideMotivation } from '../types/exam';

/**
 * Unique witty Indonesian motivational lines for every single screen and slide.
 * Zero duplicated sentences across headers or footers.
 */
export const SLIDE_MOTIVATIONS: Record<
  'cover' | 'slide-1' | 'slide-2' | 'slide-3' | 'results',
  SlideMotivation
> = {
  cover: {
    header: 'SNBT 2027 makin dekat — saatnya otak dipanaskan, bukan cuma mie instan.',
    footer: 'Nilai bagus bukan turun dari langit, tapi dari kebiasaan membaca teks yang bikin ngantuk jadi tajam.',
  },
  'slide-1': {
    header: 'Jangan takut forum panjang; yang bahaya itu grup keluarga yang nggak pernah berhenti kirim stiker.',
    footer: 'Fokus membaca, tajam menganalisis, dan jangan biarkan distraktor memperdaya!',
  },
  'slide-2': {
    header: 'Kalau teks neurosains bikin kening berkerut, tenang — itu tanda sinapsis kamu sedang nge-gym.',
    footer: 'Sherlock Holmes juga baca dua kali sebelum menebak; jangan asal klik seperti memilih menu makan siang.',
  },
  'slide-3': {
    header: 'Grammar boleh bikin pusing, iklan di feed boleh bikin jenuh, tapi skor SNBT harus tetap glowing.',
    footer: 'Satu paragraf terakhir sering menyimpan kunci kemenangan — tuntaskan dengan kepala dingin!',
  },
  results: {
    header: 'Angka hanyalah potret hari ini; strategi belajar besok yang menentukan kursi PTN impianmu.',
    footer: 'Tinjau tiap pembahasan seperti seorang analis: jatuh satu kali wajar, terkecoh jebakan yang sama jangan!',
  },
};
