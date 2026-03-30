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
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-amber-100 to-amber-200"
    >
      <motion.div
        initial={{ scale: 0.8, rotate: -5 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
        className="bg-sky-200 rounded-2xl px-12 py-6 shadow-2xl mb-8"
      >
        <h1
          className="text-6xl md:text-7xl font-bold text-sky-600"
          style={{
            fontFamily: "'Comic Neue', cursive",
            transform: "rotate(-3deg)",
            textShadow: "3px 3px 0px #bae6fd, 5px 5px 0px #7dd3fc",
          }}
        >
          LETROCA
        </h1>
      </motion.div>

      <div className="w-64 h-2 bg-white/50 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-sky-400 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${actualProgress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>

      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="mt-6"
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          className="text-sky-500"
        >
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
            fill="currentColor"
            opacity="0.3"
          />
          <path
            d="M12 2v4"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>

      {total && total > 0 && (
        <p className="mt-4 text-sky-600 font-medium">
          Carregando recursos... {Math.round((progress || 0) / total * 100)}%
        </p>
      )}
    </motion.div>
  );
}
