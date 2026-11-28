/** Renders the real screens and taps through them, as a user would. */
import { act, fireEvent, screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { en } from '@/i18n/en';
import { ta } from '@/i18n/ta';
import { useAppStore } from '@/store/useAppStore';
import { palettes } from '@/theme';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
// Animations cannot run in tests. expo-router/testing-library has already loaded
// an empty stand-in for Reanimated, so add the parts the app uses to it. Screens
// are loaded later, by renderRouter.
Object.assign(require('react-native-reanimated'), {
  __esModule: true,
  default: { View: require('react-native').View },
  ZoomIn: { duration: () => undefined },
  useSharedValue: (initial: number) => ({ get: () => initial, set: () => {} }),
  useAnimatedStyle: () => ({}),
  withTiming: (value: number) => value,
  cancelAnimation: () => {},
  Easing: { sin: () => 0, inOut: () => () => 0 },
});
// The first render compiles every screen, which is slow on a cold start.
jest.setTimeout(90_000);
jest.mock('expo-font', () => ({
  ...jest.requireActual('expo-font'),
  useFonts: () => [true, null],
}));

const press = async (text: string | RegExp) => {
  await fireEvent.press(screen.getByText(text));
  await act(async () => {
    jest.advanceTimersByTime(1000);
  });
};

beforeEach(() => {
  jest.useFakeTimers({ now: new Date(2026, 2, 1, 9) });
  useAppStore.getState().resetAll();
  useAppStore.setState({ hydrated: true, language: 'en' });
});

afterEach(() => jest.useRealTimers());

async function onboard() {
  await press(en.common.next); // language
  await press(en.common.next); // welcome
  await press(en.goals.focus.name);
  await press(en.goals.calm.name);
  await press(en.common.next); // goals
  await press(en.onboarding.start);
}

it('takes a new user from onboarding to a completed first day', async () => {
  await renderRouter('./src/app');
  await onboard();
  expect(useAppStore.getState().goals).toEqual(['focus', 'calm']);

  await press(en.journey.playToday);
  expect(screen.getByText('Silence the noise')).toBeTruthy();

  await press('Long Exhale');
  await press(en.breathe.start);
  await act(async () => {
    jest.advanceTimersByTime(121_000);
  });
  await press(en.breathe.finish);

  await press('Silence the noise');
  await press(en.card.markDone);
  await press('Name three feelings');
  await press(en.card.markDone);

  expect(screen.getByText('Day 1 complete!')).toBeTruthy();
  await press(en.common.gotIt);
  expect(screen.getByText(en.today.lockedTitle)).toBeTruthy();

  const game = useAppStore.getState().game!;
  expect(game).toMatchObject({ currentDay: 2, xp: 50, streak: 1, hearts: 3 });
});

it('shows the progress and settings tabs, and switches to Tamil', async () => {
  await renderRouter('./src/app');
  await onboard();

  await press(en.tabs.progress);
  expect(screen.getByText(en.progress.title)).toBeTruthy();

  await press(en.tabs.settings);
  await press('தமிழ்');
  expect(screen.getByText(ta.settings.reset)).toBeTruthy();
});

it('shows all 30 levels and opens only the current one', async () => {
  await renderRouter('./src/app');
  await onboard();

  for (let day = 2; day <= 30; day++) {
    expect(screen.getByLabelText(`Day ${day}, locked`)).toBeDisabled();
  }
  await fireEvent.press(screen.getByLabelText('Day 1, current level'));
  await act(async () => {
    jest.advanceTimersByTime(1000);
  });
  expect(screen.getByText(en.today.title)).toBeTruthy();
});

it('starts in the black theme and can switch to light', async () => {
  useAppStore.setState({ themeMode: 'dark' });
  await renderRouter('./src/app');
  await onboard();
  await press(en.tabs.settings);

  expect(screen.getByText(en.settings.goals)).toHaveStyle({ color: palettes.dark.text });
  await press(en.settings.themeLight);
  expect(useAppStore.getState().themeMode).toBe('light');
  expect(screen.getByText(en.settings.goals)).toHaveStyle({ color: palettes.light.text });
});

it('warns about a lost heart after a missed day', async () => {
  await renderRouter('./src/app');
  await onboard();

  await act(async () => {
    jest.setSystemTime(new Date(2026, 2, 3, 9));
    useAppStore.getState().sync();
  });

  expect(screen.getByText(en.notice.heartLostTitle)).toBeTruthy();
  expect(useAppStore.getState().game!.hearts).toBe(2);
});
