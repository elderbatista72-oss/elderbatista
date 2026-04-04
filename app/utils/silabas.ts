const DITONGOS = ["ai", "ei", "oi", "ou", "eu", "iu", "ão", "ãe", "õe", "am", "em", "om"];
const TRITONGOS = ["uai", "uei", "uo", "ião", "uam", "uem"];
const VOGAIS = "aeiouáéíóúâêôãõ";
const CONSOANTES_SIMPLES = "bcdfghjklmnpqrstvwxyz";
const ENCONTROS_CONSONANTAIS_VALIDOS = [
  "bl", "br", "cl", "cr", "dr", "fl", "fr", "gl", "gr", "kl", "kr", "pl", "pr", "tr", "vr", "tl", "ch", "lh", "nh"
];

export function separarSilabas(palavra: string): string[] {
  const palavraLower = palavra.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const resultado: string[] = [];
  let i = 0;

  while (i < palavraLower.length) {
    const char = palavraLower[i];
    const nextChar = palavraLower[i + 1];
    const nextNextChar = palavraLower[i + 2];

    if (isVogal(char)) {
      if (isVogal(nextChar)) {
        const digrafo = char + nextChar;
        if (isTritongo(digrafo + (nextNextChar || ""))) {
          resultado.push(char + nextChar + nextNextChar);
          i += 3;
          continue;
        }
        if (isDitongo(digrafo)) {
          let silaba = char + nextChar;
          let j = i + 2;
          while (j < palavraLower.length && isVogal(palavraLower[j])) {
            silaba += palavraLower[j];
            j++;
          }
          resultado.push(silaba);
          i = j;
          continue;
        }
        if (isHiato(char, nextChar)) {
          resultado.push(char);
          i++;
          continue;
        }
        resultado.push(char);
        i++;
        continue;
      }

      if (isConsoante(nextChar) && isVogal(nextNextChar)) {
        const encontro = nextChar + (palavraLower[i + 2] || "") + (palavraLower[i + 3] || "");
        if (isEncontroValido(encontro)) {
          resultado.push(char + nextChar + nextNextChar);
          i += 3;
          continue;
        }
        
        if (isConsoante(nextChar) && !isConsoante(nextNextChar)) {
          resultado.push(char + nextChar);
          i += 2;
          continue;
        }
      }

      resultado.push(char);
      i++;
      continue;
    }

    if (isConsoante(char)) {
      if (isVogal(nextChar)) {
        let silaba = char;
        i++;

        while (i < palavraLower.length && isVogal(palavraLower[i])) {
          const digrafo = palavraLower[i - 1] + palavraLower[i];
          if (isDitongo(digrafo) && i + 1 < palavraLower.length && !isVogal(palavraLower[i + 1])) {
            silaba += palavraLower[i];
            i++;
            break;
          }
          silaba += palavraLower[i];
          i++;
        }

        resultado.push(silaba);
        continue;
      }

      if (isConsoante(nextChar) && isVogal(nextNextChar)) {
        if (isEncontroValido(char + nextChar)) {
          resultado.push(char + nextChar + nextNextChar);
          i += 3;
          continue;
        }
        resultado.push(char + nextChar);
        i += 2;
        continue;
      }

      resultado.push(char);
      i++;
      continue;
    }

    resultado.push(char);
    i++;
  }

  return resultado.map(s => s.toUpperCase());
}

function isVogal(char: string): boolean {
  return VOGAIS.includes(char.toLowerCase());
}

function isConsoante(char: string): boolean {
  return CONSOANTES_SIMPLES.includes(char.toLowerCase());
}

function isDitongo(sequencia: string): boolean {
  return DITONGOS.some(d => sequencia.toLowerCase().startsWith(d));
}

function isTritongo(sequencia: string): boolean {
  return TRITONGOS.some(t => sequencia.toLowerCase().startsWith(t));
}

function isHiato(vogal1: string, vogal2: string): boolean {
  const hiatos = [
    ["a", "e"], ["a", "i"], ["a", "o"], ["e", "i"], ["e", "o"], ["i", "a"], ["i", "e"], ["i", "o"],
    ["o", "a"], ["o", "e"], ["o", "i"], ["u", "a"], ["u", "e"], ["u", "i"], ["u", "o"],
    ["â", "e"], ["ê", "i"], ["ô", "a"], ["á", "i"]
  ];
  return hiatos.some(([v1, v2]) => vogal1.toLowerCase() === v1 && vogal2.toLowerCase() === v2);
}

function isEncontroValido(sequencia: string): boolean {
  const lower = sequencia.toLowerCase();
  return ENCONTROS_CONSONANTAIS_VALIDOS.some(e => lower.startsWith(e));
}
