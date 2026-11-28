import type { DateKey } from './types';

const DAY_MS = 24 * 60 * 60 * 1000;

const pad = (n: number) => String(n).padStart(2, '0');

/** The phone's local calendar date. */
export function toDateKey(date: Date): DateKey {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// Arithmetic is done in UTC so that daylight saving changes cannot skip or repeat a date.
export function addDays(key: DateKey, amount: number): DateKey {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d) + amount * DAY_MS).toISOString().slice(0, 10);
}

/** Every date from `start` to `end` inclusive, keeping only the most recent `limit`. */
export function datesThrough(start: DateKey, end: DateKey, limit: number): DateKey[] {
  const dates: DateKey[] = [];
  for (let date = end; date >= start && dates.length < limit; date = addDays(date, -1)) {
    dates.unshift(date);
  }
  return dates;
}

export function todayKey(offsetDays = 0, now = new Date()): DateKey {
  return addDays(toDateKey(now), offsetDays);
}
