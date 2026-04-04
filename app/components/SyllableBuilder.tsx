"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { motion } from "framer-motion";
import { SyllableBuilderProps } from "@/app/types";

export interface SyllableBuilderRef {
  slot1: HTMLDivElement | null;
  slot2: HTMLDivElement | null;
  slot3: HTMLDivElement | null;
}

export const SyllableBuilder = forwardRef<SyllableBuilderRef, SyllableBuilderProps>(
  function SyllableBuilder({ syllable, isValid, isInvalid, onDrop, isDragging = false, draggingLetter = null, showSyllableResult = false, formedSyllable = "", showExtendPrompt = false }, ref) {
    const internalSlot1Ref = useRef<HTMLDivElement>(null);
    const internalSlot2Ref = useRef<HTMLDivElement>(null);
    const internalSlot3Ref = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      slot1: internalSlot1Ref.current,
      slot2: internalSlot2Ref.current,
      slot3: internalSlot3Ref.current,
    }));

    const handleDrop = (slot: 1 | 2 | 3) => (e: React.TouchEvent | React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onDrop?.(slot, draggingLetter || undefined);
    };

    const letterSlots = [0, 1, 2];

    return (
      <div className="flex items-center justify-center gap-4 p-6 min-h-[120px]">
        {letterSlots.map((index) => (
          <motion.div
            key={index}
            ref={index === 0 ? internalSlot1Ref : index === 1 ? internalSlot2Ref : internalSlot3Ref}
            onMouseUp={handleDrop((index + 1) as 1 | 2 | 3)}
            onTouchEnd={handleDrop((index + 1) as 1 | 2 | 3)}
            className={`
              w-20 h-20 md:w-32 md:h-32
              text-4xl md:text-6xl
              rounded-2xl
              flex items-center justify-center
              font-bold
              transition-colors duration-300
              shadow-lg
              ${syllable[index] ? "bg-sky-300 text-slate-700" : isDragging ? "bg-amber-200/70 border-2 border-dashed border-amber-400" : "bg-white text-gray-400 border-2 border-dashed border-gray-300"}
            `}
            style={{ letterSpacing: "0.1em" }}
          >
            {syllable[index] || "?"}
          </motion.div>
        ))}
        
        <div className="flex items-center justify-center w-8">
          <span className="text-2xl md:text-3xl text-gray-500 font-bold">=</span>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`
            w-20 h-20 md:w-32 md:h-32
            text-3xl md:text-5xl
            rounded-2xl
            flex items-center justify-center
            font-bold
            transition-colors duration-300
            shadow-lg
            ${isInvalid ? "bg-red-400 text-white" : showSyllableResult && formedSyllable ? "bg-teal-400 text-white" : "bg-teal-200 text-teal-700 border-2 border-dashed border-teal-400"}
          `}
          style={{ letterSpacing: "0.1em" }}
        >
          {isInvalid ? (
            <span className="text-5xl md:text-7xl text-red-600">✕</span>
          ) : (
            formedSyllable || "?"
          )}
        </motion.div>

        {showExtendPrompt && (
          <motion.div
            className="absolute w-8 h-8 rounded-full bg-amber-400"
            animate={{
              scale: [1, 1.3, 1],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </div>
    );
  }
);
