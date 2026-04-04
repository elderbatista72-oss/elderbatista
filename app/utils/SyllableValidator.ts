const VALID_SYLLABLES: readonly string[] = [
  "BA", "BE", "BI", "BO", "BU",
  "CA", "CE", "CI", "CO", "CU",
  "CHA", "CHE", "CHI", "CHO", "CHU",
  "DA", "DE", "DI", "DO", "DU",
  "FA", "FE", "FI", "FO", "FU",
  "GA", "GE", "GI", "GO", "GU",
  "GUA", "GUE", "GUI", "GUO",
  "HA", "HE", "HI", "HO", "HU",
  "JA", "JE", "JI", "JO", "JU",
  "KA", "KE", "KI", "KO", "KU",
  "LA", "LE", "LI", "LO", "LU",
  "LHA", "LHE", "LHI", "LHO", "LHU",
  "MA", "ME", "MI", "MO", "MU",
  "NA", "NE", "NI", "NO", "NU",
  "NHA", "NHE", "NHI", "NHO", "NHU",
  "PA", "PE", "PI", "PO", "PU",
  "QUA", "QUE", "QUI",
  "RA", "RE", "RI", "RO", "RU",
  "SA", "SE", "SI", "SO", "SU",
  "TA", "TE", "TI", "TO", "TU",
  "VA", "VE", "VI", "VO", "VU",
  "WA", "WE", "WI", "WO", "WU",
  "XA", "XE", "XI", "XO", "XU",
  "ZA", "ZE", "ZI", "ZO", "ZU",
  "CE", "CI",
  "GE", "GI",
  "JE", "JI",
  "BLA", "BLE", "BLI", "BLO", "BLU",
  "BRA", "BRE", "BRI", "BRO", "BRU",
  "CLA", "CLE", "CLI", "CLO", "CLU",
  "CRA", "CRE", "CRI", "CRO", "CRU",
  "DRA", "DRE", "DRI", "DRO", "DRU",
  "FLA", "FLE", "FLI", "FLO", "FLU",
  "FRA", "FRE", "FRI", "FRO", "FRU",
  "GLA", "GLE", "GLI", "GLO", "GLU",
  "GRA", "GRE", "GRI", "GRO", "GRU",
  "PLA", "PLE", "PLI", "PLO", "PLU",
  "PRA", "PRE", "PRI", "PRO", "PRU",
  "TRA", "TRE", "TRI", "TRO", "TRU",
  "TLA", "TLE", "TLI", "TLO", "TLU",
  "VRA", "VRE", "VRI", "VRO", "VRU",
];

export const VALID_SYLLABLES_SET: ReadonlySet<string> = new Set(VALID_SYLLABLES);

const DIGRAPHS_THAT_EXTEND: readonly string[] = [
  "CH", "LH", "NH",
  "GU", "QU",
];

const VOWELS = ["A", "E", "I", "O", "U"];

export const SyllableValidator = {
  validate(s1: string, s2: string): boolean {
    if (!s1 || !s2) return false;
    const syllable = (s1 + s2).toUpperCase();
    return VALID_SYLLABLES_SET.has(syllable);
  },
  validateMultiple(letters: string[]): boolean {
    if (letters.length < 2) return false;
    const syllable = letters.join("").toUpperCase();
    return VALID_SYLLABLES_SET.has(syllable);
  },
  canBeExtended(letters: string[]): boolean {
    if (letters.length !== 2) return false;
    const base = letters.join("").toUpperCase();
    if (!DIGRAPHS_THAT_EXTEND.includes(base)) return false;
    return VOWELS.some(vowel => VALID_SYLLABLES_SET.has(base + vowel));
  },
  canBeExtendedWithValidTwoLetterSyllable(letters: string[]): boolean {
    if (letters.length !== 2) return false;
    const base = letters.join("").toUpperCase();
    const firstTwoLetters = base.substring(0, 2);
    const lastLetter = base.substring(2);
    const twoLetterValid = VALID_SYLLABLES_SET.has(firstTwoLetters);
    if (!twoLetterValid) return false;
    const threeLetterSyllable = firstTwoLetters + lastLetter;
    return VALID_SYLLABLES_SET.has(threeLetterSyllable);
  },
};
