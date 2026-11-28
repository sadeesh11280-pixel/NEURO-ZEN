import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';

import { fill, useStrings } from '@/i18n';
import { colors, radius } from '@/theme';

import { AppText } from './AppText';

export type LevelStatus = 'done' | 'current' | 'locked';

export const NODE_SIZE = 64;

type Props = { day: number; status: LevelStatus; onPress?: () => void };

export function LevelNode({ day, status, onPress }: Props) {
  const t = useStrings();
  const label = {
    done: t.journey.levelDone,
    current: t.journey.levelCurrent,
    locked: t.journey.levelLocked,
  }[status];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={fill(label, { day })}
      accessibilityState={{ disabled: !onPress }}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.ring, status === 'current' && styles.currentRing, pressed && styles.pressed]}>
      <View style={[styles.node, styles[status]]}>
        {status === 'done' ? (
          <Ionicons name="checkmark" size={28} color={colors.onPrimary} />
        ) : (
          <AppText variant="title" color={status === 'locked' ? colors.textMuted : colors.text}>
            {day}
          </AppText>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  ring: {
    width: NODE_SIZE,
    height: NODE_SIZE,
    borderRadius: radius.pill,
    padding: 4,
    borderWidth: 3,
    borderColor: 'transparent',
  },
  currentRing: { borderColor: colors.primary },
  node: { flex: 1, borderRadius: radius.pill, alignItems: 'center', justifyContent: 'center' },
  done: { backgroundColor: colors.primary },
  current: { backgroundColor: colors.accent },
  locked: { backgroundColor: colors.surfaceMuted },
  pressed: { transform: [{ scale: 0.95 }] },
});
