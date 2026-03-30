"use client";

import { useCallback, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExplorationGrid } from "./ExplorationGrid";
import { SyllableBuilder, SyllableBuilderRef } from "./SyllableBuilder";
import { FeedbackOverlay } from "./FeedbackOverlay";
import { useAudioPlayer } from "@/app/hooks/useAudioPlayer";
import { useAssetRotation } from "@/app/hooks/useAssetRotation";
import { SyllableValidator } from "@/app/utils/SyllableValidator";
import { Asset } from "@/app/types";
import assetsMap from "@/app/data/assets_map.json";

interface AppContainerProps {
  showHomeButton?: boolean;
}

export function AppContainer({ showHomeButton = false }: AppContainerProps) {
  const [firstLetter, setFirstLetter] = useState<string | null>(null);
  const [secondLetter, setSecondLetter] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentAsset, setCurrentAsset] = useState<Asset | null>(null);
  const [currentLabel, setCurrentLabel] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [showSyllableResult, setShowSyllableResult] = useState(false);
  const [formedSyllable, setFormedSyllable] = useState("");
  const [processedSyllable, setProcessedSyllable] = useState("");
  const [usedLetters, setUsedLetters] = useState<string[]>([]);
  const [draggingLetter, setDraggingLetter] = useState<string | null>(null);

  const lastAudioDurationRef = useRef(0);
  const syllableBuilderRef = useRef<SyllableBuilderRef>(null);

  const { play, playLetterSound, playSyllable, playError, stop, isPlaying, error, audioDuration } = useAudioPlayer();
  const { getNextAsset, getCurrentIndex } = useAssetRotation(assetsMap);

  useEffect(() => {
    if (error) {
      console.error("Speech error:", error);
    }
  }, [error]);

  const currentSyllable = (firstLetter || "") + (secondLetter || "");
  const isSyllableValid =
    currentSyllable.length === 2 &&
    SyllableValidator.validate(firstLetter!, secondLetter!);

  const handleClear = useCallback(() => {
    setFirstLetter(null);
    setSecondLetter(null);
    setShowSyllableResult(false);
    setFormedSyllable("");
    setUsedLetters([]);
  }, []);

  useEffect(() => {
    if (currentSyllable.length === 0) {
      setShowSyllableResult(false);
      setFormedSyllable("");
    }
  }, [currentSyllable]);

  useEffect(() => {
    if (processedSyllable && showSyllableResult) {
      const delay = !isSyllableValid 
        ? 2000 
        : (lastAudioDurationRef.current * 1000) + 500;
      const timer = setTimeout(() => {
        handleClear();
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [processedSyllable, showSyllableResult, handleClear, isSyllableValid]);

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

  const processSyllableResult = useCallback(async (letter1: string, letter2: string) => {
    const syllable = letter1 + letter2;
    const fullSyllable = syllable.toUpperCase();
    const isValid = SyllableValidator.validate(letter1, letter2);

    setFormedSyllable(fullSyllable);
    setShowSyllableResult(true);
    setProcessedSyllable(syllable);

    await new Promise(resolve => setTimeout(resolve, 700));

    if (isPlaying) {
      stop();
    }

    if (isValid) {
      await playSyllable(fullSyllable.toLowerCase());
    } else {
      await playError();
    }
  }, [isPlaying, stop, playSyllable, playError]);

  const handleDrop = useCallback(async (slot: 1 | 2, letterFromSlot?: string) => {
    const letter = letterFromSlot || draggingLetter;
    if (!letter) return;
    
    if (isPlaying) {
      stop();
    }

    if (slot === 1 && !firstLetter) {
      setFirstLetter(letter);
      setUsedLetters(prev => [...prev, letter]);
      if (!letterFromSlot) setDraggingLetter(null);
      await playLetterSound(letter);
      
      if (letter && secondLetter) {
        await processSyllableResult(letter, secondLetter);
      }
    } else if (slot === 2 && !secondLetter) {
      setSecondLetter(letter);
      setUsedLetters(prev => [...prev, letter]);
      if (!letterFromSlot) setDraggingLetter(null);
      await playLetterSound(letter);
      
      if (letter && firstLetter) {
        await processSyllableResult(firstLetter, letter);
      }
    }
  }, [draggingLetter, firstLetter, secondLetter, isPlaying, stop, playLetterSound, processSyllableResult]);

  const handleDragEnd = useCallback(
    async (letter: string, x: number, y: number) => {
      setIsDragging(false);

      const firstSlot = syllableBuilderRef.current?.slot1?.getBoundingClientRect();
      const secondSlot = syllableBuilderRef.current?.slot2?.getBoundingClientRect();

      if (!firstSlot || !secondSlot) return;
      
      const isOverFirstSlot = 
        x >= firstSlot.left && 
        x <= firstSlot.right && 
        y >= firstSlot.top && 
        y <= firstSlot.bottom;
      
      const isOverSecondSlot = 
        x >= secondSlot.left && 
        x <= secondSlot.right && 
        y >= secondSlot.top && 
        y <= secondSlot.bottom;

      if (isOverFirstSlot || isOverSecondSlot) {
        if (isPlaying) {
          stop();
        }

        if (isOverFirstSlot && isOverSecondSlot) {
          const firstCenter = {
            x: firstSlot.left + firstSlot.width / 2,
            y: firstSlot.top + firstSlot.height / 2,
          };
          const secondCenter = {
            x: secondSlot.left + secondSlot.width / 2,
            y: secondSlot.top + secondSlot.height / 2,
          };

          const distToFirst = Math.hypot(x - firstCenter.x, y - firstCenter.y);
          const distToSecond = Math.hypot(x - secondCenter.x, y - secondCenter.y);

          if (distToFirst < distToSecond) {
            if (!firstLetter) {
              setFirstLetter(letter);
              setUsedLetters((prev) => [...prev, letter]);
              await playLetterSound(letter);
            }
          } else {
            if (!secondLetter) {
              setSecondLetter(letter);
              setUsedLetters((prev) => [...prev, letter]);
              await playLetterSound(letter);
            }
          }
        } else if (isOverFirstSlot && !firstLetter) {
          setFirstLetter(letter);
          setUsedLetters(prev => [...prev, letter]);
          await playLetterSound(letter);
          
          if (letter && secondLetter) {
            await processSyllableResult(letter, secondLetter);
          }
        } else if (isOverSecondSlot && !secondLetter) {
          setSecondLetter(letter);
          setUsedLetters(prev => [...prev, letter]);
          await playLetterSound(letter);
          
          if (letter && firstLetter) {
            await processSyllableResult(firstLetter, letter);
          }
        }
      }
    },
    [isPlaying, stop, firstLetter, secondLetter, playLetterSound, processSyllableResult]
  );

  const handleCloseFeedback = useCallback(() => {
    setShowFeedback(false);
    setCurrentAsset(null);
    setCurrentLabel("");
  }, []);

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

      <div className="flex flex-col items-center gap-4 z-10">
        <SyllableBuilder
          ref={syllableBuilderRef}
          syllable={[firstLetter, secondLetter]}
          isValid={currentSyllable.length === 2 ? isSyllableValid : undefined}
          isInvalid={currentSyllable.length === 2 && !isSyllableValid}
          onDrop={handleDrop}
          isDragging={isDragging}
          draggingLetter={draggingLetter}
          showSyllableResult={showSyllableResult}
          formedSyllable={formedSyllable}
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
