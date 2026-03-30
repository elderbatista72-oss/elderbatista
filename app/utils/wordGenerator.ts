import assetsMap from '@/app/data/assets_map.json';
import { extractSyllables } from './syllableExtractor';
import { Asset } from '@/app/types';

export interface WordData {
  label: string;
  image: string;
  syllables: string[];
  hasIsolatedLetter: boolean;
}

export function getAllWords(): WordData[] {
  const words: WordData[] = [];

  for (const letter of Object.keys(assetsMap)) {
    const assets: Asset[] = (assetsMap as Record<string, Asset[]>)[letter];
    for (const asset of assets) {
      const syllables = extractSyllables(asset.label);
      const fullWord = syllables.join('');
      const normalizedAsset = asset.label
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
      const normalizedFull = fullWord.toLowerCase();

      const hasIsolated = syllables.some((s, i) => {
        const sNorm = s.toLowerCase();
        const partStart = normalizedFull.indexOf(sNorm);
        if (partStart === -1) return false;
        const expectedPart = normalizedAsset.slice(partStart, partStart + sNorm.length);
        return expectedPart !== sNorm;
      });

      words.push({
        label: asset.label,
        image: asset.image,
        syllables,
        hasIsolatedLetter: hasIsolated || normalizedAsset !== normalizedFull,
      });
    }
  }

  return words;
}

export function getRandomWord(excludeLabel?: string): WordData {
  const allWords = getAllWords().filter(w => w.label !== excludeLabel);
  const randomIndex = Math.floor(Math.random() * allWords.length);
  return allWords[randomIndex];
}

export function generateOptions(correctSyllables: string[], allWords: WordData[], hasIsolatedLetter: boolean): string[] {
  const optionsSet = new Set<string>(correctSyllables.map(s => s.toUpperCase()));

  const allSyllables = allWords.flatMap(w => w.syllables);
  const uniqueSyllables = Array.from(new Set(allSyllables.map(s => s.toUpperCase())));

  const wrongSyllables = uniqueSyllables.filter(s => !optionsSet.has(s));

  const wrongToAdd = correctSyllables.length + 2;
  const shuffledWrong = wrongSyllables.sort(() => Math.random() - 0.5);

  for (const wrong of shuffledWrong) {
    if (optionsSet.size >= wrongToAdd) break;
    optionsSet.add(wrong);
  }

  if (hasIsolatedLetter) {
    const firstLetter = correctSyllables[0]?.[0]?.toUpperCase();
    if (firstLetter && !optionsSet.has(firstLetter) && optionsSet.size < wrongToAdd) {
      optionsSet.add(firstLetter);
    }
  }

  const optionsArray = Array.from(optionsSet);
  return optionsArray.sort(() => Math.random() - 0.5);
}

export function validateAnswer(selectedSyllables: string[], correctSyllables: string[]): boolean {
  if (selectedSyllables.length !== correctSyllables.length) return false;

  const selected = selectedSyllables.map(s => s.toUpperCase());
  const correct = correctSyllables.map(s => s.toUpperCase());

  return selected.every((s, i) => s === correct[i]);
}
