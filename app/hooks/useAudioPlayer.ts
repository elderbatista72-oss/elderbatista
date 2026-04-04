"use client";

import { useRef, useCallback, useState, useEffect } from "react";
import { getPreloadedAudio } from "./useAssetPreloader";
import { VALID_SYLLABLES_SET } from "../utils/SyllableValidator";

interface UseAudioPlayerReturn {
  play: (letter: string, name?: string, assetIndex?: number) => Promise<void>;
  playLetterSound: (letter: string) => Promise<void>;
  playSyllable: (syllable: string) => Promise<void>;
  playError: () => Promise<void>;
  stop: () => void;
  isPlaying: boolean;
  error: string | null;
  audioDuration: number;
}

export function useAudioPlayer(): UseAudioPlayerReturn {
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioDuration, setAudioDuration] = useState(0);

  useEffect(() => {
    return () => {
      if (activeAudioRef.current) {
        activeAudioRef.current.pause();
        activeAudioRef.current = null;
      }
    };
  }, []);

  const playPreloadedAudio = useCallback(async (audioPath: string): Promise<void> => {
    setError(null);
    
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
    }

    const preloaded = getPreloadedAudio(audioPath);
    
    if (preloaded) {
      activeAudioRef.current = preloaded.cloneNode() as HTMLAudioElement;
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current.onloadedmetadata = () => {
        setAudioDuration(activeAudioRef.current?.duration || 0);
      };
      try {
        setIsPlaying(true);
        await activeAudioRef.current.play();
        activeAudioRef.current.onended = () => setIsPlaying(false);
      } catch {
        setIsPlaying(false);
      }
    } else {
      const audio = new Audio(audioPath);
      audio.onloadedmetadata = () => {
        setAudioDuration(audio.duration || 0);
      };
      activeAudioRef.current = audio;
      try {
        setIsPlaying(true);
        await audio.play();
        audio.onended = () => setIsPlaying(false);
      } catch {
        setIsPlaying(false);
      }
    }
  }, []);

  const play = useCallback(async (letter: string, name?: string, assetIndex?: number) => {
    let audioPath = "";

    if (name && assetIndex !== undefined) {
      const normalizedName = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ç/g, "c").replace(/á/g, "a").replace(/é/g, "e").replace(/í/g, "i").replace(/ó/g, "o").replace(/ú/g, "u").replace(/ã/g, "a").replace(/õ/g, "o");
      audioPath = `/assets/sons/${letter.toUpperCase()}_${normalizedName}.mp3`;
    } else if (letter.length === 2) {
      const upperLetter = letter.toUpperCase();
      if (!VALID_SYLLABLES_SET.has(upperLetter)) {
        return;
      }
      const firstLetter = letter[0].toUpperCase();
      audioPath = `/assets/sons/silabas/${firstLetter}_${letter.toLowerCase()}.mp3`;
    } else {
      audioPath = `/assets/sons/${letter.toUpperCase()}.mp3`;
    }

    await playPreloadedAudio(audioPath);
  }, [playPreloadedAudio]);

  const playLetterSound = useCallback(async (letter: string): Promise<void> => {
    const letterUpper = letter.toUpperCase();
    const audioPath = `/assets/sons/letras/${letterUpper}.mp3`;
    try {
      await playPreloadedAudio(audioPath);
    } catch {
      // Silently fail for letter sounds - not critical
    }
  }, [playPreloadedAudio]);

  const playSyllable = useCallback(async (syllable: string) => {
    const upperSyllable = syllable.toUpperCase();
    if (!VALID_SYLLABLES_SET.has(upperSyllable)) {
      return;
    }
    const firstLetter = syllable[0].toUpperCase();
    const normalizedSyllable = syllable.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const audioPath = `/assets/sons/silabas/${firstLetter}_${normalizedSyllable}.mp3`;

    await playPreloadedAudio(audioPath);
  }, [playPreloadedAudio]);

  const playError = useCallback(async () => {
    const audioPath = "/assets/sons/silabas/Aviso.mp3";
    await playPreloadedAudio(audioPath);
  }, [playPreloadedAudio]);

  const stop = useCallback(() => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, []);

  return { play, playLetterSound, playSyllable, playError, stop, isPlaying, error, audioDuration };
}
