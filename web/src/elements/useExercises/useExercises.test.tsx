import { renderHook } from '@testing-library/react';
import { expect, it } from 'vitest';
import { move, rated } from '../../tests-shared/moveNode';
import { buildConfidence } from '../../shared/Confidence/Confidence.builder.test';
import type { Confidence } from '../../shared/Confidence/Confidence';
import { buildExercise } from '../../shared/Exercise/Exercise.builder.test';
import { useExercises } from './useExercises';
import { START_FEN } from '../../tests-shared/startPosition';

const E4_TREES = [{ startFen: START_FEN, white: [move('e4')], black: [] }];

it('derives the exercises again when a confidence changes', () => {
  // Given a user who has not trained 1. e4
  const untrained: Confidence[] = [];
  const { result, rerender } = renderHook(
    (confidences) => useExercises(E4_TREES, confidences),
    { initialProps: untrained },
  );
  const line = buildExercise({ path: ['e4'] });
  expect(result.current.exercises).toEqual([{ ...line, status: 'unseen' }]);

  // When its confidence reaches the max
  rerender([buildConfidence({ confidence: 5 })]);

  // Then its line is finished, and its tree holds the new confidence
  expect(result.current.exercises).toEqual([{ ...line, status: 'finished' }]);
  expect(result.current.trees[0].white).toEqual([rated(5, 'e4')]);
});
