export type Language = 'en' | 'ta';

export const GOALS = ['focus', 'calm', 'habits', 'urges'] as const;
export type Goal = (typeof GOALS)[number];

/** The two goals a user picks. */
export type GoalPair = [Goal, Goal];

/** A calendar date on the phone, written as YYYY-MM-DD. */
export type DateKey = string;

export type DayStatus = 'completed' | 'missed';

export type GameState = {
  startDate: DateKey;
  /** The program day (1-30) the user plays next. */
  currentDay: number;
  hearts: number;
  xp: number;
  streak: number;
  bestStreak: number;
  /** Days completed in a row that count towards earning back a heart. */
  heartProgress: number;
  lastCompletedDate: DateKey | null;
  /** Every date before this one has already been checked for a miss. */
  checkedUpTo: DateKey;
  /** True after a week restart until the user completes a day again. */
  restartedThisAbsence: boolean;
  history: Record<DateKey, DayStatus>;
  /** Missions finished on `todayDate`. */
  todayDate: DateKey;
  todayDone: string[];
  missionCounts: Record<'breath' | Goal, number>;
  restarts: number;
  finished: boolean;
};

export type GameEvent =
  | { type: 'heartLost'; lost: number; hearts: number }
  | { type: 'weekRestart'; day: number }
  | { type: 'dayComplete'; day: number; xp: number; heartEarned: boolean }
  | { type: 'programComplete' };

export type GameResult = { state: GameState; events: GameEvent[] };

export type Mission =
  | { id: string; kind: 'breath' }
  | { id: string; kind: 'card'; goal: Goal };
