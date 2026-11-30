import {
  Component,
  ElementRef,
  HostListener,
  OnInit,
  ViewChild,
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
import { NewsService } from '../news/news.service';
import { WikipediaService } from '../news/wikipedia.service';
import { StatsService } from '../stats/stats.service';
import { applyDead, DeadAccent, resolveDeadKey } from '../typing/dead-keys';

@Component({
  selector: 'app-free-zone',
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
            <p class="mark">Zona libre</p>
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
            <div class="panel">
              <header class="panel-head">
                <h2>Tu texto</h2>
                <p class="hint">Pégalo y practica lo que quieras.</p>
              </header>
              <textarea
                id="custom"
                rows="4"
                [(ngModel)]="customText"
                placeholder="Texto a practicar…"
              ></textarea>
              <div class="panel-foot">
                <button
                  type="button"
                  class="primary"
                  (click)="startCustom()"
                  [disabled]="!customText.trim()"
                >
                  Empezar
                </button>
              </div>
            </div>

            <div class="panel">
              <header class="panel-head">
                <h2>Periódicos</h2>
                <p class="hint">Titular reciente vía RSS.</p>
              </header>
              <label class="field-label" for="news-source">Fuente</label>
              <select id="news-source" [(ngModel)]="selectedSource">
                <option value="random">Aleatorio</option>
                @for (s of news.sources; track s.id) {
                  <option [value]="s.id">{{ s.name }}</option>
                }
              </select>
              <div class="panel-foot">
                <button
                  type="button"
                  class="primary"
                  (click)="startNews()"
                  [disabled]="loadingNews()"
                >
                  {{ loadingNews() ? 'Cargando…' : 'Traer texto' }}
                </button>
              </div>
              @if (newsError()) {
                <pre class="error">{{ newsError() }}</pre>
              }
            </div>

            <div class="panel">
              <header class="panel-head">
                <h2>Wikipedia</h2>
                <p class="hint">Elige un tema y trae un extracto en español.</p>
              </header>
              <label class="field-label" for="wiki-topic">Tema</label>
              <select id="wiki-topic" [(ngModel)]="selectedWikiTopic">
                @for (t of wikipedia.topics; track t.id) {
                  <option [value]="t.id">{{ t.name }}</option>
                }
              </select>
              <div class="panel-foot">
                <button
                  type="button"
                  class="primary"
                  (click)="startWikipedia()"
                  [disabled]="loadingWiki()"
                >
                  {{ loadingWiki() ? 'Cargando…' : 'Traer artículo' }}
                </button>
              </div>
              @if (wikiError()) {
                <pre class="error">{{ wikiError() }}</pre>
              }
            </div>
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
                      Otra práctica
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
                    (keyClicked)="onVirtualKey($event)"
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
        color: var(--ink);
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
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-template-rows: minmax(0, 1fr) auto;
        gap: 1rem;
        overflow: hidden;
        padding-bottom: 0.5rem;
      }
      .setup > .panel:first-child {
        grid-column: 1 / -1;
        min-height: 0;
      }
      .panel {
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
        min-height: 0;
        padding: 1rem 1.05rem 0.95rem;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        background: var(--surface-raised);
      }
      .panel-head {
        flex: 0 0 auto;
      }
      .panel-head h2 {
        margin: 0;
        font-family: var(--font-display);
        font-size: 1.15rem;
        font-weight: 600;
        color: var(--ink);
        letter-spacing: -0.015em;
      }
      .hint,
      .panel-body {
        margin: 0.2rem 0 0;
        color: var(--muted);
        font-size: 0.86rem;
        line-height: 1.4;
      }
      .panel-body {
        flex: 1;
      }
      .field-label {
        margin: 0;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.08em;
        text-transform: uppercase;
        color: var(--muted);
      }
      textarea,
      select {
        width: 100%;
        box-sizing: border-box;
        padding: 0.55rem 0.7rem;
        border-radius: var(--radius);
        border: 1px solid var(--line);
        background: #fff;
        color: var(--ink);
        font: inherit;
        resize: none;
      }
      textarea {
        flex: 1 1 auto;
        min-height: calc(2 * 1.45em + 1.1rem);
        height: auto;
        overflow: auto;
        line-height: 1.45;
      }
      .panel-foot {
        display: flex;
        gap: 0.5rem;
        margin-top: 0;
        flex: 0 0 auto;
        flex-wrap: wrap;
        align-items: center;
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
        flex: 0 0 auto;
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
        -webkit-user-select: text;
        cursor: text;
      }
      .text-viewport.review {
        flex: 0 1 auto;
        height: auto;
        min-height: clamp(6em, 18vh, 10em);
        max-height: min(42vh, 16em);
        overflow: auto;
      }
      .text-viewport:focus-visible {
        border-color: var(--accent-soft);
        box-shadow: 0 0 0 3px var(--accent-wash);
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
        box-sizing: border-box;
        height: 1.35em;
        line-height: 1.35em;
        vertical-align: baseline;
        border-radius: 2px;
        padding: 0 0.05em;
        transition: background 0.12s ease, color 0.12s ease;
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
        animation: rise-in 0.4s var(--ease) both;
      }
      .done-kicker {
        margin: 0;
        font-size: 0.68rem;
        letter-spacing: 0.14em;
        text-transform: uppercase;
        font-weight: 700;
        color: var(--accent);
      }
      .done-note {
        margin: 0 0 0.45rem;
        color: var(--muted);
        font-size: 0.9rem;
        line-height: 1.4;
      }
      .done h2 {
        margin: 0.25rem 0 0.35rem;
        font-family: var(--font-display);
        font-size: 1.45rem;
        font-weight: 600;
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
        flex-wrap: wrap;
        gap: 0.5rem;
        margin: 0.45rem 0 0.75rem;
      }
      .error {
        color: var(--danger);
        white-space: pre-wrap;
        font-family: var(--font-body);
        font-size: 0.82rem;
        margin: 0.4rem 0 0;
        max-height: 3.5rem;
        overflow: auto;
      }
      @media (max-width: 720px) {
        .setup {
          grid-template-columns: 1fr;
          grid-template-rows: minmax(0, 1fr) auto auto;
          overflow: auto;
        }
      }
    `,
  ],
})
export class FreeZoneComponent implements OnInit {
  customText = '';
  selectedSource = 'random';
  selectedWikiTopic = 'any';
  readonly loadingNews = signal(false);
  readonly newsError = signal('');
  readonly loadingWiki = signal(false);
  readonly wikiError = signal('');
  readonly lastSummary = signal<{
    wpm: number;
    accuracyReal: number;
    accuracyFinal: number;
    errors: number;
    errorRate: number;
    chars: number;
    durationLabel: string;
  } | null>(null);
  @ViewChild('viewport') viewportRef?: ElementRef<HTMLElement>;

  private saved = false;
  private finishing = false;
  readonly deadPending = signal(false);
  private pendingDead: DeadAccent | null = null;

  constructor(
    readonly profile: ProfileService,
    readonly engine: TypingEngineService,
    readonly replay: PracticeReplayService,
    readonly news: NewsService,
    readonly wikipedia: WikipediaService,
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

  async ngOnInit(): Promise<void> {
    await this.profile.ensureLoaded();
    if (!this.profile.activeProfile()) {
      await this.router.navigateByUrl('/');
      return;
    }
    // Evitar reabrir una sesión ya terminada al volver a la pantalla.
    if (this.engine.finished()) {
      this.reset();
    }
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
    // Permitir copiar / seleccionar / atajos del sistema.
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

  startCustom(): void {
    const p = this.profile.activeProfile();
    if (!p || !this.customText.trim()) {
      return;
    }
    this.saved = false;
    this.lastSummary.set(null);
    this.engine.start(this.customText, p.id, 'free', 'Texto propio');
  }

  async startNews(): Promise<void> {
    const p = this.profile.activeProfile();
    if (!p) {
      return;
    }
    this.loadingNews.set(true);
    this.newsError.set('');
    this.wikiError.set('');
    try {
      const { text, sourceName } = await this.news.getPracticeText(this.selectedSource);
      this.saved = false;
      this.lastSummary.set(null);
      this.engine.start(text, p.id, 'news', sourceName);
    } catch (err) {
      this.newsError.set(err instanceof Error ? err.message : String(err));
    } finally {
      this.loadingNews.set(false);
    }
  }

  async startWikipedia(): Promise<void> {
    const p = this.profile.activeProfile();
    if (!p) {
      return;
    }
    this.loadingWiki.set(true);
    this.wikiError.set('');
    this.newsError.set('');
    try {
      const { text, sourceName } = await this.wikipedia.getPracticeText(
        this.selectedWikiTopic
      );
      this.saved = false;
      this.lastSummary.set(null);
      this.engine.start(text, p.id, 'wiki', sourceName);
    } catch (err) {
      this.wikiError.set(err instanceof Error ? err.message : String(err));
    } finally {
      this.loadingWiki.set(false);
    }
  }

  onVirtualKey(id: string): void {
    void id;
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

  /**
   * Palabra + espacios siguientes en el mismo bloque nowrap.
   * Así el espacio queda al final de línea, nunca al principio.
   */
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

      // Evitar token vacío (no debería ocurrir).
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
    this.saved = false;
    this.finishing = false;
    this.replay.clear();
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
    this.engine.start('', '', 'free');
    this.lastSummary.set(null);
    this.saved = false;
  }

  logout(): void {
    this.reset();
    this.profile.clearActiveProfile();
    void this.router.navigateByUrl('/');
  }

  /** Al pulsar la última tecla (bien o mal), cierra sola, resume y guarda. */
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
