import { FingerId } from '../core/models';
import { isShiftKey } from './layouts/build-layout';
import { DEFAULT_LAYOUT_ID, getLayout } from './layouts/registry';
import {
  CharKeyPlan,
  KeyDef,
  KeyboardLayoutDef,
  KeyboardLayoutId,
  KeyboardRow,
} from './layouts/types';

/** Layout activo para las funciones puras (motor, stats, teclado). */
let active: KeyboardLayoutDef = getLayout(DEFAULT_LAYOUT_ID);

export function setActiveLayout(id: KeyboardLayoutId): KeyboardLayoutDef {
  active = getLayout(id);
  return active;
}

export function getActiveLayout(): KeyboardLayoutDef {
  return active;
}

export function getActiveLayoutId(): KeyboardLayoutId {
  return active.id;
}

export function getActiveRows(): KeyboardRow[] {
  return active.rows;
}

export function planForChar(char: string): CharKeyPlan {
  return active.planForChar(char);
}

export function keyDef(id: string): KeyDef | undefined {
  return active.keyDef(id);
}

export function fingerForKey(keyId: string): FingerId {
  return active.fingerForKey(keyId);
}

export function charNeedsShift(char: string): boolean {
  return planForChar(char).keys.some(isShiftKey);
}

export function isShiftMiss(expected: string, typed: string): boolean {
  if (expected === typed || !charNeedsShift(expected)) {
    return false;
  }
  const lower = expected.toLowerCase();
  if (expected !== lower && typed === lower) {
    return true;
  }
  if (
    expected in active.shiftedSymbol &&
    typed === active.shiftedSymbol[expected]
  ) {
    return true;
  }
  return false;
}

export function physicalKeysForChar(char: string): string[] {
  return planForChar(char).keys.filter((k) => !isShiftKey(k));
}

export function physicalKeysForStats(char: string): string[] {
  return planForChar(char).keys;
}

export function fingerForChar(char: string): FingerId {
  return fingerForKey(planForChar(char).primaryKey);
}

export function keyIdForChar(char: string): string {
  return planForChar(char).primaryKey;
}
