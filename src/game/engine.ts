/**
 * NeuroZen game rules. Pure functions: today's date is always passed in,
 * so every rule can be tested without touching the phone's clock.
 */
import { addDays } from './dates';
import { weekStart } from './program';
import type { DateKey, GameEvent, GameResult, GameState, Mission } from './types';

export const PROGRAM_DAYS = 30;
export const MAX_HEARTS = 3;
export const XP_PER_MISSION = 10;
export const XP_DAY_BONUS = 20;
export const DAYS_TO_EARN_HEART = 3;

export function createGame(today: DateKey): GameState {
  return {
    startDate: today,
    currentDay: 1,
    hearts: MAX_HEARTS,
    xp: 0,
    streak: 0,
    bestStreak: 0,
    heartProgress: 0,
    lastCompletedDate: null,
    checkedUpTo: today,
    restartedThisAbsence: false,
    history: {},
    todayDate: today,
    todayDone: [],
    missionCounts: { breath: 0, focus: 0, calm: 0, habits: 0, urges: 0 },
    restarts: 0,
    finished: false,
  };
}

/** Applies the cost of every full date missed since the last check. */
export function syncToDate(state: GameState, today: DateKey): GameResult {
  // `today <= checkedUpTo` also covers a phone clock that was moved backwards.
  if (state.finished || today <= state.checkedUpTo) {
    return { state: rollOverToday(state, today), events: [] };
  }

  const next: GameState = { ...state, history: { ...state.history } };
  let lost = 0;
  let restartedAt: number | null = null;

  for (let date = state.checkedUpTo; date < today; date = addDays(date, 1)) {
    if (date === next.startDate || next.history[date] === 'completed') continue;

    next.history[date] = 'missed';
    next.streak = 0;
    next.heartProgress = 0;

    // One long absence causes at most one restart.
    if (next.restartedThisAbsence) continue;

    next.hearts -= 1;
    lost += 1;

    if (next.hearts <= 0) {
      next.currentDay = weekStart(next.currentDay);
      next.hearts = MAX_HEARTS;
      next.restartedThisAbsence = true;
      next.restarts += 1;
      restartedAt = next.currentDay;
    }
  }

  next.checkedUpTo = today;

  const events: GameEvent[] = [];
  if (restartedAt !== null) events.push({ type: 'weekRestart', day: restartedAt });
  else if (lost > 0) events.push({ type: 'heartLost', lost, hearts: next.hearts });

  return { state: rollOverToday(next, today), events };
}

/** Clears unfinished missions that belong to an earlier date. */
function rollOverToday(state: GameState, today: DateKey): GameState {
  if (today <= state.todayDate) return state;
  return { ...state, todayDate: today, todayDone: [] };
}

/** True when today's level is done and the next one is still locked. */
export function isDayLocked(state: GameState, today: DateKey): boolean {
  return state.lastCompletedDate !== null && today <= state.lastCompletedDate;
}

/**
 * Marks one mission of today's plan as done. When every mission in the plan is
 * done, the day is completed.
 */
export function completeMission(
  state: GameState,
  missionId: string,
  plan: Mission[],
  today: DateKey,
): GameResult {
  const synced = syncToDate(state, today);
  const base = synced.state;
  const mission = plan.find((m) => m.id === missionId);

  if (
    !mission ||
    base.finished ||
    isDayLocked(base, today) ||
    today !== base.todayDate ||
    base.todayDone.includes(missionId)
  ) {
    return synced;
  }

  const area = mission.kind === 'breath' ? 'breath' : mission.goal;
  const next: GameState = {
    ...base,
    todayDone: [...base.todayDone, missionId],
    xp: base.xp + XP_PER_MISSION,
    missionCounts: { ...base.missionCounts, [area]: base.missionCounts[area] + 1 },
  };

  const finishedDay = completeDayIfDone(next, plan, today);
  return { state: finishedDay.state, events: [...synced.events, ...finishedDay.events] };
}

/**
 * Completes the day if all missions in the plan are done. Also used after a
 * goal change, which can leave a plan that is already fully done.
 */
export function completeDayIfDone(state: GameState, plan: Mission[], today: DateKey): GameResult {
  const allDone = plan.length > 0 && plan.every((m) => state.todayDone.includes(m.id));
  if (!allDone || state.finished || isDayLocked(state, today)) {
    return { state, events: [] };
  }

  const day = state.currentDay;
  const streak = state.streak + 1;
  let heartProgress = state.heartProgress + 1;
  let hearts = state.hearts;
  let heartEarned = false;

  if (heartProgress >= DAYS_TO_EARN_HEART) {
    heartProgress = 0;
    if (hearts < MAX_HEARTS) {
      hearts += 1;
      heartEarned = true;
    }
  }

  const finished = day >= PROGRAM_DAYS;
  const next: GameState = {
    ...state,
    currentDay: finished ? PROGRAM_DAYS : day + 1,
    finished,
    hearts,
    heartProgress,
    streak,
    bestStreak: Math.max(streak, state.bestStreak),
    xp: state.xp + XP_DAY_BONUS,
    lastCompletedDate: today,
    restartedThisAbsence: false,
    history: { ...state.history, [today]: 'completed' },
  };

  const events: GameEvent[] = [
    { type: 'dayComplete', day, xp: plan.length * XP_PER_MISSION + XP_DAY_BONUS, heartEarned },
  ];
  if (finished) events.push({ type: 'programComplete' });

  return { state: next, events };
}
