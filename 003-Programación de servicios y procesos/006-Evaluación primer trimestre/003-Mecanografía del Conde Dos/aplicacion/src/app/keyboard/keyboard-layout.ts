/**
 * API pública del teclado: reexporta tipos, constantes y helpers
 * que usan el layout activo (ver layout-runtime / KeyboardService).
 */
export { SHIFT_LEFT, SHIFT_RIGHT, isShiftKey } from './layouts/build-layout';
export type {
  CharKeyPlan,
  KeyDef,
  KeyboardLayoutId,
  KeyboardLayoutPreference,
  KeyboardRow,
  SystemKeyboardDetection,
} from './layouts/types';
export { ES_ES_ROWS as ES_LAYOUT } from './layouts/es-es';
export { layoutOptions, getLayout, DEFAULT_LAYOUT_ID } from './layouts/registry';
export {
  setActiveLayout,
  getActiveLayout,
  getActiveLayoutId,
  getActiveRows,
  planForChar,
  keyDef,
  fingerForKey,
  charNeedsShift,
  isShiftMiss,
  physicalKeysForChar,
  physicalKeysForStats,
  fingerForChar,
  keyIdForChar,
} from './layout-runtime';
