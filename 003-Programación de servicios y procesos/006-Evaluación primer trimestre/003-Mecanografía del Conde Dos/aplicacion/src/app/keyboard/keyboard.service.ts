import { Injectable, computed, signal } from '@angular/core';
import { StorageService } from '../core/storage.service';
import { setActiveLayout } from './layout-runtime';
import {
  DEFAULT_LAYOUT_ID,
  getLayout,
  layoutOptions,
} from './layouts/registry';
import {
  KeyboardLayoutId,
  KeyboardLayoutPreference,
  SystemKeyboardDetection,
} from './layouts/types';

@Injectable({ providedIn: 'root' })
export class KeyboardService {
  private readonly detectedSignal = signal<SystemKeyboardDetection | null>(
    null
  );
  private readonly preferenceSignal = signal<KeyboardLayoutPreference>('auto');
  private readonly activeIdSignal = signal<KeyboardLayoutId>(DEFAULT_LAYOUT_ID);
  private detectionPromise: Promise<void> | null = null;

  readonly detected = this.detectedSignal.asReadonly();
  readonly preference = this.preferenceSignal.asReadonly();
  readonly activeId = this.activeIdSignal.asReadonly();
  readonly options = layoutOptions();

  readonly activeLayout = computed(() => getLayout(this.activeIdSignal()));
  readonly rows = computed(() => this.activeLayout().rows);
  readonly activeLabel = computed(() => this.activeLayout().label);

  readonly warning = computed(() => {
    const det = this.detectedSignal();
    const pref = this.preferenceSignal();
    if (pref !== 'auto') {
      return null;
    }
    if (det && !det.supported) {
      return det.detail;
    }
    return null;
  });

  constructor(private readonly storage: StorageService) {
    setActiveLayout(DEFAULT_LAYOUT_ID);
  }

  /** Detecta el teclado del SO (una vez) y aplica la preferencia actual. */
  async ensureReady(
    preference: KeyboardLayoutPreference = 'auto'
  ): Promise<void> {
    this.preferenceSignal.set(preference);
    await this.ensureDetection();
    this.resolveActive();
  }

  /** Cambia preferencia (auto / layout fijo) y recalcula el activo. */
  async applyPreference(preference: KeyboardLayoutPreference): Promise<void> {
    this.preferenceSignal.set(preference);
    await this.ensureDetection();
    this.resolveActive();
  }

  async refreshDetection(): Promise<SystemKeyboardDetection> {
    this.detectionPromise = null;
    await this.ensureDetection();
    this.resolveActive();
    return (
      this.detectedSignal() ?? {
        klid: null,
        layoutId: DEFAULT_LAYOUT_ID,
        supported: true,
        label: getLayout(DEFAULT_LAYOUT_ID).label,
        detail: 'Sin detección.',
      }
    );
  }

  private async ensureDetection(): Promise<void> {
    if (this.detectionPromise) {
      await this.detectionPromise;
      return;
    }
    this.detectionPromise = this.detectOnce();
    await this.detectionPromise;
  }

  private async detectOnce(): Promise<void> {
    const api = typeof window !== 'undefined' ? window.condeDos : undefined;
    if (api?.getKeyboardLayout) {
      try {
        const result = await api.getKeyboardLayout();
        this.detectedSignal.set(result);
        return;
      } catch {
        // fallback abajo
      }
    }
    // Navegador / sin IPC: asumir ES España.
    this.detectedSignal.set({
      klid: null,
      layoutId: DEFAULT_LAYOUT_ID,
      supported: true,
      label: getLayout(DEFAULT_LAYOUT_ID).label,
      detail: this.storage.isElectron
        ? 'No se pudo consultar el teclado del sistema.'
        : 'Modo navegador: se usa Español (España). En Electron se detecta el teclado de Windows.',
    });
  }

  private resolveActive(): void {
    const pref = this.preferenceSignal();
    const det = this.detectedSignal();
    let id: KeyboardLayoutId = DEFAULT_LAYOUT_ID;
    if (pref === 'auto') {
      id = det?.layoutId ?? DEFAULT_LAYOUT_ID;
    } else {
      id = pref;
    }
    this.activeIdSignal.set(id);
    setActiveLayout(id);
  }
}
