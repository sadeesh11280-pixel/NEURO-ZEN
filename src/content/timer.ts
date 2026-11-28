import type { Phase } from './sessions';

/** Which breathing phase is happening after `elapsedMs`, and how long it has left. */
export function phaseAt(phases: Phase[], elapsedMs: number) {
  const cycleMs = phases.reduce((sum, p) => sum + p.seconds * 1000, 0);
  const cycles = Math.floor(elapsedMs / cycleMs);
  let into = elapsedMs - cycles * cycleMs;
  let index = 0;
  while (into >= phases[index].seconds * 1000) {
    into -= phases[index].seconds * 1000;
    index += 1;
  }
  return {
    kind: phases[index].kind,
    /** Counts up through the whole session, so each new phase is detectable. */
    number: cycles * phases.length + index,
    remainingMs: phases[index].seconds * 1000 - into,
  };
}

export function formatClock(ms: number): string {
  const seconds = Math.ceil(Math.max(ms, 0) / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
