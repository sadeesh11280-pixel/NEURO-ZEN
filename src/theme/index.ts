/** Zen Garden design tokens. Screens and components take every value from here. */

export const colors = {
  background: '#F6F3EA',
  surface: '#FFFFFF',
  surfaceMuted: '#ECE7D9',
  /** Fills and large elements. White text on it passes WCAG AA. */
  primary: '#4F7F67',
  /** Small green text on the sand background. */
  primaryDark: '#3A614D',
  primarySoft: '#DCE9E1',
  /** Decorative fills only. Use `text` on top of it, never white. */
  accent: '#E2A66B',
  accentSoft: '#F8E8D5',
  text: '#24332C',
  textMuted: '#55665D',
  onPrimary: '#FFFFFF',
  border: '#DAD4C3',
  heart: '#B4533F',
  heartEmpty: '#CFC8B6',
  danger: '#9C3F2E',
} as const;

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
  boxShadow: '0px 3px 10px rgba(36, 51, 44, 0.08)',
} as const;
