"use client";

interface SyllableSlotsProps {
  totalSlots: number;
  selectedSyllables: string[];
  isCorrect: boolean | null;
  showResult: boolean;
  syllableGroups?: number[];
}

export function SyllableSlots({ totalSlots, selectedSyllables, isCorrect, showResult, syllableGroups }: SyllableSlotsProps) {
  const slots = Array.from({ length: totalSlots }, (_, i) => i);

  const getSlotClass = () => {
    if (!showResult) return '';
    return isCorrect ? 'correct' : 'incorrect';
  };

  const showSeparator = (index: number) => {
    if (!syllableGroups || syllableGroups.length === 0) return false;
    if (index === 0 || index >= syllableGroups.length) return false;
    return syllableGroups[index] !== syllableGroups[index - 1];
  };

  return (
    <div className="syllable-slots-container">
      {slots.map((slot, index) => (
        <div key={slot} style={{ display: 'flex', alignItems: 'center' }}>
          {showSeparator(index) && (
            <span className="syllable-separator">-</span>
          )}
          <div className={`syllable-slot ${getSlotClass()}`}>
            {selectedSyllables[index] || ""}
          </div>
        </div>
      ))}
    </div>
  );
}
