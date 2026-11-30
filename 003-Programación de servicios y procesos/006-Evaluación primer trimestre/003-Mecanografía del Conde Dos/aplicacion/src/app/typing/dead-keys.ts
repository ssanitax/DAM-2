/** Acentos de teclas muertas (teclado ES). */
export type DeadAccent = 'acute' | 'diaeresis' | 'grave' | 'circumflex';

const COMBINE: Record<DeadAccent, Record<string, string>> = {
  acute: {
    a: 'á',
    e: 'é',
    i: 'í',
    o: 'ó',
    u: 'ú',
    A: 'Á',
    E: 'É',
    I: 'Í',
    O: 'Ó',
    U: 'Ú',
  },
  diaeresis: {
    u: 'ü',
    U: 'Ü',
    o: 'ö',
    O: 'Ö',
    a: 'ä',
    A: 'Ä',
    e: 'ë',
    E: 'Ë',
    i: 'ï',
    I: 'Ï',
  },
  grave: {
    a: 'à',
    e: 'è',
    i: 'ì',
    o: 'ò',
    u: 'ù',
    A: 'À',
    E: 'È',
    I: 'Ì',
    O: 'Ò',
    U: 'Ù',
  },
  circumflex: {
    a: 'â',
    e: 'ê',
    i: 'î',
    o: 'ô',
    u: 'û',
    A: 'Â',
    E: 'Ê',
    I: 'Î',
    O: 'Ô',
    U: 'Û',
  },
};

const DEAD_GLYPH: Record<DeadAccent, string> = {
  acute: '´',
  diaeresis: '¨',
  grave: '`',
  circumflex: '^',
};

/**
 * Detecta tecla muerta en teclado español.
 * En ES: Quote = ´ / ¨ · BracketLeft = ` / ^
 */
export function resolveDeadKey(event: KeyboardEvent): DeadAccent | null {
  if (event.key === '´') {
    return 'acute';
  }
  if (event.key === '¨') {
    return 'diaeresis';
  }
  if (event.key === '`') {
    return 'grave';
  }
  if (event.key === '^') {
    return 'circumflex';
  }
  if (event.key !== 'Dead') {
    return null;
  }
  if (event.code === 'Quote') {
    return event.shiftKey ? 'diaeresis' : 'acute';
  }
  if (event.code === 'BracketLeft' || event.code === 'Backquote') {
    return event.shiftKey ? 'circumflex' : 'grave';
  }
  // Por defecto en ES la muerta más habitual es la aguda.
  return event.shiftKey ? 'diaeresis' : 'acute';
}

/** Combina acento pendiente + siguiente pulsación (espacio → el propio signo). */
export function applyDead(dead: DeadAccent, key: string): string {
  if (key === ' ') {
    return DEAD_GLYPH[dead];
  }
  return COMBINE[dead][key] ?? key;
}
