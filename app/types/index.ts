export interface Asset {
  label: string;
  image: string;
}

export type AssetsMap = Record<string, Asset[]>;

export interface LetterCardProps {
  letter: string;
  onClick?: (letter: string) => void;
  onDragStart?: (letter: string) => void;
  onDragEnd?: (letter: string, x: number, y: number) => void;
  isSelected?: boolean;
  isUsed?: boolean;
}

export interface ExplorationGridProps {
  letters?: string[];
  selectedLetter?: string | null;
  usedLetters?: string[];
  onLetterClick?: (letter: string) => void;
  onDragStart?: (letter: string) => void;
  onDragEnd?: (letter: string, x: number, y: number) => void;
}

export interface SyllableBuilderProps {
  syllable: (string | null)[];
  isValid?: boolean;
  isInvalid?: boolean;
  onDrop?: (slot: 1 | 2 | 3, letter?: string) => void;
  isDragging?: boolean;
  draggingLetter?: string | null;
  showSyllableResult?: boolean;
  formedSyllable?: string;
  showExtendPrompt?: boolean;
}

export interface FeedbackOverlayProps {
  isVisible: boolean;
  label: string;
  image: string;
  isPlaying?: boolean;
  onClose?: () => void;
}

export interface AssetImageProps {
  imagePath: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export interface SpeechOptions {
  rate?: number;
  pitch?: number;
}

export interface UseSpeechSynthesisReturn {
  speak: (text: string, options?: SpeechOptions) => void;
  isSpeaking: boolean;
  isSupported: boolean;
}
