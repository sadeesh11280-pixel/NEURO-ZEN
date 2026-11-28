/**
 * NeuroZen design tokens. Screens and components take every value from here.
 * Colours depend on the theme: read them with `useColors` or `themedStyles`.
 */

const blackZen = {
  background: '#000000',
  surface: '#141816',
  surfaceMuted: '#222825',
  /** Fills and large elements. Use `onPrimary` on top of it. */
  primary: '#7FBF9A',
  /** Green text and icons on the background or a card. */
  primaryText: '#9AD1B1',
  primarySoft: '#17281F',
  /** Fills only. Use `onAccent` on top of it. */
  accent: '#E2A66B',
  accentSoft: '#33261A',
  text: '#F2F5F3',
  textMuted: '#A9B5AE',
  onPrimary: '#06130C',
  onAccent: '#1F1408',
  border: '#2E3632',
  heart: '#E8806B',
  onHeart: '#200A05',
  danger: '#F29B8B',
  backdrop: 'rgba(0, 0, 0, 0.8)',
};

export type Colors = typeof blackZen;

const zenGarden: Colors = {
  background: '#F6F3EA',
  surface: '#FFFFFF',
  surfaceMuted: '#ECE7D9',
  primary: '#4F7F67',
  primaryText: '#3A614D',
  primarySoft: '#DCE9E1',
  accent: '#E2A66B',
  accentSoft: '#F8E8D5',
  text: '#24332C',
  textMuted: '#55665D',
  onPrimary: '#FFFFFF',
  onAccent: '#24332C',
  border: '#DAD4C3',
  heart: '#B4533F',
  onHeart: '#FFFFFF',
  danger: '#9C3F2E',
  backdrop: 'rgba(36, 51, 44, 0.55)',
};

export const palettes = { dark: blackZen, light: zenGarden } as const;

export type ThemeMode = keyof typeof palettes;

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radius = { sm: 10, md: 16, lg: 24, pill: 999 } as const;

export const typeScale = {
  display: { fontSize: 30, lineHeight: 42, weight: 'bold' },
  title: { fontSize: 22, lineHeight: 32, weight: 'bold' },
  heading: { fontSize: 17, lineHeight: 26, weight: 'bold' },
  body: { fontSize: 15, lineHeight: 24, weight: 'regular' },
  label: { fontSize: 13, lineHeight: 20, weight: 'semibold' },
} as const;

export const motion = { fast: 180, normal: 320 } as const;

/** Minimum size of anything the user can tap. */
export const TOUCH_TARGET = 48;

export const shadow = {
  boxShadow: '0px 3px 10px rgba(0, 0, 0, 0.08)',
} as const;
