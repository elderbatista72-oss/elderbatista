"use client";

import { motion } from "framer-motion";

interface SyllableSlotsProps {
  totalSlots: number;
  selectedSyllables: string[];
  isCorrect: boolean | null;
  showResult: boolean;
  syllableGroups?: number[];
}

export function SyllableSlots({ totalSlots, selectedSyllables, isCorrect, showResult, syllableGroups }: SyllableSlotsProps) {
  const slots = Array.from({ length: totalSlots }, (_, i) => i);

  const getSlotColor = (index: number) => {
    if (!showResult) return "bg-white";
    return isCorrect ? "bg-green-500" : "bg-red-500";
  };

  const showSeparator = (index: number) => {
    if (!syllableGroups || syllableGroups.length === 0) return false;
    if (index === 0 || index >= syllableGroups.length) return false;
    return syllableGroups[index] !== syllableGroups[index - 1];
  };

  return (
    <div className="flex flex-wrap justify-center items-center gap-1 sm:gap-2">
      {slots.map((slot, index) => (
        <div key={slot} className="flex items-center gap-1 sm:gap-2">
          {showSeparator(index) && (
            <span className="text-sky-400 font-bold text-xl sm:text-2xl mx-1">-</span>
          )}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.15, delay: index * 0.05 }}
            className={`
              w-10 h-10 xs:w-12 xs:h-12 sm:w-14 sm:h-14
              text-lg xs:text-xl sm:text-2xl
              rounded-lg sm:rounded-xl border-2 sm:border-4 border-sky-400 
              flex items-center justify-center
              font-bold text-sky-600
              transition-colors duration-200
              ${getSlotColor(index)}
            `}
          >
            {selectedSyllables[index] || ""}
          </motion.div>
        </div>
      ))}
    </div>
  );
}
