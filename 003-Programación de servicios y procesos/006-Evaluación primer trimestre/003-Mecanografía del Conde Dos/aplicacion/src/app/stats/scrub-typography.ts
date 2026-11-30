import { KeyStats, PracticeSession } from '../core/models';

const ELLIPSIS = '…';
/** Guiones tipográficos que no son la tecla `-` del teclado ES. */
const FANCY_DASHES = ['—', '–', '−', '‐', '‑', '‒'] as const;

function mergeKeyStats(into: KeyStats, from: KeyStats): KeyStats {
  return {
    correct: (into.correct ?? 0) + (from.correct ?? 0),
    errors: (into.errors ?? 0) + (from.errors ?? 0),
    corrected: (into.corrected ?? 0) + (from.corrected ?? 0),
    timeMs: (into.timeMs ?? 0) + (from.timeMs ?? 0),
    keystrokes: (into.keystrokes ?? 0) + (from.keystrokes ?? 0),
  };
}

function scrubSession(session: PracticeSession): {
  session: PracticeSession;
  changed: boolean;
} {
  let changed = false;
  const perKey = { ...(session.perKey ?? {}) };

  if (ELLIPSIS in perKey) {
    delete perKey[ELLIPSIS];
    changed = true;
  }

  for (const dash of FANCY_DASHES) {
    if (dash in perKey) {
      const stats = perKey[dash];
      delete perKey[dash];
      perKey['-'] = perKey['-']
        ? mergeKeyStats(perKey['-'], stats)
        : { ...stats };
      changed = true;
    }
  }

  const confusions = (session.confusions ?? [])
    .map((c) => {
      let expected = c.expected;
      let typed = c.typed;
      if (expected === ELLIPSIS || typed === ELLIPSIS) {
        changed = true;
        return null;
      }
      if (FANCY_DASHES.includes(expected as (typeof FANCY_DASHES)[number])) {
        expected = '-';
        changed = true;
      }
      if (FANCY_DASHES.includes(typed as (typeof FANCY_DASHES)[number])) {
        typed = '-';
        changed = true;
      }
      return { ...c, expected, typed };
    })
    .filter((c): c is NonNullable<typeof c> => c != null);

  if (!changed) {
    return { session, changed: false };
  }
  return {
    changed: true,
    session: {
      ...session,
      perKey,
      confusions,
    },
  };
}

/** Quita … y fusiona rayas tipográficas (– —) en el guion real `-`. */
export function scrubTypographyFromSessions(sessions: PracticeSession[]): {
  sessions: PracticeSession[];
  changed: boolean;
} {
  let changed = false;
  const next = sessions.map((s) => {
    const r = scrubSession(s);
    if (r.changed) {
      changed = true;
    }
    return r.session;
  });
  return { sessions: next, changed };
}

export function scrubTypographyFromRankSnapshots(profileId: string): void {
  const key = `conde-dos-worst-rank-v2-peores-${profileId}`;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return;
    }
    const data = JSON.parse(raw) as {
      keys?: string[];
      moves?: Record<string, string>;
      basedOnSessionId?: string | null;
    };
    const bad = new Set<string>([ELLIPSIS, ...FANCY_DASHES]);
    const hadBad = (data.keys ?? []).some((k) => bad.has(k));
    if (!hadBad && !(data.moves && [...bad].some((b) => b in (data.moves ?? {})))) {
      return;
    }
    let keys = (data.keys ?? []).filter((k) => !bad.has(k));
    if ((data.keys ?? []).some((k) => FANCY_DASHES.includes(k as (typeof FANCY_DASHES)[number]))) {
      if (!keys.includes('-')) {
        keys = [...keys, '-'];
      }
    }
    const moves = { ...(data.moves ?? {}) };
    for (const b of bad) {
      delete moves[b];
    }
    localStorage.setItem(
      key,
      JSON.stringify({
        basedOnSessionId: data.basedOnSessionId ?? null,
        keys,
        moves,
      })
    );
  } catch {
    // ignore
  }
}
