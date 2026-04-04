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
    <div className="min-h-screen bg-gradient-to-b from-amber-100 to-amber-200 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-8 max-w-md w-full">
        <div className="flex justify-start mb-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => router.push("/")}
            className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-2 px-4 rounded-xl shadow-md flex items-center gap-2"
          >
            <span className="text-lg">←</span>
            <span>Voltar</span>
          </motion.button>
        </div>

        <header className="text-center mb-6">
          <h1
            className="font-bold text-sky-600 text-3xl sm:text-4xl mb-2"
            style={{
              fontFamily: "'Comic Neue', cursive",
              transform: "rotate(-3deg)",
              textShadow: "2px 2px 0px #bae6fd, 3px 3px 0px #7dd3fc"
            }}
          >
            LETROCA
          </h1>
          <p className="text-gray-600 font-medium">Vamos jogar!</p>
        </header>

        <section className="mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-700 mb-3 text-center">
            Quantas palavras você quer responder?
          </h2>
          <div className="flex justify-center gap-2 sm:gap-3">
            {quantidades.map((q) => (
              <motion.button
                key={q}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setQuantidade(q)}
                className={`
                  w-14 h-14 sm:w-16 sm:h-16 rounded-xl font-bold text-lg sm:text-xl
                  shadow-md transition-all duration-200
                  ${quantidade === q
                    ? "bg-sky-500 text-white shadow-lg scale-105"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }
                `}
              >
                {q}
              </motion.button>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <h2 className="text-lg sm:text-xl font-bold text-gray-700 mb-3 text-center">
            Qual a dificuldade?
          </h2>
          <div className="flex flex-col gap-2">
            {dificuldades.map((d) => (
              <motion.button
                key={d.value}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setDificuldade(d.value)}
                className={`
                  flex items-center gap-3 p-3 rounded-xl
                  shadow-md transition-all duration-200 text-left
                  ${dificuldade === d.value
                    ? "bg-sky-100 border-2 border-sky-500"
                    : "bg-gray-50 hover:bg-gray-100 border-2 border-transparent"
                  }
                `}
              >
                <span className="text-2xl">{d.emoji}</span>
                <div className="flex-1">
                  <span className="font-bold text-gray-700">{d.label}</span>
                </div>
                <span className="text-sm text-gray-500">{d.desc}</span>
              </motion.button>
            ))}
          </div>
        </section>

        <motion.button
          whileHover={podeIniciar ? { scale: 1.05 } : {}}
          whileTap={podeIniciar ? { scale: 0.95 } : {}}
          onClick={handleIniciar}
          disabled={!podeIniciar}
          className={`
            w-full py-4 rounded-xl font-bold text-xl
            shadow-lg transition-all duration-200
            ${podeIniciar
              ? "bg-green-500 hover:bg-green-600 text-white"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }
          `}
        >
          Iniciar
        </motion.button>
      </div>
    </div>
  );
}
