"use client";

interface SyllableOptionsProps {
  options: string[];
  onSelect: (syllable: string) => void;
  disabled: boolean;
}

export function SyllableOptions({ options, onSelect, disabled }: SyllableOptionsProps) {
  return (
    <div className="syllable-options-container">
      {options.map((option, index) => (
        <button
          key={`${option}-${index}`}
          onClick={() => !disabled && onSelect(option)}
          disabled={disabled}
          className="syllable-option-btn"
        >
          {option}
        </button>
      ))}
    </div>
  );
}
