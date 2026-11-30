import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnChanges,
  OnDestroy,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chart, registerables } from 'chart.js';
import { PracticeKeySpeedSample } from './typing-engine.service';

Chart.register(...registerables);

/** Omite las primeras letras (pico irreal) y reduce si hay demasiados puntos. */
function prepareSeries(
  samples: PracticeKeySpeedSample[],
  maxPoints = 240,
  skipFirst = 14
): { labels: string[]; data: number[] } {
  // Empieza a mostrar desde la 15ª tecla acertada (índice 14).
  const usable = samples.slice(Math.max(0, skipFirst));
  if (!usable.length) {
    return { labels: [], data: [] };
  }

  const pick = (s: PracticeKeySpeedSample, absoluteIndex: number) => {
    const ch = s.char === ' ' ? '␣' : s.char;
    return {
      label: `${absoluteIndex + 1}:${ch}`,
      wpm: s.wpm,
    };
  };

  if (usable.length <= maxPoints) {
    return {
      labels: usable.map((s, i) => pick(s, i + skipFirst).label),
      data: usable.map((s) => s.wpm),
    };
  }

  const step = (usable.length - 1) / (maxPoints - 1);
  const labels: string[] = [];
  const data: number[] = [];
  for (let p = 0; p < maxPoints; p++) {
    const i = Math.min(usable.length - 1, Math.round(p * step));
    const point = pick(usable[i], i + skipFirst);
    labels.push(point.label);
    data.push(point.wpm);
  }
  return { labels, data };
}

@Component({
  selector: 'app-practice-speed-chart',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="wrap">
      <h3>Velocidad al escribir</h3>
      <p class="hint">
        PPM media acumulada desde la 15ª tecla · solo aciertos (si fallas,
        cuenta la 2ª pulsación).
      </p>
      @if (samples.length < 15) {
        <p class="empty">Hacen falta al menos 15 teclas acertadas.</p>
      } @else {
        <div class="canvas-box">
          <canvas #canvas></canvas>
        </div>
      }
    </div>
  `,
  styles: [
    `
      .wrap {
        margin: 0.55rem 0 0.85rem;
        padding: 0.7rem 0.8rem 0.55rem;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        background: color-mix(in srgb, var(--surface-raised) 88%, #dfe8ee);
      }
      h3 {
        margin: 0;
        font-size: 0.92rem;
        font-weight: 700;
        color: var(--ink);
      }
      .hint {
        margin: 0.25rem 0 0.55rem;
        font-size: 0.8rem;
        color: var(--muted);
        line-height: 1.35;
      }
      .empty {
        margin: 0;
        color: var(--muted);
        font-size: 0.88rem;
      }
      .canvas-box {
        height: 140px;
        position: relative;
      }
      canvas {
        width: 100% !important;
        height: 100% !important;
      }
    `,
  ],
})
export class PracticeSpeedChartComponent
  implements AfterViewInit, OnChanges, OnDestroy
{
  @Input() samples: PracticeKeySpeedSample[] = [];
  @ViewChild('canvas') canvasRef?: ElementRef<HTMLCanvasElement>;

  private chart?: Chart;

  ngAfterViewInit(): void {
    queueMicrotask(() => this.render());
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['samples']) {
      queueMicrotask(() => this.render());
    }
  }

  ngOnDestroy(): void {
    this.chart?.destroy();
  }

  private render(): void {
    if (this.samples.length < 15 || !this.canvasRef) {
      this.chart?.destroy();
      this.chart = undefined;
      return;
    }

    const { labels, data } = prepareSeries(this.samples);

    this.chart?.destroy();
    this.chart = new Chart(this.canvasRef.nativeElement, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: 'PPM',
            data,
            borderColor: '#0f6265',
            backgroundColor: 'rgba(15, 98, 101, 0.12)',
            tension: 0,
            pointRadius: 0,
            borderWidth: 2,
            fill: true,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (item) => `${item.parsed.y} PPM (media)`,
            },
          },
        },
        scales: {
          x: {
            ticks: {
              color: '#66717c',
              maxRotation: 0,
              autoSkip: true,
              maxTicksLimit: 8,
            },
            grid: { display: false },
          },
          y: {
            beginAtZero: true,
            suggestedMax: Math.max(80, ...data) * 1.08,
            ticks: { color: '#66717c' },
            grid: { color: 'rgba(22,29,36,0.06)' },
            title: {
              display: true,
              text: 'PPM',
              color: '#66717c',
            },
          },
        },
      },
    });
  }
}
