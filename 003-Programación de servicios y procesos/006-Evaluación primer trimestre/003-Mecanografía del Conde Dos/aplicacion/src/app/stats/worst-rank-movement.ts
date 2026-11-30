export type RankMove = 'up' | 'down' | 'same' | 'new';

export interface WorstRankSnapshot {
  /** Id de la sesión más reciente con la que se calculó este ranking. */
  basedOnSessionId: string | null;
  /** Orden (peor → menos mala). */
  keys: string[];
  /** Movimiento respecto al ranking anterior. */
  moves: Record<string, RankMove>;
}

/** Ranking compartido (Estadísticas + Mejora): mismos caracteres de todas las sesiones. */
export type WorstRankScope = 'peores';

const storageKey = (profileId: string, scope: WorstRankScope) =>
  `conde-dos-worst-rank-v2-${scope}-${profileId}`;

export function loadWorstRankSnapshot(
  profileId: string,
  scope: WorstRankScope = 'peores'
): WorstRankSnapshot | null {
  try {
    const raw = localStorage.getItem(storageKey(profileId, scope));
    if (!raw) {
      return null;
    }
    return JSON.parse(raw) as WorstRankSnapshot;
  } catch {
    return null;
  }
}

export function saveWorstRankSnapshot(
  profileId: string,
  snapshot: WorstRankSnapshot,
  scope: WorstRankScope = 'peores'
): void {
  localStorage.setItem(storageKey(profileId, scope), JSON.stringify(snapshot));
}

/**
 * Posición en el ranking de peores (lista: #1 = peor arriba):
 * - up = subió hacia el #1 (empeoró) → flecha ↑
 * - down = bajó en la lista (mejoró) → flecha ↓
 * - same = misma posición
 * - new = entra nueva en el top
 */
export function diffWorstRanks(
  previousKeys: string[],
  currentKeys: string[]
): Record<string, RankMove> {
  const moves: Record<string, RankMove> = {};
  currentKeys.forEach((key, index) => {
    const prev = previousKeys.indexOf(key);
    if (prev < 0) {
      moves[key] = previousKeys.length ? 'new' : 'same';
    } else if (prev === index) {
      moves[key] = 'same';
    } else if (index < prev) {
      // Más arriba en la lista de peores
      moves[key] = 'up';
    } else {
      // Más abajo = menos mala
      moves[key] = 'down';
    }
    // El nº 1 solo puede ser =, ↑ o nueva: nunca ↓ (no hay nada “más bajo” que el primero).
    if (index === 0 && moves[key] === 'down') {
      moves[key] = 'same';
    }
  });
  return moves;
}

/**
 * Actualiza el snapshot al haber una sesión nueva y devuelve los movimientos
 * a mostrar (se mantienen hasta la siguiente sesión).
 */
export function syncWorstRankMovement(
  profileId: string,
  currentKeys: string[],
  latestSessionId: string | null,
  scope: WorstRankScope = 'peores'
): Record<string, RankMove> {
  const stored = loadWorstRankSnapshot(profileId, scope);

  if (!stored) {
    const moves = Object.fromEntries(
      currentKeys.map((k) => [k, 'same' as RankMove])
    );
    saveWorstRankSnapshot(
      profileId,
      {
        basedOnSessionId: latestSessionId,
        keys: currentKeys,
        moves,
      },
      scope
    );
    return moves;
  }

  if (stored.basedOnSessionId === latestSessionId) {
    if (arraysEqual(stored.keys, currentKeys)) {
      return stored.moves;
    }
    const moves = diffWorstRanks(stored.keys, currentKeys);
    saveWorstRankSnapshot(
      profileId,
      {
        basedOnSessionId: latestSessionId,
        keys: currentKeys,
        moves,
      },
      scope
    );
    return moves;
  }

  const moves = diffWorstRanks(stored.keys, currentKeys);
  saveWorstRankSnapshot(
    profileId,
    {
      basedOnSessionId: latestSessionId,
      keys: currentKeys,
      moves,
    },
    scope
  );
  return moves;
}

function arraysEqual(a: string[], b: string[]): boolean {
  if (a.length !== b.length) {
    return false;
  }
  return a.every((v, i) => v === b[i]);
}
