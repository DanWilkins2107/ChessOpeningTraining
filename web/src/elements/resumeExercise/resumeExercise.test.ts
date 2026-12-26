import { expect, it } from 'vitest';
import { resumeExercise } from './resumeExercise';
import { buildExercise } from '../../shared/Exercise/Exercise.builder.test';
import { move, rated } from '../../tests-shared/moveNode';
import { START_FEN } from '../../tests-shared/startPosition';

const ratedTrees = [
  {
    startFen: START_FEN,
    white: [rated(5, 'e4', move('e5', rated(1, 'Nf3')), move('c5'))],
    black: [],
  },
];

it('starts from the first asked move, even when it is learned', () => {
  // Given a line whose first move is at 5
  const line = buildExercise({ type: 'line', path: ['e4', 'e5', 'Nf3'] });

  // When it is played with nothing scored yet
  const play = resumeExercise(ratedTrees, line, []);

  // Then every asked move is left to play
  expect(play.toPlay).toEqual([['e4'], ['e4', 'e5', 'Nf3']]);
});

it('carries on a line after its scored moves', () => {
  // Given a line
  const line = buildExercise({ type: 'line', path: ['e4', 'e5', 'Nf3'] });

  // When it is resumed with 1.e4 scored
  const play = resumeExercise(ratedTrees, line, [['e4']]);

  // Then only 2.Nf3 is left
  expect(play.toPlay).toEqual([['e4', 'e5', 'Nf3']]);
});

it('remembers which split moves were found', () => {
  // Given a split after 1.e4
  const split = buildExercise({ type: 'split', path: ['e4'] });

  // When it is resumed with 1...c5 scored
  const play = resumeExercise(ratedTrees, split, [['e4', 'c5']]);

  // Then 1...e5 is left and 1...c5 is done
  expect(play).toEqual({
    type: 'split',
    side: 'white',
    startFen: START_FEN,
    toPlay: [['e4', 'e5']],
    done: [['e4', 'c5']],
    missed: false,
  });
});
