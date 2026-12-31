import { useCallback, useEffect, useRef, useState } from 'react';
import {
  buildBilingualSegments,
  selectPreferredVoice,
  type SpeechSegment,
} from '../utils/ttsSegments';

export type NarratorStatus = 'idle' | 'playing' | 'paused' | 'unsupported';

export interface SpeakTrackOptions {
  label: string;
  segments: SpeechSegment[];
}

export function useSpeechNarrator() {
  const [status, setStatus] = useState<NarratorStatus>(() =>
    typeof window !== 'undefined' && 'speechSynthesis' in window ? 'idle' : 'unsupported'
  );
  const [rate, setRate] = useState<number>(0.95);
  const [activeLabel, setActiveLabel] = useState<string>('');
  const [activeLang, setActiveLang] = useState<'id-ID' | 'en-US' | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const queueRef = useRef<SpeechSegment[]>([]);
  const indexRef = useRef<number>(0);
  const runIdRef = useRef<number>(0);
  const rateRef = useRef<number>(rate);

  useEffect(() => {
    rateRef.current = rate;
  }, [rate]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    const synth = window.speechSynthesis;

    const loadVoices = () => {
      setVoices(synth.getVoices());
    };
    loadVoices();
    synth.addEventListener('voiceschanged', loadVoices);
    return () => {
      synth.removeEventListener('voiceschanged', loadVoices);
      runIdRef.current += 1;
      synth.cancel();
    };
  }, []);

  const stop = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    runIdRef.current += 1;
    queueRef.current = [];
    indexRef.current = 0;
    window.speechSynthesis.cancel();
    setStatus('idle');
    setActiveLabel('');
    setActiveLang(null);
  }, []);

  const speakNext = useCallback(
    (runId: number) => {
      if (runId !== runIdRef.current) return;
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

      const next = queueRef.current[indexRef.current];
      if (!next) {
        setStatus('idle');
        setActiveLabel('');
        setActiveLang(null);
        return;
      }

      const utterance = new SpeechSynthesisUtterance(next.text);
      utterance.lang = next.lang;
      utterance.rate = rateRef.current;
      utterance.pitch = 1.0;

      const availableVoices = voices.length ? voices : window.speechSynthesis.getVoices();
      const matchedVoice = selectPreferredVoice(availableVoices, next.lang);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      setActiveLang(next.lang);

      utterance.onend = () => {
        if (runId !== runIdRef.current) return;
        indexRef.current += 1;
        speakNext(runId);
      };

      utterance.onerror = () => {
        if (runId !== runIdRef.current) return;
        indexRef.current += 1;
        speakNext(runId);
      };

      window.speechSynthesis.speak(utterance);
    },
    [voices]
  );

  const playSegments = useCallback(
    ({ label, segments }: SpeakTrackOptions) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setStatus('unsupported');
        return;
      }
      const cleaned = segments.filter((s) => s.text.trim().length > 0);
      if (!cleaned.length) return;

      runIdRef.current += 1;
      const myRun = runIdRef.current;
      window.speechSynthesis.cancel();

      queueRef.current = cleaned;
      indexRef.current = 0;
      setActiveLabel(label);
      setStatus('playing');
      speakNext(myRun);
    },
    [speakNext]
  );

  const playText = useCallback(
    (label: string, text: string, defaultLang: 'id-ID' | 'en-US' = 'id-ID') => {
      const segments = buildBilingualSegments(text, defaultLang);
      playSegments({ label, segments });
    },
    [playSegments]
  );

  const pause = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
      setStatus('paused');
    }
  }, []);

  const resume = useCallback(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setStatus('playing');
    }
  }, []);

  return {
    status,
    rate,
    setRate,
    activeLabel,
    activeLang,
    playSegments,
    playText,
    pause,
    resume,
    stop,
  };
}
