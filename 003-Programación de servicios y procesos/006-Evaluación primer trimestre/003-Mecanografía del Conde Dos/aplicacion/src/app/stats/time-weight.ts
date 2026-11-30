/**
 * Peso temporal de una sesión: más reciente = más influencia.
 * Semivida de ~2,5 semanas → al mes (~4 sem) queda ~1/3 del peso;
 * a los 2 meses, ~1/9. Así los fallos antiguos dejan de dominar.
 */
export const STATS_HALF_LIFE_WEEKS = 2.5;

export function weeksBetween(fromIso: string, to = new Date()): number {
  const from = new Date(fromIso).getTime();
  if (!Number.isFinite(from)) {
    return 52;
  }
  const ms = Math.max(0, to.getTime() - from);
  return ms / (7 * 24 * 60 * 60 * 1000);
}

/** Peso en (0, 1]: esta semana ≈ 1; disminuye a la mitad cada STATS_HALF_LIFE_WEEKS. */
export function sessionWeight(
  finishedAtIso: string,
  now = new Date(),
  halfLifeWeeks = STATS_HALF_LIFE_WEEKS
): number {
  const weeks = weeksBetween(finishedAtIso, now);
  const w = Math.pow(0.5, weeks / halfLifeWeeks);
  // Evitar pesos ridículamente pequeños que solo meten ruido.
  return w < 0.02 ? 0 : w;
}
