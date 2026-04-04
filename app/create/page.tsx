"use client";

import { useEffect, useState, Suspense } from "react";
import { motion } from "framer-motion";
import { ImageDisplay } from "../components/ImageDisplay";
import { SyllableSlots } from "../components/SyllableSlots";
import { SyllableOptions } from "../components/SyllableOptions";
import { useWordGame } from "../hooks/useWordGame";
import { LoadingScreen } from "../components/LoadingScreen";
import { AnimatePresence } from "framer-motion";
import { useRouter, useSearchParams } from "next/navigation";

function CreatePageContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [showEndPopup, setShowEndPopup] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  const quantidade = parseInt(searchParams.get("quantidade") || "50", 10);
  const dificuldade = (searchParams.get("dificuldade") || "facil") as "facil" | "medio" | "dificil";

  const {
    currentWord,
    selectedSyllables,
    options,
    isCorrect,
    showResult,
    speakWord,
    speakPrompt,
    selectSyllable,
    acertos,
    erros,
    progresso,
    totalPalavras,
    resetCounters,
    jogoEncerrado,
  } = useWordGame({ quantidade, dificuldade });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading && currentWord) {
      const timer = setTimeout(() => {
        speakPrompt();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isLoading, currentWord, speakPrompt]);

  useEffect(() => {
    if (jogoEncerrado && !isLoading) {
      setShowEndPopup(true);
    }
  }, [jogoEncerrado, isLoading]);

  const handleEncerrar = () => {
    setShowEndPopup(true);
  };

  const handleEscolherNovoJogo = () => {
    resetCounters();
    setShowEndPopup(false);
    router.push("/play");
  };

  const handleContinuar = () => {
    setShowEndPopup(false);
  };

  const handleVoltarTelaInicial = () => {
    resetCounters();
    setShowEndPopup(false);
    router.push("/home");
  };

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onLoaded={() => setIsLoading(false)} progress={100} total={100} />}
      </AnimatePresence>

      {showEndPopup && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full mx-4 text-center"
          >
            <h2 className="text-2xl font-bold text-sky-600 mb-4">Partida Encerrada!</h2>
            <div className="flex justify-center gap-8 mb-6">
              <div className="text-center">
                <p className="text-green-600 font-medium">Acertos</p>
                <p className="text-3xl font-bold text-green-500">{acertos}</p>
              </div>
              <div className="text-center">
                <p className="text-red-600 font-medium">Erros</p>
                <p className="text-3xl font-bold text-red-500">{erros}</p>
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEscolherNovoJogo}
                className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg"
              >
                Escolher Novo Jogo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleContinuar}
                className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-6 rounded-xl shadow-lg"
              >
                Continuar
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleVoltarTelaInicial}
                className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg"
              >
                Voltar a Tela Inicial
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {!isLoading && (
        <div className="h-screen relative overflow-hidden flex flex-col items-center py-2 sm:py-3">
          <div className="absolute inset-0 bg-gradient-to-b from-amber-100 to-amber-200" />

          <header className="text-center z-10 flex-shrink-0 w-full">
            <div className="flex justify-start px-2 mb-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push("/play")}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-xl shadow-md flex items-center gap-2 text-sm"
              >
                <span>←</span>
                <span>Voltar</span>
              </motion.button>
            </div>
            <div className="bg-sky-200 rounded-2xl shadow-lg inline-block px-4 py-2 sm:px-6 sm:py-3 mb-1 sm:mb-2">
              <h1
                className="font-bold text-sky-600 text-2xl sm:text-3xl md:text-4xl"
                style={{
                  fontFamily: "'Comic Neue', cursive",
                  transform: "rotate(-3deg)",
                  textShadow: "2px 2px 0px #bae6fd, 3px 3px 0px #7dd3fc"
                }}
              >
                LETROCA
              </h1>
            </div>
            <p className="text-black/70 font-medium text-xs sm:text-sm md:text-base">
              Forme a palavra!
            </p>
          </header>

          <div className="flex gap-2 sm:gap-3 md:gap-4 justify-center z-10 flex-shrink-0">
            <div className="bg-white rounded-lg sm:rounded-xl shadow-md px-2 sm:px-3 py-1 sm:py-2 flex items-center gap-1 sm:gap-2">
              <span className="text-gray-600 font-medium text-xs sm:text-sm">Prog:</span>
              <span className="bg-sky-100 text-sky-700 font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm">
                {progresso}/{totalPalavras}
              </span>
            </div>
            <div className="bg-green-100 rounded-lg sm:rounded-xl shadow-md px-2 sm:px-3 py-1 sm:py-2 flex items-center gap-1 sm:gap-2">
              <span className="text-green-600 font-medium text-xs sm:text-sm">✓</span>
              <span className="bg-green-500 text-white font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm">
                {acertos}
              </span>
            </div>
            <div className="bg-red-100 rounded-lg sm:rounded-xl shadow-md px-2 sm:px-3 py-1 sm:py-2 flex items-center gap-1 sm:gap-2">
              <span className="text-red-600 font-medium text-xs sm:text-sm">✕</span>
              <span className="bg-red-500 text-white font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm">
                {erros}
              </span>
            </div>
          </div>

          {currentWord && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-2 sm:gap-3 md:gap-4 z-10 flex-1 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEncerrar}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 sm:py-3 px-4 sm:px-6 rounded-xl shadow-md sm:shadow-lg text-sm sm:text-base flex-shrink-0"
              >
                Encerrar
              </motion.button>

              <ImageDisplay
                emoji={currentWord.emoji}
                label={currentWord.nome}
                onSpeak={speakWord}
              />

              <SyllableSlots
                totalSlots={currentWord.silabas.length}
                selectedSyllables={selectedSyllables}
                isCorrect={isCorrect}
                showResult={showResult}
                syllableGroups={currentWord.syllableGroups}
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

export default function CreatePage() {
  return (
    <Suspense fallback={<LoadingScreen onLoaded={() => {}} progress={100} total={100} />}>
      <CreatePageContent />
    </Suspense>
  );
}
