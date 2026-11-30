import { Injectable, computed, signal } from '@angular/core';
import {
  CharStatus,
  ConfusionStat,
  FingerStats,
  KeyStats,
  PracticeSession,
} from '../core/models';
import {
  SHIFT_LEFT,
  charNeedsShift,
  isShiftMiss,
  planForChar,
} from '../keyboard/keyboard-layout';
import { AudioService } from '../audio/audio.service';

interface CharState {
  status: CharStatus;
  errored: boolean;
}

/**
 * Pulsación grabada para el replay (efímero; no se guarda en el perfil).
 * Sirve para “reproducir el vídeo” de la práctica.
 */
export interface PracticeReplayEvent {
  /** ms desde el inicio de la sesión. */
  tMs: number;
  type: 'type' | 'backspace';
  /** Índice del carácter afectado. */
  index: number;
  expected?: string;
  typed?: string;
  status?: 'correct' | 'wrong' | 'corrected';
}

/**
 * Muestra de velocidad al acertar una tecla (efímero).
 * `wpm` es la media acumulada desde el inicio hasta ese momento.
 * Si fallaste y corriges, el punto se registra en la 2ª pulsación (tras Backspace).
 */
export interface PracticeKeySpeedSample {
  order: number;
  index: number;
  char: string;
  /** ms desde el inicio de la sesión. */
  elapsedMs: number;
  /** PPM media total en ese momento. */
  wpm: number;
}

@Injectable({ providedIn: 'root' })
export class TypingEngineService {
  private readonly textSignal = signal('');
  private readonly charsSignal = signal<CharState[]>([]);
  private readonly indexSignal = signal(0);
  private readonly startedAtSignal = signal<number | null>(null);
  private readonly finishedSignal = signal(false);
  private readonly liveWpmSignal = signal(0);
  private readonly liveAccuracyRealSignal = signal(100);
  private readonly liveAccuracyFinalSignal = signal(100);
  private readonly replaySignal = signal<PracticeReplayEvent[]>([]);
  private readonly keySpeedSignal = signal<PracticeKeySpeedSample[]>([]);

  private erroredOnce = new Set<number>();
  /** Índices donde el error fue olvidar Mayús (no la letra). */
  private shiftMissIndices = new Set<number>();
  private correctedIndices = new Set<number>();
  private perKey: Record<string, KeyStats> = {};
  private confusionMap = new Map<string, number>();
  private perFinger: Record<string, FingerStats> = {};
  private lastKeyAt = 0;
  /** Inicio del tramo actual (para PPM de tecla acertada). */
  private segmentStart = 0;
  private mode: 'free' | 'news' | 'wiki' | 'mejora' = 'free';
  private sourceLabel?: string;
  private profileId = '';

  readonly text = this.textSignal.asReadonly();
  readonly chars = this.charsSignal.asReadonly();
  readonly cursorIndex = this.indexSignal.asReadonly();
  readonly finished = this.finishedSignal.asReadonly();
  readonly liveWpm = this.liveWpmSignal.asReadonly();
  readonly liveAccuracyReal = this.liveAccuracyRealSignal.asReadonly();
  readonly liveAccuracyFinal = this.liveAccuracyFinalSignal.asReadonly();
  /** Replay de pulsaciones; se borra al salir / reiniciar. */
  readonly replay = this.replaySignal.asReadonly();
  /** Velocidad por tecla acertada (gráfica al terminar). */
  readonly keySpeeds = this.keySpeedSignal.asReadonly();
  /** @deprecated usar liveAccuracyReal */
  readonly liveAccuracy = this.liveAccuracyRealSignal.asReadonly();
  /** @deprecated usar replay */
  readonly progression = this.replaySignal.asReadonly();
  readonly currentChar = computed(() => {
    const t = this.textSignal();
    const i = this.indexSignal();
    return i < t.length ? t[i] : '';
  });
  readonly progress = computed(() => {
    const len = this.textSignal().length;
    if (!len) {
      return 0;
    }
    return Math.min(100, (this.indexSignal() / len) * 100);
  });

  constructor(private readonly audio: AudioService) {}

