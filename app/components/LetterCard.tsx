"use client";

import { motion, PanInfo } from "framer-motion";
import { useCallback, useState } from "react";
import { LetterCardProps } from "@/app/types";
import { useImagePreloader } from "@/app/hooks/useImagePreloader";

export function LetterCard({ letter, onClick, onDragStart, onDragEnd, isSelected = false, isUsed = false }: LetterCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const { preloadImages } = useImagePreloader();

  const handleDragStart = useCallback((_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(true);
    onDragStart?.(letter);
  }, [letter, onDragStart]);

  const handleDragEnd = useCallback((_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    const x = info.point.x as number;
    const y = info.point.y as number;
    onDragEnd?.(letter, x, y);
  }, [letter, onDragEnd]);

  const handleClick = useCallback(() => {
    if (isDragging || isUsed) return;
    onClick?.(letter);
  }, [letter, onClick, isDragging, isUsed]);

  const handleMouseEnter = useCallback(() => {
    preloadImages(letter);
  }, [letter, preloadImages]);

  return (
    <motion.button
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      drag={true}
      dragListener={true}
      dragSnapToOrigin={true}
      dragElastic={0.2}
      dragTransition={{ bounceStiffness: 600, bounceDamping: 20 }}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      style={{ touchAction: "none", letterSpacing: "0.1em" }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      whileDrag={{ scale: 1.15, zIndex: 100, boxShadow: "0px 20px 40px rgba(0,0,0,0.3)" }}
      transition={{ type: "spring", stiffness: 400, damping: 20 }}
      className={`
        tracking-wide
        min-w-[80px] p-4 text-3xl md:min-w-[100px] md:p-8 md:text-4xl
        rounded-2xl
        flex items-center justify-center
        font-bold
        ${
          isUsed
            ? "bg-gray-200 text-gray-400 shadow-none border-2 border-gray-300 cursor-not-allowed opacity-50"
            : isSelected
              ? "bg-sky-300 text-slate-700 shadow-lg border-2 border-sky-400"
              : "bg-white text-gray-800 shadow-md border-2 border-transparent"
        }
        focus:outline-none focus:ring-4 focus:ring-amber-300/50
        ${!isUsed ? "cursor-grab active:cursor-grabbing" : ""}
        select-none
      `}
    >
      {letter.toUpperCase()}
    </motion.button>
  );
}
