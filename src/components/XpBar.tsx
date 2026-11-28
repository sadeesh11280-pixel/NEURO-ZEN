import { View } from 'react-native';

import { radius } from '@/theme';
import { themedStyles } from '@/theme/useTheme';

/** A rounded progress bar. `value` runs from 0 to 1. */
export function XpBar({ value, label }: { value: number; label: string }) {
  const percent = Math.round(Math.min(Math.max(value, 0), 1) * 100);
  const styles = useStyles();
  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: percent }}
      style={styles.track}>
      <View style={[styles.fill, { width: `${percent}%` }]} />
    </View>
  );
}

const useStyles = themedStyles((colors) => ({
  track: {
    height: 12,
    borderRadius: radius.pill,
    backgroundColor: colors.surfaceMuted,
    overflow: 'hidden',
  },
  fill: { height: '100%', borderRadius: radius.pill, backgroundColor: colors.accent },
}));