  start(
    text: string,
    profileId: string,
    mode: 'free' | 'news' | 'wiki' | 'mejora' = 'free',
    sourceLabel?: string
  ): void {
    const cleaned = text
      .replace(/\r\n/g, '\n')
      .replace(/\t/g, ' ')
      // Tipografía → teclas reales del teclado ES.
      .replace(/…/g, '...')
      .replace(/[—–−‐‑‒]/g, '-')
      .replace(/[«»“”]/g, '"')
      .replace(/[‘’‚‛]/g, "'")
      .trim()
      .normalize('NFC');
    const glyphs = Array.from(cleaned);
    this.textSignal.set(glyphs.join(''));
    this.charsSignal.set(
      glyphs.map(() => ({ status: 'pending' as CharStatus, errored: false }))
    );
    this.indexSignal.set(0);
    this.startedAtSignal.set(null);
    this.finishedSignal.set(false);
    this.liveWpmSignal.set(0);
    this.liveAccuracyRealSignal.set(100);
    this.liveAccuracyFinalSignal.set(100);
    this.replaySignal.set([]);
    this.keySpeedSignal.set([]);
    this.erroredOnce = new Set();
    this.shiftMissIndices = new Set();
    this.correctedIndices = new Set();
    this.perKey = {};
    this.confusionMap = new Map();
    this.perFinger = {};
    this.lastKeyAt = 0;
    this.segmentStart = 0;
    this.mode = mode;
    this.sourceLabel = sourceLabel;
    this.profileId = profileId;
  }

  /** Borra replay y gráfica de velocidad (al salir de resultados). */
  clearProgression(): void {
    this.replaySignal.set([]);
    this.keySpeedSignal.set([]);
    this.segmentStart = 0;
  }

  clearReplay(): void {
    this.clearProgression();
  }

  /** Fallos reales (posiciones que erraron al menos una vez). */
  errorCount(): number {
    return this.erroredOnce.size;
  }

  /** Reinicia el mismo texto desde el principio (misma modalidad). */
  restart(): boolean {
    const text = this.textSignal();
    if (!text || !this.profileId) {
      return false;
    }
    this.start(text, this.profileId, this.mode, this.sourceLabel);
    return true;
  }

