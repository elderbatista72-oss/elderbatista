import { Asset } from "@/app/types";

const ASSETS_BASE_PATH = "/assets/images";
const EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

export function parseImageFilename(filename: string): { letter: string; name: string } | null {
  const match = filename.match(/^([A-Z])_(.+)\.[a-z]+$/i);
  if (match) {
    return {
      letter: match[1].toUpperCase(),
      name: match[2].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ç/g, "c"),
    };
  }
  return null;
}

export async function findAssetImage(letter: string, name: string): Promise<string | null> {
  const normalizedName = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ç/g, "c");
  const baseName = `${letter.toUpperCase()}_${normalizedName}`;

  for (const ext of EXTENSIONS) {
    const path = `${ASSETS_BASE_PATH}/${baseName}${ext}`;
    try {
      const response = await fetch(path, { method: "HEAD" });
      if (response.ok) return path;
    } catch {
      continue;
    }
  }
  return null;
}

export function getImageForAsset(asset: Asset): string {
  const parsed = parseImageFilename(asset.image);
  if (parsed) {
    const { letter, name } = parsed;
    return `/assets/images/${letter.toUpperCase()}_${name}`;
  }
  return asset.image;
}

export async function getAvailableImages(): Promise<{ letter: string; name: string; path: string }[]> {
  return [];
}
