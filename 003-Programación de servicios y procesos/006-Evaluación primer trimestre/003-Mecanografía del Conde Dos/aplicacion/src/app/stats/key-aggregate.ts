import { KeyStats, PracticeSession } from '../core/models';
import {
  SHIFT_LEFT,
  SHIFT_RIGHT,
  isShiftKey,
  physicalKeysForChar,
} from '../keyboard/keyboard-layout';
import { sessionWeight } from './time-weight';

export interface KeyAgg {
  correct: number;
  errors: number;
  corrected: number;
  timeMs: number;
  keystrokes: number;
}

export interface WeakKey {
  key: string;
  label: string;
  samples: number;
  accuracyReal: number;
  errors: number;
}

/** Normaliza ShiftL/ShiftR a una sola clave de stats. */
function canonicalKey(key: string): string {
  if (isShiftKey(key)) {
    return SHIFT_LEFT;
  }
  if (/[—–−‐‑‒]/.test(key)) {
    return '-';
  }
  if (/[«»“”]/.test(key)) {
    return '"';
  }
  if (/[‘’‚‛]/.test(key)) {
    return "'";
  }
  return key;
}

/** Etiqueta para practicar: respeta mayúsculas (A ≠ a). */
export function displayPracticeChar(key: string): string {
  if (key === ' ') {
    return 'Espacio';
  }
  if (isShiftKey(key)) {
    return 'Mayús';
  }
  if (key === '´') {
    return 'Tilde ´';
  }
  if (key === '`') {
    return 'Diéresis `';
  }
  // Guion tipográfico o el del teclado: siempre mostrar el guion normal.
  if (key === '-' || key === '—' || key === '–' || key === '−') {
    return '-';
  }
  return key;
}

/** @deprecated usar displayPracticeChar */
export function displayPhysicalKey(key: string): string {
  return displayPracticeChar(key);
}

function addAgg(
  map: Map<string, KeyAgg>,
  id: string,
  stats: KeyStats | KeyAgg,
  w: number,
  timeShare = 1
): void {
  const prev = map.get(id) ?? {
    correct: 0,
    errors: 0,
    corrected: 0,
    timeMs: 0,
    keystrokes: 0,
  };
  map.set(id, {
    correct: prev.correct + (stats.correct ?? 0) * w,
    errors: prev.errors + (stats.errors ?? 0) * w,
    corrected: prev.corrected + (stats.corrected ?? 0) * w,
    timeMs: prev.timeMs + ((stats.timeMs ?? 0) / timeShare) * w,
    keystrokes: prev.keystrokes + (stats.keystrokes ?? 0) * w,
  });
}

/** Agrega a teclas físicas del heatmap (incluye Mayús). */
export function aggregatePerKey(
  sessions: PracticeSession[],
  now = new Date()
): Map<string, KeyAgg> {
  const map = new Map<string, KeyAgg>();
  for (const session of sessions) {
    const w = sessionWeight(session.finishedAt, now);
    if (w <= 0) {
      continue;
    }
    for (const [key, stats] of Object.entries(session.perKey ?? {})) {
      if (isShiftKey(key)) {
        // Misma precisión en ambas teclas Mayús del teclado en pantalla.
        addAgg(map, SHIFT_LEFT, stats, w);
        addAgg(map, SHIFT_RIGHT, stats, w);
        continue;
      }
      if (key === '…') {
        continue;
      }
      const physical = physicalKeysForChar(key);
      const ids = physical.length ? physical : [canonicalKey(key)];
      const share = ids.length || 1;
      for (const id of ids) {
        if (isShiftKey(id)) {
          continue;
        }
        addAgg(map, id, stats, w, share);
      }
    }
  }
  return map;
}

/** Agrega por carácter escrito (distingue A de a) e incluye Mayús. */
export function aggregateByCharacter(
  sessions: PracticeSession[],
  now = new Date()
): Map<string, KeyAgg> {
  const map = new Map<string, KeyAgg>();
  for (const session of sessions) {
    const w = sessionWeight(session.finishedAt, now);
    if (w <= 0) {
      continue;
    }
    for (const [rawKey, stats] of Object.entries(session.perKey ?? {})) {
      if (rawKey === '…') {
        continue;
      }
      const key = canonicalKey(rawKey);
      addAgg(map, key, stats, w);
    }
  }
  return map;
}

export function accuracyRealOf(v: KeyAgg | KeyStats): number {
  const hits = v.correct ?? 0;
  const misses = v.errors ?? 0;
  const total = hits + misses;
  if (!total) {
    return 100;
  }
  return Math.round((hits / total) * 1000) / 10;
}

/**
 * Ranking compartido (Estadísticas + Mejora) a partir de TODAS las sesiones
 * del perfil (zona libre, periódicos, Wikipedia, Mejora…), con peso temporal.
 * Distingue mayúsculas/minúsculas e incluye la tecla Mayús (olvidos de Shift).
 */
export function worstKeysFromSessions(
  sessions: PracticeSession[],
  limit = 15,
  now = new Date()
): WeakKey[] {
  return [...aggregateByCharacter(sessions, now).entries()]
    .map(([key, v]) => {
      const samples = v.correct + v.errors;
      return {
        key,
        label: displayPracticeChar(key),
        samples: Math.round(samples),
        accuracyReal: accuracyRealOf(v),
        errors: Math.round(v.errors * 10) / 10,
      };
    })
    .filter(
      (r) =>
        r.samples >= 2 &&
        r.accuracyReal < 100 &&
        r.key !== '…' &&
        r.key !== '—' &&
        r.key !== '–' &&
        r.key !== '«' &&
        r.key !== '»' &&
        r.key !== '“' &&
        r.key !== '”' &&
        r.key !== '‘' &&
        r.key !== '’'
    )
    .sort(
      (a, b) => a.accuracyReal - b.accuracyReal || b.samples - a.samples
    )
    .slice(0, limit);
}
