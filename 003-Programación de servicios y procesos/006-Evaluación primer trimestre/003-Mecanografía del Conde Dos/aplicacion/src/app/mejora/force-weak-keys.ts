import { charNeedsShift, isShiftKey } from '../keyboard/keyboard-layout';
import { WeakKey } from '../stats/key-aggregate';

export interface CoverageReport {
  missing: WeakKey[];
  covered: WeakKey[];
  weakCounts: Array<{ key: string; count: number; need: number; rank: number }>;
  ok: boolean;
  coveredCount: number;
  totalCount: number;
}

/** Mínimo más alto para las peores del ranking; el resto, más flexible. */
export function minOccurrencesFor(key: string, rankIndex: number): number {
  if (key === ' ' || !shouldBoostKey(key)) {
    return 0;
  }
  if (/^[0-9]$/.test(key)) {
    return 2;
  }
  return rankIndex < 5 ? 3 : 2;
}

/** Signos que no forzamos con frases-drill (estropean el texto). */
export function shouldBoostKey(key: string): boolean {
  if (
    key === ' ' ||
    key === "'" ||
    key === '"' ||
    key === '‘' ||
    key === '’' ||
    key === '“' ||
    key === '”' ||
    key === '«' ||
    key === '»'
  ) {
    return false;
  }
  if (key === '´' || key === '`') {
    return false;
  }
  return true;
}

export function countChar(text: string, key: string): number {
  if (key === ' ') {
    return (text.match(/ /g) ?? []).length;
  }
  // Mayús no aparece en el texto: cuenta caracteres que la exigen.
  if (isShiftKey(key)) {
    let n = 0;
    for (const ch of text) {
      if (charNeedsShift(ch)) {
        n += 1;
      }
    }
    return n;
  }
  let n = 0;
  for (const ch of text) {
    if (ch === key) {
      n += 1;
    }
  }
  return n;
}

export function countableTargets(weakKeys: WeakKey[]): WeakKey[] {
  return weakKeys.filter((k) => k.key !== ' ' && minOccurrencesFor(k.key, 0) > 0);
}

export function analyzeWeakCoverage(
  text: string,
  weakKeys: WeakKey[]
): CoverageReport {
  const targets = countableTargets(weakKeys);
  const weakCounts = targets.map((k, rank) => {
    const need = minOccurrencesFor(k.key, rank);
    const count = countChar(text, k.key);
    return { key: k.key, count, need, rank };
  });

  const covered: WeakKey[] = [];
  const missing: WeakKey[] = [];
  targets.forEach((k, i) => {
    const row = weakCounts[i];
    if (row.count >= row.need) {
      covered.push(k);
    } else {
      missing.push(k);
    }
  });

  const totalCount = targets.length;
  const coveredCount = covered.length;
  return {
    missing,
    covered,
    weakCounts,
    coveredCount,
    totalCount,
    ok: totalCount > 0 && coveredCount > totalCount / 2,
  };
}

/**
 * Quita basura típica del modelo: woooow, listas T, t, x, x, y frases-drill.
 */
