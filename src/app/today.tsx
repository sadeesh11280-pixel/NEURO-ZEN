import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { GOAL_ICONS } from '@/components/goals';
import { MissionCard } from '@/components/MissionCard';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { XpBar } from '@/components/XpBar';
import { cardForDay } from '@/content/cards';
import { sessionForDay, sessionMinutes } from '@/content/sessions';
import { isDayLocked } from '@/game/engine';
import { buildPlan } from '@/game/program';
import { fill, useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { spacing } from '@/theme';
import { useColors } from '@/theme/useTheme';

export default function Today() {
  const t = useStrings();
  const colors = useColors();
  const language = useAppStore((s) => s.language);
  const game = useAppStore((s) => s.game);
  const goals = useAppStore((s) => s.goals);
  const today = useAppStore((s) => s.today);

  if (!game || !goals) return null;

  if (isDayLocked(game, today) || game.finished) {
    return (
      <Screen footer={<Button label={t.today.toJourney} onPress={() => router.back()} />}>
        <ScreenHeader title={t.today.title} onBack={() => router.back()} />
        <Card style={styles.locked}>
          <Ionicons name="moon-outline" size={56} color={colors.primaryText} />
          <AppText variant="title" center>
            {game.finished ? t.notice.finishedTitle : t.today.lockedTitle}
          </AppText>
          <AppText center>{game.finished ? t.notice.finishedBody : t.today.lockedBody}</AppText>
        </Card>
      </Screen>
    );
  }

  const day = game.currentDay;
  const plan = buildPlan(day, goals);
  const done = plan.filter((m) => game.todayDone.includes(m.id)).length;
  const progress = fill(t.today.progress, { done, total: plan.length });

  return (
    <Screen>
      <ScreenHeader
        title={t.today.title}
        subtitle={fill(t.common.day, { day })}
        onBack={() => router.back()}
      />
      <View style={styles.progress}>
        <AppText variant="label">{progress}</AppText>
        <XpBar value={done / plan.length} label={progress} />
      </View>
      {plan.map((mission) => {
        const isDone = game.todayDone.includes(mission.id);
        if (mission.kind === 'breath') {
          return (
            <MissionCard
              key={mission.id}
              icon="flower-outline"
              label={`${t.progress.breathing} · ${fill(t.today.minutes, { minutes: sessionMinutes(day) })}`}
              title={sessionForDay(day).title[language]}
              done={isDone}
              onPress={() => router.push('/breathe')}
            />
          );
        }
        return (
          <MissionCard
            key={mission.id}
            icon={GOAL_ICONS[mission.goal]}
            label={t.goals[mission.goal].name}
            title={cardForDay(mission.goal, day)[language].title}
            done={isDone}
            onPress={() =>
              router.push({ pathname: '/card/[goal]', params: { goal: mission.goal } })
            }
          />
        );
      })}
    </Screen>
  );
}

const styles = StyleSheet.create({
  progress: { gap: spacing.sm },
  locked: { alignItems: 'center', paddingVertical: spacing.xxl, gap: spacing.md },
});
