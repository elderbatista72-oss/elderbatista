"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import { LoadingScreen } from "@/app/components/LoadingScreen";
import { preloadAllAssets, ProgressCallback } from "@/app/hooks/useAssetPreloader";
import { useRouter } from "next/navigation";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [total, setTotal] = useState(0);
  const router = useRouter();
  const progressRef = useRef<ProgressCallback>((current, total) => {
    setProgress(current);
    setTotal(total);
  });

  useEffect(() => {
    preloadAllAssets(progressRef.current).then(() => {
      setIsLoading(false);
      router.push("/home");
    });
  }, [router]);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen onLoaded={() => setIsLoading(false)} progress={progress} total={total} />}
      </AnimatePresence>
    </>
  );
}
