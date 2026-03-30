"use client";

import { LetterCard } from "./LetterCard";
import { ExplorationGridProps } from "@/app/types";

const DEFAULT_LETTERS = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M",
  "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z",
];

export function ExplorationGrid({
  letters = DEFAULT_LETTERS,
  selectedLetter,
  usedLetters = [],
  onLetterClick,
  onDragStart,
  onDragEnd,
}: ExplorationGridProps) {
  return (
    <div
      className={`
        grid
        grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-9
        gap-2 md:gap-4
        p-3 md:p-6
        w-full max-w-5xl
        mx-auto
        rounded-3xl
        bg-white/60
        backdrop-blur-sm
        shadow-xl
      `}
    >
      {letters.map((letter) => (
        <LetterCard
          key={letter}
          letter={letter}
          isSelected={selectedLetter === letter}
          isUsed={usedLetters.includes(letter)}
          onClick={onLetterClick}
          onDragStart={onDragStart}
          onDragEnd={onDragEnd}
        />
      ))}
    </div>
  );
}
