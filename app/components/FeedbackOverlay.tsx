"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
import { AssetImage } from "./AssetImage";
import { FeedbackOverlayProps } from "@/app/types";

export function FeedbackOverlay({
  isVisible,
  label,
  image,
  isPlaying,
  onClose,
}: FeedbackOverlayProps) {
  const wasPlayingRef = useRef(false);

  useEffect(() => {
    if (isVisible && isPlaying) {
      wasPlayingRef.current = true;
    }

    if (isVisible && wasPlayingRef.current && !isPlaying) {
      wasPlayingRef.current = false;
      const timer = setTimeout(() => {
        onClose?.();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [isVisible, isPlaying, onClose]);

  useEffect(() => {
    if (!isVisible) {
      wasPlayingRef.current = false;
    }
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
        >
          <motion.div
            layoutId="feedback-card"
            className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl flex flex-col items-center gap-6 max-w-sm md:max-w-md border-4 border-amber-200"
          >
            <motion.div
              layoutId="feedback-image"
              className="w-48 h-48 md:w-64 md:h-64 relative bg-white rounded-2xl overflow-hidden border-4 border-sky-200"
            >
              <AssetImage
                imagePath={image}
                alt={label}
                priority
              />
            </motion.div>
            <motion.h2
              layoutId="feedback-label"
              className="text-3xl md:text-4xl font-bold text-sky-500 text-center"
              style={{ letterSpacing: "0.1em" }}
            >
              {label}
            </motion.h2>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
