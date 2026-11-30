import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PracticeReplayService } from './practice-replay.service';

@Component({
  selector: 'app-practice-replay-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="bar">
      <p class="kicker">Replay</p>
      <div class="row">
        <button type="button" class="primary" (click)="replay.togglePlay()">
          {{ replay.playing() ? 'Pausa' : 'Reproducir' }}
        </button>
        <button type="button" class="ghost" (click)="replay.restart(true)">
          Desde el inicio
        </button>
        <div class="speeds">
          @for (s of replay.speeds; track s) {
            <button
              type="button"
              class="ghost speed"
              [class.on]="replay.speed() === s"
              (click)="replay.setSpeed(s)"
            >
              {{ s }}×
            </button>
          }
        </div>
        <span class="clock">{{ replay.clock() }}</span>
        <button type="button" class="ghost" (click)="stop.emit()">
          Cerrar replay
        </button>
      </div>
      <p class="key-flash" [class.on]="!!replay.keyFlash()" [class.erase]="replay.erasing()">
        @if (replay.keyFlash(); as k) {
          @if (k === 'Backspace') {
            Borrando ⌫
          } @else {
            Tecla:
            <strong>{{ k === ' ' ? 'Espacio' : k }}</strong>
          }
        } @else {
          &nbsp;
        }
      </p>
    </div>
  `,
  styles: [
    `
      .bar {
        padding: 0.65rem 0 0.35rem;
        border-top: 1px solid var(--line);
        animation: rise-in 0.35s var(--ease) both;
      }
      .kicker {
        margin: 0 0 0.35rem;
        font-size: 0.68rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        font-weight: 700;
        color: var(--accent);
      }
      .row {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        align-items: center;
      }
      .speeds {
        display: inline-flex;
        gap: 0.2rem;
      }
      .speed.on {
        border-color: var(--accent);
        color: var(--accent);
        font-weight: 700;
      }
      .clock {
        margin-left: auto;
        font-variant-numeric: tabular-nums;
        font-weight: 700;
        color: var(--ink);
      }
      .key-flash {
        margin: 0.4rem 0 0;
        min-height: 1.25em;
        color: var(--muted);
        font-size: 0.9rem;
      }
      .key-flash.on strong {
        color: var(--accent);
        font-family: var(--font-display);
        font-size: 1.1rem;
      }
      .key-flash.erase {
        color: var(--danger);
        font-weight: 700;
      }
    `,
  ],
})
export class PracticeReplayBarComponent {
  readonly replay = inject(PracticeReplayService);
  @Output() stop = new EventEmitter<void>();
}
