import {
  ACUTE_COMMON,
  DIAERESIS_COMMON,
  SHIFT_LEFT,
  SHIFT_RIGHT,
  buildLayout,
} from './build-layout';
import { KeyboardRow } from './types';

/**
 * Layout ISO QWERTY español (España), con teclas estructurales
 * y leyendas base/Mayús como en el teclado físico.
 */
export const ES_ES_ROWS: KeyboardRow[] = [
  [
    { id: 'º', label: 'º', shiftLabel: 'ª', finger: 'LP' },
    { id: '1', label: '1', shiftLabel: '!', finger: 'LP' },
    { id: '2', label: '2', shiftLabel: '"', finger: 'LR' },
    { id: '3', label: '3', shiftLabel: '·', finger: 'LM' },
    { id: '4', label: '4', shiftLabel: '$', finger: 'LI' },
    { id: '5', label: '5', shiftLabel: '%', finger: 'LI' },
    { id: '6', label: '6', shiftLabel: '&', finger: 'RI' },
    { id: '7', label: '7', shiftLabel: '/', finger: 'RI' },
    { id: '8', label: '8', shiftLabel: '(', finger: 'RM' },
    { id: '9', label: '9', shiftLabel: ')', finger: 'RR' },
    { id: '0', label: '0', shiftLabel: '=', finger: 'RP' },
    { id: "'", label: "'", shiftLabel: '?', finger: 'RP' },
    { id: '¡', label: '¡', shiftLabel: '¿', finger: 'RP' },
    {
      id: 'Backspace',
      label: '⌫',
      width: 2,
      finger: 'RP',
      decorative: true,
    },
  ],
  [
    { id: 'Tab', label: 'Tab', width: 1.5, finger: 'LP', decorative: true },
    { id: 'q', label: 'Q', finger: 'LP' },
    { id: 'w', label: 'W', finger: 'LR' },
    { id: 'e', label: 'E', finger: 'LM' },
    { id: 'r', label: 'R', finger: 'LI' },
    { id: 't', label: 'T', finger: 'LI' },
    { id: 'y', label: 'Y', finger: 'RI' },
    { id: 'u', label: 'U', finger: 'RI' },
    { id: 'i', label: 'I', finger: 'RM' },
    { id: 'o', label: 'O', finger: 'RR' },
    { id: 'p', label: 'P', finger: 'RP' },
    { id: '`', label: '`', shiftLabel: '^', finger: 'RP' },
    { id: '+', label: '+', shiftLabel: '*', finger: 'RP' },
    { id: 'ç', label: 'ç', shiftLabel: 'Ç', finger: 'RP' },
  ],
  [
    {
      id: 'Caps',
      label: 'Bloq',
      width: 1.75,
      finger: 'LP',
      decorative: true,
    },
    { id: 'a', label: 'A', finger: 'LP', home: true },
    { id: 's', label: 'S', finger: 'LR', home: true },
    { id: 'd', label: 'D', finger: 'LM', home: true },
    { id: 'f', label: 'F', finger: 'LI', home: true },
    { id: 'g', label: 'G', finger: 'LI' },
    { id: 'h', label: 'H', finger: 'RI' },
    { id: 'j', label: 'J', finger: 'RI', home: true },
    { id: 'k', label: 'K', finger: 'RM', home: true },
    { id: 'l', label: 'L', finger: 'RR', home: true },
    { id: 'ñ', label: 'Ñ', finger: 'RP', home: true },
    { id: '´', label: '´', shiftLabel: '¨', finger: 'RP' },
    {
      id: 'Enter',
      label: 'Intro',
      width: 2.35,
      finger: 'RP',
      decorative: true,
    },
  ],
  [
    // En muchos teclados ES de portátil/ANSI no hay tecla entre Mayús y Z.
    { id: SHIFT_LEFT, label: '⇧', width: 2.25, finger: 'LP' },
    { id: 'z', label: 'Z', finger: 'LP' },
    { id: 'x', label: 'X', finger: 'LR' },
    { id: 'c', label: 'C', finger: 'LM' },
    { id: 'v', label: 'V', finger: 'LI' },
    { id: 'b', label: 'B', finger: 'LI' },
    { id: 'n', label: 'N', finger: 'RI' },
    { id: 'm', label: 'M', finger: 'RI' },
    { id: ',', label: ',', shiftLabel: ';', finger: 'RM' },
    { id: '.', label: '.', shiftLabel: ':', finger: 'RR' },
    { id: '-', label: '-', shiftLabel: '_', finger: 'RP' },
    { id: SHIFT_RIGHT, label: '⇧', width: 2.6, finger: 'RP' },
  ],
  [
    { id: 'CtrlL', label: 'Ctrl', width: 1.4, finger: 'LP', decorative: true },
    { id: 'Win', label: 'Win', width: 1.2, finger: 'LT', decorative: true },
    { id: 'AltL', label: 'Alt', width: 1.2, finger: 'LT', decorative: true },
    { id: ' ', label: '', width: 5.4, finger: 'RT' },
    { id: 'AltGr', label: 'Alt Gr', width: 1.25, finger: 'RT', decorative: true },
    // En este teclado: Alt Gr · <> · Copilot · Fn
    { id: '<', label: '<', shiftLabel: '>', finger: 'RP' },
    {
      id: 'Copilot',
      label: 'Copilot',
      width: 1.25,
      finger: 'RP',
      decorative: true,
    },
    { id: 'Fn', label: 'Fn', width: 1.15, finger: 'RP', decorative: true },
  ],
];

const SHIFTED_SYMBOL: Record<string, string> = {
  '!': '1',
  '"': '2',
  '·': '3',
  $: '4',
  '%': '5',
  '&': '6',
  '/': '7',
  '(': '8',
  ')': '9',
  '=': '0',
  '?': "'",
  '¿': '¡',
  '^': '`',
  '¨': '´',
  '*': '+',
  'ª': 'º',
  '>': '<',
  ';': ',',
  ':': '.',
  _: '-',
};

export const ES_ES_LAYOUT = buildLayout({
  id: 'es-ES',
  label: 'Español (España)',
  rows: ES_ES_ROWS,
  shiftedSymbol: SHIFTED_SYMBOL,
  acute: ACUTE_COMMON,
  diaeresis: DIAERESIS_COMMON,
  // En ES, ¨ es Mayús + ´ (tecla a la derecha de Ñ). La tecla ` da ^/[.
  // Diéresis como tecla muerta: Mayús + ´.
  diaeresisDead: { key: '´', needsShift: true },
});
