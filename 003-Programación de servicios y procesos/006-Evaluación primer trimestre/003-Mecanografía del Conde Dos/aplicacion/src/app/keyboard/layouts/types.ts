import { FingerId } from '../../core/models';

export type KeyboardLayoutId = 'es-ES' | 'es-LATAM';

/** Preferencia de perfil: auto = detectar SO; o forzar un layout. */
export type KeyboardLayoutPreference = 'auto' | KeyboardLayoutId;

export interface KeyDef {
  id: string;
  /** Leyenda principal (sin Mayús), como en la tecla física. */
  label: string;
  /** Leyenda con Mayús (arriba en la tecla), si aplica. */
  shiftLabel?: string;
  /** Ancho relativo (1 = tecla normal). */
  width?: number;
  finger: FingerId;
  home?: boolean;
  /**
   * Tecla estructural (Tab, Intro, Retroceso…) solo visual:
   * no entra en estadísticas ni en el plan de escritura.
   */
  decorative?: boolean;
}

export type KeyboardRow = KeyDef[];

export interface CharKeyPlan {
  /** Teclas a iluminar a la vez (Mayús, tilde, letra…). */
  keys: string[];
  /** Tecla “principal” (letra/símbolo) para anclar el dedo principal. */
  primaryKey: string;
  /** Dedos que deben moverse (uno por tecla activa relevante). */
  fingers: FingerId[];
  /** Tecla muerta previa (´, ¨…) si el carácter la necesita. */
  deadKey?: string;
}

/** Cómo producir la diéresis (¨) como tecla muerta. */
export interface DiaeresisDeadSpec {
  /** Id de la tecla física base. */
  key: string;
  /** Si hay que pulsar Mayús para obtener ¨. */
  needsShift: boolean;
}

export interface KeyboardLayoutDef {
  id: KeyboardLayoutId;
  label: string;
  rows: KeyboardRow[];
  /** Símbolo tipado → id de tecla base (sin Mayús). */
  shiftedSymbol: Record<string, string>;
  /** Vocal con tilde → vocal base. */
  acute: Record<string, string>;
  /** ü/Ü → u. */
  diaeresis: Record<string, string>;
  diaeresisDead: DiaeresisDeadSpec;
  planForChar(char: string): CharKeyPlan;
  keyDef(id: string): KeyDef | undefined;
  fingerForKey(keyId: string): FingerId;
}

export interface SystemKeyboardDetection {
  klid: string | null;
  layoutId: KeyboardLayoutId;
  supported: boolean;
  label: string;
  detail: string;
}
