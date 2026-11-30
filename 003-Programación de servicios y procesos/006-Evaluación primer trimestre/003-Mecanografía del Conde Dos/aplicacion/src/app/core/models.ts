export type FingerId =
  | 'LP'
  | 'LR'
  | 'LM'
  | 'LI'
  | 'LT'
  | 'RT'
  | 'RI'
  | 'RM'
  | 'RR'
  | 'RP';

export const FINGER_LABELS: Record<FingerId, string> = {
  LP: 'Meñique izquierdo',
  LR: 'Anular izquierdo',
  LM: 'Medio izquierdo',
  LI: 'Índice izquierdo',
  LT: 'Pulgar izquierdo',
  RT: 'Pulgar derecho',
  RI: 'Índice derecho',
  RM: 'Medio derecho',
  RR: 'Anular derecho',
  RP: 'Meñique derecho',
};

/** Preferencia de teclado: auto = detectar SO; o forzar un layout soportado. */
export type KeyboardLayoutPreference = 'auto' | 'es-ES' | 'es-LATAM';

export interface ProfileSettings {
  showKeyboard: boolean;
  showFingers: boolean;
  /** Tamaño de fuente del texto de práctica (px). */
  textFontSize: number;
  /**
   * Modelo de Ollama para Mejora (nombre tal cual en `ollama list`, p. ej. gemma3:latest).
   * Vacío = usar el predeterminado de la app.
   */
  ollamaModel: string;
  /**
   * Distribución de teclado para guía / plan de teclas.
   * `auto` usa la detección de Windows; si no está soportada, fallback a es-ES.
   */
  keyboardLayout: KeyboardLayoutPreference;
}

export interface Profile {
  id: string;
  name: string;
  createdAt: string;
  settings: ProfileSettings;
}

export type CharStatus = 'pending' | 'correct' | 'corrected' | 'wrong';

export interface KeyStats {
  correct: number;
  errors: number;
  corrected: number;
  /** Tiempo acumulado al pulsar esa tecla (ms). */
  timeMs: number;
  keystrokes: number;
}

export interface ConfusionStat {
  expected: string;
  typed: string;
  count: number;
}

export interface FingerStats {
  correct: number;
  errors: number;
  keystrokes: number;
  timeMs: number;
}

export interface PracticeSession {
  id: string;
  profileId: string;
  mode: 'free' | 'news' | 'wiki' | 'mejora';
  sourceLabel?: string;
  startedAt: string;
  finishedAt: string;
  textLength: number;
  wpm: number;
  /** Acierto real: solo caracteres bien a la primera (sin haber fallado). */
  accuracyReal: number;
  /** Acierto final: caracteres dejados bien (incluye corregidos). */
  accuracyFinal: number;
  /** @deprecated usar accuracyReal; se mantiene por compatibilidad. */
  accuracy: number;
  errorRate: number;
  perKey: Record<string, KeyStats>;
  confusions: ConfusionStat[];
  perFinger: Record<string, FingerStats>;
}

export interface NewsSource {
  id: string;
  name: string;
  feedUrl: string;
}
