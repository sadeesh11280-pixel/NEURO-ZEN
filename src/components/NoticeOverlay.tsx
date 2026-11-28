import Ionicons from '@expo/vector-icons/Ionicons';
import * as Haptics from 'expo-haptics';
import { useEffect } from 'react';
import { Modal, ScrollView, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import type { GameEvent } from '@/game/types';
import { fill, useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { radius, spacing } from '@/theme';
import { themedStyles, useColors } from '@/theme/useTheme';

import { AppText } from './AppText';
import { Button } from './Button';
import { HeartsBar } from './HeartsBar';
import type { IconName } from './MissionCard';

/** Shows day complete, heart lost, week restart and program complete messages. */
export function NoticeOverlay() {
  const t = useStrings();
  const colors = useColors();
  const styles = useStyles();
  const notice = useAppStore((s) => s.notices[0]);
  const dismiss = useAppStore((s) => s.dismissNotice);

  useEffect(() => {
    if (!notice) return;
    const good = notice.type === 'dayComplete' || notice.type === 'programComplete';
    Haptics.notificationAsync(
      good ? Haptics.NotificationFeedbackType.Success : Haptics.NotificationFeedbackType.Warning,
    ).catch(() => {});
  }, [notice]);

  if (!notice) return null;

  const content = describe(notice, t);

  return (
    <Modal transparent animationType="fade" onRequestClose={dismiss}>
      <View style={styles.backdrop}>
        <Animated.View entering={ZoomIn.duration(320)} style={styles.panel}>
          <ScrollView contentContainerStyle={styles.content}>
            <View style={styles.icon}>
              <Ionicons name={content.icon} size={44} color={colors.primaryText} />
            </View>
            <AppText variant="title" center accessibilityRole="header">
              {content.title}
            </AppText>
            <AppText center>{content.body}</AppText>
            {content.extra ? (
              <AppText center color={colors.primaryText} weight="bold">
                {content.extra}
              </AppText>
            ) : null}
            {notice.type === 'heartLost' ? <HeartsBar hearts={notice.hearts} size={30} /> : null}
          </ScrollView>
          <Button label={t.common.gotIt} onPress={dismiss} />
        </Animated.View>
      </View>
    </Modal>
  );
}

function describe(
  notice: GameEvent,
  t: ReturnType<typeof useStrings>,
): { icon: IconName; title: string; body: string; extra?: string } {
  switch (notice.type) {
    case 'dayComplete':
      return {
        icon: 'leaf',
        title: fill(t.notice.dayTitle, { day: notice.day }),
        body: fill(t.notice.dayBody, { xp: notice.xp }),
        extra: notice.heartEarned ? t.notice.heartEarned : undefined,
      };
    case 'heartLost':
      return {
        icon: 'heart-dislike-outline',
        title: t.notice.heartLostTitle,
        body: fill(t.notice.heartLostBody, { lost: notice.lost, hearts: notice.hearts }),
      };
    case 'weekRestart':
      return {
        icon: 'refresh',
        title: t.notice.restartTitle,
        body: fill(t.notice.restartBody, { day: notice.day }),
      };
    case 'programComplete':
      return { icon: 'trophy', title: t.notice.finishedTitle, body: t.notice.finishedBody };
  }
}

const useStyles = themedStyles((colors) => ({
  backdrop: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.backdrop,
  },
  panel: {
    maxHeight: '85%',
    gap: spacing.lg,
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  content: { alignItems: 'center', gap: spacing.md },
  icon: {
    width: 88,
    height: 88,
    borderRadius: radius.pill,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
}));
