import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild,
  computed,
  effect,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProfileService } from '../core/profile.service';
import { TypingEngineService } from '../typing/typing-engine.service';
import { PracticeReplayBarComponent } from '../typing/practice-replay-bar.component';
import { PracticeReplayService } from '../typing/practice-replay.service';
import { PracticeSpeedChartComponent } from '../typing/practice-speed-chart.component';
import { OnScreenKeyboardComponent } from '../keyboard/on-screen-keyboard.component';
import { CharStatus } from '../core/models';
import { StatsService } from '../stats/stats.service';
import { worstKeysFromSessions } from '../stats/key-aggregate';
import { RankMove, syncWorstRankMovement } from '../stats/worst-rank-movement';
import {
  DEFAULT_OLLAMA_MODEL,
  OllamaModelInfo,
  OllamaService,
} from './ollama.service';
import { applyDead, DeadAccent, resolveDeadKey } from '../typing/dead-keys';

@Component({
  selector: 'app-mejora',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    OnScreenKeyboardComponent,
    PracticeReplayBarComponent,
    PracticeSpeedChartComponent,
  ],
  template: `
    @if (profile.activeProfile(); as p) {
      <section class="wrap">
        <header class="bar">
          <div>
            <p class="mark">MejorIA</p>
            <h1>{{ p.name }}</h1>
          </div>
          <nav>
            <a class="nav-btn" routerLink="/zona-libre">Zona libre</a>
            <a class="nav-btn" routerLink="/mejora">MejorIA</a>
            <a class="nav-btn" routerLink="/estadisticas">Estadísticas</a>
            <a class="nav-btn" routerLink="/ajustes">Ajustes</a>
            <button type="button" class="nav-btn nav-btn-muted" (click)="logout()">
              Cambiar perfil
            </button>
          </nav>
        </header>

        @if (!engine.text()) {
          <div class="setup">
            <div class="intro">
              <h2>Práctica dirigida</h2>
              <p class="hint">
                Aquí practicas las
                <strong>15 teclas que más te cuestan</strong>, según todo lo
                que hayas escrito en la app. Se prepara un texto en español
                pensado para ellas. Si tienes varios modelos de IA en el
                ordenador, puedes cambiar cuál usar aquí o en Ajustes.
              </p>
              @if (ollamaOk() && ollamaModels().length) {
                <label class="model-label" for="mejora-model">Modelo Ollama</label>
                <select
                  id="mejora-model"
                  class="model-select"
                  [ngModel]="p.settings.ollamaModel || defaultModel"
                  (ngModelChange)="onModelChange($event)"
                >
                  @for (m of ollamaModels(); track m.name) {
                    <option [value]="m.name">{{ m.name }}</option>
                  }
                </select>
              }
              <p class="status" [class.bad]="!ollamaOk() || !ollamaHasModel()">
                {{ ollamaDetail() }}
              </p>
            </div>

            @if (!weakKeys().length) {
              <p class="empty">
                Aún no hay suficientes fallos registrados. Practica primero en
                Zona libre o Wikipedia para que pueda priorizar teclas.
              </p>
            } @else {
              <div class="keys">
                <h3>Teclas a reforzar</h3>
                <ol
                  class="rank-list"
                  [style.grid-template-rows]="
                    'repeat(' + rankRows(weakRanked().length) + ', auto)'
                  "
                >
                  @for (k of weakRanked(); track k.key; let i = $index) {
                    <li>
                      <span class="pos">{{ i + 1 }}</span>
                      <strong>{{ k.label }}</strong>
                      <span
                        class="move"
                        [class.up]="k.move === 'up'"
                        [class.down]="k.move === 'down'"
                        [class.same]="k.move === 'same'"
                        [class.new]="k.move === 'new'"
                        [attr.title]="moveTitle(k.move)"
                        [attr.aria-label]="moveTitle(k.move)"
                        >{{ moveArrow(k.move) }}</span
                      >
                      <span>{{ k.accuracyReal }}% · {{ k.samples }} pulsaciones</span>
                    </li>
                  }
                </ol>
              </div>

              <div class="actions">
                <button
                  type="button"
                  class="primary"
                  (click)="generate()"
                  [disabled]="loading() || !ollamaOk() || !ollamaHasModel()"
                >
                  {{ loading() ? 'Generando…' : 'Generar texto' }}
                </button>
              </div>
              @if (loading()) {
                <div class="gen-wait" role="status" aria-live="polite">
                  <p class="gen-wait-label">{{ generateStatus() }}</p>
                  <div class="gen-bar" aria-hidden="true">
                    <span class="gen-bar-fill"></span>
                  </div>
                  <p class="gen-wait-hint">
                    Puede tardar un poco: la IA escribe y, si hace falta,
                    revisa el texto.
                  </p>
                </div>
              }
              @if (error()) {
                <pre class="error">{{ error() }}</pre>
              }
            }
          </div>
        } @else {
          <div class="session" [class.finished]="engine.finished()">
            <div class="toggles">
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="p.settings.showKeyboard"
                  (change)="toggleKeyboard($event)"
                />
                Teclado
              </label>
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="p.settings.showFingers"
                  (change)="toggleFingers($event)"
                />
                Dedos
              </label>
              <span class="live">
                <em>{{ engine.liveWpm() }}</em> PPM
                <span class="sep">·</span>
                real {{ engine.liveAccuracyReal() }}%
                <span class="sep">·</span>
                acierto {{ engine.liveAccuracyFinal() }}%
              </span>
              @if (!engine.finished()) {
                <button type="button" class="ghost" (click)="restart()">
                  Empezar de nuevo
                </button>
              }
              <button type="button" class="ghost" (click)="reset()">Salir</button>
            </div>

            <div
              class="text-viewport"
              [class.review]="engine.finished() || replay.active()"
              [class.replaying]="replay.active()"
              tabindex="0"
              (click)="focusPane()"
              [style.fontSize.px]="p.settings.textFontSize || 20"
              #viewport
            >
              <div class="text-pane">
                @for (token of textTokens(); track token.start) {
                  <span class="word">
                    @for (ch of token.letters; track $index) {
                      <span
                        class="ch"
                        [class.correct]="
                          charStatus(token.start + $index) === 'correct'
                        "
                        [class.corrected]="
                          charStatus(token.start + $index) === 'corrected'
                        "
                        [class.wrong]="
                          charStatus(token.start + $index) === 'wrong'
                        "
                        [class.cursor]="isCursor(token.start + $index)"
                        [class.erasing]="
                          replay.erasing() && isCursor(token.start + $index)
                        "
                        [class.has-typed]="!!typedAt(token.start + $index)"
                        [style.--typed-fade]="
                          typedFadeMsAt(token.start + $index)
                        "
                      >
                        <span class="glyph">{{ ch }}</span>
                        @if (typedAt(token.start + $index); as typed) {
                          <span class="typed-over">{{
                            formatTyped(typed)
                          }}</span>
                        }
                      </span>
                    }
                    @for (ch of token.spaces; track $index) {
                      <span
                        class="ch space"
                        [class.correct]="
                          charStatus(
                            token.start + token.letters.length + $index
                          ) === 'correct'
                        "
                        [class.corrected]="
                          charStatus(
                            token.start + token.letters.length + $index
                          ) === 'corrected'
                        "
                        [class.wrong]="
                          charStatus(
                            token.start + token.letters.length + $index
                          ) === 'wrong'
                        "
                        [class.cursor]="
                          isCursor(
                            token.start + token.letters.length + $index
                          )
                        "
                        [class.erasing]="
                          replay.erasing() &&
                          isCursor(
                            token.start + token.letters.length + $index
                          )
                        "
                        [class.has-typed]="
                          !!typedAt(
                            token.start + token.letters.length + $index
                          )
                        "
                        [style.--typed-fade]="
                          typedFadeMsAt(
                            token.start + token.letters.length + $index
                          )
                        "
                      >
                        <span class="glyph">&nbsp;</span>
                        @if (
                          typedAt(
                            token.start + token.letters.length + $index
                          );
                          as typed
                        ) {
                          <span class="typed-over">{{
                            formatTyped(typed)
                          }}</span>
                        }
                      </span>
                    }
                  </span>
                }
              </div>
            </div>

            <div
              class="lower"
              [class.replaying]="replay.active()"
              [class.results]="engine.finished() && !replay.active()"
            >
              @if (replay.active()) {
                <p class="replay-live">
                  <em>{{ replay.liveWpm() }}</em> PPM
                  <span class="sep">·</span>
                  real {{ replay.liveAccuracyReal() }}%
                  <span class="sep">·</span>
                  acierto {{ replay.liveAccuracyFinal() }}%
                </p>
                <app-practice-replay-bar (stop)="stopReplay()" />
              } @else if (engine.finished()) {
                <div class="done">
                  <p class="done-kicker">Sesión cerrada</p>
                  <h2>Bien. Eso es todo.</h2>
                  <div class="done-actions">
                    <button
                      type="button"
                      class="primary"
                      (click)="startReplay()"
                    >
                      Ver cómo has ido
                    </button>
                    <button type="button" class="ghost" (click)="repeatPractice()">
                      Volver a hacer
                    </button>
                    <button type="button" class="ghost" (click)="reset()">
                      Otro texto
                    </button>
                  </div>
                  <p class="done-note">
                    Esta sesión ya cuenta en tus estadísticas. Arriba tienes el
                    texto con aciertos y fallos.
                  </p>
                  @if (lastSummary(); as s) {
                    <div class="done-stats">
                      <p>
                        <strong>{{ s.wpm }}</strong> PPM
                        <span>·</span>
                        real {{ s.accuracyReal }}%
                        <span>·</span>
                        acierto {{ s.accuracyFinal }}%
                      </p>
                      <p class="done-stats-sub">
                        {{ s.durationLabel }}
                        <span>·</span>
                        {{ s.errors }} fallos
                        <span>·</span>
                        error {{ s.errorRate }}%
                        <span>·</span>
                        {{ s.chars }} caracteres
                      </p>
                    </div>
                    <app-practice-speed-chart
                      [samples]="engine.keySpeeds()"
                    />
                  }
                </div>
              } @else if (p.settings.showKeyboard || p.settings.showFingers) {
                <div class="kb-slot">
                  <app-on-screen-keyboard
                    [targetChar]="engine.currentChar()"
                    [deadPending]="deadPending()"
                    [showFingers]="p.settings.showFingers"
                    [showKeys]="p.settings.showKeyboard"
                  />
                </div>
              }
            </div>
          </div>
        }
      </section>
    }
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
      }
      .wrap {
        height: 100%;
        width: var(--page-max);
        max-width: 100%;
        margin: 0 auto;
        padding: 1rem var(--page-pad-x) 0.85rem;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: rise-in 0.45s var(--ease) both;
      }
      .bar {
        display: flex;
        justify-content: space-between;
        gap: 0.75rem;
        align-items: flex-end;
        flex: 0 0 auto;
        margin-bottom: 0.85rem;
        padding-bottom: 0.7rem;
        border-bottom: 1px solid var(--line);
      }
      .mark {
        margin: 0;
        font-size: 0.68rem;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        font-weight: 700;
        color: var(--accent);
      }
      h1 {
        font-family: var(--font-display);
        margin: 0.1rem 0 0;
        font-size: clamp(1.45rem, 2.4vw, 1.9rem);
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      nav {
        display: flex;
        gap: 0.45rem;
        align-items: center;
        flex-wrap: wrap;
      }
      .setup {
        flex: 1;
        min-height: 0;
        overflow: auto;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }
      h2 {
        margin: 0 0 0.35rem;
        font-family: var(--font-display);
        font-size: 1.35rem;
        font-weight: 600;
      }
      h3 {
        margin: 0 0 0.55rem;
        font-size: 0.78rem;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--muted);
      }
      .hint {
        margin: 0;
        color: var(--muted);
        max-width: 40rem;
        line-height: 1.45;
      }
      .model-label {
        display: block;
        margin: 0.85rem 0 0.35rem;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--muted);
      }
      .model-select {
        width: 100%;
        max-width: 28rem;
        box-sizing: border-box;
        padding: 0.55rem 0.7rem;
        border-radius: var(--radius);
        border: 1px solid var(--line);
        background: var(--surface-raised);
        color: var(--ink);
        font: inherit;
      }
      .status {
        margin: 0.65rem 0 0;
        font-size: 0.9rem;
        color: var(--ok);
        font-weight: 700;
      }
      .status.bad {
        color: var(--danger);
      }
      .empty {
        color: var(--muted);
        margin: 0.5rem 0 0;
      }
      .keys .rank-list {
        list-style: none;
        margin: 0;
        padding: 0;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-auto-flow: column;
        gap: 0.35rem 1.25rem;
      }
      .keys li {
        display: grid;
        grid-template-columns: 1.6rem 1fr auto auto;
        gap: 0.4rem;
        align-items: baseline;
        padding: 0.35rem 0;
        border-bottom: 1px solid var(--line);
        color: var(--muted);
        font-variant-numeric: tabular-nums;
      }
      .keys .pos {
        font-family: var(--font-display);
        font-weight: 700;
        color: var(--accent);
      }
      .keys strong {
        color: var(--ink);
        font-family: var(--font-display);
      }
      .keys .move {
        font-size: 0.95rem;
        font-weight: 700;
        min-width: 1rem;
        text-align: center;
      }
      .keys .move.up {
        color: var(--danger);
      }
      .keys .move.down {
        color: var(--ok);
      }
      .keys .move.same {
        color: var(--muted);
      }
      .keys .move.new {
        color: var(--accent);
      }
      .actions {
        margin-top: 0.25rem;
      }
      .gen-wait {
        margin-top: 0.85rem;
        padding: 0.85rem 1rem;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        background: color-mix(in srgb, var(--surface-raised) 88%, #dfe8ee);
        max-width: 28rem;
        animation: rise-in 0.35s var(--ease) both;
      }
      .gen-wait-label {
        margin: 0 0 0.55rem;
        font-size: 0.95rem;
        font-weight: 600;
        color: var(--ink);
      }
      .gen-bar {
        height: 0.45rem;
        border-radius: 999px;
        background: color-mix(in srgb, var(--line) 70%, transparent);
        overflow: hidden;
      }
      .gen-bar-fill {
        display: block;
        height: 100%;
        width: 40%;
        border-radius: inherit;
        background: var(--accent);
        animation: gen-slide 1.15s ease-in-out infinite;
      }
      .gen-wait-hint {
        margin: 0.55rem 0 0;
        font-size: 0.8rem;
        color: var(--muted);
        line-height: 1.35;
      }
      @keyframes gen-slide {
        0% {
          transform: translateX(-120%);
        }
        100% {
          transform: translateX(320%);
        }
      }
      .error {
        color: var(--danger);
        white-space: pre-wrap;
        font-family: var(--font-body);
        font-size: 0.85rem;
      }
      .session {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
      }
      .session.finished {
        overflow-x: hidden;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding-bottom: 0.75rem;
      }
      .toggles {
        display: flex;
        flex-wrap: wrap;
        gap: 0.85rem;
        align-items: center;
        color: var(--muted);
        font-size: 0.9rem;
      }
      .check {
        display: inline-flex;
        gap: 0.35rem;
        align-items: center;
        cursor: pointer;
      }
      .live {
        margin-left: auto;
        color: var(--ink);
        font-variant-numeric: tabular-nums;
      }
      .live em {
        font-style: normal;
        font-family: var(--font-display);
        font-size: 1.05rem;
        font-weight: 600;
        color: var(--accent);
      }
      .sep {
        margin: 0 0.25rem;
        color: var(--muted);
      }
      .text-viewport {
        --line: 1.7em;
        flex: 0 0 auto;
        /* Siempre 5 líneas visibles; la actual queda en el centro. */
        height: calc(5 * var(--line));
        overflow: hidden;
        border-radius: var(--radius);
        background: var(--surface-raised);
        border: 1px solid var(--line);
        outline: none;
        scroll-behavior: auto;
        user-select: text;
        cursor: text;
      }
      .text-viewport.review {
        flex: 0 1 auto;
        height: auto;
        min-height: clamp(6em, 18vh, 10em);
        max-height: min(42vh, 16em);
        overflow: auto;
      }
      .done-note {
        margin: 0 0 0.45rem;
        color: var(--muted);
        font-size: 0.9rem;
        line-height: 1.4;
      }
      .text-pane {
        font-family: var(--font-body);
        line-height: 1.7;
        padding: 0.45em 1rem 0.55em;
        white-space: normal;
        overflow-wrap: anywhere;
        word-break: normal;
        color: #3a4550;
      }
      .word {
        display: inline-block;
        white-space: nowrap;
      }
      .ch {
        display: inline-block;
        height: 1.35em;
        line-height: 1.35em;
        border-radius: 2px;
        padding: 0 0.05em;
      }
      .ch.space {
        min-width: 0.4em;
        padding: 0 0.12em;
      }
      .ch.correct {
        background: var(--ok-bg);
        color: var(--ok);
      }
      .ch.corrected {
        background: var(--warn-bg);
        color: var(--warn);
      }
      .ch.wrong {
        background: var(--danger-bg);
        color: var(--danger);
      }
      .ch.cursor {
        color: var(--ink);
        box-shadow: inset 0 -2px 0 var(--accent);
        animation: cursor-pulse 1.1s ease-in-out infinite;
      }
      .ch.space.cursor {
        background: var(--accent-wash);
      }
      .ch.erasing {
        background: var(--danger-bg);
        color: var(--danger);
        box-shadow: inset 0 -2px 0 var(--danger);
        animation: none;
      }
      .ch.has-typed {
        position: relative;
      }
      .ch.has-typed .glyph {
        animation: glyph-reveal var(--typed-fade, 1.1s) ease forwards;
      }
      .ch .typed-over {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--danger);
        font-weight: inherit;
        pointer-events: none;
        animation: typed-fade var(--typed-fade, 1.1s) ease forwards;
      }
      @keyframes typed-fade {
        0%,
        18% {
          opacity: 1;
        }
        100% {
          opacity: 0;
        }
      }
      @keyframes glyph-reveal {
        0%,
        18% {
          opacity: 0.22;
          text-decoration: line-through;
        }
        100% {
          opacity: 1;
          text-decoration: none;
        }
      }
      .text-viewport.replaying {
        outline: 2px solid color-mix(in srgb, var(--accent) 35%, transparent);
      }
      .lower {
        flex: 1;
        min-height: 0;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        overflow: hidden;
      }
      .lower.replaying,
      .lower.results {
        justify-content: flex-start;
        overflow-x: hidden;
        overflow-y: auto;
        overscroll-behavior: contain;
        padding-bottom: 0.5rem;
      }
      .lower.results .done {
        flex: 0 0 auto;
      }
      .replay-live {
        margin: 0.55rem 0 0.15rem;
        color: var(--ink);
        font-variant-numeric: tabular-nums;
        font-size: 0.95rem;
      }
      .replay-live em {
        font-style: normal;
        font-family: var(--font-display);
        font-size: 1.15rem;
        font-weight: 600;
        color: var(--accent);
      }
      .kb-slot {
        flex: 1;
        min-height: 0;
        display: flex;
        align-items: flex-end;
        justify-content: center;
        overflow: hidden;
      }
      .kb-slot app-on-screen-keyboard {
        display: block;
        width: 100%;
        max-height: 100%;
        transform-origin: bottom center;
      }
      .done {
        padding: 0.85rem 0 0.25rem;
        border-top: 1px solid var(--line);
      }
      .done-kicker {
        margin: 0;
        font-size: 0.68rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        font-weight: 700;
        color: var(--accent);
      }
      .done h2 {
        margin: 0.25rem 0 0.45rem;
        font-family: var(--font-display);
        font-size: 1.45rem;
      }
      .done-stats {
        margin: 0 0 0.35rem;
        font-size: 0.98rem;
        color: var(--muted);
      }
      .done-stats p {
        margin: 0;
      }
      .done-stats-sub {
        margin-top: 0.2rem !important;
        font-size: 0.88rem;
      }
      .done-stats strong {
        font-family: var(--font-display);
        font-size: 1.2rem;
        color: var(--ink);
      }
      .done-actions {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
        margin: 0.45rem 0 0.75rem;
      }
      @media (max-width: 480px) {
        .keys .rank-list {
          grid-template-columns: 1fr;
          grid-auto-flow: row;
          grid-template-rows: none !important;
        }
      }
    `,
  ],
})
export class MejoraComponent implements OnInit {
  readonly loading = signal(false);
  readonly generateStatus = signal('Generando texto…');
  readonly error = signal('');
  readonly defaultModel = DEFAULT_OLLAMA_MODEL;
  readonly ollamaOk = signal(false);
  readonly ollamaHasModel = signal(false);
  readonly ollamaDetail = signal('Comprobando Ollama…');
  readonly ollamaModels = signal<OllamaModelInfo[]>([]);
  readonly lastSummary = signal<{
    wpm: number;
    accuracyReal: number;
    accuracyFinal: number;
    errors: number;
    errorRate: number;
    chars: number;
    durationLabel: string;
  } | null>(null);
  readonly deadPending = signal(false);

