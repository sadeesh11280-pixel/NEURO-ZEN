import { useAppStore } from '@/store/useAppStore';

import { en, type Strings } from './en';
import { ta } from './ta';

export const strings: Record<'en' | 'ta', Strings> = { en, ta };

export function useStrings(): Strings {
  return strings[useAppStore((s) => s.language)];
}

/** Replaces `{name}` placeholders. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => String(values[key] ?? match));
}
