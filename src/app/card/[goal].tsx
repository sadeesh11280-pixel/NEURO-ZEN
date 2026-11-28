import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { GOAL_ICONS } from '@/components/goals';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { cardForDay } from '@/content/cards';
import { GOALS } from '@/game/types';
import { useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { spacing } from '@/theme';
import { useColors } from '@/theme/useTheme';

export default function ChallengeCardScreen() {
  const t = useStrings();
  const colors = useColors();
  const language = useAppStore((s) => s.language);
  const finishMission = useAppStore((s) => s.finishMission);
  // The day is fixed when the screen opens: finishing the last mission moves
  // the game on while this screen is still closing.
  const [day] = useState(() => useAppStore.getState().game?.currentDay ?? 1);
  const params = useLocalSearchParams<{ goal: string }>();
  const goal = GOALS.find((g) => g === params.goal);

  if (!goal) return <Redirect href="/" />;

  const text = cardForDay(goal, day)[language];

  const complete = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {});
    finishMission(`card:${goal}:${day}`);
    router.back();
  };

  return (
    <Screen
      footer={
        <>
          <AppText variant="label" center color={colors.textMuted}>
            {t.card.honest}
          </AppText>
          <Button label={t.card.markDone} onPress={complete} />
        </>
      }>
      <ScreenHeader title={t.goals[goal].name} onBack={() => router.back()} />
      <Card style={styles.card}>
        <Ionicons name={GOAL_ICONS[goal]} size={56} color={colors.primaryText} />
        <AppText variant="title" center>
          {text.title}
        </AppText>
        <AppText center>{text.task}</AppText>
      </Card>
      {goal === 'urges' ? (
        <AppText variant="label" center color={colors.textMuted}>
          {t.safety.getHelp}
        </AppText>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { alignItems: 'center', paddingVertical: spacing.xxl, gap: spacing.lg },
});