  readonly weakKeys = computed(() =>
    worstKeysFromSessions(this.stats.sessions(), 15)
  );

  readonly rankMoves = signal<Record<string, RankMove>>({});

  readonly weakRanked = computed(() =>
    this.weakKeys().map((k) => ({
      ...k,
      move: this.rankMoves()[k.key] ?? ('same' as RankMove),
    }))
  );

  @ViewChild('viewport') viewportRef?: ElementRef<HTMLElement>;

  private saved = false;
  private finishing = false;
  private pendingDead: DeadAccent | null = null;

  constructor(
    readonly profile: ProfileService,
    readonly engine: TypingEngineService,
    readonly replay: PracticeReplayService,
    private readonly ollama: OllamaService,
    private readonly stats: StatsService,
    private readonly router: Router
  ) {
    effect(() => {
      if (this.engine.finished() && this.engine.text()) {
        void this.completeSession();
      }
    });
    effect(() => {
      this.engine.cursorIndex();
      this.engine.text();
      this.replay.cursor();
      const finished = this.engine.finished();
      const replaying = this.replay.active();
      queueMicrotask(() => {
        if (replaying) {
          this.centerCurrentLine();
          return;
        }
        if (finished) {
          const viewport = this.viewportRef?.nativeElement;
          if (viewport) {
            viewport.scrollTop = 0;
          }
          return;
        }
        this.centerCurrentLine();
      });
    });
    effect(() => {
      const p = this.profile.activeProfile();
      const weak = this.weakKeys();
      const latestId = this.stats.sessions()[0]?.id ?? null;
      if (!p || !weak.length) {
        this.rankMoves.set({});
        return;
      }
      this.rankMoves.set(
        syncWorstRankMovement(
          p.id,
          weak.map((k) => k.key),
          latestId,
          'peores'
        )
      );
    });
  }

