import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';
import type { ColorValue } from 'react-native';

import type { IconName } from '@/components/MissionCard';
import { useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { colors } from '@/theme';
import { fontFamily } from '@/theme/fonts';

const icon = (name: IconName) =>
  function TabIcon({ color, size }: { color: ColorValue; size: number }) {
    // The tab bar is given plain colour strings from the theme below.
    return <Ionicons name={name} color={color as string} size={size} />;
  };

export default function TabLayout() {
  const t = useStrings();
  const language = useAppStore((s) => s.language);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primaryDark,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        tabBarLabelStyle: { fontFamily: fontFamily[language].semibold, fontSize: 12 },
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
