import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useRef, type ComponentRef } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { HeartsBar } from '@/components/HeartsBar';
import { LevelNode, NODE_SIZE, type LevelStatus } from '@/components/LevelNode';
import { XpBar } from '@/components/XpBar';
import { isDayLocked, PROGRAM_DAYS } from '@/game/engine';
import { WEEKS, weekOf, type Week } from '@/game/program';
import { fill, useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors, spacing } from '@/theme';

const ROW_HEIGHT = 84;
/** Horizontal positions that make the path wind left and right. */
const WINDING = [0.5, 0.74, 0.82, 0.64, 0.36, 0.18, 0.26];

export default function Journey() {
  const t = useStrings();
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
              <Ionicons name="flame" size={18} color={colors.heart} />
              <AppText variant="label">
                {t.journey.streak}: {game.streak}
              </AppText>
            </View>
            <AppText variant="label" color={colors.primaryDark}>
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
          <AppText center weight="bold" color={colors.primaryDark}>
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
  const width = useWindowDimensions().width - spacing.lg * 2;
  const days = Array.from(
    { length: week.lastDay - week.firstDay + 1 },
    (_, i) => week.firstDay + i,
  );
  const points = days.map((_, i) => ({
    x: WINDING[i % WINDING.length] * width,
    y: i * ROW_HEIGHT + ROW_HEIGHT / 2,
  }));
  const path = points.reduce((d, p, i) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const previous = points[i - 1];
    const middle = (previous.y + p.y) / 2;
    return `${d} C ${previous.x} ${middle} ${p.x} ${middle} ${p.x} ${p.y}`;
  }, '');

  return (
    <View>
      <View style={styles.world}>
        <AppText variant="heading" center>
          {t.worlds[week.id]}
        </AppText>
        <AppText variant="label" center color={colors.textMuted}>
          {fill(t.journey.weekDays, { week: number, first: week.firstDay, last: week.lastDay })}
        </AppText>
      </View>
      <View style={{ height: days.length * ROW_HEIGHT }}>
        <Svg width={width} height={days.length * ROW_HEIGHT} style={StyleSheet.absoluteFill}>
          <Path d={path} stroke={colors.border} strokeWidth={6} strokeDasharray="2 12" strokeLinecap="round" fill="none" />
        </Svg>
        {days.map((day, i) => (
          <View
            key={day}
            style={{
              position: 'absolute',
              left: points[i].x - NODE_SIZE / 2,
              top: points[i].y - NODE_SIZE / 2,
            }}>
            <LevelNode
              day={day}
              status={statusOf(day)}
              onPress={statusOf(day) === 'current' ? () => router.push('/today') : undefined}
            />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
  world: {
    marginVertical: spacing.sm,
    padding: spacing.md,
    borderRadius: 16,
    backgroundColor: colors.primarySoft,
  },
  footer: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md },
});
