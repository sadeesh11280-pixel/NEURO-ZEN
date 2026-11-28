import { addDays, toDateKey } from '../dates';
import { completeDayIfDone, completeMission, createGame, isDayLocked, syncToDate } from '../engine';
import { buildPlan, weekStart } from '../program';
import type { GameState, GoalPair } from '../types';

const START = '2026-03-01';
const GOALS_A: GoalPair = ['focus', 'calm'];
const on = (n: number) => addDays(START, n);

function playDay(state: GameState, date: string, goals: GoalPair = GOALS_A) {
  let current = syncToDate(state, date).state;
  const plan = buildPlan(current.currentDay, goals);
  const events = [];
  for (const mission of plan) {
    const result = completeMission(current, mission.id, plan, date);
    current = result.state;
    events.push(...result.events);
  }
  return { state: current, events };
}

/** Plays one day on each of `count` dates in a row, starting at offset `from`. */
function playRun(state: GameState, from: number, count: number) {
  let current = state;
  for (let i = 0; i < count; i++) current = playDay(current, on(from + i)).state;
  return current;
}

describe('dates', () => {
  it('uses the local calendar date', () => {
    expect(toDateKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
  });

  it('crosses month, year and leap day boundaries', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
    expect(addDays('2026-03-01', -1)).toBe('2026-02-28');
  });
});

describe('plan', () => {
  it('has a breathing session and one card for each chosen goal', () => {
    expect(buildPlan(4, ['habits', 'urges']).map((m) => m.id)).toEqual([
      'breath:4',
      'card:habits:4',
      'card:urges:4',
    ]);
  });

  it('groups days into weeks, with nine days in the last one', () => {
    expect([1, 7, 8, 14, 15, 21, 22, 30].map(weekStart)).toEqual([1, 1, 8, 8, 15, 15, 22, 22]);
  });
});

describe('completing a day', () => {
  it('gives 50 XP and opens the next level', () => {
    const { state, events } = playDay(createGame(START), START);
    expect(state.currentDay).toBe(2);
    expect(state.xp).toBe(50);
    expect(state.streak).toBe(1);
    expect(events).toEqual([{ type: 'dayComplete', day: 1, xp: 50, heartEarned: false }]);
  });

  it('allows only one level per date', () => {
    const first = playDay(createGame(START), START).state;
    expect(isDayLocked(first, START)).toBe(true);
    const second = playDay(first, START).state;
    expect(second.currentDay).toBe(2);
    expect(second.xp).toBe(50);
    expect(isDayLocked(second, on(1))).toBe(false);
  });

  it('does not count the same mission twice', () => {
    const plan = buildPlan(1, GOALS_A);
    const once = completeMission(createGame(START), 'breath:1', plan, START).state;
    const twice = completeMission(once, 'breath:1', plan, START).state;
    expect(twice.xp).toBe(10);
  });

  it('ignores a mission that is not in the plan', () => {
    const plan = buildPlan(1, GOALS_A);
    expect(completeMission(createGame(START), 'card:urges:1', plan, START).state.xp).toBe(0);
  });
});

describe('missed dates', () => {
  it('never penalises the start date', () => {
    const { state, events } = syncToDate(createGame(START), on(1));
    expect(state.hearts).toBe(3);
    expect(events).toEqual([]);
  });

  it('takes a heart for each full date missed and resets the streak', () => {
    const played = playRun(createGame(START), 0, 2);
    const { state, events } = syncToDate(played, on(4));
    expect(state.hearts).toBe(1);
    expect(state.streak).toBe(0);
    expect(state.currentDay).toBe(3);
    expect(events).toEqual([{ type: 'heartLost', lost: 2, hearts: 1 }]);
  });

  it('counts a partly finished day as missed and clears its missions', () => {
    const day1 = playRun(createGame(START), 0, 1);
    const partial = completeMission(day1, 'breath:2', buildPlan(2, GOALS_A), on(1)).state;
    const { state } = syncToDate(partial, on(2));
    expect(state.hearts).toBe(2);
    expect(state.history[on(1)]).toBe('missed');
    expect(state.todayDone).toEqual([]);
    expect(state.xp).toBe(60);
  });

  it('gives the same result whether the app was opened daily or not', () => {
    const played = playRun(createGame(START), 0, 10);
    let daily = played;
    for (let n = 10; n <= 20; n++) daily = syncToDate(daily, on(n)).state;
    const once = syncToDate(played, on(20)).state;
    expect(daily.hearts).toBe(once.hearts);
    expect(daily.currentDay).toBe(once.currentDay);
    expect(daily.restarts).toBe(once.restarts);
  });

  it('does nothing when the clock moves backwards', () => {
    const played = playRun(createGame(START), 0, 3);
    const back = syncToDate(played, START).state;
    expect(back).toEqual(played);
    expect(playDay(back, START).state.currentDay).toBe(4);
  });
});