  rankRows(count: number, cols = 3): number {
    return Math.max(1, Math.ceil(count / cols));
  }

  moveArrow(move: RankMove): string {
    switch (move) {
      case 'up':
        return '↑';
      case 'down':
        return '↓';
      case 'new':
        return '•';
      default:
        return '=';
    }
  }

  moveTitle(move: RankMove): string {
    switch (move) {
      case 'up':
        return 'Empeoró (subió en el ranking de peores)';
      case 'down':
        return 'Mejoró (bajó en el ranking de peores)';
      case 'new':
        return 'Nueva en el ranking';
      default:
        return 'Se mantiene';
    }
  }

  async ngOnInit(): Promise<void> {
    await this.profile.ensureLoaded();
    const p = this.profile.activeProfile();
    if (!p) {
      await this.router.navigateByUrl('/');
      return;
    }
    await this.stats.load(p.id);
    if (this.engine.finished()) {
      this.reset();
    }
    await this.refreshOllamaStatus();
  }

  async onModelChange(value: string): Promise<void> {
    const name = (value || DEFAULT_OLLAMA_MODEL).trim();
    await this.profile.updateSettings({ ollamaModel: name });
    await this.refreshOllamaStatus();
  }

  async refreshOllamaStatus(): Promise<void> {
    const p = this.profile.activeProfile();
    const preferred = p?.settings.ollamaModel || DEFAULT_OLLAMA_MODEL;
    const status = await this.ollama.isAvailable(preferred);
    this.ollamaOk.set(status.ok);
    this.ollamaHasModel.set(status.hasModel);
    this.ollamaModels.set(status.models);
    this.ollamaDetail.set(status.detail);
  }

