import { expect, it } from 'vitest';
import { showMove } from './showMove';
import { START_FEN } from '../../tests-shared/startPosition';

it('scores one line move as wrong and carries on', () => {
  // Given a line with two moves left and a wrong try at the first
  const line = {
    type: 'line' as const,
    side: 'white' as const,
    startFen: START_FEN,
    toPlay: [['e4'], ['e4', 'e5', 'Nf3']],
    done: [],
    missed: true,
  };

  // When the move is shown
  const { play, scored } = showMove(line);

  // Then 1.e4 scores as wrong and 2.Nf3 starts afresh
  expect(scored).toEqual([
    { side: 'white', startFen: START_FEN, path: ['e4'], correct: false },
  ]);
  expect(play).toEqual({
    type: 'line',
    side: 'white',
    startFen: START_FEN,
    toPlay: [['e4', 'e5', 'Nf3']],
    done: [['e4']],
    missed: false,
  });
});

it('scores every split move left as wrong and ends it', () => {
  // Given a split with 1...e6 found and two moves left
  const split = {
    type: 'split' as const,
    side: 'white' as const,
    startFen: START_FEN,
    toPlay: [
      ['e4', 'e5'],
      ['e4', 'c5'],
    ],
    done: [['e4', 'e6']],
    missed: false,
  };

  // When the move is shown
  const { play, scored } = showMove(split);

  // Then both score as wrong and none are left
  expect(scored).toEqual([
    { side: 'white', startFen: START_FEN, path: ['e4', 'e5'], correct: false },
    { side: 'white', startFen: START_FEN, path: ['e4', 'c5'], correct: false },
  ]);
  expect(play.toPlay).toEqual([]);
});

it('has nothing to show once the exercise is over', () => {
  // Given an exercise with nothing left to play
  const over = {
    type: 'line' as const,
    side: 'white' as const,
    startFen: START_FEN,
    toPlay: [],
    done: [['e4']],
    missed: false,
  };

  // When a move is shown
  const act = () => showMove(over);

  // Then it throws
  expect(act).toThrow('The exercise is over');
});
