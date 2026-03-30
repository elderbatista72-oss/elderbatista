"use client";

import { motion } from "framer-motion";

interface SyllableSlotsProps {
  totalSlots: number;
  selectedSyllables: string[];
  isCorrect: boolean | null;
  showResult: boolean;
}

export function SyllableSlots({ totalSlots, selectedSyllables, isCorrect, showResult }: SyllableSlotsProps) {
  const slots = Array.from({ length: totalSlots }, (_, i) => i);

  const getSlotColor = (index: number) => {
    if (!showResult) return "bg-white";
    return isCorrect ? "bg-green-500" : "bg-red-500";
  };

  return (
    <div className="flex flex-wrap justify-center gap-2">
      {slots.map((slot, index) => (
        <motion.div
          key={slot}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1 }}
          className={`
            w-20 h-20 rounded-xl border-4 border-sky-400 
            flex items-center justify-center
            font-bold text-2xl text-sky-600
            transition-colors duration-300
            ${getSlotColor(index)}
          `}
        >
          {selectedSyllables[index] || ""}
        </motion.div>
      ))}
    </div>
  );
}
