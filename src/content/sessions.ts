import type { Language } from '@/game/types';
import { weekOf, WEEKS } from '@/game/program';

export type PhaseKind = 'inhale' | 'hold' | 'exhale';
export type Phase = { kind: PhaseKind; seconds: number };

type Text = Record<Language, string>;

export type Session = { title: Text; about: Text } & (
  | { type: 'breathing'; phases: Phase[] }
  /** A silent sit. The prompts are shown one after another. */
  | { type: 'meditation'; prompts: Record<Language, string[]> }
);

const longExhale: Session = {
  type: 'breathing',
  title: { en: 'Long Exhale', ta: 'நீண்ட வெளிமூச்சு' },
  about: {
    en: 'Breathe in for 4 and out for 6.',
    ta: '4 வினாடி உள்ளிழுத்து, 6 வினாடி வெளிவிடுங்கள்.',
  },
  phases: [
    { kind: 'inhale', seconds: 4 },
    { kind: 'exhale', seconds: 6 },
  ],
};

const evenBreath: Session = {
  type: 'breathing',
  title: { en: 'Even Breath', ta: 'சீரான மூச்சு' },
  about: {
    en: 'Breathe in for 5 and out for 5.',
    ta: '5 வினாடி உள்ளிழுத்து, 5 வினாடி வெளிவிடுங்கள்.',
  },
  phases: [
    { kind: 'inhale', seconds: 5 },
    { kind: 'exhale', seconds: 5 },
  ],
};

const boxBreath: Session = {
  type: 'breathing',
  title: { en: 'Gentle Box Breath', ta: 'மென்மையான சதுர மூச்சு' },
  about: {
    en: 'In, hold, out, hold: 3 seconds each. Skip the holds if they feel uncomfortable.',
    ta: 'உள்ளிழுத்தல், நிறுத்தம், வெளிவிடுதல், நிறுத்தம்: ஒவ்வொன்றும் 3 வினாடி. சிரமமாக இருந்தால் நிறுத்தத்தைத் தவிர்க்கலாம்.',
  },
  phases: [
    { kind: 'inhale', seconds: 3 },
    { kind: 'hold', seconds: 3 },
    { kind: 'exhale', seconds: 3 },
    { kind: 'hold', seconds: 3 },
  ],
};

const stillMind: Session = {
  type: 'meditation',
  title: { en: 'Still Mind', ta: 'அமைதியான மனம்' },
  about: {
    en: 'Sit quietly and watch your natural breath.',
    ta: 'அமைதியாக அமர்ந்து, இயல்பான மூச்சைக் கவனியுங்கள்.',
  },
  prompts: {
    en: [
      'Let your shoulders relax.',
      'Notice the air moving in and out.',
      'If your mind wanders, gently return to your breath.',
      'Notice the sounds around you without judging them.',
      'Feel where your body is resting.',
    ],
    ta: [
      'உங்கள் தோள்களைத் தளர்த்துங்கள்.',
      'காற்று உள்ளே சென்று வெளியே வருவதைக் கவனியுங்கள்.',
      'மனம் அலைந்தால், மெதுவாக மூச்சின் பக்கம் திருப்புங்கள்.',
      'சுற்றியுள்ள ஒலிகளை மதிப்பிடாமல் கவனியுங்கள்.',
      'உங்கள் உடல் எங்கே தாங்கப்படுகிறது என்று உணருங்கள்.',
    ],
  },
};

const ROTATION = [longExhale, evenBreath, stillMind, boxBreath];

export function sessionForDay(day: number): Session {
  return ROTATION[(day - 1) % ROTATION.length];
}

/** Sessions grow from 2 minutes in week 1 to 5 minutes in week 4. */
export function sessionMinutes(day: number): number {
  return 2 + WEEKS.indexOf(weekOf(day));
}
