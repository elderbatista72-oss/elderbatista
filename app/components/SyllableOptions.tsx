"use client";

import { motion } from "framer-motion";

interface SyllableOptionsProps {
  options: string[];
  onSelect: (syllable: string) => void;
  disabled: boolean;
}

export function SyllableOptions({ options, onSelect, disabled }: SyllableOptionsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      {options.map((option, index) => (
        <motion.button
          key={`${option}-${index}`}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: index * 0.05 }}
          whileHover={!disabled ? { scale: 1.1, backgroundColor: "#7dd3fc" } : {}}
          whileTap={!disabled ? { scale: 0.95 } : {}}
          onClick={() => !disabled && onSelect(option)}
          disabled={disabled}
          className="
            w-24 h-14 rounded-lg bg-sky-200 
            font-bold text-xl text-sky-700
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
