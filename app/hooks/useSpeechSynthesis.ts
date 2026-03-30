"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SpeechOptions } from "@/app/types";

interface UseSpeechSynthesisReturn {
  speak: (text: string, options?: SpeechOptions) => void;
  cancel: () => void;
  isSpeaking: boolean;
  isReady: boolean;
  error: string | null;
}

export function useSpeechSynthesis(): UseSpeechSynthesisReturn {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const synthRef = useRef<SpeechSynthesis | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      synthRef.current = window.speechSynthesis;
      setIsReady(true);

      const loadVoices = () => {
        const voices = synthRef.current?.getVoices() || [];
        const ptBrVoice = voices.find(
          (voice) =>
            voice.lang.startsWith("pt") ||
            voice.lang.includes("BR") ||
            voice.lang.includes("pt-BR")
        );

        if (!ptBrVoice && voices.length > 0) {
          console.warn(
            "Portuguese voice not found. Available voices:",
            voices.map((v) => `${v.name} (${v.lang})`)
          );
        }
      };

      if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = loadVoices;
      }
      loadVoices();
    } else {
      setError("Speech synthesis not supported in this browser");
    }

    return () => {
      if (synthRef.current) {
        synthRef.current.cancel();
      }
    };
  }, []);

  const speak = useCallback(
    (text: string, options: SpeechOptions = {}) => {
      if (!synthRef.current) {
        console.warn("Speech synthesis not initialized");
        return;
      }

      synthRef.current.cancel();

      const utterance = new SpeechSynthesisUtterance(text);

      utterance.lang = "pt-BR";
      utterance.rate = options.rate ?? 0.7;
      utterance.pitch = options.pitch ?? 1.0;
      utterance.volume = 1.0;

      const voices = synthRef.current.getVoices();
      const ptBrVoice = voices.find(
        (voice) =>
          voice.lang.startsWith("pt") ||
          voice.lang.includes("BR") ||
          voice.lang.includes("pt-BR")
      );

      if (ptBrVoice) {
        utterance.voice = ptBrVoice;
      } else {
        console.warn("No Portuguese voice found, using default");
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        utteranceRef.current = null;
      };

      utterance.onerror = (event) => {
        console.error("Speech synthesis error:", event.error);
        setIsSpeaking(false);
        if (event.error !== "canceled" && event.error !== "interrupted") {
          setError(`Speech error: ${event.error}`);
        }
        utteranceRef.current = null;
      };

      utteranceRef.current = utterance;
      synthRef.current.speak(utterance);
    },
    []
  );

  const cancel = useCallback(() => {
    if (synthRef.current) {
      synthRef.current.cancel();
      setIsSpeaking(false);
      utteranceRef.current = null;
    }
  }, []);

  return { speak, cancel, isSpeaking, isReady, error };
}
