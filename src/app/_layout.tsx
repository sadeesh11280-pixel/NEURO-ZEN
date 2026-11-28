import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import * as SystemUI from 'expo-system-ui';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { NoticeOverlay } from '@/components/NoticeOverlay';
import { useAppStore } from '@/store/useAppStore';
import { fontAssets } from '@/theme/fonts';
import { useColors } from '@/theme/useTheme';

SplashScreen.preventAutoHideAsync();

/** Checks the date when the app opens, returns to the screen, or passes midnight. */
function useDailySync(ready: boolean) {
  const sync = useAppStore((s) => s.sync);
  useEffect(() => {
    if (!ready) return;
    sync();
    const timer = setInterval(sync, 30_000);
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') sync();
    });
    return () => {
      clearInterval(timer);
      subscription.remove();
    };
  }, [ready, sync]);
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts(fontAssets);
  const hydrated = useAppStore((s) => s.hydrated);
  const onboarded = useAppStore((s) => s.game !== null && s.goals !== null);
  const ready = hydrated && (fontsLoaded || fontError !== null);
  const colors = useColors();
  const dark = useAppStore((s) => s.themeMode === 'dark');
  const base = dark ? DarkTheme : DefaultTheme;
  // Keeps navigation transitions and the tab bar in the app theme.
  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };

  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background).catch(() => {});
  }, [colors.background]);

  useDailySync(ready);

  useEffect(() => {
    if (ready) SplashScreen.hide();
  }, [ready]);

  if (!ready) return null;

  return (
    <ThemeProvider value={navigationTheme}>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Stack
        screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.background } }}>
        <Stack.Protected guard={onboarded}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="today" />
          <Stack.Screen name="breathe" />
          <Stack.Screen name="card/[goal]" />
        </Stack.Protected>
        <Stack.Protected guard={!onboarded}>
          <Stack.Screen name="onboarding" />
        </Stack.Protected>
      </Stack>
      {onboarded ? <NoticeOverlay /> : null}
    </ThemeProvider>
  );
}
