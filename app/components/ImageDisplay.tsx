"use client";

import { motion } from "framer-motion";
import { AssetImage } from "./AssetImage";

interface ImageDisplayProps {
  imagePath: string;
  label: string;
  onSpeak: () => void;
}

export function ImageDisplay({ imagePath, label, onSpeak }: ImageDisplayProps) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center gap-2"
    >
      <div
        onClick={onSpeak}
        className="cursor-pointer relative"
      >
        <div className="w-[300px] h-[300px] bg-white rounded-2xl shadow-lg border-4 border-sky-300 overflow-hidden">
          <AssetImage imagePath={imagePath} alt={label} className="w-full h-full object-contain" />
        </div>
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-sky-400 text-white px-4 py-1 rounded-full text-sm font-bold shadow"
        >
          Toque para ouvir
        </motion.div>
      </div>
    </motion.div>
  );
}