  async generate(): Promise<void> {
    const p = this.profile.activeProfile();
    if (!p || !this.weakKeys().length) {
      return;
    }
    const model = p.settings.ollamaModel || DEFAULT_OLLAMA_MODEL;
    this.loading.set(true);
    this.generateStatus.set('Empezando con Ollama…');
    this.error.set('');
    try {
      const text = await this.ollama.generatePracticeText(
        this.weakKeys(),
        model,
        (status: string) => this.generateStatus.set(status)
      );
      this.saved = false;
      this.lastSummary.set(null);
      this.engine.start(text, p.id, 'mejora', `MejorIA · ${model}`);
    } catch (err) {
      this.error.set(err instanceof Error ? err.message : String(err));
    } finally {
      this.loading.set(false);
      this.generateStatus.set('Generando texto…');
    }
  }

  charStatus(index: number): CharStatus {
    if (this.replay.active()) {
      return this.replay.chars()[index]?.status ?? 'pending';
    }
    return this.engine.chars()[index]?.status ?? 'pending';
  }

  typedAt(index: number): string | null {
    if (!this.replay.active()) {
      return null;
    }
    return this.replay.chars()[index]?.typed ?? null;
  }

  typedFadeMsAt(index: number): string {
    const ms = this.replay.chars()[index]?.typedFadeMs ?? 1100;
    return `${ms}ms`;
  }

