"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-100 to-amber-200 flex flex-col items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 max-w-md w-full">
        <div className="text-center mb-8">
          <div className="relative inline-block mb-4">
            <div className="absolute -inset-2 bg-sky-200 rounded-3xl blur-lg opacity-50" />
            <motion.h1
              initial={{ scale: 0.8, rotate: -5 }}
              animate={{ scale: 1, rotate: -3 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="relative font-bold text-sky-600 text-5xl sm:text-6xl"
              style={{
                fontFamily: "'Comic Neue', cursive",
                textShadow: "3px 3px 0px #bae6fd, 5px 5px 0px #7dd3fc, 6px 6px 10px rgba(0,0,0,0.1)"
              }}
            >
              LETROCA
            </motion.h1>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 font-medium text-lg"
          >
            Aprenda Brincando!
          </motion.p>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="mt-4 h-2 bg-gradient-to-r from-sky-300 via-sky-400 to-sky-500 rounded-full"
            style={{ transformOrigin: "center" }}
          />
        </div>

        <div className="flex flex-col gap-4">
          <Link href="/alfabeto" className="block">
            <motion.button
              whileHover={{ scale: 1.03, x: 5 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-sky-400 to-sky-500 hover:from-sky-500 hover:to-sky-600 text-white font-bold py-5 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-3 text-xl"
            >
              <span className="text-3xl">🔤</span>
              <span>Alfabeto</span>
            </motion.button>
          </Link>

          <Link href="/play" className="block">
            <motion.button
              whileHover={{ scale: 1.03, x: 5 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-green-400 to-green-500 hover:from-green-500 hover:to-green-600 text-white font-bold py-5 px-6 rounded-2xl shadow-lg flex items-center justify-center gap-3 text-xl"
            >
              <span className="text-3xl">📝</span>
              <span>Formar Palavras</span>
            </motion.button>
          </Link>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <p className="text-gray-400 text-sm">
            Toque e comece a aprender!
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mt-8 flex gap-4"
      >
        <motion.span
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-4xl"
        >
          ⭐
        </motion.span>
        <motion.span
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          className="text-4xl"
        >
          🎈
        </motion.span>
        <motion.span
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
          className="text-4xl"
        >
          ⭐
        </motion.span>
      </motion.div>
    </div>
  );
}
