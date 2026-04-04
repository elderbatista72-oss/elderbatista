"use client";

interface ImageDisplayProps {
  emoji: string;
  label: string;
  onSpeak: () => void;
}

export function ImageDisplay({ emoji, label, onSpeak }: ImageDisplayProps) {
  return (
    <div className="image-display">
      <div onClick={onSpeak} className="image-display-container">
        <span className="image-display-emoji">{emoji}</span>
      </div>
    </div>
  );
}
