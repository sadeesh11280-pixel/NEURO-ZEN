import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';

import { spacing } from '@/theme';
import { themedStyles } from '@/theme/useTheme';

type Props = {
  children: ReactNode;
  /** Pinned below the scrolling content, e.g. the main button. */
  footer?: ReactNode;
  /** Tab screens leave the bottom edge to the tab bar. */
  edges?: Edge[];
};

export function Screen({ children, footer, edges = ['top', 'bottom'] }: Props) {
  const styles = useStyles();
  return (
    <SafeAreaView style={styles.safe} edges={edges}>
      <ScrollView contentContainerStyle={styles.content}>{children}</ScrollView>
      {footer ? <View style={styles.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

const useStyles = themedStyles((colors) => ({
  safe: { flex: 1, backgroundColor: colors.background },
  content: { flexGrow: 1, padding: spacing.lg, gap: spacing.lg },
  footer: { paddingHorizontal: spacing.lg, paddingVertical: spacing.md, gap: spacing.sm },
}));
