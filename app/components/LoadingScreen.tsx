"use client";

import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

interface LoadingScreenProps {
  onLoaded: () => void;
  progress?: number;
  total?: number;
}

export function LoadingScreen({ onLoaded, progress, total }: LoadingScreenProps) {
  const [displayProgress, setDisplayProgress] = useState(0);
  const hasLoadedRef = useRef(false);

  const actualProgress = total && total > 0 ? Math.round((progress || 0) / total * 100) : displayProgress;

  useEffect(() => {
    if (total && total > 0 && progress !== undefined && !hasLoadedRef.current) {
      const newProgress = Math.round((progress / total) * 100);
      setDisplayProgress(newProgress);
      
      if (progress >= total) {
        hasLoadedRef.current = true;
        setTimeout(onLoaded, 300);
      }
    } else if (!total && progress === undefined && displayProgress < 100) {
      const interval = setInterval(() => {
        setDisplayProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            if (!hasLoadedRef.current) {
              hasLoadedRef.current = true;
              setTimeout(onLoaded, 300);
            }
            return 100;
          }
          return prev + 2;
        });
      }, 50);

      return () => clearInterval(interval);
    }
  }, [progress, total, onLoaded, displayProgress]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="loading-screen"
    >
      <motion.div
        initial={{ scale: 0.8, rotate: -5 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="loading-logo-container"
      >
        <h1 className="title-main">LETRICA</h1>
      </motion.div>

      <div className="loading-progress-bar">
        <motion.div
          className="loading-progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${actualProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="loading-spinner"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" fill="currentColor" opacity="0.3" />
          <path d="M12 2v4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </motion.div>

      {total && total > 0 && (
        <p className="loading-text">Carregando recursos... {Math.round((progress || 0) / total * 100)}%</p>
      )}
    </motion.div>
  );
}
