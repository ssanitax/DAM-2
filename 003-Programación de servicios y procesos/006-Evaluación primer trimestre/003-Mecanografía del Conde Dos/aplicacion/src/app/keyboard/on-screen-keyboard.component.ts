import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
  effect,
  inject,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FINGER_LABELS, FingerId } from '../core/models';
import { KeyboardService } from './keyboard.service';
import {
  KeyDef,
  SHIFT_LEFT,
  SHIFT_RIGHT,
  fingerForChar,
  fingerForKey,
  planForChar,
} from './keyboard-layout';

interface FingerMarker {
  id: FingerId;
  x: number;
  y: number;
  active: boolean;
  home: boolean;
}

const HOME_KEY: Record<FingerId, string> = {
  LP: 'a',
  LR: 's',
  LM: 'd',
  LI: 'f',
  LT: ' ',
  RT: ' ',
  RI: 'j',
  RM: 'k',
  RR: 'l',
  RP: 'ñ',
};

const FINGER_ORDER: FingerId[] = [
  'LP',
  'LR',
  'LM',
  'LI',
  'LT',
  'RT',
  'RI',
  'RM',
  'RR',
  'RP',
];

@Component({
  selector: 'app-on-screen-keyboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="kb-wrap">
      <div
        class="kb-stage"
        #stage
        [class.keys-hidden]="!showKeys && showFingers"
      >
        <div class="kb" #keyboard>
          @for (row of kb.rows(); track $index) {
            <div class="kb-row">
              @for (key of row; track key.id) {
                <button
                  type="button"
                  class="key"
                  [attr.data-key]="key.id"
                  [style.--w]="key.width ?? 1"
                  [class.home]="key.home"
                  [class.space]="key.id === ' '"
                  [class.decorative]="key.decorative"
                  [class.target]="!key.decorative && isTargetKey(key.id)"
                  [class.clicked]="clickedId === key.id"
                  (click)="onClick(key)"
                  [attr.aria-label]="keyLabel(key)"
                >
                  <span class="legend">
                    @if (key.shiftLabel) {
                      <span class="shift">{{ key.shiftLabel }}</span>
                    }
                    <span class="label">{{ key.label }}</span>
                  </span>
                </button>
              }
            </div>
          }
        </div>

        @if (showFingers) {
          <div class="fingers" aria-hidden="true">
            @for (f of markers; track f.id) {
              <div
                class="tip"
                [class.active]="f.active"
                [class.home]="f.home && !f.active"
                [class.thumb]="f.id === 'LT' || f.id === 'RT'"
                [style.left.px]="f.x"
                [style.top.px]="f.y"
                [attr.title]="labels[f.id]"
              >
                <svg viewBox="0 0 40 70" width="24" height="40">
                  <path
                    class="sil"
                    d="M20 4
                       C28 4 33 10 33 18
                       L31 48
                       C31 56 26 62 20 62
                       C14 62 9 56 9 48
                       L7 18
                       C7 10 12 4 20 4 Z"
                  />
                </svg>
              </div>
            }
          </div>
          @if (targetChar) {
            <p class="hint">
              {{ hintLabel }} →
              <strong>{{ targetChar === ' ' ? 'espacio' : targetChar }}</strong>
            </p>
          }
        }
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
      }
      .kb-wrap {
        display: flex;
        flex-direction: column;
        width: 100%;
      }
      .kb-stage {
        position: relative;
        padding: 0.55rem 0.4rem 1.9rem;
        border-radius: var(--radius);
        background: transparent;
        border: 1px solid var(--line);
        overflow: visible;
      }
      .kb-stage.keys-hidden .key .legend {
        opacity: 0.2;
      }
      .kb {
        --u: clamp(1.65rem, 2.15vw, 2.4rem);
        --gap: 0.2rem;
        display: flex;
        flex-direction: column;
        gap: var(--gap);
        width: max-content;
        max-width: 100%;
        margin: 0 auto;
      }
      .kb-row {
        display: flex;
        gap: var(--gap);
        justify-content: flex-start;
      }
      .key {
        --w: 1;
        box-sizing: border-box;
        flex: 0 0 calc(var(--w) * var(--u) + (var(--w) - 1) * var(--gap));
        width: calc(var(--w) * var(--u) + (var(--w) - 1) * var(--gap));
        height: var(--u);
        padding: 0.1rem 0.12rem;
        border-radius: 0.35rem;
        border: 1px solid var(--line);
        background: var(--surface-raised);
        color: var(--ink);
        font-family: var(--font-body);
        font-size: 0.68rem;
        line-height: 1.05;
        cursor: pointer;
        transition: background 0.15s var(--ease), border-color 0.15s var(--ease),
          transform 0.1s var(--ease);
      }
      .key.decorative {
        background: color-mix(in srgb, var(--surface-raised) 70%, #c5ced6);
        color: var(--muted);
        cursor: default;
        font-size: 0.58rem;
      }
      .key .legend {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        height: 100%;
        gap: 0.02rem;
      }
      .key .shift {
        font-size: 0.58em;
        opacity: 0.72;
        line-height: 1;
      }
      .key .label {
        line-height: 1;
      }
      .key:hover:not(.decorative) {
        border-color: var(--accent-soft);
      }
      .key.home {
        box-shadow: inset 0 -2px 0 rgba(15, 98, 101, 0.3);
      }
      .key.target {
        background: var(--key-target);
        border-color: var(--accent);
        transform: translateY(-1px);
      }
      .key.clicked {
        background: var(--accent);
        color: #f4f8f8;
      }
      .fingers {
        position: absolute;
        inset: 0;
        pointer-events: none;
        z-index: 4;
      }
      .tip {
        position: absolute;
        width: 24px;
        height: 40px;
        margin-left: -12px;
        margin-top: -26px;
        transition: left 0.28s var(--ease), top 0.28s var(--ease), opacity 0.2s ease;
        opacity: 0.5;
      }
      .tip.home {
        opacity: 0.32;
      }
      .tip.thumb {
        margin-top: -18px;
        transform: rotate(50deg);
      }
      .tip.thumb[title='Pulgar izquierdo'] {
        transform: rotate(-50deg);
      }
      .tip .sil {
        fill: #6d8896;
        stroke: #445864;
        stroke-width: 1.4;
      }
      .tip.active {
        opacity: 0.92;
        z-index: 5;
      }
      .tip.active .sil {
        fill: var(--accent);
        stroke: #0a4547;
      }
      .hint {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0.28rem;
        margin: 0;
        text-align: center;
        color: var(--muted);
        font-size: 0.8rem;
      }
      .hint strong {
        color: var(--ink);
        font-weight: 700;
      }
    `,
  ],
})
export class OnScreenKeyboardComponent
  implements AfterViewInit, OnChanges, OnDestroy
{
  @Input() targetChar = '';
  /** True si el usuario ya pulsó la tecla muerta (´, ¨…). */
  @Input() deadPending = false;
  @Input() showFingers = true;
  @Input() showKeys = true;
  @Output() keyClicked = new EventEmitter<string>();

  @ViewChild('stage') stageRef?: ElementRef<HTMLElement>;
  @ViewChild('keyboard') keyboardRef?: ElementRef<HTMLElement>;

  readonly kb = inject(KeyboardService);
  readonly labels = FINGER_LABELS;
  readonly SHIFT_LEFT = SHIFT_LEFT;
  readonly SHIFT_RIGHT = SHIFT_RIGHT;
  clickedId: string | null = null;
  markers: FingerMarker[] = [];

  private clickTimer: ReturnType<typeof setTimeout> | null = null;
  private layoutTimer: ReturnType<typeof setTimeout> | null = null;
  private resizeObserver?: ResizeObserver;

  constructor() {
    effect(() => {
      // Redibuja dedos al cambiar de distribución (ES ↔ Latam).
      this.kb.activeId();
      this.scheduleLayout();
    });
  }

  get targetKeys(): string[] {
    if (!this.targetChar) {
      return [];
    }
    const plan = planForChar(this.targetChar);
    // Secuencia de tilde: primero la muerta (puede incluir Mayús, p. ej. ¨);
    // tras pulsarla, Mayús+vocal si aplica.
    if (plan.deadKey && !this.deadPending) {
      const deadIdx = plan.keys.indexOf(plan.deadKey);
      if (deadIdx >= 0) {
        return plan.keys.slice(0, deadIdx + 1);
      }
      return [plan.deadKey];
    }
    if (plan.deadKey && this.deadPending) {
      const upper = this.targetChar !== this.targetChar.toLowerCase();
      return plan.keys.filter((k) => {
        if (k === plan.deadKey || k === '`') {
          return false;
        }
        // El Mayús de ¨ ya se pulsó; solo se mantiene si la vocal va en mayúscula.
        if (
          !upper &&
          (k === SHIFT_LEFT || k === SHIFT_RIGHT)
        ) {
          return false;
        }
        return true;
      });
    }
    return plan.keys;
  }

  get activeFinger(): FingerId {
    return this.targetChar ? fingerForChar(this.targetChar) : 'RI';
  }

  get hintLabel(): string {
    if (!this.targetChar) {
      return '';
    }
    const parts = this.targetKeys.map((k) => {
      if (k === SHIFT_LEFT || k === SHIFT_RIGHT) {
        return 'Mayús';
      }
      if (k === ' ') {
        return 'Espacio';
      }
      return k.toUpperCase();
    });
    return [...new Set(parts)].join(' + ');
  }

  isTargetKey(keyId: string): boolean {
    return this.targetKeys.includes(keyId);
  }

  ngAfterViewInit(): void {
    this.scheduleLayout();
    if (typeof ResizeObserver !== 'undefined' && this.stageRef) {
      this.resizeObserver = new ResizeObserver(() => this.scheduleLayout());
      this.resizeObserver.observe(this.stageRef.nativeElement);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (
      changes['targetChar'] ||
      changes['deadPending'] ||
      changes['showFingers'] ||
      changes['showKeys']
    ) {
      this.scheduleLayout();
    }
  }

  ngOnDestroy(): void {
    this.resizeObserver?.disconnect();
    if (this.clickTimer) {
      clearTimeout(this.clickTimer);
    }
    if (this.layoutTimer) {
      clearTimeout(this.layoutTimer);
    }
  }

  keyLabel(key: KeyDef): string {
    if (key.shiftLabel) {
      return `${key.label} ${key.shiftLabel}`;
    }
    return key.label || key.id;
  }

  onClick(key: KeyDef | string): void {
    const id = typeof key === 'string' ? key : key.id;
    if (typeof key !== 'string' && key.decorative) {
      return;
    }
    this.clickedId = id;
    this.keyClicked.emit(id);
    if (this.clickTimer) {
      clearTimeout(this.clickTimer);
    }
    this.clickTimer = setTimeout(() => {
      this.clickedId = null;
    }, 220);
  }

  private scheduleLayout(): void {
    if (this.layoutTimer) {
      clearTimeout(this.layoutTimer);
    }
    this.layoutTimer = setTimeout(() => this.updateMarkers(), 16);
  }

  private updateMarkers(): void {
    if (!this.showFingers || !this.stageRef || !this.keyboardRef) {
      this.markers = [];
      return;
    }
    const stage = this.stageRef.nativeElement.getBoundingClientRect();
    const activeKeys = this.targetKeys;
    const plan = this.targetChar ? planForChar(this.targetChar) : null;
    // Mapa dedo → tecla a la que debe ir (Mayús, tilde, letra…).
    const fingerTarget = new Map<FingerId, string>();
    if (plan && activeKeys.length) {
      for (const keyId of activeKeys) {
        const finger = fingerForKey(keyId);
        if (!fingerTarget.has(finger) || keyId === plan.primaryKey) {
          fingerTarget.set(finger, keyId);
        }
      }
      if (activeKeys.includes(plan.primaryKey)) {
        fingerTarget.set(fingerForKey(plan.primaryKey), plan.primaryKey);
      }
    }

    this.markers = FINGER_ORDER.map((id) => {
      const targetKey = fingerTarget.get(id);
      const isActive = Boolean(targetKey);
      const homeKey = HOME_KEY[id];
      const anchorId = targetKey ?? homeKey;
      const center = this.keyCenter(anchorId, stage);
      let x = center?.x ?? 0;
      let y = center?.y ?? 0;

      if (!isActive && homeKey === ' ' && center) {
        const space = this.keyEl(' ');
        const w = space?.getBoundingClientRect().width ?? 0;
        x += id === 'LT' ? -w * 0.22 : w * 0.22;
      }

      return {
        id,
        x,
        y,
        active: isActive,
        home: !isActive,
      };
    });
  }

  private keyCenter(
    keyId: string,
    stage: DOMRect
  ): { x: number; y: number } | null {
    const el = this.keyEl(keyId);
    if (!el) {
      return null;
    }
    const r = el.getBoundingClientRect();
    return {
      x: r.left - stage.left + r.width / 2,
      // Un poco por encima del centro para que la yema tape la tecla.
      y: r.top - stage.top + r.height * 0.35,
    };
  }

  private keyEl(keyId: string): HTMLElement | null {
    return this.keyboardRef!.nativeElement.querySelector(
      `[data-key="${cssEscape(keyId)}"]`
    ) as HTMLElement | null;
  }
}

function cssEscape(value: string): string {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return CSS.escape(value);
  }
  return value.replace(/["\\]/g, '\\$&');
}