  formatTyped(ch: string): string {
    return ch === ' ' ? '␣' : ch;
  }

  isCursor(index: number): boolean {
    if (this.replay.active()) {
      return this.replay.cursor() === index;
    }
    return !this.engine.finished() && this.engine.cursorIndex() === index;
  }

  startReplay(): void {
    this.replay.start(this.engine.text(), [...this.engine.replay()]);
    this.focusPane();
  }

  stopReplay(): void {
    this.replay.stop();
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (
      !this.engine.text() ||
      this.engine.finished() ||
      this.replay.active()
    ) {
      return;
    }
    if (event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }

    const dead = resolveDeadKey(event);
    if (dead) {
      event.preventDefault();
      this.pendingDead = dead;
      this.deadPending.set(true);
      return;
    }

    if (event.key === 'Escape' && this.pendingDead) {
      event.preventDefault();
      this.pendingDead = null;
      this.deadPending.set(false);
      return;
    }

    if (event.key === 'Backspace') {
      event.preventDefault();
      this.pendingDead = null;
      this.deadPending.set(false);
      this.engine.handleKey('Backspace');
      return;
    }

    if (event.key.length !== 1) {
      return;
    }

    event.preventDefault();
    let typed = event.key;
    if (this.pendingDead) {
      typed = applyDead(this.pendingDead, typed);
      this.pendingDead = null;
      this.deadPending.set(false);
    }
    this.engine.handleKey(typed);
  }

