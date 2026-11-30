import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Chart, registerables } from 'chart.js';
import { ProfileService } from '../core/profile.service';
import { StatsService } from './stats.service';
import { KeyStats, PracticeSession } from '../core/models';
import { KeyboardService } from '../keyboard/keyboard.service';
import {
  KeyDef,
  SHIFT_LEFT,
  SHIFT_RIGHT,
  isShiftKey,
  physicalKeysForChar,
} from '../keyboard/keyboard-layout';
import { buildDailySeries } from './daily-series';
import {
  KeyAgg,
  aggregatePerKey,
  displayPracticeChar,
  worstKeysFromSessions,
} from './key-aggregate';
import { compareProgressPeriods } from './period-compare';
import { sessionWeight } from './time-weight';
import { RankMove, syncWorstRankMovement } from './worst-rank-movement';

Chart.register(...registerables);

interface KeyHoverInfo {
  label: string;
  wpm: number | null;
  accuracyReal: number | null;
  errors: number;
  samples: number;
}

@Component({
  selector: 'app-stats',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    @if (profile.activeProfile(); as p) {
      <section class="wrap">
        <header class="bar">
          <div>
            <p class="mark">Estadísticas</p>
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

        @if (!sessions().length) {
          <p class="empty">Todavía no hay sesiones. Practica en la zona libre.</p>
        } @else {
          <div class="metrics">
            <div>
              <span class="label">Media PPM</span>
              <strong class="num">{{ avgWpm() }}</strong>
              <span class="hint">Más peso a lo reciente</span>
            </div>
            <div>
              <span class="label">Acierto real</span>
              <strong class="num">{{ avgAccuracyReal() }}%</strong>
              <span class="hint">Bien a la primera</span>
            </div>
            <div>
              <span class="label">Acierto</span>
              <strong class="num">{{ avgAccuracyFinal() }}%</strong>
              <span class="hint">Dejado bien</span>
            </div>
            <div>
              <span class="label">Sesiones</span>
              <strong class="num">{{ sessions().length }}</strong>
              <span class="hint">En este perfil</span>
            </div>
          </div>

          <section class="block">
            <h2>Progreso</h2>
            <p class="sub">
              Comparativa respecto al periodo anterior: % de mejora o desmejora
              (semana, mes y año).
            </p>
            <div class="progress-grid">
              @for (row of progressCompare(); track row.label) {
                <article class="progress-card">
                  <h3>{{ row.label }}</h3>
                  <p class="progress-vs">frente a {{ row.prevLabel }}</p>
                  <dl class="progress-metrics">
                    <div>
                      <dt>PPM</dt>
                      <dd>
                        <span class="cur">{{ fmtVal(row.wpmCurrent) }}</span>
                        <span
                          class="pct"
                          [class.up]="isUp(row.wpmPct)"
                          [class.down]="isDown(row.wpmPct)"
                          >{{ fmtPctChange(row.wpmPct) }}</span
                        >
                        <span class="abs">{{ fmtAbsDelta(row.wpmDelta) }}</span>
                      </dd>
                    </div>
                    <div>
                      <dt>Acierto real</dt>
                      <dd>
                        <span class="cur">{{ fmtPct(row.realCurrent) }}</span>
                        <span
                          class="pct"
                          [class.up]="isUp(row.realPct)"
                          [class.down]="isDown(row.realPct)"
                          >{{ fmtPctChange(row.realPct) }}</span
                        >
                        <span class="abs">{{ fmtAbsDelta(row.realDelta, ' pp') }}</span>
                      </dd>
                    </div>
                    <div>
                      <dt>Acierto</dt>
                      <dd>
                        <span class="cur">{{ fmtPct(row.finalCurrent) }}</span>
                        <span
                          class="pct"
                          [class.up]="isUp(row.finalPct)"
                          [class.down]="isDown(row.finalPct)"
                          >{{ fmtPctChange(row.finalPct) }}</span
                        >
                        <span class="abs">{{ fmtAbsDelta(row.finalDelta, ' pp') }}</span>
                      </dd>
                    </div>
                  </dl>
                  <p class="progress-count">
                    {{ row.currentCount }} sesión{{ row.currentCount === 1 ? '' : 'es' }}
                    · antes {{ row.previousCount }}
                  </p>
                </article>
              }
            </div>
          </section>

          <section class="block">
            <h2>Evolución · PPM</h2>
            <p class="sub">Media por día. Si un día no practicas, se mantiene el valor del último día con sesiones.</p>
            <canvas #wpmChart></canvas>
          </section>

          <section class="block">
            <h2>Evolución · aciertos</h2>
            <p class="sub">Media por día. Los días sin práctica repiten la última media conocida.</p>
            <canvas #accChart></canvas>
          </section>

          <section class="block">
            <h2>Teclado</h2>
            <p class="sub">
              Color por acierto real ponderado (las sesiones recientes pesan más).
            </p>

            @if (worstRanked().length) {
              <div class="worst">
                <h3>Las 10 con peor acierto</h3>
                <p class="sub worst-note">
                  Mismos datos que MejorIA: todas las prácticas del perfil.
                </p>
                <ol
                  class="rank-list"
                  [style.grid-template-rows]="
                    'repeat(' + rankRows(worstRanked().length) + ', auto)'
                  "
                >
                  @for (w of worstRanked(); track w.key; let i = $index) {
                    <li>
                      <span class="pos">{{ i + 1 }}</span>
                      <strong>{{ displayKey(w.key) }}</strong>
                      <span
                        class="move"
                        [class.up]="w.move === 'up'"
                        [class.down]="w.move === 'down'"
                        [class.same]="w.move === 'same'"
                        [class.new]="w.move === 'new'"
                        [attr.title]="moveTitle(w.move)"
                        [attr.aria-label]="moveTitle(w.move)"
                        >{{ moveArrow(w.move) }}</span
                      >
                      <span
                        >{{ w.accuracyReal }}% · {{ w.samples }} pulsaciones</span
                      >
                    </li>
                  }
                </ol>
              </div>
            }

            <div class="kb">
              @for (row of keyboard.rows(); track $index) {
                <div class="kb-row">
                  @for (key of row; track key.id) {
                    <button
                      type="button"
                      class="key"
                      [style.--w]="key.width ?? 1"
                      [class.home]="key.home && !key.decorative"
                      [class.decorative]="key.decorative"
                      [class.worst]="!key.decorative && isWorst(key.id)"
                      [class.empty]="!key.decorative && !hasData(key.id)"
                      [style.background]="
                        key.decorative ? null : keyColor(key.id)
                      "
                      (mouseenter)="hoverKey(key)"
                      (mouseleave)="hover.set(null)"
                      (focus)="hoverKey(key)"
                      (blur)="hover.set(null)"
                    >
                      <span class="legend">
                        @if (key.shiftLabel) {
                          <span class="shift">{{ key.shiftLabel }}</span>
                        }
                        <span class="base">{{ key.label }}</span>
                      </span>
                    </button>
                  }
                </div>
              }
            </div>

            @if (hover(); as h) {
              <div class="tooltip">
                <strong>{{ h.label }}</strong>
                @if (h.samples === 0) {
                  <span>Sin datos todavía</span>
                } @else {
                  <span>Velocidad media: {{ h.wpm != null ? h.wpm + ' PPM' : '—' }}</span>
                  <span
                    >Acierto real:
                    {{ h.accuracyReal != null ? h.accuracyReal + '%' : '—' }}</span
                  >
                  <span>Fallos: {{ h.errors }}</span>
                }
              </div>
            } @else {
              <div class="tooltip muted">Pasa el ratón por una tecla</div>
            }
          </section>

          @if (latest(); as last) {
            <p class="last-line">
              Última sesión · {{ last.finishedAt | date: 'short' }} ·
              {{
                last.mode === 'free'
                  ? 'Texto propio'
                  : last.sourceLabel || 'Fuente externa'
              }}
              ·
              {{ last.wpm }} PPM · real {{ realOf(last) }}% · acierto {{ finalOf(last) }}%
            </p>
          }

          <section class="block">
            <h2>Historial</h2>
            <div class="months">
              @for (month of historyByMonth(); track month.id) {
                <details class="month" [open]="isMonthOpen(month.id)">
                  <summary (click)="toggleMonth($event, month.id)">
                    <span class="month-label">{{ month.label }}</span>
                    <span class="month-count">{{ month.sessions.length }} sesiones</span>
                  </summary>
                  <ul class="history">
                    @for (s of month.sessions; track s.id) {
                      <li>
                        <span>{{ s.finishedAt | date: 'short' }}</span>
                        <span>{{ s.sourceLabel || 'Texto propio' }}</span>
                        <span>{{ s.wpm }} PPM</span>
                        <span>real {{ realOf(s) }}%</span>
                        <span>acierto {{ finalOf(s) }}%</span>
                      </li>
                    }
                  </ul>
                </details>
              }
            </div>
          </section>
        }
      </section>
    }
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
        overflow: hidden;
      }
      .wrap {
        height: 100%;
        width: var(--page-max);
        max-width: 100%;
        margin: 0 auto;
        padding: 1rem var(--page-pad-x) 2rem;
        overflow-x: hidden;
        overflow-y: auto;
        animation: rise-in 0.45s var(--ease) both;
      }
      .bar {
        display: flex;
        justify-content: space-between;
        gap: 1rem;
        align-items: flex-end;
        margin-bottom: 2rem;
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--line);
      }
      .mark {
        margin: 0;
        font-size: 0.72rem;
        letter-spacing: 0.16em;
        text-transform: uppercase;
        font-weight: 700;
        color: var(--accent);
      }
      h1 {
        margin: 0.2rem 0 0;
        font-family: var(--font-display);
        font-size: clamp(1.8rem, 3vw, 2.35rem);
        font-weight: 600;
        letter-spacing: -0.02em;
      }
      h2 {
        margin: 0 0 0.85rem;
        font-family: var(--font-display);
        font-size: 1.4rem;
        font-weight: 600;
      }
      h3 {
        margin: 0 0 0.55rem;
        font-size: 0.82rem;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--muted);
        font-weight: 700;
      }
      nav {
        display: flex;
        gap: 0.5rem;
        align-items: center;
        flex-wrap: wrap;
      }
      .metrics {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 0;
        margin-bottom: 2rem;
        border-top: 1px solid var(--line);
        border-bottom: 1px solid var(--line);
      }
      .metrics > div {
        padding: 1.1rem 0.9rem 1.2rem;
        border-right: 1px solid var(--line);
      }
      .metrics > div:last-child {
        border-right: none;
      }
      .label {
        display: block;
        font-size: 0.78rem;
        color: var(--muted);
        letter-spacing: 0.04em;
        text-transform: uppercase;
        font-weight: 700;
      }
      .num {
        display: block;
        margin: 0.35rem 0 0.15rem;
        font-family: var(--font-display);
        font-size: clamp(1.6rem, 3vw, 2.1rem);
        font-weight: 600;
        color: var(--ink);
        font-variant-numeric: tabular-nums;
      }
      .hint {
        display: block;
        font-size: 0.78rem;
        color: var(--muted);
      }
      .progress-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 1rem;
      }
      .progress-card {
        padding: 1rem 1.05rem 0.95rem;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        background: var(--surface-raised);
      }
      .progress-card h3 {
        margin: 0;
        font-family: var(--font-display);
        font-size: 1.05rem;
        letter-spacing: -0.01em;
        text-transform: none;
        color: var(--ink);
        font-weight: 600;
      }
      .progress-vs {
        margin: 0.25rem 0 0.75rem;
        color: var(--muted);
        font-size: 0.8rem;
        line-height: 1.35;
      }
      .progress-metrics {
        margin: 0;
        display: grid;
        gap: 0.55rem;
      }
      .progress-metrics > div {
        display: flex;
        justify-content: space-between;
        gap: 0.75rem;
        align-items: baseline;
      }
      .progress-metrics dt {
        margin: 0;
        color: var(--muted);
        font-size: 0.8rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }
      .progress-metrics dd {
        margin: 0;
        display: flex;
        gap: 0.55rem;
        align-items: baseline;
        font-variant-numeric: tabular-nums;
      }
      .progress-metrics .cur {
        font-family: var(--font-display);
        font-weight: 600;
        color: var(--ink);
      }
      .progress-metrics .pct {
        font-family: var(--font-display);
        font-size: 1.05rem;
        font-weight: 700;
        color: var(--muted);
      }
      .progress-metrics .pct.up {
        color: var(--ok);
      }
      .progress-metrics .pct.down {
        color: var(--danger);
      }
      .progress-metrics .abs {
        font-size: 0.78rem;
        color: var(--muted);
      }
      .progress-count {
        margin: 0.75rem 0 0;
        color: var(--muted);
        font-size: 0.78rem;
      }
      .block {
        margin-bottom: 2rem;
        padding-bottom: 1.5rem;
        border-bottom: 1px solid var(--line);
      }
      canvas {
        max-height: 240px;
      }
      .sub {
        margin: -0.35rem 0 1rem;
        color: var(--muted);
        font-size: 0.92rem;
      }
      .worst {
        margin-bottom: 1.15rem;
        padding: 0 0 0.2rem;
      }
      .worst-note {
        margin: -0.15rem 0 0.65rem;
      }
      .worst .rank-list {
        margin: 0;
        padding: 0;
        list-style: none;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        grid-auto-flow: column;
        gap: 0.35rem 1.25rem;
      }
      .worst li {
        display: grid;
        grid-template-columns: 1.6rem minmax(2rem, auto) 1.25rem 1fr;
        gap: 0.35rem;
        align-items: baseline;
        padding: 0.4rem 0;
        border-bottom: 1px solid var(--line);
        color: var(--muted);
      }
      .worst .pos {
        font-family: var(--font-display);
        font-weight: 700;
        font-size: 1rem;
        color: var(--accent);
        font-variant-numeric: tabular-nums;
      }
      .worst .move {
        font-size: 0.95rem;
        font-weight: 700;
        text-align: center;
        font-variant-numeric: tabular-nums;
      }
      .worst .move.up {
        color: var(--danger);
      }
      .worst .move.down {
        color: var(--ok);
      }
      .worst .move.same {
        color: var(--muted);
      }
      .worst .move.new {
        color: var(--accent);
      }
      @media (max-width: 980px) {
        .progress-grid {
          grid-template-columns: 1fr;
        }
      }
      @media (max-width: 560px) {
        .worst .rank-list {
          grid-template-columns: 1fr;
          grid-auto-flow: row;
          grid-template-rows: none !important;
        }
      }
      .worst strong {
        color: var(--ink);
        font-family: var(--font-display);
        font-size: 1.05rem;
      }
      .kb {
        --u: clamp(1.55rem, 1.95vw, 2.25rem);
        --gap: 0.18rem;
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
        border-radius: 0.35rem;
        border: 1px solid var(--line);
        background: var(--key-bg);
        color: var(--ink);
        font-family: var(--font-body);
        font-size: 0.62rem;
        line-height: 1.05;
        cursor: default;
        padding: 0.08rem 0.1rem;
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
        font-size: 0.72em;
        opacity: 0.7;
        line-height: 1;
      }
      .key .base {
        line-height: 1;
      }
      .key.decorative {
        background: color-mix(in srgb, var(--key-bg) 65%, #c5ced6);
        color: var(--muted);
        font-size: 0.52rem;
      }
      .key.home {
        box-shadow: inset 0 -2px 0 rgba(15, 98, 101, 0.35);
      }
      .key.worst {
        outline: 1px solid var(--danger);
        outline-offset: 1px;
      }
      .key.empty {
        opacity: 0.5;
      }
      .tooltip {
        margin-top: 0.9rem;
        min-height: 2.8rem;
        padding: 0.65rem 0;
        border-top: 1px dashed var(--line);
        display: flex;
        flex-wrap: wrap;
        gap: 0.65rem 1.15rem;
        align-items: center;
        color: var(--ink);
        font-size: 0.92rem;
      }
      .tooltip.muted {
        color: var(--muted);
      }
      .last-line {
        color: var(--muted);
        margin: 0 0 1.5rem;
        font-size: 0.92rem;
      }
      .months {
        display: flex;
        flex-direction: column;
        gap: 0.15rem;
      }
      .month {
        border-bottom: 1px solid var(--line);
      }
      .month summary {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 1rem;
        padding: 0.7rem 0;
        cursor: pointer;
        list-style: none;
        user-select: none;
      }
      .month summary::-webkit-details-marker {
        display: none;
      }
      .month summary::before {
        content: '▸';
        display: inline-block;
        margin-right: 0.45rem;
        color: var(--accent);
        transition: transform 0.15s var(--ease);
      }
      .month[open] summary::before {
        transform: rotate(90deg);
      }
      .month-label {
        font-family: var(--font-display);
        font-size: 1.1rem;
        font-weight: 600;
        color: var(--ink);
        text-transform: capitalize;
      }
      .month-count {
        font-size: 0.85rem;
        color: var(--muted);
      }
      .history {
        list-style: none;
        padding: 0 0 0.55rem;
        margin: 0;
      }
      .history li {
        display: grid;
        grid-template-columns: 1.1fr 1.1fr 0.55fr 0.7fr 0.8fr;
        gap: 0.5rem;
        padding: 0.5rem 0;
        border-top: 1px solid var(--line);
        color: var(--muted);
        font-variant-numeric: tabular-nums;
      }
      .empty {
        color: var(--muted);
      }
      @media (max-width: 700px) {
        .metrics {
          grid-template-columns: 1fr 1fr;
        }
        .metrics > div {
          border-right: none;
          border-bottom: 1px solid var(--line);
        }
        .metrics > div:nth-child(odd) {
          border-right: 1px solid var(--line);
        }
        .history li {
          grid-template-columns: 1fr 1fr;
        }
      }
    `,
  ],
})
export class StatsComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('wpmChart') wpmCanvas?: ElementRef<HTMLCanvasElement>;
  @ViewChild('accChart') accCanvas?: ElementRef<HTMLCanvasElement>;

  private wpmChart?: Chart;
  private accChart?: Chart;

  readonly profile = inject(ProfileService);
  readonly keyboard = inject(KeyboardService);
  private readonly stats = inject(StatsService);
  private readonly router = inject(Router);

  readonly sessions = this.stats.sessions;
  readonly hover = signal<KeyHoverInfo | null>(null);
  readonly latest = computed(() => this.sessions()[0] ?? null);

  constructor() {
    effect(() => {
      const p = this.profile.activeProfile();
      // Mismo ranking canónico que Mejora (top 15); la UI muestra 10.
      const worst = this.worstAll();
      const latestId = this.latest()?.id ?? null;
      if (!p || !worst.length) {
        this.rankMoves.set({});
        return;
      }
      this.rankMoves.set(
        syncWorstRankMovement(
          p.id,
          worst.map((w) => w.key),
          latestId,
          'peores'
        )
      );
    });
  }
  /** Meses abiertos en el historial (el más reciente arranca abierto). */
  readonly openMonths = signal<Set<string>>(new Set());

  readonly historyByMonth = computed(() => {
    const groups = new Map<string, PracticeSession[]>();
    for (const session of this.sessions()) {
      const d = new Date(session.finishedAt);
      const id = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const list = groups.get(id) ?? [];
      list.push(session);
      groups.set(id, list);
    }
    return [...groups.entries()]
      .sort((a, b) => b[0].localeCompare(a[0]))
      .map(([id, monthSessions]) => {
        const [year, month] = id.split('-').map(Number);
        const label = new Date(year, month - 1, 1).toLocaleDateString('es-ES', {
          month: 'long',
          year: 'numeric',
        });
        return { id, label, sessions: monthSessions };
      });
  });

  readonly keyAgg = computed(() => aggregatePerKey(this.sessions()));

  /** Ranking compartido con Mejora (todas las sesiones del perfil). */
  readonly worstAll = computed(() =>
    worstKeysFromSessions(this.sessions(), 15)
  );

  readonly worstKeys = computed(() => this.worstAll().slice(0, 10));

  readonly rankMoves = signal<Record<string, RankMove>>({});

  readonly worstRanked = computed(() =>
    this.worstKeys().map((w) => ({
      ...w,
      move: this.rankMoves()[w.key] ?? ('same' as RankMove),
    }))
  );

  readonly avgWpm = computed(() => this.weightedSessionAvg((s) => s.wpm));
  readonly avgAccuracyReal = computed(() =>
    this.weightedSessionAvg((s) => this.realOf(s))
  );
  readonly avgAccuracyFinal = computed(() =>
    this.weightedSessionAvg((s) => this.finalOf(s))
  );
  readonly progressCompare = computed(() =>
    compareProgressPeriods(this.sessions())
  );

  async ngOnInit(): Promise<void> {
    await this.profile.ensureLoaded();
    const p = this.profile.activeProfile();
    if (!p) {
      await this.router.navigateByUrl('/');
      return;
    }
    await this.stats.load(p.id);
    const months = this.historyByMonth();
    if (months.length) {
      this.openMonths.set(new Set([months[0].id]));
    }
    setTimeout(() => this.renderCharts(), 0);
  }

  isMonthOpen(id: string): boolean {
    return this.openMonths().has(id);
  }

  toggleMonth(event: MouseEvent, id: string): void {
    event.preventDefault();
    const next = new Set(this.openMonths());
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    this.openMonths.set(next);
  }

  ngAfterViewInit(): void {
    setTimeout(() => this.renderCharts(), 0);
  }

  ngOnDestroy(): void {
    this.wpmChart?.destroy();
    this.accChart?.destroy();
  }

  displayKey(key: string): string {
    return displayPracticeChar(key);
  }

  hasData(keyId: string): boolean {
    const v = this.keyAgg().get(keyId);
    return Boolean(v && (v.correct || v.errors || v.corrected || v.keystrokes));
  }

  isWorst(keyId: string): boolean {
    // Resalta teclas físicas ligadas a los peores caracteres del ranking compartido.
    return this.worstKeys().some((w) => {
      if (w.key === keyId) {
        return true;
      }
      if (isShiftKey(w.key) && (keyId === SHIFT_LEFT || keyId === SHIFT_RIGHT)) {
        return true;
      }
      return physicalKeysForChar(w.key).includes(keyId);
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

  keyColor(keyId: string): string {
    const v = this.keyAgg().get(keyId);
    if (!v || !(v.correct || v.errors || v.corrected)) {
      return '#eef2f6';
    }
    const acc = this.accuracyRealOf(v);
    if (acc >= 95) {
      return 'rgba(39, 103, 76, 0.36)';
    }
    if (acc >= 85) {
      return 'rgba(39, 103, 76, 0.22)';
    }
    if (acc >= 70) {
      return 'rgba(122, 107, 40, 0.24)';
    }
    return 'rgba(138, 81, 73, 0.26)';
  }

  hoverKey(key: KeyDef): void {
    if (key.decorative) {
      this.hover.set({
        label: key.label || key.id,
        wpm: null,
        accuracyReal: null,
        errors: 0,
        samples: 0,
      });
      return;
    }
    const v = this.keyAgg().get(key.id);
    const caption = key.shiftLabel
      ? `${key.label} ${key.shiftLabel}`
      : key.label;
    if (!v || !(v.correct || v.errors || v.corrected || v.keystrokes)) {
      this.hover.set({
        label: caption,
        wpm: null,
        accuracyReal: null,
        errors: 0,
        samples: 0,
      });
      return;
    }
    const wpm =
      v.timeMs > 0 && v.keystrokes > 0
        ? Math.round((v.keystrokes / 5 / (v.timeMs / 60000)) * 10) / 10
        : null;
    this.hover.set({
      label: caption,
      wpm,
      accuracyReal: this.accuracyRealOf(v),
      errors: Math.round(v.errors * 10) / 10,
      samples: Math.round(v.correct + v.errors + v.corrected),
    });
  }

  realOf(session: PracticeSession): number {
    return session.accuracyReal ?? session.accuracy ?? 0;
  }

  finalOf(session: PracticeSession): number {
    return session.accuracyFinal ?? session.accuracy ?? 0;
  }

  fmtVal(v: number | null): string {
    return v == null ? '—' : String(v);
  }

  fmtPct(v: number | null): string {
    return v == null ? '—' : `${v}%`;
  }

  fmtPctChange(v: number | null): string {
    if (v == null) {
      return 'sin base';
    }
    if (v === 0) {
      return '0%';
    }
    const sign = v > 0 ? '+' : '';
    return `${sign}${v}%`;
  }

  fmtAbsDelta(v: number | null, suffix = ''): string {
    if (v == null) {
      return '';
    }
    if (v === 0) {
      return `(=)`;
    }
    const sign = v > 0 ? '+' : '';
    return `(${sign}${v}${suffix})`;
  }

  isUp(v: number | null): boolean {
    return v != null && v > 0;
  }

  isDown(v: number | null): boolean {
    return v != null && v < 0;
  }

  logout(): void {
    this.profile.clearActiveProfile();
    this.stats.clear();
    void this.router.navigateByUrl('/');
  }

  private weightedSessionAvg(pick: (s: PracticeSession) => number): number {
    const list = this.sessions();
    if (!list.length) {
      return 0;
    }
    const now = new Date();
    let sum = 0;
    let weightSum = 0;
    for (const s of list) {
      const w = sessionWeight(s.finishedAt, now);
      if (w <= 0) {
        continue;
      }
      sum += pick(s) * w;
      weightSum += w;
    }
    if (weightSum <= 0) {
      return 0;
    }
    return Math.round((sum / weightSum) * 10) / 10;
  }

  private accuracyRealOf(v: KeyAgg | KeyStats): number {
    const hits = v.correct ?? 0;
    const misses = v.errors ?? 0;
    const total = hits + misses;
    if (!total) {
      return 100;
    }
    return Math.round((hits / total) * 1000) / 10;
  }

  private renderCharts(): void {
    const daily = buildDailySeries(this.sessions());
    if (!daily.length || !this.wpmCanvas || !this.accCanvas) {
      return;
    }

    const labels = daily.map((d) => d.label);

    this.wpmChart?.destroy();
    this.accChart?.destroy();

    this.wpmChart = new Chart(this.wpmCanvas.nativeElement, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'PPM (media diaria)',
            data: daily.map((d) => d.wpm),
            borderColor: '#0f6265',
            backgroundColor: 'rgba(15, 98, 101, 0.12)',
            tension: 0.2,
            pointRadius: 3,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false } },
        scales: {
          x: {
            ticks: {
              color: '#66717c',
              maxRotation: 0,
              autoSkip: true,
              maxTicksLimit: 12,
            },
            grid: { color: 'rgba(22,29,36,0.06)' },
          },
          y: {
            beginAtZero: true,
            min: 0,
            ticks: { color: '#66717c' },
            grid: { color: 'rgba(22,29,36,0.06)' },
          },
        },
      },
    });

    this.accChart = new Chart(this.accCanvas.nativeElement, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'Acierto real %',
            data: daily.map((d) => d.accuracyReal),
            borderColor: '#0f6265',
            backgroundColor: 'rgba(15, 98, 101, 0.1)',
            tension: 0.2,
            pointRadius: 3,
            borderWidth: 2,
          },
          {
            label: 'Acierto %',
            data: daily.map((d) => d.accuracyFinal),
            borderColor: '#2a6b4f',
            backgroundColor: 'rgba(42, 107, 79, 0.08)',
            tension: 0.2,
            pointRadius: 3,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        plugins: { legend: { labels: { color: '#66717c' } } },
        scales: {
          x: {
            ticks: {
              color: '#66717c',
              maxRotation: 0,
              autoSkip: true,
              maxTicksLimit: 12,
            },
            grid: { color: 'rgba(22,29,36,0.06)' },
          },
          y: {
            beginAtZero: true,
            min: 0,
            max: 100,
            ticks: { color: '#66717c' },
            grid: { color: 'rgba(22,29,36,0.06)' },
          },
        },
      },
    });
  }
}
