import { Pressable } from 'react-native';

import { radius, spacing, TOUCH_TARGET } from '@/theme';
import { themedStyles, useColors } from '@/theme/useTheme';

import { AppText } from './AppText';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  disabled?: boolean;
};

export function Button({ label, onPress, variant = 'primary', disabled = false }: Props) {
  const colors = useColors();
  const styles = useStyles();
  const textColor =
    variant === 'primary' ? colors.onPrimary : variant === 'danger' ? colors.danger : colors.primaryText;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        styles[variant],
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}>
      <AppText variant="heading" color={textColor} center>
        {label}
      </AppText>
    </Pressable>
  );
}

const useStyles = themedStyles((colors) => ({
  base: {
    minHeight: TOUCH_TARGET + 4,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.primarySoft },
  danger: { backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.danger },
  pressed: { opacity: 0.85, transform: [{ scale: 0.98 }] },
  disabled: { opacity: 0.4 },
}));
