import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useRef, type ComponentRef } from 'react';
import { ScrollView, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { HeartsBar } from '@/components/HeartsBar';
import { LevelTile, type LevelStatus } from '@/components/LevelTile';
import { XpBar } from '@/components/XpBar';
import { isDayLocked, PROGRAM_DAYS } from '@/game/engine';
import { WEEKS, weekOf, type Week } from '@/game/program';
import { fill, useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { spacing } from '@/theme';
import { themedStyles, useColors } from '@/theme/useTheme';

const COLUMNS = 4;

export default function Journey() {
  const t = useStrings();
  const colors = useColors();
  const styles = useStyles();
  const game = useAppStore((s) => s.game);
  const today = useAppStore((s) => s.today);
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const scrolledTo = useRef(0);

  if (!game) return null;

  const locked = isDayLocked(game, today);
  const levelsDone = game.finished ? PROGRAM_DAYS : game.currentDay - 1;
  const currentWeek = weekOf(game.currentDay);

  const statusOf = (day: number): LevelStatus => {
    if (day <= levelsDone) return 'done';
    return day === game.currentDay && !locked ? 'current' : 'locked';
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Card>
          <View style={styles.headerRow}>
            <AppText variant="title">{fill(t.common.day, { day: game.currentDay })}</AppText>
            <HeartsBar hearts={game.hearts} />
          </View>
          <View style={styles.headerRow}>
            <View style={styles.stat}>
              <Ionicons name="flame" size={18} color={colors.accent} />
              <AppText variant="label">
                {t.journey.streak}: {game.streak}
              </AppText>
            </View>
            <AppText variant="label" color={colors.primaryText}>
              {game.xp} {t.common.xp}
            </AppText>
          </View>
          <XpBar value={levelsDone / PROGRAM_DAYS} label={`${levelsDone}/${PROGRAM_DAYS}`} />
        </Card>
      </View>

      <ScrollView ref={scroll} contentContainerStyle={styles.map}>
        {WEEKS.map((week, i) => (
          <View
            key={week.id}
            onLayout={(event) => {
              // Brings the current week into view, once per week.
              if (week.id !== currentWeek.id || scrolledTo.current === week.firstDay) return;
              scrolledTo.current = week.firstDay;
              scroll.current?.scrollTo({ y: event.nativeEvent.layout.y, animated: false });
            }}>
            <WeekSection week={week} number={i + 1} statusOf={statusOf} />
          </View>
        ))}
      </ScrollView>

      <View style={styles.footer}>
        {game.finished ? (
          <AppText center weight="bold">
            {t.journey.finished}
          </AppText>
        ) : locked ? (
          <AppText center weight="bold" color={colors.primaryText}>
            {t.journey.comeBack}
          </AppText>
        ) : (
          <Button label={t.journey.playToday} onPress={() => router.push('/today')} />
        )}
      </View>
    </SafeAreaView>
  );
}

type SectionProps = { week: Week; number: number; statusOf: (day: number) => LevelStatus };

function WeekSection({ week, number, statusOf }: SectionProps) {
  const t = useStrings();
  const colors = useColors();
  const styles = useStyles();
  const available = useWindowDimensions().width - spacing.lg * 2;
  const tileWidth = Math.floor((available - spacing.md * (COLUMNS - 1)) / COLUMNS);
  const days = Array.from(
    { length: week.lastDay - week.firstDay + 1 },
    (_, i) => week.firstDay + i,
  );
  const done = days.filter((day) => statusOf(day) === 'done').length;

  return (
    <View style={styles.week}>
      <View style={styles.weekHeader}>
        <View style={styles.weekTitles}>
          <AppText variant="heading">{t.worlds[week.id]}</AppText>
          <AppText variant="label" color={colors.textMuted}>
            {fill(t.journey.weekDays, { week: number, first: week.firstDay, last: week.lastDay })}
          </AppText>
        </View>
        <AppText variant="heading" color={colors.primaryText}>
          {done}/{days.length}
        </AppText>
      </View>
      <View style={styles.grid}>
        {days.map((day) => (
          <LevelTile
            key={day}
            day={day}
            width={tileWidth}
            status={statusOf(day)}
            onPress={statusOf(day) === 'current' ? () => router.push('/today') : undefined}
          />
        ))}
      </View>
    </View>
  );
}

const useStyles = themedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { padding: spacing.lg, paddingBottom: spacing.sm },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  stat: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  map: { paddingHorizontal: spacing.lg, paddingBottom: spacing.xl },
  week: { gap: spacing.md, paddingTop: spacing.lg },
  weekHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  weekTitles: { flex: 1 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  footer: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
}));
