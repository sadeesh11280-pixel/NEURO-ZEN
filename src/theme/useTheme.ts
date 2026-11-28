import { StyleSheet, type ImageStyle, type TextStyle, type ViewStyle } from 'react-native';

import { useAppStore } from '@/store/useAppStore';

import { palettes, type Colors } from '.';

export function useColors(): Colors {
  return palettes[useAppStore((s) => s.themeMode)];
}

/** A `StyleSheet.create` for styles that use theme colours. Returns a hook. */
export function themedStyles<T extends Record<string, ViewStyle | TextStyle | ImageStyle>>(
  factory: (colors: Colors) => T,
) {
  const sheets = {
    dark: StyleSheet.create(factory(palettes.dark)),
    light: StyleSheet.create(factory(palettes.light)),
  };
  return function useStyles() {
    return sheets[useAppStore((s) => s.themeMode)];
  };
}
