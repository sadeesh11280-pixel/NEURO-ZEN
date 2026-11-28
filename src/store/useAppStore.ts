import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { todayKey } from '@/game/dates';
import { completeDayIfDone, completeMission, createGame, syncToDate } from '@/game/engine';
import { buildPlan } from '@/game/program';
import type { DateKey, GameEvent, GameState, GoalPair, Language } from '@/game/types';
import type { ThemeMode } from '@/theme';

type SavedData = {
  language: Language;
  themeMode: ThemeMode;
  goals: GoalPair | null;
  game: GameState | null;
  /** Messages the user has not dismissed yet (hearts lost, day complete...). */
  notices: GameEvent[];
  /** Development builds only: moves the app's date forward for testing. */
  devDayOffset: number;
};

type AppStore = SavedData & {
  hydrated: boolean;
  today: DateKey;
  setLanguage: (language: Language) => void;
  setThemeMode: (themeMode: ThemeMode) => void;
  startProgram: (goals: GoalPair) => void;
  changeGoals: (goals: GoalPair) => void;
  finishMission: (missionId: string) => void;
  /** Brings the game up to the current date. Safe to call as often as needed. */
  sync: () => void;
  dismissNotice: () => void;
  restartProgram: () => void;
  resetAll: () => void;
  skipDevDays: (days: number) => void;
};

const deviceLanguage: Language = getLocales()[0]?.languageCode === 'ta' ? 'ta' : 'en';

const currentDate = (devDayOffset: number) => todayKey(__DEV__ ? devDayOffset : 0);

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      hydrated: false,
      today: currentDate(0),
      language: deviceLanguage,
      themeMode: 'dark',
      goals: null,
      game: null,
      notices: [],
      devDayOffset: 0,

      setLanguage: (language) => set({ language }),
      setThemeMode: (themeMode) => set({ themeMode }),

      startProgram: (goals) => {
        const today = currentDate(get().devDayOffset);
        set({ goals, today, game: createGame(today), notices: [] });
      },

      changeGoals: (goals) => {
        get().sync();
        const { game, today, notices } = get();
        if (!game) return set({ goals });
        const result = completeDayIfDone(game, buildPlan(game.currentDay, goals), today);
        set({ goals, game: result.state, notices: [...notices, ...result.events] });
      },

      finishMission: (missionId) => {
        get().sync();
        const { game, goals, today, notices } = get();
        if (!game || !goals) return;
        const plan = buildPlan(game.currentDay, goals);
        const result = completeMission(game, missionId, plan, today);
        set({ game: result.state, notices: [...notices, ...result.events] });
      },

      sync: () => {
        const { game, devDayOffset, notices, today: previous } = get();
        const today = currentDate(devDayOffset);
        if (!game) {
          if (today !== previous) set({ today });
          return;
        }
        const result = syncToDate(game, today);
        if (today === previous && result.state === game) return;
        set({ today, game: result.state, notices: [...notices, ...result.events] });
      },

      dismissNotice: () => set({ notices: get().notices.slice(1) }),

      restartProgram: () => {
        const { goals } = get();
        if (goals) get().startProgram(goals);
      },

      resetAll: () => set({ goals: null, game: null, notices: [], devDayOffset: 0 }),

      skipDevDays: (days) => {
        if (!__DEV__) return;
        set({ devDayOffset: get().devDayOffset + days });
        get().sync();
      },
    }),
    {
      name: 'neurozen',
      // Raise this and add `migrate` when the saved shape changes.
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({ language, themeMode, goals, game, notices, devDayOffset }): SavedData => ({
        language,
        themeMode,
        goals,
        game,
        notices,
        devDayOffset,
      }),
      onRehydrateStorage: () => () => {
        // Runs after loading, including when loading fails, so the app never hangs.
        queueMicrotask(() => useAppStore.setState({ hydrated: true }));
      },
    },
  ),
);
