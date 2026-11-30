import { Injectable } from '@angular/core';
import { PracticeSession, Profile } from './models';
import './electron.types';

const PROFILES_KEY = 'conde-dos-profiles';
const sessionsKey = (profileId: string) => `conde-dos-sessions-${profileId}`;

@Injectable({ providedIn: 'root' })
export class StorageService {
  private get api() {
    return typeof window !== 'undefined' ? window.condeDos : undefined;
  }

  get isElectron(): boolean {
    return Boolean(this.api?.isElectron);
  }

  async listProfiles(): Promise<Profile[]> {
    if (this.api) {
      return this.api.listProfiles();
    }
    const raw = localStorage.getItem(PROFILES_KEY);
    return raw ? (JSON.parse(raw) as Profile[]) : [];
  }

  async saveProfiles(profiles: Profile[]): Promise<void> {
    if (this.api) {
      await this.api.saveProfiles(profiles);
      return;
    }
    localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
  }

  async listSessions(profileId: string): Promise<PracticeSession[]> {
    if (this.api) {
      return this.api.listSessions(profileId);
    }
    const raw = localStorage.getItem(sessionsKey(profileId));
    return raw ? (JSON.parse(raw) as PracticeSession[]) : [];
  }

  async addSession(profileId: string, session: PracticeSession): Promise<void> {
    if (this.api) {
      await this.api.addSession(profileId, session);
      return;
    }
    const list = await this.listSessions(profileId);
    list.unshift(session);
    localStorage.setItem(
      sessionsKey(profileId),
      JSON.stringify(list.slice(0, 500))
    );
  }

  async saveSessions(
    profileId: string,
    sessions: PracticeSession[]
  ): Promise<void> {
    const trimmed = sessions.slice(0, 500);
    if (this.api?.saveSessions) {
      await this.api.saveSessions(profileId, trimmed);
      return;
    }
    localStorage.setItem(sessionsKey(profileId), JSON.stringify(trimmed));
  }

  async fetchFeed(feedUrl: string): Promise<string> {
    if (this.api) {
      return this.api.fetchFeed(feedUrl);
    }
    const res = await fetch(feedUrl);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return res.text();
  }

  async ensureOllama(): Promise<{
    ok: boolean;
    started: boolean;
    detail: string;
  }> {
    if (this.api?.ollamaEnsure) {
      return this.api.ollamaEnsure();
    }
    // En navegador puro no podemos arrancar procesos; solo comprobamos.
    try {
      const res = await fetch('http://127.0.0.1:11434/api/tags', {
        method: 'GET',
        headers: { Accept: 'application/json' },
      });
      return {
        ok: res.ok,
        started: false,
        detail: res.ok
          ? 'Ollama responde.'
          : 'Ollama no responde en el puerto 11434.',
      };
    } catch {
      return {
        ok: false,
        started: false,
        detail:
          'Ollama no está en marcha. En Electron la app intenta arrancarlo sola.',
      };
    }
  }

  async getKeyboardLayout(): Promise<{
    klid: string | null;
    layoutId: 'es-ES' | 'es-LATAM';
    supported: boolean;
    label: string;
    detail: string;
  } | null> {
    if (this.api?.getKeyboardLayout) {
      return this.api.getKeyboardLayout();
    }
    return null;
  }

  async ollamaRequest(
    method: string,
    path: string,
    body?: unknown
  ): Promise<string> {
    if (this.api?.ollamaRequest) {
      return this.api.ollamaRequest(method, path, body);
    }
    const res = await fetch(`http://127.0.0.1:11434${path}`, {
      method,
      headers:
        body !== undefined
          ? { 'Content-Type': 'application/json', Accept: 'application/json' }
          : { Accept: 'application/json' },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
    const text = await res.text();
    if (!res.ok) {
      throw new Error(`Ollama HTTP ${res.status}: ${text.slice(0, 200)}`);
    }
    return text;
  }
}
