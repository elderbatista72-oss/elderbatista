"use client";

import { useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useUnsplash } from "@/app/hooks/useUnsplash";
import { separarSilabas } from "@/app/utils/silabas";
import { getPalavrasAleatorias } from "@/app/data/palavras_jogo";

interface SyllableCardProps {
  syllable: string;
  isSelected: boolean;
  onClick: () => void;
  disabled: boolean;
}

function SyllableCard({ syllable, isSelected, onClick, disabled }: SyllableCardProps) {
  return (
    <motion.button
      whileHover={!disabled ? { scale: 1.05 } : undefined}
      whileTap={!disabled ? { scale: 0.95 } : undefined}
      onClick={onClick}
      disabled={disabled}
      className={`
        w-14 h-12 sm:w-16 sm:h-14 md:min-w-[70px] md:h-14 px-2 sm:px-3 py-1 sm:py-2 rounded-xl font-bold text-base sm:text-lg md:text-xl shadow-md sm:shadow-lg
        transition-all duration-150 select-none
        ${isSelected 
          ? "bg-green-400 text-white ring-2 sm:ring-4 ring-green-600" 
          : "bg-sky-200 text-sky-800 hover:bg-sky-300"
        }
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
    >
      {syllable}
    </motion.button>
  );
}

interface ImageDisplayProps {
  imageUrl: string;
  onSpeak: () => void;
}

function ImageDisplay({ imageUrl, onSpeak }: ImageDisplayProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center gap-2 sm:gap-3"
    >
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onSpeak}
        className="relative bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-2 sm:p-4 cursor-pointer"
      >
        <Image
          src={imageUrl}
          alt="Imagem do objeto"
          width={192}
          height={192}
          className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 object-contain rounded-lg sm:rounded-xl"
        />
        <div className="absolute bottom-1 right-1 sm:bottom-2 sm:right-2 bg-sky-500 text-white p-2 sm:p-3 rounded-full shadow-lg">
          <svg className="w-4 h-4 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          </svg>
        </div>
      </motion.button>
      <p className="text-sm sm:text-base text-sky-600 font-medium">Clique na imagem para ouvir</p>
    </motion.div>
  );
}

interface WordDisplayProps {
  syllables: string[];
  selectedIndices: number[];
}

function WordDisplay({ syllables, selectedIndices }: WordDisplayProps) {
  return (
    <div className="flex gap-1 sm:gap-2 flex-wrap justify-center">
      {syllables.map((syllable, index) => (
        <motion.div
          key={`${syllable}-${index}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ 
            opacity: selectedIndices.includes(index) ? 1 : 0.3,
            y: 0,
            scale: selectedIndices.includes(index) ? 1 : 0.9
          }}
          transition={{ duration: 0.15 }}
          className={`
            w-12 h-10 sm:w-16 sm:h-14 md:min-w-[70px] md:h-14 px-2 sm:px-3 py-1 sm:py-2 rounded-lg sm:rounded-xl font-bold text-base sm:text-lg md:text-xl shadow-md sm:shadow-lg
            flex items-center justify-center
            ${selectedIndices.includes(index) 
              ? "bg-green-400 text-white" 
              : "bg-gray-200 text-gray-500 border-2 border-dashed border-gray-400"
            }
          `}
        >
          {selectedIndices.includes(index) ? syllable : "?"}
        </motion.div>
      ))}
    </div>
  );
}

interface WordData {
  url: string;
  word: string;
}

