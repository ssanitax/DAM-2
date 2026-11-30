import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ProfileService } from '../core/profile.service';

@Component({
  selector: 'app-profiles',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="stage">
      <header class="brand">
        <p class="mark">Con dedos</p>
        <h1>
          <span class="line">Mecanografía</span>
          <span class="line accent">del Conde Dos</span>
        </h1>
        <p class="lede">Práctica local en teclado español. Elige un perfil o crea el tuyo.</p>
      </header>

      <div class="create">
        <label for="name">Nuevo perfil</label>
        <div class="row">
          <input
            id="name"
            [(ngModel)]="newName"
            maxlength="40"
            placeholder="Nombre"
            (keyup.enter)="create()"
          />
          <button type="button" class="primary" (click)="create()" [disabled]="!newName.trim()">
            Crear
          </button>
        </div>
        @if (error()) {
          <p class="error">{{ error() }}</p>
        }
      </div>

      <ul class="list">
        @for (p of profiles.profiles(); track p.id) {
          <li>
            <button type="button" class="profile" (click)="enter(p.id)">
              <span class="name">{{ p.name }}</span>
              <span class="meta">{{ p.createdAt | date: 'd MMM y' }}</span>
              <span class="arrow" aria-hidden="true">Entrar →</span>
            </button>
          </li>
        } @empty {
          <li class="empty">Todavía no hay perfiles en este equipo.</li>
        }
      </ul>
    </section>
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
      }
      .stage {
        height: 100%;
        width: var(--page-max);
        max-width: 100%;
        margin: 0 auto;
        padding: clamp(1.25rem, 5vh, 3rem) var(--page-pad-x) 1rem;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        animation: rise-in 0.55s var(--ease) both;
      }
      .brand {
        flex: 0 0 auto;
        margin-bottom: clamp(1.25rem, 4vh, 2.25rem);
      }
      .mark {
        margin: 0 0 0.65rem;
        font-size: 0.75rem;
        letter-spacing: 0.18em;
        text-transform: uppercase;
        color: var(--accent);
        font-weight: 700;
      }
      h1 {
        margin: 0;
        font-family: var(--font-display);
        font-weight: 600;
        font-size: clamp(2.2rem, 6.5vw, 3.6rem);
        line-height: 0.95;
        letter-spacing: -0.02em;
        color: var(--ink);
      }
      h1 .line {
        display: block;
      }
      h1 .accent {
        color: var(--accent);
      }
      .lede {
        margin: 0.85rem 0 0;
        max-width: 28rem;
        color: var(--muted);
        font-size: 1rem;
        line-height: 1.45;
      }
      .create {
        flex: 0 0 auto;
        padding: 1rem 0 1.1rem;
        border-top: 1px solid var(--line);
        border-bottom: 1px solid var(--line);
      }
      label {
        display: block;
        margin-bottom: 0.45rem;
        font-size: 0.78rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--muted);
      }
      .row {
        display: flex;
        gap: 0.55rem;
      }
      input {
        flex: 1;
        padding: 0.65rem 0;
        border: none;
        border-bottom: 1px solid var(--line-strong);
        border-radius: 0;
        background: transparent;
        font-size: 1.05rem;
      }
      input:focus {
        outline: none;
        border-bottom-color: var(--accent);
      }
      input:focus-visible {
        outline: none;
      }
      .list {
        list-style: none;
        padding: 0;
        margin: 0.85rem 0 0;
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.85rem;
        align-content: start;
        flex: 1;
        min-height: 0;
        overflow-y: auto;
      }
      li {
        animation: rise-in 0.45s var(--ease) both;
        min-width: 0;
      }
      li:nth-child(1) {
        animation-delay: 0.05s;
      }
      li:nth-child(2) {
        animation-delay: 0.1s;
      }
      li:nth-child(3) {
        animation-delay: 0.15s;
      }
      .profile {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        align-items: flex-start;
        text-align: left;
        padding: 1rem 1.05rem;
        border: 1px solid var(--line);
        border-radius: var(--radius);
        background: var(--surface-raised);
        color: inherit;
        cursor: pointer;
        transition: border-color 0.18s var(--ease), background 0.18s var(--ease);
      }
      .profile:hover {
        border-color: var(--accent-soft);
        background: #fff;
      }
      .profile:hover .name {
        color: var(--accent);
      }
      .profile:hover .arrow {
        color: var(--accent);
      }
      .name {
        font-family: var(--font-display);
        font-size: 1.25rem;
        font-weight: 600;
        transition: color 0.18s var(--ease);
        word-break: break-word;
      }
      .meta {
        color: var(--muted);
        font-size: 0.85rem;
      }
      .arrow {
        margin-top: auto;
        padding-top: 0.55rem;
        color: var(--muted);
        font-size: 0.82rem;
        font-weight: 600;
        transition: color 0.18s var(--ease);
      }
      .empty {
        grid-column: 1 / -1;
        color: var(--muted);
        padding: 1.25rem 0;
      }
      .error {
        margin: 0.65rem 0 0;
        color: var(--danger);
        font-size: 0.92rem;
      }
      @media (max-width: 900px) {
        .list {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (max-width: 560px) {
        .list {
          grid-template-columns: 1fr;
        }
      }
    `,
  ],
})
export class ProfilesComponent implements OnInit {
  newName = '';
  readonly error = signal('');

  constructor(
    readonly profiles: ProfileService,
    private readonly router: Router
  ) {}

  async ngOnInit(): Promise<void> {
    await this.profiles.ensureLoaded();
  }

  async create(): Promise<void> {
    this.error.set('');
    if (!this.newName.trim()) {
      return;
    }
    try {
      await this.profiles.createProfile(this.newName);
      this.newName = '';
      await this.router.navigateByUrl('/zona-libre');
    } catch {
      this.error.set('No se pudo crear el perfil.');
    }
  }

  async enter(id: string): Promise<void> {
    this.profiles.selectProfile(id);
    await this.router.navigateByUrl('/zona-libre');
  }
}
