import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';

import { MAX_HEARTS } from '@/game/engine';
import { fill, useStrings } from '@/i18n';
import { spacing } from '@/theme';
import { useColors } from '@/theme/useTheme';

export function HeartsBar({ hearts, size = 22 }: { hearts: number; size?: number }) {
  const t = useStrings();
  const colors = useColors();
  return (
    <View
      accessible
      accessibilityLabel={fill(t.journey.heartsLabel, { hearts })}
      style={styles.row}>
      {Array.from({ length: MAX_HEARTS }, (_, i) => (
        <Ionicons
          key={i}
          name={i < hearts ? 'heart' : 'heart-outline'}
          size={size}
          color={i < hearts ? colors.heart : colors.textMuted}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', gap: spacing.xs } });
