import { Injectable, signal } from '@angular/core';
import { PracticeSession } from '../core/models';
import { StorageService } from '../core/storage.service';
import {
  scrubTypographyFromRankSnapshots,
  scrubTypographyFromSessions,
} from './scrub-typography';

@Injectable({ providedIn: 'root' })
export class StatsService {
  private readonly sessionsSignal = signal<PracticeSession[]>([]);
  readonly sessions = this.sessionsSignal.asReadonly();

  constructor(private readonly storage: StorageService) {}

  async load(profileId: string): Promise<void> {
    const sessions = await this.storage.listSessions(profileId);
    const { sessions: cleaned, changed } =
      scrubTypographyFromSessions(sessions);
    if (changed) {
      await this.storage.saveSessions(profileId, cleaned);
    }
    scrubTypographyFromRankSnapshots(profileId);
    this.sessionsSignal.set(cleaned);
  }

  async saveSession(session: PracticeSession): Promise<void> {
    await this.storage.addSession(session.profileId, session);
    this.sessionsSignal.update((list) => [session, ...list]);
  }

  clear(): void {
    this.sessionsSignal.set([]);
  }
}
