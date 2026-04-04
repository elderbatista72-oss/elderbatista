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
    <div className="exploration-grid">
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
