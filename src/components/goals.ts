import { GOALS, type Goal, type GoalPair } from '@/game/types';

import type { IconName } from './MissionCard';

export const GOAL_ICONS: Record<Goal, IconName> = {
  focus: 'scan-outline',
  calm: 'water-outline',
  habits: 'repeat-outline',
  urges: 'shield-checkmark-outline',
};

/** Keeps at most two goals: picking a third replaces the oldest pick. */
export function toggleGoal(selected: Goal[], goal: Goal): Goal[] {
  if (selected.includes(goal)) return selected.filter((g) => g !== goal);
  return [...selected, goal].slice(-2);
}

export function asGoalPair(selected: Goal[]): GoalPair | null {
  if (selected.length !== 2) return null;
  const [a, b] = GOALS.filter((g) => selected.includes(g));
  return [a, b];
}
