import { StyleSheet, Text, type TextProps } from 'react-native';

import type { Language } from '@/game/types';
import { useAppStore } from '@/store/useAppStore';
import { typeScale } from '@/theme';
import { fontFamily, type FontWeightName } from '@/theme/fonts';
import { useColors } from '@/theme/useTheme';

type Props = TextProps & {
  variant?: keyof typeof typeScale;
  weight?: FontWeightName;
  color?: string;
  center?: boolean;
  /** For text that is in a fixed language, such as the language picker. */
  language?: Language;
};

/** All app text goes through here so Tamil always gets a Tamil font. */
export function AppText({
  variant = 'body',
  weight,
  color,
  center,
  language,
  style,
  ...props
}: Props) {
  const current = useAppStore((s) => s.language);
  const colors = useColors();
  const { fontSize, lineHeight, weight: defaultWeight } = typeScale[variant];
  return (
    <Text
      {...props}
      style={[
        {
          fontSize,
          lineHeight,
          color: color ?? colors.text,
          fontFamily: fontFamily[language ?? current][weight ?? defaultWeight],
        },
        center && styles.center,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({ center: { textAlign: 'center' } });
