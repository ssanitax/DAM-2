import { PracticeSession } from '../core/models';

export interface DailyPoint {
  /** Clave YYYY-MM-DD (local). */
  dayId: string;
  label: string;
  wpm: number;
  accuracyReal: number;
  accuracyFinal: number;
  /** true si el valor se arrastra del último día con sesiones. */
  carried: boolean;
  sessionCount: number;
}

function dayIdLocal(iso: string | Date): string {
  const d = typeof iso === 'string' ? new Date(iso) : iso;
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseDayId(id: string): Date {
  const [y, m, d] = id.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDays(d: Date, n: number): Date {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() + n);
  return x;
}

function avg(nums: number[]): number {
  if (!nums.length) {
    return 0;
  }
  return Math.round((nums.reduce((a, b) => a + b, 0) / nums.length) * 10) / 10;
}

function realOf(s: PracticeSession): number {
  return s.accuracyReal ?? s.accuracy ?? 0;
}

function finalOf(s: PracticeSession): number {
  return s.accuracyFinal ?? s.accuracy ?? 0;
}

/**
 * Serie diaria desde el primer día con práctica hasta hoy.
 * Días sin sesiones: se mantiene la media del último día con datos.
 */
export function buildDailySeries(
  sessions: PracticeSession[],
  now = new Date()
): DailyPoint[] {
  if (!sessions.length) {
    return [];
  }

  const byDay = new Map<string, PracticeSession[]>();
  for (const s of sessions) {
    const id = dayIdLocal(s.finishedAt);
    const list = byDay.get(id) ?? [];
    list.push(s);
    byDay.set(id, list);
  }

  const dayIds = [...byDay.keys()].sort();
  const start = parseDayId(dayIds[0]);
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  const points: DailyPoint[] = [];
  let lastWpm = 0;
  let lastReal = 0;
  let lastFinal = 0;
  let hasLast = false;

  for (let cursor = start; cursor.getTime() <= end.getTime(); cursor = addDays(cursor, 1)) {
    const id = dayIdLocal(cursor);
    const list = byDay.get(id);
    if (list?.length) {
      lastWpm = avg(list.map((s) => s.wpm));
      lastReal = avg(list.map(realOf));
      lastFinal = avg(list.map(finalOf));
      hasLast = true;
      points.push({
        dayId: id,
        label: cursor.toLocaleDateString('es-ES', {
          day: '2-digit',
          month: 'short',
        }),
        wpm: lastWpm,
        accuracyReal: lastReal,
        accuracyFinal: lastFinal,
        carried: false,
        sessionCount: list.length,
      });
    } else if (hasLast) {
      points.push({
        dayId: id,
        label: cursor.toLocaleDateString('es-ES', {
          day: '2-digit',
          month: 'short',
        }),
        wpm: lastWpm,
        accuracyReal: lastReal,
        accuracyFinal: lastFinal,
        carried: true,
        sessionCount: 0,
      });
    }
  }

  return points;
}
