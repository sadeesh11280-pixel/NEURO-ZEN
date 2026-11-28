import Ionicons from '@expo/vector-icons/Ionicons';
import { View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Card } from '@/components/Card';
import { GOAL_ICONS } from '@/components/goals';
import type { IconName } from '@/components/MissionCard';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { datesThrough } from '@/game/dates';
import { PROGRAM_DAYS } from '@/game/engine';
import { GOALS } from '@/game/types';
import { fill, useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { radius, spacing } from '@/theme';
import { themedStyles, useColors } from '@/theme/useTheme';

/** The calendar shows at most this many recent dates (six weeks). */
const CALENDAR_DAYS = 42;

export default function Progress() {
  const t = useStrings();
  const colors = useColors();
  const styles = useStyles();
  const game = useAppStore((s) => s.game);
  const today = useAppStore((s) => s.today);

  if (!game) return null;

  const levelsDone = game.finished ? PROGRAM_DAYS : game.currentDay - 1;
  const stats = [
    { label: t.progress.totalXp, value: game.xp },
    { label: t.progress.daysDone, value: `${levelsDone}/${PROGRAM_DAYS}` },
    { label: t.progress.streak, value: game.streak },
    { label: t.progress.bestStreak, value: game.bestStreak },
  ];
  const areas: { key: keyof typeof game.missionCounts; name: string; icon: IconName }[] = [
    { key: 'breath', name: t.progress.breathing, icon: 'flower-outline' },
    ...GOALS.map((goal) => ({ key: goal, name: t.goals[goal].name, icon: GOAL_ICONS[goal] })),
  ];

  return (
    <Screen edges={['top']}>
      <ScreenHeader title={t.progress.title} />

      <View style={styles.stats}>
        {stats.map((stat) => (
          <Card key={stat.label} style={styles.stat}>
            <AppText variant="title" color={colors.primaryText}>
              {stat.value}
            </AppText>
            <AppText variant="label" color={colors.textMuted}>
              {stat.label}
            </AppText>
          </Card>
        ))}
      </View>

      <Card>
        <AppText variant="heading">{t.progress.levels}</AppText>
        <View style={styles.grid}>
          {Array.from({ length: PROGRAM_DAYS }, (_, i) => i + 1).map((day) => (
            <View
              key={day}
              style={[
                styles.cell,
                day <= levelsDone && styles.completed,
                day === game.currentDay && !game.finished && styles.todayCell,
              ]}>
              <AppText variant="label" color={day <= levelsDone ? colors.onPrimary : colors.text}>
                {day}
              </AppText>
            </View>
          ))}
        </View>
        {game.restarts > 0 ? (
          <AppText variant="label" color={colors.textMuted}>
            {fill(t.progress.restarts, { count: game.restarts })}
          </AppText>
        ) : null}
      </Card>

      <Card>
        <AppText variant="heading">{t.progress.calendar}</AppText>
        <View style={styles.grid}>
          {datesThrough(game.startDate, today, CALENDAR_DAYS).map((date) => {
            const status = game.history[date];
            return (
              <View
                key={date}
                accessible
                accessibilityLabel={`${date} ${
                  status === 'completed'
                    ? t.progress.legendDone
                    : status === 'missed'
                      ? t.progress.legendMissed
                      : ''
                }`}
                style={[
                  styles.cell,
                  status === 'completed' && styles.completed,
                  status === 'missed' && styles.missed,
                  date === today && styles.todayCell,
                ]}>
                <AppText
                  variant="label"
                  color={
                    status === 'completed'
                      ? colors.onPrimary
                      : status === 'missed'
                        ? colors.onHeart
                        : colors.text
                  }>
                  {Number(date.slice(8))}
                </AppText>
              </View>
            );
          })}
        </View>
        <View style={styles.legend}>
          <Legend style={styles.completed} label={t.progress.legendDone} />
          <Legend style={styles.missed} label={t.progress.legendMissed} />
          <Legend style={styles.todayCell} label={t.progress.legendToday} />
        </View>
      </Card>

      <Card>
        <AppText variant="heading">{t.progress.areas}</AppText>
        {areas.map((area) => (
          <View key={area.key} style={styles.area}>
            <Ionicons name={area.icon} size={22} color={colors.primaryText} />
            <AppText style={styles.areaName}>{area.name}</AppText>
            <AppText variant="heading">{game.missionCounts[area.key]}</AppText>
          </View>
        ))}
      </Card>
    </Screen>
  );
}

function Legend({ style, label }: { style: object; label: string }) {
  const styles = useStyles();
  return (
    <View style={styles.legendItem}>
      <View style={[styles.dot, style]} />
      <AppText variant="label">{label}</AppText>
    </View>
  );
}

const useStyles = themedStyles((colors) => ({
  stats: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  stat: { flexBasis: '45%', flexGrow: 1, gap: spacing.xs },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  cell: {
    // Seven to a row.
    width: `${100 / 7}%`,
    aspectRatio: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    borderWidth: 3,
    borderColor: colors.surface,
    backgroundColor: colors.surfaceMuted,
  },
  completed: { backgroundColor: colors.primary },
  missed: { backgroundColor: colors.heart },
  todayCell: { borderColor: colors.accent },
  legend: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.lg },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  dot: {
    width: 16,
    height: 16,
    borderRadius: radius.pill,
    borderWidth: 3,
    borderColor: colors.surface,
    backgroundColor: colors.surfaceMuted,
  },
  area: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 40 },
  areaName: { flex: 1 },
}));
