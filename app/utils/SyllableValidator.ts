const VALID_SYLLABLES: readonly string[] = [
  "BA", "BE", "BI", "BO", "BU",
  "CA", "CE", "CI", "CO", "CU",
  "DA", "DE", "DI", "DO", "DU",
  "FA", "FE", "FI", "FO", "FU",
  "GA", "GE", "GI", "GO", "GU",
  "HA", "HE", "HI", "HO", "HU",
  "JA", "JE", "JI", "JO", "JU",
  "KA", "KE", "KI", "KO", "KU",
  "LA", "LE", "LI", "LO", "LU",
  "MA", "ME", "MI", "MO", "MU",
  "NA", "NE", "NI", "NO", "NU",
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
];

export const VALID_SYLLABLES_SET: ReadonlySet<string> = new Set(VALID_SYLLABLES);

export const SyllableValidator = {
  validate(s1: string, s2: string): boolean {
    if (!s1 || !s2) return false;
    const syllable = (s1 + s2).toUpperCase();
    return VALID_SYLLABLES_SET.has(syllable);
  },
};
