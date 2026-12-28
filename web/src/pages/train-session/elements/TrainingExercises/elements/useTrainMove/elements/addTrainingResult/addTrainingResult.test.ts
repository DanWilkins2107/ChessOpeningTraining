import { expect, it } from 'vitest';
import { Side } from '../../../../../../../../shared/Side/Side';
import { buildConfidence } from '../../../../../../../../shared/Confidence/Confidence.builder.test';
import { START_KEY } from '../../../../../../../../tests-shared/startPosition';
import type { TrainingEvent } from '../../shared/trainingEvent/trainingEvent';
import { addTrainingResult } from './addTrainingResult';

const AFTER_E4_KEY = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq -';

const AFTER_KNIGHTS_OUT_KEY =
  'rnbqkb1r/pppppppp/5n2/8/8/5N2/PPPPPPPP/RNBQKB1R w KQkq -';

const e4 = (correct: boolean): TrainingEvent => ({
  moveTreeId: 'tree',
  side: Side.White,
  path: ['e4'],
  correct,
  position: START_KEY,
  san: 'e4',
  day: '2026-12-23',
});

const c6 = (correct: boolean): TrainingEvent => ({
  ...e4(correct),
  path: ['e4', 'c6'],
  position: AFTER_E4_KEY,
  san: 'c6',
});

it.each([
  [true, 1],
  [false, 0],
])(
  'starts an untrained move at 0, so right %s gives %i',
  (correct, confidence) => {
    // Given no confidences

    // When 1. e4 is answered
    const result = addTrainingResult([], e4(correct));

    // Then it has a confidence, never below 0
    expect(result).toEqual([buildConfidence({ confidence })]);
  },
);

it.each([
  [true, 3],
  [false, 1],
])('moves a known move by one, right %s gives %i', (correct, confidence) => {
  // Given 1. e4 at 2
  const known = [buildConfidence({ confidence: 2 })];

  // When it is answered
  const result = addTrainingResult(known, e4(correct));

  // Then it moves by one
  expect(result).toEqual([buildConfidence({ confidence })]);
});

it.each([
  ["the user's own move at 5", e4(true), 5],
  ["the opponent's move at 2", c6(true), 2],
  [
    "the opponent's first move from a custom start at 2",
    { ...c6(true), path: ['c6'] },
    2,
  ],
])('caps %s', (_, event, max) => {
  // Given the move at its max
  const known = [
    buildConfidence({
      position: event.position,
      san: event.san,
      confidence: max,
    }),
  ];

  // When it is answered right
  const result = addTrainingResult(known, event);

  // Then it stays at the max
  expect(result).toEqual(known);
});

it('leaves the other moves alone', () => {
  // Given black's 1. e4, and white's 1. e4 c6, 1. d4 and 1. Nf3 Nf6 2. e4
  const others = [
    buildConfidence({ side: Side.Black, confidence: 1 }),
    buildConfidence({ position: AFTER_E4_KEY, san: 'c6', confidence: 2 }),
    buildConfidence({ san: 'd4', confidence: 3 }),
    buildConfidence({ position: AFTER_KNIGHTS_OUT_KEY, confidence: 4 }),
  ];

  // When white's 1. e4 is answered right
  const result = addTrainingResult(others, e4(true));

  // Then only white's 1. e4 is added
  expect(result).toEqual([...others, buildConfidence({ confidence: 1 })]);
});
