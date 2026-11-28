import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable } from 'react-native';

import { fill, useStrings } from '@/i18n';
import { radius, TOUCH_TARGET } from '@/theme';
import { themedStyles, useColors } from '@/theme/useTheme';

import { AppText } from './AppText';

export type LevelStatus = 'done' | 'current' | 'locked';

type Props = { day: number; status: LevelStatus; width: number; onPress?: () => void };

export function LevelTile({ day, status, width, onPress }: Props) {
  const t = useStrings();
  const colors = useColors();
  const styles = useStyles();
  const label = {
    done: t.journey.levelDone,
    current: t.journey.levelCurrent,
    locked: t.journey.levelLocked,
  }[status];
  const textColor = {
    done: colors.onPrimary,
    current: colors.onAccent,
    locked: colors.textMuted,
  }[status];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={fill(label, { day })}
      accessibilityState={{ disabled: !onPress }}
      disabled={!onPress}
      onPress={onPress}
      style={({ pressed }) => [styles.tile, { width }, styles[status], pressed && styles.pressed]}>
      <AppText variant="title" color={textColor}>
        {day}
      </AppText>
      <Ionicons
        name={status === 'done' ? 'checkmark-circle' : status === 'current' ? 'play' : 'lock-closed'}
        size={16}
        color={textColor}
      />
    </Pressable>
  );
}

const useStyles = themedStyles((colors) => ({
  tile: {
    minHeight: TOUCH_TARGET + 24,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    borderWidth: 2,
  },
  done: { backgroundColor: colors.primary, borderColor: colors.primary },
  current: { backgroundColor: colors.accent, borderColor: colors.accent },
  locked: { backgroundColor: colors.surface, borderColor: colors.border },
  pressed: { transform: [{ scale: 0.96 }] },
}));
