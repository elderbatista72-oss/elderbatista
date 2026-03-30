"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { getAllWords, getRandomWord, generateOptions, validateAnswer, WordData } from "@/app/utils/wordGenerator";

interface UseWordGameReturn {
  currentWord: WordData | null;
  selectedSyllables: string[];
  options: string[];
  isCorrect: boolean | null;
  showResult: boolean;
  speakWord: () => void;
  selectSyllable: (syllable: string) => void;
  clearSelection: () => void;
  nextWord: () => void;
}

export function useWordGame(): UseWordGameReturn {
  const [allWords] = useState(() => getAllWords());
  const [currentWord, setCurrentWord] = useState<WordData | null>(null);
  const [selectedSyllables, setSelectedSyllables] = useState<string[]>([]);
  const [options, setOptions] = useState<string[]>([]);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showResult, setShowResult] = useState(false);
  const audioDurationRef = useRef(0);
  const { speak } = useSpeechSynthesis();

  const loadWord = useCallback((excludeLabel?: string) => {
    const word = getRandomWord(excludeLabel);
    const wordOptions = generateOptions(word.syllables, allWords, word.hasIsolatedLetter);
    setCurrentWord(word);
    setSelectedSyllables([]);
    setOptions(wordOptions);
    setIsCorrect(null);
    setShowResult(false);
  }, [allWords]);

  useEffect(() => {
    loadWord();
  }, [loadWord]);

  const speakWord = useCallback(() => {
    if (currentWord?.label) {
      speak(currentWord.label);
    }
  }, [currentWord, speak]);

  const selectSyllable = useCallback((syllable: string) => {
    if (!currentWord || showResult) return;

    const newSelected = [...selectedSyllables, syllable];
    setSelectedSyllables(newSelected);

    const newOptions = options.filter(o => o !== syllable);
    setOptions(newOptions);

    if (newSelected.length === currentWord.syllables.length) {
      const correct = validateAnswer(newSelected, currentWord.syllables);
      setIsCorrect(correct);
      setShowResult(true);

      setTimeout(() => {
        loadWord(currentWord.label);
      }, 500);
    }
  }, [currentWord, selectedSyllables, options, showResult, loadWord]);

  const clearSelection = useCallback(() => {
    if (!currentWord) return;
    const wordOptions = generateOptions(currentWord.syllables, allWords, currentWord.hasIsolatedLetter);
    setSelectedSyllables([]);
    setOptions(wordOptions);
    setIsCorrect(null);
    setShowResult(false);
  }, [currentWord, allWords]);

  const nextWord = useCallback(() => {
    loadWord(currentWord?.label);
  }, [loadWord, currentWord]);

  return {
    currentWord,
    selectedSyllables,
    options,
    isCorrect,
    showResult,
    speakWord,
    selectSyllable,
    clearSelection,
    nextWord,
  };
}

import { useSpeechSynthesis } from "./useSpeechSynthesis";
