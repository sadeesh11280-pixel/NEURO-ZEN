import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, View } from 'react-native';

import { useStrings } from '@/i18n';
import { radius, spacing, TOUCH_TARGET } from '@/theme';
import { themedStyles, useColors } from '@/theme/useTheme';

import { AppText } from './AppText';

type Props = { title: string; subtitle?: string; onBack?: () => void };

export function ScreenHeader({ title, subtitle, onBack }: Props) {
  const t = useStrings();
  const colors = useColors();
  const styles = useStyles();
  return (
    <View style={styles.row}>
      {onBack ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.common.back}
          onPress={onBack}
          style={styles.back}>
          <Ionicons name="chevron-back" size={24} color={colors.text} />
        </Pressable>
      ) : null}
      <View style={styles.titles}>
        <AppText variant="title" accessibilityRole="header">
          {title}
        </AppText>
        {subtitle ? <AppText color={colors.textMuted}>{subtitle}</AppText> : null}
      </View>
    </View>
  );
}

const useStyles = themedStyles((colors) => ({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  back: {
    width: TOUCH_TARGET,
    height: TOUCH_TARGET,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titles: { flex: 1 },
}));
