import { expect, it } from 'vitest';
import { confidenceAttacher } from '../../../../shared/confidenceAttacher/confidenceAttacher';
import { buildConfidence } from '../../../../shared/Confidence/Confidence.builder.test';
import { deriveExercises } from './elements/deriveExercises/deriveExercises';
import { exerciseDeriver } from './exerciseDeriver';
import { move } from '../../../../tests-shared/moveNode';
import { Side } from '../../../../shared/Side/Side';
import {
  BLACK_FIRST_FEN,
  START_FEN,
  E4_PLAYED_KEY,
  E5_PLAYED_KEY,
  START_KEY,
} from '../../../../tests-shared/startPosition';

const KNIGHTS_OUT_KEY =
  'rnbqkb1r/pppppppp/5n2/8/8/2N2N2/PPPPPPPP/R1BQKB1R b KQkq -';

// Two move orders reach 2... d5, and the second start's 1... e5 and 2. Nf3 are also in the first's trees.
const BOTH_SIDES_MOVES = [
  move('e4', move('e5', move('Nf3'))),
  move('Nf3', move('Nf6', move('Nc3', move('d5')))),
  move('Nc3', move('Nf6', move('Nf3', move('d5')))),
];
const TREES = [
  { startFen: START_FEN, white: BOTH_SIDES_MOVES, black: BOTH_SIDES_MOVES },
  {
    startFen: BLACK_FIRST_FEN,
    white: [move('e5', move('Nf3')), move('c5', move('Nf3'))],
    black: [move('e5', move('Nf3'))],
  },
];
const UNTRAINED = Object.values(Side).flatMap((side) =>
  [
    { position: START_KEY, san: 'e4' },
    { position: START_KEY, san: 'Nf3' },
    { position: E4_PLAYED_KEY, san: 'e5' },
    { position: E5_PLAYED_KEY, san: 'Nf3' },
    { position: KNIGHTS_OUT_KEY, san: 'd5' },
  ].map((played) => buildConfidence({ ...played, side, confidence: 0 })),
);

const attachConfidences = confidenceAttacher(TREES);
const fullRebuild = (scores: Parameters<typeof attachConfidences>[0]) => {
  const trees = attachConfidences(scores);
  return { trees, exercises: deriveExercises(trees) };
};

it('matches a full rebuild after every score change', () => {
  // Given exercises derived before any training
  const deriveFromConfidences = exerciseDeriver(TREES);
  deriveFromConfidences(UNTRAINED);

  // When one move's score changes at a time
  const scoresAtEachStep = UNTRAINED.flatMap((_, changingIndex) =>
    [1, 2, 5, 0].map((confidence) =>
      UNTRAINED.map((score, index) => ({
        ...score,
        confidence:
          index < changingIndex ? 5 : index === changingIndex ? confidence : 0,
      })),
    ),
  );

  // Then each result is the one a full rebuild gives
  for (const scores of scoresAtEachStep) {
    expect(deriveFromConfidences(scores)).toEqual(fullRebuild(scores));
  }
});

it('matches a full rebuild when many scores change at once', () => {
  // Given exercises derived before any training
  const deriveFromConfidences = exerciseDeriver(TREES);
  deriveFromConfidences([]);

  // When every score arrives together
  const scores = UNTRAINED.map((score) => ({ ...score, confidence: 5 }));
  const derived = deriveFromConfidences(scores);

  // Then the result is the one a full rebuild gives
  expect(derived).toEqual(fullRebuild(scores));
});
