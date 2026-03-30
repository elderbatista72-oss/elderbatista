const consonant = '[bcdfghjklmnpqrstvwxyzçlhñ]';
const vowel = '[aeiouáéíóúàèìòùâêîôûãõäëïöü]';
const digraph = '(?:lh|nh|gu|qu|ge|gi|ce|ci)';

const syllablePatterns: Array<{ pattern: RegExp; keep: boolean }> = [
  { pattern: new RegExp(`^${digraph}${vowel}+`, 'i'), keep: true },
  { pattern: new RegExp(`^${consonant}${vowel}+`, 'i'), keep: true },
  { pattern: new RegExp(`^${vowel}+`, 'i'), keep: true },
  { pattern: new RegExp(`^${consonant}+`, 'i'), keep: true },
  { pattern: /^./, keep: true },
];

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/lh/g, 'lh')
    .replace(/nh/g, 'nh')
    .replace(/gu(?=[aeiouáéíóúàèìòùâêîôûãõäëïöü])/g, 'gu')
    .replace(/qu(?=[aeiouáéíóúàèìòùâêîôûãõäëïöü])/g, 'qu');
}

export function extractSyllables(word: string): string[] {
  const normalized = normalizeText(word);
  const syllables: string[] = [];
  let current = 0;

  while (current < normalized.length) {
    let found = false;

    for (const { pattern } of syllablePatterns) {
      const match = normalized.slice(current).match(pattern);
      if (match) {
        const syllable = match[0];
        const originalSyllable = word
          .slice(current)
          .substring(0, syllable.length);
        syllables.push(originalSyllable.toUpperCase());
        current += syllable.length;
        found = true;
        break;
      }
    }

    if (!found) {
      const char = normalized[current];
      syllables.push(char.toUpperCase());
      current++;
    }
  }

  return syllables.filter(s => s.length > 0);
}

export function hasIsolatedLetter(word: string, syllables: string[]): boolean {
  const fullWord = syllables.join('');
  const normalized = normalizeText(word);
  return syllables.some(s => {
    const sNorm = normalizeText(s);
    return normalized.startsWith(sNorm) === false;
  });
}

export function joinSyllables(syllables: string[]): string {
  return syllables.join('').toUpperCase();
}
