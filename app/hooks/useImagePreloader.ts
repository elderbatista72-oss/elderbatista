"use client";

import { useCallback } from "react";
import assetsMap from "@/app/data/assets_map.json";
import { Asset } from "@/app/types";

const loadedImages = new Set<string>();

function getImagePath(asset: Asset): string {
  const match = asset.image.match(/^\/images\/([A-Z])\/(.+)$/i);
  if (match) {
    const letter = match[1].toUpperCase();
    const name = match[2].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ç/g, "c");
    return `/assets/images/${letter}_${name}.png`;
  }
  if (asset.image.startsWith("/assets/images/")) {
    const normalizedImage = asset.image.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ç/g, "c");
    return normalizedImage.endsWith(".png") ? normalizedImage : `${normalizedImage}.png`;
  }
  const normalizedImage = asset.image.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ç/g, "c");
  return `${normalizedImage}.png`;
}

export function useImagePreloader() {
  const preloadImages = useCallback((letter: string) => {
    const assets = assetsMap[letter as keyof typeof assetsMap];
    if (!assets) return;

    assets.forEach((asset: Asset) => {
      const path = getImagePath(asset);
      if (!loadedImages.has(path)) {
        const img = new Image();
        img.src = path;
        loadedImages.add(path);
      }
    });
  }, []);

  return { preloadImages };
}
