"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { AppContainer } from "@/app/components/AppContainer";
import { LoadingScreen } from "@/app/components/LoadingScreen";
import { preloadAllAssets, ProgressCallback } from "@/app/hooks/useAssetPreloader";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [total, setTotal] = useState(0);
  const progressRef = useRef<ProgressCallback>((current, total) => {
    setProgress(current);
    setTotal(total);
  });

  useEffect(() => {
    preloadAllAssets(progressRef.current).then(() => {
      setIsLoading(false);
    });
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onLoaded={() => setIsLoading(false)} progress={progress} total={total} />}
      </AnimatePresence>
      {!isLoading && <AppContainer showHomeButton={false} />}
    </>
  );
}
