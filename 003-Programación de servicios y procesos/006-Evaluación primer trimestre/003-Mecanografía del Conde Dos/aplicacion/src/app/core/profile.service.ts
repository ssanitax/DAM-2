import { Injectable, computed, inject, signal } from '@angular/core';
import { KeyboardService } from '../keyboard/keyboard.service';
import {
  KeyboardLayoutPreference,
  Profile,
  ProfileSettings,
} from './models';
import { StorageService } from './storage.service';

const DEFAULT_SETTINGS: ProfileSettings = {
  showKeyboard: true,
  showFingers: true,
  textFontSize: 20,
  ollamaModel: 'gemma3',
  keyboardLayout: 'auto',
};

function normalizeKeyboardLayout(
  value: unknown
): KeyboardLayoutPreference {
  if (value === 'es-ES' || value === 'es-LATAM' || value === 'auto') {
    return value;
  }
  return DEFAULT_SETTINGS.keyboardLayout;
}

function normalizeSettings(settings?: Partial<ProfileSettings>): ProfileSettings {
  const size = Number(settings?.textFontSize);
  const model = (settings?.ollamaModel ?? DEFAULT_SETTINGS.ollamaModel)
    .trim()
    .slice(0, 120);
  return {
    showKeyboard: settings?.showKeyboard ?? DEFAULT_SETTINGS.showKeyboard,
    showFingers: settings?.showFingers ?? DEFAULT_SETTINGS.showFingers,
    textFontSize:
      Number.isFinite(size) && size >= 10 && size <= 36
        ? Math.round(size)
        : DEFAULT_SETTINGS.textFontSize,
    ollamaModel: model || DEFAULT_SETTINGS.ollamaModel,
    keyboardLayout: normalizeKeyboardLayout(settings?.keyboardLayout),
  };
}

@Injectable({ providedIn: 'root' })
export class ProfileService {
  private readonly profilesSignal = signal<Profile[]>([]);
  private readonly activeIdSignal = signal<string | null>(null);
  private loaded = false;

  readonly profiles = this.profilesSignal.asReadonly();
  readonly activeProfileId = this.activeIdSignal.asReadonly();
  readonly activeProfile = computed(() => {
    const id = this.activeIdSignal();
    return this.profilesSignal().find((p) => p.id === id) ?? null;
  });

  private readonly storage = inject(StorageService);
  private readonly keyboard = inject(KeyboardService);

  async ensureLoaded(): Promise<void> {
    if (this.loaded) {
      const active = this.activeProfile();
      await this.keyboard.ensureReady(
        active?.settings.keyboardLayout ?? 'auto'
      );
      return;
    }
    const migrateFont = !localStorage.getItem('conde-dos-font-20');
    const profiles = (await this.storage.listProfiles()).map((p) => {
      const settings = normalizeSettings(p.settings);
      // Una sola vez: defaults antiguos (12 / 18) pasan a 20.
      if (
        migrateFont &&
        (settings.textFontSize === 12 || settings.textFontSize === 18)
      ) {
        settings.textFontSize = DEFAULT_SETTINGS.textFontSize;
      }
      return { ...p, settings };
    });
    this.profilesSignal.set(profiles);
    await this.storage.saveProfiles(profiles);
    if (migrateFont) {
      localStorage.setItem('conde-dos-font-20', '1');
    }
    const saved = localStorage.getItem('conde-dos-active-profile');
    if (saved && profiles.some((p) => p.id === saved)) {
      this.activeIdSignal.set(saved);
    }
    this.loaded = true;
    const active = this.activeProfile();
    await this.keyboard.ensureReady(
      active?.settings.keyboardLayout ?? 'auto'
    );
  }

  async createProfile(name: string): Promise<Profile> {
    await this.ensureLoaded();
    const profile: Profile = {
      id: crypto.randomUUID(),
      name: name.trim(),
      createdAt: new Date().toISOString(),
      settings: normalizeSettings(DEFAULT_SETTINGS),
    };
    const next = [...this.profilesSignal(), profile];
    this.profilesSignal.set(next);
    await this.storage.saveProfiles(next);
    this.selectProfile(profile.id);
    return profile;
  }

  selectProfile(id: string): void {
    this.activeIdSignal.set(id);
    localStorage.setItem('conde-dos-active-profile', id);
    const p = this.profilesSignal().find((x) => x.id === id);
    void this.keyboard.ensureReady(p?.settings.keyboardLayout ?? 'auto');
  }

  clearActiveProfile(): void {
    this.activeIdSignal.set(null);
    localStorage.removeItem('conde-dos-active-profile');
  }

  async updateSettings(partial: Partial<ProfileSettings>): Promise<void> {
    const active = this.activeProfile();
    if (!active) {
      return;
    }
    const updated: Profile = {
      ...active,
      settings: normalizeSettings({ ...active.settings, ...partial }),
    };
    const next = this.profilesSignal().map((p) =>
      p.id === updated.id ? updated : p
    );
    this.profilesSignal.set(next);
    await this.storage.saveProfiles(next);
    if (partial.keyboardLayout !== undefined) {
      await this.keyboard.applyPreference(updated.settings.keyboardLayout);
    }
  }

  async deleteProfile(id: string): Promise<void> {
    const next = this.profilesSignal().filter((p) => p.id !== id);
    this.profilesSignal.set(next);
    await this.storage.saveProfiles(next);
    if (this.activeIdSignal() === id) {
      this.clearActiveProfile();
    }
  }
}
