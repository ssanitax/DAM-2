import { PracticeSession, Profile } from './models';

export interface CondeDosApi {
  isElectron: true;
  listProfiles(): Promise<Profile[]>;
  saveProfiles(profiles: Profile[]): Promise<boolean>;
  listSessions(profileId: string): Promise<PracticeSession[]>;
  addSession(profileId: string, session: PracticeSession): Promise<boolean>;
  saveSessions(
    profileId: string,
    sessions: PracticeSession[]
  ): Promise<boolean>;
  fetchFeed(feedUrl: string): Promise<string>;
  ollamaRequest(
    method: string,
    path: string,
    body?: unknown
  ): Promise<string>;
  ollamaEnsure?(): Promise<{
    ok: boolean;
    started: boolean;
    detail: string;
  }>;
  getKeyboardLayout?(): Promise<{
    klid: string | null;
    layoutId: 'es-ES' | 'es-LATAM';
    supported: boolean;
    label: string;
    detail: string;
  }>;
}

declare global {
  interface Window {
    condeDos?: CondeDosApi;
  }
}

export {};
