"use client";

import { motion } from "framer-motion";

interface SyllableOptionsProps {
  options: string[];
  onSelect: (syllable: string) => void;
  disabled: boolean;
}

export function SyllableOptions({ options, onSelect, disabled }: SyllableOptionsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-1 sm:gap-2 md:gap-3">
      {options.map((option, index) => (
        <motion.button
          key={`${option}-${index}`}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.15, delay: index * 0.03 }}
          whileHover={!disabled ? { scale: 1.08, backgroundColor: "#7dd3fc" } : {}}
          whileTap={!disabled ? { scale: 0.95 } : {}}
          onClick={() => !disabled && onSelect(option)}
          disabled={disabled}
          className="
            w-14 h-10 xs:w-16 xs:h-11 sm:w-20 sm:h-12 md:w-24 md:h-14
            rounded-lg bg-sky-200 
            font-bold text-base xs:text-lg sm:text-xl text-sky-700
            border-2 border-sky-400
            hover:bg-sky-300 transition-colors
            disabled:opacity-50 disabled:cursor-not-allowed
          "
        >
          {option}
        </motion.button>
      ))}
    </div>
  );
}
