import { Injectable, signal } from '@angular/core';
import { CharStatus } from '../core/models';
import { PracticeReplayEvent } from './typing-engine.service';

export interface ReplayChar {
  ch: string;
  status: CharStatus;
  /** Tecla realmente pulsada si falló (para superponerla en el texto). */
  typed?: string;
  /** Duración del desvanecido de esa tecla (ms). */
  typedFadeMs?: number;
}

/**
 * Replay efímero en el mismo viewport de escritura (no modal).
 * Se limpia al salir de la práctica.
 */
@Injectable({ providedIn: 'root' })
export class PracticeReplayService {
  private readonly activeSignal = signal(false);
  private readonly playingSignal = signal(false);
  private readonly speedSignal = signal(1);
  private readonly cursorSignal = signal(0);
  private readonly charsSignal = signal<ReplayChar[]>([]);
  private readonly keyFlashSignal = signal('');
  private readonly kbTargetSignal = signal('');
  private readonly clockSignal = signal('0,0 s');
  private readonly erasingSignal = signal(false);
  private readonly liveWpmSignal = signal(0);
  private readonly liveAccuracyRealSignal = signal(100);
  private readonly liveAccuracyFinalSignal = signal(100);

  private text = '';
  private events: PracticeReplayEvent[] = [];
  private eventIndex = 0;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private flashTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly typedFadeTimers = new Map<
    number,
    ReturnType<typeof setTimeout>
  >();
  private erroredOnce = new Set<number>();

  /** Tiempo base del desvanecido de la tecla errónea (a 1×). */
  private readonly typedFadeBaseMs = 1100;

  readonly active = this.activeSignal.asReadonly();
  readonly playing = this.playingSignal.asReadonly();
  readonly speed = this.speedSignal.asReadonly();
  readonly cursor = this.cursorSignal.asReadonly();
  readonly chars = this.charsSignal.asReadonly();
  readonly keyFlash = this.keyFlashSignal.asReadonly();
  readonly kbTarget = this.kbTargetSignal.asReadonly();
  readonly clock = this.clockSignal.asReadonly();
  readonly erasing = this.erasingSignal.asReadonly();
  readonly liveWpm = this.liveWpmSignal.asReadonly();
  readonly liveAccuracyReal = this.liveAccuracyRealSignal.asReadonly();
  readonly liveAccuracyFinal = this.liveAccuracyFinalSignal.asReadonly();
  readonly speeds = [0.75, 1, 1.5, 2] as const;

  start(text: string, events: PracticeReplayEvent[]): void {
    this.stopTimers();
    this.text = text;
    this.events = events;
    this.eventIndex = 0;
    this.activeSignal.set(true);
    this.resetVisual();
    this.playingSignal.set(true);
    this.scheduleNext();
  }

  stop(): void {
    this.stopTimers();
    this.playingSignal.set(false);
    this.activeSignal.set(false);
    this.keyFlashSignal.set('');
    this.kbTargetSignal.set('');
    this.erasingSignal.set(false);
    this.charsSignal.set([]);
    this.cursorSignal.set(0);
    this.erroredOnce.clear();
    this.liveWpmSignal.set(0);
    this.liveAccuracyRealSignal.set(100);
    this.liveAccuracyFinalSignal.set(100);
    this.events = [];
    this.text = '';
  }

  clear(): void {
    this.stop();
  }

  setSpeed(s: number): void {
    this.speedSignal.set(s);
  }

  togglePlay(): void {
    if (this.playingSignal()) {
      this.pause();
      return;
    }
    if (this.eventIndex >= this.events.length) {
      this.restart(true);
      return;
    }
    this.playingSignal.set(true);
    this.scheduleNext();
  }

  restart(autoplay = true): void {
    this.stopTimers();
    this.eventIndex = 0;
    this.resetVisual();
    this.playingSignal.set(autoplay);
    if (autoplay && this.events.length) {
      this.scheduleNext();
    }
  }

