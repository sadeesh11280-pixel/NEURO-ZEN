import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState } from 'react';
import { BackHandler, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { asGoalPair, GOAL_ICONS, toggleGoal } from '@/components/goals';
import type { IconName } from '@/components/MissionCard';
import { OptionRow } from '@/components/OptionRow';
import { Screen } from '@/components/Screen';
import { ScreenHeader } from '@/components/ScreenHeader';
import { GOALS, type Goal } from '@/game/types';
import { useStrings } from '@/i18n';
import { useAppStore } from '@/store/useAppStore';
import { radius, spacing } from '@/theme';
import { themedStyles, useColors } from '@/theme/useTheme';

const STEPS = ['language', 'welcome', 'goals', 'safety'] as const;

const RULE_ICONS: IconName[] = ['list-outline', 'calendar-outline', 'heart-outline', 'refresh-outline'];

export default function Onboarding() {
  const t = useStrings();
  const colors = useColors();
  const styles = useStyles();
  const language = useAppStore((s) => s.language);
  const setLanguage = useAppStore((s) => s.setLanguage);
  const startProgram = useAppStore((s) => s.startProgram);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<Goal[]>([]);
  const step = STEPS[index];
  const goals = asGoalPair(selected);

  // The phone's back button goes to the previous step.
  useEffect(() => {
    if (index === 0) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setIndex((i) => i - 1);
      return true;
    });
    return () => subscription.remove();
  }, [index]);

  const next = () => setIndex(index + 1);

  const footer =
    step === 'safety' ? (
      <Button label={t.onboarding.start} disabled={!goals} onPress={() => goals && startProgram(goals)} />
    ) : (
      <Button label={t.common.next} disabled={step === 'goals' && !goals} onPress={next} />
    );

  const title = {
    language: t.onboarding.languageTitle,
    welcome: t.onboarding.welcomeTitle,
    goals: t.onboarding.goalsTitle,
    safety: t.onboarding.safetyTitle,
  }[step];

  return (
    <Screen footer={footer}>
      <ScreenHeader title={title} onBack={index > 0 ? () => setIndex(index - 1) : undefined} />

      {step === 'language' && (
        <>
          <View style={styles.logo}>
            <Ionicons name="leaf" size={56} color={colors.primary} />
          </View>
          <OptionRow
            title="English"
            language="en"
            selected={language === 'en'}
            onPress={() => setLanguage('en')}
          />
          <OptionRow
            title="தமிழ்"
            language="ta"
            selected={language === 'ta'}
            onPress={() => setLanguage('ta')}
          />
        </>
      )}

      {step === 'welcome' && (
        <>
          <AppText>{t.onboarding.welcomeBody}</AppText>
          {[t.onboarding.rule1, t.onboarding.rule2, t.onboarding.rule3, t.onboarding.rule4].map(
            (rule, i) => (
              <Card key={rule} style={styles.rule}>
                <Ionicons name={RULE_ICONS[i]} size={24} color={colors.primaryText} />
                <AppText style={styles.ruleText}>{rule}</AppText>
              </Card>
            ),
          )}
        </>
      )}

      {step === 'goals' && (
        <>
          <AppText color={colors.textMuted}>{t.onboarding.goalsBody}</AppText>
          {GOALS.map((goal) => (
            <OptionRow
              key={goal}
              icon={GOAL_ICONS[goal]}
              title={t.goals[goal].name}
              description={t.goals[goal].about}
              selected={selected.includes(goal)}
              onPress={() => setSelected((current) => toggleGoal(current, goal))}
            />
          ))}
        </>
      )}

      {step === 'safety' && (
        <>
          <Card>
            <AppText>{t.safety.notMedical}</AppText>
          </Card>
          <Card>
            <AppText>{t.safety.getHelp}</AppText>
          </Card>
          <Card>
            <AppText>{t.safety.breathing}</AppText>
          </Card>
        </>
      )}
    </Screen>
  );
}

const useStyles = themedStyles((colors) => ({
  logo: {
    alignSelf: 'center',
    width: 112,
    height: 112,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: spacing.lg,
  },
  rule: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  ruleText: { flex: 1 },
}));
