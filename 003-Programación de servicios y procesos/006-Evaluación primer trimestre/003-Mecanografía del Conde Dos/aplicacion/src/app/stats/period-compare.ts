import { PracticeSession } from '../core/models';

export type PeriodGrain = 'week' | 'month' | 'year';

export interface PeriodSlice {
  label: string;
  prevLabel: string;
  currentCount: number;
  previousCount: number;
  wpmCurrent: number | null;
  wpmPrevious: number | null;
  /** current − previous; null si falta algún lado */
  wpmDelta: number | null;
  /** Variación relativa en % respecto al periodo anterior */
  wpmPct: number | null;
  realCurrent: number | null;
  realPrevious: number | null;
  realDelta: number | null;
  realPct: number | null;
  finalCurrent: number | null;
  finalPrevious: number | null;
  finalDelta: number | null;
  finalPct: number | null;
}

function startOfLocalDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

/** Lunes 00:00 de la semana local que contiene `d`. */
function startOfWeek(d: Date): Date {
  const day = startOfLocalDay(d);
  const dow = day.getDay(); // 0 domingo
  const offset = dow === 0 ? -6 : 1 - dow;
  day.setDate(day.getDate() + offset);
  return day;
}

function startOfMonth(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), 1);
}

function startOfYear(d: Date): Date {
  return new Date(d.getFullYear(), 0, 1);
}

function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

function avg(
  sessions: PracticeSession[],
  pick: (s: PracticeSession) => number
): number | null {
  if (!sessions.length) {
    return null;
  }
  const sum = sessions.reduce((acc, s) => acc + pick(s), 0);
  return Math.round((sum / sessions.length) * 10) / 10;
}

function realOf(s: PracticeSession): number {
  return s.accuracyReal ?? s.accuracy ?? 0;
}

function finalOf(s: PracticeSession): number {
  return s.accuracyFinal ?? s.accuracy ?? 0;
}

function inRange(iso: string, from: Date, to: Date): boolean {
  const t = new Date(iso).getTime();
  return t >= from.getTime() && t < to.getTime();
}

function delta(cur: number | null, prev: number | null): number | null {
  if (cur == null || prev == null) {
    return null;
  }
  return Math.round((cur - prev) * 10) / 10;
}

/** Porcentaje de mejora/desmejora: ((actual − anterior) / anterior) × 100. */
function pctChange(cur: number | null, prev: number | null): number | null {
  if (cur == null || prev == null || prev === 0) {
    return null;
  }
  return Math.round(((cur - prev) / prev) * 1000) / 10;
}

function weekLabel(start: Date): string {
  const end = addDays(start, 6);
  const fmt = (d: Date) =>
    d.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  return `${fmt(start)} – ${fmt(end)}`;
}

function monthLabel(start: Date): string {
  return start.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' });
}

function yearLabel(start: Date): string {
  return String(start.getFullYear());
}

function buildSlice(
  grain: PeriodGrain,
  sessions: PracticeSession[],
  now = new Date()
): PeriodSlice {
  let curFrom: Date;
  let curTo: Date;
  let prevFrom: Date;
  let prevTo: Date;
  let label: string;
  let prevLabel: string;

  if (grain === 'week') {
    curFrom = startOfWeek(now);
    curTo = addDays(curFrom, 7);
    prevFrom = addDays(curFrom, -7);
    prevTo = curFrom;
    label = `Esta semana (${weekLabel(curFrom)})`;
    prevLabel = `Semana anterior (${weekLabel(prevFrom)})`;
  } else if (grain === 'month') {
    curFrom = startOfMonth(now);
    curTo = new Date(curFrom.getFullYear(), curFrom.getMonth() + 1, 1);
    prevFrom = new Date(curFrom.getFullYear(), curFrom.getMonth() - 1, 1);
    prevTo = curFrom;
    label = `Este mes (${monthLabel(curFrom)})`;
    prevLabel = `Mes anterior (${monthLabel(prevFrom)})`;
  } else {
    curFrom = startOfYear(now);
    curTo = new Date(curFrom.getFullYear() + 1, 0, 1);
    prevFrom = new Date(curFrom.getFullYear() - 1, 0, 1);
    prevTo = curFrom;
    label = `Este año (${yearLabel(curFrom)})`;
    prevLabel = `Año anterior (${yearLabel(prevFrom)})`;
  }

  const current = sessions.filter((s) =>
    inRange(s.finishedAt, curFrom, curTo)
  );
  const previous = sessions.filter((s) =>
    inRange(s.finishedAt, prevFrom, prevTo)
  );

  const wpmCurrent = avg(current, (s) => s.wpm);
  const wpmPrevious = avg(previous, (s) => s.wpm);
  const realCurrent = avg(current, realOf);
  const realPrevious = avg(previous, realOf);
  const finalCurrent = avg(current, finalOf);
  const finalPrevious = avg(previous, finalOf);

  return {
    label,
    prevLabel,
    currentCount: current.length,
    previousCount: previous.length,
    wpmCurrent,
    wpmPrevious,
    wpmDelta: delta(wpmCurrent, wpmPrevious),
    wpmPct: pctChange(wpmCurrent, wpmPrevious),
    realCurrent,
    realPrevious,
    realDelta: delta(realCurrent, realPrevious),
    realPct: pctChange(realCurrent, realPrevious),
    finalCurrent,
    finalPrevious,
    finalDelta: delta(finalCurrent, finalPrevious),
    finalPct: pctChange(finalCurrent, finalPrevious),
  };
}

export function compareProgressPeriods(
  sessions: PracticeSession[],
  now = new Date()
): PeriodSlice[] {
  return [
    buildSlice('week', sessions, now),
    buildSlice('month', sessions, now),
    buildSlice('year', sessions, now),
  ];
}
