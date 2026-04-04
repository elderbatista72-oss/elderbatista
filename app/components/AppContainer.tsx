"use client";

import { useCallback, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExplorationGrid } from "./ExplorationGrid";
import { SyllableBuilder, SyllableBuilderRef } from "./SyllableBuilder";
import { FeedbackOverlay } from "./FeedbackOverlay";
import { useAudioPlayer } from "@/app/hooks/useAudioPlayer";
import { useAssetRotation } from "@/app/hooks/useAssetRotation";
import { SyllableValidator, VALID_SYLLABLES_SET } from "@/app/utils/SyllableValidator";
import { Asset } from "@/app/types";
import assetsMap from "@/app/data/assets_map.json";

interface AppContainerProps {
  showHomeButton?: boolean;
}

const EXTEND_TIMEOUT = 3000;

export function AppContainer({ showHomeButton = false }: AppContainerProps) {
  const [firstLetter, setFirstLetter] = useState<string | null>(null);
  const [secondLetter, setSecondLetter] = useState<string | null>(null);
  const [thirdLetter, setThirdLetter] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentAsset, setCurrentAsset] = useState<Asset | null>(null);
  const [currentLabel, setCurrentLabel] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [showSyllableResult, setShowSyllableResult] = useState(false);
  const [formedSyllable, setFormedSyllable] = useState("");
  const [processedSyllable, setProcessedSyllable] = useState("");
  const [usedLetters, setUsedLetters] = useState<string[]>([]);
  const [draggingLetter, setDraggingLetter] = useState<string | null>(null);
  const [showExtendPrompt, setShowExtendPrompt] = useState(false);

  const lastAudioDurationRef = useRef(0);
  const syllableBuilderRef = useRef<SyllableBuilderRef>(null);
  const extendTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const validationTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { play, playLetterSound, playSyllable, playError, stop, isPlaying, error } = useAudioPlayer();
  const { getNextAsset } = useAssetRotation(assetsMap);

  useEffect(() => {
    if (error) {
      console.error("Speech error:", error);
    }
  }, [error]);

  const clearExtendTimeout = useCallback(() => {
    if (extendTimeoutRef.current) {
      clearTimeout(extendTimeoutRef.current);
      extendTimeoutRef.current = null;
    }
    setShowExtendPrompt(false);
  }, []);

  const clearValidationTimeout = useCallback(() => {
    if (validationTimeoutRef.current) {
      clearTimeout(validationTimeoutRef.current);
      validationTimeoutRef.current = null;
    }
  }, []);

  const handleClear = useCallback(() => {
    clearExtendTimeout();
    clearValidationTimeout();
    setFirstLetter(null);
    setSecondLetter(null);
    setThirdLetter(null);
    setShowSyllableResult(false);
    setFormedSyllable("");
    setUsedLetters([]);
    setShowExtendPrompt(false);
  }, [clearExtendTimeout, clearValidationTimeout]);

  useEffect(() => {
    const hasLetters = [firstLetter, secondLetter, thirdLetter].some(l => l !== null);
    if (!hasLetters) {
      setShowSyllableResult(false);
      setFormedSyllable("");
      setShowExtendPrompt(false);
    }
  }, [firstLetter, secondLetter, thirdLetter]);

  useEffect(() => {
    if (processedSyllable && showSyllableResult) {
      clearExtendTimeout();
      const delay = !VALID_SYLLABLES_SET.has(processedSyllable.toUpperCase())
        ? 2000
        : (lastAudioDurationRef.current * 1000) + 500;
      const timer = setTimeout(() => {
        handleClear();
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [processedSyllable, showSyllableResult, handleClear, clearExtendTimeout]);

  const validateCurrentSyllable = useCallback((letters: string[]) => {
    const validLetters = letters.filter(Boolean);
    if (validLetters.length < 2) return null;
    
    const syllable2 = validLetters.slice(0, 2).join("").toUpperCase();
    const isValid2 = validLetters.length === 2 && VALID_SYLLABLES_SET.has(syllable2);
    
    if (validLetters.length === 3) {
      const syllable3 = validLetters.join("").toUpperCase();
      const isValid3 = SyllableValidator.validateMultiple(validLetters);
      if (isValid3) return { valid: true, syllable: syllable3, is3Letters: true };
      if (isValid2) return { valid: true, syllable: syllable2, is3Letters: false };
      return { valid: false, syllable: "", is3Letters: false };
    }
    
    if (validLetters.length === 2 && isValid2) {
      const canExtend = SyllableValidator.canBeExtended(validLetters);
      return { valid: true, syllable: syllable2, canExtend, is3Letters: false };
    }
    
    return null;
  }, []);

  const processSyllableResult = useCallback(async (letters: string[]) => {
    clearExtendTimeout();
    clearValidationTimeout();
    
    const validLetters = letters.filter(Boolean);
    if (validLetters.length < 2) return;

    const result = validateCurrentSyllable(validLetters);
    if (!result || !result.valid) {
      setFormedSyllable(validLetters.join("").toUpperCase());
      setShowSyllableResult(true);
      setProcessedSyllable(validLetters.join(""));
      
      await new Promise(resolve => setTimeout(resolve, 700));
      if (isPlaying) stop();
      await playError();
      return;
    }

    if (result.canExtend && validLetters.length === 2) {
      setShowExtendPrompt(true);
      extendTimeoutRef.current = setTimeout(async () => {
        setShowExtendPrompt(false);
        setFormedSyllable(result.syllable);
        setShowSyllableResult(true);
        setProcessedSyllable(validLetters.join(""));
        
        await new Promise(resolve => setTimeout(resolve, 700));
        if (isPlaying) stop();
        await playSyllable(result.syllable.toLowerCase());
      }, EXTEND_TIMEOUT);
      return;
    }

    setFormedSyllable(result.syllable);
    setShowSyllableResult(true);
    setProcessedSyllable(validLetters.join(""));
    
    await new Promise(resolve => setTimeout(resolve, 700));
    if (isPlaying) stop();
    await playSyllable(result.syllable.toLowerCase());
  }, [clearExtendTimeout, clearValidationTimeout, validateCurrentSyllable, isPlaying, stop, playSyllable, playError]);

  const handleLetterClick = useCallback(
    (letter: string) => {
      if (isDragging || isPlaying) {
        stop();
        setIsDragging(false);
        return;
      }

      stop();
      const { asset, index } = getNextAsset(letter);
      if (asset) {
        setCurrentAsset(asset);
        setCurrentLabel(`${letter} de ${asset.label}`);
        setShowFeedback(true);
        play(letter, asset.label, index);
      }
    },
    [isDragging, isPlaying, stop, play, getNextAsset]
  );

  const handleDragStart = useCallback((letter: string) => {
    setIsDragging(true);
    setDraggingLetter(letter);
  }, []);

  const handleDrop = useCallback(async (slot: 1 | 2 | 3, letterFromSlot?: string) => {
    const letter = letterFromSlot || draggingLetter;
    if (!letter) return;
    
    if (isPlaying) {
      stop();
    }

    clearExtendTimeout();

    if (slot === 1 && !firstLetter) {
      setFirstLetter(letter);
      setUsedLetters(prev => [...prev, letter]);
      if (!letterFromSlot) setDraggingLetter(null);
      await playLetterSound(letter);
      
      const newLetters = [letter, secondLetter, thirdLetter] as (string | null)[];
      const result = validateCurrentSyllable(newLetters.filter(Boolean) as string[]);
      
      if (result && result.valid && !result.canExtend) {
        await processSyllableResult(newLetters.filter(Boolean) as string[]);
      } else if (result && result.canExtend) {
        clearValidationTimeout();
        validationTimeoutRef.current = setTimeout(async () => {
          await processSyllableResult(newLetters.filter(Boolean) as string[]);
        }, 100);
      }
    } else if (slot === 2 && !secondLetter) {
      setSecondLetter(letter);
      setUsedLetters(prev => [...prev, letter]);
      if (!letterFromSlot) setDraggingLetter(null);
      await playLetterSound(letter);
      
      const newLetters = [firstLetter, letter, thirdLetter] as (string | null)[];
      const result = validateCurrentSyllable(newLetters.filter(Boolean) as string[]);
      
      if (result && result.valid && !result.canExtend) {
        await processSyllableResult(newLetters.filter(Boolean) as string[]);
      } else if (result && result.canExtend) {
        clearValidationTimeout();
        validationTimeoutRef.current = setTimeout(async () => {
          await processSyllableResult(newLetters.filter(Boolean) as string[]);
        }, 100);
      }
    } else if (slot === 3 && !thirdLetter) {
      setThirdLetter(letter);
      setUsedLetters(prev => [...prev, letter]);
      if (!letterFromSlot) setDraggingLetter(null);
      await playLetterSound(letter);
      
      const newLetters = [firstLetter, secondLetter, letter] as (string | null)[];
      await processSyllableResult(newLetters.filter(Boolean) as string[]);
    }
  }, [draggingLetter, firstLetter, secondLetter, thirdLetter, isPlaying, stop, playLetterSound, processSyllableResult, validateCurrentSyllable, clearExtendTimeout, clearValidationTimeout]);

  const handleDragEnd = useCallback(
    async (letter: string, x: number, y: number) => {
      setIsDragging(false);

      const slot1 = syllableBuilderRef.current?.slot1?.getBoundingClientRect();
      const slot2 = syllableBuilderRef.current?.slot2?.getBoundingClientRect();
      const slot3 = syllableBuilderRef.current?.slot3?.getBoundingClientRect();

      if (!slot1 || !slot2 || !slot3) return;
      
      const slots = [
        { rect: slot1, letter: firstLetter, setLetter: setFirstLetter, slot: 1 as const },
        { rect: slot2, letter: secondLetter, setLetter: setSecondLetter, slot: 2 as const },
        { rect: slot3, letter: thirdLetter, setLetter: setThirdLetter, slot: 3 as const },
      ];
      
      const hoveredSlots: { slot: 1 | 2 | 3; dist: number; setLetter: typeof setFirstLetter }[] = [];
      
      for (const s of slots) {
        const isOver = x >= s.rect.left && x <= s.rect.right && y >= s.rect.top && y <= s.rect.bottom;
        if (isOver && !s.letter) {
          const center = { x: s.rect.left + s.rect.width / 2, y: s.rect.top + s.rect.height / 2 };
          const dist = Math.hypot(x - center.x, y - center.y);
          hoveredSlots.push({ slot: s.slot, dist, setLetter: s.setLetter });
        }
      }

      if (hoveredSlots.length > 0) {
        if (isPlaying) stop();

        hoveredSlots.sort((a, b) => a.dist - b.dist);
        const target = hoveredSlots[0];
        
        if (target.slot === 1) {
          setFirstLetter(letter);
          setUsedLetters((prev) => [...prev, letter]);
          await playLetterSound(letter);
          
          const newLetters = [letter, secondLetter, thirdLetter] as (string | null)[];
          const result = validateCurrentSyllable(newLetters.filter(Boolean) as string[]);
          if (result && result.valid && !result.canExtend) {
            await processSyllableResult(newLetters.filter(Boolean) as string[]);
          } else if (result && result.canExtend) {
            clearValidationTimeout();
            validationTimeoutRef.current = setTimeout(async () => {
              await processSyllableResult(newLetters.filter(Boolean) as string[]);
            }, 100);
          }
        } else if (target.slot === 2) {
          setSecondLetter(letter);
          setUsedLetters((prev) => [...prev, letter]);
          await playLetterSound(letter);
          
          const newLetters = [firstLetter, letter, thirdLetter] as (string | null)[];
          const result = validateCurrentSyllable(newLetters.filter(Boolean) as string[]);
          if (result && result.valid && !result.canExtend) {
            await processSyllableResult(newLetters.filter(Boolean) as string[]);
          } else if (result && result.canExtend) {
            clearValidationTimeout();
            validationTimeoutRef.current = setTimeout(async () => {
              await processSyllableResult(newLetters.filter(Boolean) as string[]);
            }, 100);
          }
        } else if (target.slot === 3) {
          setThirdLetter(letter);
          setUsedLetters((prev) => [...prev, letter]);
          await playLetterSound(letter);
          
          const newLetters = [firstLetter, secondLetter, letter] as (string | null)[];
          await processSyllableResult(newLetters.filter(Boolean) as string[]);
        }
      }
    },
    [isPlaying, stop, firstLetter, secondLetter, thirdLetter, playLetterSound, processSyllableResult, validateCurrentSyllable, clearValidationTimeout]
  );

  const handleCloseFeedback = useCallback(() => {
    setShowFeedback(false);
    setCurrentAsset(null);
    setCurrentLabel("");
  }, []);

  const currentSyllable = [firstLetter, secondLetter, thirdLetter];
  const filledLetters = currentSyllable.filter(Boolean) as string[];
  
  const isSyllableValid = filledLetters.length >= 2 && validateCurrentSyllable(filledLetters)?.valid === true && !validateCurrentSyllable(filledLetters)?.canExtend;
  const isSyllableInvalid = filledLetters.length >= 2 && validateCurrentSyllable(filledLetters) === null;

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center gap-8 py-8">
      <div className="absolute inset-0 bg-gradient-to-b from-amber-100 to-amber-200" />
      <div className="absolute inset-0 backdrop-blur-sm" />
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded z-10">
          {error}
        </div>
      )}
      <header className="text-center z-10">
        <div className="bg-sky-200 rounded-2xl shadow-lg inline-block px-8 py-4 mb-4">
          <h1
            className="font-bold text-sky-600 text-5xl md:text-6xl"
            style={{ 
              fontFamily: "'Comic Neue', cursive",
              transform: "rotate(-3deg)",
              textShadow: "3px 3px 0px #bae6fd, 5px 5px 0px #7dd3fc"
            }}
          >
            LETROCA
          </h1>
        </div>
        <p className="text-black font-medium mt-4 text-lg">
          Clique para ouvir • Arraste até os quadrados para formar sílaba
        </p>
        <div className="flex gap-4 justify-center mt-4">
          {showHomeButton && (
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-sky-500 text-white font-bold py-2 px-6 rounded-xl shadow-lg"
              >
                Início
              </motion.button>
            </Link>
          )}
          <Link href="/create">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-xl shadow-lg"
            >
              Criar Palavras
            </motion.button>
          </Link>
        </div>
      </header>

      <div className="flex flex-col items-center gap-4 z-10 relative">
        <SyllableBuilder
          ref={syllableBuilderRef}
          syllable={currentSyllable}
          isValid={filledLetters.length >= 2 ? isSyllableValid : undefined}
          isInvalid={filledLetters.length >= 2 ? isSyllableInvalid : undefined}
          onDrop={handleDrop}
          isDragging={isDragging}
          draggingLetter={draggingLetter}
          showSyllableResult={showSyllableResult}
          formedSyllable={formedSyllable}
          showExtendPrompt={showExtendPrompt}
        />
      </div>

      <ExplorationGrid onLetterClick={handleLetterClick} onDragStart={handleDragStart} onDragEnd={handleDragEnd} usedLetters={usedLetters} />

      <FeedbackOverlay
        isVisible={showFeedback}
        label={currentLabel}
        image={currentAsset?.image || ""}
        isPlaying={isPlaying}
        onClose={handleCloseFeedback}
      />
    </div>
  );
}