export function CriarPalavras() {
  const [words, setWords] = useState<WordData[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [syllables, setSyllables] = useState<string[]>([]);
  const [shuffledOptions, setShuffledOptions] = useState<string[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const { searchImages, isLoading, error, rateLimitReset } = useUnsplash();

  const currentWord = words[currentIndex];

  const speakWord = useCallback((word: string) => {
    if ("speechSynthesis" in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = "pt-BR";
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      speechSynthesis.speak(utterance);
    }
  }, []);

  useEffect(() => {
    if (!isInitialized && !isLoading) {
      const palavras = getPalavrasAleatorias(10);
      setIsInitialized(true);
      
      searchImages(palavras).then((results) => {
        const validResults = results.filter(r => r && r.description);
        if (validResults.length > 0) {
          const wordData = validResults.map(r => ({ url: r.url, word: r.description }));
          setWords(wordData);
          const firstWord = wordData[0];
          if (firstWord && firstWord.word) {
            const silabas = separarSilabas(firstWord.word);
            setSyllables(silabas);
            setShuffledOptions([...silabas].sort(() => Math.random() - 0.5));
          }
        }
      });
    }
  }, [isInitialized, isLoading, searchImages]);

  useEffect(() => {
    if (currentWord && currentWord.word) {
      const timer = setTimeout(() => {
        speakWord(currentWord.word);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [currentIndex, currentWord, speakWord]);

  const handleSpeakClick = useCallback(() => {
    if (currentWord && currentWord.word) {
      speakWord(currentWord.word);
    }
  }, [currentWord, speakWord]);

  const handleSelectSyllable = useCallback((syllable: string, index: number) => {
    if (selectedIndices.includes(index) || isComplete) return;

    const newSelected = [...selectedIndices, index];
    setSelectedIndices(newSelected);

    if (newSelected.length === syllables.length) {
      const selectedSyllables = newSelected.map(i => shuffledOptions[i]);
      const isCorrect = selectedSyllables.join("").toUpperCase() === syllables.join("");
      setIsComplete(isCorrect);
    }
  }, [selectedIndices, syllables, shuffledOptions, isComplete]);

  const handleNextWord = useCallback(() => {
    if (currentIndex < words.length - 1) {
      const nextIndex = currentIndex + 1;
      setCurrentIndex(nextIndex);
      const nextWord = words[nextIndex];
      if (nextWord && nextWord.word) {
        const silabas = separarSilabas(nextWord.word);
        setSyllables(silabas);
        setShuffledOptions([...silabas].sort(() => Math.random() - 0.5));
        setSelectedIndices([]);
        setIsComplete(false);
      }
    } else {
      const palavras = getPalavrasAleatorias(10);
      searchImages(palavras).then((results) => {
        const validResults = results.filter(r => r && r.description);
        if (validResults.length > 0) {
          const wordData = validResults.map(r => ({ url: r.url, word: r.description }));
          setWords(wordData);
          setCurrentIndex(0);
          const firstWord = wordData[0];
          if (firstWord && firstWord.word) {
            const silabas = separarSilabas(firstWord.word);
            setSyllables(silabas);
            setShuffledOptions([...silabas].sort(() => Math.random() - 0.5));
            setSelectedIndices([]);
            setIsComplete(false);
          }
        }
      });
    }
  }, [currentIndex, words, searchImages]);

  const handleRestartGame = useCallback(() => {
    setIsInitialized(false);
    setWords([]);
    setCurrentIndex(0);
    setSelectedIndices([]);
    setIsComplete(false);
  }, []);

  const handleReset = useCallback(() => {
    if (currentWord && currentWord.word) {
      const silabas = separarSilabas(currentWord.word);
      setSyllables(silabas);
      setShuffledOptions([...silabas].sort(() => Math.random() - 0.5));
      setSelectedIndices([]);
      setIsComplete(false);
    }
  }, [currentWord]);

  const getTimeRemaining = useCallback((): string => {
    if (!rateLimitReset) return "";
    const now = new Date();
    const diff = rateLimitReset.getTime() - now.getTime();
    if (diff <= 0) return "";
    const minutes = Math.floor(diff / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return `${minutes}m ${seconds}s`;
  }, [rateLimitReset]);

  if (isLoading && words.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 sm:gap-4 z-10">
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl p-4 sm:p-8 text-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-10 h-10 sm:w-16 sm:h-16 border-4 border-sky-200 border-t-sky-500 rounded-full mx-auto mb-3 sm:mb-4"
          />
          <p className="text-base sm:text-xl font-bold text-sky-600">Buscando imagens...</p>
          <p className="text-gray-500 text-xs sm:text-base mt-1 sm:mt-2">Preparando o jogo!</p>
        </div>
      </div>
    );
  }

  if (error && words.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 sm:gap-4 z-10">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-100 border border-red-400 text-red-700 px-4 sm:px-6 py-2 sm:py-4 rounded-xl text-center text-sm sm:text-base"
        >
          {error}
          {rateLimitReset && (
            <p className="text-xs sm:text-sm mt-1">
              Tempo restante: {getTimeRemaining()}
            </p>
          )}
        </motion.div>
      </div>
    );
  }

  if (!currentWord) {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-3 sm:gap-4 md:gap-6 z-10">
      <div className="flex gap-3 sm:gap-4 items-center">
        <span className="text-sky-600 font-bold text-sm sm:text-base">
          {currentIndex + 1} / {words.length}
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentWord.word}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.2 }}
          className="flex flex-col items-center gap-3 sm:gap-4 md:gap-6"
        >
          <ImageDisplay 
            imageUrl={currentWord.url} 
            onSpeak={handleSpeakClick}
          />
          
          <WordDisplay syllables={syllables} selectedIndices={selectedIndices} />
          
          <div className="flex flex-wrap gap-2 sm:gap-3 justify-center max-w-[90vw] sm:max-w-lg">
            {shuffledOptions.map((syllable, index) => (
              <SyllableCard
                key={`${syllable}-${index}`}
                syllable={syllable}
                isSelected={selectedIndices.includes(index)}
                onClick={() => handleSelectSyllable(syllable, index)}
                disabled={selectedIndices.includes(index) || isComplete}
              />
            ))}
          </div>

          <AnimatePresence>
            {isComplete && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="bg-green-100 border-2 border-green-500 text-green-700 px-4 sm:px-6 py-2 sm:py-4 rounded-xl text-center"
              >
                <p className="font-bold text-lg sm:text-xl mb-1 sm:mb-2">Parabéns!</p>
                <p className="text-sm sm:text-lg">Você formou a palavra!</p>
                <div className="flex gap-2 sm:gap-3 justify-center mt-2 sm:mt-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleRestartGame}
                    className="bg-sky-500 text-white font-bold py-1.5 sm:py-2 px-4 sm:px-6 rounded-xl text-sm sm:text-base"
                  >
                    Jogar novamente
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNextWord}
                    className="bg-green-500 text-white font-bold py-1.5 sm:py-2 px-4 sm:px-6 rounded-xl text-sm sm:text-base"
                  >
                    Próxima
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {!isComplete && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleNextWord}
          className="bg-gray-400 text-white font-bold py-1.5 sm:py-2 px-4 sm:px-6 rounded-xl text-sm sm:text-base"
        >
          Pular
        </motion.button>
      )}
    </div>
  );
}
