import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, View } from 'react-native';

import { useStrings } from '@/i18n';
import { radius, shadow, spacing } from '@/theme';
import { themedStyles, useColors } from '@/theme/useTheme';

import { AppText } from './AppText';

export type IconName = ComponentProps<typeof Ionicons>['name'];

type Props = {
  icon: IconName;
  label: string;
  title: string;
  done: boolean;
  onPress: () => void;
};

export function MissionCard({ icon, label, title, done, onPress }: Props) {
  const t = useStrings();
  const colors = useColors();
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}. ${title}. ${done ? t.today.completed : t.today.start}`}
      accessibilityState={{ disabled: done }}
      disabled={done}
      onPress={onPress}
      style={({ pressed }) => [styles.card, done && styles.done, pressed && styles.pressed]}>
      <View style={styles.icon}>
        <Ionicons name={icon} size={26} color={colors.primaryText} />
      </View>
      <View style={styles.text}>
        <AppText variant="label" color={colors.textMuted}>
          {label}
        </AppText>
        <AppText variant="heading">{title}</AppText>
      </View>
      <Ionicons
        name={done ? 'checkmark-circle' : 'chevron-forward'}
        size={done ? 28 : 22}
        color={done ? colors.primary : colors.textMuted}
      />
    </Pressable>
  );
}

const useStyles = themedStyles((colors) => ({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    ...shadow,
  },
  done: { backgroundColor: colors.primarySoft },
  pressed: { opacity: 0.85 },
  icon: {
    width: 48,
    height: 48,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { flex: 1 },
}));
