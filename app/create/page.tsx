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
          className="modal-overlay"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="modal-card game-over-card"
          >
            <h2 className="game-over-title">Partida Encerrada!</h2>
            <div className="game-over-score">
              <div className="game-over-score-item">
                <p className="game-over-score-label">Acertos</p>
                <p className="game-over-score-value success">{acertos}</p>
              </div>
              <div className="game-over-score-item">
                <p className="game-over-score-label">Erros</p>
                <p className="game-over-score-value danger">{erros}</p>
              </div>
            </div>
            <div className="game-over-buttons">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleEscolherNovoJogo}
                className="btn-ludic btn-ludic-success"
              >
                Escolher Novo Jogo
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleContinuar}
                className="btn-ludic btn-ludic-primary"
              >
                Continuar
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleVoltarTelaInicial}
                className="btn-ludic"
              >
                Voltar a Tela Inicial
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}

      {!isLoading && currentWord && (
        <div className="game-screen">
          <header className="game-header">
            <div className="game-header-logo">
              <h1 className="title-main" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>LETRICA</h1>
            </div>
            <p className="game-header-subtitle">Forme a palavra!</p>
          </header>

          <div className="game-stats">
            <div className="game-stat-item">
              <span className="game-stat-label">Prog:</span>
              <span className="game-stat-value">{progresso}/{totalPalavras}</span>
            </div>
            <div className="game-stat-item success">
              <span className="game-stat-icon">✓</span>
              <span className="game-stat-value">{acertos}</span>
            </div>
            <div className="game-stat-item danger">
              <span className="game-stat-icon">✕</span>
              <span className="game-stat-value">{erros}</span>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="game-content"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleEncerrar}
              className="btn-ludic btn-ludic-danger game-end-btn"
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
