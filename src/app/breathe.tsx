import * as Haptics from 'expo-haptics';
import { useKeepAwake } from 'expo-keep-awake';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { AppState, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { XpBar } from '@/components/XpBar';
import { sessionForDay, sessionMinutes } from '@/content/sessions';
import { phaseAt, formatClock } from '@/content/timer';
import { useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { radius, spacing } from '@/theme';
import { themedStyles, useColors } from '@/theme/useTheme';

const CIRCLE = 240;
const SMALL = 0.58;
const TICK_MS = 200;

export default function Breathe() {
  useKeepAwake();
  const t = useStrings();
  const colors = useColors();
  const styles = useStyles();
  const language = useAppStore((s) => s.language);
  const finishMission = useAppStore((s) => s.finishMission);
  const [day] = useState(() => useAppStore.getState().game?.currentDay ?? 1);

  const session = sessionForDay(day);
  const totalMs = sessionMinutes(day) * 60_000;

  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const elapsedRef = useRef(0);
  const complete = elapsed >= totalMs;
  const started = elapsed > 0 || running;
  const active = running && !complete;

  // Only time spent with the app on screen counts.
  useEffect(() => {
    if (!active) return;
    let last = Date.now();
    const timer = setInterval(() => {
      const now = Date.now();
      elapsedRef.current = Math.min(elapsedRef.current + now - last, totalMs);
      last = now;
      setElapsed(elapsedRef.current);
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [active, totalMs]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (state) => {
      if (state !== 'active') setRunning(false);
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (complete) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    }
  }, [complete]);

  const phase = session.type === 'breathing' ? phaseAt(session.phases, elapsed) : null;
  const phaseNumber = phase?.number ?? -1;

  const scale = useSharedValue(SMALL);
  const circleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.get() }] }));

  // Grows on the in-breath, shrinks on the out-breath, stays still on a hold.
  useEffect(() => {
    if (!active || session.type !== 'breathing') {
      cancelAnimation(scale);
      return;
    }
    const now = phaseAt(session.phases, elapsedRef.current);
    if (now.kind === 'hold') return;
    scale.set(
      withTiming(now.kind === 'inhale' ? 1 : SMALL, {
        duration: now.remainingMs,
        easing: Easing.inOut(Easing.sin),
      }),
    );
    Haptics.selectionAsync().catch(() => {});
  }, [active, phaseNumber, session, scale]);

  let guidance: string;
  if (complete) guidance = t.breathe.wellDone;
  else if (!started) guidance = t.breathe.ready;
  else if (!running) guidance = t.breathe.paused;
  else if (phase) guidance = t.breathe[phase.kind];
  else {
    const prompts = session.type === 'meditation' ? session.prompts[language] : [];
    const index = Math.floor((elapsed / totalMs) * prompts.length);
    guidance = prompts[Math.min(index, prompts.length - 1)] ?? '';
  }

  const finish = () => {
    finishMission(`breath:${day}`);
    router.back();
  };

  return (
    <Screen
      footer={
        <>
          {complete ? (
            <Button label={t.breathe.finish} onPress={finish} />
          ) : (
            <Button
              label={running ? t.breathe.pause : started ? t.breathe.resume : t.breathe.start}
              onPress={() => setRunning(!running)}
            />
          )}
          {__DEV__ && !complete ? (
            <Button
              variant="secondary"
              label={t.breathe.devSkip}
              onPress={() => {
                elapsedRef.current = totalMs;
                setElapsed(totalMs);
              }}
            />
          ) : null}
        </>
      }>
      <ScreenHeader title={session.title[language]} onBack={() => router.back()} />
      <AppText center color={colors.textMuted}>
        {session.about[language]}
      </AppText>

      <View style={styles.stage}>
        <View style={styles.halo}>
          <Animated.View style={[styles.circle, circleStyle]} />
          <AppText variant="display" style={styles.clock}>
            {formatClock(totalMs - elapsed)}
          </AppText>
        </View>
        <AppText variant="title" center accessibilityLiveRegion="polite">
          {guidance}
        </AppText>
      </View>

      <XpBar value={elapsed / totalMs} label={formatClock(totalMs - elapsed)} />
      <AppText variant="label" center color={colors.textMuted}>
        {t.safety.breathing}
      </AppText>
    </Screen>
  );
}

const useStyles = themedStyles((colors) => ({
  stage: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.xl },
  halo: {
    width: CIRCLE,
    height: CIRCLE,
    borderRadius: radius.pill,
    borderWidth: 2,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    position: 'absolute',
    width: CIRCLE - 4,
    height: CIRCLE - 4,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
  },
  clock: { fontVariant: ['tabular-nums'] },
}));