  async toggleKeyboard(event: Event): Promise<void> {
    const checked = (event.target as HTMLInputElement).checked;
    await this.profile.updateSettings({ showKeyboard: checked });
  }

  async toggleFingers(event: Event): Promise<void> {
    const checked = (event.target as HTMLInputElement).checked;
    await this.profile.updateSettings({ showFingers: checked });
  }

  focusPane(): void {
    this.viewportRef?.nativeElement.focus();
  }

  /**
   * Scroll del texto:
   * - líneas 1–2 arriba;
   * - desde la 3ª, la actual en el centro;
   * - si ya se ve todo el texto, no se mueve más.
   */
  private centerCurrentLine(): void {
    const viewport = this.viewportRef?.nativeElement;
    if (!viewport || !this.engine.text()) {
      return;
    }
    if (viewport.classList.contains('review') && !this.replay.active()) {
      return;
    }
    const pane = viewport.querySelector('.text-pane') as HTMLElement | null;
    const cursor = viewport.querySelector('.ch.cursor') as HTMLElement | null;
    if (!pane || !cursor) {
      viewport.scrollTop = 0;
      return;
    }

    const viewH = viewport.clientHeight;
    const contentH = pane.scrollHeight;
    if (contentH <= viewH + 1) {
      viewport.scrollTop = 0;
      return;
    }

    const maxScroll = Math.max(0, contentH - viewH);
    const paneStyle = getComputedStyle(pane);
    const lineH = parseFloat(paneStyle.lineHeight) || viewH / 5;
    const padTop = parseFloat(paneStyle.paddingTop) || 0;
    const vRect = viewport.getBoundingClientRect();
    const cRect = cursor.getBoundingClientRect();
    const yInContent = cRect.top - vRect.top + viewport.scrollTop;
    const lineIndex = Math.max(
      0,
      Math.floor((yInContent - padTop) / lineH + 0.001)
    );

    let target = 0;
    if (lineIndex >= 2) {
      const delta =
        cRect.top + cRect.height / 2 - (vRect.top + viewH / 2);
      target = viewport.scrollTop + delta;
    }
    target = Math.max(0, Math.min(maxScroll, target));
    if (Math.abs(target - viewport.scrollTop) < 0.5) {
      return;
    }
    viewport.scrollTop = target;
  }

