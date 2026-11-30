import { FingerId } from '../../core/models';
import {
  CharKeyPlan,
  DiaeresisDeadSpec,
  KeyDef,
  KeyboardLayoutDef,
  KeyboardLayoutId,
  KeyboardRow,
} from './types';

export const SHIFT_LEFT = 'ShiftL';
export const SHIFT_RIGHT = 'ShiftR';

export function isShiftKey(keyId: string): boolean {
  return keyId === SHIFT_LEFT || keyId === SHIFT_RIGHT;
}

function indexKeys(rows: KeyboardRow[]): Map<string, KeyDef> {
  const map = new Map<string, KeyDef>();
  for (const row of rows) {
    for (const key of row) {
      // Las estructurales no participan en planForChar / atribución.
      if (key.decorative) {
        continue;
      }
      map.set(key.id, key);
    }
  }
  return map;
}

export function buildLayout(opts: {
  id: KeyboardLayoutId;
  label: string;
  rows: KeyboardRow[];
  shiftedSymbol: Record<string, string>;
  acute: Record<string, string>;
  diaeresis: Record<string, string>;
  diaeresisDead: DiaeresisDeadSpec;
}): KeyboardLayoutDef {
  const keyById = indexKeys(opts.rows);

  const fingerForKey = (keyId: string): FingerId =>
    keyById.get(keyId)?.finger ?? 'RP';

  const shiftForLetterKey = (letterKeyId: string): string => {
    const finger = fingerForKey(letterKeyId);
    const leftHand: FingerId[] = ['LP', 'LR', 'LM', 'LI', 'LT'];
    return leftHand.includes(finger) ? SHIFT_RIGHT : SHIFT_LEFT;
  };

  const planForChar = (char: string): CharKeyPlan => {
    if (char === ' ') {
      return { keys: [' '], primaryKey: ' ', fingers: ['RT'] };
    }

    if (char in opts.acute) {
      const vowel = opts.acute[char];
      const keys =
        char !== char.toLowerCase()
          ? ['´', shiftForLetterKey(vowel), vowel]
          : ['´', vowel];
      return {
        keys,
        primaryKey: vowel,
        fingers: [...new Set(keys.map(fingerForKey))],
        deadKey: '´',
      };
    }

    if (char in opts.diaeresis) {
      const vowel = 'u';
      const dead = opts.diaeresisDead;
      const keys: string[] = [];
      if (dead.needsShift) {
        keys.push(SHIFT_LEFT);
      }
      keys.push(dead.key);
      if (char !== char.toLowerCase()) {
        keys.push(shiftForLetterKey(vowel));
      }
      keys.push(vowel);
      return {
        keys: [...new Set(keys)],
        primaryKey: vowel,
        fingers: [...new Set(keys.map(fingerForKey))],
        deadKey: dead.key,
      };
    }

    if (char in opts.shiftedSymbol) {
      const base = opts.shiftedSymbol[char];
      const shift = shiftForLetterKey(base);
      return {
        keys: [shift, base],
        primaryKey: base,
        fingers: [fingerForKey(shift), fingerForKey(base)],
      };
    }

    const lower = char.toLowerCase();
    if (keyById.has(lower)) {
      if (char !== lower && /[a-zñç]/i.test(char)) {
        const shift = shiftForLetterKey(lower);
        return {
          keys: [shift, lower],
          primaryKey: lower,
          fingers: [fingerForKey(shift), fingerForKey(lower)],
        };
      }
      return {
        keys: [lower],
        primaryKey: lower,
        fingers: [fingerForKey(lower)],
      };
    }

    if (keyById.has(char)) {
      return {
        keys: [char],
        primaryKey: char,
        fingers: [fingerForKey(char)],
      };
    }

    return {
      keys: [lower],
      primaryKey: lower,
      fingers: [fingerForKey(lower)],
    };
  };

  return {
    id: opts.id,
    label: opts.label,
    rows: opts.rows,
    shiftedSymbol: opts.shiftedSymbol,
    acute: opts.acute,
    diaeresis: opts.diaeresis,
    diaeresisDead: opts.diaeresisDead,
    planForChar,
    keyDef: (id) => keyById.get(id),
    fingerForKey,
  };
}

/** Vocal con tilde → vocal base (común ES / Latam). */
export const ACUTE_COMMON: Record<string, string> = {
  á: 'a',
  é: 'e',
  í: 'i',
  ó: 'o',
  ú: 'u',
  Á: 'a',
  É: 'e',
  Í: 'i',
  Ó: 'o',
  Ú: 'u',
};

export const DIAERESIS_COMMON: Record<string, string> = {
  ü: 'u',
  Ü: 'u',
};