describe('week restart', () => {
  it('returns to the first day of the current week when hearts run out', () => {
    const played = playRun(createGame(START), 0, 10); // next is day 11
    const { state, events } = syncToDate(played, on(13));
    expect(state.currentDay).toBe(8);
    expect(state.hearts).toBe(3);
    expect(state.xp).toBe(played.xp);
    expect(events).toEqual([{ type: 'weekRestart', day: 8 }]);
  });

  it('restarts the nine-day last week at day 22', () => {
    const played = playRun(createGame(START), 0, 28); // next is day 29
    expect(syncToDate(played, on(31)).state.currentDay).toBe(22);
  });

  it('restarts only once during one long absence', () => {
    const played = playRun(createGame(START), 0, 10);
    const { state } = syncToDate(played, on(100));
    expect(state.restarts).toBe(1);
    expect(state.hearts).toBe(3);
    expect(state.currentDay).toBe(8);
  });

  it('takes hearts again after the user returns and completes a day', () => {
    const back = syncToDate(playRun(createGame(START), 0, 10), on(100)).state;
    const returned = playDay(back, on(100)).state;
    expect(syncToDate(returned, on(102)).state.hearts).toBe(2);
  });
});

describe('earning hearts back', () => {
  it('returns one heart after three completed days in a row', () => {
    const missed = syncToDate(playRun(createGame(START), 0, 1), on(3)).state; // 1 heart
    expect(missed.hearts).toBe(1);
    expect(playRun(missed, 3, 2).hearts).toBe(1);
    expect(playRun(missed, 3, 3).hearts).toBe(2);
    expect(playRun(missed, 3, 6).hearts).toBe(3);
  });

  it('never goes above three hearts', () => {
    expect(playRun(createGame(START), 0, 9).hearts).toBe(3);
  });
});

describe('goal changes', () => {
  it('requires every mission in the new plan', () => {
    const oldPlan = buildPlan(1, GOALS_A);
    let state = completeMission(createGame(START), 'breath:1', oldPlan, START).state;
    state = completeMission(state, 'card:focus:1', oldPlan, START).state;

    const newPlan = buildPlan(1, ['habits', 'urges']);
    state = completeMission(state, 'card:habits:1', newPlan, START).state;
    expect(state.currentDay).toBe(1);
    state = completeMission(state, 'card:urges:1', newPlan, START).state;
    expect(state.currentDay).toBe(2);
  });

  it('completes the day if the new plan is already fully done', () => {
    const plan = buildPlan(1, GOALS_A);
    const state: GameState = {
      ...createGame(START),
      todayDone: ['breath:1', 'card:focus:1', 'card:habits:1'],
    };
    expect(completeDayIfDone(state, plan, START).state.currentDay).toBe(1);
    const changed = buildPlan(1, ['focus', 'habits']);
    expect(completeDayIfDone(state, changed, START).state.currentDay).toBe(2);
  });
});

describe('end of the program', () => {
  it('finishes after day 30 and stops taking hearts', () => {
    const almost = playRun(createGame(START), 0, 29);
    const { state, events } = playDay(almost, on(29));
    expect(state.finished).toBe(true);
    expect(state.currentDay).toBe(30);
    expect(events).toContainEqual({ type: 'programComplete' });
    expect(syncToDate(state, on(60)).state.hearts).toBe(state.hearts);
  });
});
