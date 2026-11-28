/** The shape of the 30-day program: weekly worlds and each day's missions. */
import type { GoalPair, Mission } from './types';

export const WEEKS = [
  { id: 'seed', firstDay: 1, lastDay: 7 },
  { id: 'sprout', firstDay: 8, lastDay: 14 },
  { id: 'bloom', firstDay: 15, lastDay: 21 },
  { id: 'zenTree', firstDay: 22, lastDay: 30 },
] as const;

export type Week = (typeof WEEKS)[number];

export function weekOf(day: number): Week {
  return WEEKS.find((w) => day <= w.lastDay) ?? WEEKS[WEEKS.length - 1];
}

export function weekStart(day: number): number {
  return weekOf(day).firstDay;
}

/** One breathing or meditation session, then one card from each chosen goal. */
export function buildPlan(day: number, goals: GoalPair): Mission[] {
  return [
    { id: `breath:${day}`, kind: 'breath' },
    ...goals.map((goal): Mission => ({ id: `card:${goal}:${day}`, kind: 'card', goal })),
  ];
}