  handleKey(key: string): void {
    if (this.finishedSignal() || !this.textSignal()) {
      return;
    }

    if (key === 'Backspace') {
      this.onBackspace();
      return;
    }

    const typed = key.normalize('NFC');
    if (typed.length !== 1) {
      return;
    }

    if (!this.startedAtSignal()) {
      const t0 = performance.now();
      this.startedAtSignal.set(t0);
      this.lastKeyAt = t0;
      this.segmentStart = t0;
    }

    const index = this.indexSignal();
    const expected = this.textSignal()[index];
    if (expected === undefined) {
      return;
    }

    const now = performance.now();
    const delta = this.lastKeyAt ? now - this.lastKeyAt : 0;
    this.lastKeyAt = now;
    if (!this.segmentStart) {
      this.segmentStart = now;
    }

    const plan = planForChar(expected);
    const fingers = [...new Set(plan.fingers)];
    const needsShift = charNeedsShift(expected);
    // Una sola entrada «Mayús» en stats (ShiftL canónico).
    const shiftStatKey = needsShift ? SHIFT_LEFT : null;

    for (const finger of fingers) {
      this.ensureFinger(finger);
      this.perFinger[finger].keystrokes += 1;
      this.perFinger[finger].timeMs += delta / fingers.length;
    }

    const recordLetter = (): void => {
      this.ensureKey(expected);
      this.perKey[expected].keystrokes += 1;
      this.perKey[expected].timeMs += delta;
    };
    const recordShift = (): void => {
      if (!shiftStatKey) {
        return;
      }
      this.ensureKey(shiftStatKey);
      this.perKey[shiftStatKey].keystrokes += 1;
      this.perKey[shiftStatKey].timeMs += delta * 0.35;
    };

    if (typed === expected) {
      recordLetter();
      recordShift();
      const wasError = this.erroredOnce.has(index);
      const status: CharStatus = wasError ? 'corrected' : 'correct';
      if (wasError) {
        this.correctedIndices.add(index);
        if (this.shiftMissIndices.has(index) && shiftStatKey) {
          this.perKey[shiftStatKey].corrected += 1;
          this.shiftMissIndices.delete(index);
        } else {
          this.perKey[expected].corrected += 1;
        }
      } else {
        this.perKey[expected].correct += 1;
        if (shiftStatKey) {
          this.perKey[shiftStatKey].correct += 1;
        }
        for (const finger of fingers) {
          this.perFinger[finger].correct += 1;
        }
      }
      this.patchChar(index, { status, errored: wasError });
      this.recordKeySpeed(index, expected, now);
      this.pushReplay({
        type: 'type',
        index,
        expected,
        typed,
        status,
      });
      this.indexSignal.set(index + 1);
      if (index + 1 >= this.textSignal().length) {
        this.finishedSignal.set(true);
      }
    } else if (shiftStatKey && isShiftMiss(expected, typed)) {
      // Olvidar Mayús: el fallo va a Mayús, no a la letra/símbolo.
      recordShift();
      this.erroredOnce.add(index);
      this.shiftMissIndices.add(index);
      this.perKey[shiftStatKey].errors += 1;
      for (const finger of fingers) {
        this.perFinger[finger].errors += 1;
      }
      const confKey = `Mayús→${typed}`;
      this.confusionMap.set(confKey, (this.confusionMap.get(confKey) ?? 0) + 1);
      this.patchChar(index, { status: 'wrong', errored: true });
      this.pushReplay({
        type: 'type',
        index,
        expected,
        typed,
        status: 'wrong',
      });
      // Fallo: no entra en la gráfica; el siguiente tramo empieza ahora.
      this.segmentStart = now;
      this.audio.playError();
      this.indexSignal.set(index + 1);
      if (index + 1 >= this.textSignal().length) {
        this.finishedSignal.set(true);
      }
    } else {
      recordLetter();
      recordShift();
      this.erroredOnce.add(index);
      this.perKey[expected].errors += 1;
      // Si el carácter escrito también iba con Mayús, Mayús se usó bien.
      if (shiftStatKey && charNeedsShift(typed)) {
        this.perKey[shiftStatKey].correct += 1;
      }
      for (const finger of fingers) {
        this.perFinger[finger].errors += 1;
      }
      const confKey = `${expected}→${typed}`;
      this.confusionMap.set(confKey, (this.confusionMap.get(confKey) ?? 0) + 1);
      this.patchChar(index, { status: 'wrong', errored: true });
      this.pushReplay({
        type: 'type',
        index,
        expected,
        typed,
        status: 'wrong',
      });
      // Fallo: no cuenta velocidad de tecla.
      this.segmentStart = now;
      this.audio.playError();
      // Se puede dejar mal y avanzar, o corregir después.
      this.indexSignal.set(index + 1);
      if (index + 1 >= this.textSignal().length) {
        this.finishedSignal.set(true);
      }
    }

    this.updateLiveStats();
  }

  private onBackspace(): void {
    const index = this.indexSignal();
    if (index <= 0) {
      return;
    }
    const prev = index - 1;
    this.indexSignal.set(prev);
    const prevState = this.charsSignal()[prev];
    if (prevState?.errored) {
      this.patchChar(prev, { status: 'pending', errored: true });
    } else {
      this.patchChar(prev, { status: 'pending', errored: false });
      this.erroredOnce.delete(prev);
      this.shiftMissIndices.delete(prev);
      this.correctedIndices.delete(prev);
    }
    // Tras borrar, la “2ª” pulsación mide desde aquí.
    this.segmentStart = performance.now();
    this.pushReplay({ type: 'backspace', index: prev });
    this.finishedSignal.set(false);
    this.updateLiveStats();
  }

  private recordKeySpeed(
    index: number,
    expected: string,
    now: number
  ): void {
    const started = this.startedAtSignal() || now;
    const elapsedMs = Math.max(1, Math.round(now - started));
    const elapsedMin = Math.max(elapsedMs / 60000, 1 / 60000);
    // Media total en este momento (mismos criterios que la PPM en vivo).
    const charsDone = index + 1;
    const wpm = Math.round((charsDone / 5 / elapsedMin) * 10) / 10;
    const sample: PracticeKeySpeedSample = {
      order: this.keySpeedSignal().length + 1,
      index,
      char: expected,
      elapsedMs,
      wpm: Math.min(wpm, 400),
    };
    this.keySpeedSignal.update((list) => [...list, sample]);
    this.segmentStart = now;
  }

