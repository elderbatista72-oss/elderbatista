import assetsMap from "@/app/data/assets_map.json";
import { Asset } from "@/app/types";

const EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

const preloadedAudios = new Map<string, HTMLAudioElement>();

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

function getAudioPath(letter: string, name?: string): string {
  if (name) {
    const normalizedName = name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ç/g, "c");
    return `/assets/sons/${letter.toUpperCase()}_${normalizedName}.mp3`;
  }
  return `/assets/sons/letras/${letter.toUpperCase()}.mp3`;
}

function getSyllableAudioPath(syllable: string): string {
  const firstLetter = syllable[0].toUpperCase();
  const normalizedSyllable = syllable.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return `/assets/sons/silabas/${firstLetter}_${normalizedSyllable}.mp3`;
}

export function getPreloadedAudio(src: string): HTMLAudioElement | undefined {
  return preloadedAudios.get(src);
}

export function preloadAudio(src: string): Promise<void> {
  return new Promise((resolve) => {
    const audio = new Audio();
    audio.preload = "auto";
    audio.addEventListener("canplaythrough", () => {
      preloadedAudios.set(src, audio);
      resolve();
    });
    audio.addEventListener("error", () => {
      resolve();
    });
    audio.src = src;
    audio.load();
  });
}

export type ProgressCallback = (current: number, total: number) => void;

export async function preloadAllAssets(onProgress?: ProgressCallback): Promise<void> {
  const letters = Object.keys(assetsMap);
  
  const imagePaths: string[] = [];
  const audioPaths: string[] = [];
  const syllableAudios = new Set<string>();

  for (const letter of letters) {
    const assets = assetsMap[letter as keyof typeof assetsMap];
    imagePaths.push(getImagePath(assets[0]));
    
    const audioPath = getAudioPath(letter);
    audioPaths.push(audioPath);

    for (const vowel of ["a", "e", "i", "o", "u"]) {
      syllableAudios.add(getSyllableAudioPath(letter + vowel));
    }
  }

  syllableAudios.add("/assets/sons/silabas/Aviso.mp3");

  const allAudioPaths = [...audioPaths, ...Array.from(syllableAudios)];
  const totalItems = imagePaths.length + allAudioPaths.length;
  let loadedItems = 0;

  const updateProgress = () => {
    loadedItems++;
    if (onProgress) {
      onProgress(loadedItems, totalItems);
    }
  };

  const imagePromises: Promise<void>[] = imagePaths.map((imgPath) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => { updateProgress(); resolve(); };
      img.onerror = () => { updateProgress(); resolve(); };
      img.src = imgPath;
    });
  });

  const audioPromises: Promise<void>[] = allAudioPaths.map((audioPath) => {
    return preloadAudio(audioPath).then(updateProgress);
  });

  await Promise.all([...imagePromises, ...audioPromises]);
}
