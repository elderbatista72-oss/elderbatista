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
          className="modal-overlay"
        >
          <motion.div
            layoutId="feedback-card"
            className="modal-card feedback-card"
          >
            <motion.div
              layoutId="feedback-image"
              className="feedback-image-container"
            >
              <AssetImage
                imagePath={image}
                alt={label}
                priority
              />
            </motion.div>
            <motion.h2
              layoutId="feedback-label"
              className="feedback-label"
            >
              {label}
            </motion.h2>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
