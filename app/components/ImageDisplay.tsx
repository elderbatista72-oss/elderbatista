"use client";

import { motion } from "framer-motion";

interface ImageDisplayProps {
  emoji: string;
  label: string;
  onSpeak: () => void;
}

export function ImageDisplay({ emoji, label, onSpeak }: ImageDisplayProps) {
  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-center gap-1 sm:gap-2"
    >
      <div
        onClick={onSpeak}
        className="cursor-pointer relative"
      >
        <div className="w-32 h-32 xs:w-40 xs:h-40 sm:w-48 sm:h-48 md:w-56 md:h-56 bg-white rounded-2xl shadow-lg border-4 border-sky-300 flex items-center justify-center overflow-hidden">
          <span className="text-[64px] xs:text-[80px] sm:text-[96px] md:text-[112px] select-none">{emoji}</span>
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute -bottom-1 sm:-bottom-2 left-1/2 -translate-x-1/2 bg-sky-400 text-white px-2 sm:px-4 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm font-bold shadow"
        >
          Toque para ouvir
        </motion.div>
      </div>
    </motion.div>
  );
}