  textTokens(): Array<{ start: number; letters: string[]; spaces: string[] }> {
    const text = this.engine.text();
    const tokens: Array<{ start: number; letters: string[]; spaces: string[] }> =
      [];
    let i = 0;
    while (i < text.length) {
      const start = i;
      const letters: string[] = [];
      const spaces: string[] = [];
      while (i < text.length && !/\s/.test(text[i])) {
        letters.push(text[i]);
        i += 1;
      }
      while (i < text.length && /\s/.test(text[i])) {
        spaces.push(text[i]);
        i += 1;
      }
      if (letters.length || spaces.length) {
        tokens.push({ start, letters, spaces });
      }
    }
    return tokens;
  }

  restart(): void {
    this.pendingDead = null;
    this.deadPending.set(false);
    this.lastSummary.set(null);
    this.replay.clear();
    this.saved = false;
    this.finishing = false;
    this.engine.clearProgression();
    this.engine.restart();
    this.focusPane();
  }

  /** Nueva pasada del mismo texto; la sesión anterior ya quedó guardada. */
  repeatPractice(): void {
    this.restart();
  }

  reset(): void {
    this.pendingDead = null;
    this.deadPending.set(false);
    this.replay.clear();
    this.engine.clearProgression();
    this.engine.start('', '', 'mejora');
    this.lastSummary.set(null);
    this.saved = false;
  }

  logout(): void {
    this.reset();
    this.profile.clearActiveProfile();
    void this.router.navigateByUrl('/');
  }

  private async completeSession(): Promise<void> {
    if (this.finishing || this.saved) {
      return;
    }
    this.finishing = true;
    const session = this.engine.buildSession();
    if (session) {
      this.lastSummary.set({
        wpm: session.wpm,
        accuracyReal: session.accuracyReal,
        accuracyFinal: session.accuracyFinal,
        errors: this.engine.errorCount(),
        errorRate: session.errorRate,
        chars: session.textLength,
        durationLabel: formatPracticeDuration(
          session.startedAt,
          session.finishedAt
        ),
      });
      await this.stats.saveSession(session);
      this.saved = true;
    }
    this.finishing = false;
  }

}

function formatPracticeDuration(startedAt: string, finishedAt: string): string {
  const ms = Math.max(
    0,
    new Date(finishedAt).getTime() - new Date(startedAt).getTime()
  );
  const totalSec = Math.round(ms / 1000);
  const minutes = Math.floor(totalSec / 60);
  const seconds = totalSec % 60;
  if (minutes <= 0) {
    return `${seconds} s`;
  }
  return `${minutes} min ${seconds} s`;
}
