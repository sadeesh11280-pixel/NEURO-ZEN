import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, View } from 'react-native';

import type { Language } from '@/game/types';
import { radius, spacing, TOUCH_TARGET } from '@/theme';
import { themedStyles, useColors } from '@/theme/useTheme';

import { AppText } from './AppText';
import type { IconName } from './MissionCard';

type Props = {
  title: string;
  description?: string;
  icon?: IconName;
  selected: boolean;
  onPress: () => void;
  language?: Language;
};

export function OptionRow({ title, description, icon, selected, onPress, language }: Props) {
  const colors = useColors();
  const styles = useStyles();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.row, selected && styles.selected]}>
      {icon ? <Ionicons name={icon} size={26} color={colors.primaryText} /> : null}
      <View style={styles.text}>
        <AppText variant="heading" language={language}>
          {title}
        </AppText>
        {description ? (
          <AppText variant="label" color={colors.textMuted}>
            {description}
          </AppText>
        ) : null}
      </View>
      <Ionicons
        name={selected ? 'checkmark-circle' : 'ellipse-outline'}
        size={26}
        color={selected ? colors.primary : colors.textMuted}
      />
    </Pressable>
  );
}

const useStyles = themedStyles((colors) => ({
  row: {
    minHeight: TOUCH_TARGET,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  selected: { borderColor: colors.primary, backgroundColor: colors.primarySoft },
  text: { flex: 1 },
}));
