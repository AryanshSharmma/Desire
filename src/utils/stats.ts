import type { QuestionLogEntry, WithdrawalEntry, DerivedStats } from '@/types';
import { toDateKey, addDays, daysBetween } from './date';

/** Aggregate raw log + withdrawal rows into every number the UI needs. */
export function computeDerivedStats(
  log: QuestionLogEntry[],
  withdrawals: WithdrawalEntry[],
): DerivedStats {
  const today = toDateKey();
  const weekAgo = addDays(today, -6);

  const totalQuestions = log.reduce((sum, e) => sum + e.count, 0);
  const totalMinutesEarned = log.reduce((sum, e) => sum + e.minutesEarned, 0);
  const totalMinutesSpent = withdrawals.reduce((sum, w) => sum + w.minutesSpent, 0);
  const currentBalance = Math.max(0, totalMinutesEarned - totalMinutesSpent);

  const todayQuestions = log
    .filter((e) => e.date === today)
    .reduce((sum, e) => sum + e.count, 0);

  const weekQuestions = log
    .filter((e) => e.date >= weekAgo && e.date <= today)
    .reduce((sum, e) => sum + e.count, 0);

  const activeDays = new Set(log.map((e) => e.date));
  const daysActive = activeDays.size;

  const { currentStreak, longestStreak } = computeStreaks(activeDays, today);

  const firstDate = log.length
    ? [...activeDays].sort()[0]
    : today;
  const spanDays = Math.max(1, daysBetween(firstDate, today) + 1);
  const averageDailyQuestions = totalQuestions / spanDays;

  const consistencyScore = spanDays > 0 ? daysActive / spanDays : 0;

  return {
    totalQuestions,
    totalMinutesEarned,
    totalMinutesSpent,
    currentBalance,
    currentStreak,
    longestStreak,
    todayQuestions,
    weekQuestions,
    averageDailyQuestions,
    consistencyScore,
    daysActive,
  };
}

function computeStreaks(activeDays: Set<string>, today: string) {
  if (activeDays.size === 0) return { currentStreak: 0, longestStreak: 0 };

  // current streak: walk backwards from today (or yesterday, if today has no entry yet)
  let currentStreak = 0;
  let cursor = activeDays.has(today) ? today : addDays(today, -1);
  while (activeDays.has(cursor)) {
    currentStreak += 1;
    cursor = addDays(cursor, -1);
  }

  // longest streak: walk the sorted set once
  const sorted = [...activeDays].sort();
  let longestStreak = 1;
  let running = 1;
  for (let i = 1; i < sorted.length; i++) {
    if (addDays(sorted[i - 1], 1) === sorted[i]) {
      running += 1;
    } else {
      running = 1;
    }
    longestStreak = Math.max(longestStreak, running);
  }

  return { currentStreak, longestStreak };
}

/** Daily question counts for the last N days, oldest first — feeds the heatmap. */
export function buildHeatmap(log: QuestionLogEntry[], days: number) {
  const today = toDateKey();
  const byDate = new Map<string, number>();
  for (const entry of log) {
    byDate.set(entry.date, (byDate.get(entry.date) ?? 0) + entry.count);
  }

  const cells: { date: string; count: number }[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = addDays(today, -i);
    cells.push({ date, count: byDate.get(date) ?? 0 });
  }
  return cells;
}
