"use client";

import { forwardRef, useImperativeHandle, useRef } from "react";
import { motion } from "framer-motion";
import { SyllableBuilderProps } from "@/app/types";

export interface SyllableBuilderRef {
  slot1: HTMLDivElement | null;
  slot2: HTMLDivElement | null;
}

export const SyllableBuilder = forwardRef<SyllableBuilderRef, SyllableBuilderProps>(
  function SyllableBuilder({ syllable, isValid, isInvalid, onDrop, isDragging = false, draggingLetter = null, showSyllableResult = false, formedSyllable = "" }, ref) {
    const internalSlot1Ref = useRef<HTMLDivElement>(null);
    const internalSlot2Ref = useRef<HTMLDivElement>(null);

    useImperativeHandle(ref, () => ({
      slot1: internalSlot1Ref.current,
      slot2: internalSlot2Ref.current,
    }));

    const handleDrop = (slot: 1 | 2) => (e: React.TouchEvent | React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      onDrop?.(slot, draggingLetter || undefined);
    };

    return (
      <div className="flex items-center justify-center gap-4 p-6 min-h-[120px]">
        <motion.div
          ref={internalSlot1Ref}
          onMouseUp={handleDrop(1)}
          onTouchEnd={handleDrop(1)}
          className={`
            w-20 h-20 md:w-32 md:h-32
            text-4xl md:text-6xl
            rounded-2xl
            flex items-center justify-center
            font-bold
            transition-colors duration-300
            shadow-lg
            ${syllable[0] ? "bg-sky-300 text-slate-700" : isDragging ? "bg-amber-200/70 border-2 border-dashed border-amber-400" : "bg-white text-gray-400 border-2 border-dashed border-gray-300"}
          `}
          style={{ letterSpacing: "0.1em" }}
        >
          {syllable[0] || "?"}
        </motion.div>
        <motion.div
          ref={internalSlot2Ref}
          onMouseUp={handleDrop(2)}
          onTouchEnd={handleDrop(2)}
          className={`
            w-20 h-20 md:w-32 md:h-32
            text-4xl md:text-6xl
            rounded-2xl
            flex items-center justify-center
            font-bold
            transition-colors duration-300
            shadow-lg
            ${syllable[1] ? "bg-sky-300 text-slate-700" : isDragging ? "bg-amber-200/70 border-2 border-dashed border-amber-400" : "bg-white text-gray-400 border-2 border-dashed border-gray-300"}
          `}
          style={{ letterSpacing: "0.1em" }}
        >
          {syllable[1] || "?"}
        </motion.div>
        {syllable.length === 2 && (
          <>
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
          </>
        )}
      </div>
    );
  }
);