  private pause(): void {
    this.playingSignal.set(false);
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  private resetVisual(): void {
    this.clearAllTypedFades();
    this.erroredOnce.clear();
    this.cursorSignal.set(0);
    this.keyFlashSignal.set('');
    this.kbTargetSignal.set('');
    this.erasingSignal.set(false);
    this.clockSignal.set('0,0 s');
    this.liveWpmSignal.set(0);
    this.liveAccuracyRealSignal.set(100);
    this.liveAccuracyFinalSignal.set(100);
    this.charsSignal.set(
      Array.from(this.text).map((ch) => ({
        ch,
        status: 'pending' as CharStatus,
      }))
    );
  }

  private scheduleNext(): void {
    if (!this.playingSignal() || this.eventIndex >= this.events.length) {
      this.playingSignal.set(false);
      return;
    }
    const ev = this.events[this.eventIndex];
    const prevT =
      this.eventIndex === 0 ? 0 : this.events[this.eventIndex - 1].tMs;
    const rawGap = Math.max(0, ev.tMs - prevT);
    const capped = Math.min(rawGap, 2500);
    const delay = Math.max(18, capped / this.speedSignal());
    this.timer = setTimeout(() => {
      this.applyEvent(ev);
      this.eventIndex += 1;
      if (this.eventIndex >= this.events.length) {
        this.playingSignal.set(false);
        this.cursorSignal.set(this.text.length);
        this.kbTargetSignal.set('');
        this.erasingSignal.set(false);
        this.updateLiveStats(ev.tMs);
        return;
      }
      this.scheduleNext();
    }, delay);
  }

  private applyEvent(ev: PracticeReplayEvent): void {
    this.clockSignal.set(
      `${(ev.tMs / 1000).toFixed(1).replace('.', ',')} s`
    );
    const list = this.charsSignal().slice();

    if (ev.type === 'backspace') {
      // Corta al instante el desvanecido de la tecla errónea.
      this.clearTypedFade(ev.index);
      if (ev.index >= 0 && ev.index < list.length) {
        list[ev.index] = {
          ch: list[ev.index].ch,
          status: 'pending',
        };
      }
      this.charsSignal.set(list);
      this.cursorSignal.set(ev.index);
      this.erasingSignal.set(true);
      this.flashKey('Backspace');
      this.kbTargetSignal.set('');
      this.updateLiveStats(ev.tMs);
      return;
    }

    this.erasingSignal.set(false);
    if (ev.status === 'wrong') {
      this.erroredOnce.add(ev.index);
    }
    if (ev.index >= 0 && ev.index < list.length && ev.status) {
      const showTyped =
        ev.status === 'wrong' &&
        ev.typed !== undefined &&
        ev.typed !== ev.expected;
      if (showTyped) {
        const fadeMs = Math.max(
          280,
          Math.round(this.typedFadeBaseMs / this.speedSignal())
        );
        list[ev.index] = {
          ch: list[ev.index].ch,
          status: ev.status,
          typed: ev.typed,
          typedFadeMs: fadeMs,
        };
        this.charsSignal.set(list);
        this.scheduleTypedFade(ev.index, fadeMs);
      } else {
        this.clearTypedFade(ev.index);
        list[ev.index] = {
          ch: list[ev.index].ch,
          status: ev.status,
        };
        this.charsSignal.set(list);
      }
    }
    this.cursorSignal.set(ev.index + 1);
    const shown = ev.typed || ev.expected || '';
    this.flashKey(shown);
    this.kbTargetSignal.set(ev.expected || shown);
    this.updateLiveStats(ev.tMs);
  }

  private updateLiveStats(tMs: number): void {
    const typed = this.cursorSignal();
    if (!typed || tMs <= 0) {
      this.liveWpmSignal.set(0);
      this.liveAccuracyRealSignal.set(100);
      this.liveAccuracyFinalSignal.set(100);
      return;
    }
    const elapsedMin = Math.max(tMs / 60000, 1 / 60000);
    const wpm = Math.round((typed / 5 / elapsedMin) * 10) / 10;
    this.liveWpmSignal.set(wpm);

    const errorsReal = [...this.erroredOnce].filter((i) => i < typed).length;
    const accuracyReal =
      Math.round(((typed - errorsReal) / typed) * 1000) / 10;
    const leftOk = this.charsSignal()
      .slice(0, typed)
      .filter((c) => c.status === 'correct' || c.status === 'corrected').length;
    const accuracyFinal = Math.round((leftOk / typed) * 1000) / 10;
    this.liveAccuracyRealSignal.set(accuracyReal);
    this.liveAccuracyFinalSignal.set(accuracyFinal);
  }

  private scheduleTypedFade(index: number, fadeMs: number): void {
    this.clearTypedFade(index);
    const timer = setTimeout(() => {
      this.typedFadeTimers.delete(index);
      const list = this.charsSignal().slice();
      if (index >= 0 && index < list.length && list[index].typed !== undefined) {
        list[index] = {
          ch: list[index].ch,
          status: list[index].status,
        };
        this.charsSignal.set(list);
      }
    }, fadeMs);
    this.typedFadeTimers.set(index, timer);
  }

  private clearTypedFade(index: number): void {
    const timer = this.typedFadeTimers.get(index);
    if (timer) {
      clearTimeout(timer);
      this.typedFadeTimers.delete(index);
    }
  }

  private clearAllTypedFades(): void {
    for (const timer of this.typedFadeTimers.values()) {
      clearTimeout(timer);
    }
    this.typedFadeTimers.clear();
  }

  private flashKey(label: string): void {
    this.keyFlashSignal.set(label);
    if (this.flashTimer) {
      clearTimeout(this.flashTimer);
    }
    this.flashTimer = setTimeout(() => this.keyFlashSignal.set(''), 280);
  }

  private stopTimers(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
    if (this.flashTimer) {
      clearTimeout(this.flashTimer);
      this.flashTimer = null;
    }
    this.clearAllTypedFades();
  }
}
