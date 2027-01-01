import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../../../../../../../../shared/prefersReducedMotion/prefersReducedMotion';
import type { Pattern } from '../../../../../pattern/pattern';

const BEFORE_MOVE_MS = 1100;
const BETWEEN_MOVES_MS = 900;
const PAUSE_MS = 2200;
const AFTER_MOVE_MS = 3400;

const moveCount = ({ positions }: Pattern) => positions.length - 1;

function delayAfter(pattern: Pattern, movesPlayed: number) {
  if (movesPlayed === moveCount(pattern)) return AFTER_MOVE_MS;
  if (movesPlayed === 0) return BEFORE_MOVE_MS;
  if (movesPlayed === pattern.pause?.afterMoves) return PAUSE_MS;
  return BETWEEN_MOVES_MS;
}

function attackAfter(pattern: Pattern, movesPlayed: number) {
  if (movesPlayed === moveCount(pattern)) return pattern;
  if (movesPlayed === pattern.pause?.afterMoves) return pattern.pause;
  return undefined;
}

// Plays each pattern in turn, on a loop. With reduced motion nothing plays, and
// the first pattern shows its last position.
export function usePatternsDemo(patterns: Pattern[]) {
  const [reducedMotion] = useState(prefersReducedMotion);
  const [{ index, movesPlayed }, setStep] = useState({
    index: 0,
    movesPlayed: reducedMotion ? moveCount(patterns[0]) : 0,
  });
  const pattern = patterns[index];

  useEffect(() => {
    if (reducedMotion) return;
    const showNextStep = () =>
      setStep(
        movesPlayed === moveCount(pattern)
          ? { index: (index + 1) % patterns.length, movesPlayed: 0 }
          : { index, movesPlayed: movesPlayed + 1 },
      );
    const timer = setTimeout(showNextStep, delayAfter(pattern, movesPlayed));
    return () => clearTimeout(timer);
  }, [reducedMotion, index, movesPlayed, pattern, patterns.length]);

  return {
    pattern,
    position: pattern.positions[movesPlayed],
    attackToMark: attackAfter(pattern, movesPlayed),
  };
}
