/**
 * Limpia textos de práctica: solo español usable.
 * Quita griego y otros alfabetos; si aparecen entre () o comillas, se omite el trozo entero.
 */

/**
 * Caracteres permitidos en mecanografía ES (teclas habituales, sin AltGr raro).
 * Fuera: «» comillas tipográficas, etc.
 */
const ALLOWED_CHAR =
  /[A-Za-zÁÉÍÓÚÜÑáéíóúüñÇç0-9\s.,;:¡!¿?"'\-()%/]/u;

/** Letra “rara”: griego, cirílico, etc. (no latina básica ni española). */
const FOREIGN_LETTER = /[^\u0000-\u024F\u1E00-\u1EFF]/u;

function hasForeignLetters(chunk: string): boolean {
  return FOREIGN_LETTER.test(chunk);
}

function stripForeignSegments(input: string): string {
  let s = input;

  // Paréntesis / corchetes / llaves con letras raras → se quita el bloque entero.
  const wrappers: Array<[RegExp, string]> = [
    [/\([^)]*\)/g, '()'],
    [/\[[^\]]*\]/g, '[]'],
    [/\{[^}]*\}/g, '{}'],
  ];
  for (const [re] of wrappers) {
    s = s.replace(re, (block) => (hasForeignLetters(block) ? ' ' : block));
  }

  // Comillas con letras raras → omitir el interior (y las comillas).
  s = s.replace(/"([^"]*)"/g, (_, inner: string) =>
    hasForeignLetters(inner) ? ' ' : `"${inner}"`
  );
  s = s.replace(/'([^']*)'/g, (_, inner: string) => {
    if (inner.length <= 1) {
      return `'${inner}'`;
    }
    return hasForeignLetters(inner) ? ' ' : `'${inner}'`;
  });

  return s;
}

function keepAllowedChars(input: string): string {
  let out = '';
  for (const ch of input.normalize('NFC')) {
    if (ALLOWED_CHAR.test(ch)) {
      out += ch;
    } else if (FOREIGN_LETTER.test(ch) || /\p{L}/u.test(ch)) {
      // Letra no española: se omite (pocas letras sueltas no tumban el texto).
      continue;
    } else {
      out += ' ';
    }
  }
  return out;
}

function tidySpaces(input: string): string {
  return input
    .replace(/\s+([.,;:!?])/g, '$1')
    .replace(/\(\s*\)/g, ' ')
    .replace(/\[\s*\]/g, ' ')
    .replace(/"\s*"/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

/**
 * Devuelve texto apto para practicar. Si queda demasiado corto, retorna ''.
 */
export function sanitizePracticeText(
  input: string,
  opts?: { maxLen?: number; minLen?: number }
): string {
  const maxLen = opts?.maxLen ?? 580;
  const minLen = opts?.minLen ?? 40;

  let s = (input ?? '').trim();
  if (!s) {
    return '';
  }

  s = s.replace(/^```[\s\S]*?\n/, '').replace(/```$/g, '').trim();
  s = s.replace(/\r\n/g, '\n').replace(/\n+/g, ' ');
  // Tipografía → teclas reales del teclado ES (sin AltGr raro).
  s = s.replace(/…/g, '...'); // elipsis → tres puntos
  s = s.replace(/[—–−‐‑‒]/g, '-'); // rayas tipográficas → guion -
  s = s.replace(/[«»“”]/g, '"'); // comillas angulares/tipográficas → "
  s = s.replace(/[‘’‚‛]/g, "'"); // comillas simples tipográficas → '
  s = stripForeignSegments(s);
  s = keepAllowedChars(s);
  s = tidySpaces(s);

  if (s.length > maxLen) {
    const cut = s.slice(0, maxLen);
    const last = Math.max(
      cut.lastIndexOf('. '),
      cut.lastIndexOf('? '),
      cut.lastIndexOf('! '),
      cut.lastIndexOf('... ')
    );
    s = last > maxLen * 0.45 ? cut.slice(0, last + 1).trim() : cut.trim();
  }

  s = tidySpaces(s);
  if (s && !/[.!?]$/.test(s)) {
    s += '.';
  }

  if (s.length < minLen) {
    return '';
  }
  return s;
}
