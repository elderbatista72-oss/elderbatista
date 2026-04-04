"use client";

import Image from "next/image";
import { AssetImageProps } from "@/app/types";

function normalizeFileName(name: string): string {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ç/g, "c");
}

function convertPath(imagePath: string): string {
  const match = imagePath.match(/^\/images\/([A-Z])\/(.+)$/i);
  if (match) {
    const letter = match[1].toUpperCase();
    const name = normalizeFileName(match[2].toLowerCase());
    return `/assets/images/${letter}_${name}.png`;
  }
  
  if (imagePath.startsWith("/assets/images/")) {
    const normalizedImage = normalizeFileName(imagePath);
    if (normalizedImage.endsWith(".png") || normalizedImage.endsWith(".jpg") || normalizedImage.endsWith(".jpeg") || normalizedImage.endsWith(".webp")) {
      return normalizedImage;
    }
    return `${normalizedImage}.png`;
  }
  
  if (imagePath.startsWith("/assets/")) {
    return normalizeFileName(imagePath);
  }
  
  return `${normalizeFileName(imagePath)}.png`;
}

export function AssetImage({ imagePath, alt, className, priority }: AssetImageProps) {
  if (!imagePath) {
    return (
      <div className={`flex items-center justify-center bg-pastel-blue/20 rounded-2xl ${className}`}>
        <span className="text-4xl">{alt.charAt(0).toUpperCase()}</span>
      </div>
    );
  }

  const src = convertPath(imagePath);

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="(max-width: 768px) 192px, 256px"
      priority={priority}
      className={`object-contain p-2 ${className}`}
      style={className?.includes('feedback') ? { position: 'relative', width: '100%', height: '100%' } : undefined}
    />
  );
}