export function scrubDrillGarbage(input: string): string {
  let s = input;

  // "Practica el signo…", "Con «x»:", "Anota el número…"
  s = s.replace(/\bPractica\b[^.?!]*[.?!]/gi, ' ');
  s = s.replace(/\bCon\s*«[^»]+»\s*:[^.?!]*[.?!]/gi, ' ');
  s = s.replace(/\bAnota el número\b[^.?!]*[.?!]/gi, ' ');
  s = s.replace(/\brepiten\s+[A-ZÁÉÍÓÚÜÑ]\s*:[^.?!]*[.?!]/gi, ' ');

  // Listas de letras/cifras sueltas: "T, t, t, x, x, Q, q, 4, 4"
  s = s.replace(
    /(?:^|[.\s])(?:[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9「」'"](?:\s*,\s*[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9「」'"]){2,})(?=[.\s]|$)/gu,
    ' '
  );

  // Rachas absurdas: wwwwwooooow, xxxxx
  s = s.replace(/([A-Za-zÁÉÍÓÚÜÑáéíóúüñ])\1{2,}/gu, '$1$1');
  s = s.replace(/\b(?:wow|wo+)\b/gi, ' ');

  // Comillas/tildes sueltas repetidas: ' ' '   ´ ´ ´
  s = s.replace(/(?:'\s*){2,}/g, ' ');
  s = s.replace(/(?:´\s*){2,}/g, ' ');
  s = s.replace(/(?:`\s*){2,}/g, ' ');

  s = s.replace(/\s{2,}/g, ' ').replace(/\s+([.,;:!?…])/g, '$1').trim();
  return s;
}

/**
 * Frases de refuerzo: varias frases cortas con ~1 aparición cada una,
 * para repartir el carácter por el texto (no amontonarlo).
 */
export function sentencesForKey(key: string, count: number): string[] {
  if (!shouldBoostKey(key) || count <= 0) {
    return [];
  }
  const bank: Record<string, string[]> = {
    ShiftL: [
      'Tomás llegó temprano a Sevilla.',
      'Carmen eligió Toledo para el finde.',
      'Zaragoza abrió el mercado el lunes.',
    ],
    ShiftR: [
      'Tomás llegó temprano a Sevilla.',
      'Carmen eligió Toledo para el finde.',
      'Zaragoza abrió el mercado el lunes.',
    ],
    ñ: [
      'El niño miró la montaña.',
      'Soñó con un año tranquilo.',
      'El español anotó la lección.',
    ],
    Ñ: ['Ñuño llegó desde el norte.', 'Guardó el Ñandú en el cuaderno.'],
    á: [
      'Mamá preparó el sofá.',
      'Cantará mañana en la sala.',
      'Habrá pan junto al café.',
    ],
    é: [
      'José pedirá café.',
      'Beberá leche esta tarde.',
      'El café estaba caliente.',
    ],
    í: [
      'Sí, Sofía vivirá allí.',
      'El día fue difícil.',
      'Pidió permiso al salir.',
    ],
    ó: [
      'El león saltó lejos.',
      'Había un montón de hojas.',
      'Sonó el teléfono otra vez.',
    ],
    ú: [
      'La brújula fue útil.',
      'Marcó el rumbo del viaje.',
      'Buscó un mapa azul.',
    ],
    ü: [
      'La cigüeña cruzó el cielo.',
      'Güemes quedó en el valle.',
    ],
    Á: ['África abrió el álbum.', 'Álvaro llegó al alba.'],
    É: ['Él eligió el este.', 'Érica tomó el tren.'],
    Í: ['Íñigo inició la marcha.', 'Ícaro miró el horizonte.'],
    Ó: ['Óscar oyó la ópera.', 'Óliver salió de Sevilla.'],
    Ú: ['Úrsula guardó la carta.', 'Fue la última del cajón.'],
    '¿': ['¿Quién llegó primero?', '¿Qué había pasado?'],
    '¡': ['¡Qué mañana tan clara!', '¡Vaya puerto más animado!'],
    T: [
      'Tomás salió al atardecer.',
      'Teresa miró el mapa.',
      'Toledo apareció al fondo.',
    ],
    Q: [
      'Quique esperó en el muelle.',
      'Quintín llegó más tarde.',
      'Quedaron junto al barco.',
    ],
    S: [
      'Sara salió temprano.',
      'Sofía tomó el bus.',
      'Segovia quedó cerca.',
    ],
    U: [
      'Ulises contó su viaje.',
      'Úrsula escuchó atenta.',
      'Uruguay era el destino.',
    ],
    E: [
      'Elena eligió la costa.',
      'Emilio miró el este.',
      'El cielo estaba limpio.',
    ],
    C: [
      'Carlos llegó a Córdoba.',
      'Carmen pidió café.',
      'Conocieron el centro.',
    ],
    X: [
      'Ximena saludó en la plaza.',
      'Xavier respondió al momento.',
      'Hubo un traspaso a las once.',
    ],
    x: [
      'El taxi paró enfrente.',
      'Dejó la caja en el fax.',
      'El precio fue exacto.',
    ],
    w: [
      'El kiwi estaba fresco.',
      'Miraron el web del bar.',
      'Había wifi en la sala.',
    ],
    W: [
      'Walter llegó al West.',
      'Wendy llevó el Walkman.',
      'Esperaron junto al kiosco.',
    ],
    '8': [
      'Quedaron a las 8.',
      'El tren 8 llegó tarde.',
      'Era el día 8 del mes.',
    ],
    '5': [
      'La sala 5 estaba llena.',
      'Salieron a las 5.',
      'Era el día 5 de marzo.',
    ],
    '3': [
      'El grupo 3 salió primero.',
      'Quedaron a las 3.',
      'El andén 3 estaba vacío.',
    ],
    '4': [
      'La línea 4 paró cerca.',
      'El bloque 4 era el correcto.',
      'Salieron a las 4.',
    ],
  };

  const fromBank = bank[key];
  if (fromBank?.length) {
    const out: string[] = [];
    for (let i = 0; i < count; i++) {
      out.push(fromBank[i % fromBank.length]);
    }
    return out;
  }
  if (/^[0-9]$/.test(key)) {
    return [
      `Quedaron a las ${key}.`,
      `El andén ${key} estaba quieto.`,
      `Era el día ${key} del mes.`,
    ].slice(0, count);
  }
  if (key.length === 1 && /[A-ZÁÉÍÓÚÜÑ]/.test(key)) {
    return [
      `${key}eresa miró el mapa.`,
      `Pasaron por ${key}oledo al mediodía.`,
      `${key}arragona quedó para otro día.`,
    ].slice(0, count);
  }
  if (key.length === 1 && /[a-záéíóúüñ]/.test(key)) {
    return [
      `Anotaron ${key}asa en el margen.`,
      `Luego escribieron ${key}oco con calma.`,
      `Al final quedó ${key}ima clara.`,
    ].slice(0, count);
  }
  return [];
}

/** @deprecated usar sentencesForKey */
export function sentenceForKey(key: string): string {
  return sentencesForKey(key, 1)[0] ?? '';
}

export function boostMissingKeys(
  text: string,
  missingInRankOrder: WeakKey[],
  allTargets: WeakKey[]
): string {
  const missing = missingInRankOrder.filter((k) => shouldBoostKey(k.key));
  if (!missing.length) {
    return text;
  }
  let out = text.trim();
  const used = new Set<string>();
  for (const k of missing) {
    if (used.has(k.key)) {
      continue;
    }
    used.add(k.key);
    const rank = allTargets.findIndex((t) => t.key === k.key);
    const need = minOccurrencesFor(k.key, rank < 0 ? 99 : rank);
    let have = countChar(out, k.key);
    if (have >= need) {
      continue;
    }
    const bits = sentencesForKey(k.key, need - have);
    for (const bit of bits) {
      const trimmed = bit.trim();
      if (!trimmed || out.includes(trimmed)) {
        continue;
      }
      out = `${out} ${trimmed}`.trim();
      have = countChar(out, k.key);
      if (have >= need) {
        break;
      }
    }
  }
  return dedupeRepeatedSentences(out);
}

/** Quita frases idénticas seguidas por si el modelo o un boost previo las duplicó. */
export function dedupeRepeatedSentences(text: string): string {
  const parts = text
    .split(/(?<=[.!?…])\s+/)
    .map((p) => p.trim())
    .filter(Boolean);
  const out: string[] = [];
  let prev = '';
  for (const p of parts) {
    if (p === prev) {
      continue;
    }
    out.push(p);
    prev = p;
  }
  return out.join(' ');
}

export function softTrimBase(text: string, maxLen: number): string {
  let s = text.trim();
  if (s.length <= maxLen) {
    return s;
  }
  const cut = s.slice(0, maxLen);
  const last = Math.max(
    cut.lastIndexOf('. '),
    cut.lastIndexOf('? '),
    cut.lastIndexOf('! ')
  );
  s = last > maxLen * 0.4 ? cut.slice(0, last + 1).trim() : cut.trim();
  if (s && !/[.!?…]$/.test(s)) {
    s += '.';
  }
  return s;
}

/** Heurística: el texto parece un drill absurdo. */
export function looksLikeDrillJunk(text: string): boolean {
  if (/\bPractica\b/i.test(text)) {
    return true;
  }
  if (/(?:[A-Za-z0-9]\s*,\s*){4,}[A-Za-z0-9]/.test(text)) {
    return true;
  }
  if (/([A-Za-zÁÉÍÓÚÜÑáéíóúüñ])\1{4,}/u.test(text)) {
    return true;
  }
  if (/\bw+o+w+\b/i.test(text)) {
    return true;
  }
  return false;
}
