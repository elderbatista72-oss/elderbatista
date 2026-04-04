"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

type Quantidade = 10 | 20 | 30 | 50;
type Dificuldade = "facil" | "medio" | "dificil";

const quantidades: Quantidade[] = [10, 20, 30, 50];

const dificuldades: { value: Dificuldade; label: string; emoji: string; desc: string }[] = [
  { value: "facil", label: "Fácil", emoji: "🌟", desc: "1 a 3 sílabas" },
  { value: "medio", label: "Médio", emoji: "⚡", desc: "4 a 5 sílabas" },
  { value: "dificil", label: "Difícil", emoji: "🔥", desc: "6+ sílabas" },
];

export default function PlayPage() {
  const router = useRouter();
  const [quantidade, setQuantidade] = useState<Quantidade | null>(null);
  const [dificuldade, setDificuldade] = useState<Dificuldade | null>(null);

  const handleIniciar = () => {
    if (quantidade && dificuldade) {
      router.push(`/create?quantidade=${quantidade}&dificuldade=${dificuldade}`);
    }
  };

  const podeIniciar = quantidade !== null && dificuldade !== null;

  return (
    <div className="config-screen">
      <div className="config-card">
        <div className="config-back">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/home")}
            className="btn-ludic config-back-btn"
          >
            <span>←</span>
            <span>Voltar</span>
          </motion.button>
        </div>

        <header className="config-header">
          <h1 className="title-main" style={{ fontSize: 'clamp(1.5rem, 3vw, 2.5rem)' }}>LETRICA</h1>
          <p className="config-subtitle">Vamos jogar!</p>
        </header>

        <section className="config-section">
          <h2 className="config-section-title">Quantas palavras você quer responder?</h2>
          <div className="config-quantidade-buttons">
            {quantidades.map((q) => (
              <motion.button
                key={q}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setQuantidade(q)}
                className={`config-number-btn ${quantidade === q ? 'active' : ''}`}
              >
                {q}
              </motion.button>
            ))}
          </div>
        </section>

        <section className="config-section">
          <h2 className="config-section-title">Qual a dificuldade?</h2>
          <div className="config-dificuldade-buttons">
            {dificuldades.map((d) => (
              <motion.button
                key={d.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setDificuldade(d.value)}
                className={`config-dificuldade-btn ${dificuldade === d.value ? 'active' : ''}`}
              >
                <span className="config-dificuldade-emoji">{d.emoji}</span>
                <span className="config-dificuldade-label">{d.label}</span>
                <span className="config-dificuldade-desc">{d.desc}</span>
              </motion.button>
            ))}
          </div>
        </section>

        <motion.button
          whileHover={podeIniciar ? { scale: 1.05 } : {}}
          whileTap={podeIniciar ? { scale: 0.95 } : {}}
          onClick={handleIniciar}
          disabled={!podeIniciar}
          className={`btn-ludic btn-ludic-success config-iniciar-btn ${!podeIniciar ? 'disabled' : ''}`}
        >
          Iniciar
        </motion.button>
      </div>
    </div>
  );
}
