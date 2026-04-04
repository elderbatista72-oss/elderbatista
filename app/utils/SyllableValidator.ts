const VALID_SYLLABLES: readonly string[] = [
  "BA", "BE", "BI", "BLA", "BLE", "BLI", "BLO", "BLU", "BO", "BRA", "BRE", "BRI", "BRO", "BRU", "BU",
  "CA", "CE", "CHA", "CHE", "CHI", "CHO", "CHU", "CI", "CLA", "CLE", "CLI", "CLO", "CLU", "CO", "CRA", "CRE", "CRI", "CRO", "CRU", "CU",
  "DA", "DE", "DI", "DO", "DRA", "DRE", "DRI", "DRO", "DU",
  "FA", "FE", "FI", "FLA", "FLE", "FLI", "FLO", "FLU", "FO", "FRA", "FRE", "FRI", "FRO", "FRU", "FU",
  "GA", "GE", "GI", "GLA", "GLE", "GLI", "GLO", "GLU", "GO", "GRA", "GRE", "GRI", "GRO", "GRU", "GU", "GUA", "GUE", "GUI", "GUO",
  "HA", "HE", "HI", "HO", "HU",
  "JA", "JE", "JI", "JO", "JU",
  "KA", "KE", "KI", "KO", "KU",
  "LA", "LE", "LI", "LO", "LU",
  "LHA", "LHE", "LHI", "LHO", "LHU",
  "MA", "ME", "MI", "MO", "MU",
  "NA", "NE", "NI", "NO", "NU",
  "NHA", "NHE", "NHI", "NHO", "NHU",
  "PA", "PE", "PI", "PLA", "PLE", "PLI", "PLO", "PLU", "PO", "PRA", "PRE", "PRI", "PRO", "PRU", "PU",
  "QUA", "QUE", "QUI", "QUO",
  "RA", "RE", "RI", "RO", "RU",
  "SA", "SE", "SI", "SO", "SU",
  "TA", "TE", "TI", "TLA", "TLE", "TLI", "TLO", "TLU", "TO", "TRA", "TRE", "TRI", "TRO", "TRU", "TU",
  "VA", "VE", "VI", "VO", "VU",
  "VRA", "VRE", "VRI", "VRO", "VRU",
  "WA", "WE", "WI", "WO", "WU",
  "XA", "XE", "XI", "XO", "XU",
  "YA", "YE", "YI", "YO", "YU",
  "ZA", "ZE", "ZI", "ZO",
];

export const VALID_SYLLABLES_SET: ReadonlySet<string> = new Set(VALID_SYLLABLES);

const DIGRAPHS_THAT_EXTEND: readonly string[] = [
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
};
