import { View, type ViewProps } from 'react-native';

import { radius, shadow, spacing } from '@/theme';
import { themedStyles } from '@/theme/useTheme';

export function Card({ style, ...props }: ViewProps) {
  const styles = useStyles();
  return <View {...props} style={[styles.card, style]} />;
}

const useStyles = themedStyles((colors) => ({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing.lg,
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
}));
