import { expect, it } from 'vitest';
import { deriveExercises } from '../../../deriveExercises/deriveExercises';
import { refreshExercises } from './refreshExercises';
import { move, rated } from '../../../../../../tests-shared/moveNode';
import { START_FEN } from '../../../../../../tests-shared/startPosition';

it('refreshes the exercises using a changed score and keeps the rest', () => {
  // Given 1. e4 e5 2. Nf3 and 1. e4 c5 2. Nc3, untrained
  const treesWithNf3At = (confidence: number) => ({
    startFen: START_FEN,
    white: [
      rated(
        0,
        'e4',
        rated(0, 'e5', rated(confidence, 'Nf3')),
        rated(0, 'c5', rated(0, 'Nc3')),
      ),
    ],
    black: [],
  });
  const before = treesWithNf3At(0);
  const exercises = deriveExercises([before]);

  // When 2. Nf3 is learned
  const refreshed = refreshExercises(exercises, before, treesWithNf3At(5));

  // Then its line and the split before it start, and the other line is untouched
  expect(refreshed).toEqual([
    { ...exercises[0], path: ['e4', 'e5', 'Nf3'], status: 'active' },
    { ...exercises[1], path: ['e4', 'c5', 'Nc3'], status: 'unseen' },
    { ...exercises[2], type: 'split', path: ['e4'], status: 'active' },
  ]);
  expect(refreshed[1]).toBe(exercises[1]);
});

it("refreshes an other-colour line when the other side's score changes", () => {
  // Given 1. d4 d5 in both trees, untrained
  const treesWithD4At = (confidence: number) => ({
    startFen: START_FEN,
    white: [rated(confidence, 'd4', move('d5'))],
    black: [move('d4', move('d5'))],
  });
  const before = treesWithD4At(0);
  const exercises = deriveExercises([before]);

  // When White's 1. d4 is learned
  const refreshed = refreshExercises(exercises, before, treesWithD4At(5));

  // Then Black's other-colour line starts, and Black's own line is untouched
  const isBlacks = ({ side }: { side: string }) => side === 'black';
  const [line, otherColour] = exercises.filter(isBlacks);
  const refreshedBlacks = refreshed.filter(isBlacks);
  expect(refreshedBlacks).toEqual([
    { ...line, type: 'line', status: 'unseen' },
    { ...otherColour, type: 'otherColour', status: 'active' },
  ]);
  expect(refreshedBlacks[0]).toBe(line);
});
