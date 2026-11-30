import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { KeyboardLayoutPreference } from '../core/models';
import { ProfileService } from '../core/profile.service';
import { KeyboardService } from '../keyboard/keyboard.service';
import {
  DEFAULT_OLLAMA_MODEL,
  OllamaModelInfo,
  OllamaService,
} from '../mejora/ollama.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    @if (profile.activeProfile(); as p) {
      <section class="wrap">
        <header class="bar">
          <div>
            <p class="mark">Ajustes</p>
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

        <div class="body">
          <div class="grid">
            <div class="panel">
              <h2>Texto de práctica</h2>
              <label for="fontSize">Tamaño · {{ fontSize }} px</label>
              <input
                id="fontSize"
                type="range"
                min="10"
                max="28"
                step="1"
                [(ngModel)]="fontSize"
                (ngModelChange)="onFontSize($event)"
              />
              <p class="preview" [style.fontSize.px]="fontSize">
                El conde dos escribe con los dedos bien puestos.
              </p>
              @if (saved()) {
                <p class="ok">Guardado</p>
              }
            </div>

            <div class="panel">
              <h2>Durante la práctica</h2>
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="p.settings.showKeyboard"
                  (change)="toggle('showKeyboard', $event)"
                />
                Mostrar teclado
              </label>
              <label class="check">
                <input
                  type="checkbox"
                  [checked]="p.settings.showFingers"
                  (change)="toggle('showFingers', $event)"
                />
                Mostrar guía de dedos
              </label>

              <h2 class="sub">Teclado</h2>
              <label for="kbLayout">Distribución</label>
              <select
                id="kbLayout"
                [ngModel]="p.settings.keyboardLayout || 'auto'"
                (ngModelChange)="onKeyboardLayout($event)"
              >
                <option value="auto">Automática (sistema)</option>
                @for (opt of keyboard.options; track opt.id) {
                  <option [value]="opt.id">{{ opt.label }}</option>
                }
              </select>
              <p class="kb-status">
                Activo: <strong>{{ keyboard.activeLabel() }}</strong>
                @if (keyboard.detected(); as d) {
                  <span class="kb-det"> · {{ d.detail }}</span>
                }
              </p>
              @if (keyboard.warning(); as warn) {
                <p class="kb-warn">{{ warn }}</p>
              }
              <button type="button" class="ghost" (click)="refreshKeyboard()">
                Volver a detectar
              </button>
            </div>
          </div>

          <div class="panel ollama-panel">
            <h2>MejorIA · Ollama</h2>
            <p class="danger-hint">
              Elige qué modelo instalado en tu PC usará MejorIA para generar textos.
              Hace falta tener <strong>Ollama</strong> instalado; al abrir la app
              se intenta arrancar solo si no estaba en marcha.
            </p>
            @if (!ollamaOk()) {
              <p class="ollama-status bad">{{ ollamaDetail() }}</p>
            } @else if (!ollamaModels().length) {
              <p class="ollama-status bad">
                No hay modelos instalados. En una terminal:
                <code>ollama pull {{ defaultModel }}</code>
              </p>
            } @else {
              <label for="ollamaModel">Modelo</label>
              <select
                id="ollamaModel"
                [ngModel]="p.settings.ollamaModel || defaultModel"
                (ngModelChange)="onOllamaModel($event)"
              >
                @for (m of ollamaModels(); track m.name) {
                  <option [value]="m.name">{{ m.name }}</option>
                }
              </select>
              <p class="ollama-status">{{ ollamaDetail() }}</p>
              <button type="button" class="ghost" (click)="refreshOllama()">
                Actualizar lista
              </button>
            }
          </div>

          <div class="panel danger-zone">
            <h2>Perfil</h2>
            <p class="danger-hint">
              Eliminar quita este perfil de la lista. No se puede deshacer desde la app.
            </p>
            <button type="button" class="ghost danger" (click)="removeProfile()">
              Eliminar perfil «{{ p.name }}»
            </button>
          </div>
        </div>
      </section>
    }
  `,
  styles: [
    `
      :host {
        display: block;
        width: 100%;
        height: 100%;
      }
      .wrap {
        box-sizing: border-box;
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
        margin: 0.1rem 0 0;
        font-family: var(--font-display);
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
      .body {
        flex: 1;
        min-height: 0;
        width: 100%;
        overflow: auto;
        display: flex;
        flex-direction: column;
        gap: 1rem;
        padding-bottom: 0.5rem;
      }
      .grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1rem;
        width: 100%;
      }
      .panel {
        width: 100%;
        box-sizing: border-box;
        padding: 1rem 1.15rem 1.05rem;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        background: var(--surface-raised);
      }
      .ollama-panel {
        margin-top: 0;
      }
      .ollama-panel select {
        width: 100%;
        max-width: 28rem;
        box-sizing: border-box;
        padding: 0.55rem 0.7rem;
        border-radius: var(--radius);
        border: 1px solid var(--line);
        background: #fff;
        color: var(--ink);
        font: inherit;
      }
      .ollama-panel code {
        font-size: 0.85em;
      }
      .ollama-status {
        margin: 0.55rem 0 0.65rem;
        font-size: 0.88rem;
        color: var(--ok);
        font-weight: 700;
      }
      .ollama-status.bad {
        color: var(--danger);
      }
      .danger-zone {
        margin-top: auto;
      }
      .danger-hint {
        margin: 0 0 0.75rem;
        color: var(--muted);
        font-size: 0.88rem;
        line-height: 1.4;
      }
      .danger {
        color: var(--danger);
        border-color: color-mix(in srgb, var(--danger) 35%, var(--line));
      }
      .danger:hover {
        background: var(--danger-bg);
      }
      h2 {
        margin: 0 0 0.7rem;
        font-family: var(--font-display);
        font-size: 1.2rem;
        font-weight: 600;
      }
      label {
        display: block;
        color: var(--muted);
        margin-bottom: 0.45rem;
        font-size: 0.9rem;
      }
      input[type='range'] {
        width: 100%;
        max-width: none;
        accent-color: var(--accent);
      }
      .preview {
        margin: 0.85rem 0 0;
        padding: 0.75rem 0 0;
        border-top: 1px dashed var(--line);
        line-height: 1.5;
        color: var(--ink);
      }
      .check {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.55rem;
        color: var(--ink);
        cursor: pointer;
      }
      h2.sub {
        margin-top: 1rem;
        font-size: 1.05rem;
      }
      .panel select {
        width: 100%;
        box-sizing: border-box;
        padding: 0.55rem 0.7rem;
        border-radius: var(--radius);
        border: 1px solid var(--line);
        background: #fff;
        color: var(--ink);
        font: inherit;
      }
      .kb-status {
        margin: 0.55rem 0 0.45rem;
        font-size: 0.88rem;
        color: var(--muted);
        line-height: 1.4;
      }
      .kb-det {
        font-weight: 500;
      }
      .kb-warn {
        margin: 0 0 0.55rem;
        font-size: 0.88rem;
        color: var(--danger);
        line-height: 1.4;
      }
      .ghost {
        margin-top: 0.15rem;
      }
      .ok {
        color: var(--ok);
        margin: 0.55rem 0 0;
        font-size: 0.88rem;
        font-weight: 700;
      }
      @media (max-width: 720px) {
        .grid {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class SettingsComponent implements OnInit {
  fontSize = 20;
  readonly defaultModel = DEFAULT_OLLAMA_MODEL;
  readonly saved = signal(false);
  readonly ollamaOk = signal(false);
  readonly ollamaDetail = signal('Comprobando Ollama…');
  readonly ollamaModels = signal<OllamaModelInfo[]>([]);
  private saveTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(
    readonly profile: ProfileService,
    readonly keyboard: KeyboardService,
    private readonly ollama: OllamaService,
    private readonly router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    await this.profile.ensureLoaded();
    const p = this.profile.activeProfile();
    if (!p) {
      await this.router.navigateByUrl('/');
      return;
    }
    this.fontSize = p.settings.textFontSize ?? 20;
    await this.refreshOllama();
  }

  async onKeyboardLayout(value: string): Promise<void> {
    const pref = (
      value === 'es-ES' || value === 'es-LATAM' || value === 'auto'
        ? value
        : 'auto'
    ) as KeyboardLayoutPreference;
    await this.profile.updateSettings({ keyboardLayout: pref });
    this.flashSaved();
  }

  async refreshKeyboard(): Promise<void> {
    await this.keyboard.refreshDetection();
    this.flashSaved();
  }

  async onFontSize(value: number): Promise<void> {
    this.fontSize = Number(value);
    await this.profile.updateSettings({ textFontSize: this.fontSize });
    this.flashSaved();
  }

  async onOllamaModel(value: string): Promise<void> {
    const name = (value || DEFAULT_OLLAMA_MODEL).trim();
    await this.profile.updateSettings({ ollamaModel: name });
    this.flashSaved();
    await this.refreshOllama();
  }

  async refreshOllama(): Promise<void> {
    const p = this.profile.activeProfile();
    const preferred = p?.settings.ollamaModel || DEFAULT_OLLAMA_MODEL;
    const status = await this.ollama.isAvailable(preferred);
    this.ollamaOk.set(status.ok);
    this.ollamaModels.set(status.models);
    this.ollamaDetail.set(status.detail);
    if (
      status.ok &&
      status.models.length &&
      !status.hasModel &&
      status.models[0]
    ) {
      // Si el guardado no está instalado, no forzamos cambio; el usuario elige.
    }
  }

  async toggle(
    key: 'showKeyboard' | 'showFingers',
    event: Event
  ): Promise<void> {
    const checked = (event.target as HTMLInputElement).checked;
    await this.profile.updateSettings({ [key]: checked });
    this.flashSaved();
  }

  logout(): void {
    this.profile.clearActiveProfile();
    void this.router.navigateByUrl('/');
  }

  async removeProfile(): Promise<void> {
    const p = this.profile.activeProfile();
    if (!p) {
      return;
    }
    if (
      !confirm(
        `¿Eliminar el perfil «${p.name}»? Esta acción no se puede deshacer desde la app.`
      )
    ) {
      return;
    }
    await this.profile.deleteProfile(p.id);
    await this.router.navigateByUrl('/');
  }

  private flashSaved(): void {
    this.saved.set(true);
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
    }
    this.saveTimer = setTimeout(() => this.saved.set(false), 1200);
  }
}
