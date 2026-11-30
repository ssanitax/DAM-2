import { ES_ES_LAYOUT } from './es-es';
import { ES_LATAM_LAYOUT } from './es-latam';
import { KeyboardLayoutDef, KeyboardLayoutId } from './types';

export const SUPPORTED_LAYOUTS: KeyboardLayoutDef[] = [
  ES_ES_LAYOUT,
  ES_LATAM_LAYOUT,
];

const BY_ID = new Map<KeyboardLayoutId, KeyboardLayoutDef>(
  SUPPORTED_LAYOUTS.map((l) => [l.id, l])
);

export const DEFAULT_LAYOUT_ID: KeyboardLayoutId = 'es-ES';

export function getLayout(id: KeyboardLayoutId): KeyboardLayoutDef {
  return BY_ID.get(id) ?? ES_ES_LAYOUT;
}

export function layoutOptions(): Array<{ id: KeyboardLayoutId; label: string }> {
  return SUPPORTED_LAYOUTS.map((l) => ({ id: l.id, label: l.label }));
}
