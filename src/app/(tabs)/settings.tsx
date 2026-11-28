import { useState } from 'react';
import { Alert } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { asGoalPair, GOAL_ICONS, toggleGoal } from '@/components/goals';
import { OptionRow } from '@/components/OptionRow';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { GOALS, type Goal } from '@/game/types';
import { fill, useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { useColors } from '@/theme/useTheme';

export default function Settings() {
  const t = useStrings();
  const colors = useColors();
  const {
    language,
    themeMode,
    goals,
    game,
    today,
    setLanguage,
    setThemeMode,
    changeGoals,
    restartProgram,
    resetAll,
    skipDevDays,
  } = useAppStore();
  // Holds a half-made choice: goals are saved only once two are picked.
  const [draft, setDraft] = useState<Goal[] | null>(null);
  const selected = draft ?? goals ?? [];

  const pickGoal = (goal: Goal) => {
    const next = toggleGoal(selected, goal);
    const pair = asGoalPair(next);
    if (pair) {
      changeGoals(pair);
      setDraft(null);
    } else {
      setDraft(next);
    }
  };

  const confirm = (title: string, message: string, action: string, onConfirm: () => void) =>
    Alert.alert(title, message, [
      { text: t.common.cancel, style: 'cancel' },
      { text: action, style: 'destructive', onPress: onConfirm },
    ]);

  return (
    <Screen edges={['top']}>
      <ScreenHeader title={t.settings.title} />

      <AppText variant="heading">{t.settings.language}</AppText>
      <OptionRow title="English" language="en" selected={language === 'en'} onPress={() => setLanguage('en')} />
      <OptionRow title="தமிழ்" language="ta" selected={language === 'ta'} onPress={() => setLanguage('ta')} />

      <AppText variant="heading">{t.settings.theme}</AppText>
      <OptionRow
        icon="moon-outline"
        title={t.settings.themeDark}
        selected={themeMode === 'dark'}
        onPress={() => setThemeMode('dark')}
      />
      <OptionRow
        icon="sunny-outline"
        title={t.settings.themeLight}
        selected={themeMode === 'light'}
        onPress={() => setThemeMode('light')}
      />

      <AppText variant="heading">{t.settings.goals}</AppText>
      <AppText variant="label" color={colors.textMuted}>
        {t.settings.goalsHint}
      </AppText>
      {GOALS.map((goal) => (
        <OptionRow
          key={goal}
          icon={GOAL_ICONS[goal]}
          title={t.goals[goal].name}
          description={t.goals[goal].about}
          selected={selected.includes(goal)}
          onPress={() => pickGoal(goal)}
        />
      ))}

      <AppText variant="heading">{t.settings.about}</AppText>
      <Card>
        <AppText>{t.safety.notMedical}</AppText>
        <AppText>{t.safety.getHelp}</AppText>
        <AppText>{t.safety.breathing}</AppText>
        <AppText color={colors.textMuted}>{t.settings.privacy}</AppText>
      </Card>

      {game?.finished ? (
        <Button
          label={t.settings.playAgain}
          onPress={() =>
            confirm(t.settings.playAgain, t.settings.playAgainBody, t.settings.playAgain, restartProgram)
          }
        />
      ) : null}
      <Button
        variant="danger"
        label={t.settings.reset}
        onPress={() =>
          confirm(t.settings.resetTitle, t.settings.resetBody, t.settings.resetConfirm, resetAll)
        }
      />

      {__DEV__ ? (
        <Card>
          <AppText variant="heading">{t.settings.devTools}</AppText>
          <AppText variant="label">{fill(t.settings.devDate, { date: today })}</AppText>
          <Button variant="secondary" label={t.settings.devSkipOne} onPress={() => skipDevDays(1)} />
        </Card>
      ) : null}
    </Screen>
  );
}