  buildSession(): PracticeSession | null {
    const started = this.startedAtSignal();
    if (!started || !this.profileId) {
      return null;
    }
    const finishedAt = Date.now();
    const elapsedMin = Math.max((performance.now() - started) / 60000, 1 / 60);
    const typed = this.indexSignal();
    const wpm = typed / 5 / elapsedMin;
    const { accuracyReal, accuracyFinal } = this.computeAccuracies(typed);

    const confusions: ConfusionStat[] = [...this.confusionMap.entries()]
      .map(([k, count]) => {
        const [expected, typedChar] = k.split('→');
        return { expected, typed: typedChar, count };
      })
      .sort((a, b) => b.count - a.count);

    return {
      id: crypto.randomUUID(),
      profileId: this.profileId,
      mode: this.mode,
      sourceLabel: this.sourceLabel,
      startedAt: new Date(finishedAt - elapsedMin * 60000).toISOString(),
      finishedAt: new Date(finishedAt).toISOString(),
      textLength: this.textSignal().length,
      wpm: Math.round(wpm * 10) / 10,
      accuracyReal,
      accuracyFinal,
      accuracy: accuracyReal,
      errorRate: Math.round((100 - accuracyReal) * 10) / 10,
      perKey: { ...this.perKey },
      confusions,
      perFinger: { ...this.perFinger },
    };
  }

  private computeAccuracies(typed: number): {
    accuracyReal: number;
    accuracyFinal: number;
  } {
    if (!typed) {
      return { accuracyReal: 100, accuracyFinal: 100 };
    }
    const errorsReal = [...this.erroredOnce].filter((i) => i < typed).length;
    const accuracyReal = ((typed - errorsReal) / typed) * 100;

    const chars = this.charsSignal().slice(0, typed);
    const leftOk = chars.filter(
      (c) => c.status === 'correct' || c.status === 'corrected'
    ).length;
    const accuracyFinal = (leftOk / typed) * 100;

    return {
      accuracyReal: Math.round(accuracyReal * 10) / 10,
      accuracyFinal: Math.round(accuracyFinal * 10) / 10,
    };
  }

  private pushReplay(
    partial: Omit<PracticeReplayEvent, 'tMs'>
  ): void {
    const started = this.startedAtSignal();
    if (!started) {
      return;
    }
    const tMs = Math.max(0, Math.round(performance.now() - started));
    this.replaySignal.update((list) => [...list, { ...partial, tMs }]);
  }

  private updateLiveStats(): void {
    const started = this.startedAtSignal();
    const typed = this.indexSignal();
    if (!started || !typed) {
      this.liveWpmSignal.set(0);
      this.liveAccuracyRealSignal.set(100);
      this.liveAccuracyFinalSignal.set(100);
      return;
    }
    const now = performance.now();
    const elapsedMin = Math.max((now - started) / 60000, 1 / 60);
    const wpm = Math.round((typed / 5 / elapsedMin) * 10) / 10;
    this.liveWpmSignal.set(wpm);
    const { accuracyReal, accuracyFinal } = this.computeAccuracies(typed);
    this.liveAccuracyRealSignal.set(accuracyReal);
    this.liveAccuracyFinalSignal.set(accuracyFinal);
  }

  private patchChar(index: number, patch: Partial<CharState>): void {
    const next = this.charsSignal().slice();
    next[index] = { ...next[index], ...patch };
    this.charsSignal.set(next);
  }

  private ensureKey(ch: string): void {
    if (!this.perKey[ch]) {
      this.perKey[ch] = {
        correct: 0,
        errors: 0,
        corrected: 0,
        timeMs: 0,
        keystrokes: 0,
      };
    } else {
      this.perKey[ch].timeMs ??= 0;
      this.perKey[ch].keystrokes ??= 0;
    }
  }

  private ensureFinger(finger: string): void {
    if (!this.perFinger[finger]) {
      this.perFinger[finger] = {
        correct: 0,
        errors: 0,
        keystrokes: 0,
        timeMs: 0,
      };
    }
  }
}
