"use client";

import { useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ImageDisplay } from "../components/ImageDisplay";
import { SyllableSlots } from "../components/SyllableSlots";
import { SyllableOptions } from "../components/SyllableOptions";
import { useWordGame } from "../hooks/useWordGame";
import { preloadAllAssets, ProgressCallback } from "../hooks/useAssetPreloader";
import { useState, useRef } from "react";
import { LoadingScreen } from "../components/LoadingScreen";
import { AnimatePresence } from "framer-motion";

export default function CreatePage() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [total, setTotal] = useState(0);
  const progressRef = useRef<ProgressCallback>((current, total) => {
    setProgress(current);
    setTotal(total);
  });

  const {
    currentWord,
    selectedSyllables,
    options,
    isCorrect,
    showResult,
    speakWord,
    selectSyllable,
  } = useWordGame();

  useEffect(() => {
    preloadAllAssets(progressRef.current).then(() => {
      setIsLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!isLoading && currentWord) {
      const timer = setTimeout(() => {
        speakWord();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading, currentWord, speakWord]);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onLoaded={() => setIsLoading(false)} progress={progress} total={total} />}
      </AnimatePresence>
      {!isLoading && (
        <div className="min-h-screen relative overflow-hidden flex flex-col items-center gap-6 py-6">
          <div className="absolute inset-0 bg-gradient-to-b from-amber-100 to-amber-200" />
          <div className="absolute inset-0 backdrop-blur-sm" />

          <header className="text-center z-10">
            <div className="bg-sky-200 rounded-2xl shadow-lg inline-block px-6 py-3 mb-3">
              <h1
                className="font-bold text-sky-600 text-4xl"
                style={{
                  fontFamily: "'Comic Neue', cursive",
                  transform: "rotate(-3deg)",
                  textShadow: "3px 3px 0px #bae6fd, 5px 5px 0px #7dd3fc"
                }}
              >
                LETROCA
              </h1>
            </div>
            <p className="text-black font-medium text-lg mb-4">
              Forme a palavra!
            </p>
            <div className="flex gap-4 justify-center">
              <Link href="/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-xl shadow-lg"
                >
                  Início
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-sky-500 text-white font-bold py-2 px-6 rounded-xl shadow-lg cursor-default"
              >
                Criar Palavras
              </motion.button>
            </div>
          </header>

          {currentWord && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-6 z-10"
            >
              <ImageDisplay
                imagePath={currentWord.image}
                label={currentWord.label}
                onSpeak={speakWord}
              />

              <SyllableSlots
                totalSlots={currentWord.syllables.length}
                selectedSyllables={selectedSyllables}
                isCorrect={isCorrect}
                showResult={showResult}
              />

              <SyllableOptions
                options={options}
                onSelect={selectSyllable}
                disabled={showResult}
              />
            </motion.div>
          )}
        </div>
      )}
    </>
  );
}
