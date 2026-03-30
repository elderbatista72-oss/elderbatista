import { useCallback, useRef, useState } from "react";
import { Asset, AssetsMap } from "@/app/types";

export function useAssetRotation(assetsMap: AssetsMap | null) {
  const [currentAsset, setCurrentAsset] = useState<Asset | null>(null);
  const indexRef = useRef<Record<string, number>>({});

  const getNextAsset = useCallback(
    (letter: string): { asset: Asset | null; index: number } => {
      if (!assetsMap) return { asset: null, index: 0 };

      const assets = assetsMap[letter.toUpperCase()];
      if (!assets || assets.length === 0) return { asset: null, index: 0 };

      const currentIndex = indexRef.current[letter] ?? 0;
      const asset = assets[currentIndex];
      
      indexRef.current[letter] = (currentIndex + 1) % assets.length;
      
      setCurrentAsset(asset);
      return { asset, index: currentIndex };
    },
    [assetsMap]
  );

  const getCurrentIndex = useCallback((letter: string): number => {
    return indexRef.current[letter] ?? 0;
  }, []);

  return { getNextAsset, getCurrentIndex, currentAsset };
}
