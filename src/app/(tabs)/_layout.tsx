import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ColorValue } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { IconName } from '@/components/MissionCard';
import { useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { fontFamily } from '@/theme/fonts';
import { useColors } from '@/theme/useTheme';

/** Tall enough for Tamil labels, which reach higher and lower than English. */
const TAB_BAR_HEIGHT = 68;

const icon = (name: IconName) =>
  function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    // The tab bar is given plain colour strings from the theme below.
    return <Ionicons name={name} color={color as string} size={size} />;
  };

export default function TabLayout() {
  const t = useStrings();
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const language = useAppStore((s) => s.language);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primaryText,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
          height: TAB_BAR_HEIGHT + insets.bottom,
        },
        tabBarLabelStyle: { fontFamily: fontFamily[language].semibold, fontSize: 12, lineHeight: 20 },
        sceneStyle: { backgroundColor: colors.background },
      }}>
      <Tabs.Screen name="index" options={{ title: t.tabs.journey, tabBarIcon: icon('map-outline') }} />
      <Tabs.Screen
        name="progress"
        options={{ title: t.tabs.progress, tabBarIcon: icon('stats-chart-outline') }}
      />
      <Tabs.Screen
        name="settings"
        options={{ title: t.tabs.settings, tabBarIcon: icon('settings-outline') }}
      />
    </Tabs>
  );
}
