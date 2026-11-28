import { datesThrough } from '@/game/dates';
import { GOALS } from '@/game/types';
import { en } from '@/i18n/en';
import { ta } from '@/i18n/ta';

import { CARDS, cardForDay } from '../cards';
import { sessionForDay, sessionMinutes } from '../sessions';
import { formatClock, phaseAt } from '../timer';

/** Lists every text in a nested object with its path and `{placeholders}`. */
function shape(value: unknown, path = ''): string[] {
  if (typeof value === 'string') {
    return [`${path}:${(value.match(/\{\w+\}/g) ?? []).sort().join(',')}`];
  }
  return Object.entries(value as object).flatMap(([key, v]) => shape(v, `${path}.${key}`));
}

describe('translations', () => {
  it('uses the same keys and placeholders in English and Tamil', () => {
    expect(shape(ta).sort()).toEqual(shape(en).sort());
  });
});

describe('content', () => {
  it('has a card for all 30 days for every goal in both languages', () => {
    for (const goal of GOALS) {
      expect(CARDS[goal]).toHaveLength(30);
      // No card is accidentally repeated.
      for (const language of ['en', 'ta'] as const) {
        expect(new Set(CARDS[goal].map((c) => c[language].title)).size).toBe(30);
        expect(new Set(CARDS[goal].map((c) => c[language].task)).size).toBe(30);
      }
      for (const card of CARDS[goal]) {
        expect(card.ta.task).toMatch(/[஀-௿]/);
        for (const text of [card.en, card.ta]) {
          expect(text.title).not.toBe('');
          expect(text.task).not.toBe('');
        }
      }
    }
  });

  it('has a card and a session for all 30 days', () => {
    for (let day = 1; day <= 30; day++) {
      for (const goal of GOALS) expect(cardForDay(goal, day)).toBeDefined();
      expect(sessionForDay(day)).toBeDefined();
    }
    expect([1, 8, 15, 22, 30].map(sessionMinutes)).toEqual([2, 3, 4, 5, 5]);
  });
});

describe('breathing timer', () => {
  const phases = [
    { kind: 'inhale', seconds: 4 },
    { kind: 'exhale', seconds: 6 },
  ] as const;

  it('moves between phases', () => {
    expect(phaseAt([...phases], 0)).toEqual({ kind: 'inhale', number: 0, remainingMs: 4000 });
    expect(phaseAt([...phases], 4000)).toEqual({ kind: 'exhale', number: 1, remainingMs: 6000 });
    expect(phaseAt([...phases], 11_000)).toEqual({ kind: 'inhale', number: 2, remainingMs: 3000 });
  });

  it('formats the time left', () => {
    expect([120_000, 61_000, 400, 0, -5].map(formatClock)).toEqual([
      '2:00',
      '1:01',
      '0:01',
      '0:00',
      '0:00',
    ]);
  });
});

describe('calendar dates', () => {
  it('lists dates up to today and keeps the most recent ones', () => {
    expect(datesThrough('2026-03-01', '2026-03-03', 42)).toEqual([
      '2026-03-01',
      '2026-03-02',
      '2026-03-03',
    ]);
    expect(datesThrough('2026-03-01', '2026-05-01', 3)).toEqual([
      '2026-04-29',
      '2026-04-30',
      '2026-05-01',
    ]);
  });
});
